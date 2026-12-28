# TASK 24 — Live Production Verification Report

## 1. Executive Summary

**Overall status: PASS WITH ISSUES**

Verification date: 2026-12-28 15:38:00 +06:00 (Bangladesh Standard Time)

Confirmed:

- Both apex and www domains now serve the Undergraduate HUB website through Vercel.
- The apex safely redirects to www over HTTPS.
- All six public routes return 200 OK.
- All required production assets, icons, robots, sitemap, logo, and footer social links are reachable.
- All routes and 36 route/viewport combinations passed overflow checks.
- No broken images or browser console errors were found.
- Mobile menu open/close and Escape behavior passed.
- Reduced-motion mode was detected and verified.
- Typecheck, lint, and production build passed.

One issue remains:

- Vercel redirects the canonical-facing traffic to `www.undergraduatehub.com`, but the source metadata and sitemap currently declare `https://undergraduatehub.com` as canonical.

## 2. Domain Redirect Verification

### Apex: https://undergraduatehub.com/

- HTTP → HTTPS: `308` to `https://undergraduatehub.com/`
- HTTPS apex: `308` to `https://www.undergraduatehub.com/`
- Final: `https://www.undergraduatehub.com/`
- Final status: `200 OK`
- Server: Vercel
- HSTS: `max-age=63072000`
- HTTPS certificate warning: none observed in browser or redirect checks

### www: https://www.undergraduatehub.com/

- Direct HTTPS: `200 OK`
- Final URL: `https://www.undergraduatehub.com/`
- Server: Vercel
- HSTS: `max-age=63072000`
- No redirect loop or third-party redirect observed

### HTTP variants

- `http://undergraduatehub.com/` redirects to HTTPS apex and then to www.
- `http://www.undergraduatehub.com/` redirects directly to HTTPS www.

## 3. Route-by-Route Production Status

| Route | Status | Final Host | Rendered | Notes |
|---|---|---|---|---|
| `/` | 200 OK | www | Yes | Logo, navigation, footer, and main content rendered |
| `/about` | 200 OK | www | Yes | Correct title and canonical metadata |
| `/ventures` | 200 OK | www | Yes | Correct title and canonical metadata |
| `/ecosystem` | 200 OK | www | Yes | Correct title and canonical metadata |
| `/insights` | 200 OK | www | Yes | `noindex, follow` confirmed |
| `/contact` | 200 OK | www | Yes | Correct title and canonical metadata |

No unexpected redirects, 404 responses, or route failures were found.

## 4. Viewport Visual QA

Tested widths:

- 360px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

Across all six routes:

- No horizontal overflow
- No broken images
- Header logo loaded
- Exactly six footer social links rendered
- Desktop and mobile layouts remained intact
- Mobile menu open state returned `aria-expanded="true"`
- Escape returned `aria-expanded="false"`
- Reduced-motion preference was detected
- No browser console errors found across route sweeps

## 5. Screenshots

All screenshots are stored under `qa/screenshots/task-24/`.

Full-page route captures:

- `home-{360,390,768,1024,1440,1920}px-full.png`
- `about-{360,390,768,1024,1440,1920}px-full.png`
- `ventures-{360,390,768,1024,1440,1920}px-full.png`
- `ecosystem-{360,390,768,1024,1440,1920}px-full.png`
- `insights-{360,390,768,1024,1440,1920}px-full.png`
- `contact-{360,390,768,1024,1440,1920}px-full.png`

Header/footer close-ups:

- Each route has 1440px header/footer close-ups.
- Each route has 390px header/footer close-ups.

Interaction captures:

- `home-390px-mobile-menu-open.png`
- `home-390px-mobile-menu-closed.png`
- `home-390px-reduced-motion.png`

Screenshot count: 63 production-browser captures.

## 6. Assets, Metadata, and SEO

Confirmed live responses:

- `/robots.txt`: 200 OK, `text/plain`
- `/sitemap.xml`: 200 OK, `application/xml`
- `/icon.png`: 200 OK
- `/apple-icon.png`: 200 OK
- Open Graph image: 200 OK
- Header monogram: 200 OK and loaded in browser

