# TASK 23 — Production Deployment Readiness & Live Domain Launch Preparation

## 1. Executive Summary

Launch readiness status: **Not ready for public launch**.

Confirmed facts:

- GitHub `origin/main` is clean and points to commit `3ad98e2`.
- Task 21 and Task 22 source and completion reports exist on `origin/main`.
- The current source passes typecheck, lint, and production build.
- `undergraduatehub.com` and `www.undergraduatehub.com` do not currently serve the Undergraduate HUB website.
- Both hosts redirect to `https://undergraduatehub-com.l.ink`, which serves a Porkbun “A Brand New Domain!” parked page.
- No authorized Vercel session is available for project or deployment inspection.
- No DNS, Vercel, deployment, registrar, or hosting changes were made.

## 2. GitHub and Source-Control Findings

- Repository: `Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE`
- Remote: `https://github.com/Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE.git`
- Default branch: `main`
- Latest remote/local commit: `3ad98e2 — Task 22: add header logo and footer socials`
- Working tree: clean
- Branch: synchronized with `origin/main`
- No unpushed source changes were present during the audit.

Task 21 remote verification:

- `TASK_21_DARK_THEME_AND_MOTION_DESIGN_REPORT.md` is present on `origin/main`.
- Task 21 implementation is represented in the current source and commit history.

Task 22 remote verification:

- `TASK_22_HEADER_LOGO_SOCIAL_LINKS_PRODUCTION_QA_REPORT.md` is present on `origin/main`.
- Shared header logo implementation is present in `src/components/layout/site-header.tsx`.
- Shared footer profile implementation is present in `src/components/layout/site-footer.tsx`.
- The six supplied profile URLs are present in source and structured data.

Secret/generated-artifact check:

- No tracked `.env`, private key, certificate, `.p12`, or `.pfx` files were found.
- No deployment or environment credentials were exposed.
- The Task 21/22 QA directories are intentional evidence assets.

## 3. Vercel Project Findings

Vercel access could not be confirmed.

- The Vercel CLI is installed locally, but `vercel whoami` reports that its configured token is invalid.
- Project name, linked repository, production branch, framework preset, root directory, build command, output settings, Node.js version, deployment history, protection settings, and production URL could not be verified.
- No existing Vercel project was created or modified.

Owner access to the existing Vercel account or an approved Vercel deployment link is required to determine project state.

## 4. Domain and DNS Findings

### Nameservers

Authoritative NS records found:

- `devin.ns.cloudflare.com`
- `luciana.ns.cloudflare.com`

Cloudflare is confirmed as the DNS provider for the observed nameserver delegation. The registrar and registrar account could not be confirmed independently.

### Apex and www records

Observed public records:

- `undergraduatehub.com A`: `172.67.216.252`, `104.21.61.239`
- `www.undergraduatehub.com A`: `172.67.216.252`, `104.21.61.239`
- Apex AAAA: Cloudflare IPv6 addresses
- WWW AAAA: Cloudflare IPv6 addresses
- No apex or www CNAME was found

The A/AAAA records currently resolve through Cloudflare. No evidence was found that the records point to a Vercel deployment.

### Mail and security records

Observed and presumed preservation-sensitive records:

- MX 16: `route3.mx.cloudflare.net`
- MX 85: `route2.mx.cloudflare.net`
- MX 96: `route1.mx.cloudflare.net`
- TXT: `google-site-verification=DE1SisQRTDmi0iP_tSLbJwwngvuBJasDKAlSE2d9i-Q`
- TXT/SPF: `v=spf1 include:_spf.mx.cloudflare.net ~all`
- No CAA record was returned by the public query

These mail and verification records must remain untouched unless the owner explicitly approves a change.

### Cloudflare/proxy evidence

Public responses include `Server: cloudflare`, and the redirect target is `https://undergraduatehub-com.l.ink`. The exact Cloudflare Page Rules, Redirect Rules, DNS proxy state, or worker configuration could not be inspected without account access. Existing forwarding/proxy behavior must be checked before replacing it.

## 5. Public Production Website Findings

The public domain is not currently serving the Undergraduate HUB application.

Confirmed browser/HTTP behavior:

- `https://undergraduatehub.com/` returns `302` to `https://undergraduatehub-com.l.ink`
- `https://www.undergraduatehub.com/` returns `302` to `https://undergraduatehub-com.l.ink`
- HTTP apex and www versions also return `302` to the parked destination
- `/about`, `/ventures`, `/ecosystem`, `/insights`, `/contact`, `/robots.txt`, and `/sitemap.xml` follow the same parked-domain redirect behavior

Desktop and mobile browser captures at 1440px and 390px show a Porkbun “A Brand New Domain!” parked page.

Public website features cannot be verified as live because the public routes are unreachable behind the redirect.

Screenshot evidence:

- `qa/screenshots/task-23/public-domain-1440px-parked.png`
- `qa/screenshots/task-23/public-domain-390px-parked.png`

## 6. Local Production Build Findings

- `npm run typecheck`: passed
- `npm run lint`: passed
- `npm run build`: passed
- Next.js 16.5.3 production build generated all 13 static pages successfully
- Public routes `/`, `/about`, `/ventures`, `/ecosystem`, `/insights`, and `/contact` are statically generated
- `/robots.txt`, `/sitemap.xml`, app icons, and static assets compile successfully

These results confirm source/build readiness. They do not confirm public deployment readiness.

## 7. SEO, Metadata, Sitemap, Robots, HTTPS, and Redirect Findings

Confirmed source configuration:

