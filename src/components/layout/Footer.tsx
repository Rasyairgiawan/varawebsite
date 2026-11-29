import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#080d1a] text-slate-400 pt-16 pb-12 border-t border-slate-800/60 relative overflow-hidden mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-slate-800/80">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 lg:pr-8">
            <Link className="flex items-center mb-5" href="/">
              <img
                alt="VARA Logo"
                className="h-14 sm:h-16 w-auto object-contain -ml-2 brightness-0 invert"
                src="/logo-text-bg.png"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Jasa pembuatan website dan aplikasi profesional untuk bisnis,
              UMKM, brand, dan perusahaan di seluruh Indonesia.
            </p>
          </div>

          {/* Col 2: Layanan Links */}
          <div className="lg:col-span-5 lg:px-4">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-300 mb-5">
              LAYANAN
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
              <Link
                className="hover:text-white transition-colors"
                href="/harga/"
              >
                Website Landing Page
              </Link>
              <Link
                className="hover:text-white transition-colors"
                href="/harga/"
              >
                Website Sistem Booking
              </Link>
              <Link
                className="hover:text-white transition-colors"
                href="/harga/"
              >
                Website Company Profile
              </Link>
              <Link
                className="hover:text-white transition-colors"
                href="/harga/"
              >
                Website Top Up Game
              </Link>
              <Link
                className="hover:text-white transition-colors"
                href="/harga/"
              >
                Website E-Commerce
              </Link>
              <Link
                className="hover:text-white transition-colors"
                href="/harga/"
              >
                Website Custom Sistem
              </Link>
            </div>
          </div>

          {/* Col 3: Hubungi Kami */}
          <div className="lg:col-span-3 lg:flex lg:flex-col lg:items-end">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-300 mb-5 w-full lg:text-right">
              HUBUNGI KAMI
            </h3>
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-3 w-full">
              {/* WhatsApp: 085735828392 */}
              <a
                href="https://wa.me/6285735828392"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp: 0857-3582-8392"
                className="w-11 h-11 rounded-xl bg-[#121929] hover:bg-[#182238] border border-slate-800/80 hover:border-emerald-500/50 text-emerald-400 flex items-center justify-center text-lg transition-all hover:-translate-y-0.5"
              >
                <i className="fa-brands fa-whatsapp"></i>
              </a>

              {/* Instagram: @varawebs */}
              <a
                href="https://instagram.com/varawebs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram: @varawebs"
                className="w-11 h-11 rounded-xl bg-[#121929] hover:bg-[#182238] border border-slate-800/80 hover:border-pink-500/50 text-pink-400 flex items-center justify-center text-lg transition-all hover:-translate-y-0.5"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>

              {/* TikTok: @rasyairgiawan */}
              <a
                href="https://tiktok.com/@rasyairgiawan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                title="TikTok: @rasyairgiawan"
                className="w-11 h-11 rounded-xl bg-[#121929] hover:bg-[#182238] border border-slate-800/80 hover:border-slate-500/50 text-white flex items-center justify-center text-lg transition-all hover:-translate-y-0.5"
              >
                <i className="fa-brands fa-tiktok"></i>
              </a>

              {/* Email: varawebs.developer@gmail.com */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=varawebs.developer@gmail.com&su=Konsultasi%20Website%20Varawebs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                title="Email: varawebs.developer@gmail.com"
                className="w-11 h-11 rounded-xl bg-[#121929] hover:bg-[#182238] border border-slate-800/80 hover:border-blue-400/50 text-blue-400 flex items-center justify-center text-lg transition-all hover:-translate-y-0.5"
              >
                <i className="fa-solid fa-envelope"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Varawebs — Semua hak cipta dilindungi.</p>
          <Link
            className="hover:text-slate-400 transition-colors"
            href="/kontak/"
          >
            Kebijakan Privasi
          </Link>
        </div>
      </div>
      {/* Watermark Logo VARA di Sebelah Kiri Secara Vertikal */}
      <div className="absolute inset-y-0 left-0 z-0 flex items-center justify-center select-none pointer-events-none opacity-10 -ml-12 sm:-ml-16">
        <img
          src="/logo-text-bg.png"
          alt="VARA Watermark"
          className="h-28 sm:h-36 md:h-44 w-auto max-w-none object-contain -rotate-90"
        />
      </div>
    </footer>
  );
}
