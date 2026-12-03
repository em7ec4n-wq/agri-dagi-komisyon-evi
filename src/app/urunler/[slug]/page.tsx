import type { Metadata } from "next";
import { INITIAL_PRODUCTS } from "@/data/site-data";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return INITIAL_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = INITIAL_PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Ürün Detayı" };
  }
  return {
    title: `${product.name} — Toptan Tedarik`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Ağrı Dağı Komisyon Evi`,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}
