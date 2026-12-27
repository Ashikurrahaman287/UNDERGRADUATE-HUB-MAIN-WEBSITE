# Vercel Public Asset Diagnostic Report

## Reported Issue

Images and screenshots stored in the project asset directory appeared locally but were reported missing after deployment to Vercel.

## Root Cause Established

The repository tracked the asset directory as `Public/` with an uppercase `P`. Next.js expects the public directory to be named exactly `public/` with a lowercase `p`.

The Windows workspace is case-insensitive, so `Public/` and `public/` appeared to resolve to the same directory. This hid the mismatch during local development. A Linux Vercel checkout preserves the tracked uppercase name, so Next.js did not receive the expected lowercase `public/` directory and the browser URLs were not served from the public asset layer.

## Corrective Action

The tracked directory was renamed through a temporary Git name to preserve every asset:

- `Public/` -> `public/`

Git now tracks all 34 files under lowercase `public/`. No asset content was altered, compressed, recolored, renamed, or deleted.

## Affected Browser URLs

The following root-relative URLs were affected by the tracked directory casing mismatch:

- `/Ventures/Library/library.undergraduatehub.com-2026-12-27-1245.webp`
- `/Ventures/Library/Logo.png`
- `/Ventures/Journal/journal.undergraduatehub.com-2026-12-27-1246.webp`
- `/Ventures/Journal/Logo.png`
- `/Ventures/Cover-Studio/cover-gen.undergraduatehub.com-2026-12-27-1251.webp`
- `/Ventures/Cover-Studio/Logo.png`
- `/Ventures/E-Sports/e-sports.undergraduatehub.com-2026-12-27-1253.webp`
- `/Ventures/E-Sports/logo.png`
- `/Ecosystem/spudblocks..png`
- `/Ecosystem/saga-logo.png`
- `/Ecosystem/AGT Venture.png`
- `/images/brand/White UH Monogram Emblem.png`

All twelve URLs returned HTTP 200 from the final local production server after the fix.

## Case-Sensitivity Findings

- Git tracked `Public/` assets.
- Source references used lowercase browser paths beginning with `/`.
- Windows accepted the mismatch because its filesystem is case-insensitive.
- Vercel's Linux environment preserves the tracked uppercase directory name.
- The source references and tracked directory casing now match exactly.
- No browser URL includes `/public/`.

## Complete Public Asset Inventory

All 34 files were readable from disk. WebP files were decoded successfully by the browser and Next.js Image optimizer; Windows System.Drawing could not decode WebP, so browser decode evidence is used for those files.

