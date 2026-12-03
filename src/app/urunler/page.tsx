import type { Metadata } from "next";
import { ProductCatalogView } from "@/components/ProductCatalogView";

export const metadata: Metadata = {
  title: "Ürün Kataloğu",
  description:
    "Ağrı Dağı Komisyon Evi toptan sebze ve meyve kataloğu. Salatalık, domates, biber ve mevsim meyveleri.",
};

export default function ProductsPage() {
  return (
    <ProductCatalogView
      initialCategory="all"
      heading="Ürün Kataloğu"
      subtitle="Sebze ve meyve gruplarında toptan tedarik çözümlerimizi inceleyin, ihtiyacınız olan ürünler için hızlıca teklif alın."
    />
  );
}
