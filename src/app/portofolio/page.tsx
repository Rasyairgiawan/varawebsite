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
              <article className="bg-white rounded-3xl p-3 border border-slate-200/80 shadow-sm hover:-translate-y-1 transition-all h-full">
                {item.video ? (
                  <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden bg-slate-900">
                    <video
                      src={item.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-label={`Preview video ${item.title}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/50 text-white text-xs font-medium backdrop-blur-sm">
                      ▶ Preview Video
                    </span>
                  </div>
                ) : (
                  <div className={`relative w-full h-72 sm:h-80 rounded-2xl overflow-hidden ${item.theme}`}>
                    <Image
                      src={item.image}
                      alt={`Tampilan proyek ${item.title}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                      width={1200}
                      height={800}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/10" />
                    <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10">
                      <div>
                      <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-none mb-2">
                        {item.tagline}
                      </h2>
                      <p className="text-xs sm:text-sm opacity-85">{item.desc}</p>
                    </div>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/30 text-white text-xs font-medium backdrop-blur-sm">
                        Proyek Varawebs
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-3 px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-sm">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                      <p className="text-xs text-slate-500">{item.category}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">
                    Proyek Varawebs
                  </span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}
