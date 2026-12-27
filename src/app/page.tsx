import { HomepageHero } from "@/components/sections/homepage-hero";
import { CompanyIntroduction } from "@/components/sections/company-introduction";
import { VentureShowcase } from "@/components/sections/venture-showcase";
import { EcosystemSection } from "@/components/sections/ecosystem-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { ApproachSection } from "@/components/sections/approach-section";
import { RoadAheadSection } from "@/components/sections/road-ahead-section";
import { ClosingCtaSection } from "@/components/sections/closing-cta-section";
import { HomepageReveal } from "@/components/sections/homepage-reveal";

export default function HomePage() {
  return (
    <>
      <HomepageReveal><HomepageHero /></HomepageReveal>
      <HomepageReveal><CompanyIntroduction /></HomepageReveal>
      <HomepageReveal><VentureShowcase /></HomepageReveal>
      <HomepageReveal><EcosystemSection /></HomepageReveal>
      <HomepageReveal><PhilosophySection /></HomepageReveal>
      <HomepageReveal><ApproachSection /></HomepageReveal>
      <HomepageReveal><RoadAheadSection /></HomepageReveal>
      <HomepageReveal><ClosingCtaSection /></HomepageReveal>
    </>
  );
}
