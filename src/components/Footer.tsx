import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t-2 border-primary bg-primary text-primary-foreground">
      <div className="container-mgi grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center bg-mgi-yellow text-primary font-display text-xl border-2 border-mgi-yellow">M</span>
            <span className="font-display text-xl">{SITE.name}</span>
          </div>
          <p className="mt-4 max-w-md text-sm text-primary-foreground/70">
            {SITE.fullName} — konveksi & sablon custom premium di Bekasi. Kami produksi kaos, hoodie, jersey, polo, kemeja, dan jaket
            untuk komunitas, event, instansi, dan clothing brand.
          </p>
        </div>
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-mgi-yellow">Navigasi</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/katalog" className="hover:text-mgi-yellow">Katalog</Link></li>
            <li><Link to="/portfolio" className="hover:text-mgi-yellow">Portfolio</Link></li>
            <li><Link to="/cara-pemesanan" className="hover:text-mgi-yellow">Cara Pemesanan</Link></li>
            <li><Link to="/tracking" className="hover:text-mgi-yellow">Tracking Pesanan</Link></li>
            <li><Link to="/tentang" className="hover:text-mgi-yellow">Tentang Kami</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-mgi-yellow">Kontak</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 shrink-0 text-mgi-yellow" /><a href={waLink()} className="hover:text-mgi-yellow">{SITE.whatsappDisplay}</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 shrink-0 text-mgi-yellow" /><a href={`mailto:${SITE.email}`} className="hover:text-mgi-yellow break-all">{SITE.email}</a></li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-mgi-yellow" /><span className="text-primary-foreground/80">{SITE.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-mgi flex flex-col md:flex-row items-start md:items-center justify-between gap-2 py-5 text-xs text-primary-foreground/60">
          <span>© {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</span>
          <span className="font-mono uppercase tracking-widest">Made in Bekasi · Shipped Nationwide</span>
        </div>
      </div>
    </footer>
  );
}
