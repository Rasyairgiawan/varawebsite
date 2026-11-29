"use client";

import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { REELS_DATA } from "@/data/siteData";

export default function ReelsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Tombol Geser Manual */}
      <div className="flex justify-end gap-2 mb-4 px-4">
        <button
          onClick={scrollPrev}
          aria-label="Geser Kiri"
          className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-700 shadow-sm transition"
        >
          ←
        </button>
        <button
          onClick={scrollNext}
          aria-label="Geser Kanan"
          className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-700 shadow-sm transition"
        >
          →
        </button>
      </div>

      {/* Viewport Embla Carousel */}
      <div className="overflow-hidden cursor-grab active:cursor-grabbing px-4" ref={emblaRef}>
        <div className="flex -ml-6">
          {REELS_DATA.map((reel) => (
            <div
              key={reel.id}
              className="flex-[0_0_85%] sm:flex-[0_0_45%] md:flex-[0_0_33.333%] pl-6 min-w-0"
            >
              <div
                className={`group rounded-3xl overflow-hidden aspect-[9/16] relative flex flex-col justify-between p-6 text-white shadow-xl transition-all duration-300 ${
                  reel.highlight
                    ? "border-2 border-blue-500 shadow-blue-500/30 scale-[1.02]"
                    : "border border-slate-200/20 bg-slate-900 shadow-lg"
                }`}
              >
                {reel.image && (
                  <img
                    alt={reel.title}
                    src={reel.image}
                    className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/30" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-mono font-semibold flex items-center gap-1.5">
                    <span>✦</span> Proyek Varawebs
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xs">
                    ▶
                  </span>
                </div>

                <div className="relative z-10 my-auto text-center px-2">
                  {reel.badge && (
                    <span
                      className={`font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-2 shadow-sm ${
                        reel.highlight
                          ? "bg-amber-400 text-slate-950"
                          : "bg-white/25 text-white backdrop-blur-sm"
                      }`}
                    >
                      {reel.badge}
                    </span>
                  )}
                  <h4 className="font-extrabold text-lg sm:text-xl leading-snug drop-shadow-md">
                    {reel.title}
                  </h4>
                  <p className="text-xs text-slate-200 mt-1.5 drop-shadow">
                    {reel.subtitle}
                  </p>
                </div>

                <div className="relative z-10">
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full py-2.5 text-center text-xs font-bold rounded-full transition shadow-md ${
                      reel.highlight
                        ? "bg-blue-600 hover:bg-blue-500 text-white"
                        : "bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/20"
                    }`}
                  >
                    Lihat di Instagram ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
