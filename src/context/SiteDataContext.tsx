"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_SITE_DATA, SiteData } from "@/data/site-data";

const STORAGE_KEY = "agridagi_site_data_v1";

interface SiteDataContextValue {
  data: SiteData;
  updateData: (updater: (prev: SiteData) => SiteData) => void;
  resetData: () => void;
  isHydrated: boolean;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  data: INITIAL_SITE_DATA,
  updateData: () => {},
  resetData: () => {},
  isHydrated: false,
});

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(INITIAL_SITE_DATA);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SiteData>;
        setData({
          company: { ...INITIAL_SITE_DATA.company, ...(parsed.company || {}) },
          slides:
            Array.isArray(parsed.slides) && parsed.slides.length > 0
              ? parsed.slides
              : INITIAL_SITE_DATA.slides,
          products:
            Array.isArray(parsed.products) && parsed.products.length > 0
              ? parsed.products
              : INITIAL_SITE_DATA.products,
          faqs:
            Array.isArray(parsed.faqs) && parsed.faqs.length > 0
              ? parsed.faqs
              : INITIAL_SITE_DATA.faqs,
          supplySteps:
            Array.isArray(parsed.supplySteps) && parsed.supplySteps.length > 0
              ? parsed.supplySteps
              : INITIAL_SITE_DATA.supplySteps,
          checklist:
            Array.isArray(parsed.checklist) && parsed.checklist.length > 0
              ? parsed.checklist
              : INITIAL_SITE_DATA.checklist,
        });
      }
    } catch {
      // Fallback to initial verified data if localStorage is unavailable or malformed
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const updateData = (updater: (prev: SiteData) => SiteData) => {
    setData((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const resetData = () => {
    setData(INITIAL_SITE_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <SiteDataContext.Provider value={{ data, updateData, resetData, isHydrated }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
