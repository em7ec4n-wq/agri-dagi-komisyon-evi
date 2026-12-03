import type { MetadataRoute } from "next";
import { INITIAL_COMPANY_INFO } from "@/data/site-data";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/yonetim"],
      },
    ],
    sitemap: `${INITIAL_COMPANY_INFO.siteUrl}/sitemap.xml`,
  };
}
