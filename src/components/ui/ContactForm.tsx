"use client";

import { useState, FormEvent } from "react";
import SectionBadge from "@/components/ui/SectionBadge";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Company profile perusahaan");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Halo Varawebs,\nSaya ingin konsultasi pembuatan website.\n\n*Nama:* ${name}\n*No. WA:* ${phone}\n*Kebutuhan:* ${service}\n\nTerima kasih!`
    );
    window.open(`https://wa.me/6285735828392?text=${message}`, "_blank");
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-xl border border-slate-100">
      <SectionBadge className="mb-2">KONSULTASI GRATIS</SectionBadge>
      <h3 className="text-2xl font-bold text-slate-900 mb-2">Isi data singkat</h3>
      <p className="text-slate-600 text-xs sm:text-sm mb-6">
        Langsung lanjut chat WhatsApp dengan tim kami, dibalas orang, bukan bot.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nama</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Anda atau Brand"
            className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">No. WhatsApp</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="08xxxxxxxxxx"
            className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Kebutuhan website untuk
          </label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-500 outline-none"
          >
            <option value="Company profile perusahaan">Company profile perusahaan</option>
            <option value="Toko online / katalog produk">Toko online / katalog produk</option>
            <option value="Landing page untuk iklan">Landing page untuk iklan</option>
            <option value="Sistem booking / reservasi">Sistem booking / reservasi</option>
            <option value="Aplikasi / kebutuhan custom">Aplikasi / kebutuhan custom</option>
            <option value="Belum tahu — mau konsultasi dulu">Belum tahu — mau konsultasi dulu</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition"
        >
          Chat WhatsApp Sekarang →
        </button>
      </form>
    </div>
  );
}