export const CLIENT_LOGOS = [
  "RENATA TOUR", "MANDIRI BANANA", "N1 STORE", "KOFIND COFFEE", 
  "DIGIKREATIF", "BERKAH JAYA", "INDOTAMA", "ALVARO", "777 LOGISTIC"
];

type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  tagline: string;
  desc: string;
  url: string;
  theme: string;
  featured: boolean;
  icon: string;
  video?: string;
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: "Rumah Terapi",
    category: "Website Klinik Fisioterapi & Booking Terapi",
    tagline: "RUMAH TERAPI",
    desc: "Website profil klinik & sistem booking jadwal terapi online",
    video: "/vidio/rumahterapi.mp4",
    url: "https://wa.me/6285735828392?text=Halo%20Varawebs%2C%20saya%20tertarik%20website%20seperti%20Rumah%20Terapi",
    theme: "bg-slate-900 text-white",
    featured: true,
    icon: "🏥",
  },
  {
    id: 2,
    title: "Irish Medika",
    category: "Klinik & Apotek",
    tagline: "DARI KLINIK KE RUMAH.",
    desc: "Website company profile untuk Klinik & Apotek Irish Medika, Makassar",
    url: "#",
    theme: "bg-[#faf4f0] text-slate-900",
    featured: false,
    icon: "🏥",
  },
  {
    id: 3,
    title: "Kiranafary Pro Class",
    category: "Edukasi / Beauty Class",
    tagline: "DARI PEMULA KE PRO.",
    desc: "Website company profile untuk Kiranafary Pro Class, Bandung",
    url: "#",
    theme: "bg-[#faf7f5] text-slate-900",
    featured: false,
    icon: "💄",
  },
  {
    id: 4,
    title: "Kofind Coffee Co.",
    category: "E-commerce / Coffee",
    tagline: "DARI ROASTERY KE RUMAHMU.",
    desc: "Website e-commerce Kofind Coffee Co. · Surabaya",
    url: "https://kofindcoffee.com/",
    theme: "bg-[#121212] text-white",
    featured: true,
    icon: "☕",
  },
  {
    id: 5,
    title: "N1STORE",
    category: "Top Up Game / Produk Digital",
    tagline: "DARI KLIK KE DIAMOND.",
    desc: "Platform Top Up Game Instant 24/7",
    url: "https://n1store.store/",
    theme: "bg-[#0e0f1a] text-white",
    featured: true,
    icon: "⚡",
  },
  {
    id: 6,
    title: "Mandiri Banana Indonesia",
    category: "Agribisnis / Pertanian",
    tagline: "DARI HULU KE HILIR.",
    desc: "Website company profile untuk agribisnis Pisang Barangan Jumbo Merah",
    url: "https://mandiribananaindonesia.com/",
    theme: "bg-gradient-to-b from-[#1b3a29] to-[#0f2419] text-white",
    featured: true,
    icon: "🍌",
  },
];

export const REELS_DATA = [
  {
    id: 1,
    title: "Review Struktur Website Bisnis",
    badge: "Bikin Website",
    subtitle: "Tips UX meningkatkan conversion rate",
    views: "1.168 views",
    url: "https://www.instagram.com/reel/Db5QbLhRNKm/",
    highlight: false,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBBzIsBt6j9GGuB3NNeKYvjcgMGUDEnj6gWcFN32Bopgh6ePaQY6bC775uDhDXtWfkRY5VqYdak0ruduyMnoR7cckHdEtPy4IGI8NIQLEZcK9RpRUa3WcdNMeAnzo2wBWG2MAbVqMZDFrXeA--QTQW5sZFhySfvFEeoaJL_DU_Z2E5uwCbjVIqG93zqh536sMjVn6QwH2JbpCoItPXpbVZTi3TrLOSSUI3tb12mYA",
  },
  {
    id: 2,
    title: "Tour / Travel?",
    badge: "Punya Bisnis",
    subtitle: "Website yang bikin calon tamu langsung booking",
    views: "51,3K views",
    url: "https://www.instagram.com/reel/Dd3EUUwoNH_/",
    highlight: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAp0mvY_vI9qA3zwh3U6xf9svlo3RNA-WXVE4lMjb2d1tQJuqWoFBfDxromXqd-jVvEGlA-ymMDTTQYlt1hyUeiNoxMopdt9GiiVtYMsBokSzEQtQql4jtgF0aJubvmM3WRdK1pkaCfIrrR-lVuNKQJgm_lLzbsY8XNDQpRMfVoqVmNoo0cTlXfslrV4EF0JigtqZ46A9iiSVCZs_Nun8R79ayo4xZ-n6hT0awmuw",
  },
  {
    id: 3,
    title: "Koding Custom vs Template",
    badge: "Booking Pasien Klinik",
    subtitle: "Mana yang bikin web loading 1 detik?",
    views: "1.842 views",
    url: "https://www.instagram.com/varawebs/",
    highlight: false,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVO-JdSd0YgH1pzBqTqOcaJ4EfvSSiCeQO8JSiZJOKMP0TDIR3DhAe6JBCrHmdREu1477HLi2-MR3CEDW5XPwIMrLDcPgjQAkC9af6_zI3UOXV3vCB9FOTMWpUpL0pyv3uz6psxpr8lw9oxTHiJ4iKHvseIZAc3M-EbUR1BmMmL6-FHloP3lamUeBZB5LFHtD_L8S8bTFJBt_pCXzbT0DKjuhJeh1h1q6lLvBWSA",
  },
];

