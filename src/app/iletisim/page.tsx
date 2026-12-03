import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Navigation, Phone, User, AlertCircle } from "lucide-react";
import { INITIAL_COMPANY_INFO } from "@/data/site-data";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Ağrı Dağı Komisyon Evi iletişim bilgileri: Kemal Şarakman, Adana Yüreğir Sebze Hali No: 61, Telefon ve WhatsApp: 0541 808 72 64.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#FAF8EF]">
      {/* Page Header */}
      <section className="bg-[#173D27] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D4E83F]">
            Doğrudan İletişim
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            İletişim
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#DCE8DF] sm:text-lg">
            Toptan fiyat, güncel stok ve teslimat koşulları hakkında bilgi almak için telefon veya
            WhatsApp üzerinden doğrudan ulaşabilirsiniz.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#E2DEC9] bg-white p-6">
              <h2 className="text-xl font-extrabold text-[#173D27]">
                {INITIAL_COMPANY_INFO.name}
              </h2>
              <p className="mt-1 text-sm text-[#4A5D50]">{INITIAL_COMPANY_INFO.sector}</p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF2DF] text-[#173D27]">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase text-[#4A5D50]">
                      İşletme Sahibi
                    </dt>
                    <dd className="mt-0.5 text-base font-bold text-[#173D27]">
                      {INITIAL_COMPANY_INFO.owner}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF2DF] text-[#173D27]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase text-[#4A5D50]">
                      Telefon & WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={INITIAL_COMPANY_INFO.phoneHref}
                        className="text-base font-extrabold text-[#173D27] hover:text-[#83A82E]"
                      >
                        {INITIAL_COMPANY_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF2DF] text-[#173D27]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase text-[#4A5D50]">Adres</dt>
                    <dd className="mt-0.5 text-base font-bold text-[#173D27]">
                      {INITIAL_COMPANY_INFO.address}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Quick Actions */}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={INITIAL_COMPANY_INFO.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4E83F] px-5 py-3.5 text-sm font-bold text-[#173D27] hover:bg-[#C6DC2D] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Tek Tıkla Ara: {INITIAL_COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={INITIAL_COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173D27] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#0F2B1B] transition-colors"
                >
                  <span>WhatsApp ile Mesaj Gönder</span>
                </a>
                <a
                  href={INITIAL_COMPANY_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#173D27] bg-white px-5 py-3 text-sm font-bold text-[#173D27] hover:bg-[#F2EFE2] transition-colors"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Yol Tarifi Al (Google Haritalar)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Map & Directions Panel */}
          <div className="space-y-4 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#E2DEC9] bg-white">
              <div className="border-b border-[#EFECE0] px-6 py-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold text-[#173D27]">
                    Konum — {INITIAL_COMPANY_INFO.address}
                  </h2>
                  <p className="text-xs text-[#4A5D50]">
                    Adana Yüreğir Sebze Hali bölgesi genel harita görünümü
                  </p>
                </div>
                <a
                  href={INITIAL_COMPANY_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#173D27] underline hover:text-[#83A82E]"
                >
                  Haritada Aç →
                </a>
              </div>

              <div className="h-[360px] w-full bg-[#EAF0DE]">
                <iframe
                  title="Adana Yüreğir Sebze Hali No: 61 Konumu"
                  src="https://www.google.com/maps?q=Adana+Y%C3%BCre%C4%9Fir+Sebze+Hali&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[#DCE3CA] bg-[#EAF0DE] p-4 text-xs sm:text-sm text-[#173D27]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#83A82E]" />
              <div>
                <p className="font-bold">Yayın Öncesi Konum Doğrulama Notu</p>
                <p className="mt-0.5 text-[#354E3E]">
                  Harita görünümü Adana Yüreğir Sebze Hali genel bölgesini göstermektedir. No: 61
                  için kesin harita pini yayın öncesi işletme tarafından doğrulanacaktır. Ziyaret
                  öncesi{" "}
                  <Link href="/#toptan-teklif" className="font-bold underline">
                    teklif aracı
                  </Link>{" "}
                  veya telefon ile teyit alabilirsiniz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
