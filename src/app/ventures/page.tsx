import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "Our Ventures",
  description:
    "Explore the ventures and initiatives developed within the Undergraduate HUB ecosystem.",
  alternates: { canonical: "/ventures" },
};

export default function VenturesPage() {
  return (
    <RoutePlaceholder
      description="Different ventures, one shared vision."
      eyebrow="Our Portfolio"
      title="Our Ventures"
    />
  );
}
