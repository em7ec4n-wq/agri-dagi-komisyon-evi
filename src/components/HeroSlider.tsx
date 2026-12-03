"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Phone,
  Play,
  Sprout,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

const SLIDE_INTERVAL_MS = 7000;

export function HeroSlider() {
  const { data } = useSiteData();
  const publishedSlides = data.slides.filter((s) => s.status === "published");
  const slides = publishedSlides.length > 0 ? publishedSlides : data.slides;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || slides.length <= 1) return;
    const timer = window.setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, slides.length, nextSlide]);

  useEffect(() => {
    if (activeIndex >= slides.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, slides.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const currentSlide = slides[activeIndex] || slides[0];
  if (!currentSlide) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Öne çıkan duyurular"
      className="relative w-full overflow-hidden bg-[#0F2B1B]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative h-[500px] sm:h-[550px] lg:h-[600px] w-full">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-500 ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Mobile Image */}
              <img
                src={slide.mobileImage || slide.desktopImage}
                alt={slide.imageAlt}
                loading={index === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover object-center sm:hidden"
              />
              {/* Desktop Image */}
              <img
                src={slide.desktopImage}
                alt={slide.imageAlt}
                loading={index === 0 ? "eager" : "lazy"}
                className="hidden h-full w-full object-cover object-right sm:block"
              />

              {/* Multi-layered modern forest-green gradient scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0D2618] via-[#173D27]/88 sm:via-[#173D27]/72 to-[#173D27]/20 sm:to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D2618]/85 via-transparent to-[#0D2618]/25"
              />

              {/* Slide Content */}
              <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 sm:px-14 lg:px-16">
                <div className="max-w-xl">
                  {/* Location Pill Badge */}
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#EAF4DC] backdrop-blur-sm">
                    <MapPin className="h-3.5 w-3.5 text-[#D4E83F]" aria-hidden="true" />
                    <span>{data.company.address}</span>
                  </div>

                  {index === 0 ? (
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[60px] lg:leading-[1.06]">
                      {slide.title}
                    </h1>
                  ) : (
                    <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[60px] lg:leading-[1.06]">
                      {slide.title}
                    </h2>
                  )}

                  <p className="mt-4 max-w-md text-base font-medium leading-relaxed text-[#E4EFE7] sm:text-lg lg:text-xl">
                    {slide.subtitle}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
                    <Link
                      href={slide.ctaHref}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4E83F] to-[#C2DB2A] px-7 py-3.5 text-sm sm:text-base font-bold text-[#173D27] hover:from-[#C6DC2D] hover:to-[#B5CE22] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#173D27] transition-all"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </Link>

                    <a
                      href={data.company.phoneHref}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                    >
                      <Phone className="h-4 w-4 text-[#D4E83F]" aria-hidden="true" />
                      <span>{data.company.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Concept Image Badge */}
              {slide.isConceptImage && (
                <span className="absolute right-3 bottom-3 z-20 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-[2px]">
                  Konsept görsel
                </span>
              )}
            </div>
          );
        })}

        {/* Left & Right Arrow Controls */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Önceki slayt"
              className="absolute left-3 sm:left-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/35 bg-[#173D27]/55 text-white backdrop-blur-sm hover:bg-[#173D27]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E83F] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Sonraki slayt"
              className="absolute right-3 sm:right-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/35 bg-[#173D27]/55 text-white backdrop-blur-sm hover:bg-[#173D27]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E83F] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Indicators & Pause/Play */}
            <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-[#0F2B1B]/70 px-4 py-2 backdrop-blur-md">
              <div className="flex items-center gap-2" role="tablist" aria-label="Slayt seçimi">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`${idx + 1}. slayta geç: ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "w-7 bg-[#D4E83F]"
                        : "w-2.5 bg-white/50 hover:bg-white/85"
                    }`}
                  />
                ))}
              </div>

              <span aria-hidden="true" className="h-3.5 w-px bg-white/25" />

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Slayt geçişini başlat" : "Slayt geçişini durdur"}
                className="flex h-6 w-6 items-center justify-center rounded-full text-white/90 hover:text-[#D4E83F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E83F] cursor-pointer"
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                )}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Bottom Trust Strip inside Hero Section */}
      <div className="border-t border-white/10 bg-gradient-to-r from-[#0E2819] via-[#173D27] to-[#123120]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-3.5 sm:px-4 first:sm:pl-0">
            <Sprout className="h-4 w-4 shrink-0 text-[#D4E83F]" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] font-semibold text-[#EAF4DC]">
              Tarladan direkt halka — günlük hal tedariki
            </p>
          </div>
          <div className="flex items-center gap-3 py-3.5 sm:px-6">
            <MapPin className="h-4 w-4 shrink-0 text-[#D4E83F]" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] font-semibold text-[#EAF4DC]">
              {data.company.address}
            </p>
          </div>
          <div className="flex items-center gap-3 py-3.5 sm:px-6 last:sm:pr-0">
            <Phone className="h-4 w-4 shrink-0 text-[#D4E83F]" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] font-semibold text-[#EAF4DC]">
              Doğrudan görüşme: {data.company.owner} • {data.company.phoneDisplay}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
