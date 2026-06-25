export const SITE = {
  name: "MGI ADS",
  fullName: "MGI Advertising",
  tagline: "Konveksi & Sablon Custom Premium",
  whatsapp: "6285798204529",
  whatsappDisplay: "0857-9820-4529",
  whatsappName: "Ilham Hariyanto",
  email: "krepham001@gmail.com",
  address: "Gedung Mega Group Indonesia, Jl. Caman Raya No.50E, Jatibening, Pondok Gede, Bekasi, Jawa Barat 17412",
  shortAddress: "Jatibening, Bekasi",
};

export const waLink = (msg = "Halo MGI ADS, saya ingin konsultasi pemesanan custom clothing.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const formatIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
