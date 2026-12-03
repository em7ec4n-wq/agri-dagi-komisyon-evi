import type { Metadata } from "next";
import { ProductCatalogView } from "@/components/ProductCatalogView";

export const metadata: Metadata = {
  title: "Meyveler",
  description:
    "Adana Yüreğir Sebze Hali toptan mevsim meyvesi tedariki ve pazarlama.",
};

export default function FruitsPage() {
  return (
    <ProductCatalogView
      initialCategory="meyveler"
      heading="Meyve Gruplarımız"
      subtitle="Mevsimine göre taze meyve gruplarında toptan tedarik çözümleri."
    />
  );
}
