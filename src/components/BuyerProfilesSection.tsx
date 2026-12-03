import React from "react";
import Link from "next/link";
import { ArrowRight, Store, ShoppingCart, UtensilsCrossed, Truck } from "lucide-react";

const PROFILES = [
  {
    icon: Store,
    title: "Manavlar & Pazar Esnafı",
    description:
      "Tezgâhınız için günlük taze sebze ve meyve çeşitlerini kasa veya kilogram bazında doğrudan halden temin edin.",
    highlight: "Günlük hal alımı",
  },
  {
    icon: ShoppingCart,
    title: "Market & Süpermarketler",
    description:
      "Manav reyonları için düzenli ürün akışı, tasnifli hazırlık ve sipariş öncesinde netleştirilen tedarik planlaması.",
    highlight: "Düzenli kasa tedariki",
  },
  {
    icon: UtensilsCrossed,
    title: "Restoran, Otel & Catering",
    description:
      "Profesyonel mutfakların sebze ve meyve ihtiyaçlarına uygun hacimli alımlarda hızlı iletişim ve taze ürün seçimi.",
    highlight: "Mutfak & HORECA",
  },
  {
    icon: Truck,
    title: "Şehir İçi & Dışı Toptancılar",
    description:
      "Adana Yüreğir Sebze Hali çıkışlı toplu yüklemeler için stok, hazırlık ve teslimat koşullarını doğrudan görüşün.",
    highlight: "Görüşmeli sevkiyat",
  },
];

export function BuyerProfilesSection() {
  return (
    <section
      aria-labelledby="alici-profilleri-heading"
      className="bg-gradient-to-b from-[#F3F0E1] via-[#FAF8EF] to-[#FAF8EF] py-14 sm:py-18 border-b border-[#E5E0CC]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#E6EED7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#173D27]">
              Toptan İş Ortaklığı
            </span>
            <h2
              id="alici-profilleri-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#173D27] sm:text-3xl lg:text-4xl"
            >
              Kimler İçin Tedarik Sağlıyoruz?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5D50] sm:text-base">
              Farklı ölçeklerdeki işletmelerin sebze ve meyve toptan alım ihtiyaçlarına özel
              hazırlık ve doğrudan iletişim desteği sunuyoruz.
            </p>
          </div>
          <Link
            href="/#toptan-teklif"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#173D27] px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#0F2B1B] transition-colors"
          >
            <span>İşletmeniz İçin Teklif Oluşturun</span>
            <ArrowRight className="h-4 w-4 text-[#D4E83F]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROFILES.map((profile) => {
            const Icon = profile.icon;
            return (
              <div
                key={profile.title}
                className="flex flex-col justify-between rounded-3xl border border-[#DFD9C3] bg-white p-6 transition-colors hover:border-[#83A82E]"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF2DA] text-[#173D27]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#173D27]">
                    {profile.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5D50]">
                    {profile.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EFECE0] pt-4">
                  <span className="text-xs font-bold text-[#83A82E]">
                    {profile.highlight}
                  </span>
                  <Link
                    href="/#toptan-teklif"
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#173D27] hover:text-[#83A82E] transition-colors"
                  >
                    <span>Teklif Al</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
