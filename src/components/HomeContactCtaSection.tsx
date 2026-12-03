"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Navigation, Phone, User } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

export function HomeContactCtaSection() {
  const { data } = useSiteData();
  const { company } = data;

  return (
    <section
      aria-labelledby="hizli-iletisim-heading"
      className="bg-[#F3F0E1] pb-16 pt-4 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#173D27] via-[#133421] to-[#0B2014] p-7 sm:p-10 lg:p-12 text-white">
          {/* Subtle decorative radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#D4E83F]/15 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D4E83F]">
                Adana Yüreğir Sebze Hali
              </span>
              <h2
                id="hizli-iletisim-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                Toptan Alım İçin Doğrudan Görüşün
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#DCE8DF] sm:text-base">
                Güncel hal fiyatları, günlük ürün çeşitleri ve teslimat koşulları hakkında hızlı
                bilgi almak için bizi arayabilir, WhatsApp&apos;tan yazabilir veya yerimizi ziyaret
                edebilirsiniz.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#EAF4DC]">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <User className="h-4 w-4 text-[#D4E83F]" aria-hidden="true" />
                  {company.owner}
                </span>
                <span className="inline-flex items-center gap-2 font-semibold">
                  <MapPin className="h-4 w-4 text-[#D4E83F]" aria-hidden="true" />
                  {company.address}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={company.phoneHref}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#D4E83F] to-[#C2DB2A] px-6 py-4 text-sm font-extrabold text-[#173D27] hover:from-[#C6DC2D] hover:to-[#B5CE22] transition-all"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Tek Tıkla Ara: {company.phoneDisplay}</span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={company.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <span>WhatsApp ile Yaz</span>
                  <ArrowRight className="h-4 w-4 text-[#D4E83F]" />
                </a>
                <a
                  href={company.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <Navigation className="h-4 w-4 text-[#D4E83F]" />
                  <span>Yol Tarifi Al</span>
                </a>
              </div>

              <Link
                href="/iletisim"
                className="text-center text-xs font-semibold text-[#C2D6C8] hover:text-[#D4E83F] transition-colors mt-1"
              >
                Harita ve tüm iletişim bilgileri için İletişim sayfasına git →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
