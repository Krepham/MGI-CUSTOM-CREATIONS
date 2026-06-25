import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/lib/site";

const nav = [
  { to: "/", label: "Beranda" },
  { to: "/katalog", label: "Katalog" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/cara-pemesanan", label: "Cara Pemesanan" },
  { to: "/tracking", label: "Tracking" },
  { to: "/tentang", label: "Tentang" },
  { to: "/kontak", label: "Kontak" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b-2 border-primary bg-background">
      <div className="container-mgi flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center bg-mgi-yellow text-primary font-display text-lg border-2 border-primary">M</span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-wide">{SITE.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Custom Clothing</span>
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                  isActive ? "text-primary border-b-2 border-mgi-yellow" : "text-muted-foreground hover:text-primary"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:flex">
          <Link to="/pesan" className="btn-yellow !py-2.5 !px-5 text-xs">Pesan Sekarang</Link>
        </div>
        <button
          aria-label="Menu"
          className="lg:hidden grid place-items-center h-10 w-10 border-2 border-primary"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t-2 border-primary bg-background">
          <div className="container-mgi flex flex-col py-3">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-3 text-sm font-bold uppercase tracking-wider border-b border-border ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link to="/pesan" onClick={() => setOpen(false)} className="btn-yellow mt-4 w-full">Pesan Sekarang</Link>
          </div>
        </div>
      )}
    </header>
  );
}
