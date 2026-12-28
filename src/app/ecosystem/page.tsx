import type { Metadata } from "next";
import { EcosystemPageHero } from "@/components/sections/ecosystem-page-hero";
import { EcosystemPageIntroduction } from "@/components/sections/ecosystem-page-introduction";
import { EcosystemOrganizations } from "@/components/sections/ecosystem-organizations";
import { EcosystemModel } from "@/components/sections/ecosystem-model";
import { EcosystemIndependence } from "@/components/sections/ecosystem-independence";
import { EcosystemPageClosing } from "@/components/sections/ecosystem-page-closing";
import { HomepageReveal } from "@/components/sections/homepage-reveal";
import { siteUrl, socialImage, socialImageUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Ecosystem",
  description:
    "Meet the independent organizations collaborating with Undergraduate HUB across technology, research, innovation, and investment.",
  alternates: { canonical: `${siteUrl}/ecosystem` },
  openGraph: {
    title: "Our Ecosystem | Undergraduate HUB",
    description:
      "Independent organizations connected by a shared ambition to build sustainable ventures.",
    url: `${siteUrl}/ecosystem`,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Ecosystem | Undergraduate HUB",
    description:
      "Independent organizations connected by a shared ambition to build sustainable ventures.",
    images: [socialImageUrl],
  },
};

export default function EcosystemPage() {
  return (
    <>
      <HomepageReveal><EcosystemPageHero /></HomepageReveal>
      <HomepageReveal><EcosystemPageIntroduction /></HomepageReveal>
      <HomepageReveal><EcosystemOrganizations /></HomepageReveal>
      <HomepageReveal><EcosystemModel /></HomepageReveal>
      <HomepageReveal><EcosystemIndependence /></HomepageReveal>
      <HomepageReveal><EcosystemPageClosing /></HomepageReveal>
    </>
  );
}
