import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-items-center text-center px-6">
      <div>
        <div className="font-display text-7xl md:text-9xl text-mgi-blue">404</div>
        <p className="mt-4 text-muted-foreground">Halaman tidak ditemukan.</p>
        <Link to="/" className="btn-hard mt-6">Kembali ke Beranda</Link>
      </div>
    </div>
  );
}
