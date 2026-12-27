# Undergraduate HUB Application Foundation Report

**Task:** TASK 04 — Establish the Undergraduate HUB Website Application  
**Date:** 2026-12-27  
**Repository:** `Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE`  
**Production changes:** None. No commits, pushes, deploys, DNS, or hosting changes were made.

## 1. Source Repository Confirmation

The authenticated GitHub CLI was checked before creating the local application. The account has an accessible private repository named `Undergraduate-Hub-Library`; inspection of its `artifacts/undergraduate-hub` package showed a Vite/React physical library and book-exchange interface, not the corporate website. Other relevant private repositories are SAGA/product projects. No accessible private corporate-site app was identified. The current documentation-and-assets repository is therefore the implementation target, as directed.

The previous public candidates remain excluded: Library, E-Sports, SAGA inventory, and Ashikur’s personal portfolio are separate products/identities. The private Library repository was not modified.

## 2. Framework and Dependency Versions

Versions were selected from the npm registry and pinned in `package.json` after checking peer compatibility. The project uses:

| Package/tool | Version |
|---|---:|
| Node.js runtime used for validation | 24.20.0 |
| Next.js | 16.5.3 |
| React / React DOM | 19.3.1 |
| TypeScript | 6.0.3 |
| Tailwind CSS / PostCSS integration | 4.3.5 |
| Framer Motion | 15.0.3 |
| Lucide React | 1.96.0 |
| ESLint | 10.17.0 |
| eslint-config-next | 16.5.3 |
| npm | 11.19.0 |

Scripts: `dev`, `build`, `start`, `lint`, `typecheck`, and `validate` (typecheck + lint + production build). A `package-lock.json` was generated. `npm install` added 357 packages and reported zero vulnerabilities; it emitted three peer-override warnings. `npm ls --depth=0` also showed two extraneous top-level entries (`@emnapi/runtime` and `tslib`); these did not prevent validation, but should be checked on a clean install/CI run.

## 3. Application Directory Structure

```text
src/
├── app/
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── ecosystem/page.tsx
│   ├── insights/page.tsx
│   ├── ventures/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/
│   │   ├── site-footer.tsx
│   │   └── site-header.tsx
│   └── ui/route-placeholder.tsx
└── content/navigation.ts
```

Root-level configuration includes `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `next-env.d.ts`, `.gitignore`, `package.json`, and `package-lock.json`. Server Components are used by default; no client-side JavaScript was added for the scaffold.

## 4. Routes Established

| Route | State |
|---|---|
| `/` | Minimal brand foundation with approved positioning and navigation actions; full homepage design deferred. |
| `/about` | Route placeholder with page-specific metadata. |
| `/ventures` | Route placeholder with page-specific metadata. |
| `/ecosystem` | Route placeholder with page-specific metadata. |
| `/insights` | Route placeholder, marked `noindex` until published content exists. |
| `/contact` | Route placeholder; no unverified contact details or fake form. |

Each required route was opened in the local browser and returned HTTP 200, a route-specific title and heading, and exactly one `main` landmark. Navigation is centralized in `src/content/navigation.ts` and shared by the header/footer.

## 5. Asset Organization Performed

The original root asset directory is tracked as `Public/`. Because Windows treats case-only root paths as the same directory, its physical working-tree spelling is now lowercase `public/`; the original asset paths remain unchanged in the Git index. An additional 17 byte-identical copies were organized under lowercase `public/images/`:

```text
public/images/
├── brand/       3 logo candidates
├── company/     2 portrait candidates
├── ecosystem/   3 partner mark candidates
├── og/          1 existing square monogram candidate
└── ventures/
    ├── cover-studio/  2 files
    ├── esports/       2 files
    ├── journal/       2 files
    └── library/       2 files
```

Validation counted 17 originals and 34 total raster files in the current Windows worktree; all organized copies matched their source SHA-256 hashes. No image file was renamed, overwritten, optimized, or deleted. Git continues to list the original assets under `Public/...` and the copies as new `public/images/...` paths. A case-sensitive checkout will preserve both root paths, with the lowercase copies in Next.js's static asset directory. No images are referenced by the current scaffold because the asset report records logo approval/provenance as unverified. No fake favicon, font, screenshot, or OG image was created. `public/fonts/` and `public/images/icons/` remain absent because no approved files exist for them.

## 6. Design Tokens Implemented

`src/app/globals.css` defines the approved dark palette and exposes Tailwind 4 theme tokens:

- Primary black `#08090D`
- Deep black `#050609`
- Dark surface `#11141C`
- Light surface `#F4F5F7`
- White `#FFFFFF` and soft white `#E7E9EF`
- Cobalt `#315BFF`, bright cobalt `#5276FF`, muted blue `#8296D9`
- Dark border `#252936`

Manrope is configured through `next/font/google` with a sans-serif fallback. The root shell has a restrained cobalt-lit dark background, visible keyboard focus, a skip link, reduced-motion handling, and responsive header/footer layouts. No unverified logo was used; the header uses a typographic brand lockup. The homepage contains only the approved statement/positioning and route actions; its full imagery, editorial sections, and motion remain deferred.

## 7. Validation Results

| Check | Result |
|---|---|
| `npm install` | Completed; 357 packages added, zero reported vulnerabilities; peer override warnings noted above. |
| `npm run typecheck` | Passed. |
| `npm run lint` | Passed. |
| `npm run build` | Passed. Next.js statically generated all six requested routes. |
| `npm run validate` | Passed end-to-end: typecheck, lint, and production build. |
| Route/browser checks | All six routes returned HTTP 200 with the expected page heading/title and one main landmark. |
| Responsive QA | Screenshot inspection at 360px and 1440px. `scrollWidth` equaled `clientWidth` at both widths; no horizontal overflow observed. |
| Asset path/hash check | Exact lowercase `public/` confirmed; 17 originals retained and 17 copies verified byte-identical. |
| Existing instruction file | `AGENTS.md` diff is empty; no Next-generated agent instructions remain. |

The browser logged a development font-preload warning during route navigation. The page rendered with the configured Manrope font; investigate the preload warning if it persists in a fresh production browser session. The Next.js dev-tools badge visible in browser screenshots is development-only.

The dev server is running at **http://127.0.0.1:3000** for local review. Nothing was deployed.

## 8. Remaining Blockers

- All internal routes except the minimal home shell are intentionally placeholders and must be replaced with designed page content before production.
- No company wordmark, icon, or partner mark was confirmed as approved; the scaffold deliberately uses text branding.
- Partner URL/role and venture-source documentation conflicts recorded in `AUDIT_REPORT.md` remain unresolved; no venture data was duplicated into code.
- Contact details are unverified, so no address, email, or nonfunctional form was added.
- The existing OG asset is a duplicate square monogram, not a complete 1200 x 630 social image. No OG image is configured.
- Sitemap and robots output are deferred until route content/indexability is confirmed; insights is currently noindex.
- The local public domain was previously observed as a parked page. Production hosting/source mapping remains outside this task.
- `npm install` peer-override warnings and the two extraneous `npm ls --depth=0` entries should be rechecked in CI/clean install.

## 9. Recommended Next Development Task

Proceed with the roadmap’s **Visual Foundation Prototype**: establish and review the homepage hero composition against `DESIGN_DIRECTION.md` using only verified assets or a deliberate original visual treatment. Keep the six inner routes as scaffolds until their dedicated page tasks. Do not publish or deploy without separate approval.