- Canonical domain: `https://undergraduatehub.com`
- Organization and website structured data use the canonical domain
- Social `sameAs` entries contain all six supplied profile URLs
- `/robots.txt` points to `https://undergraduatehub.com/sitemap.xml`
- `/sitemap.xml` includes the five public indexed routes and excludes `/insights`
- `/insights` metadata remains `noindex, follow`
- Header logo and footer social components are part of the latest source

Live configuration cannot be accepted until DNS routing is fixed:

- The live apex and www redirect to a third-party parking page
- Live `/robots.txt` and `/sitemap.xml` are not reachable
- Public canonical metadata, Open Graph metadata, structured data, and HTTPS application certificates cannot be verified through the parked domain
- HTTP redirect behavior, canonical host selection, and Cloudflare forwarding rules require owner configuration access
- Certificate details behind the current parked redirect could not be used to verify a deployed Undergraduate HUB certificate

## 8. Build and Deployment Compatibility

- Approved framework: Next.js 16 App Router
- TypeScript, ESLint, Tailwind, and Next.js build complete successfully
- Node.js engine declares Node.js 20.9 or newer
- No environment variables or server-only secrets are required for the observed public build
- Static assets use case-sensitive paths; the Task 22 white monogram asset exists at the exact documented path
- The existing app is compatible with a Vercel-hosted Next.js build based on source and build evidence
- Existing Vercel project settings and Node runtime selection remain unknown

## 9. Exact Blockers and Missing Access

1. Public DNS/routing is parked and redirects both hosts away from the application.
2. The existing Vercel project and deployment state cannot be identified.
3. Vercel credentials are unavailable; the configured CLI token is invalid.
4. Cloudflare redirect rules, DNS proxy state, and domain assignment settings cannot be inspected.
5. Registrar ownership and account access cannot be confirmed from public evidence.
6. Existing Vercel/Cloudflare DNS values cannot be verified until authorized access is available.
7. Public HTTPS certificate validity for a deployed application cannot be verified until routing reaches the application.

## 10. Recommended Launch Sequence

1. Owner grants approved access to the existing Vercel project or provides a read-only deployment/project link.
2. Confirm the existing project is linked to `Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE`.
3. Confirm production branch `main` and intended exact commit `3ad98e2`.
4. Confirm framework preset, build command, root directory, Node.js version, and no deployment protection restriction.
5. Deploy or promote the verified commit inside the existing Vercel project; do not create a replacement project.
6. Record the previous known-good Vercel deployment before any promotion or rollback operation.
7. In Vercel, assign `undergraduatehub.com` as the primary/apex domain and `www.undergraduatehub.com` as a configured redirect or alias according to owner preference.
8. Remove or replace only the confirmed parking redirect rules in the current DNS/Cloudflare account.
9. Apply only exact DNS record values supplied by Vercel for the existing project. Do not copy a guessed record name/value/TTL.
10. Preserve all observed MX, SPF, Google verification TXT, and any uninspected security or email records.
11. Verify apex and www resolve to Vercel, HTTPS is issued, and canonical redirects converge on `https://undergraduatehub.com` or the explicitly approved primary host.
12. Run public browser QA for all six routes, robots, sitemap, assets, metadata, console state, mobile navigation, header logo, footer links, and reduced motion.

## 11. Rollback Plan

### Vercel rollback

- Preserve a list of deployments and deployment URLs before promotion.
- Use the latest known-good deployment inside the existing Vercel project.
- Promote or alias the previous known-good deployment through the Vercel dashboard or approved deployment mechanism.
- If the intended commit is the only known deployment, do not switch infrastructure until a verified project owner has a previous known-good deployment available.

### DNS rollback

- Capture current DNS and Cloudflare redirect settings before any approved edit.
- Restore only the exact prior A, AAAA, CNAME, or redirect values if a launch change causes failure.
- Do not restore or remove records without a current backup/export.
- Preserve MX, SPF, TXT verification, CAA, DKIM, DMARC, and any security records independently.

### Post-rollback verification

- Confirm both hosts return the prior intended behavior.
- Confirm HTTPS availability.
- Re-run route and asset checks.
- Record the exact rollback timestamp and affected records.

## 12. Actions Requiring Owner Approval

Approval is required for:

- Deployment or promotion of commit `3ad98e2` in the existing Vercel project.
- Assignment of `undergraduatehub.com` and `www.undergraduatehub.com` in Vercel.
- DNS or Cloudflare redirect-rule changes needed to remove the parked-domain routing.
- Addition or replacement of exact Vercel DNS records.
- Canonical host selection if `www` should redirect or remain active.
- Any proxy/security setting change, if later found necessary.

No production-sensitive action should occur until owner approval is explicit.

## 13. Public QA Approval Checklist

After approved launch, verify:

- `/`, `/about`, `/ventures`, `/ecosystem`, `/insights`, and `/contact` render correctly.
- Header monogram and footer social links work on desktop/mobile.
- Six social URLs preserve exact destinations.
- Internal navigation and CTAs work.
- Mobile menu behavior and focus handling remain intact.
- Dark theme and reduced-motion behavior remain intact.
- No console, hydration, asset, or critical network errors occur.
- Canonicals use `https://undergraduatehub.com`.
- `robots.txt` and `sitemap.xml` are live and correct.
- `/insights` remains `noindex, follow` and absent from the sitemap.
- HTTP redirects to HTTPS and apex/www redirects resolve consistently.

## 14. Screenshots

- `qa/screenshots/task-23/public-domain-1440px-parked.png`
- `qa/screenshots/task-23/public-domain-390px-parked.png`

## 15. Confirmation of No Production Changes

No deployment, commit, push, DNS update, nameserver change, Vercel setting change, environment-variable change, Cloudflare rule change, or registrar change was made during Task 23.

GitHub commit/push remains pending for this report only, as explicitly requested for this task.
