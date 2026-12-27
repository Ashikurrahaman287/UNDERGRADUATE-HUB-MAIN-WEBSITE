import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Undergraduate HUB about business inquiries, partnerships, and collaboration.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <RoutePlaceholder
      description="Verified contact details will be added before this page is published."
      eyebrow="Contact Undergraduate HUB"
      title="Start a Conversation."
    />
  );
}
