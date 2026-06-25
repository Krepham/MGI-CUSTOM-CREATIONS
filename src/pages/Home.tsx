import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Truck, PaintBucket, Zap, Shield, Layers, Package } from "lucide-react";
import Seo from "@/components/Seo";
import hero from "@/assets/hero-stack.jpg";
import printProcess from "@/assets/print-process.jpg";
import kaos from "@/assets/mockup-kaos.jpg";
import hoodie from "@/assets/mockup-hoodie.jpg";
import jersey from "@/assets/mockup-jersey.jpg";
import polo from "@/assets/mockup-polo.jpg";
import kemeja from "@/assets/mockup-kemeja.jpg";
import jaket from "@/assets/mockup-jaket.jpg";
import { waLink } from "@/lib/site";

const services = [
  { name: "Kaos Sablon", img: kaos, from: "45rb" },
  { name: "Polo Shirt", img: polo, from: "75rb" },
  { name: "Jersey Custom", img: jersey, from: "85rb" },
  { name: "Hoodie Custom", img: hoodie, from: "135rb" },
  { name: "Kemeja Custom", img: kemeja, from: "135rb" },
  { name: "Jaket Custom", img: jaket, from: "155rb" },
];

const advantages = [
  { icon: Package, t: "Mulai 1 Lusin", d: "Order kecil & partai besar dilayani sama serius." },
  { icon: PaintBucket, t: "Desain Gratis", d: "Tim desainer bantu sampai approve mockup." },
  { icon: Layers, t: "Bahan Premium", d: "Combed 24s/30s, fleece 320gsm, dryfit kualitas eksport." },
  { icon: Zap, t: "Pengerjaan Cepat", d: "Estimasi 7–14 hari kerja sesuai jumlah." },
  { icon: Shield, t: "Garansi Produksi", d: "Quality control ketat sebelum dikirim." },
  { icon: Truck, t: "Kirim Seluruh Indonesia", d: "Partner ekspedisi tercepat, asuransi tersedia." },
];

