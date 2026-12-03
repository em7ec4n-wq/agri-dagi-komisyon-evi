"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { ProductCategorySlug } from "@/data/site-data";

interface ProductCatalogViewProps {
  initialCategory?: "all" | ProductCategorySlug;
  heading: string;
  subtitle: string;
}

export function ProductCatalogView({
  initialCategory = "all",
  heading,
  subtitle,
}: ProductCatalogViewProps) {
  const { data } = useSiteData();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategorySlug>(
    initialCategory
  );

  const publishedProducts = useMemo(
    () => data.products.filter((p) => p.status === "published"),
    [data.products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    return publishedProducts.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      const matchesQuery =
        !q ||
        product.name.toLocaleLowerCase("tr-TR").includes(q) ||
        product.shortDescription.toLocaleLowerCase("tr-TR").includes(q) ||
        product.categoryLabel.toLocaleLowerCase("tr-TR").includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [publishedProducts, activeCategory, searchQuery]);

  return (
    <div className="bg-[#FAF8EF]">
      {/* Page Header */}
      <section className="bg-[#173D27] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D4E83F]">
            Ağrı Dağı Komisyon Evi
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {heading}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#DCE8DF] sm:text-lg">
            {subtitle}
          </p>
        </div>
      </section>

      {/* Search & Category Filter Bar */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-[#E2DEC9] bg-[#F2EFE2] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          {/* Category Links / Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Kategori filtresi">
            <SlidersHorizontal className="mr-1 h-4 w-4 text-[#4A5D50]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                activeCategory === "all"
                  ? "bg-[#173D27] text-white"
                  : "bg-white text-[#173D27] hover:bg-[#E7E3D1]"
              }`}
            >
              Tümü ({publishedProducts.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("sebzeler")}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                activeCategory === "sebzeler"
                  ? "bg-[#173D27] text-white"
                  : "bg-white text-[#173D27] hover:bg-[#E7E3D1]"
              }`}
            >
              Sebzeler (
              {publishedProducts.filter((p) => p.category === "sebzeler").length})
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("meyveler")}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                activeCategory === "meyveler"
                  ? "bg-[#173D27] text-white"
                  : "bg-white text-[#173D27] hover:bg-[#E7E3D1]"
              }`}
            >
              Meyveler (
              {publishedProducts.filter((p) => p.category === "meyveler").length})
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              Ürün adına göre ara
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A5D50]"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ürün adına göre ara..."
              className="w-full rounded-xl border border-[#D4CEB8] bg-white py-2.5 pr-9 pl-10 text-sm font-medium text-[#173D27] placeholder:text-[#6C7E71] focus:border-[#173D27] focus:outline-none focus:ring-2 focus:ring-[#173D27]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Aramayı temizle"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#4A5D50] hover:text-[#173D27]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Dedicated Category URLs Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#4A5D50]">
          <span>Doğrudan kategori sayfaları:</span>
          <Link href="/urunler" className="font-semibold text-[#173D27] underline">
            Tüm Ürünler
          </Link>
          <span>•</span>
          <Link href="/urunler/sebzeler" className="font-semibold text-[#173D27] underline">
            Sebzeler
          </Link>
          <span>•</span>
          <Link href="/urunler/meyveler" className="font-semibold text-[#173D27] underline">
            Meyveler
          </Link>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E2DEC9] bg-white p-10 text-center">
            <p className="text-lg font-extrabold text-[#173D27]">
              Aradığınız kriterlere uygun ürün bulunamadı.
            </p>
            <p className="mt-2 text-sm text-[#4A5D50]">
              Farklı bir ürün adı deneyebilir, filtreyi temizleyebilir veya aradığınız mevsimlik
              ürün için WhatsApp üzerinden doğrudan bilgi alabilirsiniz.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="rounded-full border border-[#173D27] px-5 py-2.5 text-sm font-bold text-[#173D27] hover:bg-[#173D27] hover:text-white transition-colors cursor-pointer"
              >
                Filtreleri Temizle
              </button>
              <a
                href={data.company.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#173D27] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0F2B1B] transition-colors"
              >
                WhatsApp ile Ürün Sor
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2DEC9] bg-white transition-colors hover:border-[#83A82E]"
              >
                <Link
                  href={`/urunler/${product.slug}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#173D27]/10"
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {product.isConceptImage && (
                    <span className="absolute right-2.5 top-2.5 rounded bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white">
                      Konsept görsel
                    </span>
                  )}
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="inline-block rounded-full bg-[#EBF2DF] px-2.5 py-0.5 text-xs font-bold text-[#173D27]">
                      {product.categoryLabel}
                    </span>
                    <h2 className="mt-2.5 text-xl font-extrabold text-[#173D27]">
                      <Link
                        href={`/urunler/${product.slug}`}
                        className="hover:text-[#83A82E] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5D50]">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#EFECE0] pt-4">
                    <Link
                      href={`/urunler/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#173D27] hover:text-[#83A82E] transition-colors"
                    >
                      <span>İncele</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/?urun=${product.slug}#toptan-teklif`}
                      className="rounded-full bg-[#D4E83F] px-3.5 py-1.5 text-xs font-bold text-[#173D27] hover:bg-[#C6DC2D] transition-colors"
                    >
                      Teklif Al
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Verification Notice */}
        <div className="mt-10 rounded-2xl border border-[#DCE3CA] bg-[#EAF0DE] p-5 text-sm text-[#173D27]">
          <p className="font-bold">Fiyat, Stok ve Minimum Sipariş Bilgilendirmesi</p>
          <p className="mt-1 text-[#354E3E]">
            Toptan sebze ve meyve fiyatları, günlük stok durumu ve minimum sipariş miktarları
            hal koşullarına göre değişkenlik göstermektedir. Doğrulanmamış fiyat veya stok bilgisi
            yayınlanmamaktadır; güncel bilgi için teklif aracını kullanabilir veya{" "}
            <a href={data.company.phoneHref} className="font-bold underline">
              {data.company.phoneDisplay}
            </a>{" "}
            numaralı hattımızdan ulaşabilirsiniz.
          </p>
        </div>
      </section>
    </div>
  );
}
