import React from "react";
import { Building2, Handshake, PackageCheck, Sprout } from "lucide-react";

const PILLARS = [
  {
    icon: Building2,
    tag: "Merkez Konum",
    title: "Adana Yüreğir Sebze Hali No: 61",
    description:
      "Çukurova'nın tarım merkezi Adana'da, doğrudan sebze hali içindeki yerimizden toptan sebze ve meyve tedariki sağlıyoruz.",
  },
  {
    icon: Handshake,
    tag: "Doğrudan İletişim",
    title: "Kemal Şarakman ile Birebir Görüşme",
    description:
      "Aracı olmadan doğrudan işletme sahibiyle görüşerek günlük stok, ürün kalitesi ve güncel hal fiyatı hakkında net bilgi alırsınız.",
  },
  {
    icon: PackageCheck,
    tag: "Toptan Hazırlık",
    title: "Kilogram ve Kasa Bazlı Tasnif",
    description:
      "İhtiyacınız olan miktar ister kilogram ister kasa bazında olsun, ürünler toptan sevkiyata uygun şekilde özenle hazırlanır.",
  },
  {
    icon: Sprout,
    tag: "Tazelik Odağı",
    title: "Tarladan Direkt Halka",
    description:
      "Üreticiden temin edilen taze sebze ve meyve çeşitlerini bekletmeden, mevsimsel akışa uygun şekilde alıcılarla buluşturuyoruz.",
  },
];

export function WhyUsSection() {
  return (
    <section
      aria-labelledby="tedarik-standartlari-heading"
      className="bg-gradient-to-b from-[#FAF8EF] to-[#F3F0E1] py-14 sm:py-18 border-b border-[#E5E0CC]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#E6EED7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#173D27]">
            Toptan Tedarik Standartlarımız
          </span>
          <h2
            id="tedarik-standartlari-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-[#173D27] sm:text-3xl lg:text-4xl"
          >
            Neden Ağrı Dağı Komisyon Evi?
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D50] sm:text-base">
            Üretim, temin ve pazarlama süreçlerimizi şeffaf iletişim ve doğrudan hal tedariki
            prensibiyle yürütüyoruz.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-3xl border border-[#DFD9C3] bg-gradient-to-b from-white to-[#FAF8EF] p-6 transition-colors hover:border-[#83A82E]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#173D27] to-[#285B3C] text-[#D4E83F]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-[#F2EFE2] px-3 py-1 text-[11px] font-bold text-[#354E3E]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#173D27]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D50]">
                    {item.description}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-6 h-1 w-10 rounded-full bg-[#D4E83F] transition-all group-hover:w-16 group-hover:bg-[#83A82E]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
