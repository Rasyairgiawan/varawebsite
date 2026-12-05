"use client";

import Image from "next/image";
import React, { useState, useCallback, useRef } from "react";
import { PORTFOLIO_ITEMS } from "@/data/siteData";

const PROJECT_PREVIEWS = PORTFOLIO_ITEMS.slice(0, 5);

export default function AboutTestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDraggingState, setIsDraggingState] = useState(false);
  
  const total = PROJECT_PREVIEWS.length;
  const dragStartX = useRef<number | null>(null);
  const dragOffsetRef = useRef(0);
  const isDragging = useRef(false);
  const suppressClick = useRef(false);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    isDragging.current = true;
    setIsDraggingState(true);
    dragStartX.current = event.clientX;
    dragOffsetRef.current = 0;
    setDragOffset(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || dragStartX.current === null) return;
    const offset = event.clientX - dragStartX.current;
    dragOffsetRef.current = offset;
    setDragOffset(offset);
  };

  const finishPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    setIsDraggingState(false);
    const offset = dragOffsetRef.current;

    if (Math.abs(offset) > 5) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }

    if (offset > 50) {
      handlePrev();
    } else if (offset < -50) {
      handleNext();
    }

    dragStartX.current = null;
    dragOffsetRef.current = 0;
    setDragOffset(0);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    // Wrapper paling luar dibuat relative agar panah absolute bisa mengacu ke sini
    <div className="relative flex w-full max-w-[560px] select-none flex-col items-center justify-center mx-auto">
      
      {/* Tombol Kiri diposisikan terpisah dari area Drag agar 100% bisa diklik */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Proyek Sebelumnya"
        className="absolute left-[-20px] sm:left-[-10px] top-[260px] sm:top-[280px] -translate-y-1/2 z-[60] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xl transition-transform hover:scale-110 hover:bg-slate-50 active:scale-95"
      >
        <i className="fa-solid fa-chevron-left text-xs"></i>
      </button>

      {/* Area Drag/Swipe Carousel */}
      <div
        className="relative flex h-[520px] w-full touch-pan-y cursor-grab items-center justify-center overflow-visible active:cursor-grabbing sm:h-[560px]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={finishPointer}
      >
        {PROJECT_PREVIEWS.map((item, index) => {
          const offset = getRelativeOffset(index);
          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const isVisible = Math.abs(offset) <= 1;
          
          let translateX = offset * 125;
          if (isCenter) translateX += dragOffset * 0.35;
          if (isLeft || isRight) translateX += dragOffset * 0.15;

          const scale = isCenter ? 1 : isVisible ? 0.84 : 0.65;
          const zIndex = isCenter ? 30 : isVisible ? 20 : 10;
          const opacity = isCenter ? 1 : isVisible ? 0.55 : 0;

          return (
            <div
              key={item.id}
              onClick={() => {
                if (suppressClick.current) return;
                if (isLeft) handlePrev();
                if (isRight) handleNext();
              }}
              style={{
                transform: `translate3d(${translateX}px, 0, 0) scale(${scale})`,
                zIndex,
                opacity,
                transition: isDraggingState
                  ? "none"
                  : "all 550ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={`absolute h-[500px] w-[255px] rounded-[42px] sm:h-[530px] sm:w-[270px] ${
                isCenter
                  ? "border-[3px] border-slate-800 bg-slate-900 p-2.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.4)]"
                  : "cursor-pointer border-2 border-slate-300/70 bg-slate-900/40 p-1.5 shadow-lg blur-[1px] hover:opacity-75"
              } ${!isVisible ? "pointer-events-none" : ""}`}
            >
              {/* Notch Kamera Depan */}
              <div
                className={`absolute left-1/2 top-4 z-40 flex h-4 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-black pr-2 transition-opacity duration-300 ${
                  isCenter ? "opacity-100" : "opacity-0"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-slate-800"></span>
              </div>

              {/* Layar HP */}
              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[32px] bg-[#0b141a] font-sans text-white">
                <Image
                  src={item.image}
                  alt={`Tampilan proyek ${item.title}`}
                  draggable={false}
                  fill
                  sizes="(max-width: 640px) 255px, 270px"
                  className="pointer-events-none object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950/80" />
                <div className="relative z-10 flex items-center gap-2 border-b border-white/15 bg-slate-950/30 px-3 pb-2.5 pt-7 text-white">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] text-white">
                    <i className={item.icon} aria-hidden="true"></i>
                  </span>
                  <span className="truncate text-[11px] font-semibold">
                    {item.title}
                  </span>
                </div>
                <div className="relative z-10 mt-auto p-4 text-white">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-blue-200">
                    {item.category}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/90">
                    {item.desc}
                  </p>
                </div>
                <div className="relative z-10 flex items-center gap-2 bg-slate-950/50 px-3 py-2 text-[10px] text-white/80">
                  <i className="fa-brands fa-instagram"></i>
                  <span>@varawebs</span>
                </div>
              </div>

              {/* Garis Home Bar iPhone di Bawah */}
              <div
                className={`absolute bottom-4 left-1/2 z-40 h-1 w-24 -translate-x-1/2 rounded-full bg-white/40 transition-opacity duration-300 ${
                  isCenter ? "opacity-100" : "opacity-0"
                }`}
              ></div>
            </div>
          );
        })}
      </div>

      {/* Tombol Kanan diposisikan terpisah dari area Drag agar 100% bisa diklik */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Proyek Selanjutnya"
        className="absolute right-[-20px] sm:right-[-10px] top-[260px] sm:top-[280px] -translate-y-1/2 z-[60] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xl transition-transform hover:scale-110 hover:bg-slate-50 active:scale-95"
      >
        <i className="fa-solid fa-chevron-right text-xs"></i>
      </button>

      {/* Pagination Dots */}
      <div className="mt-4 flex items-center justify-center gap-2 relative z-50">
        {PROJECT_PREVIEWS.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Pilih slide ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-6 bg-blue-600"
                : "w-2 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}