| Asset path | Bytes | Type | Dimensions / validation |
|---|---:|---|---|
| `public/Company/Ashik.png` | 1,747,316 | PNG | 1254x1254 |
| `public/Company/Jannat.jfif` | 32,758 | JFIF | 680x680 |
| `public/Ecosystem/AGT Venture.png` | 210,054 | PNG | 1254x1254 |
| `public/Ecosystem/saga-logo.png` | 673,408 | PNG | 1254x1254 |
| `public/Ecosystem/spudblocks..png` | 264,297 | PNG | 5010x5009 |
| `public/images/Bold Black U-H Heraldic Monogram.png` | 259,959 | PNG | 1254x1254 |
| `public/images/brand/Bold Black U-H Heraldic Monogram.png` | 259,959 | PNG | 1254x1254 |
| `public/images/brand/Logo-Main-Nevy-Blue.png` | 558,798 | PNG | 1254x1254 |
| `public/images/brand/White UH Monogram Emblem.png` | 569,067 | PNG | 1254x1254 |
| `public/images/company/Ashik.png` | 1,747,316 | PNG | 1254x1254 |
| `public/images/company/Jannat.jfif` | 32,758 | JFIF | 680x680 |
| `public/images/ecosystem/AGT Venture.png` | 210,054 | PNG | 1254x1254 |
| `public/images/ecosystem/saga-logo.png` | 673,408 | PNG | 1254x1254 |
| `public/images/ecosystem/spudblocks..png` | 264,297 | PNG | 5010x5009 |
| `public/images/Logo-Main-Nevy-Blue.png` | 558,798 | PNG | 1254x1254 |
| `public/images/og/Bold Black U-H Heraldic Monogram.png` | 259,959 | PNG | 1254x1254 |
| `public/images/ventures/cover-studio/cover-gen.undergraduatehub.com-2026-12-27-1251.webp` | 67,752 | WebP | Browser decoded |
| `public/images/ventures/cover-studio/Logo.png` | 558,798 | PNG | 1254x1254 |
| `public/images/ventures/esports/e-sports.undergraduatehub.com-2026-12-27-1253.webp` | 378,302 | WebP | Browser decoded |
| `public/images/ventures/esports/logo.png` | 2,066,482 | PNG | 1254x1254 |
| `public/images/ventures/journal/journal.undergraduatehub.com-2026-12-27-1246.webp` | 247,482 | WebP | Browser decoded |
| `public/images/ventures/journal/Logo.png` | 558,798 | PNG | 1254x1254 |
| `public/images/ventures/library/library.undergraduatehub.com-2026-12-27-1245.webp` | 832,456 | WebP | Browser decoded |
| `public/images/ventures/library/Logo.png` | 558,798 | PNG | 1254x1254 |
| `public/images/White UH Monogram Emblem.png` | 569,067 | PNG | 1254x1254 |
| `public/og/Bold Black U-H Heraldic Monogram.png` | 259,959 | PNG | 1254x1254 |
| `public/Ventures/Cover-Studio/cover-gen.undergraduatehub.com-2026-12-27-1251.webp` | 67,752 | WebP | Browser decoded |
| `public/Ventures/Cover-Studio/Logo.png` | 558,798 | PNG | 1254x1254 |
| `public/Ventures/E-Sports/e-sports.undergraduatehub.com-2026-12-27-1253.webp` | 378,302 | WebP | Browser decoded |
| `public/Ventures/E-Sports/logo.png` | 2,066,482 | PNG | 1254x1254 |
| `public/Ventures/Journal/journal.undergraduatehub.com-2026-12-27-1246.webp` | 247,482 | WebP | Browser decoded |
| `public/Ventures/Journal/Logo.png` | 558,798 | PNG | 1254x1254 |
| `public/Ventures/Library/library.undergraduatehub.com-2026-12-27-1245.webp` | 832,456 | WebP | Browser decoded |
| `public/Ventures/Library/Logo.png` | 558,798 | PNG | 1254x1254 |

## Build-Output Verification

- `npm run build` completed successfully.
- The build statically generated all 10 routes, including `/robots.txt` and `/sitemap.xml`.
- Next.js public assets are not copied into `.next` as static bundle files; the production server reads them from the lowercase `public/` directory.
- The final `next start` production server served every affected direct URL with HTTP 200.
- `next/image` optimizer URLs for the affected screenshots and logos also returned HTTP 200.
- All rendered page images loaded with nonzero natural dimensions after scrolling through the page.

## Network and HTTP Findings

Direct production URLs:

- 12 affected URLs: HTTP 200.
- Content types: `image/webp` or `image/png`.
- No 404, 403, or 5xx response was found for the affected assets.
- No browser request used `/public/`.
- No console or page errors were observed during the production route sweep.

## Exact Corrections Made

- Renamed the tracked `Public/` directory to `public/` with Git.
- Preserved all 34 files without content changes.
- Added `robots.ts` and `sitemap.ts` for production SEO discovery.
- Kept `/insights` excluded from indexing because the repository contains no verified published articles.

No Next.js image host configuration was changed. No broad host allowance was added.

## Assets Remaining Unverified

- The live Vercel deployment was not inspected because this task did not provide production credentials or read-only Vercel access.
- The 22 duplicate/original assets under `public/images/` and `public/og/` are readable but are not referenced by current source code.
- No external live-domain asset request was performed.

## Live Vercel Boundary

The live Vercel deployment was not inspected or changed. The fix is proven using a clean production build and local `next start` server, not by a live deployment.

## Post-Deployment Verification Checklist

After the next authorized deployment:

1. Open `https://undergraduatehub.com/robots.txt` and confirm HTTP 200.
2. Open `https://undergraduatehub.com/sitemap.xml` and confirm HTTP 200.
3. Open each of the twelve affected asset URLs listed above and confirm HTTP 200 with the expected `image/*` content type.
4. Open `/`, `/about`, `/ventures`, `/ecosystem`, `/insights`, and `/contact`.
5. Scroll each page fully and confirm no broken images or browser console errors.
6. Confirm `/insights` returns `noindex, follow` until verified editorial content exists.
7. Confirm the production deploy contains lowercase `public/` assets in the repository commit.
