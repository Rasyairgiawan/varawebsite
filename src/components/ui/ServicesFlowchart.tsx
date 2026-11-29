"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionBadge from "@/components/ui/SectionBadge";

const WA_URL =
  "https://wa.me/6285735828392?text=Halo%20Varawebs%2C%20saya%20ingin%20konsultasi%20gratis";
const BASE = "bg-[#9fbdf0]";
const LIT = "bg-[#2e6df6]";
const color = (on: boolean) => (on ? LIT : BASE);

const ROW_1 = [
  {
    cat: "Credibility",
    title: "Company Profile",
    desc: "Membangun kepercayaan bisnis melalui website profil yang profesional dan rapi.",
    icon: "/ikon/company-profile.svg",
  },
  {
    cat: "Conversion",
    title: "Landing Page",
    desc: "Halaman fokus untuk promosi, campaign, dan mengubah traffic menjadi leads.",
    icon: "/ikon/landing-page.svg",
  },
  {
    cat: "Selling",
    title: "Online Store",
    desc: "Menampilkan produk, katalog, harga, dan informasi pembelian dengan lebih jelas.",
    icon: "/ikon/online-store.svg",
  },
];

const ROW_2 = [
  {
    cat: "Management",
    title: "Admin / CMS",
    desc: "Memudahkan update konten, produk, artikel, banner, dan data website.",
    icon: "/ikon/admin-cms.svg",
  },
  {
    cat: "Automation",
    title: "Custom System",
    desc: "Sistem web custom untuk membantu proses bisnis, data, laporan, dan operasional.",
    icon: "/ikon/custom-system.svg",
  },
  {
    cat: "Mobile App",
    title: "Custom Apps",
    desc: "Aplikasi mobile sesuai kebutuhan brand, layanan, komunitas, atau sistem internal.",
    icon: "/ikon/custom-apps.svg",
  },
];

type Item = (typeof ROW_1)[number];

function ServiceCard({
  id,
  item,
  hover,
  setHover,
  delay,
}: {
  id: string;
  item: Item;
  hover: string | null;
  setHover: (value: string | null) => void;
  delay: number;
}) {
  const active = hover === id;

  return (
    <ScrollReveal direction="up" delay={delay}>
      <Link
        href="/harga/"
        onMouseEnter={() => setHover(id)}
        onMouseLeave={() => setHover(null)}
        onFocus={() => setHover(id)}
        onBlur={() => setHover(null)}
        className={`block h-full rounded-[20px] border bg-white p-6 transition-all duration-300 ${
          active
            ? "border-[#9fbdf0] shadow-[0_18px_40px_rgba(16,33,73,0.12)] -translate-y-1"
            : "border-slate-200/80 shadow-[0_8px_24px_rgba(16,33,73,0.06)]"
        }`}
      >
        <div className="w-12 h-12 rounded-xl bg-white border border-blue-100 flex items-center justify-center mb-4 shadow-sm">
          <img src={item.icon} alt="" className="w-8 h-8 object-contain" />
        </div>
        <span className="text-[10px] font-bold tracking-widest text-[#2e6df6] uppercase">
          {item.cat}
        </span>
        <h4
          className={`text-lg font-extrabold mt-1 mb-2 transition-colors duration-300 ${
            active ? "text-[#2e6df6]" : "text-[#0b1733]"
          }`}
        >
          {item.title}
        </h4>
        <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
      </Link>
    </ScrollReveal>
  );
}

function Branches({ lit, dir }: { lit: boolean[]; dir: "down" | "up" }) {
  const stub = dir === "down" ? "top-6 h-6" : "top-0 h-6";

  return (
    <>
      <div className="relative">
        <span
          className={`absolute left-1/2 -right-6 top-6 h-px ${color(lit[0])}`}
        />
        <span className={`absolute left-1/2 ${stub} w-px ${color(lit[0])}`} />
      </div>
      <div className="relative">
        <span
          className={`absolute -left-6 right-1/2 top-6 h-px ${color(lit[0])}`}
        />
        <span
          className={`absolute left-1/2 top-6 h-px -right-6 ${color(lit[2])}`}
        />
        <span className={`absolute left-1/2 ${stub} w-px ${color(lit[1])}`} />
      </div>
      <div className="relative">
        <span
          className={`absolute -left-6 right-1/2 top-6 h-px ${color(lit[2])}`}
        />
        <span className={`absolute left-1/2 ${stub} w-px ${color(lit[2])}`} />
      </div>
    </>
  );
}

function ConnectorDown({ lit, trunk }: { lit: boolean[]; trunk: boolean }) {
  return (
    <div
      className="hidden md:grid md:grid-cols-3 gap-6 relative h-12"
      aria-hidden="true"
    >
      <span className={`absolute left-1/2 top-0 h-6 w-px ${color(trunk)}`} />
      <Branches lit={lit} dir="down" />
    </div>
  );
}

function ConnectorBetween({ lit }: { lit: boolean[] }) {
  return (
    <div
      className="hidden md:grid md:grid-cols-3 gap-6 relative h-12"
      aria-hidden="true"
    >
      {lit.map((active, i) => (
        <div key={i} className="relative">
          <span
            className={`absolute left-1/2 top-0 bottom-0 w-px ${color(active)}`}
          />
        </div>
      ))}
    </div>
  );
}

