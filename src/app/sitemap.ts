import type { MetadataRoute } from "next";
import { INITIAL_COMPANY_INFO, INITIAL_PRODUCTS } from "@/data/site-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = INITIAL_COMPANY_INFO.siteUrl;
  const now = new Date();

  const staticRoutes = [
    "",
    "/urunler",
    "/urunler/sebzeler",
    "/urunler/meyveler",
    "/tedarik",
    "/hakkimizda",
    "/iletisim",
    "/yasal-bilgilendirme",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const productRoutes = INITIAL_PRODUCTS.map((product) => ({
    url: `${baseUrl}/urunler/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
