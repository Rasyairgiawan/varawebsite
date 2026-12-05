export const CLIENT_LOGOS = [
  "SHANAYA SANCTUARY",
  "JURNAL MENGAJAR",
  "RUMAH TERAPI",
  "GEROBAK",
  "LUMEA AESTHETIC CLINIC",
  "SIT TUNAS CENDEKIA",
  "STUFFSUS",
  "VOYAGECORP",
  "VELOUR",
  "PORTOFOLIO PRIBADI",
  "TUKANG SIAP",
];

type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  tagline: string;
  desc: string;
  theme: string;
  featured: boolean;
  icon: string;
  image: string;
  video?: string;
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: "Rumah Terapi",
    category: "Website Klinik Fisioterapi",
    tagline: "RUMAH TERAPI",
    desc: "Website klinik fisioterapi dengan informasi layanan dan jadwal terapi.",
    image: "/portofolio/rumah-terapi.webp",
    video: "/vidio/rumahterapi.mp4",
    theme: "bg-slate-900 text-white",
    featured: true,
    icon: "fa-solid fa-stethoscope",
  },
  {
    id: 2,
    title: "Shanaya Sanctuary",
    category: "Website Villa & Hotel",
    tagline: "SHANAYA SANCTUARY",
    desc: "Website untuk menampilkan informasi dan pengalaman menginap di villa.",
    image: "/portofolio/shanaya-sanctuary.webp",
    video: "/vidio/shanayaresort.mp4",
    theme: "bg-sky-950 text-white",
    featured: true,
    icon: "fa-solid fa-hotel",
  },
  {
    id: 3,
    title: "Jurnal Mengajar",
    category: "Teaching Journal & School Management App",
    tagline: "JURNAL MENGAJAR",
    desc: "Aplikasi jurnal mengajar dan pengelolaan aktivitas sekolah.",
    image: "/portofolio/jurnalmengajar.png",
    theme: "bg-blue-950 text-white",
    featured: false,
    icon: "fa-solid fa-book-open",
  },
  {
    id: 4,
    title: "Gerobak",
    category: "Food Ordering & Culinary Management App",
    tagline: "GEROBAK",
    desc: "Aplikasi pemesanan makanan dan pengelolaan usaha kuliner.",
    image: "/portofolio/gerobak.jpeg",
    theme: "bg-amber-950 text-white",
    featured: false,
    icon: "fa-solid fa-utensils",
  },
  {
    id: 5,
    title: "Lumea Aesthetic Clinic",
    category: "Website Klinik Estetika",
    tagline: "LUMEA AESTHETIC CLINIC",
    desc: "Website klinik estetika untuk memperkenalkan layanan dan informasi klinik.",
    image: "/portofolio/lumea.webp",
    video: "/vidio/lumea.mp4",
    theme: "bg-rose-950 text-white",
    featured: true,
    icon: "fa-solid fa-spa",
  },
  {
    id: 6,
    title: "SIT Tunas Cendekia",
    category: "PPDB Online · Website Sekolah",
    tagline: "SIT TUNAS CENDEKIA",
    desc: "Website sekolah dengan informasi pendidikan dan pendaftaran siswa baru.",
    image: "/portofolio/scholl.png",
    video: "/vidio/smartschool.mp4",
    theme: "bg-emerald-950 text-white",
    featured: false,
    icon: "fa-solid fa-graduation-cap",
  },
  {
    id: 7,
    title: "Stuffsus",
    category: "E-commerce Fashion & Apparel",
    tagline: "STUFFSUS",
    desc: "Website e-commerce untuk katalog dan penjualan produk fashion.",
    image: "/portofolio/stuffsus.webp",
    theme: "bg-slate-950 text-white",
    featured: false,
    icon: "fa-solid fa-shirt",
  },
  {
    id: 8,
    title: "VoyageCorp",
    category: "Web App Travel Korporat",
    tagline: "VOYAGECORP",
    desc: "Aplikasi web untuk kebutuhan perjalanan korporat.",
    image: "/portofolio/voyagecorp.webp",
    video: "/vidio/voyagecorp.mp4",
    theme: "bg-indigo-950 text-white",
    featured: true,
    icon: "fa-solid fa-plane-departure",
  },
  {
    id: 9,
    title: "Velour",
    category: "App e-commerce Fashion & Apparel",
    tagline: "VELOUR",
    desc: "Aplikasi e-commerce untuk produk fashion dan apparel.",
    image: "/portofolio/velour.png",
    theme: "bg-neutral-950 text-white",
    featured: false,
    icon: "fa-solid fa-bag-shopping",
  },
  {
    id: 10,
    title: "Portofolio Pribadi",
    category: "Website Personal Branding",
    tagline: "PORTOFOLIO PRIBADI",
    desc: "Website personal branding untuk menampilkan profil dan karya.",
    image: "/portofolio/portofolio-pribadi.webp",
    theme: "bg-violet-950 text-white",
    featured: false,
    icon: "fa-solid fa-briefcase",
  },
  {
    id: 11,
    title: "Tukang Siap",
    category: "Aplikasi On-Demand Service",
    tagline: "TUKANG SIAP",
    desc: "Aplikasi layanan on-demand untuk menghubungkan pengguna dengan jasa.",
    image: "/portofolio/tukangsiap.png",
    theme: "bg-orange-950 text-white",
    featured: false,
    icon: "fa-solid fa-screwdriver-wrench",
  },
];

