# SEO_AND_METADATA.md

## 1. Purpose

Define a consistent SEO strategy for the Undergraduate HUB corporate website.

The website should communicate the organization's identity clearly to search engines, establish brand credibility, and make its ventures and ecosystem discoverable.

SEO implementation must be technically sound, content-driven, and maintainable.

---

## 2. SEO Objectives

Primary objectives:

1. Establish Undergraduate HUB as an independent venture group.
2. Improve branded search visibility.
3. Clearly communicate the company's business identity.
4. Make operating ventures discoverable.
5. Provide search engines with accurate company and partner information.
6. Improve social sharing previews.
7. Maintain strong technical SEO foundations.

Do not use misleading claims or keyword stuffing to increase rankings.

---

## 3. Primary Website Information

| Property | Value |
|---|---|
| Brand | Undergraduate HUB |
| Website | https://undergraduatehub.com/ |
| Founded | 2026 |
| Headquarters | Dhaka, Bangladesh |
| Primary tagline | Building What Comes Next. |
| Brand philosophy | Ideas into Businesses. Opportunities into Impact. |
| Organization type | Independent venture group / brand |

The website must consistently communicate that Undergraduate HUB builds businesses, platforms, and experiences for the next generation.

---

## 4. Page-Level SEO Strategy

Each public page must have a unique title and meta description.

### Homepage `/`

**Title:**

Undergraduate HUB | Building What Comes Next

**Meta Description:**

Undergraduate HUB is an independent venture group building businesses, platforms, and experiences for the next generation.

**Primary keyword themes:**
- Undergraduate HUB.
- Undergraduate HUB Bangladesh.
- Venture group.
- Building businesses and platforms.

### About `/about`

**Title:**

About Us | Undergraduate HUB

**Meta Description:**

Discover the vision, philosophy, founders, and approach behind Undergraduate HUB, an independent venture group based in Bangladesh.

**Keyword themes:**
- About Undergraduate HUB.
- Undergraduate HUB company.
- Independent venture group.
- Business innovation.

### Ventures `/ventures`

**Title:**

Our Ventures | Undergraduate HUB

**Meta Description:**

Explore the businesses, platforms, and initiatives developed within the Undergraduate HUB ecosystem.

**Keyword themes:**
- Undergraduate HUB ventures.
- Student-focused platforms.
- Education technology.
- Digital platforms.

### Ecosystem `/ecosystem`

**Title:**

Our Ecosystem Partners | Undergraduate HUB

**Meta Description:**

Meet the independent organizations collaborating within the Undergraduate HUB ecosystem across technology, research, innovation, and investment.

**Keyword themes:**
- Undergraduate HUB ecosystem.
- SPUDBLOCKS.
- SAGA LAB.
- AGT VENTURE.

### Insights `/insights`

**Title:**

Insights | Undergraduate HUB

**Meta Description:**

Explore ideas, perspectives, updates, and developments from Undergraduate HUB.

Only index this page when meaningful public content is available.

### Contact `/contact`

**Title:**

Contact Us | Undergraduate HUB

**Meta Description:**

Connect with Undergraduate HUB for business inquiries, partnerships, collaborations, and general communication.

---

## 5. Metadata Implementation

Use the Next.js Metadata API.

Recommended implementation:

```ts
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Undergraduate HUB | Building What Comes Next",
    template: "%s | Undergraduate HUB",
  },
  description:
    "An independent venture group building businesses, platforms, and experiences for the next generation.",
  metadataBase: new URL("https://undergraduatehub.com"),
  openGraph: {
    type: "website",
    siteName: "Undergraduate HUB",
    title: "Undergraduate HUB | Building What Comes Next",
    description:
      "An independent venture group building businesses, platforms, and experiences for the next generation.",
    url: "https://undergraduatehub.com",
  },
};
```

Requirements:

- Use unique metadata for each page.
- Avoid duplicate titles.
- Keep descriptions natural and relevant.
- Set canonical URLs where appropriate.
- Do not use misleading metadata.
- Centralize reusable metadata configuration.

---

## 6. Open Graph and Social Sharing

Every important public page should support social sharing previews.

Implemented default image:

`/images/og/undergraduate-hub-og.png`

Required dimensions:

`1200 × 630 pixels`

The default image should include:

- Undergraduate HUB branding.
- Official logo.
- Brand tagline.
- Minimal premium design.
- Appropriate contrast and spacing.

Use the same verified social preview across the six public routes unless a genuinely better approved page-specific image exists.

Twitter/X uses a `summary_large_image` card with the same verified image. Do not add a fake creator handle.

Do not generate broken or empty social image references.

---

## 7. Search Engine Indexing

The following pages should generally be indexable:

- `/`
- `/about`
- `/ventures`
- `/ecosystem`
- `/contact`

The `/insights` page should be indexable when it contains meaningful published content.

Exclude:

- Internal development routes.
- Preview-only pages.
- Unfinished private content.
- Test pages.
- Duplicate pages.
- Unintended query-parameter variations.

Do not accidentally block the entire website through `robots.txt` or page-level metadata.

---

