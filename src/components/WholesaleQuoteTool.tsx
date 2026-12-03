"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Leaf, Plus, Trash2, AlertCircle } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { buildWhatsAppQuoteUrl } from "@/data/site-data";

interface QuoteLineItem {
  id: string;
  productSlug: string;
  productName: string;
  quantity: number;
  unit: "kg" | "kasa";
}

function QuoteToolInner() {
  const { data } = useSiteData();
  const searchParams = useSearchParams();

  const publishedProducts = data.products.filter((p) => p.status === "published");
  const availableProducts =
    publishedProducts.length > 0 ? publishedProducts : data.products;

  const [selectedSlug, setSelectedSlug] = useState<string>(
    availableProducts[0]?.slug || "salatalik"
  );
  const [quantityInput, setQuantityInput] = useState<string>("100");
  const [unit, setUnit] = useState<"kg" | "kasa">("kg");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const [items, setItems] = useState<QuoteLineItem[]>([
    {
      id: "initial-salatalik",
      productSlug: "salatalik",
      productName: "Salatalık",
      quantity: 100,
      unit: "kg",
    },
  ]);

  // Auto-select product when navigated from a product detail page (?urun=slug)
  useEffect(() => {
    const urunParam = searchParams.get("urun");
    if (!urunParam) return;
    const match = availableProducts.find((p) => p.slug === urunParam);
    if (match) {
      setSelectedSlug(match.slug);
      setUnit(match.defaultUnit);
      setItems((prev) => {
        const exists = prev.some((i) => i.productSlug === match.slug);
        if (exists) return prev;
        return [
          {
            id: `preselect-${match.slug}`,
            productSlug: match.slug,
            productName: match.name,
            quantity: 100,
            unit: match.defaultUnit,
          },
          ...prev.filter((i) => i.id !== "initial-salatalik"),
        ];
      });
    }
  }, [searchParams, availableProducts]);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const parsedQty = Number(quantityInput.replace(",", "."));
    if (!Number.isFinite(parsedQty) || parsedQty <= 0) {
      setErrorMsg("Lütfen sıfırdan büyük geçerli bir miktar girin.");
      return;
    }

    const product = availableProducts.find((p) => p.slug === selectedSlug);
    if (!product) {
      setErrorMsg("Lütfen geçerli bir ürün seçin.");
      return;
    }

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productSlug === product.slug && item.unit === unit
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + parsedQty,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: `${product.slug}-${unit}-${Date.now()}`,
          productSlug: product.slug,
          productName: product.name,
          quantity: parsedQty,
          unit,
        },
      ];
    });
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const whatsappUrl =
    items.length > 0
      ? buildWhatsAppQuoteUrl(data.company.whatsappNumber, items)
      : "#";

  return (
    <section
      id="toptan-teklif"
      aria-labelledby="toptan-teklif-heading"
      className="scroll-mt-24 border-b border-[#E6E2D3] bg-[#FAF8EF] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Description Column */}
          <div className="lg:col-span-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EBF2DF] text-[#83A82E]">
                <Leaf className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="toptan-teklif-heading"
                  className="text-2xl font-extrabold tracking-tight text-[#173D27] sm:text-[28px]"
                >
                  Toptan Teklif Aracı
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A5D50] sm:text-[15px]">
                  İhtiyacınız olan ürünleri ve miktarları ekleyin, güncel toptan fiyat ve stok
                  bilgisini WhatsApp üzerinden hızlıca paylaşalım.
                </p>
              </div>
            </div>
          </div>

          {/* Right Selection & Summary Panel */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-5 rounded-2xl border border-[#E2DEC9] bg-[#F2EFE2] p-5 sm:p-6 md:grid-cols-12">
              {/* Product Selection Form */}
              <form
                onSubmit={handleAddProduct}
                className="flex flex-col justify-between gap-4 md:col-span-6"
                noValidate
              >
                <div className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="quote-product"
                      className="block text-sm font-bold text-[#173D27] mb-1.5"
                    >
                      Ürün
                    </label>
                    <select
                      id="quote-product"
                      value={selectedSlug}
                      onChange={(e) => {
                        setSelectedSlug(e.target.value);
                        setErrorMsg("");
                      }}
                      className="w-full rounded-xl border border-[#D4CEB8] bg-white px-3.5 py-2.5 text-sm font-medium text-[#173D27] focus:border-[#173D27] focus:outline-none focus:ring-2 focus:ring-[#173D27]/15"
                    >
                      {availableProducts.map((product) => (
                        <option key={product.id} value={product.slug}>
                          {product.name} ({product.categoryLabel})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-12 gap-2.5">
                    <div className="col-span-7">
                      <label
                        htmlFor="quote-quantity"
                        className="block text-sm font-bold text-[#173D27] mb-1.5"
                      >
                        Miktar
                      </label>
                      <input
                        id="quote-quantity"
                        type="number"
                        inputMode="decimal"
                        min="1"
                        step="any"
                        value={quantityInput}
                        onChange={(e) => {
                          setQuantityInput(e.target.value);
                          setErrorMsg("");
                        }}
                        placeholder="Örn: 100"
                        className="w-full rounded-xl border border-[#D4CEB8] bg-white px-3.5 py-2.5 text-sm font-medium text-[#173D27] focus:border-[#173D27] focus:outline-none focus:ring-2 focus:ring-[#173D27]/15"
                      />
                    </div>

                    <div className="col-span-5">
                      <label
                        htmlFor="quote-unit"
                        className="block text-sm font-bold text-[#173D27] mb-1.5"
                      >
                        Birim
                      </label>
                      <select
                        id="quote-unit"
                        value={unit}
                        onChange={(e) => setUnit(e.target.value as "kg" | "kasa")}
                        className="w-full rounded-xl border border-[#D4CEB8] bg-white px-3 py-2.5 text-sm font-medium text-[#173D27] focus:border-[#173D27] focus:outline-none focus:ring-2 focus:ring-[#173D27]/15"
                      >
                        <option value="kg">Kilogram (kg)</option>
                        <option value="kasa">Kasa</option>
                      </select>
                    </div>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="flex items-center gap-1.5 text-xs font-semibold text-red-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#173D27] bg-white px-4 py-2.5 text-sm font-bold text-[#173D27] hover:bg-[#173D27] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173D27] transition-colors cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Listeye Ekle</span>
                </button>
              </form>

              {/* Result / Summary Panel */}
              <div className="flex flex-col justify-between rounded-xl border border-[#DCE3CA] bg-[#EAF0DE] p-4 sm:p-5 md:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-[#173D27]">
                      Teklif Özeti
                    </h3>
                    <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-[#173D27]">
                      {items.length} kalem
                    </span>
                  </div>

                  {items.length === 0 ? (
                    <p className="mt-3 text-sm text-[#4A5D50]">
                      Teklif listeniz boş. Sol taraftan ürün ve miktar ekleyerek WhatsApp talebi
                      oluşturabilirsiniz.
                    </p>
                  ) : (
                    <ul className="mt-3 space-y-2 max-h-40 overflow-y-auto pr-1">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between rounded-lg bg-white/85 px-3 py-2 text-sm text-[#173D27]"
                        >
                          <span className="font-semibold">
                            • {item.productName}{" "}
                            <span className="font-normal text-[#4A5D50]">
                              — {item.quantity} {item.unit}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            aria-label={`${item.productName} ürününü listeden çıkar`}
                            className="ml-2 rounded p-1 text-[#4A5D50] hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-3 text-[11px] leading-snug text-[#4A5D50]">
                    Fiyatlar günlük hal koşullarına göre değiştiğinden güncel teklif WhatsApp
                    üzerinden paylaşılır.
                  </p>
                </div>

                <div className="mt-4">
                  {items.length > 0 ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173D27] px-4 py-3 text-sm font-bold text-white hover:bg-[#0F2B1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173D27] focus-visible:ring-offset-2 transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 shrink-0 fill-current text-[#D4E83F]"
                        aria-hidden="true"
                      >
                        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.84 11.84 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.89-9.89 9.89Z" />
                      </svg>
                      <span>WhatsApp ile Teklif Al</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173D27]/40 px-4 py-3 text-sm font-bold text-white cursor-not-allowed"
                    >
                      <span>WhatsApp ile Teklif Al</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WholesaleQuoteTool() {
  return (
    <Suspense
      fallback={
        <section id="toptan-teklif" className="border-b border-[#E6E2D3] bg-[#FAF8EF] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="h-44 rounded-2xl bg-[#F2EFE2]" />
          </div>
        </section>
      }
    >
      <QuoteToolInner />
    </Suspense>
  );
}
