# CONTENT_DATA_SCHEMA.md

## 1. Purpose

This document establishes the content data architecture for the Undergraduate HUB website.

All repeatable website content should be maintained in centralized, structured TypeScript files rather than duplicated across page components.

This approach ensures:

- Consistent information across the website.
- Easier content updates.
- Reusable components.
- Better maintainability.
- Fewer accidental content inconsistencies.
- Easier expansion as new ventures launch.

---

## 2. Core Principles

1. Keep content separate from presentation.
2. Use TypeScript for structured content.
3. Avoid duplicating the same information across pages.
4. Use one source of truth for each content category.
5. Keep content structures simple.
6. Make optional fields genuinely optional.
7. Never invent missing company or venture information.
8. Preserve existing content and functionality when updating data.

---

## 3. Recommended Directory Structure

```text
src/
├── content/
│   ├── site.ts
│   ├── navigation.ts
│   ├── company.ts
│   ├── ventures.ts
│   ├── ecosystem.ts
│   ├── homepage.ts
│   ├── insights.ts
│   └── contact.ts
│
├── types/
│   ├── site.ts
│   ├── venture.ts
│   ├── partner.ts
│   └── content.ts
│
├── components/
└── app/
```

Copilot must inspect the existing repository before creating these files. If equivalent structures already exist, extend them rather than duplicating them.

---

## 4. Site Configuration

File: `src/content/site.ts`

Store global website information:

- Company name.
- Website URL.
- Brand tagline.
- Supporting statement.
- Default SEO information.
- Social links.
- Contact email.

Example:

```ts
export const siteConfig = {
  name: "Undergraduate HUB",
  url: "https://undergraduatehub.com",
  tagline: "Building What Comes Next.",
  statement: "Ideas into Businesses. Opportunities into Impact.",
  contactEmail: "support@undergraduatehub.com",
};
```

Do not assume that a placeholder contact email is the official corporate contact until confirmed.

---

## 5. Navigation Schema

File: `src/content/navigation.ts`

Navigation must be centrally managed.

Example:

```ts
export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Ventures", href: "/ventures" },
  { label: "Our Ecosystem", href: "/ecosystem" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
```

Requirements:

- Use consistent labels.
- Use valid internal routes.
- Do not duplicate navigation arrays across components.
- Keep mobile and desktop navigation synchronized.
- Highlight the active page appropriately.

---

## 6. Venture Portfolio Schema

File: `src/content/ventures.ts`

The venture portfolio is a central content source.

Each venture should support:

| Field | Type | Required |
|---|---|---|
| id | string | Yes |
| name | string | Yes |
| slug | string | Yes |
| description | string | Yes |
| category | string | Yes |
| status | string | Yes |
| website | string | No |
| featured | boolean | No |
| logo | string | No |
| coverImage | string | No |
| launchYear | number | No |
| displayOrder | number | No |

Recommended status values:

```ts
type VentureStatus =
  | "operating"
  | "in-development"
  | "upcoming";
```

Example structure:

```ts
export const ventures = [
  {
    id: "undergraduate-hub-library",
    name: "Undergraduate HUB Library",
    slug: "library",
    description: "A physical hardcover book rental platform.",
    category: "Education Technology",
    status: "operating",
    website: "https://library.undergraduatehub.com/",
    featured: true,
    displayOrder: 1,
  },
];
```

### Confirmed Portfolio Records

Maintain these ventures and their confirmed statuses:

**Operating**
1. Undergraduate HUB Library.
2. Undergraduate HUB Journal.
3. UH Cover Studio.

**In Development**
4. Undergraduate HUB E-Sports.

**Upcoming — Planned 2027**
5. Undergraduate Driving School.
6. Undergraduate TOUR HUB.
7. Undergraduate SHOP.

Do not change these statuses without updated confirmation.

### Portfolio Display Rules

- Show status clearly.
- Use display order for consistent presentation.
- Use the official website link when available.
- Do not display empty image placeholders as broken images.
- Keep venture cards visually consistent.
- Do not treat upcoming initiatives as currently available services.

---

## 7. Ecosystem Partner Schema

File: `src/content/ecosystem.ts`

Each ecosystem organization should support:

| Field | Type | Required |
|---|---|---|
| id | string | Yes |
| name | string | Yes |
| role | string | Yes |
| description | string | Yes |
| website | string | Yes |
| logo | string | No |
| displayOrder | number | No |

Example:

```ts
export const ecosystemPartners = [
  {
    id: "spudblocks",
    name: "SPUDBLOCKS",
    role: "Technology and Development Partner",
    description: "Provides technology and development collaboration.",
    website: "https://spudblocks.com/",
    displayOrder: 1,
  },
  {
    id: "saga-lab",
    name: "SAGA LAB",
    role: "Research and Innovation Partner",
    description: "Focuses on research, AI, and innovation.",
    website: "https://saga-lab.spudblocks.com/",
    displayOrder: 2,
  },
  {
    id: "agt-venture",
    name: "AGT VENTURE",
    role: "Parent / Backing Organization",
    description: "Provides investment backing and maintains investments.",
    website: "https://agt-venture.spudblocks.com/",
    displayOrder: 3,
  },
];
```

