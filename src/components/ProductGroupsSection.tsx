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
      className="bg-gradient-to-b from-[#FAF8EF] to-[#F4F1E3] py-14 sm:py-18 border-b border-[#E5E0CC]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#E6EED7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#173D27]">
              Sebze & Meyve Kataloğu
            </span>
            <h2
              id="urun-gruplarimiz-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#173D27] sm:text-3xl lg:text-4xl"
            >
              Ürün Gruplarımız
            </h2>
            <p className="mt-1.5 text-sm text-[#4A5D50] sm:text-base">
              Sebze ve meyve gruplarında toptan tedarik çözümleri.
            </p>
          </div>
          <Link
            href="/urunler"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#173D27]/25 bg-white px-5 py-2.5 text-sm font-bold text-[#173D27] hover:border-[#173D27] hover:bg-[#173D27] hover:text-white transition-colors"
          >
            <span>Tüm Ürünleri Gör</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop: 4 Photo Cards | Mobile: Horizontal Photo List Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {featured.map((product) => (
            <div
              key={product.id}
              className="group flex flex-row sm:flex-col overflow-hidden rounded-3xl border border-[#DFD9C3] bg-white hover:border-[#83A82E] transition-colors"
            >
              {/* Photo */}
              <Link
                href={`/urunler/${product.slug}`}
                className="relative h-28 w-36 shrink-0 sm:h-52 sm:w-full overflow-hidden bg-[#173D27]/10"
              >
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#173D27]/55 to-transparent"
                />
                <span className="hidden sm:inline-block absolute left-3 top-3 rounded-full bg-[#FAF8EF]/95 px-2.5 py-0.5 text-[11px] font-extrabold text-[#173D27]">
                  {product.categoryLabel}
                </span>
                {product.isConceptImage && (
                  <span className="absolute right-2 bottom-2 sm:right-3 sm:bottom-2.5 rounded bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/95">
                    Konsept görsel
                  </span>
                )}
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold text-[#83A82E] sm:hidden">
                      {product.categoryLabel}
                    </p>
                    <h3 className="text-base font-extrabold text-[#173D27] sm:text-xl">
                      <Link
                        href={`/urunler/${product.slug}`}
                        className="hover:text-[#83A82E] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-1 hidden text-xs leading-relaxed text-[#4A5D50] sm:block">
                      {product.shortDescription}
                    </p>
                  </div>
                  <Link
                    href={`/urunler/${product.slug}`}
                    aria-label={`${product.name} detaylarını incele`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2EFE2] text-[#173D27] group-hover:bg-[#D4E83F] transition-colors"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#F0ECE0] pt-3">
                  <Link
                    href={`/urunler/${product.slug}`}
                    className="text-xs font-bold text-[#4A5D50] hover:text-[#173D27] transition-colors"
                  >
                    Detayları Gör
                  </Link>
                  <Link
                    href={`/?urun=${product.slug}#toptan-teklif`}
                    className="rounded-full bg-[#EAF2DA] px-3 py-1 text-[11px] font-extrabold text-[#173D27] hover:bg-[#D4E83F] transition-colors"
                  >
                    Teklifte Seç
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-[#4A5D50]">
          Not: Ürün grupları örnek başlangıç kataloğudur; yayın öncesi işletme tarafından doğrulanır.
        </p>
      </div>
    </section>
  );
}
