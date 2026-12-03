"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { buildWhatsAppQuoteUrl } from "@/data/site-data";

export function ProductDetailClient({ slug }: { slug: string }) {
  const { data } = useSiteData();
  const product = data.products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-[#173D27]">Ürün bulunamadı</h1>
        <p className="mt-2 text-sm text-[#4A5D50]">
          Aradığınız ürün yayında olmayabilir veya kaldırılmış olabilir.
        </p>
        <Link
          href="/urunler"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#173D27] px-6 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Ürün Kataloğuna Dön</span>
        </Link>
      </div>
    );
  }

  const otherProducts = data.products.filter(
    (p) => p.status === "published" && p.slug !== product.slug
  );

  const directWhatsAppHref = buildWhatsAppQuoteUrl(data.company.whatsappNumber, [
    { productName: product.name, quantity: 100, unit: product.defaultUnit },
  ]);

  return (
    <div className="bg-[#FAF8EF] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Sayfa yolu" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#4A5D50]">
          <Link href="/" className="hover:text-[#173D27]">
            Ana Sayfa
          </Link>
          <span>/</span>
          <Link href="/urunler" className="hover:text-[#173D27]">
            Ürünler
          </Link>
          <span>/</span>
          <Link href={`/urunler/${product.category}`} className="hover:text-[#173D27]">
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#173D27]">{product.name}</span>
        </nav>

        {/* Product Main Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Image */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E2DEC9] bg-white lg:col-span-6">
            <div className="aspect-[4/3] w-full">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="h-full w-full object-cover object-center"
              />
            </div>
            {product.isConceptImage && (
              <span className="absolute right-3 bottom-3 rounded bg-black/60 px-3 py-1 text-xs font-medium text-white">
                Konsept görsel
              </span>
            )}
          </div>

          {/* Details */}
          <div className="rounded-2xl border border-[#E2DEC9] bg-white p-6 sm:p-8 lg:col-span-6">
            <span className="inline-block rounded-full bg-[#EBF2DF] px-3 py-1 text-xs font-bold text-[#173D27]">
              {product.categoryLabel}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#173D27] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#354E3E]">
              {product.description}
            </p>

            {/* Supply Notes */}
            <div className="mt-6 space-y-2.5 border-t border-[#EFECE0] pt-6">
              <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#173D27]">
                Tedarik Bilgileri
              </h2>
              <ul className="space-y-2">
                {product.supplyNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#354E3E]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#83A82E]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/?urun=${product.slug}#toptan-teklif`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D4E83F] px-6 py-3.5 text-sm font-bold text-[#173D27] hover:bg-[#C6DC2D] transition-colors"
              >
                <span>Toptan Teklif Aracında Seç</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#173D27] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0F2B1B] transition-colors"
              >
                <span>WhatsApp ile Bilgi Al</span>
              </a>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FAF8EF] px-4 py-3 text-xs text-[#4A5D50]">
              <span>Doğrudan telefonla görüşmek için:</span>
              <a
                href={data.company.phoneHref}
                className="inline-flex items-center gap-1.5 font-bold text-[#173D27] hover:text-[#83A82E]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{data.company.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {otherProducts.length > 0 && (
          <section className="mt-14 border-t border-[#E6E2D3] pt-10">
            <h2 className="text-2xl font-extrabold text-[#173D27]">Diğer Ürün Grupları</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {otherProducts.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  href={`/urunler/${item.slug}`}
                  className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-[#E2DEC9] bg-white p-3 hover:border-[#83A82E] transition-colors"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-20 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-semibold text-[#83A82E]">
                      {item.categoryLabel}
                    </span>
                    <h3 className="text-base font-extrabold text-[#173D27] group-hover:text-[#83A82E] transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#173D27]" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
