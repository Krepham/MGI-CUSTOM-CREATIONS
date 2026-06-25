import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Seo from "@/components/Seo";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function AdminLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { if (data.session) nav("/admin"); });
  }, [nav]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    // Check admin role
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id).eq("role", "admin").maybeSingle();
    if (!roles) { await supabase.auth.signOut(); toast.error("Akun ini bukan admin."); return; }
    nav("/admin");
  };

  return (
    <>
      <Seo title="Admin Login — MGI ADS" path="/admin/login" />
      <section className="py-16 md:py-24">
        <div className="container-mgi max-w-md">
          <span className="badge-tag text-mgi-red">Admin</span>
          <h1 className="mt-3 font-display text-3xl md:text-4xl">LOGIN ADMIN</h1>
          <form onSubmit={submit} className="mt-8 border-2 border-primary bg-background p-6 space-y-4">
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-widest">Email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full border-2 border-primary px-3 py-2.5 text-sm" />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-widest">Password</span>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5 w-full border-2 border-primary px-3 py-2.5 text-sm" />
            </label>
            <button className="btn-hard w-full" disabled={busy}>{busy ? "Masuk…" : "Masuk"}</button>
            <p className="text-xs text-muted-foreground">Belum punya akun admin? Buat akun melalui Project Settings → Users di Lovable Cloud, lalu tambahkan role <code className="font-mono">admin</code> di tabel <code className="font-mono">user_roles</code>.</p>
          </form>
        </div>
      </section>
    </>
  );
}