Confirmed metadata:

- Unique route titles render correctly.
- Canonical tags point to `https://undergraduatehub.com` on the source's five indexable route set.
- `/insights` renders `noindex, follow`.
- `/insights` is absent from the live sitemap.
- Open Graph and Twitter metadata are present.
- Organization and WebSite JSON-LD script data is present.
- Other public pages did not return the insights noindex directive.

Potential issue:

- Live routing canonicalizes to www, while metadata and sitemap canonicalize to apex.
- This should be resolved by explicitly choosing the primary hostname and aligning Vercel redirect, canonical tags, sitemap, robots, Open Graph URLs, and structured data.

## 7. Social and External Link Verification

The footer rendered exactly six profile links:

- Facebook: `https://www.facebook.com/undergraduate.hub`
- Instagram: `https://www.instagram.com/undergraduatehub_com`
- X: `https://x.com/undergra_hub`
- LinkedIn: `https://www.linkedin.com/company/undergraduate-hub/posts/`
- Crunchbase: `https://www.crunchbase.com/organization/undergraduatehub`
- Brandfetch: `https://brandfetch.com/undergraduatehub.com`

Each link used `_blank` and `noopener noreferrer` in the production page.

## 8. Security and Operational Observations

- HTTPS was active and no certificate warning was observed in browser checks.
- HSTS is active with `max-age=63072000`.
- Public responses were served by Vercel.
- Cache-control for HTML was `public, max-age=0, must-revalidate`.
- No exposed secrets or private environment values were found in rendered browser evidence.
- No unexpected scripts or third-party redirects were observed during route testing.
- No debug/admin route was exposed through the tested public navigation.

## 9. Repository and Deployment Consistency

Local/remote repository state:

- Branch: `main`
- Local and remote commit: `62a4719e809a3e7e054482d762ab7236113efccd`
- Subject: `Task 23: document production deployment readiness`
- Worktree: no tracked modifications
- Task 21, 22, and 23 report/source artifacts are present on `origin/main`.

Live deployment consistency:

- The live site visibly contains the Task 22 header logo and footer social implementation.
- A deployed commit SHA was not exposed in the public response headers.
- Vercel project/deployment metadata could not be authenticated from this environment.
- Therefore, exact production commit identity could not be independently proven against `62a4719`.

The live experience is consistent with the approved source, but exact deployed-commit verification remains owner-side Vercel evidence.

## 10. Validation Commands

Executed successfully:

- `npm run validate`
  - `npm run typecheck`: passed
  - `npm run lint`: passed
  - `npm run build`: passed
- Next.js generated all 13 static pages successfully.

No additional test or route script is defined in `package.json`.

## 11. Defects and Resolution

### Medium: Canonical hostname mismatch

Evidence:

- Vercel redirects apex to www.
- HTML canonical tags use apex.
- Sitemap URLs use apex.
- Robots sitemap URL uses apex.
- OG URLs use apex.

Classification:

- Primary deployment/SEO configuration issue requiring owner choice.
- Not a confirmed source-code defect because the repository intentionally uses the apex as its canonical source host.

Recommended resolution:

- Choose either apex or www as the single canonical hostname.
- If www is intended, update source-level canonical metadata, sitemap, robots, Open Graph, Twitter, and structured-data URLs to www.
- If apex is intended, configure Vercel/www redirect back to apex instead of apex redirecting to www.
- Do not silently change both hosting and source; align one explicit decision end to end.

No source change was made because this task did not include approval to change the canonical hostname.

### No other verified defects

No route, asset, console, overflow, mobile menu, reduced-motion, or social-link defect was reproduced.

## 12. Safe Local Source Fixes

No source fixes were made.

The canonical mismatch is not a clearly isolated source-only defect because the live redirect policy is controlled by Vercel/domain configuration.

## 13. Confirmation of No Unauthorized Changes

This task made no deployment, DNS, Cloudflare, Vercel settings, environment-variable, commit, or push changes.

The only generated local artifacts are read-only Task 24 screenshots and this report. No tracked source or file content was modified.