## 8. Sitemap

Implement a dynamic or statically generated XML sitemap using the Next.js-supported approach.

Expected sitemap URL:

`https://undergraduatehub.com/sitemap.xml`

Include canonical public pages.

Requirements:

- Use absolute canonical URLs.
- Exclude private and non-indexable routes.
- Update the sitemap when new public pages are added.
- Do not include broken URLs.
- Avoid fabricated last-modified dates.

---

## 9. Robots.txt

Expected URL:

`https://undergraduatehub.com/robots.txt`

Allow search engine crawlers to access public website content.

Include the sitemap reference.

Example:

```txt
User-agent: *
Allow: /

Sitemap: https://undergraduatehub.com/sitemap.xml
```

Add exclusions only when justified by the actual route structure.

---

## 10. Structured Data

Use JSON-LD structured data when it accurately describes the page.

Potential schemas:

- Organization.
- WebSite.
- BreadcrumbList.
- Article, for genuine published articles.

### Organization

Use an Organization schema for Undergraduate HUB.

Potential properties:

- Name.
- URL.
- Logo.
- Founding date.
- Address locality and country.
- Official social profiles, when confirmed.

Do not invent:
- Street addresses.
- Telephone numbers.
- Employee counts.
- Revenue.
- Ratings.
- Awards.
- Legal registration details.

Do not claim a more specific legal organization type without confirmation.

### WebSite

Use a WebSite schema to identify the official website.

The implemented Organization and WebSite schemas are server-rendered as one `@graph` JSON-LD block. The Organization uses only the confirmed name, URL, founding date, locality/country address, description, official logo, and approved public profile URLs. The WebSite references the Organization as its publisher.

Do not add SearchAction without a verified public search feature.

### BreadcrumbList

Use breadcrumbs on relevant internal pages where they improve navigation and context.

### Article

Use Article structured data only for genuine published articles with accurate author and publication information.

---

## 11. Image SEO

Every meaningful image should have appropriate alternative text.

Requirements:

- Descriptive filenames.
- Appropriate image dimensions.
- Modern image formats where supported.
- Optimized file sizes.
- Explicit image dimensions where practical.
- No keyword stuffing in alt text.
- Empty alt text for purely decorative images.

Example:

`undergraduate-hub-venture-portfolio.webp`

Avoid generic filenames such as:

`image1.png`

---

## 12. Internal Linking

Build a logical internal linking structure.

Examples:

- Homepage → About.
- Homepage → Ventures.
- Homepage → Ecosystem.
- Ventures → Individual venture websites.
- Ecosystem → Official partner websites.
- Insights → Relevant public pages.
- Footer → All important public routes.

Use meaningful anchor text.

Do not create unnecessary links solely to manipulate rankings.

External venture and partner links must point to their confirmed official URLs.

---

## 13. Performance and Technical SEO

SEO implementation must support:

- Fast page loading.
- Mobile-friendly layouts.
- Responsive images.
- Server-rendered public content where appropriate.
- Stable layouts.
- Accessible navigation.
- Clean URL structures.
- Correct HTTP status codes.
- Proper redirects when routes change.

Avoid:

- Unnecessary JavaScript.
- Broken internal links.
- Duplicate content.
- Redirect chains.
- Missing page titles.
- Multiple conflicting canonical tags.
- Accidental `noindex` directives.

---

## 14. Search Console and Analytics

Prepare the website for integration with:

- Google Search Console.
- Google Analytics, if approved.
- Bing Webmaster Tools.

Do not invent verification tokens or measurement IDs.

Do not introduce unnecessary tracking scripts or collect personal information without authorization.

---

## 15. SEO Validation Checklist

Before considering SEO implementation complete, verify:

- [ ] Every public page has a unique title.
- [ ] Every important page has a meaningful meta description.
- [ ] Canonical URLs are correct.
- [ ] Open Graph metadata is present.
- [ ] Social sharing images load correctly.
- [ ] Sitemap is accessible.
- [ ] Robots.txt is accessible.
- [ ] Public pages are indexable.
- [ ] Private and test routes are excluded.
- [ ] Structured data contains accurate information.
- [ ] Images have appropriate alternative text.
- [ ] Internal links work.
- [ ] Mobile usability is acceptable.
- [ ] No accidental duplicate metadata exists.

Copilot should autonomously run all available local validation checks and report any checks requiring external access.

---

## 16. Autopilot SEO Maintenance

Whenever Copilot creates or modifies a public page, it must review the relevant SEO requirements.

Whenever a venture is added or updated, it must verify:

- Correct name.
- Correct official URL.
- Accurate description.
- Correct operating status.
- Relevant metadata.

Whenever a route is added, removed, or renamed, review:

- Sitemap.
- Canonical URL.
- Internal links.
- Redirect requirements.
- Indexing rules.

Do not wait for a separate SEO task to address basic SEO requirements associated with an assigned implementation.

---

## 17. Final Principle

**Build for people first. Make the website understandable to search engines. Keep every public claim accurate.**

SEO should strengthen the credibility and discoverability of Undergraduate HUB without compromising the user experience or brand identity.
