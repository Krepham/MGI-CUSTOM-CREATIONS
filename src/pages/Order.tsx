import { FormEvent, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Upload, Calculator, MessageCircle, CheckCircle2 } from "lucide-react";
import Seo from "@/components/Seo";
import { supabase } from "@/integrations/supabase/client";
import { formatIDR, waLink } from "@/lib/site";
import { calcEstimate, MATERIAL_OPTIONS, PRODUCT_OPTIONS } from "@/lib/pricing";
import { toast } from "sonner";

export default function Order() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    customer_name: "", whatsapp: "", email: "",
    product_type: params.get("produk") || PRODUCT_OPTIONS[0],
    quantity: 12, size: "M, L, XL (campur)",
    material: MATERIAL_OPTIONS[0], color: "Navy",
    notes: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ order_number: string; total: number } | null>(null);

  useEffect(() => { window.scrollTo(0, 0); }, [done]);

  const estimate = useMemo(
    () => calcEstimate(form.product_type, Number(form.quantity) || 0, form.material),
    [form.product_type, form.quantity, form.material]
  );

  const update = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.quantity < 12) { toast.error("Minimum pemesanan 12 pcs (1 lusin)"); return; }
    setSubmitting(true);
    try {
      const { data: order, error } = await supabase.from("orders").insert({
        order_number: "",
        customer_name: form.customer_name,
        whatsapp: form.whatsapp,
        email: form.email,
        product_type: form.product_type,
        quantity: Number(form.quantity),
        size: form.size,
        material: form.material,
        color: form.color,
        notes: form.notes,
        estimated_total: estimate.total,
      }).select("id, order_number").single();
      const order_number = order.order_number;
      if (error) throw error;

      let designUrl: string | null = null;
      if (file) {
        const path = `${order.id}/${Date.now()}-${file.name}`;
        const { error: upErr } = await supabase.storage.from("designs").upload(path, file);
        if (!upErr) {
          designUrl = path;
          await supabase.from("uploaded_designs").insert({ order_id: order.id, file_url: path, file_name: file.name });
        }
      }

      // Fire notification (best-effort)
      supabase.functions.invoke("notify-order", { body: { order_number, ...form, estimated_total: estimate.total, design_path: designUrl } }).catch(() => {});

      setDone({ order_number: order.order_number, total: estimate.total });
    } catch (e: any) {
      toast.error(e.message || "Gagal mengirim pesanan");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <section className="py-16 md:py-24">
        <Seo title="Pesanan Diterima — MGI ADS" path="/pesan" />
        <div className="container-mgi max-w-2xl text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center bg-mgi-yellow border-2 border-primary">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-6 font-display text-4xl md:text-5xl">PESANAN DITERIMA!</h1>
          <p className="mt-3 text-muted-foreground">Tim kami akan menghubungi Anda via WhatsApp dalam 1×24 jam untuk konfirmasi & mockup desain.</p>
          <div className="mt-8 border-2 border-primary p-6 text-left bg-secondary">
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Nomor Order</div>
            <div className="font-display text-2xl font-mono">{done.order_number}</div>
            <div className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Estimasi Total</div>
            <div className="font-display text-2xl">{formatIDR(done.total)}</div>
            <p className="mt-3 text-xs text-muted-foreground">Simpan nomor order ini untuk tracking pesanan.</p>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={waLink(`Halo MGI ADS, saya baru saja pesan ${done.order_number}, mohon konfirmasi.`)} target="_blank" rel="noreferrer" className="btn-hard"><MessageCircle className="h-4 w-4" /> Konfirmasi via WA</a>
            <Link to={`/bayar/${done.order_number}`} className="btn-yellow">Lanjut ke Pembayaran</Link>
            <Link to="/tracking" className="btn-outline-hard">Tracking</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Seo title="Form Pemesanan — MGI ADS" description="Isi form pemesanan kaos & clothing custom di MGI ADS. Kalkulator harga otomatis & upload desain." path="/pesan" />
      <section className="border-b-2 border-primary bg-secondary py-12">
        <div className="container-mgi">
          <span className="badge-tag text-mgi-red">Pemesanan</span>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">FORM PEMESANAN</h1>
          <p className="mt-2 text-sm text-muted-foreground">Minimum 1 lusin (12 pcs). Upload desain opsional — tim desain kami bisa bantu gratis.</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-mgi grid gap-8 lg:grid-cols-3">
          <form onSubmit={submit} className="lg:col-span-2 grid gap-5 border-2 border-primary bg-background p-6 md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Nama Lengkap" req><input required value={form.customer_name} onChange={(e) => update("customer_name", e.target.value)} className={inputCls} /></Field>
              <Field label="WhatsApp" req><input required value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} placeholder="08xx..." className={inputCls} /></Field>
              <Field label="Email" req><input required type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} /></Field>
              <Field label="Jenis Produk" req>
                <select value={form.product_type} onChange={(e) => update("product_type", e.target.value)} className={inputCls}>
                  {PRODUCT_OPTIONS.map((p) => <option key={p}>{p}</option>)}
                </select>
              </Field>
              <Field label="Jumlah (pcs)" req><input required type="number" min={12} value={form.quantity} onChange={(e) => update("quantity", Number(e.target.value))} className={inputCls} /></Field>
              <Field label="Bahan">
                <select value={form.material} onChange={(e) => update("material", e.target.value)} className={inputCls}>
                  {MATERIAL_OPTIONS.map((m) => <option key={m}>{m}</option>)}
                </select>
              </Field>
              <Field label="Ukuran"><input value={form.size} onChange={(e) => update("size", e.target.value)} placeholder="Contoh: 5 M, 10 L, 5 XL" className={inputCls} /></Field>
              <Field label="Warna"><input value={form.color} onChange={(e) => update("color", e.target.value)} className={inputCls} /></Field>
            </div>
            <Field label="Upload Desain (opsional, max 10MB)">
              <label className="flex items-center gap-3 border-2 border-dashed border-primary p-4 cursor-pointer bg-secondary">
                <Upload className="h-5 w-5" />
                <span className="text-sm">{file ? file.name : "Pilih file (JPG, PNG, PDF, AI)"}</span>
                <input type="file" className="hidden" accept="image/*,.pdf,.ai,.psd" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              </label>
            </Field>
            <Field label="Catatan Tambahan"><textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows={4} placeholder="Deadline, lokasi sablon/bordir, dll." className={inputCls} /></Field>
            <button type="submit" disabled={submitting} className="btn-hard">{submitting ? "Mengirim…" : "Kirim Pesanan"}</button>
          </form>

          <aside className="border-2 border-primary bg-primary text-primary-foreground p-6 md:p-8 h-fit lg:sticky lg:top-24">
            <div className="flex items-center gap-2"><Calculator className="h-5 w-5 text-mgi-yellow" /><span className="font-mono text-xs uppercase tracking-widest text-mgi-yellow">Kalkulator Estimasi</span></div>
            <div className="mt-6 space-y-3 text-sm">
              <Row k="Produk" v={form.product_type} />
              <Row k="Bahan" v={form.material} />
              <Row k="Jumlah" v={`${form.quantity} pcs`} />
              <Row k="Harga/pcs" v={formatIDR(estimate.unit)} />
            </div>
            <div className="mt-6 border-t border-primary-foreground/20 pt-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary-foreground/60">Estimasi Total</div>
              <div className="font-display text-3xl text-mgi-yellow">{formatIDR(estimate.total)}</div>
              <p className="mt-2 text-[10px] text-primary-foreground/60">*Estimasi belum termasuk ongkir & detail desain khusus. Penawaran final dikonfirmasi tim kami.</p>
            </div>
            <a href={waLink()} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-center gap-2 bg-mgi-yellow border-2 border-mgi-yellow text-primary px-4 py-3 font-bold uppercase tracking-wider text-xs hover:bg-background">
              <MessageCircle className="h-4 w-4" /> Konsultasi WhatsApp
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}

const inputCls = "w-full border-2 border-primary px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-mgi-yellow";
function Field({ label, req, children }: any) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-widest">{label}{req && <span className="text-mgi-red"> *</span>}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-primary-foreground/15 pb-2">
      <span className="text-primary-foreground/60">{k}</span><span className="font-medium text-right">{v}</span>
    </div>
  );
}
