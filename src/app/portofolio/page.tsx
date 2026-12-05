import Image from "next/image";
import { PORTFOLIO_ITEMS } from "@/data/siteData";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionBadge from "@/components/ui/SectionBadge";

export default function PortfolioPage() {
  return (
    <main>
      <section className="pt-16 pb-14 bg-grid-pattern border-b border-slate-100 text-center px-4 overflow-hidden">
        <ScrollReveal direction="up">
          <SectionBadge>PORTOFOLIO</SectionBadge>
          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0b132b] tracking-[-0.01em] leading-[1.1] mb-5">
            Website yang sudah kami bangun untuk berbagai bisnis
          </h1>
          <p className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-slate-600 max-w-2xl mx-auto mb-8">
            Dari layanan kesehatan dan pendidikan hingga travel dan e-commerce
            — setiap proyek dirancang sesuai kebutuhan bisnisnya.
          </p>
        </ScrollReveal>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              direction="up"
              delay={(idx % 2) * 150}
              className={item.featured ? "md:col-span-2" : "md:col-span-1"}
            >
              <article className="bg-white rounded-3xl p-3 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                {item.video ? (
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900">
                    <video
                      src={item.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-label={`Preview video ${item.title}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/60 text-white text-xs font-medium backdrop-blur-sm">
                      ▶ Preview Video
                    </span>
                  </div>
                ) : (
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/60">
                    <Image
                      src={item.image}
                      alt={`Tampilan proyek ${item.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                      width={1200}
                      height={750}
                    />
                  </div>
                )}

                <div
                  className={`mt-3 px-2 sm:px-3 py-2 flex gap-3 ${
                    item.featured
                      ? "flex-col sm:flex-row sm:items-center justify-between"
                      : "items-start"
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center text-sm shrink-0 mt-0.5">
                      <i className={item.icon} aria-hidden="true"></i>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                          {item.title}
                        </h3>
                        {!item.featured && (
                          <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full shrink-0">
                            {item.category}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  {item.featured && (
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
                      {item.category}
                    </span>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}
