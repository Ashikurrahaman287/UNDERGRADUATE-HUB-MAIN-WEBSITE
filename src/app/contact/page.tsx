import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact-hero";
import { ContactPathways } from "@/components/sections/contact-pathways";
import { ContactDetails } from "@/components/sections/contact-details";
import { ContactClosing } from "@/components/sections/contact-closing";
import { HomepageReveal } from "@/components/sections/homepage-reveal";
import { socialImage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Undergraduate HUB about business inquiries, partnerships, venture collaboration, and general opportunities.",
  alternates: { canonical: "https://undergraduatehub.com/contact" },
  openGraph: {
    title: "Contact | Undergraduate HUB",
    description:
      "Start a conversation about partnerships, ventures, collaboration, and general inquiries.",
    url: "https://undergraduatehub.com/contact",
    images: [socialImage],
  },
};

export default function ContactPage() {
  return (
    <>
      <HomepageReveal><ContactHero /></HomepageReveal>
      <HomepageReveal><ContactPathways /></HomepageReveal>
      <HomepageReveal><ContactDetails /></HomepageReveal>
      <HomepageReveal><ContactClosing /></HomepageReveal>
    </>
  );
}
