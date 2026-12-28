import type { Metadata } from "next";
import { InsightsHero } from "@/components/sections/insights-hero";
import { InsightsIntroduction } from "@/components/sections/insights-introduction";
import { InsightsLaunch } from "@/components/sections/insights-launch";
import { InsightsClosing } from "@/components/sections/insights-closing";
import { HomepageReveal } from "@/components/sections/homepage-reveal";
import { socialImage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Explore perspectives, developments, and future editorial updates from Undergraduate HUB.",
  alternates: { canonical: "https://undergraduatehub.com/insights" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Insights | Undergraduate HUB",
    description:
      "Ideas and perspectives from Undergraduate HUB ventures and its wider ecosystem.",
    url: "https://undergraduatehub.com/insights",
    images: [socialImage],
  },
};

export default function InsightsPage() {
  return (
    <>
      <HomepageReveal><InsightsHero /></HomepageReveal>
      <HomepageReveal><InsightsIntroduction /></HomepageReveal>
      <HomepageReveal><InsightsLaunch /></HomepageReveal>
      <HomepageReveal><InsightsClosing /></HomepageReveal>
    </>
  );
}
