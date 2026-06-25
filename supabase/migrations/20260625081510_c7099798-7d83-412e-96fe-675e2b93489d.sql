
-- 1) Replace generate_order_number with BEFORE INSERT trigger
DROP FUNCTION IF EXISTS public.generate_order_number();

CREATE OR REPLACE FUNCTION public.set_order_number()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
    NEW.order_number := 'MGI-' || to_char(now(),'YYMMDD') || '-' || lpad(nextval('public.order_seq')::text,4,'0');
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.set_order_number() FROM PUBLIC;
GRANT USAGE ON SEQUENCE public.order_seq TO anon, authenticated;

DROP TRIGGER IF EXISTS trg_set_order_number ON public.orders;
CREATE TRIGGER trg_set_order_number BEFORE INSERT ON public.orders
FOR EACH ROW EXECUTE FUNCTION public.set_order_number();

-- 2) Lock down SECURITY DEFINER helpers (tracking lookups move to edge function; has_role used only inside RLS)
REVOKE EXECUTE ON FUNCTION public.lookup_order(text, text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.lookup_tracking(text, text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;

-- 3) Payments: only service role (edge function) can insert
DROP POLICY IF EXISTS "anyone submit payment" ON public.payments;

-- 4) Uploaded designs: require linked order
DROP POLICY IF EXISTS "anyone upload design" ON public.uploaded_designs;
CREATE POLICY "anyone upload design"
ON public.uploaded_designs
FOR INSERT
TO anon, authenticated
WITH CHECK (EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id));

-- 5) Orders insert: validate inputs instead of permissive true
DROP POLICY IF EXISTS "anyone create order" ON public.orders;
CREATE POLICY "anyone create order"
ON public.orders
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(btrim(customer_name)) BETWEEN 2 AND 120
  AND length(btrim(email)) BETWEEN 5 AND 160
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND length(btrim(whatsapp)) BETWEEN 6 AND 30
  AND length(btrim(product_type)) BETWEEN 2 AND 80
  AND quantity >= 12
  AND quantity <= 100000
  AND estimated_total >= 0
);
