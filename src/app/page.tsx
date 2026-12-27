import { HomepageHero } from "@/components/sections/homepage-hero";
import { CompanyIntroduction } from "@/components/sections/company-introduction";
import { VentureShowcase } from "@/components/sections/venture-showcase";
import { EcosystemSection } from "@/components/sections/ecosystem-section";

export default function HomePage() {
  return (
    <>
      <HomepageHero />
      <CompanyIntroduction />
      <VentureShowcase />
      <EcosystemSection />
    </>
  );
}
