
-- Roles
CREATE TYPE public.app_role AS ENUM ('admin','customer');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=_user_id AND role=_role) $$;

CREATE POLICY "users see own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid()=user_id OR public.has_role(auth.uid(),'admin'));

-- Products
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  description TEXT,
  material TEXT,
  price_from INTEGER NOT NULL DEFAULT 0,
  image_url TEXT,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.products TO anon, authenticated;
GRANT ALL ON public.products TO service_role;
GRANT INSERT,UPDATE,DELETE ON public.products TO authenticated;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read products" ON public.products FOR SELECT USING (active = TRUE OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin manage products" ON public.products FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- Orders
CREATE TYPE public.order_status AS ENUM ('menunggu_konfirmasi','desain','produksi','quality_control','dikirim','selesai','dibatalkan');

CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  product_type TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  size TEXT,
  material TEXT,
  color TEXT,
  notes TEXT,
  estimated_total INTEGER NOT NULL DEFAULT 0,
  status public.order_status NOT NULL DEFAULT 'menunggu_konfirmasi',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT,INSERT,UPDATE,DELETE ON public.orders TO authenticated;
GRANT SELECT,INSERT ON public.orders TO anon;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone create order" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "admin read orders" ON public.orders FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin update orders" ON public.orders FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin delete orders" ON public.orders FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- Public lookup: order tracking via order_number+email via RPC (avoids exposing list)
CREATE OR REPLACE FUNCTION public.lookup_order(_order_number TEXT, _email TEXT)
RETURNS TABLE (
  order_number TEXT, customer_name TEXT, product_type TEXT, quantity INTEGER,
  status public.order_status, estimated_total INTEGER, created_at TIMESTAMPTZ
)
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT order_number, customer_name, product_type, quantity, status, estimated_total, created_at
  FROM public.orders
  WHERE order_number = _order_number AND lower(email) = lower(_email)
  LIMIT 1;
$$;
GRANT EXECUTE ON FUNCTION public.lookup_order TO anon, authenticated;

-- Tracking history
CREATE TABLE public.tracking_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  status public.order_status NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT,INSERT ON public.tracking_history TO authenticated;
GRANT ALL ON public.tracking_history TO service_role;
ALTER TABLE public.tracking_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "admin manage tracking" ON public.tracking_history FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE OR REPLACE FUNCTION public.lookup_tracking(_order_number TEXT, _email TEXT)
RETURNS TABLE (status public.order_status, note TEXT, created_at TIMESTAMPTZ)
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT th.status, th.note, th.created_at FROM public.tracking_history th
  JOIN public.orders o ON o.id = th.order_id
  WHERE o.order_number = _order_number AND lower(o.email) = lower(_email)
  ORDER BY th.created_at ASC;
$$;
GRANT EXECUTE ON FUNCTION public.lookup_tracking TO anon, authenticated;

-- Payments
CREATE TYPE public.payment_status AS ENUM ('menunggu','terverifikasi','ditolak');

CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  method TEXT NOT NULL,
  amount INTEGER NOT NULL,
  proof_url TEXT,
  status public.payment_status NOT NULL DEFAULT 'menunggu',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT,INSERT,UPDATE ON public.payments TO authenticated;
GRANT INSERT ON public.payments TO anon;
GRANT ALL ON public.payments TO service_role;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone submit payment" ON public.payments FOR INSERT WITH CHECK (true);
CREATE POLICY "admin read payments" ON public.payments FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin update payments" ON public.payments FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- Uploaded designs
CREATE TABLE public.uploaded_designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  file_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT,INSERT ON public.uploaded_designs TO authenticated;
GRANT INSERT ON public.uploaded_designs TO anon;
GRANT ALL ON public.uploaded_designs TO service_role;
ALTER TABLE public.uploaded_designs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone upload design" ON public.uploaded_designs FOR INSERT WITH CHECK (true);
CREATE POLICY "admin read designs" ON public.uploaded_designs FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- Order number generator
CREATE SEQUENCE IF NOT EXISTS public.order_seq START 1001;
CREATE OR REPLACE FUNCTION public.generate_order_number() RETURNS TEXT
LANGUAGE SQL VOLATILE AS $$
  SELECT 'MGI-' || to_char(now(),'YYMMDD') || '-' || lpad(nextval('public.order_seq')::text,4,'0');
$$;
GRANT EXECUTE ON FUNCTION public.generate_order_number TO anon, authenticated;

-- Seed products
INSERT INTO public.products (name,slug,category,description,material,price_from,image_url,sort_order) VALUES
('Kaos Sablon Custom','kaos-sablon','Kaos','Kaos sablon custom dengan kualitas premium. Cocok untuk komunitas, brand, dan event.','Cotton Combed 24s/30s',45000,'/src/assets/mockup-kaos.jpg',1),
('Kaos Komunitas','kaos-komunitas','Kaos','Seragam komunitas tahan lama dengan harga grosir.','Cotton Combed 30s',42000,'/src/assets/mockup-kaos.jpg',2),
('Kaos Event','kaos-event','Kaos','Produksi cepat untuk kebutuhan event, konser, dan kampanye.','Cotton Combed 30s',40000,'/src/assets/mockup-kaos.jpg',3),
('Polo Shirt','polo-shirt','Polo','Polo bordir/sablon untuk seragam kantor dan instansi.','Lacoste Cotton Pique',75000,'/src/assets/mockup-polo.jpg',4),
('Jersey Custom','jersey','Jersey','Jersey printing full sublim untuk klub dan komunitas olahraga.','Dryfit / Drifit Premium',85000,'/src/assets/mockup-jersey.jpg',5),
('Kemeja Custom','kemeja','Kemeja','Kemeja kantor, seragam corporate, dan PDH.','Oxford / Drill American',135000,'/src/assets/mockup-kemeja.jpg',6),
('Hoodie Custom','hoodie','Hoodie','Hoodie tebal dengan bordir/sablon, finishing rapi.','Fleece Cotton 320gsm',135000,'/src/assets/mockup-hoodie.jpg',7),
('Jaket Custom','jaket','Jaket','Jaket bomber, varsity, dan parka custom untuk brand & komunitas.','Taslan / Fleece / Despo',155000,'/src/assets/mockup-jaket.jpg',8);
