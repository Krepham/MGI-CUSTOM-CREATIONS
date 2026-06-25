import { FormEvent, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { supabase } from "@/integrations/supabase/client";
import { formatIDR, SITE } from "@/lib/site";
import { Upload, Copy, Check, QrCode, Building2 } from "lucide-react";
import { toast } from "sonner";

const BANKS = [
  { bank: "BCA", no: "1234567890", name: "MGI Advertising" },
  { bank: "Mandiri", no: "9876543210", name: "MGI Advertising" },
  { bank: "BRI", no: "5566778899", name: "MGI Advertising" },
];

export default function Payment() {
  const { orderNumber } = useParams();
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [method, setMethod] = useState("Transfer Bank");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const lookup = async (e?: FormEvent) => {
    e?.preventDefault();
    setErr(null);
    const { data, error } = await supabase.functions.invoke("tracking-lookup", {
      body: { order_number: orderNumber, email },
    });
    if (error || !data?.order) { setErr("Pesanan tidak ditemukan, periksa email."); return; }
    setOrder(data.order);
  };

  useEffect(() => { if (!orderNumber) return; }, [orderNumber]);

  const copy = (s: string, k: string) => { navigator.clipboard.writeText(s); setCopied(k); setTimeout(() => setCopied(null), 1500); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!order) return;
    setSubmitting(true);
    try {
      // Need order id — re-fetch via admin RPC not available; ask admin to do lookup. Use direct query via RLS (anyone can INSERT payments by order_id). We need the id.
      // For MVP, we store proof using order_number as folder.
      let proofUrl: string | null = null;
      if (file) {
        const path = `${orderNumber}/${Date.now()}-${file.name}`;
        const { error: upErr } = await supabase.storage.from("payment-proofs").upload(path, file);
        if (upErr) throw upErr;
        proofUrl = path;
      }
      // Insert payment by re-looking up order id via service-less approach: not possible with RLS; use edge function fallback.
      const { error } = await supabase.functions.invoke("submit-payment", {
        body: { order_number: orderNumber, email, method, amount: order.estimated_total, proof_url: proofUrl },
      });
      if (error) throw error;
      setSubmitted(true);
    } catch (e: any) {
      toast.error(e.message || "Gagal mengirim bukti pembayaran");
    } finally { setSubmitting(false); }
  };

  return (
    <>
      <Seo title={`Pembayaran ${orderNumber} — MGI ADS`} path={`/bayar/${orderNumber}`} />
      <section className="border-b-2 border-primary bg-secondary py-12">
        <div className="container-mgi">
          <span className="badge-tag text-mgi-red">Pembayaran</span>
          <h1 className="mt-3 font-display text-3xl md:text-5xl">PEMBAYARAN <span className="font-mono">{orderNumber}</span></h1>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-mgi max-w-4xl">
          {!order ? (
            <form onSubmit={lookup} className="border-2 border-primary bg-background p-6 max-w-md">
              <label className="font-mono text-[10px] uppercase tracking-widest">Verifikasi Email Pemesan</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full border-2 border-primary px-3 py-2.5 text-sm" placeholder="email@anda.com" />
              {err && <div className="mt-3 text-sm text-mgi-red">{err}</div>}
              <button className="btn-hard mt-4" type="submit">Lanjut</button>
            </form>
          ) : submitted ? (
            <div className="border-2 border-primary bg-mgi-yellow p-8 text-center">
              <h2 className="font-display text-3xl">BUKTI DITERIMA</h2>
              <p className="mt-2">Tim kami akan verifikasi pembayaran Anda dalam 1×24 jam.</p>
              <Link to="/tracking" className="mt-6 inline-block btn-hard">Lacak Pesanan</Link>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <div className="border-2 border-primary bg-secondary p-6">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Total Tagihan</div>
                  <div className="font-display text-3xl">{formatIDR(order.estimated_total)}</div>
                  <div className="mt-2 text-xs text-muted-foreground">DP minimum 50% untuk memulai produksi.</div>
                </div>

                <div className="mt-6 border-2 border-primary p-6 bg-background">
                  <div className="flex items-center gap-2"><QrCode className="h-5 w-5 text-mgi-blue" /><h3 className="font-display text-lg">QRIS</h3></div>
                  <div className="mt-4 aspect-square max-w-[240px] mx-auto bg-mgi-gray border-2 border-primary grid place-items-center">
                    <div className="text-center p-4">
                      <QrCode className="h-16 w-16 mx-auto text-primary/40" />
                      <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">QRIS akan dikirim<br />via WhatsApp</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-2 border-primary p-6 bg-background">
                  <div className="flex items-center gap-2"><Building2 className="h-5 w-5 text-mgi-blue" /><h3 className="font-display text-lg">Transfer Bank</h3></div>
                  <ul className="mt-4 space-y-3">
                    {BANKS.map((b) => (
                      <li key={b.bank} className="flex items-center justify-between border border-border p-3">
                        <div>
                          <div className="font-bold">{b.bank}</div>
                          <div className="font-mono text-sm">{b.no}</div>
                          <div className="text-xs text-muted-foreground">a.n. {b.name}</div>
                        </div>
                        <button onClick={() => copy(b.no, b.bank)} className="inline-flex items-center gap-1 text-xs border-2 border-primary px-2 py-1">
                          {copied === b.bank ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          {copied === b.bank ? "Tersalin" : "Salin"}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <form onSubmit={submit} className="border-2 border-primary p-6 bg-background h-fit">
                <h3 className="font-display text-xl">Upload Bukti Transfer</h3>
                <div className="mt-4 space-y-4">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-widest">Metode</span>
                    <select value={method} onChange={(e) => setMethod(e.target.value)} className="mt-1.5 w-full border-2 border-primary px-3 py-2.5 text-sm">
                      <option>Transfer Bank</option>
                      <option>QRIS</option>
                    </select>
                  </label>
                  <label className="flex items-center gap-3 border-2 border-dashed border-primary p-4 cursor-pointer bg-secondary">
                    <Upload className="h-5 w-5" />
                    <span className="text-sm">{file ? file.name : "Pilih file bukti transfer"}</span>
                    <input type="file" className="hidden" accept="image/*,.pdf" required onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
                  </label>
                  <button type="submit" disabled={submitting} className="btn-hard w-full">{submitting ? "Mengirim…" : "Kirim Bukti"}</button>
                  <p className="text-xs text-muted-foreground">Setelah upload, tim kami akan verifikasi dalam 1×24 jam dan menghubungi Anda via WhatsApp {SITE.whatsappDisplay}.</p>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