export default function Home() {
  return (
    <>
      <Seo title="MGI ADS — Konveksi & Sablon Custom Bekasi" description="Jasa pembuatan kaos, hoodie, jersey, polo, kemeja & jaket custom di Bekasi. Minimal 1 lusin, desain gratis, kirim seluruh Indonesia." path="/" />

      {/* HERO */}
      <section className="relative overflow-hidden border-b-2 border-primary bg-secondary">
        <div className="absolute inset-0 bg-halftone opacity-60" />
        <div className="container-mgi relative grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-12 lg:py-32">
          <div className="lg:col-span-7">
            <span className="badge-tag text-primary"><span className="h-1.5 w-1.5 bg-mgi-red" /> Bekasi · Sejak 2018 · 500+ Brand</span>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95]">
              BIKIN <span className="bg-mgi-yellow px-2">KAOS</span><br />
              & CLOTHING<br />
              <span className="text-mgi-blue">CUSTOM</span> ANTI<br />
              KALENG-KALENG.
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground">
              Konveksi & sablon premium untuk komunitas, event, brand, dan instansi.
              Mulai 1 lusin, bahan combed asli, sablon presisi, finishing rapi —
              dikerjakan langsung di workshop kami di Jatibening.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/pesan" className="btn-hard">Pesan Sekarang <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/katalog" className="btn-outline-hard">Lihat Katalog</Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              <Stat n="500+" l="Brand klien" />
              <Stat n="50rb+" l="Kaos diproduksi" />
              <Stat n="7–14" l="Hari kerja" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-3 bg-diagonal opacity-20" />
              <img src={hero} alt="Tumpukan kaos custom MGI ADS" width={1280} height={1280} className="relative w-full border-2 border-primary object-cover aspect-square" />
              <div className="absolute -bottom-4 -right-4 bg-mgi-yellow border-2 border-primary px-4 py-3 font-display text-sm shadow-[6px_6px_0_0_hsl(var(--primary))]">
                MIN. 1 LUSIN
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-b-2 border-primary bg-primary text-primary-foreground overflow-hidden">
        <div className="flex whitespace-nowrap py-4 animate-marquee">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 items-center">
              {["COTTON COMBED 24s", "FLEECE 320GSM", "DRYFIT PREMIUM", "SABLON PLASTISOL", "SABLON DTF", "BORDIR KOMPUTER", "FULL PRINT SUBLIM", "RUSH ORDER", "PARTAI BESAR"].map((w) => (
                <span key={w} className="flex items-center font-display text-xl md:text-2xl tracking-wider px-6">
                  {w} <span className="ml-6 inline-block h-2 w-2 bg-mgi-yellow" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-b-2 border-primary py-16 md:py-24">
        <div className="container-mgi">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="badge-tag text-mgi-red">01 · Layanan</span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl">PRODUK YANG <br /><span className="text-mgi-blue">KAMI BIKIN</span></h2>
            </div>
            <Link to="/katalog" className="btn-outline-hard">Semua Produk <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.name} to="/katalog" className="group block border-2 border-primary bg-secondary transition-transform hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_hsl(var(--mgi-yellow))]">
                <div className="aspect-square overflow-hidden bg-mgi-gray">
                  <img src={s.img} alt={s.name} loading="lazy" width={800} height={800} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between border-t-2 border-primary p-4">
                  <span className="font-display text-lg">{s.name}</span>
                  <span className="font-mono text-xs uppercase tracking-widest">mulai {s.from}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="border-b-2 border-primary bg-secondary py-16 md:py-24">
        <div className="container-mgi">
          <span className="badge-tag text-mgi-red">02 · Kenapa MGI</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl">KENAPA HARUS <br /><span className="bg-mgi-yellow px-2">MGI ADS?</span></h2>
          <div className="mt-12 grid gap-px bg-primary border-2 border-primary sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a) => (
              <div key={a.t} className="bg-background p-6 md:p-8">
                <a.icon className="h-8 w-8 text-mgi-blue" />
                <h3 className="mt-4 font-display text-xl">{a.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS BANNER */}
      <section className="border-b-2 border-primary">
        <div className="container-mgi grid gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative">
            <img src={printProcess} alt="Proses produksi sablon" loading="lazy" width={1280} height={800} className="w-full border-2 border-primary aspect-[4/3] object-cover" />
            <div className="absolute -top-4 -left-4 bg-mgi-red text-white border-2 border-primary px-3 py-1.5 font-mono text-xs uppercase tracking-widest">Live Workshop</div>
          </div>
          <div>
            <span className="badge-tag text-mgi-red">03 · Proses</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">DIKERJAKAN LANGSUNG DI WORKSHOP KAMI.</h2>
            <p className="mt-5 text-muted-foreground">
              Kami tidak makelar. Setiap order ditangani tim produksi internal dengan
              kontrol kualitas berlapis: dari approve desain, cutting, sablon/bordir,
              jahit, sampai QC akhir sebelum packing.
            </p>
            <ul className="mt-6 space-y-3">
              {["Approve desain & ukuran sebelum produksi", "Foto progres dikirim via WhatsApp", "Garansi reproduksi untuk cacat produksi", "Pengiriman aman + asuransi tersedia"].map((t) => (
                <li key={t} className="flex gap-3 text-sm"><BadgeCheck className="h-5 w-5 text-mgi-blue shrink-0" /> {t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-mgi py-16 md:py-24 text-center">
          <h2 className="font-display text-4xl md:text-6xl">SIAP BIKIN <span className="text-mgi-yellow">CLOTHING</span> KAMU?</h2>
          <p className="mt-4 text-primary-foreground/70 max-w-xl mx-auto">Konsultasi gratis. Dapatkan penawaran dalam hitungan menit.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/pesan" className="btn-yellow">Mulai Pesanan</Link>
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn-outline-hard !border-mgi-yellow !text-mgi-yellow hover:!bg-mgi-yellow hover:!text-primary">Chat WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="border-l-2 border-primary pl-3">
      <div className="font-display text-2xl md:text-3xl">{n}</div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{l}</div>
    </div>
  );
}
