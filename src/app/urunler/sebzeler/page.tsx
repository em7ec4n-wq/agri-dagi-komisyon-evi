import type { Metadata } from "next";
import { ProductCatalogView } from "@/components/ProductCatalogView";

export const metadata: Metadata = {
  title: "Sebzeler",
  description:
    "Adana Yüreğir Sebze Hali toptan sebze tedariki — salatalık, domates, biber ve mevsim sebzeleri.",
};

export default function VegetablesPage() {
  return (
    <ProductCatalogView
      initialCategory="sebzeler"
      heading="Sebze Gruplarımız"
      subtitle="Adana Yüreğir Sebze Hali No: 61 merkezimizden toptan sebze tedariki."
    />
  );
}
