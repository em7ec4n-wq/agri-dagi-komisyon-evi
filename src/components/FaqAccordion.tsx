"use client";

import React, { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

export function FaqAccordion() {
  const { data } = useSiteData();
  const publishedFaqs = data.faqs.filter((f) => f.status === "published");
  const [openId, setOpenId] = useState<string | null>(publishedFaqs[0]?.id || null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="sss-heading"
      className="bg-gradient-to-b from-[#FAF8EF] to-[#F3F0E1] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Heading Column */}
          <div className="lg:col-span-4 lg:pr-6">
            <span className="inline-flex items-center rounded-full bg-[#E6EED7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#173D27]">
              Merak Edilenler
            </span>
            <h2
              id="sss-heading"
              className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#173D27] sm:text-4xl"
            >
              Sıkça Sorulan Sorular
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5D50]">
              Güncel fiyat, günlük stok ve teslimat koşulları gibi değişken bilgiler için doğrudan
              WhatsApp hattımızdan bilgi alabilirsiniz.
            </p>

            <div className="mt-6 rounded-2xl border border-[#DFD9C3] bg-white p-5">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#83A82E]">
                Başka Sorunuz mu Var?
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#354E3E]">
                Kemal Şarakman ile doğrudan görüşerek toptan alım detaylarını netleştirebilirsiniz.
              </p>
              <a
                href={data.company.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#173D27] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0F2B1B] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#D4E83F]" aria-hidden="true" />
                <span>WhatsApp ile Sorun</span>
              </a>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="space-y-3 lg:col-span-8">
            {publishedFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#173D27] bg-white"
                      : "border-[#DFD9C3] bg-white/80 hover:border-[#83A82E]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      id={`faq-trigger-${faq.id}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left text-[15px] sm:text-base font-bold text-[#173D27] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#173D27] cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                            isOpen
                              ? "bg-[#173D27] text-[#D4E83F]"
                              : "bg-[#F2EFE2] text-[#4A5D50]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span>{faq.question}</span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#173D27] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${faq.id}`}
                      className="border-t border-[#EFECE0] bg-[#FAF8EF]/65 px-5 py-4 pl-15 text-sm leading-relaxed text-[#354E3E]"
                    >
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
