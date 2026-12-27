# Undergraduate HUB Application Source Investigation

**Investigation date:** 2026-12-27  
**Requested repository:** [Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE](https://github.com/Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE)  
**Scope:** Read-only local Git, public GitHub metadata/code search, and candidate source inspection. No repositories were fetched, cloned, merged, or modified.

## A. Investigation Summary

The current checkout is the documentation-and-assets repository named for the corporate website, but it does not contain an application. I checked its Git remotes, local and advertised remote branches, tags, recent history, root/hidden entries, tracked tree, and project Markdown references. I also enumerated the account’s 58 publicly listed repositories and the SPUDBLOCKS account’s 24 public repositories, then searched GitHub code for the corporate tagline, domain, and route language.

Several related application repositories exist, but verified evidence identifies them as the Library product, E-Sports product, SAGA inventory software, or an individual’s portfolio. No candidate was verified as the Undergraduate HUB corporate website app. The public domain behavior was not re-tested as part of this task; the prior [AUDIT_REPORT.md](AUDIT_REPORT.md) records the parked-domain observation.

GitHub public account/org listings, public REST endpoints, and the available code-search index were used. No credentials, environment values, DNS, hosting settings, or production infrastructure were accessed. The visibility/status of the code-search-only Library repository could not be determined.

## B. Current Repository

### Identity and Git state

| Item | Verified value |
|---|---|
| Repository | `Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE` |
| `origin` fetch/push URL | `https://github.com/Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE.git` |
| Current local branch | `main` |
| Local branches | `main` only |
| Advertised remote branches | `main` only (`origin/HEAD` points to `origin/main`) |
| Tags | None listed |
| Latest commit | `25678c57fd03ebded7d68373edb1306360fb9d4c`, dated 2026-12-27; merge commit on `main` |
| GitHub default branch | `main` |
| GitHub repository updated | 2026-12-26 20:03 UTC (repository metadata) |

Recent history is documentation-focused:

| Commit | Subject |
|---|---|
| `25678c5` | Merge branch `main` |
| `30acf28` | `1.1` |
| `0140a6f` | `DESIGN_DIRECTION.md.` |
| `78053e9` | `1.00` |
| `b20b977` | `ASSET_GUIDELINES.md` |
| `512d15d` | `SEO_AND_METADATA.md` |
| `3c4cc8e` | `CONTENT_DATA_SCHEMA.md` |
| `4f221d8` | `COPILOT_INSTRUCTIONS.md` |

The current directory contains root-level Markdown guidance/reports and `Public/` assets. No tracked `package.json`, lockfile, `app/`, `src/`, `pages/`, `components/`, framework/build config, `.github/workflows/`, Vercel config, or deployment manifest exists. The repository documents mention the intended website and other venture domains, but do not point to another corporate application repository.

At inspection, pre-existing untracked material included prior audit reports and the user-provided `DEVELOPMENT_ROADMAP.md` and `VISUAL_QA.md`. They were preserved. This task adds only this report.

## C. Candidate Application Repositories

The account’s public repository listing contained 58 repositories. The SPUDBLOCKS account listing contained 24 public repositories. Name and code searches found the following relevant neighbors; none is a verified corporate-site source.

| Repository | Evidence and classification |
|---|---|
| [UNDERGRADUATE-HUB-LIBRARY-PUBLIC](https://github.com/Ashikurrahaman287/UNDERGRADUATE-HUB-LIBRARY-PUBLIC) | **Separate venture application.** README describes a Library book catalogue/member portal; source contains Library-specific home, books, categories, about, team, contact, member, and admin routes. This is the clearest accessible, complete Next.js application, but its product identity and architecture are for the Library. |
| [UNDERGRA-ESPORTS](https://github.com/Ashikurrahaman287/UNDERGRA-ESPORTS) | **Separate venture application.** README, route names, and source labels identify the Undergraduate HUB E-Sports tournament platform. It is not the corporate portfolio site. |
| [Ashik-Website-Update-2026](https://github.com/Ashikurrahaman287/Ashik-Website-Update-2026) | **Individual portfolio application.** README/title and page content present Ashikur Rahaman’s personal portfolio and projects. It is not the independent venture-group site and includes a different identity and positioning. |
| [SAGA-UNDERGRADUATE-INVENTORY-NEW-WEBAPP](https://github.com/Ashikurrahaman287/SAGA-UNDERGRADUATE-INVENTORY-NEW-WEBAPP) | **Separate SAGA inventory product.** Repository name and indexed code indicate an inventory/business application, not the corporate website. It was not treated as a plausible source. |
| `UH-LIBRARY-WEBSITE-CATALOGE` (GitHub code-search result) | **Library-specific, but not directly verifiable.** Indexed results expose a Library README, `package.json` snippet, and `app/` routes. GitHub REST metadata and raw `main` files returned 404, and the name was absent from the account’s 58-public-repository listing. Its owner/access/current status cannot be determined from the available evidence. It is not evidence of a corporate app. |

GitHub code searches for `"Building What Comes Next"`, `undergraduatehub.com`, and the documented `/ventures` / “Our Ecosystem” wording returned matches in the current documentation repository, not a separate corporate app repository. Searching the SPUDBLOCKS account for `undergraduatehub.com` returned no code matches.

## D. Technical Verification

### Current corporate repository

- **Framework/dependencies:** Not present; no dependency versions can be verified.
- **Routes/source entry points:** None present. The six documented routes exist only as project requirements, not source files.
- **Components/styles/content:** No app source tree, styles, or centralized implementation data exists in this checkout.
- **Scripts/build/tests:** No `package.json`, lockfile, build scripts, or test configuration exists.
- **Deployment:** No Vercel or GitHub Actions configuration exists in the checkout.

### `UNDERGRADUATE-HUB-LIBRARY-PUBLIC`

- **Manifest identity:** `undergraduate-hub-library` version `1.0.0`.
- **Declared dependencies:** Next.js `^16.4.5`, React/React DOM `^19.2.0`, TypeScript `^5.8.0`, Tailwind CSS `^4.1.0`.
- **Scripts:** `next dev`, `next build`, `next start`, `eslint .`, `tsc --noEmit`, and a combined `validate` script; additional book seed and PII-encryption scripts are declared.
- **Structure/routes:** Next App Router under `app/`, reusable `components/`, `data/`, `lib/`, `public/`, scripts, and Supabase directories. Indexed source verifies Library home/catalogue/categories/about/team/contact plus member/admin functionality. This broad application is specific to the Library venture.
- **Deployment:** README describes Vercel-ready deployment; indexed source includes a Next.js configuration. No Vercel account/project settings were inspected.
- **Latest commit:** `b044327`, dated 2026-11-22, subject `BUG FIXED 22.11.26`; default branch `main`.

### `UNDERGRA-ESPORTS`

- **Manifest identity:** `rs-esports` version `0.1.0`.
- **Declared dependencies:** React/React DOM `^19.1.1`, TypeScript `~5.9.2`, Tailwind CSS `^4.1.13`, Vite `^7.1.5`, Lucide React `^0.468.0`.
- **Scripts:** `vite`, `tsc --noEmit && vite build`, and `vite preview`.
- **Structure/routes:** React entry point under `src/main.tsx`; it mounts React Router. Pages/components implement tournaments, teams, matches, player/account, news, contact, and admin areas. This is a distinct E-Sports platform, not a multi-venture corporate site.
- **Deployment:** README describes Vercel deployment; no production project settings were accessed.
- **Latest commit:** `01bf378`, dated 2026-12-12, subject `V1`; default branch `main`.

### `Ashik-Website-Update-2026`

- **Manifest identity:** `rest-express` version `1.0.0`.
- **Declared dependencies:** React/React DOM `^18.3.1`, TypeScript `5.6.3`, Tailwind CSS `^3.4.17`, Vite `^5.4.20`, Express `^4.21.2`, Framer Motion `^11.13.1`, and Lucide React `^0.453.0`.
- **Scripts:** Express/tsx development entry, `tsc && vite build`, Vite preview, production Express start, TypeScript check, Drizzle push, and ESLint.
- **Structure/content:** Contains a `client/` React/Vite app and `server/` Express code. README/content frames it as a personal portfolio; the content and intended identity do not match the company’s approved venture-group site.
- **Deployment:** Personal-portfolio text mentions deployment approaches/domains; no company-site deployment relationship was established.
- **Latest commit:** `dd7ff6a`, dated 2026-12-08, subject `Fix employment period for AscendEx role`; default branch `main`.

### `UH-LIBRARY-WEBSITE-CATALOGE`

- Indexed snippets claim a `package.json` named `undergraduate-hub-library`, Next.js 16 / React 19, a Next App Router, and Library-specific routes. These are **search-index evidence only**, not independently verified manifest contents.
- GitHub REST repository metadata and `raw.githubusercontent.com/.../main/{README.md,package.json}` returned 404. The current default branch, latest commit, complete routes, dependency declarations, scripts, and deployment configuration therefore remain unverified.

No dependencies were installed, builds/tests were run, or code was checked out from another repository.

## E. Compatibility Assessment

- **Library application:** Its Next.js App Router, TypeScript, Tailwind, reusable component structure, and metadata patterns overlap with the documented technical direction. It is not a reusable corporate-site source as-is: its navigation, routes, content, user/member/admin workflows, and visual system serve a book-rental product. Repurposing it would be a material rewrite and would risk mixing product-specific data/security/deployment concerns into the corporate website. Do not merge or copy it based on stack similarity alone.
- **E-Sports application:** It is a separate product with React Router and Vite rather than the documented Next.js App Router. Its scope, navigation, and product UI do not match the corporate site.
- **Personal portfolio:** It is a different product and identity, with an Express/Vite stack and personal portfolio content. It conflicts with the company’s independent venture-group positioning.
- **SAGA inventory app:** It is a separate operational product, not the corporate portfolio.
- **Current documentation repository:** It is the current requirements/assets source, but has no application architecture to extend.

No candidate was verified to support the complete approved corporate sitemap, brand content, and design direction without substantial rework.

## F. Recommended Source

**No verified application source for the Undergraduate HUB corporate website was found.**

The most complete stack-compatible candidate is `UNDERGRADUATE-HUB-LIBRARY-PUBLIC`, but evidence conclusively identifies it as the Library venture application, so it is not recommended as the corporate site source. The code-search-only `UH-LIBRARY-WEBSITE-CATALOGE` is also Library-specific and not directly accessible for complete verification.

## G. Blockers

- The current corporate repository and its only remote branch contain no app code, manifest, build config, or deployment config.
- Public GitHub searches and account listings do not reveal a separate corporate website app repository.
- Only public account/org listings and indexed code-search results were available. Private repositories not exposed to these tools cannot be exhaustively ruled out.
- The code-search-only `UH-LIBRARY-WEBSITE-CATALOGE` repository returns 404 through public metadata/raw endpoints; the reason (private, removed, moved, or stale index) is unknown.
- The live corporate domain was previously observed as a parked domain in [AUDIT_REPORT.md](AUDIT_REPORT.md); that does not reveal which source repository, if any, is intended for production.

No Git remote, branch, file, account, DNS, or hosting configuration was changed.

## H. Recommended Next Action

Ask the repository owner/maintainer to provide the exact GitHub URL and read access for the intended corporate-site application repository, or confirm explicitly that no application source has been created. Once identified, verify its default branch, manifest, routes, and deployment configuration before any implementation work. Do not use a Library, E-Sports, SAGA, or personal-site repository as a replacement.
