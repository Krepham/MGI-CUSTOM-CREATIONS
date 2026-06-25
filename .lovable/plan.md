# MGI Advertising — Website Profesional

Proyek besar ini akan dibangun bertahap. Sebelum mulai, saya butuh konfirmasi beberapa hal kunci agar hasil sesuai ekspektasi.

## Ringkasan yang akan dibangun

Website conversion-focused untuk MGI ADS dengan 8 halaman publik + dashboard admin, backend Lovable Cloud (database, auth, storage, edge functions), serta integrasi WhatsApp & email otomatis.

## Pertanyaan / asumsi yang perlu dikonfirmasi

1. **Branding visual** — Anda menyebut "branding yang dilampirkan" dan "mockup yang telah disediakan", tapi saya tidak melihat file/gambar terlampir di chat. Mohon upload:
   - Logo MGI ADS
   - Mockup kaos/hoodie/desain untuk portfolio & katalog
   
   Tanpa ini, saya akan **generate placeholder mockup** via AI image gen dan logo tipografi sementara. Konfirmasi: lanjut dengan generated assets, atau Anda upload dulu?

2. **Pembayaran QRIS & transfer bank** — Anda butuh:
   - **Opsi A (sederhana, gratis):** Halaman manual — tampilkan QRIS statis (gambar) + nomor rekening + upload bukti transfer → admin verifikasi manual. Tidak butuh provider.
   - **Opsi B (otomatis):** Integrasi payment gateway (Midtrans/Xendit) untuk verifikasi QRIS realtime. Butuh akun + API key dari Anda.
   
   Default saya: **Opsi A** (cocok untuk konveksi UMKM dan tidak perlu setup eksternal).

3. **Email otomatis ke krepham001@gmail.com** — Saya akan pakai **Lovable Emails** (built-in, butuh setup domain pengirim sekali). Email akan dikirim *ke* Gmail Anda dari domain pengirim Lovable, bukan *dari* Gmail. Setuju?

4. **Login admin** — Email/password saja (default), atau perlu Google sign-in juga? Saya akan buat 1 akun admin awal yang Anda atur passwordnya di Project Settings.

5. **Kalkulator harga** — Apakah Anda punya **tarif aktual** per jenis produk × bahan × jumlah? Jika belum, saya pakai contoh tarif placeholder yang mudah Anda edit nanti via dashboard admin.

6. **Scope MVP vs lengkap** — Membangun *semua* fitur sekaligus akan sangat besar. Saran saya: rilis **Fase 1** dulu (UI lengkap + form + WhatsApp + tracking lookup + email), lalu **Fase 2** (dashboard admin penuh + payment + export Excel). Setuju, atau tetap lakukan semua sekaligus?

## Rencana teknis (jika semua disetujui)

### Stack
- React + Vite + Tailwind + shadcn
- Lovable Cloud: Postgres, Auth, Storage (upload desain & bukti transfer), Edge Functions (email, kalkulator, tracking)
- Lovable Emails untuk notifikasi
- React Router untuk 8 halaman + admin

### Design system
- Tokens HSL di `index.css`: navy `#111B4D` (primary), blue `#4AA0D5` (accent), yellow `#F4D800` (highlight CTA), red `#FF2E2E` (urgency), light gray `#D9DEE3` (surface)
- Font: display tegas (Space Grotesk / Archivo) + body bersih (Inter alternatif lebih netral). Aksen geometris: garis diagonal, badge sudut tajam, pattern halftone print
- Komponen: hero split dengan mockup, kartu produk dengan harga "mulai dari", section keunggulan dengan icon grid, marquee logo bahan, testimoni, CTA WhatsApp floating

### Halaman
1. **Beranda** — hero, USP strip, layanan grid, portfolio teaser, keunggulan, proses, CTA
2. **Katalog** — filter kategori, kartu produk, modal detail dengan tombol pesan
3. **Portfolio** — galeri masonry mockup
4. **Cara Pemesanan** — timeline 6 langkah
5. **Tracking** — input nomor order → tampilkan status pipeline
6. **Tentang** — story, lokasi, peta embed
7. **Kontak** — form + WhatsApp + alamat
8. **Form Pemesanan** (`/pesan`) — multi-step + kalkulator + upload + WhatsApp fallback
9. **Pembayaran** (`/bayar/:orderId`) — QRIS + rekening + upload bukti
10. **Admin** (`/admin/*`) — login, dashboard statistik, produk, pesanan, pembayaran, pelanggan, export

### Database (Lovable Cloud)
```text
profiles(id, role)              -- terpisah: user_roles(user_id, role)
products(id, name, category, material, price_from, image_url, description)
orders(id, order_number, customer_name, whatsapp, email, status, total, notes, created_at)
order_items(id, order_id, product_id, qty, size, material, color)
uploaded_designs(id, order_id, file_url)
payments(id, order_id, method, amount, proof_url, status)
tracking_history(id, order_id, status, note, created_at)
```
RLS: customer lihat ordernya sendiri via order_number+email lookup; admin (role) akses penuh. Grants eksplisit untuk `authenticated` + `service_role`; `anon` hanya untuk produk publik.

### SEO
Meta unik per halaman dengan kata kunci: "jasa pembuatan kaos custom Bekasi", "konveksi Bekasi", "sablon custom Jatibening", "jersey custom", "hoodie custom Jakarta". Sitemap.xml, robots, JSON-LD LocalBusiness dengan alamat Caman Raya.

---

**Mohon jawab 6 pertanyaan di atas (terutama #1, #2, #6) lalu saya mulai eksekusi.** Jika Anda ingin saya langsung jalan dengan default semua (generated assets, payment Opsi A, Lovable Emails, email+password admin, harga placeholder, bangun semua sekaligus bertahap), cukup balas **"lanjut dengan default"**.
