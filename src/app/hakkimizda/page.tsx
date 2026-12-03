import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Sprout, User } from "lucide-react";
import { INITIAL_COMPANY_INFO } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Ağrı Dağı Komisyon Evi — Kemal Şarakman yönetiminde Adana Yüreğir Sebze Hali No: 61 adresinde sebze ve meyve toptan satışı, üretim, tedarik ve pazarlama.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8EF]">
      {/* Header */}
      <section className="bg-[#173D27] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D4E83F]">
            Kurumsal
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Hakkımızda
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#DCE8DF] sm:text-lg">
            Tarladan direkt halka anlayışıyla Adana’da sebze ve meyve toptan satışı, üretim,
            tedarik ve pazarlama alanında faaliyet gösteriyoruz.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EBF2DF] px-3.5 py-1.5 text-xs font-bold text-[#173D27]">
              <Sprout className="h-4 w-4 text-[#83A82E]" />
              <span>{INITIAL_COMPANY_INFO.slogan}</span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#173D27] sm:text-3xl">
              {INITIAL_COMPANY_INFO.name}
            </h2>

            <p className="text-base leading-relaxed text-[#354E3E]">
              <strong>{INITIAL_COMPANY_INFO.name}</strong>,{" "}
              <strong>{INITIAL_COMPANY_INFO.owner}</strong> yönetiminde{" "}
              <strong>{INITIAL_COMPANY_INFO.address}</strong> adresinde sebze ve meyve toptan
              satışı, üretim, tedarik ve pazarlama hizmetleri sunmaktadır.
            </p>

            <p className="text-base leading-relaxed text-[#354E3E]">
              Üreticiden temin edilen taze sebze ve meyve ürünlerini, toptan sevkiyata uygun
              hazırlık süreçleriyle alıcılarla buluşturuyoruz. Tüm siparişlerde güncel hal koşulları,
              ürün durumu ve teslimat detayları doğrudan iletişimle şeffaf biçimde paylaşılır.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E2DEC9] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#83A82E]">
                  <User className="h-4 w-4" />
                  <span>İşletme Sahibi</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-[#173D27]">
                  {INITIAL_COMPANY_INFO.owner}
                </p>
              </div>
              <div className="rounded-xl border border-[#E2DEC9] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#83A82E]">
                  <MapPin className="h-4 w-4" />
                  <span>Adres</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#173D27]">
                  {INITIAL_COMPANY_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/#toptan-teklif"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4E83F] px-6 py-3 text-sm font-bold text-[#173D27] hover:bg-[#C6DC2D] transition-colors"
              >
                <span>Toptan Teklif Al</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={INITIAL_COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#173D27] bg-white px-6 py-3 text-sm font-bold text-[#173D27] hover:bg-[#173D27] hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{INITIAL_COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#E2DEC9] bg-white lg:col-span-6">
            <img
              src="/images/hero-sebze-hali.webp"
              alt="Adana Sebze Hali taze sebze ve meyve kasaları (Konsept görsel)"
              className="aspect-[16/10] w-full object-cover"
            />
            <span className="absolute right-3 bottom-3 rounded bg-black/60 px-2.5 py-1 text-xs font-medium text-white">
              Konsept görsel
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
