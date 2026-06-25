import Seo from "@/components/Seo";
import { SITE, waLink } from "@/lib/site";
import { MapPin, Mail, Phone, Award, Users, Factory } from "lucide-react";

export default function About() {
  return (
    <>
      <Seo title="Tentang Kami — MGI ADS" description="MGI Advertising adalah konveksi & sablon custom di Bekasi yang melayani komunitas, brand, dan instansi sejak 2018." path="/tentang" />
      <section className="border-b-2 border-primary bg-secondary py-12 md:py-16">
        <div className="container-mgi grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <span className="badge-tag text-mgi-red">Tentang</span>
            <h1 className="mt-3 font-display text-4xl md:text-6xl">DARI WORKSHOP <br />KECIL JADI <br /><span className="bg-mgi-yellow px-2">PARTNER</span> 500+ BRAND.</h1>
            <p className="mt-5 text-muted-foreground max-w-xl">
              {SITE.fullName} berdiri sejak 2018 di Jatibening, Bekasi. Kami percaya pakaian custom
              bukan sekadar seragam — tapi identitas. Karena itu setiap pesanan, dari 1 lusin sampai
              ribuan pcs, kami kerjakan dengan standar yang sama: bahan asli, jahitan rapi, dan
              komunikasi yang transparan.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Stat icon={Users} n="500+" l="Brand klien" />
            <Stat icon={Factory} n="50rb+" l="Pcs/tahun" />
            <Stat icon={Award} n="6+ thn" l="Pengalaman" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-mgi grid gap-10 lg:grid-cols-3">
          <ContactCard icon={Phone} title="WhatsApp" body={SITE.whatsappDisplay} sub={SITE.whatsappName} href={waLink()} />
          <ContactCard icon={Mail} title="Email" body={SITE.email} sub="Pemesanan & quotation" href={`mailto:${SITE.email}`} />
          <ContactCard icon={MapPin} title="Workshop" body="Jatibening, Bekasi" sub={SITE.address} />
        </div>
      </section>
    </>
  );
}

function Stat({ icon: Icon, n, l }: any) {
  return (
    <div className="border-2 border-primary bg-background p-4 text-center">
      <Icon className="mx-auto h-6 w-6 text-mgi-blue" />
      <div className="mt-2 font-display text-2xl">{n}</div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{l}</div>
    </div>
  );
}
function ContactCard({ icon: Icon, title, body, sub, href }: any) {
  const inner = (
    <div className="border-2 border-primary p-6 h-full bg-background hover:shadow-[6px_6px_0_0_hsl(var(--mgi-yellow))] transition-shadow">
      <Icon className="h-6 w-6 text-mgi-blue" />
      <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{title}</div>
      <div className="mt-1 font-display text-xl">{body}</div>
      <div className="mt-1 text-sm text-muted-foreground">{sub}</div>
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noreferrer">{inner}</a> : inner;
}
