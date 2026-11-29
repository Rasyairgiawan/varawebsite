import InfiniteMarquee from "@/components/ui/InfiniteMarquee";
import PricingSection from "@/components/ui/PricingSection";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ServicesFlowchart from "@/components/ui/ServicesFlowchart";
import TestimonialCarousel from "@/components/ui/TestimonialCarousel";
import ReelsCarousel from "@/components/ui/ReelsCarousel";
import FaqAccordion from "@/components/ui/FaqAccordion";
import ContactForm from "@/components/ui/ContactForm";
import CountUpNumber from "@/components/ui/CountUpNumber";
import SectionBadge from "@/components/ui/SectionBadge";

const HERO_PROJECTS = [
  {
    title: "Shanaya Sanctuary",
    category: "Website Villa & Hotel",
    image: "/portofolio/shanaya-sanctuary.webp",
  },
  {
    title: "Jurnal Mengajar",
    category: "Teaching Journal & School Management App",
    image: "/portofolio/jurnalmengajar.png",
  },
  {
    title: "Rumah Terapi",
    category: "Website Klinik Fisioterapi",
    image: "/portofolio/rumah-terapi.webp",
  },
  {
    title: "Gerobak",
    category: "Food Ordering & Culinary Management App",
    image: "/portofolio/gerobak.jpeg",
  },
  {
    title: "Lumea Aesthetic Clinic",
    category: "Website Klinik Estetika",
    image: "/portofolio/lumea.webp",
  },
  {
    title: "SIT Tunas Cendekia",
    category: "PPDB Online · Website Sekolah",
    image: "/portofolio/scholl.png",
  },
  {
    title: "Stuffsus",
    category: "E-commerce Fashion & Apparel",
    image: "/portofolio/stuffsus.webp",
  },
  {
    title: "VoyageCorp",
    category: "Web App Travel Korporat",
    image: "/portofolio/voyagecorp.webp",
  },
  {
    title: "Velour",
    category: "App e-commerce Fashion & Apparel",
    image: "/portofolio/velour.png",
  },
  {
    title: "Portofolio Pribadi",
    category: "Website Personal Branding",
    image: "/portofolio/portofolio-pribadi.webp",
  },
  {
    title: "Tukang Siap",
    category: "Aplikasi On-Demand Service",
    image: "/portofolio/tukangsiap.png",
  },
];

const TOP_ROW_PROJECTS = HERO_PROJECTS.slice(0, 4);
const BOTTOM_ROW_PROJECTS = HERO_PROJECTS.slice(4);

