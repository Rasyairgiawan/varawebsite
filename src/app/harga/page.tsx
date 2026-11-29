import PricingSection from "@/components/ui/PricingSection";
import FaqAccordion from "@/components/ui/FaqAccordion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CountUpNumber from "@/components/ui/CountUpNumber";
import SectionBadge from "@/components/ui/SectionBadge";

export default function PricingPage() {
  return (
    <main>
      <section className="pt-16 pb-20 bg-grid-pattern text-center px-4 overflow-hidden">
        <ScrollReveal direction="up" className="max-w-4xl mx-auto">
          <SectionBadge>PAKET HARGA</SectionBadge>
          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0b132b] tracking-[-0.01em] leading-[1.1] mb-5">
            Harga Jasa Pembuatan Website{" "}
            <span className="text-blue-600">
              <CountUpNumber start={2000} end={2026} />
            </span>
          </h1>
          <p className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-slate-600 max-w-2xl mx-auto">
            Landing page mulai Rp1,1 juta, company profile mulai Rp2,1 juta. Semua paket termasuk gratis domain & hosting tahun pertama.
          </p>
        </ScrollReveal>
      </section>

      <PricingSection />

      <section className="py-16 md:py-24 bg-white overflow-hidden border-t border-slate-100">
        <ScrollReveal direction="up" className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <SectionBadge>RINGKASAN</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1] mb-4">
              Daftar harga semua paket website
            </h2>
            <p className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-slate-600">
              Semua harga sekali bayar untuk pengerjaan, sudah termasuk domain
              dan hosting tahun pertama.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-bold text-slate-900">
                  <th scope="col" className="py-5 px-6 w-1/4">Jenis website</th>
                  <th scope="col" className="py-5 px-6 w-1/4">Paket</th>
                  <th scope="col" className="py-5 px-6 w-1/3">Cakupan</th>
                  <th scope="col" className="py-5 px-6">Harga</th>
                </tr>
              </thead>
              <tbody className="bg-white text-sm text-slate-600">
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <th scope="rowgroup" rowSpan={3} className="py-4 px-6 font-bold text-slate-900 align-top">
                    Company Profile
                  </th>
                  <td className="py-4 px-6">Starter</td>
                  <td className="py-4 px-6">Hingga 5 halaman · 4–7 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp2.100.000</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">Growth</td>
                  <td className="py-4 px-6">Hingga 8 halaman · 7–14 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp2.900.000</td>
                </tr>
                <tr className="border-b border-slate-200 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">Scale</td>
                  <td className="py-4 px-6">Hingga 12 halaman · 7–14 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp4.200.000</td>
                </tr>
              </tbody>
              <tbody className="bg-white text-sm text-slate-600">
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <th scope="rowgroup" rowSpan={3} className="py-4 px-6 font-bold text-slate-900 align-top">
                    Landing Page
                  </th>
                  <td className="py-4 px-6">Starter</td>
                  <td className="py-4 px-6">1 Halaman Panjang · 3–5 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp1.100.000</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">Growth</td>
                  <td className="py-4 px-6">Landing Page High-Converting · 4–7 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp1.800.000</td>
                </tr>
                <tr className="border-b border-slate-200 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">Scale</td>
                  <td className="py-4 px-6">Full Funnel &amp; Thank You Page · 5–9 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp2.600.000</td>
                </tr>
              </tbody>
              <tbody className="bg-white text-sm text-slate-600">
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <th scope="rowgroup" rowSpan={3} className="py-4 px-6 font-bold text-slate-900 align-top">
                    Toko Online
                  </th>
                  <td className="py-4 px-6">Starter</td>
                  <td className="py-4 px-6">Katalog hingga 20 produk · 7–10 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp2.800.000</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">Growth</td>
                  <td className="py-4 px-6">Katalog hingga 100 produk · 10–18 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp4.500.000</td>
                </tr>
                <tr className="border-b border-slate-200 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">Scale</td>
                  <td className="py-4 px-6">Full E-Commerce + Payment Gateway · 14–25 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp7.500.000</td>
                </tr>
              </tbody>
              <tbody className="bg-white text-sm text-slate-600">
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <th scope="rowgroup" rowSpan={3} className="py-4 px-6 font-bold text-slate-900 align-top">
                    Sistem Booking
                  </th>
                  <td className="py-4 px-6">Starter</td>
                  <td className="py-4 px-6">Jadwal &amp; Reservasi Standar · 7–10 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp2.900.000</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">Growth</td>
                  <td className="py-4 px-6">Sistem Reservasi Dinamis · 10–18 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp4.900.000</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">Scale</td>
                  <td className="py-4 px-6">Multi-Cabang &amp; Payment Gateway · 15–25 hari kerja</td>
                  <td className="py-4 px-6 font-bold text-slate-900">Rp8.000.000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </section>

      <FaqAccordion />
    </main>
  );
}
