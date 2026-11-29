"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionBadge from "@/components/ui/SectionBadge";

const CATEGORIES = [
  "Company Profile",
  "Landing Page",
  "Toko Online",
  "Sistem Booking",
  "Website Top Up",
  "Sistem Custom",
] as const;

type CategoryType = (typeof CATEGORIES)[number];

interface PricingPlan {
  name: string;
  badge?: string;
  pages: string;
  duration: string;
  price: string;
  domainHosting: string;
  description: string;
  features: { text: string; isBold?: boolean }[];
  isFeatured?: boolean;
}

const PRICING_BY_CATEGORY: Record<CategoryType, [PricingPlan, PricingPlan, PricingPlan]> = {
  "Company Profile": [
    {
      name: "Starter",
      pages: "Hingga 5 halaman",
      duration: "4–7 hari kerja",
      price: "Rp2.100.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Cocok untuk bisnis kecil & UMKM yang ingin hadir secara profesional di dunia digital.",
      features: [
        { text: "Source code dimiliki sepenuhnya" },
        { text: "Responsive mobile & desktop" },
        { text: "SEO on-page dasar" },
        { text: "Pendaftaran ke Google (Search Console + sitemap)" },
        { text: "Email bisnis @namadomain (2 akun)" },
        { text: "Form kontak & WhatsApp button" },
        { text: "SSL & basic security" },
        { text: "Galeri portfolio dinamis" },
        { text: "Google Maps Business setup" },
        { text: "Google Analytics setup" },
        { text: "Google Ads pixel setup" },
      ],
    },
    {
      name: "Growth",
      badge: "★ Paling Populer",
      pages: "Hingga 8 halaman",
      duration: "7–14 hari kerja",
      price: "Rp2.900.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Untuk bisnis yang ingin kelola konten sendiri — panel admin, training, dan marketing digital terintegrasi.",
      isFeatured: true,
      features: [
        { text: "Semua fitur Paket Starter", isBold: true },
        { text: "Blog / artikel dinamis (panel admin)" },
        { text: "Galeri portfolio dinamis" },
        { text: "Training panel admin (1 sesi online)" },
        { text: "Email bisnis @namadomain (hingga 5 akun)" },
        { text: "SEO on-page + meta & sitemap" },
        { text: "Google Analytics setup" },
        { text: "Google Maps Business setup" },
        { text: "Live chat widget integration" },
        { text: "Speed optimization (PageSpeed 85+)" },
        { text: "Free maintenance 1 bulan" },
        { text: "Google Ads pixel setup" },
      ],
    },
    {
      name: "Scale",
      pages: "Hingga 12 halaman",
      duration: "7–14 hari kerja",
      price: "Rp4.200.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Solusi lengkap untuk perusahaan besar yang membutuhkan website premium & performa tinggi.",
      features: [
        { text: "Semua fitur Paket Growth", isBold: true },
        { text: "Google Ads pixel & conversion tracking" },
        { text: "Gratis jasa setup 1 campaign Google Ads" },
        { text: "Multi-bahasa (ID & EN)" },
        { text: "Email bisnis @namadomain (hingga 10 akun)" },
        { text: "Backup otomatis mingguan" },
        { text: "Prioritas support 30 hari" },
        { text: "Free maintenance 3 bulan" },
      ],
    },
  ],
  "Landing Page": [
    {
      name: "Starter",
      pages: "1 Halaman Panjang",
      duration: "3–5 hari kerja",
      price: "Rp1.100.000",
      domainHosting: "Gratis hosting & subdomain / domain tahun pertama",
      description:
        "Solusi hemat untuk promosi 1 produk, jasa, atau promo spesifik yang fokus langsung ke konversi WhatsApp.",
      features: [
        { text: "1 Halaman landing page terstruktur" },
        { text: "Struktur konversi fokus call-to-action (CTA)" },
        { text: "Desain responsive mobile-first" },
        { text: "Tombol direct WhatsApp terintegrasi pesan otomatis" },
        { text: "Form registrasi / leads capture dasar" },
        { text: "SEO on-page dasar & pendaftaran Google" },
        { text: "SSL security & fast cloud hosting 1 tahun" },
      ],
    },
    {
      name: "Growth",
      badge: "★ Paling Populer",
      pages: "Landing Page High-Converting",
      duration: "4–7 hari kerja",
      price: "Rp1.800.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Desain persuasif berbasis psikologi penjualan, animasi interaktif, dan tracking analitik iklan siap jalan.",
      isFeatured: true,
      features: [
        { text: "Semua fitur Paket Starter", isBold: true },
        { text: "Copywriting persuasif dengan kerangka AIDA" },
        { text: "Animasi interaktif modern & micro-interactions" },
        { text: "Integrasi Google Tag Manager & Meta (FB) Pixel" },
        { text: "Google Analytics 4 setup" },
        { text: "Speed optimization (PageSpeed 90+)" },
        { text: "Free maintenance & revisi 1 bulan" },
      ],
    },
    {
      name: "Scale",
      pages: "Full Funnel & Thank You Page",
      duration: "5–9 hari kerja",
      price: "Rp2.600.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Landing page level korporat / campaign iklan skala besar dengan custom funnel, split tracking, dan otomasi.",
      features: [
        { text: "Semua fitur Paket Growth", isBold: true },
        { text: "Halaman Thank You / Konfirmasi terpisah" },
        { text: "Integrasi Webhook / CRM / Notifikasi Email" },
        { text: "Gratis jasa setup 1 campaign Google Ads" },
        { text: "A/B testing section layout" },
        { text: "Prioritas support 30 hari" },
        { text: "Free maintenance 3 bulan" },
      ],
    },
  ],
  "Toko Online": [
    {
      name: "Starter",
      pages: "Katalog hingga 20 produk",
      duration: "7–10 hari kerja",
      price: "Rp2.800.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Website katalog belanja praktis yang langsung mengarahkan checkout pesanan ke WhatsApp admin.",
      features: [
        { text: "Katalog hingga 20 produk rapi & menarik" },
        { text: "Order langsung terformat ke WhatsApp" },
        { text: "Galeri produk & varian (warna/ukuran)" },
        { text: "Mobile-first shopping experience" },
        { text: "Email bisnis @namadomain (2 akun)" },
        { text: "SEO dasar & Google Search Console" },
        { text: "SSL security & Google Maps setup" },
      ],
    },
    {
      name: "Growth",
      badge: "★ Paling Populer",
      pages: "Katalog hingga 100 produk",
      duration: "10–18 hari kerja",
      price: "Rp4.500.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Toko online mandiri dengan panel admin (CMS) untuk update produk, cek ongkir otomatis, dan kelola stok.",
      isFeatured: true,
      features: [
        { text: "Semua fitur Paket Starter", isBold: true },
        { text: "Panel admin (CMS) kelola produk & stok mandiri" },
        { text: "Training penggunaan panel admin (1 sesi)" },
        { text: "Fitur kalkulasi ongkir otomatis ekspedisi" },
        { text: "Manajemen diskon & voucher promo" },
        { text: "Database pelanggan & riwayat pesanan" },
        { text: "Speed optimization & maintenance 1 bulan" },
      ],
    },
    {
      name: "Scale",
      pages: "Full E-Commerce + Payment Gateway",
      duration: "14–25 hari kerja",
      price: "Rp7.500.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Platform e-commerce lengkap dengan payment gateway otomatis (QRIS, VA, Kartu), notifikasi, dan akun pelanggan.",
      features: [
        { text: "Semua fitur Paket Growth", isBold: true },
        { text: "Integrasi Payment Gateway otomatis (QRIS, VA, E-Wallet)" },
        { text: "Notifikasi otomatis WhatsApp & Email ke pembeli" },
        { text: "Sistem login / akun member pelanggan" },
        { text: "Laporan penjualan & analitik omzet" },
        { text: "Prioritas support & backup mingguan" },
        { text: "Free maintenance 3 bulan" },
      ],
    },
  ],
  "Sistem Booking": [
    {
      name: "Starter",
      pages: "Jadwal & Reservasi Standar",
      duration: "7–10 hari kerja",
      price: "Rp2.900.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Cocok untuk klinik, salon, lapangan olahraga, foto studio, atau villa dengan alur reservasi via WhatsApp.",
      features: [
        { text: "Pilihan layanan, jadwal, & slot waktu" },
        { text: "Form booking langsung kirim data ke WhatsApp" },
        { text: "Katalog layanan & pricelist interaktif" },
        { text: "Tampilan responsif mobile & tablet" },
        { text: "Email bisnis @namadomain (2 akun)" },
        { text: "Google Maps Business & SEO dasar" },
        { text: "SSL sertifikat & hosting cepat 1 tahun" },
      ],
    },
    {
      name: "Growth",
      badge: "★ Paling Populer",
      pages: "Sistem Reservasi Dinamis",
      duration: "10–18 hari kerja",
      price: "Rp4.900.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Sistem booking otomatis dengan panel admin untuk mengatur kuota jadwal, jam operasional, dan data reservasi.",
      isFeatured: true,
      features: [
        { text: "Semua fitur Paket Starter", isBold: true },
        { text: "Panel admin kelola jadwal, kuota & slot waktu" },
        { text: "Training admin pengelolaan jadwal (1 sesi)" },
        { text: "Status reservasi (Pending, Confirmed, Completed)" },
        { text: "Database klien & histori reservasi" },
        { text: "Pengingat jadwal otomatis ke WhatsApp klien" },
        { text: "Free maintenance & support 1 bulan" },
      ],
    },
    {
      name: "Scale",
      pages: "Multi-Cabang & Payment Gateway",
      duration: "15–25 hari kerja",
      price: "Rp8.000.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Solusi booking enterprise dengan multi-lokasi/cabang, multi-staf/dokter, dan pembayaran DP online otomatis.",
      features: [
        { text: "Semua fitur Paket Growth", isBold: true },
        { text: "Dukungan multi-cabang & multi-petugas/staf" },
        { text: "Pembayaran DP / Lunas otomatis via QRIS & VA" },
        { text: "Sinkronisasi kalender (Google Calendar API)" },
        { text: "Laporan okupansi & analitik pendapatan" },
        { text: "Backup data otomatis & prioritas support" },
        { text: "Free maintenance 3 bulan" },
      ],
    },
  ],
  "Website Top Up": [
    {
      name: "Starter",
      pages: "Katalog Top Up Semi-Otomatis",
      duration: "7–12 hari kerja",
      price: "Rp3.200.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Solusi bagi yang ingin memulai bisnis top up game/voucher digital dengan format transaksi WhatsApp terstruktur.",
      features: [
        { text: "Katalog game terpopuler (MLBB, FF, Genshin, dll)" },
        { text: "Input User ID, Server ID & validasi dasar" },
        { text: "Pilihan nominal diamond / voucher rapi" },
        { text: "Order otomatis tersusun ke WhatsApp admin" },
        { text: "Tampilan dark mode gaming yang elegan" },
        { text: "SEO dasar & Google Search Console" },
        { text: "SSL security & cloud server cepat" },
      ],
    },
    {
      name: "Growth",
      badge: "★ Paling Populer",
      pages: "Otomatis API Supplier & Payment",
      duration: "12–20 hari kerja",
      price: "Rp5.800.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Platform top up instan 24 jam nonstop terhubung langsung ke API supplier produk digital dan QRIS real-time.",
      isFeatured: true,
      features: [
        { text: "Semua fitur Paket Starter", isBold: true },
        { text: "Integrasi API Supplier produk digital (VIP, Digiflazz, dll)" },
        { text: "Cek Nickname / ID game otomatis real-time" },
        { text: "Payment Gateway otomatis QRIS & E-Wallet" },
        { text: "Transaksi sukses dalam hitungan detik tanpa admin" },
        { text: "Panel admin monitoring transaksi & margin profit" },
        { text: "Free maintenance 1 bulan" },
      ],
    },
    {
      name: "Scale",
      pages: "Sistem Member, Reseller & VIP",
      duration: "20–30 hari kerja",
      price: "Rp9.500.000",
      domainHosting: "Gratis domain (.com) & hosting tahun pertama",
      description:
        "Ekosistem website top up lengkap dengan level harga berjenjang (Member, Reseller, VIP) dan sistem deposit saldo.",
      features: [
        { text: "Semua fitur Paket Growth", isBold: true },
        { text: "Sistem tier harga (Publik, Reseller, Mitra VIP)" },
        { text: "Sistem deposit saldo akun pengguna" },
        { text: "Multi-channel payment gateway fallback" },
        { text: "Proteksi bot, DDoS, & anti-fraud security" },
        { text: "Laporan mutasi saldo & rekap keuangan lengkap" },
        { text: "Prioritas support & free maintenance 3 bulan" },
      ],
    },
  ],
  "Sistem Custom": [
    {
      name: "Starter",
      pages: "Aplikasi Web MVP / Internal",
      duration: "10–15 hari kerja",
      price: "Rp3.500.000",
      domainHosting: "Gratis domain & server cloud tahun pertama",
      description:
        "Digitalisasi kebutuhan spesifik operasional bisnis dengan alur input dan pengelolaan data yang efisien.",
      features: [
        { text: "Full coding (Next.js / Node.js / database modern)" },
        { text: "Sistem autentikasi & hak akses pengguna" },
        { text: "Operasi CRUD data sesuai alur bisnis Anda" },
        { text: "UI responsif, bersih & mudah dioperasikan" },
        { text: "Source code diserahkan sepenuhnya tanpa lock-in" },
        { text: "Deployment ke cloud VPS & setup SSL" },
        { text: "Garansi bebas bug pengerjaan" },
      ],
    },
    {
      name: "Growth",
      badge: "★ Paling Populer",
      pages: "Sistem Informasi Terpadu",
      duration: "15–25 hari kerja",
      price: "Rp6.500.000",
      domainHosting: "Gratis domain & server cloud tahun pertama",
      description:
        "Aplikasi manajemen operasional bisnis dengan dashboard visual, laporan otomatis, dan integrasi API pihak ketiga.",
      isFeatured: true,
      features: [
        { text: "Semua fitur Paket Starter", isBold: true },
        { text: "Dashboard analitik visual & grafik performa" },
        { text: "Ekspor laporan ke PDF / Excel otomatis" },
        { text: "Multi-level permission (Owner, Manager, Staf)" },
        { text: "Integrasi notifikasi WhatsApp / Email API" },
        { text: "Dokumentasi teknis & panduan video penggunaan" },
        { text: "Free maintenance 2 bulan" },
      ],
    },
    {
      name: "Scale",
      pages: "Enterprise Custom Architecture",
      duration: "25–45+ hari kerja",
      price: "Rp12.000.000+",
      domainHosting: "Cloud infrastructure terkonfigurasi & scalable",
      description:
        "Pengembangan sistem berskala enterprise dengan arsitektur modular, keamanan ketat, dan SLA support khusus.",
      features: [
        { text: "Semua fitur Paket Growth", isBold: true },
        { text: "Arsitektur microservices / scalable database" },
        { text: "Integrasi sistem eksternal / legacy ERP API" },
        { text: "Automated backup redundancy & disaster recovery" },
        { text: "Security hardening & audit vulnerability" },
        { text: "Sesi training langsung untuk tim internal" },
        { text: "SLA response time & maintenance 3 bulan" },
      ],
    },
  ],
};

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState<CategoryType>("Company Profile");
  const plans = PRICING_BY_CATEGORY[activeTab];

  return (
    <section className="py-20 md:py-28 bg-[#091124] text-white" id="paket-harga">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Judul dengan Animasi Scroll */}
        <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <SectionBadge variant="dark">PAKET HARGA</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.01em] leading-[1.1] mb-3">
              Pilih paket sesuai <br className="hidden sm:inline" />
              kebutuhan bisnis Anda
            </h2>
            <p className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-slate-300">
              Pilih kategori layanan, lalu sesuaikan paket dengan skala dan tujuan bisnis Anda.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-xs transition ${
                activeTab === cat
                  ? "font-bold bg-amber-400 text-slate-950 shadow-md"
                  : "font-semibold bg-slate-800/80 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pricing Cards 3 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {plans.map((plan, idx) => {
            const isFeatured = plan.isFeatured;
            return (
              <ScrollReveal
                key={plan.name}
                direction="up"
                delay={idx * 150}
                className="h-full"
              >
                <div
                  className={`h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-2 ${
                    isFeatured
                      ? "bg-[#152244] border-2 border-blue-500 shadow-2xl shadow-blue-900/40"
                      : "bg-[#111a33] border border-slate-800 hover:border-slate-600"
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase px-4 py-1 rounded-full tracking-wider shadow">
                      {plan.badge}
                    </div>
                  )}

                  <div>
                    <span
                      className={`text-xs font-bold block mb-1 ${
                        isFeatured ? "text-blue-300" : "text-slate-400"
                      }`}
                    >
                      {activeTab}
                    </span>
                    <h3 className="text-2xl font-extrabold text-white">{plan.name}</h3>
                    <p
                      className={`text-xs mt-1 mb-4 ${
                        isFeatured ? "text-blue-200" : "text-slate-400"
                      }`}
                    >
                      {plan.pages} · {plan.duration}
                    </p>
                    <div className="text-3xl font-extrabold text-white mb-1">
                      {plan.price}
                    </div>
                    <p
                      className={`text-[11px] font-medium mb-6 ${
                        isFeatured ? "text-blue-300" : "text-blue-400"
                      }`}
                    >
                      {plan.domainHosting}
                    </p>
                    <p
                      className={`text-xs mb-6 pb-6 border-b leading-relaxed ${
                        isFeatured
                          ? "text-slate-200 border-blue-900/60"
                          : "text-slate-300 border-slate-800"
                      }`}
                    >
                      {plan.description}
                    </p>

                    <span
                      className={`text-[11px] font-bold block mb-3 uppercase tracking-wider ${
                        isFeatured ? "text-blue-300" : "text-slate-400"
                      }`}
                    >
                      Fitur Termasuk:
                    </span>
                    <ul
                      className={`space-y-2.5 text-xs mb-8 ${
                        isFeatured ? "text-slate-200" : "text-slate-300"
                      }`}
                    >
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <span
                            className={`font-bold ${
                              isFeatured ? "text-amber-400" : "text-blue-400"
                            }`}
                          >
                            ✓
                          </span>
                          {feat.isBold ? <strong>{feat.text}</strong> : feat.text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <a
                      className={`block w-full py-3.5 text-center text-xs font-bold rounded-xl transition shadow-lg ${
                        isFeatured
                          ? "bg-blue-600 hover:bg-blue-500 text-white"
                          : "bg-slate-800 hover:bg-slate-700 text-white"
                      }`}
                      href={`https://wa.me/6285735828392?text=Halo%20Varawebs%2C%20saya%20tertarik%20Paket%20${encodeURIComponent(
                        plan.name
                      )}%20${encodeURIComponent(activeTab)}%20(${encodeURIComponent(
                        plan.price
                      )})`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Pilih Paket ini
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Trust Pillars / Payment Guarantee */}
        <ScrollReveal direction="up" delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-slate-800/80 mb-8">
            <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 flex flex-col items-center sm:items-start text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                <i className="fa-solid fa-credit-card text-xl"></i>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Pembayaran 3 termin</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tidak perlu lunas di depan — biaya dibagi 3 tahap: saat mulai, saat progres, dan pelunasan setelah website siap online.
              </p>
            </div>

            <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 flex flex-col items-center sm:items-start text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3">
                <i className="fa-solid fa-arrows-rotate text-xl"></i>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Revisi desain sepuasnya</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Desain direvisi terus sampai Anda benar-benar puas — tanpa batas jumlah revisi selama masa pengerjaan.
              </p>
            </div>

            <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 flex flex-col items-center sm:items-start text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3">
                <i className="fa-solid fa-bolt text-xl"></i>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Garansi live &amp; PageSpeed 85+</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Website dijamin tayang (live) dengan skor Google PageSpeed di atas 85 — cepat dibuka di HP maupun desktop.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="text-center text-xs text-slate-400">
          <p className="mb-2">
            Semua paket sudah termasuk pengerjaan + domain (.com) &amp; hosting gratis 1 tahun pertama. Fitur dapat disesuaikan dengan kebutuhan.
          </p>
          <a className="text-blue-400 font-bold hover:underline" href="/harga/">
            Lihat detail harga →
          </a>
        </div>
      </div>
    </section>
  );
}
