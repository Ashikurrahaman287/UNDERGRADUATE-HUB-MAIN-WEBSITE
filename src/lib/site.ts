export const siteUrl = "https://www.undergraduatehub.com";

export const siteDescription =
  "An independent venture group building businesses, platforms and experiences for the next generation.";

export const socialImageUrl = `${siteUrl}/images/og/undergraduate-hub-og.png`;

export const socialImageAlt =
  "Undergraduate HUB — Building What Comes Next.";

export const socialImage = {
  url: socialImageUrl,
  width: 1200,
  height: 630,
  alt: socialImageAlt,
  type: "image/png",
};

export const organizationSchema = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Undergraduate HUB",
  url: siteUrl,
  foundingDate: "2026",
  description: siteDescription,
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/images/brand/White%20UH%20Monogram%20Emblem.png`,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "Bangladesh",
  },
  sameAs: [
    "https://www.facebook.com/undergraduate.hub",
    "https://www.instagram.com/undergraduatehub_com",
    "https://x.com/undergra_hub",
    "https://www.linkedin.com/company/undergraduate-hub/posts/",
    "https://www.crunchbase.com/organization/undergraduatehub",
    "https://brandfetch.com/undergraduatehub.com",
  ],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Undergraduate HUB",
  description: siteDescription,
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, websiteSchema],
};