function HeroProjectCard({ item }: { item: (typeof HERO_PROJECTS)[number] }) {
  return (
    <div className="w-[340px] sm:w-[400px] shrink-0 bg-white rounded-2xl border border-slate-200/90 shadow-md overflow-hidden flex flex-col mx-3">
      <div className="bg-slate-50 px-3.5 py-2 border-b border-slate-200/80 flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
        <span className="ml-2 text-[10px] text-slate-400 font-mono truncate">
          {item.title}
        </span>
      </div>
      <div className="relative h-52 bg-slate-100 overflow-hidden">
        <img
          src={item.image}
          alt={`Screenshot ${item.title}`}
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pt-10 pb-3">
          <p className="text-sm font-extrabold text-white leading-tight [text-shadow:0_1px_2px_rgba(0,0,0,0.55)]">
            {item.title}
          </p>
          <p className="text-[10px] text-white/90 mt-0.5 [text-shadow:0_1px_2px_rgba(0,0,0,0.55)]">
            {item.category}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* 1. BEGIN: HeroSection + Portfolio Marquee (Screenshot Asli) */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,#000_70%,transparent_100%)] pointer-events-none opacity-75"></div>

        <ScrollReveal
          direction="up"
          className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center"
        >
          <h1 className="animate-fade-in-up text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0b132b] tracking-[-0.01em] leading-[1.1] mb-5">
            Jasa Pembuatan Website Custom <br className="hidden sm:inline" />
            untuk <span className="text-blue-600">Bisnis &amp; UMKM</span>
          </h1>

          <div className="animate-fade-in-up delay-100 inline-block bg-blue-50/90 text-slate-800 border border-blue-100 rounded-full px-5 py-1.5 text-xs sm:text-sm font-semibold mb-6 shadow-xs">
            Website Company Profile mulai{" "}
            <strong className="font-extrabold text-blue-600">Rp2,1 juta</strong>
          </div>

          <p className="animate-fade-in-up delay-200 max-w-2xl mx-auto text-slate-500 text-[16px] sm:text-[17px] font-medium leading-[1.6] mb-8">
            Jasa pembuatan website, landing page, dan aplikasi custom full
            coding untuk bisnis — cepat, responsive, SEO-friendly, serta siap
            digunakan untuk branding, promosi, dan campaign Google Ads.
          </p>

          <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-9">
            <a
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all"
              href="https://wa.me/6285735828392?text=Halo%20Varawebs%2C%20saya%20ingin%20konsultasi%20gratis%20soal%20website."
              target="_blank"
              rel="noopener noreferrer"
            >
              Konsultasi Gratis
            </a>
            <a
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 shadow-xs transition-all"
              href="#paket-harga"
            >
              <span>Lihat Paket Website</span>
              <span className="text-slate-600">→</span>
            </a>
          </div>

          <div className="animate-fade-in-up delay-400 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-xs sm:text-[13px] font-semibold text-slate-700 mb-14">
            <div className="flex items-center gap-1.5">
              <span className="text-blue-500 font-bold">✓</span>
              <span>Full Custom Coding</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-blue-500 font-bold">✓</span>
              <span>Website &amp; Apps</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-blue-500 font-bold">✓</span>
              <span>SEO Friendly</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-blue-500 font-bold">✓</span>
              <span>Google Ads Ready</span>
            </div>
          </div>
        </ScrollReveal>

        {/* 2 Baris Kartu Portofolio Berlawanan Arah (Screenshot Asli) */}
        <div className="relative z-10 space-y-6 overflow-hidden">
          {/* BARIS ATAS: Bergerak ke KANAN */}
          <div className="w-full overflow-hidden">
            <div className="animate-marquee-right gap-6 px-3">
              {[...TOP_ROW_PROJECTS, ...TOP_ROW_PROJECTS].map((item, idx) => (
                <HeroProjectCard key={idx} item={item} />
              ))}
            </div>
          </div>

          {/* BARIS BAWAH: Bergerak ke KIRI */}
          <div className="w-full overflow-hidden">
            <div className="animate-marquee-left gap-6 px-3">
              {[...BOTTOM_ROW_PROJECTS, ...BOTTOM_ROW_PROJECTS].map(
                (item, idx) => (
                  <HeroProjectCard key={idx} item={item} />
                ),
              )}
            </div>
          </div>
        </div>
      </section>
      {/* END: HeroSection */}

      {/* 2. BEGIN: Tech Stack InfiniteMarquee (Pengganti Dipercaya Oleh) */}
      <InfiniteMarquee />
      {/* END: Tech Stack InfiniteMarquee */}

      {/* 3. BEGIN: AboutSection (1 Foto Founder & Varawebs) */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-100 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Column: Muncul dari Kiri */}
            <ScrollReveal
              direction="left"
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-56 sm:w-64 h-72 sm:h-80 rounded-[50px] overflow-hidden bg-gradient-to-b from-blue-600 to-indigo-700 border-4 border-white shadow-2xl flex flex-col p-4 text-center group">
                <div className="relative z-10 mt-2">
                  <span className="inline-block bg-white/20 backdrop-blur-md text-white text-xs font-bold py-1 px-3.5 rounded-full shadow-sm">
                    Moch. Rasya Irgiawan
                  </span>
                  <p className="text-[11px] text-white/90 font-medium mt-1">
                    Founder &amp; Principal Web Developer
                  </p>
                </div>

                <img
                  alt="Founder Varawebs"
                  className="absolute inset-0 w-full h-full object-cover object-[center_0] group-hover:scale-105 transition-transform duration-300 z-0"
                  src="/founder.png"
                />
              </div>
            </ScrollReveal>

            {/* Content Column: Muncul dari Kanan */}
            <ScrollReveal
              direction="right"
              delay={150}
              className="lg:col-span-7"
            >
              <SectionBadge>TENTANG VARAWEBS</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1] mb-4">
                Membantu bisnis punya aset digital yang rapi &amp; siap promosi
              </h2>
              <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6] mb-8">
                Berdiri sejak 2026 di Malang, Varawebs saya bangun dan kerjakan
                secara langsung untuk membantu bisnis, UMKM, brand, dan
                perusahaan memiliki website profesional yang cepat, mudah
                digunakan, mobile friendly, dan siap mendukung kebutuhan digital
                marketing.
              </p>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4 border-t border-b border-slate-100 py-6 mb-8">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">
                    <CountUpNumber start={2000} end={2026} />
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">
                    Tahun Berdiri
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">
                    <CountUpNumber end={100} />{" "}
                    <span className="text-blue-500 font-light">%</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">
                    Garansi Revisi
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">
                    <CountUpNumber end={100} />{" "}
                    <span className="text-blue-500 font-light">%</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">
                    Mobile Friendly
                  </div>
                </div>
              </div>

              <a
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 transition"
                href="/tentang-kami/"
              >
                Kenali cerita di balik Varawebs
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 5l7 7-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  ></path>
                </svg>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. BEGIN: ValueGridSection */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal direction="up">
            <div className="text-center max-w-4xl mx-auto mb-14">
              <SectionBadge>BUKAN SEKADAR WEBSITE</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.01em] leading-[1.15] text-[#0b1733]">
                Website yang Dibuat untuk Terlihat Profesional, Dipercaya, dan
                Menghasilkan Leads
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {/* Kartu lebar: Desain Karakter Brand */}
            <ScrollReveal direction="up" className="md:col-span-2">
              <div className="group relative h-full overflow-hidden rounded-[26px] border border-slate-200/70 bg-gradient-to-br from-[#f3f7ff] to-[#eaf1ff] p-7 sm:p-9 flex flex-col lg:flex-row items-center gap-8 shadow-[0_10px_34px_rgba(16,33,73,0.06)]">
                <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(46,109,246,0.22),transparent_70%)] pointer-events-none" />
                <div className="relative w-full lg:w-1/2 z-10">
                  <div className="w-12 h-12 rounded-xl bg-white border border-blue-100 text-[#2e6df6] flex items-center justify-center mb-5 shadow-sm">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="7.5" cy="10.5" r="1" fill="currentColor" />
                      <circle cx="12" cy="7.5" r="1" fill="currentColor" />
                      <circle cx="16.5" cy="10.5" r="1" fill="currentColor" />
                    </svg>
                  </div>
                  <h3 className="text-2xl sm:text-[26px] font-extrabold leading-tight text-[#0b1733] mb-3">
                    Desain yang Mewakili Karakter Brand
                  </h3>
                  <p className="text-[15px] font-medium leading-[1.7] text-slate-500 mb-6">
                    Website dirancang agar terlihat modern, rapi, dan sesuai
                    identitas bisnis Anda — bukan sekadar template yang terlihat
                    sama dengan banyak website lain.
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
                    {["UI/UX Modern", "Mobile First", "Fast Loading"].map(
                      (chip) => (
                        <span
                          key={chip}
                          className="whitespace-nowrap px-4 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700 text-center"
                        >
                          {chip}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                {/* Mockup laptop + ponsel. Bisa diganti <img src="/mockup.png" /> dengan screenshot asli */}
                <div className="relative w-full lg:w-1/2 flex items-center justify-center z-10 min-h-[240px]">
                  <div className="relative w-[300px] sm:w-[340px] transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="rounded-t-xl bg-[#1d2433] p-2 pb-1.5 shadow-2xl">
                      <div className="h-[170px] rounded-md bg-[#0f1624] p-4 overflow-hidden">
                        <div className="flex gap-1.5 mb-4">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        </div>
                        <div className="w-14 h-2.5 rounded-sm bg-[#2e6df6] mb-5" />
                        <div className="w-3/4 h-3.5 rounded-sm bg-slate-200 mb-2.5" />
                        <div className="w-1/2 h-2 rounded-sm bg-slate-500 mb-5" />
                        <div className="w-20 h-5 rounded-md bg-[#2e6df6]" />
                      </div>
                    </div>
                    <div className="h-3 w-[112%] -ml-[6%] rounded-b-xl bg-slate-400 shadow-lg" />
                  </div>
                  <div className="absolute bottom-2 right-2 sm:right-6 w-[78px] rounded-[18px] bg-[#1d2433] p-1.5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="h-[140px] rounded-[13px] bg-[#0f1624] p-2 pt-5">
                      <div className="w-7 h-1.5 rounded-sm bg-[#2e6df6] mb-3" />
                      <div className="w-full h-10 rounded-md bg-slate-800 mb-2" />
                      <div className="w-2/3 h-1.5 rounded-sm bg-slate-600" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Kartu: Struktur Halaman */}
            <ScrollReveal direction="up" delay={100}>
              <div className="h-full rounded-[26px] border border-slate-200/70 bg-white p-7 sm:p-8 shadow-[0_10px_34px_rgba(16,33,73,0.06)]">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-[#2e6df6] flex items-center justify-center mb-5">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-extrabold leading-snug text-[#0b1733] mb-3">
                  Struktur Halaman yang Mudah Dipahami
                </h3>
                <p className="text-[15px] font-medium leading-[1.7] text-slate-500">
                  Setiap halaman disusun agar calon pelanggan cepat memahami
                  siapa Anda, apa yang ditawarkan, dan kenapa mereka perlu
                  menghubungi bisnis Anda.
                </p>
              </div>
            </ScrollReveal>

            {/* Kartu: SEO & Iklan */}
            <ScrollReveal direction="up" delay={150}>
              <div className="h-full rounded-[26px] border border-slate-200/70 bg-white p-7 sm:p-8 shadow-[0_10px_34px_rgba(16,33,73,0.06)]">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-600 flex items-center justify-center mb-5">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 17l6-6 4 4 8-8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14 7h7v7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-extrabold leading-snug text-[#0b1733] mb-3">
                  Siap Dipakai untuk Iklan dan SEO
                </h3>
                <p className="text-[15px] font-medium leading-[1.7] text-slate-500">
                  Website disiapkan untuk kebutuhan Google Ads, SEO, landing
                  page, dan campaign digital agar promosi tidak berhenti di
                  tampilan saja.
                </p>
              </div>
            </ScrollReveal>

            {/* Kartu: CTA */}
            <ScrollReveal direction="up" delay={200}>
              <div className="h-full rounded-[26px] border border-slate-200/70 bg-white p-7 sm:p-8 shadow-[0_10px_34px_rgba(16,33,73,0.06)]">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-[#2e6df6] flex items-center justify-center mb-5">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 3v3M12 18v3M3 12h3M18 12h3"
                      strokeLinecap="round"
                    />
                    <circle cx="12" cy="12" r="5" />
                  </svg>
                </div>
                <h3 className="text-xl font-extrabold leading-snug text-[#0b1733] mb-3">
                  CTA yang Jelas untuk Meningkatkan Leads
                </h3>
                <p className="text-[15px] font-medium leading-[1.7] text-slate-500">
                  Tombol WhatsApp, form kontak, dan navigasi dibuat strategis
                  agar pengunjung lebih mudah bertanya, konsultasi, atau meminta
                  penawaran.
                </p>
              </div>
            </ScrollReveal>

            {/* Kartu statistik gradasi */}
            <ScrollReveal direction="up" delay={250}>
              <a
                href="https://wa.me/6285735828392?text=Halo%20Varawebs%2C%20saya%20ingin%20konsultasi%20gratis"
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-[26px] bg-gradient-to-br from-[#3b5bdb] to-[#12e0bd] p-7 sm:p-8 text-white shadow-[0_20px_50px_rgba(46,109,246,0.25)] hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="text-5xl sm:text-6xl font-extrabold leading-none mb-4">
                  25+
                </div>
                <h3 className="text-lg font-extrabold mb-2">
                  Website Dikerjakan
                </h3>
                <p className="text-sm text-white/90 mb-5">
                  Sudah kami bantu untuk berbagai kebutuhan bisnis.
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  Konsultasi Gratis
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>
      {/* END: ValueGridSection */}

      {/* 5. BEGIN: FlowchartServicesSection */}
      <ServicesFlowchart />
      {/* END: FlowchartServicesSection */}

      {/* 6. BEGIN: PortfolioSection */}
      <section className="py-16 md:py-24 bg-slate-50/70 border-t border-slate-100 overflow-hidden">
        <ScrollReveal direction="up" className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <SectionBadge>PORTOFOLIO</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1]">
                Website yang sudah kami bangun untuk berbagai bisnis
              </h2>
            </div>
            <div className="mt-4 sm:mt-0">
              <a
                className="text-xs font-bold text-blue-600 hover:text-blue-700"
                href="/portofolio/"
              >
                Lihat semua portofolio →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Project 1: Rumah Terapi */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-slate-900 relative min-h-[240px] h-64 overflow-hidden">
                <span className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur text-[11px] font-semibold text-white px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                  <span>▶</span> Preview Video
                </span>
                <video
                  src="/vidio/rumahterapi.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Preview video Rumah Terapi"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Rumah Terapi
                  </h3>
                  <p className="text-xs text-slate-500">
                    Website Klinik Fisioterapi &amp; Booking Terapi
                  </p>
                </div>
                <a
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  href="/portofolio/"
                >
                  Lihat Detail ↗
                </a>
              </div>
            </div>

            {/* Project 2: Mandiri Banana Indonesia */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-emerald-900 p-6 sm:p-8 flex items-center justify-center relative min-h-[220px] text-white">
                <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur text-[11px] font-semibold text-slate-100 px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                  <span>▶</span> Tonton reel
                </span>
                <div className="w-full max-w-sm bg-emerald-950/90 rounded-lg shadow-lg border border-emerald-800/80 p-4 text-emerald-100">
                  <span className="text-xs font-extrabold tracking-wide uppercase text-emerald-300">
                    DARI HULU KE HILIR.
                  </span>
                  <p className="text-[10px] text-emerald-400 mt-1">
                    Mandiri Banana Indonesia Agribusiness
                  </p>
                </div>
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Mandiri Banana Indonesia
                  </h3>
                  <p className="text-xs text-slate-500">
                    Agribisnis / Pertanian
                  </p>
                </div>
                <a
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  href="https://mandiribananaindonesia.com/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Live Preview ↗
                </a>
              </div>
            </div>

            {/* Project 3: N1STORE */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-slate-950 p-6 sm:p-8 flex items-center justify-center relative min-h-[220px] text-white">
                <span className="absolute top-4 left-4 bg-slate-800/80 backdrop-blur text-[11px] font-semibold text-slate-100 px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                  <span>▶</span> Tonton reel
                </span>
                <div className="w-full max-w-sm bg-slate-900 rounded-lg shadow-lg border border-slate-800 p-4 text-center">
                  <span className="text-xs font-extrabold tracking-wide uppercase text-yellow-400">
                    DARI KLIK KE DIAMOND.
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Platform Top Up Game Instant 24/7
                  </p>
                </div>
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    N1STORE
                  </h3>
                  <p className="text-xs text-slate-500">
                    Top Up Game / Produk Digital
                  </p>
                </div>
                <a
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  href="https://n1store.store/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Live Preview ↗
                </a>
              </div>
            </div>

            {/* Project 4: Kofind Coffee Co. */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-stone-900 p-6 sm:p-8 flex items-center justify-center relative min-h-[220px] text-white">
                <span className="absolute top-4 left-4 bg-stone-800/80 backdrop-blur text-[11px] font-semibold text-stone-200 px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                  <span>▶</span> Tonton reel
                </span>
                <div className="w-full max-w-sm bg-stone-950 rounded-lg shadow-lg border border-stone-800 p-4">
                  <span className="text-xs font-extrabold tracking-wide uppercase text-amber-200">
                    DARI ROASTERY KE RUMAHMU.
                  </span>
                  <p className="text-[10px] text-stone-400 mt-1">
                    Kofind Coffee Co. Specialty Beans
                  </p>
                </div>
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Kofind Coffee Co.
                  </h3>
                  <p className="text-xs text-slate-500">E-commerce / Coffee</p>
                </div>
                <a
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  href="https://kofindcoffee.com/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Live Preview ↗
                </a>
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition"
              href="/portofolio/"
            >
              Lihat Semua Portofolio
            </a>
          </div>
        </ScrollReveal>
      </section>
      {/* END: PortfolioSection */}

      {/* 7. BEGIN: ReelsSection */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <ScrollReveal direction="up" className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <SectionBadge>KONTEN &amp; KARYA KAMI</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1] mb-3">
              Ide, proses, dan hasil yang bicara.
            </h2>
            <p className="text-[16px] sm:text-[17px] font-medium text-slate-600 leading-[1.6]">
              Kumpulan insight seputar website, branding, dan karya terbaru dari
              tim kami.
            </p>
          </div>

          {/* Reels Carousel */}
          <div className="mb-10">
            <ReelsCarousel />
          </div>

          <div className="text-center">
            <a
              className="inline-flex items-center gap-2 text-xs font-bold text-pink-600 hover:text-pink-700 bg-pink-50 px-5 py-2.5 rounded-full border border-pink-200 transition"
              href="https://www.instagram.com/varawebs/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
              </svg>
              Lihat Semua di Instagram @varawebs
            </a>
          </div>
        </ScrollReveal>
      </section>
      {/* END: ReelsSection */}

      {/* 8. BEGIN: PricingSection */}
      <PricingSection />
      {/* END: PricingSection */}

      {/* 9. BEGIN: ProcessWorkflowSection */}
      <section className="py-16 md:py-24 bg-white">
        <ScrollReveal direction="up" className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <SectionBadge>PROSES KERJA</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1]">
              Alur pembuatan website yang jelas dari awal sampai online
            </h2>
          </div>

          <div className="relative">
            {/* Garis penghubung biru - hanya muncul di layar besar (lg) */}
            <div className="hidden lg:block absolute top-6 left-[8%] right-[8%] h-[2px] bg-blue-200 z-0"></div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative z-10">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-blue-500/30 mb-4 ring-4 ring-white relative z-10">
                  01
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Konsultasi Kebutuhan
                </h3>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Diskusi tujuan, target audiens, dan fitur yang dibutuhkan
                  bisnis Anda.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-blue-500/30 mb-4 ring-4 ring-white relative z-10">
                  02
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Pengumpulan Materi
                </h3>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Kumpulkan logo, konten, foto, dan informasi penting untuk
                  website.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-blue-500/30 mb-4 ring-4 ring-white relative z-10">
                  03
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Penyusunan Struktur
                </h3>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Susun sitemap dan struktur halaman agar rapi dan mudah
                  dipahami.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-blue-500/30 mb-4 ring-4 ring-white relative z-10">
                  04
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Desain &amp; Development
                </h3>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Eksekusi desain modern dan pengembangan website yang cepat.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-blue-500/30 mb-4 ring-4 ring-white relative z-10">
                  05
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Revisi &amp; Testing
                </h3>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Cek tampilan, kecepatan, dan fungsi di berbagai perangkat.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-blue-500/30 mb-4 ring-4 ring-white relative z-10">
                  06
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Website Online
                </h3>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Website siap digunakan, dipublikasikan, dan dipromosikan.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
      {/* END: ProcessWorkflowSection */}

      {/* 10. BEGIN: MeetingDocumentationSection */}
      <section className="py-16 md:py-24 bg-slate-50/60 border-t border-slate-100 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal direction="up">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <SectionBadge>DOKUMENTASI MEETING</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1] mb-3">
                Meeting langsung bersama klien, offline maupun online
              </h2>
              <p className="text-[16px] sm:text-[17px] font-medium text-slate-600 leading-[1.6]">
                Dokumentasi konsultasi &amp; pembahasan project — tatap muka di
                Malang &amp; sekitarnya, atau via Zoom / Google Meet dari mana
                saja.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Offline Meeting Card */}
            <ScrollReveal direction="left" delay={100}>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="p-4 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  <span className="text-xs font-bold text-slate-800">
                    Meeting Offline
                  </span>
                  <span className="text-[11px] text-slate-400 ml-auto">
                    Malang &amp; sekitarnya
                  </span>
                </div>
                <div className="aspect-[16/10] bg-slate-200 relative overflow-hidden group">
                  <img
                    alt="Meeting Offline Dokumentasi"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ4pJvJMJ6YHWQwboalDsVkdFnm1Ltn6AdO06bL2GCKatNwAr-BKby4FYM3toRNCK-NP4hysgm00DwNeB6GcRk9RCP8NLyEdYTPquuH0Vktx95HegVuqbmbltmAWUtqs4OgbXTROL5qugSTTu3wgF7GHfs04VNp9yv5sWdM7zg3x1NAVgf-GLMgccAuBDgTybguZun97Go1c7_nIyItvW80Z2K-AHlA5dNK2OQNA"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-600">
                    Malang &amp; sekitarnya — ngobrol langsung, bahas kebutuhan
                    sampai tuntas.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Online Meeting Card */}
            <ScrollReveal direction="right" delay={250}>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="p-4 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                  <span className="text-xs font-bold text-slate-800">
                    Meeting Online
                  </span>
                  <span className="text-[11px] text-slate-400 ml-auto">
                    Seluruh Indonesia
                  </span>
                </div>
                <div className="aspect-[16/10] bg-slate-900 relative overflow-hidden group">
                  <img
                    alt="Meeting Online Dokumentasi"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src="/meetingonline.jpeg"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-600">
                    Zoom / Google Meet — fleksibel untuk klien di seluruh
                    Indonesia.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Free Meeting Prompt Banner */}
          <ScrollReveal direction="zoom" delay={300}>
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block mb-1">
                  Konsultasi &amp; meeting 100% gratis
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  Masih ragu? Jadwalkan meeting gratis dulu.
                </h3>
                <p className="text-xs text-slate-600">
                  Online via Zoom / Meet, atau offline di Malang — tanpa biaya,
                  tanpa komitmen.
                </p>
              </div>
              <a
                className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-3 rounded-full shadow transition"
                href="https://wa.me/6285735828392?text=Halo%20Varawebs!%20Saya%20ingin%20menjadwalkan%20meeting%20(online%2Foffline)%20untuk%20konsultasi%20kebutuhan%20website."
                target="_blank"
                rel="noopener noreferrer"
              >
                Jadwalkan Meeting Gratis
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
      {/* END: MeetingDocumentationSection */}

      {/* 11. BEGIN: TestimonialsSection */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <ScrollReveal direction="up" className="max-w-6xl mx-auto px-4 sm:px-6">
          <TestimonialCarousel />
        </ScrollReveal>
      </section>
      {/* END: TestimonialsSection */}

      {/* 12. BEGIN: ArticlesSection */}
      <section className="py-16 md:py-24 bg-slate-50/70 border-t border-slate-100">
        <ScrollReveal direction="up" className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <SectionBadge>ARTIKEL</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1]">
                Panduan website &amp; digital marketing
              </h2>
              <p className="text-[16px] sm:text-[17px] font-medium text-slate-500 leading-[1.6] mt-1">
                Tips praktis dari tim kami seputar pembuatan website, SEO, dan
                iklan online untuk bisnis.
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <a
                className="text-xs font-bold text-blue-600 hover:text-blue-700"
                href="/artikel/"
              >
                Lihat semua artikel →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {/* Article 1 */}
            <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                  <img
                    alt="Instagram vs Website"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-Uz0-Jr13vwUYS_30t_cOwu0s9FdkGoF1XcbRKoTNt35o9K-rlfs5AdL_3L6GYSn_6XLpB5G1LAItiCHcQoxIzc8szVBDLlyZHmifhGw4wweKB5eMxXQ1xlwXG0kHM3H-gX3pfOrRU4kyIM_RW9bJ_cCm1JGky_sEJOw6tZbWRpqoefae7nFX5z8PZbo1ZDRb2AErHT6NRlguONO0fvdkT7EDVDLqZBuMfRCW4Q"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-semibold text-slate-400 block mb-2">
                    8 Oktober 2026
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mb-2 leading-snug">
                    <a
                      className="hover:text-blue-600 transition"
                      href="/artikel/"
                    >
                      Sudah Punya Instagram, Masih Perlu Website? Ini Jawabannya
                      Berdasarkan Data 2026
                    </a>
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Instagram bagus untuk menarik perhatian, tapi belum cukup
                    untuk meyakinkan pembeli. Simak data 2026 soal jangkauan
                    organik dan perilaku calon pelanggan sebelum membeli.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-0">
                <a
                  className="text-xs font-bold text-blue-600 hover:text-blue-800"
                  href="/artikel/"
                >
                  Baca selengkapnya →
                </a>
              </div>
            </article>

            {/* Article 2 */}
            <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                  <img
                    alt="Kecepatan Website"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHf9JvsuZNnnFFay3h2Cob6O9PMz07dZkbnZcP8rRQ-ueInHp9bOoKMETzX0ZK39Fi9PhBBnMF1rZStBteGHEBuU0_QgVYooraLBdyLyNUjf5z7R8iC0rm5FyMdxvsPfkODM84U0XyVi18sKBuCZNXehF91-ZuP0jid4OQWZFuF97Kc6SAvFRRECr7Dj2eCQ2ZN4cylbPstQ0ZFG8W9Sf6mUn635C4toKT8fcnPA"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-semibold text-slate-400 block mb-2">
                    8 Oktober 2026
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mb-2 leading-snug">
                    <a
                      className="hover:text-blue-600 transition"
                      href="/artikel/"
                    >
                      Website Lambat Diam-diam Menggerus Penjualan: Ini Datanya
                      dan Cara Mengeceknya
                    </a>
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Lebih dari separuh pengunjung HP pergi jika website butuh
                    lebih dari 3 detik untuk terbuka. Simak data kecepatan
                    website, dampaknya ke penjualan, dan cara cek gratis.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-0">
                <a
                  className="text-xs font-bold text-blue-600 hover:text-blue-800"
                  href="/artikel/"
                >
                  Baca selengkapnya →
                </a>
              </div>
            </article>

            {/* Article 3 */}
            <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                  <img
                    alt="Template vs Custom Code"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxUDH9WK8LoeOoI0E6Pz8fpjiNO3NwiJUrk8WVb3J6d4_oxgrfBO4PuLmXjMq8TN0TYFzBxDBwjuAxlcYyW6al4U5-Pqk8N77PLFTl55IPDfAIQ5IgVYuTdPsy4hHJqYiI4Fvs8qC2Mnorpl6BY2SKVZrTwxQPQPVB411IUpYd8S4o8mUi09qoQABcKnUslltQMEC_ovcAZHn9y-NCMMtO5c7lcTSTNkz6hosb1Q"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-semibold text-slate-400 block mb-2">
                    8 Oktober 2026
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mb-2 leading-snug">
                    <a
                      className="hover:text-blue-600 transition"
                      href="/artikel/"
                    >
                      Website Template vs Full Custom Coding: Mana yang Lebih
                      Menguntungkan untuk Bisnis Anda?
                    </a>
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Template terlihat lebih murah di awal, tapi bagaimana dengan
                    kredibilitas, kecepatan, dan keamanan? Bandingkan website
                    template dan custom coding berdasarkan data.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-0">
                <a
                  className="text-xs font-bold text-blue-600 hover:text-blue-800"
                  href="/artikel/"
                >
                  Baca selengkapnya →
                </a>
              </div>
            </article>
          </div>

          <div className="text-center">
            <a
              className="text-xs font-bold text-blue-600 hover:underline"
              href="/artikel/"
            >
              Lihat semua artikel →
            </a>
          </div>
        </ScrollReveal>
      </section>
      {/* END: ArticlesSection */}

      {/* 13. BEGIN: FAQSection */}
      <FaqAccordion />
      {/* END: FAQSection */}
      {/* END: FAQSection */}

      {/* 14. BEGIN: ContactAndLeadForm */}
      <section className="py-16 md:py-24 bg-slate-50/70 border-t border-slate-200 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Direct Contacts Column (Muncul dari Kiri) */}
            <ScrollReveal direction="left" className="lg:col-span-6">
              <SectionBadge>HUBUNGI KAMI</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1] mb-4">
                Siap bikin website bisnis yang lebih profesional?
              </h2>
              <p className="text-[16px] sm:text-[17px] font-medium text-slate-600 leading-[1.6] mb-8">
                Ceritakan kebutuhan Anda. Kami bantu arahkan solusi yang paling
                sesuai.
              </p>

              <div className="flex flex-col gap-4 mb-8">
                {/* WhatsApp */}
                <a
                  className="flex items-center p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 transition-colors group"
                  href="https://wa.me/6285735828392"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mr-4 group-hover:bg-emerald-100 transition-colors">
                    <i className="fa-brands fa-whatsapp text-lg"></i>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">
                      WhatsApp
                    </span>
                    <strong className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                      0857-3582-8392
                    </strong>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  className="flex items-center p-4 rounded-xl bg-white border border-slate-200 hover:border-pink-500 transition-colors group"
                  href="https://instagram.com/varawebs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-10 h-10 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center mr-4 group-hover:bg-pink-100 transition-colors">
                    <i className="fa-brands fa-instagram text-lg"></i>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">
                      Instagram
                    </span>
                    <strong className="text-sm font-bold text-slate-900 group-hover:text-pink-600 transition-colors">
                      @varawebs
                    </strong>
                  </div>
                </a>

                {/* TikTok */}
                <a
                  className="flex items-center p-4 rounded-xl bg-white border border-slate-200 hover:border-slate-800 transition-colors group"
                  href="https://www.tiktok.com/@rasyairgiawan"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center mr-4 group-hover:bg-slate-200 transition-colors">
                    <i className="fa-brands fa-tiktok text-lg"></i>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">
                      TikTok
                    </span>
                    <strong className="text-sm font-bold text-slate-900 group-hover:text-slate-700 transition-colors">
                      @rasyairgiawan
                    </strong>
                  </div>
                </a>

                {/* Email */}
                <a
                  className="flex items-center p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-500 transition-colors group"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=varawebs.developer@gmail.com&su=Konsultasi%20Website%20Varawebs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mr-4 group-hover:bg-blue-100 transition-colors">
                    <i className="fa-solid fa-envelope text-lg"></i>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">
                      Email
                    </span>
                    <strong className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      varawebs.developer@gmail.com
                    </strong>
                  </div>
                </a>
              </div>
            </ScrollReveal>

            {/* Form Column (Muncul dari Kanan) */}
            <ScrollReveal
              direction="right"
              delay={150}
              className="lg:col-span-6"
            >
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
      {/* END: ContactAndLeadForm */}
    </main>
  );
}