export const ARTICLES_DATA = [
  {
    slug: "instagram-atau-website-untuk-bisnis",
    date: "8 Oktober 2026",
    title: "Sudah Punya Instagram, Masih Perlu Website? Ini Jawabannya Berdasarkan Data 2026",
    excerpt: "Instagram bagus untuk menarik perhatian, tapi belum cukup untuk meyakinkan pembeli. Simak data 2026 soal jangkauan organik dan perilaku calon pelanggan.",
    gradient: "from-emerald-200 via-cyan-200 to-sky-400",
    badge: "Villa Modern",
  },
  {
    slug: "website-lambat-dan-penjualan",
    date: "8 Oktober 2026",
    title: "Website Lambat Diam-diam Menggerus Penjualan: Ini Datanya dan Cara Mengeceknya",
    excerpt: "Lebih dari separuh pengunjung HP pergi jika website butuh lebih dari 3 detik untuk terbuka. Simak data kecepatan website dan dampaknya ke penjualan.",
    gradient: "from-yellow-200 via-orange-400 to-red-600",
    badge: "Memuat 4.8s...",
  },
  {
    slug: "website-template-vs-custom-coding",
    date: "8 Oktober 2026",
    title: "Website Template vs Full Custom Coding: Mana yang Lebih Menguntungkan untuk Bisnis Anda?",
    excerpt: "Template terlihat lebih murah di awal, tapi bagaimana dengan kredibilitas, kecepatan, dan keamanan? Bandingkan berdasarkan data.",
    gradient: "from-indigo-900 via-slate-900 to-purple-900",
    badge: "</> CUSTOM 99/100",
  },
];

export const FAQ_DATA = [
  {
    q: "Berapa lama proses pembuatan website sampai selesai?",
    a: "Untuk landing page berkisar 3–5 hari kerja, company profile paket Starter 4–7 hari kerja, sedangkan paket Growth & Scale sekitar 7–14 hari kerja sejak materi lengkap kami terima."
  },
  {
    q: "Apakah harga sudah termasuk domain dan hosting?",
    a: "Sudah! Semua paket termasuk gratis domain (.com) dan cloud hosting cepat dengan SSL untuk tahun pertama tanpa biaya tersembunyi."
  },
  {
    q: "Apakah saya bisa mengedit konten website sendiri nanti?",
    a: "Tentu bisa. Mulai paket Growth, website dilengkapi panel admin (CMS) yang mudah digunakan tanpa paham koding, ditambah 1 sesi training online."
  },
  {
    q: "Bagaimana sistem dan skema pembayarannya?",
    a: "Kami menerapkan skema ringan 3 termin: DP saat mulai, termin kedua saat progres desain, dan pelunasan setelah website siap online."
  },
  {
    q: "Apakah desain bisa dikustom dan berapa kali revisinya?",
    a: "Desain dibuat full custom sesuai karakter brand Anda. Kami memberikan fasilitas revisi desain sepuasnya tanpa batas jumlah selama masa pengerjaan."
  },
  {
    q: "Apakah website sudah mobile friendly di semua perangkat?",
    a: "Pasti. Seluruh website dirancang responsive-first sehingga tampil rapi dan cepat dibuka di HP, tablet, maupun desktop."
  }
];