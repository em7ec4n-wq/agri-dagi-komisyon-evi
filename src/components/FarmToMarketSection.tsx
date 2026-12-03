"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

export function FarmToMarketSection() {
  const { data } = useSiteData();

  return (
    <section
      aria-labelledby="uretimden-pazara-heading"
      className="relative w-full overflow-hidden bg-[#173D27]"
    >
      {/* Background Agricultural Field Image */}
      <img
        src="/images/uretim-tedarik.webp"
        alt="Adana tarım arazisi ve hasat süreci (Konsept görsel)"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Green Overlay matching reference */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#173D27]/80 via-[#173D27]/78 to-[#173D27]/95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="uretimden-pazara-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]"
          >
            Üretimden pazara.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#E4EFE7] sm:text-lg">
            Üreticiden temin ettiğimiz taze ürünleri, Adana Yüreğir Sebze Hali üzerinden toptan
            olarak sizlerle buluşturuyoruz.
          </p>
        </div>

        {/* 3-Stage Process */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {data.supplySteps.map((step, index) => (
            <div
              key={step.number}
              className="relative flex items-start gap-4 rounded-2xl border border-white/15 bg-[#173D27]/55 p-5 backdrop-blur-xs"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4E83F] text-sm font-extrabold text-[#173D27]">
                {step.number}
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#DCE8DF]">
                  {step.description}
                </p>
              </div>
              {index < data.supplySteps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute -right-5 top-1/2 h-px w-4 bg-white/35"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#C7D6CB]">
            Nakliye ve teslimat kapsamı sipariş öncesinde firma tarafından doğrulanır.
          </p>
          <Link
            href="/tedarik"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#D4E83F] hover:text-white transition-colors"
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
