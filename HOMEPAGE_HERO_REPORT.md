# Undergraduate HUB Homepage Hero Report

**Task:** TASK 05 — Homepage Hero: Visual Foundation Prototype  
**Date:** 2026-12-27  
**Status:** Implemented and visually inspected locally  
**Production changes:** None. No deployment, DNS, hosting, commit, or push occurred.

## 1. Design Concept

The homepage hero establishes a premium dark corporate direction using oversized editorial typography, an asymmetrical two-column composition, deep black surfaces, muted cobalt illumination, and a custom connected-venture lattice.

The visual concept represents ideas, business building, and opportunities as a connected ecosystem rather than a collection of cards or a hierarchy of venture logos. It avoids unverified brand marks, founder photography, stock imagery, venture screenshots, and unsupported metrics.

The hero follows the Eastwind-inspired principles of editorial scale, strong contrast, generous negative space, and structured corporate storytelling without reproducing the reference's proprietary layout or graphics.

## 2. Implemented Hero Composition

The implemented hero contains:

- Eyebrow: `Independent venture group`
- Primary headline: `Building What Comes Next.`
- Supporting copy: `An independent venture group building businesses, platforms and experiences for the next generation.`
- Supporting philosophy: `Ideas into Businesses. Opportunities into Impact.`
- Primary CTA: `Explore Our Ventures` linking to `/ventures`
- Secondary CTA: `Discover Our Story` linking to `/about`
- A custom accessible SVG venture lattice with restrained cobalt flow lines
- Existing shared header, shared footer, dark design tokens, and Manrope typography

The headline is deliberately separated into two visual lines at desktop and remains readable on smaller screens:

- `Building What`
- `Comes Next.`

The original temporary foundation status copy was removed from the homepage.

## 3. Components Created or Modified

### Modified

- [src/app/page.tsx](src/app/page.tsx)
- [src/app/globals.css](src/app/globals.css)

### Created

- [src/components/sections/homepage-hero.tsx](src/components/sections/homepage-hero.tsx)
- [src/components/sections/hero-venture-network.tsx](src/components/sections/hero-venture-network.tsx)

The `HomepageHero` component owns the approved text, CTAs, and section composition. `HeroVentureNetwork` owns the original SVG lattice and Framer Motion path reveal.

No external visual asset was introduced and no existing asset was modified.

## 4. Responsive Behavior

The hero was inspected at the required widths:

| Width | Behavior observed |
|---|---|
| 360px | Copy is first; the headline remains readable; the lattice follows the CTA content and scales inside the viewport. |
| 390px | Same mobile recomposition with slightly more headline and artwork width. |
| 768px | Uses the tablet stacked layout; headline size increases and the lattice is centered below the copy. |
| 1024px | Uses the desktop split composition; copy and visual remain balanced side by side. |
| 1440px | Full editorial scale is active; the two-column composition has strong horizontal balance. |
| 1920px | Desktop composition remains constrained to the 1320px content system and does not scale text with viewport width. |

Horizontal overflow was checked at every required width and was not present. The SVG labels are hidden below 600px to preserve a cleaner mobile composition.

The shared header remains visible and horizontal on the inspected widths. At 360px and 390px, navigation links wrap within the header area rather than being replaced by a dedicated hamburger implementation. This is usable at the foundation stage but is the main remaining navigation refinement for a later global-navigation task.

## 5. Motion and Interaction

The network uses Framer Motion to reveal SVG path lengths in sequence. Each path begins with a deterministic SSR-safe initial state and animates to an opaque, complete path.

- Default motion duration: 1.05 seconds
- Stagger: 110 milliseconds per path
- Reduced-motion duration: zero
- Reduced-motion transitions: no stagger or reveal delay
- Continuous animation: none
- CTA and link hover transitions: subtle color/background changes
- SVG labels and decorative structure: static

A hydration mismatch was found when `useReducedMotion()` changed SVG initial attributes between server and browser rendering. The initial state was made deterministic, and the subsequent reduced-motion browser check reported no hydration mismatch.

Both hero CTAs were tested:

- `Explore Our Ventures` resolved to `/ventures`.
- `Discover Our Story` resolved to `/about`.

## 6. Screenshots or Screenshot Locations

The browser screenshots were captured in the shared browser session rather than persisted to the repository:

- 360px: browser page `61753792-f3bb-48c4-8efe-aa434d526123`
- 390px: browser page `ac466807-a5c3-4a1d-8405-29dd0f42756e`
- 768px: browser page `0d2ff42e-b513-4ec7-9274-ddc97b152fd3`
- 1024px: browser page `8e868a0a-16c5-46c5-8069-8b279b16ae97`
- 1440px: browser page `8c073d82-fdb5-44de-987c-be2b480e7151`
- 1920px: browser page `0256896b-fb27-43fd-9c0b-48ff6eabcfea`

The screenshots and live DOM were visually reviewed for headline wrapping, mobile composition, artwork scaling, navigation placement, CTA visibility, and overflow. No screenshot image files were created in the repository.

## 7. Validation Results

| Check | Result |
|---|---|
| `npm run typecheck` | Passed. |
| `npm run lint` | Passed. |
| `npm run build` | Passed. |
| `npm run validate` | Passed end-to-end. |
| Local route | `/` returned HTTP 200. |
| Required viewports | 360, 390, 768, 1024, 1440, and 1920px inspected. |
| Horizontal overflow | None detected at each required width. |
| CTA navigation | Both CTAs resolved to their required routes. |
| Reduced motion | Detected successfully; deterministic hydration with no reduced-motion mismatch after the fix. |
| Accessible visual name | SVG has title and description text. |
| Hydration check | No hydration errors after making the SVG initial state deterministic. |

A development-only font-preload warning was recorded during repeated route navigation. It does not block the implementation, but a fresh production-session check should confirm that no preload warning or layout shift remains.

## 8. Remaining Design Weaknesses

- The official company wordmark is still unverified, so the header and hero use typographic brand text rather than an official logo.
- The mobile header currently wraps its navigation instead of presenting a purpose-built compact hamburger/menu implementation.
- The 360px and 390px layouts place the venture lattice below the first viewport content; this is deliberate for text-first readability but may make the visual less immediately visible on small screens.
- The lattice is a foundation visual, not a real venture portfolio. It should not be replaced with invented venture names or unverified icons.
- The Eastwind reference is presented only through broad principles; no proprietary layout, graphic, or copy was copied.
- The inner pages remain scaffolds and the homepage has no additional sections yet.

## 9. Recommended Next Task

Proceed to the homepage content sections or a dedicated shared-header refinement only after the current hero is approved. The next logical implementation order is:

1. Refine the mobile navigation and active header state.
2. Implement the homepage company introduction section below the hero.
3. Add the venture showcase with only approved statuses and assets.

Do not begin all homepage sections or deploy as part of this task.
