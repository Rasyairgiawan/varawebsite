"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import SectionBadge from "@/components/ui/SectionBadge";

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Pelayanan sangat cepat dan komunikatif. Website Renata Tour sekarang jauh lebih rapi dan tamu turis luar negeri gampang booking langsung lewat WhatsApp.",
    initials: "RT",
    name: "Renata Tour Kei Island",
    role: "Travel & Hospitality",
    color: "bg-blue-600",
  },
  {
    id: 2,
    quote:
      "Sangat puas dengan custom kodingannya. Loading website Mandiri Banana super kencang di HP, hasil skor PageSpeed tembus 90+. Recommended!",
    initials: "MB",
    name: "Mandiri Banana",
    role: "Agribisnis Indonesia",
    color: "bg-emerald-600",
  },
  {
    id: 3,
    quote:
      "Revisi dilayani ramah sampai puas, gak dibatasi. Ada training admin websitenya juga jadi admin toko bisa gampang update produk baru sendiri.",
    initials: "KC",
    name: "Kofind Coffee Co.",
    role: "E-Commerce Brand",
    color: "bg-stone-700",
  },
  // Anda bisa menambahkan testimoni lain di sini agar slider lebih panjang
  {
    id: 4,
    quote:
      "Sangat terbantu dengan UI/UX yang dibuatkan. Konversi dari pengunjung ke pembeli naik drastis sejak website di-remake oleh tim Varawebs.",
    initials: "VC",
    name: "VoyageCorp",
    role: "Corporate Travel",
    color: "bg-indigo-600",
  },
];

export default function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 2 },
      "(min-width: 1024px)": { slidesToScroll: 3 },
    },
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi],
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi],
  );
  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const frame = requestAnimationFrame(onSelect);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      cancelAnimationFrame(frame);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
        <div>
          <SectionBadge>TESTIMONI</SectionBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 tracking-[-0.01em] leading-[1.1]">
            Apa kata klien yang <br className="hidden sm:inline" />
            pernah kami bantu?
          </h2>
          <p className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-slate-500 mt-2 max-w-2xl">
            Percakapan nyata dari klien yang kami dampingi — dari proses
            pengerjaan, revisi, sampai website mereka resmi live.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-2 shrink-0">
          <button
            onClick={scrollPrev}
            aria-label="Previous Testimonial"
            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed"
            disabled={!emblaApi?.canScrollPrev()}
          >
            ←
          </button>
          <button
            onClick={scrollNext}
            aria-label="Next Testimonial"
            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed"
            disabled={!emblaApi?.canScrollNext()}
          >
            →
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-4 touch-pan-y">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.333%] pl-4"
            >
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 flex flex-col h-full justify-between select-none">
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-200 mt-auto">
                  <div
                    className={`w-9 h-9 rounded-full ${item.color} text-white font-bold text-xs flex items-center justify-center shrink-0`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 truncate">
                      {item.name}
                    </h4>
                    <p className="text-[10px] text-slate-500 truncate">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-1.5 mt-8">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === selectedIndex
                ? "w-5 bg-blue-600"
                : "w-1.5 bg-slate-300 hover:bg-slate-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}