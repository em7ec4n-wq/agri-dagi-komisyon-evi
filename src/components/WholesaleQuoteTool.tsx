"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  Leaf,
  MessageSquareText,
  Minus,
  Package,
  Plus,
  Scale,
  Trash2,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { buildWhatsAppQuoteUrl } from "@/data/site-data";

interface QuoteLineItem {
  id: string;
  productSlug: string;
  productName: string;
  quantity: number;
  unit: "kg" | "kasa";
}

const QUICK_QUANTITIES = [50, 100, 250, 500];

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

  const stepQuantity = (delta: number) => {
    const current = Number(quantityInput.replace(",", ".")) || 0;
    const next = Math.max(10, current + delta);
    setQuantityInput(String(next));
    setErrorMsg("");
  };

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

  const previewLines = items.map(
    (item) => `• ${item.productName}: ${item.quantity} ${item.unit}`
  );

  return (
    <section
      id="toptan-teklif"
      aria-labelledby="toptan-teklif-heading"
      className="scroll-mt-24 border-b border-[#E4DFCC] bg-gradient-to-b from-[#FAF8EF] via-[#F7F4E6] to-[#FAF8EF] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#83A82E] to-[#173D27] text-white">
              <Leaf className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#83A82E]">
                Hızlı Toptan Talep Oluşturucu
              </span>
              <h2
                id="toptan-teklif-heading"
                className="text-2xl font-extrabold tracking-tight text-[#173D27] sm:text-3xl"
              >
                Toptan Teklif Aracı
              </h2>
            </div>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A5D50]">
            Ürünleri seçin, miktar ve birimi belirleyip listenize ekleyin. Hazırladığınız listeyi
            tek tıkla Kemal Şarakman&apos;a WhatsApp üzerinden iletin.
          </p>
        </div>

        {/* Interactive Two-Panel Card */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Modern Visual Selector Form */}
          <form
            onSubmit={handleAddProduct}
            noValidate
            className="flex flex-col justify-between gap-6 rounded-3xl border border-[#DFD9C3] bg-white p-5 sm:p-7 lg:col-span-7"
          >
            <div className="space-y-6">
              {/* Visual Product Selector Cards */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label
                    htmlFor="quote-product"
                    className="text-sm font-extrabold text-[#173D27]"
                  >
                    1. Ürün Seçimi
                  </label>
                  <span className="text-xs font-medium text-[#5A6E60]">
                    Kartlara dokunarak hızlı seçin
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {availableProducts.slice(0, 4).map((product) => {
                    const selected = selectedSlug === product.slug;
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          setSelectedSlug(product.slug);
                          setUnit(product.defaultUnit);
                          setErrorMsg("");
                        }}
                        aria-pressed={selected}
                        className={`group relative flex flex-col overflow-hidden rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          selected
                            ? "border-[#173D27] bg-[#F2F7E8]"
                            : "border-[#E6E1CF] bg-[#FAF8EF] hover:border-[#83A82E]"
                        }`}
                      >
                        <div className="relative h-16 w-full overflow-hidden bg-[#173D27]/10">
                          <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          {selected && (
                            <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#D4E83F] text-[#173D27]">
                              <Check className="h-3.5 w-3.5 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <div className="px-3 py-2">
                          <p className="text-xs font-extrabold text-[#173D27] truncate">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-[#5A6E60]">{product.categoryLabel}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Accessible select fallback / extra products */}
                {availableProducts.length > 4 && (
                  <select
                    id="quote-product"
                    value={selectedSlug}
                    onChange={(e) => {
                      setSelectedSlug(e.target.value);
                      setErrorMsg("");
                    }}
                    className="mt-3 w-full rounded-xl border border-[#D4CEB8] bg-[#FAF8EF] px-3.5 py-2.5 text-sm font-semibold text-[#173D27] focus:border-[#173D27] focus:outline-none"
                  >
                    {availableProducts.map((product) => (
                      <option key={product.id} value={product.slug}>
                        {product.name} ({product.categoryLabel})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Unit Segmented Control & Quantity Stepper */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                {/* Unit Segmented Control */}
                <div className="sm:col-span-5">
                  <span className="block text-sm font-extrabold text-[#173D27] mb-2.5">
                    2. Birim Seçimi
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Birim seçimi"
                    className="grid grid-cols-2 gap-2 rounded-2xl bg-[#F2EFE2] p-1.5 border border-[#E2DEC9]"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={unit === "kg"}
                      onClick={() => setUnit("kg")}
                      className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        unit === "kg"
                          ? "bg-[#173D27] text-white"
                          : "text-[#354E3E] hover:bg-white/70"
                      }`}
                    >
                      <Scale className="h-4 w-4" aria-hidden="true" />
                      <span>Kilogram</span>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={unit === "kasa"}
                      onClick={() => setUnit("kasa")}
                      className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        unit === "kasa"
                          ? "bg-[#173D27] text-white"
                          : "text-[#354E3E] hover:bg-white/70"
                      }`}
                    >
                      <Package className="h-4 w-4" aria-hidden="true" />
                      <span>Kasa</span>
                    </button>
                  </div>
                </div>

                {/* Quantity Stepper + Quick Chips */}
                <div className="sm:col-span-7">
                  <label
                    htmlFor="quote-quantity"
                    className="block text-sm font-extrabold text-[#173D27] mb-2.5"
                  >
                    3. Miktar ({unit === "kg" ? "kg" : "kasa"})
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepQuantity(-10)}
                      aria-label="Miktarı azalt"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4CEB8] bg-[#FAF8EF] text-[#173D27] hover:bg-[#EFECE0] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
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
                      className="h-11 w-full rounded-xl border border-[#D4CEB8] bg-[#FAF8EF] px-4 text-center text-base font-extrabold text-[#173D27] focus:border-[#173D27] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D27]/15"
                    />
                    <button
                      type="button"
                      onClick={() => stepQuantity(10)}
                      aria-label="Miktarı artır"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4CEB8] bg-[#FAF8EF] text-[#173D27] hover:bg-[#EFECE0] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Quick Quantity Chips */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {QUICK_QUANTITIES.map((qty) => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => {
                          setQuantityInput(String(qty));
                          setErrorMsg("");
                        }}
                        className={`rounded-full px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                          quantityInput === String(qty)
                            ? "bg-[#D4E83F] text-[#173D27]"
                            : "bg-[#F2EFE2] text-[#354E3E] hover:bg-[#E5E0CC]"
                        }`}
                      >
                        {qty} {unit}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#173D27] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#0F2B1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173D27] focus-visible:ring-offset-2 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4 text-[#D4E83F]" aria-hidden="true" />
              <span>Seçili Ürünü Teklif Listesine Ekle</span>
            </button>
          </form>

          {/* RIGHT: Premium Dark-Green Gradient Summary & Live WhatsApp Preview */}
          <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#173D27] via-[#153924] to-[#0E2718] p-5 sm:p-7 text-white lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold text-white">Teklif Özeti</h3>
                  <p className="text-xs text-[#C2D6C8]">
                    Birden fazla ürün ekleyip tek mesajda gönderebilirsiniz.
                  </p>
                </div>
                <span className="rounded-full bg-[#D4E83F] px-3 py-1 text-xs font-extrabold text-[#173D27]">
                  {items.length} kalem
                </span>
              </div>

              {items.length === 0 ? (
                <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-5 text-center">
                  <p className="text-sm font-semibold text-[#E4EFE7]">
                    Teklif listeniz şu an boş.
                  </p>
                  <p className="mt-1 text-xs text-[#B6CABC]">
                    Sol taraftan ürün, birim ve miktar seçip &ldquo;Listeye Ekle&rdquo; butonuna
                    basın.
                  </p>
                </div>
              ) : (
                <ul className="mt-4 space-y-2 max-h-44 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between rounded-xl border border-white/12 bg-white/10 px-3.5 py-2.5 text-sm backdrop-blur-xs"
                    >
                      <span className="font-bold text-white">
                        {item.productName}{" "}
                        <span className="font-medium text-[#D4E83F]">
                          — {item.quantity} {item.unit}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        aria-label={`${item.productName} ürününü listeden çıkar`}
                        className="ml-2 rounded-lg p-1.5 text-white/70 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {/* Live WhatsApp Message Preview */}
              {items.length > 0 && (
                <div className="mt-4 rounded-2xl border border-white/10 bg-[#0B2014]/70 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#D4E83F]">
                    <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp Mesaj Önizlemesi</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#DCE8DF] whitespace-pre-line">
                    Merhaba Kemal Bey, aşağıdaki ürünler için toptan fiyat ve stok bilgisi almak
                    istiyorum:{"\n"}
                    {previewLines.join("\n")}
                  </p>
                </div>
              )}

              <p className="mt-3 text-[11px] leading-relaxed text-[#B6CABC]">
                Onaylı sabit fiyat listesi yerine günlük hal koşullarına göre güncel fiyat ve stok
                bilgisi doğrudan paylaşılır.
              </p>
            </div>

            <div className="mt-5">
              {items.length > 0 ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#D4E83F] to-[#C2DB2A] px-5 py-3.5 text-sm font-extrabold text-[#173D27] hover:from-[#C6DC2D] hover:to-[#B5CE22] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#173D27] transition-all"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 fill-current"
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
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white/15 px-5 py-3.5 text-sm font-bold text-white/60 cursor-not-allowed"
                >
                  <span>WhatsApp ile Teklif Al</span>
                </button>
              )}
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
            <div className="h-64 rounded-3xl bg-[#F2EFE2]" />
          </div>
        </section>
      }
    >
      <QuoteToolInner />
    </Suspense>
  );
}
