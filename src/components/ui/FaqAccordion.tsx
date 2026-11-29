import { FAQ_DATA } from "@/data/siteData";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionBadge from "@/components/ui/SectionBadge";

export default function FaqAccordion() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <ScrollReveal direction="up" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <SectionBadge>FAQ</SectionBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1] mb-3">
            Pertanyaan seputar jasa pembuatan website
          </h2>
          <p className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-slate-500">
            Rangkuman pertanyaan yang paling sering ditanyakan calon klien sebelum memulai project.
          </p>
        </div>

        {/* Tambahkan items-start di sini */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {FAQ_DATA.map((item, idx) => (
            <details
              key={idx}
              className="group bg-slate-50 rounded-2xl border border-slate-200/80 p-5 cursor-pointer open:bg-white open:shadow-md transition"
            >
              <summary className="flex items-center justify-between font-bold text-sm text-slate-900 list-none">
                <span>{item.q}</span>
                <span className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 ml-3 group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}