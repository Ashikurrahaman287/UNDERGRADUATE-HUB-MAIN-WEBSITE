import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "Insights",
  description: "Company announcements and published insights from Undergraduate HUB.",
  alternates: { canonical: "/insights" },
  robots: { index: false, follow: true },
};

export default function InsightsPage() {
  return (
    <RoutePlaceholder
      description="Company announcements and published insights."
      eyebrow="Insights"
      title="Ideas, Perspectives, and Updates."
    />
  );
}
