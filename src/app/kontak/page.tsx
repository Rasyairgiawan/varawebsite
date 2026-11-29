import ContactForm from "@/components/ui/ContactForm";
import FaqAccordion from "@/components/ui/FaqAccordion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionBadge from "@/components/ui/SectionBadge";

export default function ContactPage() {
  return (
    <main className="overflow-hidden">
      <section className="bg-grid-pattern pt-16 pb-20 border-b border-slate-100 text-center px-4">
        <ScrollReveal direction="up" className="max-w-4xl mx-auto">
          <SectionBadge>HUBUNGI KAMI</SectionBadge>
          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0b132b] tracking-[-0.01em] leading-[1.1] mb-5">
            Konsultasi gratis, tanpa komitmen
          </h1>
          <p className="max-w-2xl mx-auto text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
            Ceritakan kebutuhan website Anda — tim kami bantu arahkan solusi, estimasi biaya, dan waktu pengerjaan yang paling sesuai.
          </p>
        </ScrollReveal>
      </section>

      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1]">
              Siap bikin website bisnis yang lebih profesional?
            </h2>
            <p className="text-slate-600 text-[16px] sm:text-[17px] font-medium leading-[1.6]">
              Hubungi Varawebs langsung lewat kanal di bawah ini atau jadwalkan pertemuan di Malang.
            </p>
            <div className="flex flex-col gap-4">
              {/* WhatsApp */}
              <a
                href="https://wa.me/6285735828392"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 shadow-sm transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mr-4 group-hover:bg-emerald-100 transition-colors shrink-0">
                  <i className="fa-brands fa-whatsapp text-xl"></i>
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
                href="https://instagram.com/varawebs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-2xl bg-white border border-slate-200 hover:border-pink-500 shadow-sm transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center mr-4 group-hover:bg-pink-100 transition-colors shrink-0">
                  <i className="fa-brands fa-instagram text-xl"></i>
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
                href="https://tiktok.com/@rasyairgiawan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-800 shadow-sm transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mr-4 group-hover:bg-slate-200 transition-colors shrink-0">
                  <i className="fa-brands fa-tiktok text-xl"></i>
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
                href="https://mail.google.com/mail/?view=cm&fs=1&to=varawebs.developer@gmail.com&su=Konsultasi%20Website%20Varawebs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 shadow-sm transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mr-4 group-hover:bg-blue-100 transition-colors shrink-0">
                  <i className="fa-solid fa-envelope text-xl"></i>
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

          <ScrollReveal direction="right" delay={150} className="lg:col-span-6">
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>

      <FaqAccordion />
    </main>
  );
}