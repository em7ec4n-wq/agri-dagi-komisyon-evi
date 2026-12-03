"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, CloudSun, Leaf, Snowflake, Sun } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

type SeasonId = "ilkbahar" | "yaz" | "sonbahar" | "kis";

interface SeasonInfo {
  id: SeasonId;
  label: string;
  months: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  featuredGroups: { name: string; slug: string; note: string }[];
  advisory: string;
}

const SEASONS: SeasonInfo[] = [
  {
    id: "ilkbahar",
    label: "İlkbahar",
    months: "Mart – Mayıs",
    icon: Leaf,
    summary:
      "Çukurova ikliminin erken hasat avantajıyla taze sebze gruplarında canlı sezon başlangıcı.",
    featuredGroups: [
      { name: "Salatalık", slug: "salatalik", note: "Taze sera ve tarla geçiş dönemi" },
      { name: "Domates", slug: "domates", note: "Günlük hal akışı ve kasa hazırlığı" },
      { name: "Biber", slug: "biber", note: "Mevsimsel yeşil biber çeşitleri" },
      { name: "Mevsim Meyveleri", slug: "meyve", note: "Döneme göre taze meyve grupları" },
    ],
    advisory:
      "Hava koşullarına göre günlük ürün çeşitliliği değişebilir; kesin stok için WhatsApp üzerinden teyit alabilirsiniz.",
  },
  {
    id: "yaz",
    label: "Yaz",
    months: "Haziran – Ağustos",
    icon: Sun,
    summary:
      "Tarla ürünlerinin en yoğun dönemidir; sebze ve yaz meyvelerinde geniş toptan tedarik imkânı.",
    featuredGroups: [
      { name: "Domates", slug: "domates", note: "Yoğun tarla hasadı ve toplu tedarik" },
      { name: "Biber", slug: "biber", note: "Farklı biber gruplarında günlük temin" },
      { name: "Salatalık", slug: "salatalik", note: "Günlük taze kasa hazırlığı" },
      { name: "Yaz Meyveleri", slug: "meyve", note: "Mevsimine göre taze yaz meyveleri" },
    ],
    advisory:
      "Yaz döneminde sevkiyat saatleri ve paketleme detayları sipariş öncesinde görüşülerek planlanır.",
  },
  {
    id: "sonbahar",
    label: "Sonbahar",
    months: "Eylül – Kasım",
    icon: CloudSun,
    summary:
      "Güzlük sebze grupları ve dönem meyveleriyle Adana Sebze Hali'nde dengeli tedarik süreci.",
    featuredGroups: [
      { name: "Salatalık", slug: "salatalik", note: "Güzlük dönem taze tedarik" },
      { name: "Biber", slug: "biber", note: "Toptan kasa ve kg bazlı temin" },
      { name: "Domates", slug: "domates", note: "Mevsim geçişi günlük hal akışı" },
      { name: "Sonbahar Meyveleri", slug: "meyve", note: "Dönemsel taze meyve çeşitleri" },
    ],
    advisory:
      "Güncel çeşit listesi ve kasa seçenekleri için teklif aracından talep oluşturabilirsiniz.",
  },
  {
    id: "kis",
    label: "Kış",
    months: "Aralık – Şubat",
    icon: Snowflake,
    summary:
      "Akdeniz ve Çukurova üretim havzasından kış dönemine uygun taze sebze ve meyve tedariki.",
    featuredGroups: [
      { name: "Salatalık", slug: "salatalik", note: "Sera üretimi günlük tedarik" },
      { name: "Domates", slug: "domates", note: "Kış dönemi taze hal tedariki" },
      { name: "Biber", slug: "biber", note: "Sera biber gruplarında toptan satış" },
      { name: "Kış Meyveleri", slug: "meyve", note: "Mevsimsel kış meyveleri" },
    ],
    advisory:
      "Kış aylarında günlük hal fiyatları ve stok durumu için doğrudan iletişime geçmeniz önerilir.",
  },
];

export function SeasonalGuideSection() {
  const { data } = useSiteData();
  const [activeSeasonId, setActiveSeasonId] = useState<SeasonId>("ilkbahar");

  const activeSeason = SEASONS.find((s) => s.id === activeSeasonId) || SEASONS[0];

  return (
    <section
      aria-labelledby="mevsimsel-rehber-heading"
      className="bg-[#FAF8EF] py-14 sm:py-18 border-b border-[#E5E0CC]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#DFD9C3] bg-gradient-to-br from-[#F4F2E4] via-[#FAF8EF] to-[#EDF3E1] p-6 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#173D27] border border-[#DFD9C3]">
                <Calendar className="h-3.5 w-3.5 text-[#83A82E]" aria-hidden="true" />
                <span>Mevsimsel Tedarik Rehberi</span>
              </div>
              <h2
                id="mevsimsel-rehber-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-[#173D27] sm:text-3xl"
              >
                Dört Mevsim Planlı Tedarik
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5D50]">
                Mevsim seçerek dönem boyunca öne çıkan ana ürün gruplarımızı inceleyebilir, güncel
                hal durumunu WhatsApp üzerinden anında teyit edebilirsiniz.
              </p>
            </div>

            {/* Modern Season Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Mevsim seçimi"
              className="grid grid-cols-2 gap-2 sm:inline-flex rounded-2xl border border-[#DCD6BF] bg-white/90 p-1.5"
            >
              {SEASONS.map((season) => {
                const Icon = season.icon;
                const isSelected = season.id === activeSeasonId;
                return (
                  <button
                    key={season.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSeasonId(season.id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#173D27] text-white"
                        : "text-[#354E3E] hover:bg-[#F2EFE2]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${isSelected ? "text-[#D4E83F]" : "text-[#83A82E]"}`}
                      aria-hidden="true"
                    />
                    <span>{season.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Season Content */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#173D27] to-[#0F2B1B] p-6 text-white lg:col-span-4">
              <div>
                <span className="inline-block rounded-full bg-[#D4E83F]/20 px-3 py-1 text-xs font-bold text-[#D4E83F]">
                  {activeSeason.months}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-white">
                  {activeSeason.label} Dönemi
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#DCE8DF]">
                  {activeSeason.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-white/15 pt-4">
                <p className="text-xs leading-relaxed text-[#C2D6C8]">
                  {activeSeason.advisory}
                </p>
                <a
                  href={`${data.company.whatsappUrl}?text=${encodeURIComponent(
                    `Merhaba Kemal Bey, ${activeSeason.label} dönemi güncel toptan ürün ve stok durumu hakkında bilgi almak istiyorum.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-[#D4E83F] hover:text-white transition-colors"
                >
                  <span>Güncel Dönem Stoğunu Sor</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-8">
              {activeSeason.featuredGroups.map((group) => (
                <Link
                  key={group.name}
                  href={`/urunler/${group.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-[#DFD9C3] bg-white p-5 hover:border-[#83A82E] transition-colors"
                >
                  <div>
                    <h4 className="text-base font-extrabold text-[#173D27] group-hover:text-[#83A82E] transition-colors">
                      {group.name}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5D50]">
                      {group.note}
                    </p>
                  </div>
                  <span className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2EFE2] text-[#173D27] group-hover:bg-[#D4E83F] transition-colors">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