### Relationship Rules

The organizations are independent organizations collaborating within the ecosystem.

Do not automatically represent all partners as subsidiaries or legally owned companies.

Do not alter the confirmed roles.

---

## 8. Company Profile Schema

File: `src/content/company.ts`

Centralize:

- Company name.
- Founded year.
- Headquarters city and country.
- Company description.
- Mission.
- Vision.
- Philosophy.
- Core values.
- Company approach.
- Founder names.

Example:

```ts
export const companyProfile = {
  name: "Undergraduate HUB",
  founded: 2026,
  headquarters: "Dhaka, Bangladesh",
  tagline: "Building What Comes Next.",
  philosophy: "Ideas into Businesses. Opportunities into Impact.",
  founders: [
    "Ashikur Rahaman",
    "Jannatul Fardusi",
  ],
};
```

Keep unconfirmed founder biographies and detailed founding history out of the public content until approved.

---

## 9. Homepage Content Schema

File: `src/content/homepage.ts`

The homepage should use structured data for repeatable sections.

Recommended sections:

1. Hero.
2. Company introduction.
3. Featured ventures.
4. Ecosystem partners.
5. Philosophy.
6. Approach and journey.
7. Future ventures.
8. Contact CTA.

Example:

```ts
export const homepageContent = {
  hero: {
    eyebrow: "INDEPENDENT VENTURE GROUP",
    title: "Building What Comes Next.",
    description:
      "An independent venture group building businesses, platforms and experiences for the next generation.",
    cta: {
      label: "Explore Our Ventures",
      href: "/ventures",
    },
  },
};
```

Do not hardcode the same hero content in multiple components.

---

## 10. Insights Schema

File: `src/content/insights.ts`

Insights should support:

- id.
- title.
- slug.
- excerpt.
- category.
- publication date.
- cover image.
- author.
- external article URL, when applicable.

Only display published content.

Do not invent articles, authors, publication dates, or editorial claims.

If no published content exists, use a deliberate empty state rather than fabricated posts.

---

## 11. Contact Schema

File: `src/content/contact.ts`

Centralize:

- Official contact email.
- Social media links.
- Contact CTA text.
- Any confirmed business inquiry channels.

Do not invent phone numbers, office addresses, or social media URLs.

Do not expose private contact information.

---

## 12. TypeScript Type Definitions

Use shared types where appropriate.

Example:

```ts
export type VentureStatus =
  | "operating"
  | "in-development"
  | "upcoming";

export interface Venture {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  status: VentureStatus;
  website?: string;
  featured?: boolean;
  logo?: string;
  coverImage?: string;
  launchYear?: number;
  displayOrder?: number;
}

export interface EcosystemPartner {
  id: string;
  name: string;
  role: string;
  description: string;
  website: string;
  logo?: string;
  displayOrder?: number;
}
```

Avoid defining duplicate interfaces in individual components.

---

## 13. Data Validation Rules

Copilot should validate structured content when creating or updating records.

Check:

- Unique IDs.
- Unique slugs where applicable.
- Valid URLs.
- Supported status values.
- Required fields.
- Valid display order.
- No accidental duplicate records.

Use lightweight validation. Do not add a validation dependency unless the project genuinely needs it.

---

## 14. Component Integration

Components should receive content through props.

Example:

```tsx
<VentureCard venture={venture} />
```

Avoid:

```tsx
function VentureCard() {
  const name = "Undergraduate HUB Library";
  const description = "A book rental platform.";
}
```

The second pattern unnecessarily couples content to presentation.

Reusable components should work with different records without requiring component-specific hardcoded content.

---

## 15. Content Update Workflow

When the user requests a content update:

1. Identify the relevant source-of-truth file.
2. Update the structured data.
3. Check all components using that data.
4. Verify that no duplicate hardcoded content remains.
5. Validate the affected pages.
6. Report the change.

When adding a new venture or partner, update the relevant centralized data file rather than manually duplicating content across pages.

---

## 16. Autopilot Rules for Content Management

Copilot must independently:

- Maintain consistent content structures.
- Update affected references when a record changes.
- Preserve display order.
- Handle optional fields safely.
- Prevent broken links and images where possible.
- Keep operating and upcoming statuses distinct.
- Avoid unsupported factual claims.

If a business fact is missing, do not fabricate it. Use an appropriate placeholder or ask for confirmation.

---

## 17. Final Principle

**One source of truth. Multiple consistent presentations.**

Content should be structured, reusable, accurate, and easy to maintain.

Copilot should manage ordinary content architecture and updates autonomously while protecting confirmed company information.
