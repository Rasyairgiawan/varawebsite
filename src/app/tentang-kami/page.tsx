import AboutTestimonialCarousel from "@/components/ui/AboutTestimonialCarousel";
import ReelsCarousel from "@/components/ui/ReelsCarousel";
import SectionBadge from "@/components/ui/SectionBadge";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CountUpNumber from "@/components/ui/CountUpNumber";

export default function AboutPage() {
  return (
    <main>
      {/* 1. BEGIN: HeroSection */}
      <section
        className="relative pt-16 pb-20 overflow-hidden bg-grid-pattern border-b border-slate-100"
        data-purpose="hero-section"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white/60 to-white pointer-events-none"></div>
        <ScrollReveal
          direction="up"
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <SectionBadge>TENTANG VARAWEBS</SectionBadge>

          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0b132b] tracking-[-0.01em] leading-[1.1] mb-6">
            Sosok di balik website bisnis yang rapi, cepat, dan{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              siap jualan
            </span>
          </h1>

          <p className="text-[16px] sm:text-[17px] font-medium text-slate-600 max-w-3xl mx-auto leading-[1.6] mb-10">
            Varawebs adalah layanan pembuatan website dari Malang yang
            mengerjakan setiap project secara full custom coding — dari
            konsultasi, desain, hingga website online dan siap dipakai promosi.
          </p>

          <div className="inline-flex items-center bg-white px-5 py-2.5 rounded-full shadow-lg shadow-slate-200/50 border border-slate-200/80">
            <img
              alt="Founder Varawebs"
              className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover mr-3"
              src="/logo-blue.jpeg"
            />
            <div className="text-xs sm:text-sm font-medium text-slate-700">
              <span className="font-bold text-slate-900">
                Dirintis mandiri oleh Founder
              </span>{" "}
              · Malang, sejak 2026
            </div>
          </div>
        </ScrollReveal>
      </section>
      {/* END: HeroSection */}

      {/* 2. BEGIN: StoryAndStatsSection */}
      <section
        className="py-16 sm:py-24 bg-white overflow-hidden"
        data-purpose="cerita-kami"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionBadge>CERITA KAMI</SectionBadge>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <ScrollReveal direction="left" className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1]">
                Berawal di Malang sejak 2026, dibangun secara mandiri dari nol
              </h2>
              <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
                Varawebs berdiri pada tahun 2026 di Malang. Semuanya berawal
                dari inisiatif dan pemikiran saya sendiri untuk membangun
                layanan pembuatan website yang benar-benar bekerja untuk bisnis
                — bukan sekadar pajangan. Website yang cepat dibuka, mudah
                dipahami pengunjung, dan siap dipakai untuk promosi maupun
                iklan.
              </p>
              <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
                Seluruh proses di Varawebs saya rancang dan kerjakan sendiri
                secara{" "}
                <strong className="text-slate-900 font-semibold">
                  full custom coding
                </strong>
                , bukan menggunakan template massal. Mulai dari diskusi
                kebutuhan, penyusunan struktur halaman, perancangan desain
                UI/UX, penulisan kode, hingga website resmi online — semuanya
                saya tangani langsung dengan detail.
              </p>
              <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
                Karena dikerjakan langsung oleh saya sendiri tanpa perantara
                berlapis, komunikasi menjadi jauh lebih cepat dan tepat sasaran.
                Hari ini Varawebs melayani bisnis, UMKM, brand, dan perusahaan
                di seluruh Indonesia, baik melalui tatap muka langsung di Malang
                maupun online via Zoom / Google Meet.
              </p>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={150}
              className="lg:col-span-5 space-y-4"
            >
              <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/70 hover:-translate-y-1 transition-transform duration-300">
                <div className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                  <CountUpNumber start={2000} end={2026} />
                </div>
                <div className="text-sm font-medium text-slate-500 mt-1">
                  Tahun Berdiri di Malang
                </div>
              </div>
              <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/70 hover:-translate-y-1 transition-transform duration-300">
                <div className="text-4xl sm:text-5xl font-extrabold text-blue-600 tracking-tight flex items-baseline">
                  <CountUpNumber end={100} />
                  <span className="text-3xl ml-1 font-semibold text-blue-500">
                    %
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-500 mt-1">
                  Full Custom Coding Mandiri
                </div>
              </div>
              <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/70 hover:-translate-y-1 transition-transform duration-300">
                <div className="text-4xl sm:text-5xl font-extrabold text-blue-600 tracking-tight flex items-baseline">
                  <CountUpNumber end={100} />
                  <span className="text-3xl ml-1 font-semibold text-blue-500">
                    %
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-500 mt-1">
                  Garansi Revisi Sampai Puas
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      {/* END: StoryAndStatsSection */}

      {/* 3. BEGIN: FounderSection */}
      <section
        className="py-20 bg-slate-50/50 border-t border-slate-100 overflow-hidden"
        data-purpose="founder"
      >
        <ScrollReveal
          direction="up"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-14">
            <SectionBadge>FOUNDER</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1] mb-4">
              Kenalan dengan sosok di balik Varawebs
            </h2>
            <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
              Anda berkomunikasi dan berdiskusi langsung dengan orang yang
              merancang serta mengerjakan kode website Anda dari awal sampai
              selesai.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="flex flex-col items-center text-center group">
              <div className="relative w-[280px] sm:w-[300px] h-[390px] rounded-[50px] overflow-hidden bg-gradient-to-b from-blue-600 to-indigo-700 shadow-xl transition-transform duration-300 group-hover:-translate-y-2">
                <div className="absolute top-5 inset-x-0 text-center px-3 z-10">
                  <span className="inline-block bg-white/20 backdrop-blur-md text-white text-xs font-bold py-1 px-4 rounded-full">
                    Moch. Rasya Irgiawan
                  </span>
                  <p className="text-[11px] text-white/90 font-medium mt-1.5">
                    Founder &amp; Principal Web Developer
                  </p>
                </div>
                <img
                  alt="Rasya Irgiawan - Founder Varawebs"
                  className="w-full h-full object-cover object-bottom pt-14 group-hover:scale-105 transition-transform duration-300"
                  src="/founder.png"
                />
              </div>
              <h3 className="mt-5 font-extrabold text-slate-900 text-xl">
                Moch. Rasya Irgiawan
              </h3>
              <p className="text-xs sm:text-sm text-blue-600 font-semibold mt-0.5">
                Founder &amp; Principal Web Developer Varawebs
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>
      {/* END: FounderSection */}

      {/* 4. BEGIN: PrinciplesSection */}
      <section
        className="py-20 bg-white overflow-hidden"
        data-purpose="cara-kami-bekerja"
      >
        <ScrollReveal
          direction="up"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <SectionBadge>CARA KAMI BEKERJA</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1]">
              Prinsip yang kami pegang di setiap project
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Principle 1 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                <i className="fa-solid fa-code text-xl"></i>
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Full custom coding
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Setiap website dibangun dari nol sesuai kebutuhan bisnis Anda —
                bukan template massal — sehingga ringan, cepat, dan mudah
                dikembangkan.
              </p>
            </div>

            {/* Principle 2 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-6">
                <i className="fa-solid fa-credit-card text-xl"></i>
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Harga transparan
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Paket dan fitur dijelaskan sejak awal, tanpa biaya tersembunyi.
                Pembayaran dibagi 3 termin agar tidak memberatkan.
              </p>
            </div>

            {/* Principle 3 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-6">
                <i className="fa-solid fa-arrows-rotate text-xl"></i>
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Revisi sampai puas
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Desain direvisi tanpa batas jumlah sampai benar-benar sesuai
                keinginan Anda, sebelum masuk tahap pengembangan.
              </p>
            </div>

            {/* Principle 4 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                <i className="fa-solid fa-chart-line text-xl"></i>
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Hasil terukur
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Website dijamin live dengan skor Google PageSpeed di atas 85,
                mobile friendly, dan siap untuk SEO maupun iklan.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>
      {/* END: PrinciplesSection */}

      {/* 5. BEGIN: ProcessSection */}
      <section
        className="py-20 bg-slate-50/50 border-t border-slate-100 overflow-hidden"
        data-purpose="proses-kerja"
      >
        <ScrollReveal
          direction="up"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <SectionBadge>PROSES KERJA</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1]">
              Alur pembuatan website yang jelas dari awal sampai online
            </h2>
          </div>

          {/* 6 Steps Timeline Flow */}
          <div className="relative">
            {/* Garis Lurus Horizontal di Tengah untuk Desktop (lg) */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-blue-200 -translate-y-1/2 z-0"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4 relative z-10">
              {/* Step 01 */}
              <div className="flex flex-col items-center text-center">
                <div className="lg:h-32 flex flex-col justify-end pb-4 px-2">
                  <div className="text-xs font-semibold text-slate-400 mb-1">
                    01
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">
                    Konsultasi Kebutuhan
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Diskusi tujuan, target audiens, dan fitur yang dibutuhkan
                    bisnis Anda.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center ring-4 ring-white shadow-md shrink-0">
                  01
                </div>
                <div className="hidden lg:block lg:h-32"></div>
              </div>

              {/* Step 02 */}
              <div className="flex flex-col items-center text-center">
                <div className="hidden lg:block lg:h-32"></div>
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center ring-4 ring-white shadow-md shrink-0 order-2 lg:order-none">
                  02
                </div>
                <div className="lg:h-32 flex flex-col justify-start pb-4 lg:pb-0 lg:pt-4 px-2 order-1 lg:order-none">
                  <div className="text-xs font-semibold text-slate-400 mb-1">
                    02
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">
                    Pengumpulan Materi
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Kumpulkan logo, konten, foto, dan informasi penting untuk
                    website.
                  </p>
                </div>
              </div>

              {/* Step 03 */}
              <div className="flex flex-col items-center text-center">
                <div className="lg:h-32 flex flex-col justify-end pb-4 px-2">
                  <div className="text-xs font-semibold text-slate-400 mb-1">
                    03
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">
                    Penyusunan Struktur
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Susun sitemap dan struktur halaman agar rapi dan mudah
                    dipahami.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center ring-4 ring-white shadow-md shrink-0">
                  03
                </div>
                <div className="hidden lg:block lg:h-32"></div>
              </div>

              {/* Step 04 */}
              <div className="flex flex-col items-center text-center">
                <div className="hidden lg:block lg:h-32"></div>
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center ring-4 ring-white shadow-md shrink-0 order-2 lg:order-none">
                  04
                </div>
                <div className="lg:h-32 flex flex-col justify-start pb-4 lg:pb-0 lg:pt-4 px-2 order-1 lg:order-none">
                  <div className="text-xs font-semibold text-slate-400 mb-1">
                    04
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">
                    Desain &amp; Development
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Eksekusi desain modern dan pengembangan website yang cepat.
                  </p>
                </div>
              </div>

              {/* Step 05 */}
              <div className="flex flex-col items-center text-center">
                <div className="lg:h-32 flex flex-col justify-end pb-4 px-2">
                  <div className="text-xs font-semibold text-slate-400 mb-1">
                    05
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">
                    Revisi &amp; Testing
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Cek tampilan, kecepatan, dan fungsi di berbagai perangkat.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center ring-4 ring-white shadow-md shrink-0">
                  05
                </div>
                <div className="hidden lg:block lg:h-32"></div>
              </div>

              {/* Step 06 */}
              <div className="flex flex-col items-center text-center">
                <div className="hidden lg:block lg:h-32"></div>
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center ring-4 ring-white shadow-md shrink-0 order-2 lg:order-none">
                  06
                </div>
                <div className="lg:h-32 flex flex-col justify-start pb-4 lg:pb-0 lg:pt-4 px-2 order-1 lg:order-none">
                  <div className="text-xs font-semibold text-slate-400 mb-1">
                    06
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">
                    Website Online
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Website siap digunakan, dipublikasikan, dan dipromosikan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
      {/* END: ProcessSection */}

      {/* 6. BEGIN: ContentAndReelsSection */}
      <section
        className="py-20 bg-white overflow-hidden"
        data-purpose="konten-dan-karya"
      >
        <ScrollReveal
          direction="up"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-2xl mx-auto mb-14">
            <SectionBadge>KONTEN &amp; KARYA KAMI</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1] mb-3">
              Ide, proses, dan hasil yang bicara.
            </h2>
            <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
              Kumpulan insight seputar website, branding, dan karya terbaru dari
              tim kami.
            </p>
          </div>

          <div className="mb-10">
            <ReelsCarousel />
          </div>

          <div className="mt-10 text-center">
            <a
              className="inline-flex items-center gap-2 text-xs font-bold text-pink-600 hover:text-pink-700 bg-pink-50 px-5 py-2.5 rounded-full border border-pink-200 transition"
              href="https://www.instagram.com/varawebs/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <i className="fa-brands fa-instagram text-sm"></i>
              Lihat Semua di Instagram @varawebs
            </a>
          </div>
        </ScrollReveal>
      </section>
      {/* END: ContentAndReelsSection */}

      {/* 7. BEGIN: MeetingSection */}
      <section
        className="py-20 bg-slate-50/50 border-t border-slate-100 overflow-hidden"
        data-purpose="dokumentasi-meeting"
      >
        <ScrollReveal
          direction="up"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <SectionBadge>DOKUMENTASI MEETING</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1] mb-4">
              Meeting langsung bersama klien, offline maupun online
            </h2>
            <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
              Dokumentasi konsultasi &amp; pembahasan project — tatap muka di
              Malang &amp; sekitarnya, atau via Zoom / Google Meet dari mana
              saja.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Offline Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
                  <i className="fa-solid fa-location-dot mr-1.5"></i>
                  Meeting Offline
                </div>
                <p className="text-sm font-semibold text-slate-800 mb-6">
                  Malang &amp; sekitarnya — ngobrol langsung, bahas kebutuhan
                  sampai tuntas.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <img
                    alt="Meeting Offline 1"
                    className="col-span-2 rounded-xl h-44 w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdHO9y7fwdwjypJ9sUWOePAAi-6OVWeTODTMwJPRvl4whX_L5_Xtm6QRXvdS8o3X2TTgfozBUKd9TIw450CujXOuHwuxYintZRuBL5_rhswelTNaqQb4JOUExv8bCDVksv6kWM0vbDgfq9SfZjuxdEuL-apdS9ZxnDTJW3PXgok0V9-pi8kHatATVFtzSicjV51foDtl0lFGp0BgB26ACZQqWeBfgW6-e3fjhONQ"
                  />
                  <img
                    alt="Meeting Offline 2"
                    className="rounded-xl h-28 w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxj3oOjBRwZU0KHZiRtlYbpdYKcnEt0V8XVysVK4kVH5frr6RPlne6dndnKMpzdrI9JTJ90NbDcBHnbhy9-cfa2E49PpnjPaPDrWgJxLK13YUfFhKR7GYCNyVktvyGAu_qUApVFS5AwKre8JPdcZyA-CMeiZOOm_OE3lwDvKDnRuJ9vLs0QZSl-D3QXWHIHyZuBlzCvhytDd8NlLEDjulFw7U1bldo2ngTA0dBoA"
                  />
                  <img
                    alt="Meeting Offline 3"
                    className="rounded-xl h-28 w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnviqNoMnb-tIk9rXlD-Ijl1-t-jyUMsIESNUVTUxeFagTc1xL0Hx1egxpE-QI0hYCR6b9gFSkOyXsm7Ja8TE3UTWuR3SFGBqQadx9SF-4HTUF4fOaSxQnH3loPXCAp5zi4FoKNB0eWMJgn0YgfQmqbCISj7JG2ivWn0KbcdspJ9wvDKSrw-79iX2P8vxQHvLohoreHiIaQuIsb209-0vxJqFRUwpoWlIrwhL8Sw"
                  />
                </div>
              </div>
            </div>

            {/* Online Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center text-xs font-bold text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full mb-3">
                  <i className="fa-solid fa-video mr-1.5"></i>
                  Meeting Online
                </div>
                <p className="text-sm font-semibold text-slate-800 mb-6">
                  Zoom / Google Meet — fleksibel untuk klien di seluruh
                  Indonesia.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2 rounded-xl h-44 bg-slate-900 border border-slate-800 p-4 flex flex-col justify-center items-center text-center text-white">
                    <i className="fa-solid fa-video text-3xl text-cyan-400 mb-2"></i>
                    <span className="text-xs font-semibold text-slate-300">
                      Meeting online via Zoom bersama klien
                    </span>
                  </div>
                  <img
                    alt="Meeting Online Dokumentasi"
                    className="col-span-2 rounded-xl h-28 w-full object-cover"
                    src="/meetingonline.jpeg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Feature Badges Checkmarks */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-semibold text-slate-600 mb-12">
            <span className="flex items-center text-emerald-600 gap-1.5">
              <i className="fa-solid fa-check"></i>
              Konsultasi &amp; meeting 100% gratis
            </span>
            <span className="flex items-center text-emerald-600 gap-1.5">
              <i className="fa-solid fa-check"></i>
              Online: Zoom / Google Meet
            </span>
            <span className="flex items-center text-emerald-600 gap-1.5">
              <i className="fa-solid fa-check"></i>
              Offline: Malang &amp; sekitarnya
            </span>
            <span className="flex items-center text-emerald-600 gap-1.5">
              <i className="fa-solid fa-check"></i>
              Tanpa komitmen apa pun
            </span>
          </div>

          {/* Consultation CTA Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-500 p-8 sm:p-10 shadow-xl text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                Masih ragu? Jadwalkan meeting gratis dulu.
              </h3>
              <p className="text-white/90 text-sm">
                Online via Zoom / Meet, atau offline di Malang — tanpa biaya,
                tanpa komitmen.
              </p>
            </div>
            <a
              className="whitespace-nowrap px-6 py-3.5 rounded-full font-bold text-sm bg-white text-blue-700 hover:bg-slate-50 transition-all shadow-md"
              href="https://wa.me/6285735828392?text=Halo%20Varawebs!%20Saya%20ingin%20menjadwalkan%20meeting%20(online%2Foffline)%20untuk%20konsultasi%20kebutuhan%20website."
              rel="noopener noreferrer"
              target="_blank"
            >
              Jadwalkan Meeting Gratis →
            </a>
          </div>
        </ScrollReveal>
      </section>
      {/* END: MeetingSection */}

      {/* 8. BEGIN: TestimonialSection */}
      <section
        className="py-20 bg-white overflow-hidden"
        data-purpose="testimoni"
      >
        <ScrollReveal
          direction="up"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <SectionBadge>TESTIMONI</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#091534] tracking-[-0.01em] leading-[1.1]">
                Apa kata klien yang pernah kami bantu?
              </h2>
              <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
                Percakapan nyata dari klien yang kami dampingi — dari proses
                pengerjaan, revisi, sampai website mereka resmi live.
              </p>
              <div className="pt-2">
                <a
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all"
                  href="https://wa.me/6285735828392?text=Halo%20Varawebs%2C%20saya%20ingin%20konsultasi%20gratis"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Mulai Proyek Anda →
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center">
              <AboutTestimonialCarousel />
            </div>
          </div>
        </ScrollReveal>
      </section>
      {/* END: TestimonialSection */}

      {/* 9. BEGIN: OfficeLocationSection */}
      <section
        className="py-20 bg-slate-50/50 border-t border-slate-100 overflow-hidden"
        data-purpose="kantor-kami"
      >
        <ScrollReveal
          direction="up"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionBadge>HUBUNGI KAMI</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1]">
                Diskusi langsung bersama kami
              </h2>
              <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
                Pilih kanal komunikasi yang paling nyaman untuk berdiskusi
                mengenai kebutuhan website atau aplikasi Anda.
              </p>

              <div className="space-y-3 pt-2">
                {/* WhatsApp */}
                <a
                  className="flex items-center p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-emerald-500 transition-colors group"
                  href="https://wa.me/6285735828392"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mr-4 group-hover:bg-emerald-100 transition-colors">
                    <i className="fa-brands fa-whatsapp text-lg"></i>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">
                      WhatsApp
                    </span>
                    <span className="text-sm font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                      0857-3582-8392
                    </span>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  className="flex items-center p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-pink-500 transition-colors group"
                  href="https://instagram.com/varawebs"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center mr-4 group-hover:bg-pink-100 transition-colors">
                    <i className="fa-brands fa-instagram text-lg"></i>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">
                      Instagram
                    </span>
                    <span className="text-sm font-bold text-slate-800 group-hover:text-pink-600 transition-colors">
                      @varawebs
                    </span>
                  </div>
                </a>

                {/* TikTok */}
                <a
                  className="flex items-center p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-slate-800 transition-colors group"
                  href="https://tiktok.com/@rasyairgiawan"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mr-4 group-hover:bg-slate-200 transition-colors">
                    <i className="fa-brands fa-tiktok text-lg"></i>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">
                      TikTok
                    </span>
                    <span className="text-sm font-bold text-slate-800 group-hover:text-slate-700 transition-colors">
                      @rasyairgiawan
                    </span>
                  </div>
                </a>

                {/* Email */}
                <a
                  className="flex items-center p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-blue-500 transition-colors group"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=varawebs.developer@gmail.com&su=Konsultasi%20Website%20Varawebs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mr-4 group-hover:bg-blue-100 transition-colors">
                    <i className="fa-solid fa-envelope text-lg"></i>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">
                      Email
                    </span>
                    <span className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                      varawebs.developer@gmail.com
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Email Box Column */}
            <div className="lg:col-span-6">
              <div className="w-full h-80 sm:h-96 rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner flex flex-col items-center justify-center text-center p-6 relative">
                <i className="fa-solid fa-envelope-open-text text-5xl text-blue-500 mb-4"></i>
                <h4 className="font-bold text-slate-800 text-lg mb-1">
                  Kirim Email ke Varawebs
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mb-4">
                  varawebs.developer@gmail.com
                </p>
                <a
                  className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow transition-all"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=varawebs.developer@gmail.com&su=Konsultasi%20Website%20Varawebs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Kirim Email Sekarang →
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
      {/* END: OfficeLocationSection */}
    </main>
  );
}
