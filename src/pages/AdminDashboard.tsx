import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Seo from "@/components/Seo";
import { supabase } from "@/integrations/supabase/client";
import { formatIDR } from "@/lib/site";
import { toast } from "sonner";
import { Download, LogOut } from "lucide-react";

const STATUSES = ["menunggu_konfirmasi", "desain", "produksi", "quality_control", "dikirim", "selesai", "dibatalkan"] as const;
const STATUS_LABEL: Record<string, string> = {
  menunggu_konfirmasi: "Menunggu Konfirmasi", desain: "Desain", produksi: "Produksi",
  quality_control: "Quality Control", dikirim: "Dikirim", selesai: "Selesai", dibatalkan: "Dibatalkan",
};

export default function AdminDashboard() {
  const nav = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session) { nav("/admin/login"); return; }
      setAuthChecked(true);
      load();
    });
  }, [nav]);

  const load = async () => {
    setLoading(true);
    const [o, p] = await Promise.all([
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
      supabase.from("payments").select("*").order("created_at", { ascending: false }),
    ]);
    setOrders(o.data ?? []); setPayments(p.data ?? []); setLoading(false);
  };

  const updateStatus = async (id: string, status: string, order_number: string) => {
    const { error } = await supabase.from("orders").update({ status: status as any, updated_at: new Date().toISOString() }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    await supabase.from("tracking_history").insert({ order_id: id, status: status as any, note: `Status diupdate ke ${STATUS_LABEL[status]}` });
    toast.success(`${order_number}: ${STATUS_LABEL[status]}`);
    load();
  };

  const exportCSV = () => {
    const headers = ["order_number","customer_name","whatsapp","email","product_type","quantity","material","color","estimated_total","status","created_at"];
    const rows = orders.map((o) => headers.map((h) => JSON.stringify(o[h] ?? "")).join(","));
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `mgi-orders-${Date.now()}.csv`; a.click();
  };

  const logout = async () => { await supabase.auth.signOut(); nav("/admin/login"); };

  if (!authChecked) return null;

  const totalRev = orders.filter((o) => o.status === "selesai").reduce((a, o) => a + (o.estimated_total ?? 0), 0);
  const active = orders.filter((o) => !["selesai", "dibatalkan"].includes(o.status)).length;

  return (
    <>
      <Seo title="Dashboard Admin — MGI ADS" path="/admin" />
      <section className="border-b-2 border-primary bg-secondary py-8">
        <div className="container-mgi flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="badge-tag text-mgi-red">Admin</span>
            <h1 className="mt-2 font-display text-3xl md:text-4xl">DASHBOARD</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={exportCSV} className="btn-outline-hard !py-2 !px-3 text-xs"><Download className="h-4 w-4" /> Export CSV</button>
            <button onClick={logout} className="btn-outline-hard !py-2 !px-3 text-xs"><LogOut className="h-4 w-4" /> Keluar</button>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container-mgi space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card l="Total Pesanan" v={orders.length.toString()} />
            <Card l="Pesanan Aktif" v={active.toString()} />
            <Card l="Pembayaran Masuk" v={payments.length.toString()} />
            <Card l="Pendapatan (selesai)" v={formatIDR(totalRev)} />
          </div>

          <div>
            <h2 className="font-display text-2xl">Pesanan Terbaru</h2>
            {loading ? <p className="mt-2 text-sm text-muted-foreground">Memuat…</p> : (
              <div className="mt-4 overflow-x-auto border-2 border-primary">
                <table className="w-full text-sm">
                  <thead className="bg-primary text-primary-foreground font-mono text-xs uppercase tracking-widest">
                    <tr>
                      <th className="text-left p-3">No. Order</th>
                      <th className="text-left p-3">Customer</th>
                      <th className="text-left p-3">Produk</th>
                      <th className="text-right p-3">Qty</th>
                      <th className="text-right p-3">Total</th>
                      <th className="text-left p-3">Status</th>
                      <th className="text-left p-3">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-secondary">
                        <td className="p-3 font-mono">{o.order_number}</td>
                        <td className="p-3">{o.customer_name}<div className="text-xs text-muted-foreground">{o.whatsapp}</div></td>
                        <td className="p-3">{o.product_type}</td>
                        <td className="p-3 text-right">{o.quantity}</td>
                        <td className="p-3 text-right">{formatIDR(o.estimated_total)}</td>
                        <td className="p-3"><span className="badge-tag text-mgi-blue">{STATUS_LABEL[o.status]}</span></td>
                        <td className="p-3">
                          <select defaultValue={o.status} onChange={(e) => updateStatus(o.id, e.target.value, o.order_number)} className="border-2 border-primary px-2 py-1 text-xs bg-background">
                            {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                    {orders.length === 0 && <tr><td colSpan={7} className="p-6 text-center text-muted-foreground">Belum ada pesanan.</td></tr>}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-2xl">Pembayaran</h2>
            <div className="mt-4 overflow-x-auto border-2 border-primary">
              <table className="w-full text-sm">
                <thead className="bg-primary text-primary-foreground font-mono text-xs uppercase tracking-widest">
                  <tr><th className="text-left p-3">Order ID</th><th className="text-left p-3">Metode</th><th className="text-right p-3">Jumlah</th><th className="text-left p-3">Status</th><th className="text-left p-3">Tgl</th></tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td className="p-3 font-mono text-xs">{p.order_id.slice(0,8)}</td>
                      <td className="p-3">{p.method}</td>
                      <td className="p-3 text-right">{formatIDR(p.amount)}</td>
                      <td className="p-3">{p.status}</td>
                      <td className="p-3 text-xs text-muted-foreground">{new Date(p.created_at).toLocaleString("id-ID")}</td>
                    </tr>
                  ))}
                  {payments.length === 0 && <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">Belum ada pembayaran.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">Tip: untuk export Excel, buka file CSV di Excel/Google Sheets dan Save As .xlsx.</p>
        </div>
      </section>
    </>
  );
}

function Card({ l, v }: { l: string; v: string }) {
  return (
    <div className="border-2 border-primary bg-background p-5">
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{l}</div>
      <div className="mt-2 font-display text-2xl">{v}</div>
    </div>
  );
}