function ConnectorUp({ lit, trunk }: { lit: boolean[]; trunk: boolean }) {
  return (
    <div
      className="hidden md:grid md:grid-cols-3 gap-6 relative h-12"
      aria-hidden="true"
    >
      <span className={`absolute left-1/2 top-6 bottom-0 w-px ${color(trunk)}`} />
      <Branches lit={lit} dir="up" />
    </div>
  );
}

export default function ServicesFlowchart() {
  const [hover, setHover] = useState<string | null>(null);

  const row1Lit = ROW_1.map((_, i) => hover === `r1-${i}`);
  const row2Lit = ROW_2.map((_, i) => hover === `r2-${i}`);
  const betweenLit = ROW_1.map(
    (_, i) => hover === `r1-${i}` || hover === `r2-${i}`,
  );

  return (
    <section
      className="py-20 md:py-28 bg-white relative overflow-hidden"
      id="layanan"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <SectionBadge>LAYANAN DIGITAL</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.01em] leading-[1.1] text-[#0b1733] mb-4">
              Solusi Digital yang Dirancang Sesuai Kebutuhan Bisnis Anda
            </h2>
            <p className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-slate-500">
              Mulai dari website profesional, sistem custom, aplikasi, hingga
              optimasi performa digital dalam satu alur layanan yang terarah.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative max-w-4xl mx-auto">
          <ScrollReveal
            direction="zoom"
            className="flex justify-center relative z-10"
          >
            <div className="w-full max-w-md flex items-center gap-5 rounded-[24px] bg-gradient-to-br from-[#122a6c] to-[#245acd] text-white p-6 sm:p-7 shadow-[0_28px_60px_rgba(18,42,108,0.3)] border border-white/20">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center">
                <svg className="w-9 h-9" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M9 18h6M10 21h4"
                    stroke="#94a3b8"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"
                    fill="#fde047"
                    stroke="#eab308"
                    strokeWidth="1.2"
                  />
                  <circle cx="17.5" cy="6" r="3.6" fill="#22c55e" />
                  <path
                    d="m16 6 1.1 1.1L18.6 5.6"
                    stroke="#fff"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-widest uppercase text-blue-200 mb-1">
                  Digital Solution
                </p>
                <h3 className="text-2xl font-extrabold">untuk Bisnis Anda</h3>
                <p className="text-[13.5px] text-white/90 leading-snug mt-1">
                  Aset digital yang membantu bisnis tampil kredibel, mudah
                  ditemukan, dan siap berkembang.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ConnectorDown lit={row1Lit} trunk={row1Lit.some(Boolean)} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROW_1.map((item, i) => (
              <ServiceCard
                key={item.title}
                id={`r1-${i}`}
                item={item}
                hover={hover}
                setHover={setHover}
                delay={i * 100}
              />
            ))}
          </div>

          <ConnectorBetween lit={betweenLit} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROW_2.map((item, i) => (
              <ServiceCard
                key={item.title}
                id={`r2-${i}`}
                item={item}
                hover={hover}
                setHover={setHover}
                delay={i * 100}
              />
            ))}
          </div>

          <ConnectorUp lit={row2Lit} trunk={hover === "footer"} />

          <ScrollReveal direction="up">
            <div
              onMouseEnter={() => setHover("footer")}
              onMouseLeave={() => setHover(null)}
              className="mx-auto w-full max-w-2xl rounded-[24px] bg-gradient-to-br from-[#0b1a44] to-[#1c4cb0] text-white p-6 sm:p-8 shadow-[0_30px_64px_rgba(11,26,68,0.3)] border border-white/15"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/12 border border-white/20 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-cyan-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 17l5-5 4 4 8-8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14 8h6v6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-widest uppercase text-cyan-300 mb-0.5">
                    Growth &amp; Performance
                  </p>
                  <h3 className="text-xl sm:text-2xl font-extrabold">
                    SEO, Ads &amp; Analytics
                  </h3>
                </div>
              </div>
              <p className="text-sm text-white/85 leading-relaxed mb-5">
                Optimasi website agar siap ditemukan, diukur, digunakan untuk
                iklan, dan tetap berjalan maksimal.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-2.5 border-t border-white/20 pt-5 text-[13.5px] font-medium">
                {[
                  "Basic SEO",
                  "Google Analytics / GA4",
                  "Google Search Console",
                  "Google Ads Tracking",
                  "Speed Optimization",
                  "Maintenance",
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2 text-white/95"
                  >
                    <svg
                      className="w-4 h-4 text-cyan-300 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M20 6 9 17l-5-5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-12 text-center">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#2e6df6] hover:text-[#1f58e0] transition"
            >
              Konsultasikan Kebutuhan Digital Anda
              <svg
                className="w-4 h-4"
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
            </a>
            <Link
              href="/#layanan"
              className="block mt-4 text-sm font-bold text-[#2e6df6] hover:text-[#1f58e0] transition"
            >
              Lihat semua layanan →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
