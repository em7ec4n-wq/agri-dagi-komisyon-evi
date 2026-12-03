"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, User } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

export function Footer() {
  const { data } = useSiteData();
  const { company } = data;

  return (
    <footer className="bg-[#173D27] text-white">
      {/* Main Compact Bar matching reference layout */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="inline-flex items-center shrink-0">
            <img
              src="/images/logo-light.png"
              alt={`${company.name} Logo`}
              width={200}
              height={66}
              className="h-11 w-auto object-contain"
            />
          </Link>

          <div className="flex flex-col gap-3 text-sm text-[#E7EFE9] sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 shrink-0 text-[#D4E83F]" aria-hidden="true" />
              <span className="font-medium">{company.owner}</span>
            </div>
            <a
              href={company.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#D4E83F] transition-colors"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#D4E83F]" aria-hidden="true" />
              <span>{company.address}</span>
            </a>
            <a
              href={company.phoneHref}
              className="flex items-center gap-2 font-semibold text-white hover:text-[#D4E83F] transition-colors"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#D4E83F]" aria-hidden="true" />
              <span>{company.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Navigation & Legal Row */}
        <div className="mt-7 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-[#C7D6CB] sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Alt menü" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/" className="hover:text-white transition-colors">
              Ana Sayfa
            </Link>
            <Link href="/urunler" className="hover:text-white transition-colors">
              Ürünler
            </Link>
            <Link href="/urunler/sebzeler" className="hover:text-white transition-colors">
              Sebzeler
            </Link>
            <Link href="/urunler/meyveler" className="hover:text-white transition-colors">
              Meyveler
            </Link>
            <Link href="/tedarik" className="hover:text-white transition-colors">
              Tedarik
            </Link>
            <Link href="/hakkimizda" className="hover:text-white transition-colors">
              Hakkımızda
            </Link>
            <Link href="/iletisim" className="hover:text-white transition-colors">
              İletişim
            </Link>
            <Link href="/yasal-bilgilendirme" className="hover:text-white transition-colors">
              Yasal Bilgilendirme
            </Link>
            <Link href="/yonetim" className="hover:text-white transition-colors">
              Yönetim Paneli
            </Link>
          </nav>

          <div className="flex flex-col gap-1 sm:items-end">
            <p>© {new Date().getFullYear()} {company.name}. Tüm hakları saklıdır.</p>
            <p className="text-[#A8BEAF]">Tasarım ve geliştirme: İlay Ajans</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
