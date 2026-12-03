"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

export function ProductGroupsSection() {
  const { data } = useSiteData();
  const featured = data.products
    .filter((p) => p.status === "published" && p.featuredOnHome)
    .slice(0, 4);

  return (
    <section
      aria-labelledby="urun-gruplarimiz-heading"
      className="bg-[#FAF8EF] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="urun-gruplarimiz-heading"
              className="text-2xl font-extrabold tracking-tight text-[#173D27] sm:text-3xl"
            >
              Ürün Gruplarımız
            </h2>
            <p className="mt-1.5 text-sm text-[#4A5D50] sm:text-base">
              Sebze ve meyve gruplarında toptan tedarik çözümleri.
            </p>
          </div>
          <Link
            href="/urunler"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#173D27] hover:text-[#83A82E] transition-colors"
          >
            <span>Tüm Ürünleri Gör</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop: 4 Photo Cards | Mobile: Horizontal Photo List Cards */}
        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {featured.map((product) => (
            <Link
              key={product.id}
              href={`/urunler/${product.slug}`}
              className="group flex flex-row sm:flex-col overflow-hidden rounded-2xl border border-[#E4E0CE] bg-[#F2EFE2] hover:border-[#83A82E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173D27] transition-colors"
            >
              {/* Photo */}
              <div className="relative h-24 w-32 shrink-0 sm:h-48 sm:w-full overflow-hidden bg-[#173D27]/10">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {product.isConceptImage && (
                  <span className="absolute right-2 bottom-2 sm:top-2 sm:bottom-auto rounded bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/95">
                    Konsept görsel
                  </span>
                )}
              </div>

              {/* Card Label Bar */}
              <div className="flex flex-1 items-center justify-between px-4 py-3.5 sm:px-5 sm:py-4">
                <div>
                  <h3 className="text-base font-extrabold text-[#173D27] sm:text-lg">
                    {product.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4A5D50] sm:hidden">
                    {product.categoryLabel}
                  </p>
                </div>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-[#173D27] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-4 text-xs text-[#4A5D50]">
          Not: Ürün grupları örnek başlangıç kataloğudur; yayın öncesi işletme tarafından doğrulanır.
        </p>
      </div>
    </section>
  );
}
