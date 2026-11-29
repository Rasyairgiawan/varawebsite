import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWA from "@/components/layout/FloatingWA";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Varawebs - Jasa Pembuatan Website Custom Malang untuk Bisnis & UMKM",
  description: "Jasa pembuatan website, landing page, dan aplikasi custom full coding di Malang untuk bisnis & UMKM.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        {/* Font Awesome Icons Persis code.html */}
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          rel="stylesheet"
        />
        {/* Tailwind CDN & Custom Config Persis HTML Asli agar 100% Kelas Berjalan Tanpa Error Build */}
        <Script
          src="https://cdn.tailwindcss.com?plugins=forms,container-queries"
          strategy="beforeInteractive"
        />
        <Script id="tailwind-config" strategy="beforeInteractive">
          {`
            tailwind.config = {
              theme: {
                extend: {
                  fontFamily: {
                    sans: ['var(--font-outfit)', 'sans-serif'],
                  },
                  colors: {
                    brand: {
                      50: '#eff6ff',
                      100: '#dbeafe',
                      500: '#3b82f6',
                      600: '#2563eb',
                      700: '#1d4ed8',
                      800: '#1e40af',
                      900: '#1e3a8a',
                      blue: '#2563eb',
                      blueHover: '#1d4ed8',
                      lightBlue: '#3b82f6',
                      cyan: '#06b6d4',
                      teal: '#14B8A6',
                      dark: '#080d1a',
                      navy: '#0b132b',
                      navyLight: '#111d35',
                      navyCard: '#111c38',
                      card: '#111c38',
                      cardDark: '#0e182e',
                      surface: '#0B1120',
                      muted: '#64748b',
                      border: '#e2e8f0',
                    }
                  }
                }
              }
            }
          `}
        </Script>
      </head>
      <body className={`${outfit.variable} ${outfit.className} font-sans text-slate-900 bg-white antialiased selection:bg-blue-600 selection:text-white relative min-h-screen flex flex-col`}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <FloatingWA />
      </body>
    </html>
  );
}