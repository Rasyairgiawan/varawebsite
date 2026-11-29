import type { Metadata } from "next";
import { Outfit } from "next/font/google";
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
  icons: {
    icon: "/logo-blue.jpeg",
    apple: "/logo-blue.jpeg",
  },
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