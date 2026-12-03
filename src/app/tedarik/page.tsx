import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { INITIAL_COMPANY_INFO, INITIAL_SUPPLY_STEPS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Tedarik Süreci",
  description:
    "Ağrı Dağı Komisyon Evi üretimden pazara sebze ve meyve toptan tedarik süreci: Temin, hazırlık ve teslimat koşullarının görüşülmesi.",
};

export default function SupplyPage() {
  return (
    <div className="bg-[#FAF8EF]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#173D27] text-white">
        <img
          src="/images/uretim-tedarik.webp"
          alt="Tarım arazisi ve üretimden pazara tedarik süreci (Konsept görsel)"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D4E83F]">
            Üretimden Pazara
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Tedarik Hizmetlerimiz
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E4EFE7] sm:text-lg">
            Adana Yüreğir Sebze Hali No: 61 merkezimizden sebze ve meyve gruplarında üreticiden
            temin, hazırlık ve toptan pazarlama süreçlerini şeffaf biçimde yürütüyoruz.
          </p>
        </div>
        <span className="absolute right-3 bottom-3 z-10 rounded bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white/90">
          Konsept görsel
        </span>
      </section>

      {/* 3 Stages Detail */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold text-[#173D27] sm:text-3xl">
            Üç Aşamalı Tedarik Süreci
          </h2>
          <p className="mt-2 text-sm text-[#4A5D50] sm:text-base">
            Toptan alım sürecimiz, ürünün üreticiden temininden teslimat koşullarının karşılıklı
            netleştirilmesine kadar doğrudan iletişimle ilerler.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INITIAL_SUPPLY_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-[#E2DEC9] bg-white p-6 sm:p-7"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D4E83F] text-base font-extrabold text-[#173D27]">
                {step.number}
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-[#173D27]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5D50]">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Verified Info / Scope Note */}
        <div className="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-[#DCE3CA] bg-[#EAF0DE] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="text-xl font-extrabold text-[#173D27]">
              Nakliye, Minimum Sipariş ve Teslimat Kapsamı
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#354E3E]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#83A82E]" />
                <span>
                  Nakliye ve teslimat kapsamı sipariş öncesinde firma tarafından doğrulanarak
                  netleştirilir.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#83A82E]" />
                <span>
                  Güncel toptan fiyat ve stok durumu günlük hal koşullarına göre WhatsApp veya
                  telefon üzerinden paylaşılır.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#83A82E]" />
                <span>
                  Kilogram veya kasa bazında birden fazla ürün için tek seferde teklif listesi
                  oluşturabilirsiniz.
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <Link
              href="/#toptan-teklif"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4E83F] px-6 py-3.5 text-sm font-bold text-[#173D27] hover:bg-[#C6DC2D] transition-colors"
            >
              <span>Toptan Teklif Aracına Git</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={INITIAL_COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#173D27] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0F2B1B] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D4E83F]" />
              <span>{INITIAL_COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
