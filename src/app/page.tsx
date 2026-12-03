import React from "react";
import { HeroSlider } from "@/components/HeroSlider";
import { WholesaleQuoteTool } from "@/components/WholesaleQuoteTool";
import { ProductGroupsSection } from "@/components/ProductGroupsSection";
import { FarmToMarketSection } from "@/components/FarmToMarketSection";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <WholesaleQuoteTool />
      <ProductGroupsSection />
      <FarmToMarketSection />
      <FaqAccordion />
    </>
  );
}
