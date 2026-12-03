"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
      className="relative w-full overflow-hidden bg-[#173D27]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative h-[460px] sm:h-[520px] lg:h-[600px] w-full">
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

              {/* Left-to-right Dark Green Scrim matching reference */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#173D27] via-[#173D27]/85 sm:via-[#173D27]/70 to-[#173D27]/25 sm:to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#173D27]/75 via-transparent to-[#173D27]/20 sm:hidden"
              />

              {/* Slide Content */}
              <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 sm:px-14 lg:px-16">
                <div className="max-w-xl">
                  {index === 0 ? (
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[58px] lg:leading-[1.08]">
                      {slide.title}
                    </h1>
                  ) : (
                    <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[58px] lg:leading-[1.08]">
                      {slide.title}
                    </h2>
                  )}

                  <p className="mt-4 max-w-md text-base font-medium leading-relaxed text-[#E4EFE7] sm:text-lg lg:text-xl">
                    {slide.subtitle}
                  </p>

                  <div className="mt-7 sm:mt-8">
                    <Link
                      href={slide.ctaHref}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#D4E83F] px-7 py-3.5 text-sm sm:text-base font-bold text-[#173D27] hover:bg-[#C6DC2D] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#173D27] transition-colors"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Concept Image Badge */}
              {slide.isConceptImage && (
                <span className="absolute right-3 bottom-3 z-20 rounded bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-[2px]">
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
              className="absolute left-3 sm:left-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/40 bg-[#173D27]/50 text-white hover:bg-[#173D27]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E83F] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Sonraki slayt"
              className="absolute right-3 sm:right-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/40 bg-[#173D27]/50 text-white hover:bg-[#173D27]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E83F] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Indicators & Pause/Play */}
            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full bg-[#173D27]/60 px-3.5 py-1.5 backdrop-blur-xs">
              <div className="flex items-center gap-2" role="tablist" aria-label="Slayt seçimi">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`${idx + 1}. slayta geç: ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-6 bg-[#D4E83F]"
                        : "w-2.5 bg-white/55 hover:bg-white/85"
                    }`}
                  />
                ))}
              </div>

              <span aria-hidden="true" className="h-3.5 w-px bg-white/30" />

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Slayt geçişini başlat" : "Slayt geçişini durdur"}
                className="flex h-6 w-6 items-center justify-center rounded-full text-white/90 hover:text-[#D4E83F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E83F]"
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
    </section>
  );
}
