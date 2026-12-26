# WEBSITE_ARCHITECTURE.md

# Undergraduate HUB — Website Architecture

**Document:** 07  
**File:** `WEBSITE_ARCHITECTURE.md`  
**Status:** First Draft — Awaiting Review  
**Repository:** `UNDERGRADUATE-HUB-MAIN-WEBSITE`  
**Domain:** https://undergraduatehub.com/

---

# 1. Architecture Overview

## 1.1 Project Objective

Build a modern, responsive, high-performance corporate website for Undergraduate HUB.

The website will represent the organization as an independent venture group and provide a central place to discover its ventures, ecosystem partners, company information, and updates.

## 1.2 Architecture Principles

- Static-first architecture.
- Reusable components.
- Clear separation between content and presentation.
- Minimal dependencies.
- SEO-friendly rendering.
- Responsive design.
- Accessible interactions.
- Maintainable code structure.
- Production-ready deployment.
- No unnecessary backend complexity.

## 1.3 Initial Technical Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and routing |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| Vercel | Hosting and deployment |
| GitHub | Source control |
| ESLint | Code quality |

Use the latest stable, mutually compatible versions when implementation begins. Record actual installed versions in the project dependency files.

---

# 2. Website Sitemap

The website will initially contain six main pages.

| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Introduce Undergraduate HUB |
| About Us | `/about` | Company profile, mission, vision, founders |
| Our Ventures | `/ventures` | Portfolio of ventures |
| Our Ecosystem | `/ecosystem` | Ecosystem partner presentation |
| Insights | `/insights` | News, articles, announcements |
| Contact | `/contact` | Inquiries and collaboration |

## 2.1 Homepage

Route: `/`

Sections:

1. Header and navigation
2. Hero
3. Who We Are
4. Our Ventures
5. Upcoming Ventures
6. Our Approach
7. Ecosystem Partners
8. Our Philosophy
9. Closing CTA
10. Footer

## 2.2 About Us

Route: `/about`

Sections:

1. Page hero
2. Company introduction
3. Our story
4. Mission
5. Vision
6. Core values
7. Co-founders
8. Company information
9. Closing CTA

## 2.3 Our Ventures

Route: `/ventures`

Sections:

1. Page hero
2. Portfolio introduction
3. Venture status filters
4. Operating ventures
5. In-development ventures
6. Upcoming ventures
7. Closing CTA

Venture statuses must come from a single content source, not be independently hardcoded across pages.

## 2.4 Our Ecosystem

Route: `/ecosystem`

Sections:

1. Page hero
2. Ecosystem introduction
3. SPUDBLOCKS
4. SAGA LAB
5. AGT VENTURE
6. Collaboration statement
7. Closing CTA

## 2.5 Insights

Route: `/insights`

Sections:

1. Page hero
2. Insights introduction
3. Featured article, if available
4. Article listing, if available
5. Content categories, if needed
6. Closing CTA

Future article detail pages may use:

`/insights/[slug]`

Do not build a CMS or database until the publishing requirements justify it.

## 2.6 Contact

Route: `/contact`

Sections:

1. Page hero
2. Contact introduction
3. Contact information
4. Inquiry categories
5. Contact form
6. Social links
7. Footer

The form requires a verified submission service before production use.

---

# 3. Global Layout Architecture

Every page should share a consistent global structure.

## 3.1 Root Layout

The root layout manages:

- Global fonts
- Metadata defaults
- Global styles
- Navigation
- Footer
- Shared page background
- Global accessibility settings

## 3.2 Header

The header should be a reusable component.

Responsibilities:

- Display the official logo.
- Provide navigation links.
- Display the primary CTA.
- Support mobile navigation.
- Handle active page states.
- Support scroll-based visual changes.

The header must work without JavaScript where practical, with progressive enhancement for interactive behavior.

## 3.3 Footer

The footer should be shared across all pages.

Columns:

1. Brand
2. Navigation
3. Platforms
4. Ecosystem Partners
5. Social Media, where approved links are available

The footer must clearly distinguish operating platforms from upcoming ventures.

## 3.4 Shared CTA

Create a reusable CTA section for pages that need a closing contact or exploration prompt.

---

# 4. Reusable Component Architecture

Create components based on repeated visual or functional patterns.

## 4.1 Layout Components

