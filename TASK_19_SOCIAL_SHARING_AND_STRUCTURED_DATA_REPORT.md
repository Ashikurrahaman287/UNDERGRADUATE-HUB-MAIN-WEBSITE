# Task 19 - Social Sharing and Structured Data Report

## Summary

Task 19 added the missing brand-level social sharing and machine-readable identity implementation.

Completed work:

- Created a premium 1200 × 630 Undergraduate HUB Open Graph image.
- Added a reusable default Open Graph and Twitter/X social image configuration.
- Added the social image to all six public routes.
- Added absolute canonical and Open Graph URLs to all public routes.
- Created favicon, 512px app icon, and 180px Apple touch icon assets using the approved UH monogram.
- Added server-rendered Organization and WebSite JSON-LD.
- Added the user-provided public profile URLs as `sameAs` values.
- Added and verified `robots.txt` and `sitemap.xml` behavior.
- Preserved `/insights` as `noindex, follow` and outside the sitemap because it contains no verified published articles.

## Files Created

- `public/images/og/undergraduate-hub-og.png`
- `src/app/icon.png`
- `src/app/apple-icon.png`
- `src/app/favicon.ico`
- `src/lib/site.ts`
- `src/components/seo/structured-data.tsx`
- `scripts/task19-create-brand-assets.py`
- `qa/screenshots/task-19/undergraduate-hub-og-full.png`
- `qa/screenshots/task-19/undergraduate-hub-og-reduced.png`
- `qa/screenshots/task-19/app-icon-512.png`
- `qa/screenshots/task-19/apple-icon-180.png`
- `qa/screenshots/task-19/favicon-32.png`
- `TASK_19_SOCIAL_SHARING_AND_STRUCTURED_DATA_REPORT.md`

## Files Modified

- `src/app/layout.tsx`
- `src/app/about/page.tsx`
- `src/app/ventures/page.tsx`
- `src/app/ecosystem/page.tsx`
- `src/app/insights/page.tsx`
- `src/app/contact/page.tsx`
- `SEO_AND_METADATA.md`

## Social Preview Design

Asset:

- `public/images/og/undergraduate-hub-og.png`
- Exact dimensions: 1200 × 630 px
- Format: PNG
- MIME type: `image/png`
- File size: 164,292 bytes

Design:

- Deep black/deep-navy background.
- Restrained cobalt glow and fine editorial rules.
- Approved white UH monogram on the right.
- Main line: `Building What Comes Next.`
- Supporting description: `An independent venture group building businesses, platforms and experiences for the next generation.`
- Clear safe spacing and strong contrast.
- No partner logos, stock photography, AI people, fake statistics, or copied reference artwork.

The full-size image and a 600 × 315 reduced preview were visually inspected. Text remains legible and the monogram remains distinct at reduced size.

## Icon Assets

- `src/app/icon.png` - 512 × 512 PNG, 69,170 bytes
- `src/app/apple-icon.png` - 180 × 180 PNG, 9,064 bytes
- `src/app/favicon.ico` - 48px ICO containing 16, 32, and 48px sizes, 3,296 bytes

All icons use the approved white UH monogram on a deep-black background. The mark retains its source proportions and remains legible at favicon size.

Next.js Metadata API conventions recognize the app icon files automatically. No manifest or service worker was added.

## Open Graph and Twitter/X Metadata

The root metadata provides reusable default social metadata:

- Open Graph type: `website`
- Open Graph image: `https://undergraduatehub.com/images/og/undergraduate-hub-og.png`
- Open Graph width: `1200`
- Open Graph height: `630`
- Open Graph MIME: `image/png`
- Open Graph alt: `Undergraduate HUB — Building What Comes Next.`
- Twitter card: `summary_large_image`
- Twitter image: the same verified social preview

No fake `creator` or social handle was added.

All six routes received the same verified social image:

