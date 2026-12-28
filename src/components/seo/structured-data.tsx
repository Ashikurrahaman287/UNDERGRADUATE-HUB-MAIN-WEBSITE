import { structuredData } from "@/lib/site";

const serializedStructuredData = JSON.stringify(structuredData).replace(/</g, "\\u003c");

export function StructuredData() {
  return (
    <script
      dangerouslySetInnerHTML={{ __html: serializedStructuredData }}
      type="application/ld+json"
    />
  );
}
