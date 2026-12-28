import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about-hero";
import { AboutIntroduction } from "@/components/sections/about-introduction";
import { AboutMissionVision } from "@/components/sections/about-mission-vision";
import { AboutPhilosophy } from "@/components/sections/about-philosophy";
import { AboutValues } from "@/components/sections/about-values";
import { AboutFounders } from "@/components/sections/about-founders";
import { AboutClosing } from "@/components/sections/about-closing";
import { HomepageReveal } from "@/components/sections/homepage-reveal";
import { siteUrl, socialImage, socialImageUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how Undergraduate HUB builds purpose-driven ventures across industries from its headquarters in Dhaka, Bangladesh.",
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: {
    title: "About Us | Undergraduate HUB",
    description:
      "Meet the independent venture group building businesses, platforms, and experiences for the next generation.",
    url: `${siteUrl}/about`,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Undergraduate HUB",
    description:
      "Meet the independent venture group building businesses, platforms, and experiences for the next generation.",
    images: [socialImageUrl],
  },
};

export default function AboutPage() {
  return (
    <>
      <HomepageReveal><AboutHero /></HomepageReveal>
      <HomepageReveal><AboutIntroduction /></HomepageReveal>
      <HomepageReveal><AboutMissionVision /></HomepageReveal>
      <HomepageReveal><AboutPhilosophy /></HomepageReveal>
      <HomepageReveal><AboutValues /></HomepageReveal>
      <HomepageReveal><AboutFounders /></HomepageReveal>
      <HomepageReveal><AboutClosing /></HomepageReveal>
    </>
  );
}