| Route | Canonical | Open Graph image | Twitter image |
|---|---|---|---|
| `/` | `https://undergraduatehub.com` | Verified 1200 × 630 PNG | Verified |
| `/about` | `https://undergraduatehub.com/about` | Verified 1200 × 630 PNG | Verified |
| `/ventures` | `https://undergraduatehub.com/ventures` | Verified 1200 × 630 PNG | Verified |
| `/ecosystem` | `https://undergraduatehub.com/ecosystem` | Verified 1200 × 630 PNG | Verified |
| `/insights` | `https://undergraduatehub.com/insights` | Verified 1200 × 630 PNG | Verified |
| `/contact` | `https://undergraduatehub.com/contact` | Verified 1200 × 630 PNG | Verified |

Each route retained its existing unique title and description. `/insights` retains `noindex, follow`.

## Structured Data

A single server-rendered JSON-LD block is included in the root layout.

It contains one `@graph` with:

### Organization

- `@type`: `Organization`
- `@id`: `https://undergraduatehub.com/#organization`
- Name: Undergraduate HUB
- URL: `https://undergraduatehub.com`
- Founding date: `2026`
- Description: confirmed independent venture-group positioning
- Logo: `https://undergraduatehub.com/images/brand/White%20UH%20Monogram%20Emblem.png`
- Address locality: Dhaka
- Address country: Bangladesh
- `sameAs` values supplied by the owner:
  - Facebook
  - Instagram
  - X
  - LinkedIn
  - Crunchbase
  - Brandfetch

### WebSite

- `@type`: `WebSite`
- `@id`: `https://undergraduatehub.com/#website`
- URL: `https://undergraduatehub.com`
- Name: Undergraduate HUB
- Description: confirmed positioning
- Publisher: Organization `@id`

No SearchAction was added because no verified public search feature exists.

No Article, BreadcrumbList, ratings, awards, employee count, revenue, telephone, legal registration, or street address was added.

## Asset HTTP Verification

Local production server results:

| URL | Status | MIME | Bytes |
|---|---:|---|---:|
| `/images/og/undergraduate-hub-og.png` | 200 | `image/png` | 164,292 |
| `/favicon.ico` | 200 | `image/x-icon` | 3,296 |
| `/icon.png` | 200 | `image/png` | 69,170 |
| `/apple-icon.png` | 200 | `image/png` | 9,064 |

The rendered HTML emitted the following icon links:

- Favicon: `/favicon.ico?...`, 48 × 48
- App icon: `/icon.png?...`, 512 × 512
- Apple touch icon: `/apple-icon.png?...`, 180 × 180

## Browser Head Inspection

For all six routes, browser inspection confirmed:

- Correct absolute canonical URL.
- Correct unique page title.
- Correct Open Graph title and description.
- Correct absolute Open Graph URL.
- The verified 1200 × 630 PNG image.
- Correct OG image width, height, MIME type, and alt text.
- Twitter `summary_large_image` card.
- The same Twitter image URL.
- One JSON-LD script per route.
- Valid `Organization` and `WebSite` graph types.
- No duplicate conflicting metadata or JSON-LD block.
- `/insights` remains `noindex, follow`.

## Validation Results

Executed successfully:

- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `npm run validate`

The build generated 13 static routes, including:

- `/`
- `/about`
- `/ventures`
- `/ecosystem`
- `/insights`
- `/contact`
- `/icon.png`
- `/apple-icon.png`
- `/robots.txt`
- `/sitemap.xml`

## Screenshots

- `qa/screenshots/task-19/undergraduate-hub-og-full.png`
- `qa/screenshots/task-19/undergraduate-hub-og-reduced.png`
- `qa/screenshots/task-19/app-icon-512.png`
- `qa/screenshots/task-19/apple-icon-180.png`
- `qa/screenshots/task-19/favicon-32.png`

## Remaining Risks and Owner Actions

- The live domain was not deployed or inspected.
- DNS, Vercel settings, environment variables, and production hosting were not changed.
- After the next authorized deployment, verify the live Open Graph image, icon URLs, canonical tags, JSON-LD, and social-card preview.
- `/insights` should remain excluded from indexing until verified published editorial content exists.
- The social profile URLs are based on the owner-provided list and should be rechecked if any account URL changes.

## Git Safety

This task was completed without deployment, DNS changes, hosting changes, or Vercel setting changes.

The user explicitly authorized a Git commit and push. The verified Task 19 changes were committed and pushed to `origin/main` after validation.
