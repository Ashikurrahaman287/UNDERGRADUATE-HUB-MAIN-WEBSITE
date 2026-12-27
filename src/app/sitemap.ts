import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://undergraduatehub.com",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://undergraduatehub.com/about",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://undergraduatehub.com/ventures",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://undergraduatehub.com/ecosystem",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://undergraduatehub.com/contact",
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
