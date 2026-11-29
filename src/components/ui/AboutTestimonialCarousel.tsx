"use client";

import React, { useState, useCallback, useRef } from "react";

const CHAT_SCREENSHOTS = [
  {
    id: 1,
    clientName: "Alwi Abdul - W...",
    nominal: "Rp 2.100.000",
    pesanKlien: "Oke terima kasih kak, nanti untuk foto dan akses emailnya boleh segera diinfokan yaa kak 🙏",
    image: "/testimoni/chat-1.webp",
  },
  {
    id: 2,
    clientName: "Renata Tour Kei",
    nominal: "Rp 2.900.000",
    pesanKlien: "Mas, websitenya udah dicek sama bos. Responnya mantap banget, loadingnya cepet banget 👍",
    image: "/testimoni/chat-2.webp",
  },
  {
    id: 3,
    clientName: "Mandiri Banana",
    nominal: "Rp 4.200.000",
    pesanKlien: "Skor PageSpeed tembus 95+ di HP! Tampilan katalog pisangnya juga rapi banget, makasih Varawebs 🔥",
    image: "/testimoni/chat-3.webp",
  },
  {
    id: 4,
    clientName: "Kofind Coffee",
    nominal: "Rp 2.900.000",
    pesanKlien: "Habis training kemarin admin toko langsung lancar update produk kopi baru sendiri. Mantap!",
    image: "/testimoni/chat-4.webp",
  },
  {
    id: 5,
    clientName: "Lumea Clinic",
    nominal: "Rp 3.500.000",
    pesanKlien: "Pasien sekarang jauh lebih gampang reservasi jadwal dokter lewat web. Sangat terbantu!",
    image: "/testimoni/chat-5.webp",
  },
];

export default function AboutTestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDraggingState, setIsDraggingState] = useState(false);
  
  const total = CHAT_SCREENSHOTS.length;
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
        aria-label="Testimoni Sebelumnya"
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
        {CHAT_SCREENSHOTS.map((item, index) => {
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
                <img
                  src={item.image}
                  alt={`Testimoni ${item.clientName}`}
                  draggable={false}
                  className="pointer-events-none absolute inset-0 z-30 h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <div className="z-10 flex items-center justify-between border-b border-slate-800 bg-[#1f2c34] px-3 pb-2.5 pt-7 text-white">
                  <div className="flex min-w-0 items-center gap-2">
                    <i className="fa-solid fa-arrow-left text-xs text-slate-300"></i>
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-700 text-[10px] font-bold">
                      {item.clientName.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="truncate text-[11px] font-semibold">
                      {item.clientName}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-xs text-slate-300">
                    <i className="fa-solid fa-video"></i>
                    <i className="fa-solid fa-phone"></i>
                    <i className="fa-solid fa-ellipsis-vertical"></i>
                  </div>
                </div>

                <div className="relative z-10 flex flex-1 flex-col justify-center space-y-2.5 overflow-hidden p-3 text-[10px] leading-snug">
                  <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-15">
                    <span className="rotate-90 whitespace-nowrap text-3xl font-black tracking-widest text-cyan-400">
                      Varawebs
                    </span>
                  </div>

                  <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-none bg-[#005c4b] p-2.5 text-slate-100 shadow">
                    Bukti transfer ke kontak kami ya. Ini sangat membantu kami untuk memverifikasi transaksi dan segera memproses pesanan kakak.
                    <div className="mt-1 text-right text-[8px] text-emerald-200/70">
                      11.40 ✓✓
                    </div>
                  </div>

                  <div className="max-w-[82%] self-start rounded-xl border border-slate-200 bg-white p-2.5 text-slate-800 shadow-md">
                    <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-center">
                      <div className="mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
                        ✓
                      </div>
                      <div className="text-[9px] font-bold text-slate-700">
                        Pembayaran Berhasil
                      </div>
                      <div className="mt-0.5 text-[11px] font-extrabold text-blue-600">
                        {item.nominal}
                      </div>
                    </div>
                    <div className="mt-1 text-right text-[8px] text-slate-400">
                      11.42
                    </div>
                  </div>

                  <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-none bg-[#005c4b] p-2.5 text-slate-100 shadow">
                    {item.pesanKlien}
                    <div className="mt-1 text-right text-[8px] text-emerald-200/70">
                      11.45 ✓✓
                    </div>
                  </div>
                </div>

                <div className="z-10 flex items-center gap-2 bg-[#0b141a] px-2.5 py-2">
                  <div className="flex flex-1 items-center justify-between rounded-full bg-[#1f2c34] px-3 py-1.5 text-[10px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <i className="fa-brands fa-instagram text-xs"></i>
                      <span>@varawebs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="fa-solid fa-paperclip"></i>
                      <i className="fa-solid fa-camera"></i>
                    </div>
                  </div>
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00a884] text-[10px] text-white">
                    <i className="fa-solid fa-paper-plane"></i>
                  </div>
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
        aria-label="Testimoni Selanjutnya"
        className="absolute right-[-20px] sm:right-[-10px] top-[260px] sm:top-[280px] -translate-y-1/2 z-[60] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xl transition-transform hover:scale-110 hover:bg-slate-50 active:scale-95"
      >
        <i className="fa-solid fa-chevron-right text-xs"></i>
      </button>

      {/* Pagination Dots */}
      <div className="mt-4 flex items-center justify-center gap-2 relative z-50">
        {CHAT_SCREENSHOTS.map((_, index) => (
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