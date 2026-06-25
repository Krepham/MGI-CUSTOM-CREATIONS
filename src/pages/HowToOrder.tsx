import { Link } from "react-router-dom";
import Seo from "@/components/Seo";

const steps = [
  { n: "01", t: "Konsultasi", d: "Hubungi kami via WhatsApp atau isi form pemesanan. Sampaikan kebutuhan: jenis produk, jumlah, bahan, dan deadline." },
  { n: "02", t: "Penawaran & Desain", d: "Tim kami kirim penawaran harga + mockup desain. Revisi sampai approve, gratis." },
  { n: "03", t: "Pembayaran DP 50%", d: "Setelah approve, transfer DP via QRIS / transfer bank untuk mulai produksi." },
  { n: "04", t: "Produksi", d: "Cutting, sablon/bordir, jahit, finishing. Foto progres dikirim berkala via WhatsApp." },
  { n: "05", t: "Quality Control", d: "QC menyeluruh: cek hasil sablon, jahitan, ukuran, dan packing." },
  { n: "06", t: "Pelunasan & Kirim", d: "Pelunasan dilakukan sebelum pengiriman. Dikirim ke seluruh Indonesia." },
];

export default function HowToOrder() {
  return (
    <>
      <Seo title="Cara Pemesanan — MGI ADS" description="6 langkah mudah memesan kaos & clothing custom di MGI ADS, dari konsultasi sampai produk tiba di tangan Anda." path="/cara-pemesanan" />
      <section className="border-b-2 border-primary bg-secondary py-12 md:py-16">
        <div className="container-mgi">
          <span className="badge-tag text-mgi-red">Cara Pemesanan</span>
          <h1 className="mt-3 font-display text-4xl md:text-6xl">PESAN DALAM<br /><span className="bg-mgi-yellow px-2">6 LANGKAH</span></h1>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-mgi">
          <ol className="grid gap-px bg-primary border-2 border-primary md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="bg-background p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center bg-mgi-yellow border-2 border-primary font-display text-xl">{s.n}</span>
                  <h3 className="font-display text-xl">{s.t}</h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/pesan" className="btn-hard">Mulai Pesanan</Link>
            <Link to="/katalog" className="btn-outline-hard">Lihat Katalog</Link>
          </div>
        </div>
      </section>
    </>
  );
}
