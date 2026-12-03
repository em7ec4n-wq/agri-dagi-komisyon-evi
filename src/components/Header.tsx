"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

const NAV_ITEMS = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Ürünler", href: "/urunler" },
  { label: "Tedarik", href: "/tedarik" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
];

const LOGO_SESSION_KEY = "agridagi_logo_animated";

export function Header() {
  const pathname = usePathname();
  const { data } = useSiteData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [animateLogo, setAnimateLogo] = useState(false);

  useEffect(() => {
    try {
      const hasAnimated = window.sessionStorage.getItem(LOGO_SESSION_KEY);
      if (!hasAnimated) {
        setAnimateLogo(true);
        window.sessionStorage.setItem(LOGO_SESSION_KEY, "1");
      }
    } catch {
      // Ignore sessionStorage errors
    }
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    if (href === "/") return normalizedPath === "/";
    return normalizedPath === href || normalizedPath.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E6E2D3] bg-[#FAF8EF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${data.company.name} - Ana Sayfa`}
          className={`flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173D27] focus-visible:ring-offset-2 rounded ${
            animateLogo ? "animate-logo-once" : ""
          }`}
        >
          <img
            src="/images/logo.png"
            alt={`${data.company.name} Logo`}
            width={210}
            height={70}
            className="h-11 w-auto sm:h-13 object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Ana menü" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[15px] font-semibold transition-colors ${
                  active
                    ? "text-[#173D27]"
                    : "text-[#354E3E] hover:text-[#173D27]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[3px] rounded-full bg-[#83A82E]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
          className="inline-flex md:hidden items-center justify-center rounded-lg p-2.5 text-[#173D27] hover:bg-[#EFECE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173D27]"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobil navigasyon menüsü"
          className="md:hidden border-t border-[#E6E2D3] bg-[#FAF8EF] px-4 pb-6 pt-3"
        >
          <nav className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#173D27] text-white"
                      : "text-[#173D27] hover:bg-[#EFECE0]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#D4E83F]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E6E2D3] pt-4">
            <a
              href={data.company.phoneHref}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#173D27]/20 bg-white px-4 py-3 text-sm font-semibold text-[#173D27]"
            >
              <Phone className="h-4 w-4 text-[#83A82E]" />
              <span>{data.company.phoneDisplay}</span>
            </a>
            <Link
              href="/#toptan-teklif"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-xl bg-[#D4E83F] px-4 py-3 text-sm font-bold text-[#173D27]"
            >
              Toptan Teklif Al
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
