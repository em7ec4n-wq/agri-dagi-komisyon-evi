"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

export function FarmToMarketSection() {
  const { data } = useSiteData();

  return (
    <section
      aria-labelledby="uretimden-pazara-heading"
      className="relative w-full overflow-hidden bg-[#0F2B1B]"
    >
      {/* Background Agricultural Field Image */}
      <img
        src="/images/uretim-tedarik.webp"
        alt="Adana tarım arazisi ve hasat süreci (Konsept görsel)"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Rich Deep-Green Multi-Stop Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#0C2416]/90 via-[#173D27]/82 to-[#0E2B1B]/95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D4E83F] backdrop-blur-xs">
              <span>{data.company.slogan}</span>
            </span>
            <h2
              id="uretimden-pazara-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px]"
            >
              Üretimden pazara.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E4EFE7] sm:text-lg">
              Üreticiden temin ettiğimiz taze ürünleri, Adana Yüreğir Sebze Hali üzerinden toptan
              olarak sizlerle buluşturuyoruz.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start lg:self-end rounded-full border border-white/15 bg-[#0F2B1B]/70 px-4 py-2 text-xs font-semibold text-[#EAF4DC] backdrop-blur-sm">
            <MapPin className="h-4 w-4 text-[#D4E83F]" aria-hidden="true" />
            <span>{data.company.address}</span>
          </div>
        </div>

        {/* 3-Stage Process */}
        <div className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {data.supplySteps.map((step, index) => (
            <div
              key={step.number}
              className="relative flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-b from-white/12 to-white/5 p-6 backdrop-blur-sm"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4E83F] to-[#BBD427] text-sm font-extrabold text-[#173D27]">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#DCE8DF]">
                    {step.description}
                  </p>
                </div>
              </div>

              {index < data.supplySteps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute -right-5 top-1/2 h-px w-4 bg-[#D4E83F]/60"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-9 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#C7D6CB]">
            Nakliye ve teslimat kapsamı sipariş öncesinde firma tarafından doğrulanır.
          </p>
          <Link
            href="/tedarik"
            className="inline-flex items-center gap-2 rounded-full bg-[#D4E83F] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#173D27] hover:bg-[#C6DC2D] transition-colors self-start sm:self-auto"
          >
            <span>Tedarik Sürecini İncele</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <span className="absolute right-3 bottom-3 z-10 rounded bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white/90">
        Konsept görsel
      </span>
    </section>
  );
}
