import { FormEvent, useState } from "react";
import Seo from "@/components/Seo";
import { supabase } from "@/integrations/supabase/client";
import { Search, CheckCircle2, Circle } from "lucide-react";
import { formatIDR } from "@/lib/site";

const STATUSES = [
  { k: "menunggu_konfirmasi", l: "Menunggu Konfirmasi" },
  { k: "desain", l: "Desain" },
  { k: "produksi", l: "Produksi" },
  { k: "quality_control", l: "Quality Control" },
  { k: "dikirim", l: "Dikirim" },
  { k: "selesai", l: "Selesai" },
] as const;

type OrderRow = { order_number: string; customer_name: string; product_type: string; quantity: number; status: string; estimated_total: number; created_at: string; };

export default function Tracking() {
  const [orderNo, setOrderNo] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<OrderRow | null>(null);
  const [history, setHistory] = useState<{ status: string; note: string | null; created_at: string }[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true); setErr(null); setOrder(null); setHistory([]);
    const { data, error } = await supabase.functions.invoke("tracking-lookup", {
      body: { order_number: orderNo.trim(), email: email.trim() },
    });
    if (error || !data?.order) { setErr("Pesanan tidak ditemukan. Periksa nomor & email."); setLoading(false); return; }
    setOrder(data.order as OrderRow);
    setHistory((data.history ?? []) as any);
    setLoading(false);
  };

  const currentIdx = order ? STATUSES.findIndex((s) => s.k === order.status) : -1;

  return (
    <>
      <Seo title="Tracking Pesanan — MGI ADS" description="Lacak status pesanan Anda di MGI ADS menggunakan nomor order dan email." path="/tracking" />
      <section className="border-b-2 border-primary bg-secondary py-12 md:py-16">
        <div className="container-mgi">
          <span className="badge-tag text-mgi-red">Tracking</span>
          <h1 className="mt-3 font-display text-4xl md:text-6xl">LACAK PESANAN<br /><span className="text-mgi-blue">ANDA</span></h1>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-mgi max-w-4xl">
          <form onSubmit={submit} className="grid gap-4 border-2 border-primary p-6 md:p-8 bg-background sm:grid-cols-[1fr,1fr,auto]">
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest">Nomor Order</label>
              <input value={orderNo} onChange={(e) => setOrderNo(e.target.value)} required placeholder="MGI-260625-1001" className="mt-1.5 w-full border-2 border-primary px-3 py-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-mgi-yellow" />
            </div>
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="email@anda.com" className="mt-1.5 w-full border-2 border-primary px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-mgi-yellow" />
            </div>
            <button type="submit" disabled={loading} className="btn-hard self-end !py-2.5"><Search className="h-4 w-4" />{loading ? "Mencari…" : "Lacak"}</button>
          </form>

          {err && <div className="mt-6 border-2 border-mgi-red bg-mgi-red/10 p-4 text-sm text-mgi-red font-medium">{err}</div>}

          {order && (
            <div className="mt-8 border-2 border-primary bg-background">
              <div className="grid gap-4 border-b-2 border-primary bg-secondary p-6 sm:grid-cols-2 md:grid-cols-4">
                <Info l="No. Order" v={order.order_number} mono />
                <Info l="Nama" v={order.customer_name} />
                <Info l="Produk · Qty" v={`${order.product_type} · ${order.quantity}`} />
                <Info l="Estimasi" v={formatIDR(order.estimated_total)} />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Status Pipeline</h3>
                <ol className="mt-6 grid gap-3 md:grid-cols-6">
                  {STATUSES.map((s, i) => {
                    const done = i <= currentIdx;
                    const isCurrent = i === currentIdx;
                    return (
                      <li key={s.k} className={`relative border-2 p-3 text-xs ${done ? "border-primary bg-mgi-yellow" : "border-border bg-muted text-muted-foreground"} ${isCurrent ? "shadow-[4px_4px_0_0_hsl(var(--primary))]" : ""}`}>
                        {done ? <CheckCircle2 className="h-4 w-4 mb-1.5" /> : <Circle className="h-4 w-4 mb-1.5" />}
                        <div className="font-bold uppercase tracking-wider">{s.l}</div>
                      </li>
                    );
                  })}
                </ol>

                {history.length > 0 && (
                  <div className="mt-8">
                    <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Riwayat</h3>
                    <ul className="mt-3 divide-y divide-border border-2 border-primary">
                      {history.map((h, i) => (
                        <li key={i} className="flex justify-between gap-4 p-3 text-sm">
                          <div>
                            <div className="font-bold">{STATUSES.find((s) => s.k === h.status)?.l ?? h.status}</div>
                            {h.note && <div className="text-xs text-muted-foreground">{h.note}</div>}
                          </div>
                          <div className="font-mono text-[10px] text-muted-foreground whitespace-nowrap">{new Date(h.created_at).toLocaleString("id-ID")}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function Info({ l, v, mono }: { l: string; v: string; mono?: boolean }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{l}</div>
      <div className={`mt-1 font-bold ${mono ? "font-mono" : ""}`}>{v}</div>
    </div>
  );
}
