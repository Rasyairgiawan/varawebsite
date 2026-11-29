"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/tentang-kami/" },
  { label: "Portofolio", href: "/portofolio/" },
  { label: "Harga", href: "/harga/" },
  { label: "Artikel", href: "/artikel/" },
  { label: "Kontak", href: "/kontak/" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full pt-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <nav className="bg-white/95 backdrop-blur-md rounded-full border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-5 sm:px-7 py-3 flex items-center justify-between">
        {/* Logo VARA dari public/logo-text-bg.png */}
        {/* Logo VARA diperbesar */}
        <Link href="/" className="flex items-center focus:outline-none">
          <img
            src="/logo-text-bg.png"
            alt="VARA Logo"
            className="h-11 sm:h-14 w-auto object-contain -my-2"
          />
        </Link>

        {/* Menu Navigasi Tengah (Pill-shape pada menu aktif) */}
        <ul className="hidden md:flex items-center space-x-1 lg:space-x-2 text-sm font-medium text-slate-600">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                    active
                      ? "bg-blue-50 text-blue-600 font-semibold"
                      : "hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Tombol Kanan: Hubungi Kami */}
        <div className="hidden sm:flex items-center">
          <a
            href="https://wa.me/6285735828392?text=Halo%20Varawebs%2C%20saya%20ingin%20konsultasi%20gratis"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-200 shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/30"
          >
            Hubungi Kami
          </a>
        </div>

        {/* Tombol Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-blue-600 focus:outline-none"
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </nav>

      {/* Menu Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mt-2 bg-white rounded-3xl border border-slate-200 shadow-xl p-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-full text-sm font-medium ${
                isActive(item.href)
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <a
              href="https://wa.me/6285735828392?text=Halo%20Varawebs%2C%20saya%20ingin%20konsultasi%20gratis"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-blue-600 text-white text-sm font-semibold py-2.5 rounded-full shadow-md"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      )}
    </header>
  );
}