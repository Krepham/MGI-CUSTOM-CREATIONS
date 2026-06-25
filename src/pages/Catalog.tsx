import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Seo from "@/components/Seo";
import { formatIDR } from "@/lib/site";
import { ArrowRight } from "lucide-react";

// Map seed image paths to imported assets
import kaos from "@/assets/mockup-kaos.jpg";
import polo from "@/assets/mockup-polo.jpg";
import jersey from "@/assets/mockup-jersey.jpg";
import hoodie from "@/assets/mockup-hoodie.jpg";
import kemeja from "@/assets/mockup-kemeja.jpg";
import jaket from "@/assets/mockup-jaket.jpg";

const imgMap: Record<string, string> = {
  "mockup-kaos.jpg": kaos, "mockup-polo.jpg": polo, "mockup-jersey.jpg": jersey,
  "mockup-hoodie.jpg": hoodie, "mockup-kemeja.jpg": kemeja, "mockup-jaket.jpg": jaket,
};
const resolveImg = (u?: string | null) => {
  if (!u) return kaos;
  const key = u.split("/").pop() ?? "";
  return imgMap[key] ?? kaos;
};

type Product = {
  id: string; name: string; slug: string; category: string;
  description: string | null; material: string | null;
  price_from: number; image_url: string | null;
};

const CATS = ["Semua", "Kaos", "Polo", "Jersey", "Hoodie", "Kemeja", "Jaket"];

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cat, setCat] = useState("Semua");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("products").select("*").eq("active", true).order("sort_order").then(({ data }) => {
      setProducts((data ?? []) as Product[]);
      setLoading(false);
    });
  }, []);

  const filtered = cat === "Semua" ? products : products.filter((p) => p.category === cat);

  return (
    <>
      <Seo title="Katalog Produk — MGI ADS" description="Kaos, polo, jersey, hoodie, kemeja, jaket custom dengan bahan premium. Lihat harga mulai dari & pesan langsung." path="/katalog" />
      <section className="border-b-2 border-primary bg-secondary py-12 md:py-16">
        <div className="container-mgi">
          <span className="badge-tag text-mgi-red">Katalog</span>
          <h1 className="mt-3 font-display text-4xl md:text-6xl">SEMUA YANG BISA KAMI BIKIN</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">Harga "mulai dari" untuk minimum order 12 pcs. Untuk partai besar dapat harga lebih hemat — chat kami untuk penawaran.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-2 border-primary transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-background hover:bg-primary hover:text-primary-foreground"}`}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-mgi">
          {loading ? (
            <div className="font-mono text-sm text-muted-foreground">Memuat produk…</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <article key={p.id} className="group border-2 border-primary bg-background flex flex-col">
                  <div className="aspect-square overflow-hidden bg-mgi-gray border-b-2 border-primary">
                    <img src={resolveImg(p.image_url)} alt={p.name} loading="lazy" width={800} height={800} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-mgi-blue">{p.category}</span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">min 12 pcs</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                    {p.material && <div className="mt-3 text-xs"><span className="text-muted-foreground">Bahan: </span><span className="font-medium">{p.material}</span></div>}
                    <div className="mt-4 flex items-end justify-between border-t-2 border-dashed border-border pt-4">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Mulai dari</div>
                        <div className="font-display text-xl">{formatIDR(p.price_from)}</div>
                      </div>
                      <Link to={`/pesan?produk=${encodeURIComponent(p.name)}`} className="inline-flex items-center gap-1.5 bg-mgi-yellow border-2 border-primary px-3 py-2 text-xs font-bold uppercase">Pesan <ArrowRight className="h-3.5 w-3.5" /></Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
