# Undergraduate HUB Closing CTA and Contact Report

**Task:** TASK 10 — Homepage Closing CTA & Contact Experience  
**Date:** 2026-12-27  
**Status:** Implemented and visually inspected locally  
**Production changes:** None. No deployment, DNS, hosting, commit, or push occurred.

## 1. Final Copy

### Homepage Closing CTA

Headline:

**Have an opportunity worth building?**

Supporting copy:

We are interested in ideas, collaborations, and opportunities that can create meaningful value. Let&apos;s start a conversation.

Primary action:

**Explore a Conversation** → `/contact`

Secondary action:

**Explore Our Ventures** → `/ventures`

### Contact Page

Headline:

**Start a meaningful conversation.**

Supporting copy:

We welcome partnerships, business opportunities, venture collaboration, and general inquiries that can create meaningful value.

Contact categories:

- Partnerships
- Business opportunities
- Venture collaboration
- General inquiries

## 2. Design and Implementation Decisions

The homepage closing CTA uses an oversized two-line editorial headline, a restrained cobalt highlight, clear primary/secondary action hierarchy, and a subtle diamond/line geometry. It was placed after the Road Ahead section and before the shared footer to create a deliberate transition out of the homepage story.

The contact route uses the existing dark corporate visual system without a form or backend. It presents four clearly defined inquiry categories and direct verified communication options.

No fake social profiles, office address, or nonfunctional form were added.

## 3. Contact Route Behavior

The `/contact` route is a server-rendered informational landing page.

It includes:

- A strong contact headline.
- A concise explanation of welcomed conversations.
- Four inquiry categories.
- Four direct email links.
- One direct phone link.
- No form submission or personal-data collection.

## 4. Contact Information Verification Outcome

The following contact details were supplied directly for this task and were implemented as provided:

- support@undergraduatehub.com
- info@undergraduatehub.com
- ashik@undergraduatehub.com
- jannat@undergraduatehub.com
- +8801619-617036

Email links use `mailto:`. The phone link uses `tel:+8801619617036`.

These values are presented as supplied; no additional address or social profile was invented.

## 5. Files Created and Modified

Created:

- `src/components/sections/closing-cta-section.tsx`
- `HOMEPAGE_CLOSING_AND_CONTACT_REPORT.md`

Modified:

- `src/app/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/globals.css`

The existing footer and internal page navigation remain unchanged except for the footer's existing Contact link, which already points to `/contact`.

## 6. Responsive Inspection

Browser geometry was checked at:

- 360px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

Both the closing CTA and `/contact` passed overflow checks at all widths.

On mobile:

- Closing CTA actions stack vertically.
- Contact categories stack into one column.
- Email and phone options stack into a single readable column.
- Long email addresses wrap instead of overflowing.

On tablet:

- Contact categories use two columns.
- Email options use two columns.

On desktop:

- Contact categories use four columns.
- Email options use two columns.
- Closing CTA retains an oversized editorial headline and geometry motif.

Representative 1440px screenshots were visually reviewed for the closing CTA and `/contact` route.

## 7. Accessibility and Interaction Checks

Implemented:

- Semantic section, heading, article, and navigation structure.
- Native Next.js internal links.
- Native `mailto:` and `tel:` actions.
- Existing visible global focus styles.
- Existing reduced-motion behavior.
- No fake form controls or submission behavior.
- No decorative geometry exposed as meaningful content.

Browser tests confirmed:

- Closing primary action → `/contact`.
- Closing secondary action → `/ventures`.
- Header/footer Contact navigation → `/contact`.
- Four email links use the supplied addresses.
- Phone link uses `tel:+8801619617036`.
- No horizontal overflow at all required widths.

## 8. Validation Results

| Check | Result |
|---|---|
| `npm run typecheck` | Passed. |
| `npm run lint` | Passed. |
| `npm run build` | Passed. |
| `npm run validate` | Passed end-to-end. |
| Homepage closing CTA | Present after Road Ahead and before footer. |
| Closing primary CTA | `/contact`. |
| Closing secondary CTA | `/ventures`. |
| `/contact` route | Implemented; no form or backend. |
| Email links | 4 verified supplied links. |
| Phone link | 1 supplied phone link. |
| 360px to 1920px | No horizontal overflow. |

## 9. Remaining Limitations

- A future form should not be added until a working approved submission destination exists.
- Email ownership or mailbox role should remain coordinated by the organization even though the supplied addresses are now published as requested.
- The phone link is the supplied number and should be confirmed as operational before production launch.
- Existing placeholder or development routes outside the closing CTA/contact scope remain unchanged.

## 10. Recommended Next Task

Task 11 should begin only after product approval: complete a full homepage final visual QA, route audit, metadata/SEO pass, or production readiness review. It should not add unverified claims or alter the completed closing/contact experience.
