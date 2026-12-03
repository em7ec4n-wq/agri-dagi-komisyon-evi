import React from "react";
import { HeroSlider } from "@/components/HeroSlider";
import { WholesaleQuoteTool } from "@/components/WholesaleQuoteTool";
import { ProductGroupsSection } from "@/components/ProductGroupsSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { FarmToMarketSection } from "@/components/FarmToMarketSection";
import { BuyerProfilesSection } from "@/components/BuyerProfilesSection";
import { SeasonalGuideSection } from "@/components/SeasonalGuideSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HomeContactCtaSection } from "@/components/HomeContactCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <WholesaleQuoteTool />
      <ProductGroupsSection />
      <WhyUsSection />
      <FarmToMarketSection />
      <BuyerProfilesSection />
      <SeasonalGuideSection />
      <FaqAccordion />
      <HomeContactCtaSection />
    </>
  );
}
