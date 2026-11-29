import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionBadge from "@/components/ui/SectionBadge";

export default function ArticlesPage() {
  return (
    <div>
      {/* BEGIN: HeroSection */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_60%_50%_at_50%_35%,#000_60%,transparent_100%)] pointer-events-none opacity-80"></div>
        <ScrollReveal direction="up" className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <SectionBadge>ARTIKEL</SectionBadge>
          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#091534] tracking-[-0.01em] leading-[1.1] mb-5">
            Panduan website &amp; digital marketing untuk bisnis
          </h1>
          <p className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-slate-600 max-w-2xl mx-auto mb-8">
            Tips praktis seputar pembuatan website, SEO, landing page, dan iklan online — ditulis oleh Varawebs.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base px-7 py-3 rounded-full transition duration-200 shadow-md hover:shadow-blue-500/30" href="https://wa.me/6285735828392?text=Halo%20Varawebs%2C%20saya%20ingin%20konsultasi%20gratis">
              Konsultasi Gratis
            </a>
            <a className="bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base px-7 py-3 rounded-full border border-slate-200 transition duration-200 hover:border-slate-300 shadow-sm" href="/portofolio/">
              Lihat Portofolio
            </a>
          </div>
        </ScrollReveal>
      </section>

      {/* BEGIN: ArticlesGridSection */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 overflow-hidden">
        <ScrollReveal direction="up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Article Card 1 */}
          <article className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
            <div className="relative h-56 thumb-card-1 overflow-hidden p-3 flex items-center justify-center">
              <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-emerald-200/50 via-teal-100/70 to-blue-200/40 relative flex items-center justify-center p-4 border border-white/40 shadow-inner">
                <div className="relative flex items-center justify-center w-full h-full">
                  <div className="relative bg-white/95 backdrop-blur-md rounded-lg p-2 shadow-xl border border-white w-44 z-10">
                    <div className="flex gap-1 mb-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    </div>
                    <div className="bg-slate-100 rounded p-1.5 text-center">
                      <div className="h-10 bg-emerald-50 rounded flex items-center justify-center text-xs text-emerald-700 font-bold">
                        <i className="fa-solid fa-globe mr-1 text-emerald-500"></i> Instagram + Website
                      </div>
                      <div className="grid grid-cols-3 gap-1 mt-1">
                        <div className="h-4 bg-slate-200 rounded"></div>
                        <div className="h-4 bg-slate-200 rounded"></div>
                        <div className="h-4 bg-slate-200 rounded"></div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -left-2 bottom-1 bg-white/90 backdrop-blur rounded-xl p-1.5 shadow-2xl border border-white w-20 z-20">
                    <div className="h-28 bg-gradient-to-b from-sky-50 to-blue-100 rounded-lg p-1.5 flex flex-col justify-between">
                      <div className="w-3 h-3 rounded-full bg-blue-500 flex items-center justify-center text-[7px] text-white">
                        <i className="fa-brands fa-instagram"></i>
                      </div>
                      <div className="space-y-1">
                        <div className="h-1.5 w-10 bg-slate-300 rounded-full"></div>
                        <div className="h-1.5 w-8 bg-slate-200 rounded-full"></div>
                      </div>
                      <div className="bg-blue-600 text-white rounded text-[7px] text-center py-0.5 font-bold">Lihat Web</div>
                    </div>
                  </div>
                  <div className="absolute right-2 top-2 text-emerald-600/40 text-4xl">
                    <i className="fa-solid fa-tree"></i>
                  </div>
                  <div className="absolute right-8 bottom-3 text-cyan-500/40 text-3xl">
                    <i className="fa-solid fa-water-ladder"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 sm:p-7 flex flex-col flex-1">
              <time className="text-xs font-medium text-slate-500 mb-3 block" dateTime="2026-10-08">8 Oktober 2026</time>
              <h2 className="text-lg sm:text-xl font-bold text-[#091534] leading-snug mb-3 group-hover:text-blue-600 transition-colors">
                <Link href="/artikel/instagram-atau-website-untuk-bisnis/">
                  Sudah Punya Instagram, Masih Perlu Website? Memahami Peran Keduanya
                </Link>
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                Instagram membantu bisnis menjangkau audiens, sementara website menjadi pusat informasi yang lebih terstruktur. Pelajari kapan keduanya saling melengkapi.
              </p>
              <div>
                <Link className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-transform" href="/artikel/instagram-atau-website-untuk-bisnis/">
                  Baca selengkapnya →
                </Link>
              </div>
            </div>
          </article>

          {/* Article Card 2 */}
          <article className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
            <div className="relative h-56 thumb-card-2 overflow-hidden p-3 flex items-center justify-center">
              <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-amber-500/80 via-orange-600/70 to-red-600/60 relative flex items-center justify-center p-4 border border-amber-300/30 shadow-inner">
                <div className="relative flex items-center justify-center w-full h-full">
                  <div className="relative bg-white/95 backdrop-blur-md rounded-2xl p-2 shadow-2xl border border-white w-28 z-20 flex flex-col items-center">
                    <div className="w-6 h-1 bg-slate-300 rounded-full mb-2"></div>
                    <div className="h-28 w-full bg-slate-50 rounded-xl p-2 flex flex-col items-center justify-center text-center">
                      <i className="fa-solid fa-spinner fa-spin text-orange-500 text-2xl mb-2"></i>
                      <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div className="bg-orange-500 h-full w-2/3"></div>
                      </div>
                      <span className="text-[9px] font-bold text-orange-600 mt-1">Performa Web</span>
                    </div>
                  </div>
                  <div className="absolute -left-1 text-amber-200/90 text-4xl transform -rotate-12">
                    <i className="fa-solid fa-gauge-simple-high"></i>
                  </div>
                  <div className="absolute -right-1 text-red-200/90 text-4xl transform rotate-12">
                    <i className="fa-solid fa-stopwatch"></i>
                  </div>
                  <div className="absolute top-2 left-6 bg-black/40 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-[9px] flex items-center">
                    <i className="fa-solid fa-mobile-screen mr-1"></i> Mobile-first
                  </div>
                  <div className="absolute bottom-2 right-4 bg-red-950/40 backdrop-blur-sm text-red-200 px-2 py-0.5 rounded-full text-[9px] font-bold">
                    Pengalaman lebih baik
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 sm:p-7 flex flex-col flex-1">
              <time className="text-xs font-medium text-slate-500 mb-3 block" dateTime="2026-10-08">8 Oktober 2026</time>
              <h2 className="text-lg sm:text-xl font-bold text-[#091534] leading-snug mb-3 group-hover:text-blue-600 transition-colors">
                <Link href="/artikel/website-lambat-dan-penjualan/">
                  Website Lambat dan Pengalaman Pengunjung: Cara Mengecek serta Memperbaikinya
                </Link>
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                Kenali penyebab umum halaman lambat, cara mengukur performa, dan langkah optimasi yang dapat dilakukan secara bertahap.
              </p>
              <div>
                <Link className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-transform" href="/artikel/website-lambat-dan-penjualan/">
                  Baca selengkapnya →
                </Link>
              </div>
            </div>
          </article>

          {/* Article Card 3 */}
          <article className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
            <div className="relative h-56 thumb-card-3 overflow-hidden p-3 flex items-center justify-center">
              <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-indigo-950 via-slate-900 to-purple-950 relative flex items-center justify-center p-4 border border-indigo-500/20 shadow-inner">
                <div className="relative flex items-center justify-center w-full h-full">
                  <div className="relative bg-gradient-to-b from-indigo-600/40 to-purple-800/40 backdrop-blur-md rounded-2xl p-3 border border-indigo-400/50 shadow-2xl w-40 flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-amber-400 text-xs"><i className="fa-solid fa-code"></i></span>
                      <span className="text-emerald-400 text-xs"><i className="fa-solid fa-shield-halved"></i></span>
                      <span className="text-cyan-400 text-xs"><i className="fa-solid fa-bolt"></i></span>
                    </div>
                    <div className="bg-slate-950/80 rounded-lg p-2 w-full text-center border border-indigo-500/30">
                      <div className="text-[10px] text-purple-300 font-mono font-bold">&lt;/&gt; CUSTOM</div>
                      <div className="text-[8px] text-emerald-400 font-mono mt-0.5">
                        Responsif sesuai kebutuhan
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-3 left-4 text-purple-400/60 text-lg"><i className="fa-solid fa-lock"></i></div>
                  <div className="absolute bottom-2 left-6 text-indigo-400/50 text-sm"><i className="fa-solid fa-laptop-code"></i></div>
                  <div className="absolute top-4 right-4 text-amber-400/60 text-lg"><i className="fa-solid fa-bolt-lightning"></i></div>
                  <div className="absolute bottom-3 right-6 text-cyan-400/60 text-base"><i className="fa-solid fa-database"></i></div>
                </div>
              </div>
            </div>
            <div className="p-6 sm:p-7 flex flex-col flex-1">
              <time className="text-xs font-medium text-slate-500 mb-3 block" dateTime="2026-10-08">8 Oktober 2026</time>
              <h2 className="text-lg sm:text-xl font-bold text-[#091534] leading-snug mb-3 group-hover:text-blue-600 transition-colors">
                <Link href="/artikel/website-template-vs-custom-coding/">
                  Website Template vs Custom Coding: Mana yang Sesuai untuk Bisnis Anda?
                </Link>
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                Pahami perbedaan template dan custom coding serta cara memilih pendekatan sesuai kebutuhan, anggaran, dan rencana bisnis.
              </p>
              <div>
                <Link className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-transform" href="/artikel/website-template-vs-custom-coding/">
                  Baca selengkapnya →
                </Link>
              </div>
            </div>
          </article>
        </ScrollReveal>
      </main>
    </div>
  );
}
