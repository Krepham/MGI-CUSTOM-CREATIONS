import Seo from "@/components/Seo";
import { SITE, waLink } from "@/lib/site";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export default function Contact() {
  return (
    <>
      <Seo title="Kontak — MGI ADS" description="Hubungi MGI ADS untuk konsultasi pemesanan kaos & clothing custom. WhatsApp, email, dan alamat workshop di Bekasi." path="/kontak" />
      <section className="border-b-2 border-primary bg-secondary py-12 md:py-16">
        <div className="container-mgi">
          <span className="badge-tag text-mgi-red">Kontak</span>
          <h1 className="mt-3 font-display text-4xl md:text-6xl">MARI BICARA<br /><span className="text-mgi-blue">SEKARANG.</span></h1>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-mgi grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <Row icon={MessageCircle} title="WhatsApp (paling cepat)" v={SITE.whatsappDisplay} href={waLink()} cta="Chat sekarang" />
            <Row icon={Phone} title="Telepon" v={SITE.whatsappDisplay} href={`tel:+${SITE.whatsapp}`} cta="Hubungi" />
            <Row icon={Mail} title="Email" v={SITE.email} href={`mailto:${SITE.email}`} cta="Kirim email" />
            <Row icon={MapPin} title="Alamat Workshop" v={SITE.address} />
          </div>
          <div className="border-2 border-primary overflow-hidden aspect-square lg:aspect-auto">
            <iframe
              title="Peta MGI ADS"
              src="https://www.google.com/maps?q=Jalan+Caman+Raya+50E+Jatibening+Bekasi&output=embed"
              className="h-full w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
function Row({ icon: Icon, title, v, href, cta }: any) {
  return (
    <div className="border-2 border-primary p-5 bg-background flex items-start gap-4">
      <div className="grid h-12 w-12 shrink-0 place-items-center bg-mgi-yellow border-2 border-primary"><Icon className="h-5 w-5" /></div>
      <div className="flex-1 min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="mt-1 font-medium break-words">{v}</div>
      </div>
      {href && <a href={href} target="_blank" rel="noreferrer" className="self-center btn-outline-hard !py-2 !px-3 text-[10px]">{cta}</a>}
    </div>
  );
}