- `Header`
- `Footer`
- `MainLayout`
- `Container`
- `Section`
- `PageHero`
- `SectionHeading`

## 4.2 Navigation Components

- `DesktopNavigation`
- `MobileNavigation`
- `NavigationLink`
- `HeaderCTA`

## 4.3 Content Components

- `VentureCard`
- `VentureGrid`
- `VentureStatus`
- `VentureFilter`
- `PartnerCard`
- `PartnerGrid`
- `FounderCard`
- `ArticleCard`
- `ArticleGrid`

## 4.4 UI Components

- `Button`
- `TextLink`
- `Badge`
- `Divider`
- `Icon`
- `ImageFrame`
- `CTASection`

## 4.5 Motion Components

- `FadeIn`
- `Reveal`
- `StaggerContainer`
- `StaggerItem`
- `PageTransition`, only if justified

Avoid creating components for elements that are used only once unless doing so improves readability or maintainability.

---

# 5. Recommended Project Folder Structure

Use the Next.js App Router.

```text
UNDERGRADUATE-HUB-MAIN-WEBSITE/
│
├── .github/
│   └── copilot-instructions.md
│
├── docs/
│   ├── PROJECT_OVERVIEW.md
│   ├── COMPANY_PROFILE.md
│   ├── VENTURE_PORTFOLIO.md
│   ├── ECOSYSTEM_PARTNERS.md
│   ├── WEBSITE_CONTENT.md
│   ├── DESIGN_SYSTEM.md
│   └── WEBSITE_ARCHITECTURE.md
│
├── public/
│   ├── assets/
│   │   ├── brand/
│   │   ├── founders/
│   │   ├── ventures/
│   │   ├── partners/
│   │   ├── hero/
│   │   ├── insights/
│   │   └── icons/
│   │
│   ├── favicon.ico
│   └── og-image.png
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx
│   │   │
│   │   ├── ventures/
│   │   │   └── page.tsx
│   │   │
│   │   ├── ecosystem/
│   │   │   └── page.tsx
│   │   │
│   │   ├── insights/
│   │   │   └── page.tsx
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   │
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   └── not-found.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── sections/
│   │   ├── ventures/
│   │   ├── ecosystem/
│   │   ├── insights/
│   │   ├── forms/
│   │   ├── ui/
│   │   └── motion/
│   │
│   ├── content/
│   │   ├── site.ts
│   │   ├── ventures.ts
│   │   ├── partners.ts
│   │   ├── founders.ts
│   │   └── insights.ts
│   │
│   ├── lib/
│   │   ├── metadata.ts
│   │   ├── navigation.ts
│   │   └── utils.ts
│   │
│   └── types/
│       ├── venture.ts
│       ├── partner.ts
│       └── content.ts
│
├── .env.example
├── .gitignore
├── AGENTS.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

This is the recommended structure. The actual project should only include files and folders needed by the implementation.

---

# 6. Content Management Architecture

## 6.1 Content-First Approach

Keep frequently updated website information in centralized TypeScript content files.

Avoid repeating venture names, descriptions, URLs, and statuses inside multiple page components.

## 6.2 Venture Data

`src/content/ventures.ts`

Each venture should support:

- `id`
- `name`
- `category`
- `status`
- `description`
- `url`
- `image`
- `featured`

Suggested status values:

- `operating`
- `in-development`
- `upcoming`

## 6.3 Partner Data

`src/content/partners.ts`

Each partner should support:

- `id`
- `name`
- `role`
- `description`
- `url`
- `logo`

## 6.4 Navigation Data

`src/lib/navigation.ts`

Centralize:

- Navigation labels
- Internal routes
- Footer navigation
- External platform links
- CTA destinations

## 6.5 Content Integrity

- Use confirmed information only.
- Keep statuses consistent with the portfolio document.
- Do not invent metrics or testimonials.
- Use official URLs.
- Mark missing content clearly during development.
- Do not publish placeholder text accidentally.

---

# 7. Routing & Navigation Rules

- Use clean, descriptive URLs.
- Use lowercase routes.
- Use Next.js App Router.
- Internal links should use the framework's navigation components.
- External links should point to verified official URLs.
- Provide a proper 404 page.
- Keep navigation labels consistent across desktop and mobile.
- Ensure every public page is reachable from the navigation or relevant internal links.

---

# 8. SEO Architecture

Every page should have:

- Unique title
- Unique meta description
- Canonical URL
- Open Graph metadata
- Social sharing image where available
- Semantic heading hierarchy

Technical SEO requirements:

- `robots.ts`
- `sitemap.ts`
- Descriptive image alt text
- Clean URLs
- Correct canonical domain
- No accidental indexing of development pages

Structured data may be added where appropriate and only for information that can be verified.

---

# 9. Performance Architecture

Prioritize:

- Static generation for pages that do not require dynamic data.
- Server Components by default.
- Client Components only for actual interactive functionality.
- Optimized images.
- Optimized font loading.
- Lazy loading for non-critical visual assets.
- Minimal third-party scripts.
- Lightweight animation.
- Avoiding unnecessary dependencies.

Do not introduce a database, authentication system, or CMS in the initial release without a clear requirement.

---

# 10. Contact Form Architecture

The contact page may use a server-side form integration.

Before implementation, select and configure a verified email or form provider.

Requirements:

- Server-side validation
- Required field validation
- Email format validation
- Spam protection
- Clear success and failure feedback
- No exposed private API keys
- No fake success states

The contact form must remain disabled or clearly marked as unavailable until the submission service is configured and tested.

---

# 11. Security Architecture

- Keep secrets in environment variables.
- Never commit API keys or private credentials.
- Validate user-submitted data on the server.
- Avoid unnecessary user data collection.
- Keep dependencies updated.
- Use secure external-link behavior where appropriate.
- Apply suitable security headers.
- Review third-party scripts before including them.

The initial website should remain largely static to reduce its attack surface.

---

# 12. Deployment Architecture

## 12.1 Source Control

Repository:

`Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE`

GitHub is the source of truth for the project.

## 12.2 Hosting

Platform: Vercel

Domain:

`undergraduatehub.com`

## 12.3 Deployment Workflow

1. Develop locally or in an approved development environment.
2. Run lint and build checks.
3. Push changes to a feature branch.
4. Review the changes.
5. Merge approved changes into the production branch.
6. Allow Vercel to deploy.
7. Verify the live website.

## 12.4 Production Safety

- Do not replace an existing production deployment without review.
- Verify environment variables before deployment.
- Check domain configuration.
- Review redirects and canonical URLs.
- Test important links after deployment.
- Keep a rollback path.

---

# 13. Testing Architecture

Test the website at:

- 360px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

Test:

- Navigation
- Mobile menu
- All internal routes
- External venture links
- Partner links
- Contact form
- Buttons and hover states
- Keyboard navigation
- Responsive layouts
- Image loading
- Metadata
- 404 page
- Production build

Also check for:

- Horizontal overflow
- Console errors
- Broken images
- Incorrect venture statuses
- Missing alt text
- Layout shifts
- Unused dependencies

---

# 14. Implementation Constraints

1. Do not create a backend unless required.
2. Do not add authentication.
3. Do not add a database for static corporate content.
4. Do not build an admin dashboard.
5. Do not add a CMS in the initial phase.
6. Do not duplicate content across pages.
7. Do not use unverified external assets.
8. Do not invent missing company information.
9. Do not modify other Undergraduate HUB platforms as part of this project.
10. Keep the website independent from the Library, Journal, and other venture application backends.

---

# 15. Future Expansion

The architecture should allow future additions without requiring a complete rebuild.

Potential future capabilities:

- Individual venture detail pages
- Insights article detail pages
- CMS integration
- Partnership inquiry workflow
- Career opportunities page
- Investor and strategic partner information
- Additional venture categories

These features are not part of the initial implementation unless separately approved.

---

# 16. Final Architecture Objective

The final architecture should provide a stable, scalable foundation for the Undergraduate HUB corporate website.

It should be:

- Easy to maintain
- Fast to load
- SEO-friendly
- Responsive
- Secure
- Content-driven
- Component-based
- Ready for future expansion

---

# 17. Document Status

**Document:** `WEBSITE_ARCHITECTURE.md`  
**Stage:** Stage 2 — Content & Documentation  
**Status:** First Draft — Awaiting Review and Approval

This document defines the technical structure to be followed during implementation. Any major architectural changes should be documented and reviewed before development.
