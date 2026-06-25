import Seo from "@/components/Seo";
import kaos from "@/assets/mockup-kaos.jpg";
import polo from "@/assets/mockup-polo.jpg";
import jersey from "@/assets/mockup-jersey.jpg";
import hoodie from "@/assets/mockup-hoodie.jpg";
import kemeja from "@/assets/mockup-kemeja.jpg";
import jaket from "@/assets/mockup-jaket.jpg";
import print from "@/assets/print-process.jpg";

const items = [
  { img: kaos, t: "Kaos Komunitas Runners Bekasi", c: "120 pcs · Cotton 30s · Sablon Plastisol" },
  { img: hoodie, t: "Hoodie Brand Streetwear", c: "60 pcs · Fleece 320gsm · Bordir Komputer" },
  { img: jersey, t: "Jersey Klub Futsal", c: "30 pcs · Dryfit · Full Print Sublim" },
  { img: polo, t: "Polo Seragam Corporate", c: "200 pcs · Lacoste Cotton · Bordir Logo" },
  { img: kemeja, t: "Kemeja PDH Instansi", c: "80 pcs · Oxford · Bordir Nama" },
  { img: jaket, t: "Bomber Jaket Komunitas", c: "45 pcs · Taslan · Bordir + Sablon" },
  { img: print, t: "Sablon Plastisol Premium", c: "Detail tajam, warna solid, awet >50x cuci" },
  { img: kaos, t: "Kaos Event Konser", c: "500 pcs · Rush 5 hari · Sablon DTF" },
];

export default function Portfolio() {
  return (
    <>
      <Seo title="Portfolio Produksi — MGI ADS" description="Lihat hasil produksi kaos, hoodie, jersey, dan jaket custom dari MGI ADS untuk komunitas, brand, dan instansi." path="/portfolio" />
      <section className="border-b-2 border-primary bg-secondary py-12 md:py-16">
        <div className="container-mgi">
          <span className="badge-tag text-mgi-red">Portfolio</span>
          <h1 className="mt-3 font-display text-4xl md:text-6xl">HASIL PRODUKSI<br /><span className="text-mgi-blue">TERKINI</span></h1>
        </div>
      </section>
      <section className="py-12 md:py-16">
        <div className="container-mgi grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <figure key={i} className={`group relative border-2 border-primary overflow-hidden ${i % 5 === 0 ? "sm:col-span-2 sm:row-span-2 aspect-square" : "aspect-square"}`}>
              <img src={it.img} alt={it.t} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/95 to-transparent p-4 text-primary-foreground">
                <div className="font-display text-lg leading-tight">{it.t}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-mgi-yellow mt-1">{it.c}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
