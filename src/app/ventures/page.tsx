import type { Metadata } from "next";
import { VenturesHero } from "@/components/sections/ventures-hero";
import { VenturesIntroduction } from "@/components/sections/ventures-introduction";
import { VenturesOperating } from "@/components/sections/ventures-operating";
import { VenturesDevelopment } from "@/components/sections/ventures-development";
import { VenturesUpcoming } from "@/components/sections/ventures-upcoming";
import { VenturesPhilosophy } from "@/components/sections/ventures-philosophy";
import { VenturesClosing } from "@/components/sections/ventures-closing";
import { HomepageReveal } from "@/components/sections/homepage-reveal";
import { siteUrl, socialImage, socialImageUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Ventures",
  description:
    "Explore the operating, developing, and planned ventures within the Undergraduate HUB portfolio.",
  alternates: { canonical: `${siteUrl}/ventures` },
  openGraph: {
    title: "Our Ventures | Undergraduate HUB",
    description:
      "Operating platforms, developing initiatives, and planned ventures from Undergraduate HUB.",
    url: `${siteUrl}/ventures`,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Ventures | Undergraduate HUB",
    description:
      "Operating platforms, developing initiatives, and planned ventures from Undergraduate HUB.",
    images: [socialImageUrl],
  },
};

export default function VenturesPage() {
  return (
    <>
      <HomepageReveal><VenturesHero /></HomepageReveal>
      <HomepageReveal><VenturesIntroduction /></HomepageReveal>
      <HomepageReveal><VenturesOperating /></HomepageReveal>
      <HomepageReveal><VenturesDevelopment /></HomepageReveal>
      <HomepageReveal><VenturesUpcoming /></HomepageReveal>
      <HomepageReveal><VenturesPhilosophy /></HomepageReveal>
      <HomepageReveal><VenturesClosing /></HomepageReveal>
    </>
  );
}