export const REELS_DATA = [
  {
    id: 1,
    title: "Rumah Terapi",
    badge: "Varawebs",
    subtitle: "Website klinik fisioterapi",
    url: "https://www.instagram.com/varawebs/",
    highlight: false,
    image: "/portofolio/rumah-terapi.webp",
  },
  {
    id: 2,
    title: "Shanaya Sanctuary",
    badge: "Varawebs",
    subtitle: "Website villa & hotel",
    url: "https://www.instagram.com/varawebs/",
    highlight: true,
    image: "/portofolio/shanaya-sanctuary.webp",
  },
  {
    id: 3,
    title: "Lumea Aesthetic Clinic",
    badge: "Varawebs",
    subtitle: "Website klinik estetika",
    url: "https://www.instagram.com/varawebs/",
    highlight: false,
    image: "/portofolio/lumea.webp",
  },
];

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
};

export type Article = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  gradient: string;
  badge: string;
  image: string;
  sections: ArticleSection[];
};

export const ARTICLES_DATA: Article[] = [
  {
    slug: "instagram-atau-website-untuk-bisnis",
    date: "8 Oktober 2026",
    title: "Sudah Punya Instagram, Masih Perlu Website? Memahami Peran Keduanya",
    excerpt: "Instagram membantu bisnis menjangkau audiens, sementara website menjadi pusat informasi yang lebih terstruktur. Pelajari kapan keduanya saling melengkapi.",
    gradient: "from-emerald-200 via-cyan-200 to-sky-400",
    badge: "Strategi Digital",
    image: "/portofolio/shanaya-sanctuary.webp",
    sections: [
      {
        heading: "Instagram dan website punya peran berbeda",
        paragraphs: [
          "Instagram membantu bisnis ditemukan melalui konten dan interaksi sehari-hari. Namun, informasi penting seperti daftar layanan, harga, lokasi, dan cara memesan sering tersebar di bio, unggahan, sorotan, atau pesan langsung.",
          "Website dapat menjadi pusat informasi yang lebih terstruktur. Pengunjung bisa membaca penawaran, melihat portofolio, memahami proses layanan, dan menghubungi bisnis dari satu tempat.",
        ],
      },
      {
        heading: "Kapan bisnis perlu memiliki website?",
        paragraphs: [
          "Website berguna ketika calon pelanggan sering menanyakan hal yang sama, membutuhkan informasi lengkap sebelum membeli, atau ingin membandingkan layanan. Halaman FAQ, katalog, profil perusahaan, dan formulir kontak membantu menjawab kebutuhan tersebut.",
          "Website juga memberi bisnis alamat digital sendiri. Konten media sosial dapat berubah mengikuti platform, sedangkan informasi di website dikelola langsung oleh pemilik bisnis.",
        ],
      },
      {
        heading: "Hubungkan media sosial dengan website",
        paragraphs: [
          "Gunakan profil sosial untuk menarik perhatian, lalu arahkan pengunjung ke halaman website yang relevan. Tautan sebaiknya menuju halaman layanan atau produk tertentu, bukan hanya halaman utama yang membuat pengunjung mencari lagi.",
          "Pastikan pesan, foto, nama layanan, dan informasi kontak konsisten di semua kanal. Tambahkan tombol WhatsApp atau formulir yang jelas agar langkah berikutnya mudah ditemukan.",
        ],
      },
      {
        heading: "Mulai dari kebutuhan yang paling penting",
        paragraphs: [
          "Bisnis tidak harus membangun banyak halaman sejak awal. Mulailah dari profil singkat, layanan utama, contoh pekerjaan, pertanyaan umum, dan cara menghubungi tim.",
          "Tinjau pertanyaan pelanggan secara berkala. Informasi yang paling sering dicari dapat menjadi panduan untuk memperbaiki struktur dan isi website.",
        ],
      },
    ],
  },
  {
    slug: "website-lambat-dan-penjualan",
    date: "8 Oktober 2026",
    title: "Website Lambat dan Pengalaman Pengunjung: Cara Mengecek serta Memperbaikinya",
    excerpt: "Kenali penyebab umum halaman lambat, cara mengukur performa, dan langkah optimasi yang dapat dilakukan secara bertahap.",
    gradient: "from-yellow-200 via-orange-400 to-red-600",
    badge: "Performa Website",
    image: "/portofolio/rumah-terapi.webp",
    sections: [
      {
        heading: "Mengapa kecepatan website penting?",
        paragraphs: [
          "Pengunjung biasanya datang dengan tujuan tertentu: mencari informasi, membandingkan pilihan, atau melakukan pemesanan. Jika halaman terasa lambat, pengalaman tersebut terhambat sebelum mereka melihat penawaran bisnis.",
          "Kecepatan bukan sekadar angka teknis. Halaman yang cepat dan stabil membuat konten lebih mudah dijelajahi, terutama pada ponsel dan jaringan yang tidak selalu konsisten.",
        ],
      },
      {
        heading: "Penyebab umum website lambat",
        paragraphs: [
          "Gambar berukuran besar sering menjadi penyebab utama. Foto yang tidak dikompres atau dikirim dalam ukuran jauh melebihi kebutuhan layar membuat browser mengunduh lebih banyak data.",
          "Skrip pihak ketiga, font yang terlalu banyak, efek animasi berat, dan server yang lambat juga dapat menambah waktu muat. Periksa halaman nyata, bukan hanya halaman beranda, karena halaman berbeda dapat memiliki beban yang berbeda.",
        ],
      },
      {
        heading: "Cara mengecek performa",
        paragraphs: [
          "Mulai dengan membuka website dari ponsel dan jaringan seluler. Perhatikan apakah konten utama segera terlihat, tombol dapat digunakan, dan tata letak tidak berpindah-pindah saat aset dimuat.",
          "Gunakan Lighthouse atau PageSpeed Insights untuk menemukan sumber masalah. Lihat metrik dan rekomendasi yang muncul sebagai petunjuk, lalu ulangi pengukuran setelah perubahan agar dampaknya dapat dibandingkan.",
        ],
      },
      {
        heading: "Urutan perbaikan yang praktis",
        paragraphs: [
          "Kompres gambar, pilih format yang sesuai, dan hindari memuat gambar besar sebelum dibutuhkan. Muat skrip eksternal hanya ketika fitur tersebut benar-benar diperlukan.",
          "Setelah itu, periksa font, cache, dan respons server. Lakukan perubahan satu per satu supaya penyebab perbaikan dapat diketahui dan tampilan website tetap konsisten.",
        ],
      },
    ],
  },
  {
    slug: "website-template-vs-custom-coding",
    date: "8 Oktober 2026",
    title: "Website Template vs Custom Coding: Mana yang Sesuai untuk Bisnis Anda?",
    excerpt: "Pahami perbedaan template dan custom coding serta cara memilih pendekatan sesuai kebutuhan, anggaran, dan rencana bisnis.",
    gradient: "from-indigo-900 via-slate-900 to-purple-900",
    badge: "Custom Coding",
    image: "/portofolio/voyagecorp.webp",
    sections: [
      {
        heading: "Apa perbedaan template dan custom coding?",
        paragraphs: [
          "Website berbasis template menggunakan struktur dan komponen yang sudah tersedia. Pemilik bisnis menyesuaikan konten, warna, dan beberapa bagian tampilan agar sesuai dengan kebutuhan.",
          "Custom coding membangun komponen dan alur sesuai kebutuhan proyek. Pendekatan ini memberi kendali lebih besar, tetapi memerlukan perencanaan, waktu pengerjaan, dan pemeliharaan yang sesuai.",
        ],
      },
      {
        heading: "Kapan template menjadi pilihan yang tepat?",
        paragraphs: [
          "Template dapat cocok untuk bisnis yang perlu hadir secara online dengan cepat, memiliki kebutuhan halaman yang umum, dan ingin mengelola konten sendiri dengan alur sederhana.",
          "Sebelum memilih, periksa apakah template mendukung fitur yang benar-benar dibutuhkan, mudah digunakan di ponsel, dan tidak membawa banyak komponen yang tidak akan dipakai.",
        ],
      },
      {
        heading: "Kapan custom coding lebih sesuai?",
        paragraphs: [
          "Custom coding dapat dipertimbangkan ketika proses bisnis memiliki alur khusus, perlu integrasi dengan sistem lain, atau membutuhkan pengalaman yang tidak dapat dicapai dengan penyesuaian template biasa.",
          "Nilai proyek dari keseluruhan kebutuhan: fungsi, kemudahan pengelolaan, performa, keamanan, serta siapa yang akan merawatnya setelah website diluncurkan.",
        ],
      },
      {
        heading: "Gunakan kebutuhan bisnis sebagai dasar keputusan",
        paragraphs: [
          "Buat daftar fitur wajib, batas anggaran, waktu peluncuran, dan sumber daya untuk pemeliharaan. Dengan daftar ini, perbandingan menjadi lebih terukur daripada hanya membandingkan biaya awal.",
          "Apa pun pendekatannya, pastikan informasi mudah ditemukan, tampilan responsif, dan pengunjung dapat menyelesaikan tujuan utama tanpa langkah yang membingungkan.",
        ],
      },
    ],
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