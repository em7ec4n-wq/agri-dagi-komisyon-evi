"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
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
      className="bg-[#FAF8EF] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Heading Column matching reference */}
          <div className="lg:col-span-4 lg:pr-6 lg:border-r lg:border-[#DDD9C6]">
            <h2
              id="sss-heading"
              className="text-3xl font-extrabold leading-tight tracking-tight text-[#173D27] sm:text-4xl"
            >
              Sıkça
              <br className="hidden lg:inline" /> Sorulan
              <br className="hidden lg:inline" /> Sorular
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5D50]">
              Güncel fiyat, günlük stok ve teslimat koşulları gibi değişken bilgiler için doğrudan
              WhatsApp hattımızdan bilgi alabilirsiniz.
            </p>
            <a
              href={data.company.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center text-sm font-bold text-[#173D27] underline decoration-[#83A82E] decoration-2 underline-offset-4 hover:text-[#83A82E] transition-colors"
            >
              WhatsApp ile Sorun →
            </a>
          </div>

          {/* Right Accordion List */}
          <div className="space-y-3 lg:col-span-8">
            {publishedFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-xl border border-[#DDD9C6] bg-[#F5F2E6] transition-colors"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      id={`faq-trigger-${faq.id}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] sm:text-base font-bold text-[#173D27] hover:bg-[#EFECE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#173D27] cursor-pointer"
                    >
                      <span>{faq.question}</span>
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
                      className="border-t border-[#E6E2D3] bg-white/70 px-5 py-4 text-sm leading-relaxed text-[#354E3E]"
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
