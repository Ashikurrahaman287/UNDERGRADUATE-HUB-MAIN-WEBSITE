import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "Our Ecosystem",
  description:
    "Meet the independent organizations collaborating within the Undergraduate HUB ecosystem.",
  alternates: { canonical: "/ecosystem" },
};

export default function EcosystemPage() {
  return (
    <RoutePlaceholder
      description="Independent organizations collaborating within the Undergraduate HUB ecosystem."
      eyebrow="Our Ecosystem"
      title="Independent Organizations. Shared Ambition."
    />
  );
}
