import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteDataProvider } from "@/context/SiteDataContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { INITIAL_COMPANY_INFO } from "@/data/site-data";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(INITIAL_COMPANY_INFO.siteUrl),
  title: {
    default: "Ağrı Dağı Komisyon Evi | Adana Toptan Sebze ve Meyve Tedariki",
    template: "%s | Ağrı Dağı Komisyon Evi",
  },
  description:
    "Ağrı Dağı Komisyon Evi — Adana Yüreğir Sebze Hali No: 61. Tarladan direkt halka sloganıyla sebze ve meyve toptan satışı, üretim, tedarik ve pazarlama.",
  keywords: [
    "Ağrı Dağı Komisyon Evi",
    "Adana sebze hali",
    "Yüreğir sebze hali",
    "toptan sebze meyve",
    "Adana toptan sebze",
    "Kemal Şarakman",
    "tarladan direkt halka",
  ],
  authors: [{ name: "İlay Ajans" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: INITIAL_COMPANY_INFO.siteUrl,
    siteName: INITIAL_COMPANY_INFO.name,
    title: "Ağrı Dağı Komisyon Evi | Tarladan Direkt Halka",
    description:
      "Adana Yüreğir Sebze Hali No: 61 — Sebze ve meyve toptan satışı, üretim, tedarik ve pazarlama.",
    images: [
      {
        url: "/images/hero-sebze-hali.webp",
        width: 1672,
        height: 941,
        alt: "Ağrı Dağı Komisyon Evi — Adana Sebze Hali (Konsept görsel)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ağrı Dağı Komisyon Evi | Tarladan Direkt Halka",
    description:
      "Adana Yüreğir Sebze Hali No: 61 — Sebze ve meyve toptan satışı, üretim, tedarik ve pazarlama.",
    images: ["/images/hero-sebze-hali.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    name: INITIAL_COMPANY_INFO.name,
    description: INITIAL_COMPANY_INFO.sector,
    slogan: INITIAL_COMPANY_INFO.slogan,
    url: INITIAL_COMPANY_INFO.siteUrl,
    telephone: "+905418087264",
    founder: {
      "@type": "Person",
      name: INITIAL_COMPANY_INFO.owner,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Yüreğir Sebze Hali No: 61",
      addressLocality: "Yüreğir",
      addressRegion: "Adana",
      addressCountry: "TR",
    },
    image: `${INITIAL_COMPANY_INFO.siteUrl}/images/logo.png`,
  };

  return (
    <html lang="tr" className={jakarta.variable}>
      <body className="min-h-screen flex flex-col bg-[#FAF8EF] text-[#173D27] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteDataProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </SiteDataProvider>
      </body>
    </html>
  );
}
