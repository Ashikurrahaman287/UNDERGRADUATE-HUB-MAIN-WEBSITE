import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the vision, philosophy, and approach behind Undergraduate HUB, an independent venture group.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <RoutePlaceholder
      description="An independent venture group building businesses, platforms, and experiences for the next generation."
      eyebrow="About Undergraduate HUB"
      title="Building Ventures With Purpose."
    />
  );
}
