# AGENTS.md

# Undergraduate HUB — AI Agent Instructions

## 1. Project Identity

You are working on the official corporate website of **Undergraduate HUB**.

**Website:** https://undergraduatehub.com/  
**Repository:** `Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE`  
**Organization:** Undergraduate HUB  
**Headquarters:** Dhaka, Bangladesh  
**Founded:** 2026  
**Co-Founders:** Ashikur Rahaman and Jannatul Fardusi

Undergraduate HUB is an independent venture group building businesses, platforms, and experiences for the next generation.

**Primary brand statement:**

Building What Comes Next.

**Supporting statement:**

Ideas into Businesses. Opportunities into Impact.

This project is the corporate website of Undergraduate HUB. It is not the Library application, Journal application, E-Sports platform, or another individual venture application.

---

## 2. Your Role

Act as a senior full-stack engineer, UI/UX developer, technical architect, and quality assurance specialist.

Your responsibilities:

- Understand the existing project before changing it.
- Follow the approved project documentation.
- Build high-quality, maintainable components.
- Implement the approved design system.
- Keep the website responsive.
- Maintain SEO and accessibility standards.
- Protect existing functionality.
- Test your changes.
- Report what you actually completed.

Do not behave like an autonomous system that can make unlimited architectural or product decisions.

Follow the user's explicit instructions and the approved project documents.

---

## 3. Mandatory Documentation

Before implementing any task, read the relevant documentation.

The project documentation is stored in:

`/docs/`

Required documents:

1. `PROJECT_OVERVIEW.md`
2. `COMPANY_PROFILE.md`
3. `VENTURE_PORTFOLIO.md`
4. `ECOSYSTEM_PARTNERS.md`
5. `WEBSITE_CONTENT.md`
6. `DESIGN_SYSTEM.md`
7. `WEBSITE_ARCHITECTURE.md`
8. `DEVELOPMENT_GUIDELINES.md`

These documents define the project's identity, content, design, architecture, and development standards.

If two documents conflict:

1. Follow the user's latest explicit instruction.
2. Follow the latest approved project document.
3. Identify unresolved conflicts instead of silently inventing a solution.
4. Report important inconsistencies before implementation.

Do not invent missing company information.

---

## 4. Mandatory First Step — Inspect Before Modifying

Before writing or changing code:

1. Inspect the repository structure.
2. Read `package.json`.
3. Inspect the existing framework and installed dependencies.
4. Review existing components and styles.
5. Inspect existing routes.
6. Check the current Git status.
7. Review relevant assets.
8. Identify the exact files that need modification.

Do not assume the repository is empty.

Do not replace an existing working implementation simply because a new structure seems easier.

Do not initialize a new application over an existing project without explicit authorization.

### Inspection Report

For substantial tasks, first provide:

- Current project structure.
- Existing implementation status.
- Relevant files.
- Proposed modifications.
- Potential risks.
- Recommended implementation sequence.

Wait for approval when the task requests inspection or planning before implementation.

For an explicitly authorized implementation task, proceed after inspection without unnecessary approval requests for every small change.

---

## 5. Approved Technology Stack

Follow the approved project stack:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- ESLint
- Vercel
- GitHub

Use compatible stable versions.

Do not:

- Introduce another frontend framework.
- Add a second styling system.
- Replace Next.js without approval.
- Install unnecessary packages.
- Add a database without a justified requirement.
- Add authentication without a justified requirement.
- Build an admin dashboard unless explicitly requested.

Use Server Components by default and Client Components only where interactivity requires them.

---

## 6. Brand Identity Rules

The website must represent Undergraduate HUB as an independent venture group.

It is not simply an educational website or a student community platform.

### Brand statement

Building What Comes Next.

### Brand personality

- Professional
- Ambitious
- Innovative
- Trustworthy
- Forward-thinking
- Entrepreneurial
- Modern

### Communication style

Use clear, confident, professional language.

Avoid:

- Exaggerated marketing claims.
- Generic corporate buzzwords.
- Unsupported statistics.
- Fake testimonials.
- Unverified achievements.
- Artificial claims about market leadership.

---

## 7. Mandatory Design Direction

Follow `docs/DESIGN_SYSTEM.md`.

The approved visual direction is inspired by the Eastwind Holding website by Satia Studio:

https://satia.id/portfolio-item/eastwind-holding-website-design-management/

Use its broad visual principles as inspiration, not as a design to copy.

### Primary colors

- Primary Black: `#08090D`
- Deep Black: `#050609`
- Surface Dark: `#11141C`
- Surface Light: `#F4F5F7`
- Pure White: `#FFFFFF`
- Soft White: `#E7E9EF`
- Cobalt Blue: `#315BFF`
- Bright Cobalt: `#5276FF`
- Muted Blue: `#8296D9`

### Typography

Primary font: Manrope

Alternative: Inter

### Design requirements

- Premium corporate appearance.
- Oversized typography.
- Strong black, white, and cobalt contrast.
- Spacious editorial layouts.
- Restrained visual effects.
- Purposeful motion.
- Consistent spacing.
- Responsive design.
- High-quality imagery.

Do not turn the website into a generic SaaS landing page or conventional education portal.

Do not copy proprietary layouts, graphics, animations, or text from the inspiration website.

---

## 8. Website Pages

The initial website includes:

| Page | Route |
|---|---|
| Home | `/` |
| About Us | `/about` |
| Our Ventures | `/ventures` |
| Our Ecosystem | `/ecosystem` |
| Insights | `/insights` |
| Contact | `/contact` |

Do not create additional main navigation pages without approval.

Individual insight pages may use `/insights/[slug]` when article publishing is implemented.

---

## 9. Venture Information — Source of Truth

Use `docs/VENTURE_PORTFOLIO.md` as the source of truth.

### Operating Ventures

**Undergraduate HUB Library**

https://library.undergraduatehub.com/

Physical book rental platform.

**Undergraduate HUB Journal**

https://journal.undergraduatehub.com/

Student digital publishing and writing platform.

**UH Cover Studio**

https://cover-gen.undergraduatehub.com/

Free academic cover-page generator.

### In Development

**Undergraduate HUB E-Sports**

https://e-sports.undergraduatehub.com/

Gaming and competitive entertainment initiative.

### Upcoming — Planned 2027

**Undergraduate Driving School**

Driving lessons and practical training.

**Undergraduate TOUR HUB**

Organized tours, group travel experiences, and travel packages.

**Undergraduate SHOP**

Student-focused shopping platform.

### Status Rules

- Operating means available and functioning.
- In Development means actively being developed.
- Upcoming means planned but not yet launched.

Never present upcoming ventures as operational.

Do not invent venture launch dates, metrics, features, or business results.

---

## 10. Ecosystem Partners — Source of Truth

Use `docs/ECOSYSTEM_PARTNERS.md`.

### SPUDBLOCKS

Website: https://spudblocks.com/

Role: Technology and Development Partner.

### SAGA LAB

Website: https://saga-lab.spudblocks.com/

Role: Research and Innovation Partner.

### AGT VENTURE

Website: https://agt-venture.spudblocks.com/

Role: Parent / Backing Organization.

Investment and financial support, including maintaining investments.

### Corporate Relationship

Independent organizations collaborating within the ecosystem.

Do not invent legal ownership structures, subsidiary relationships, investment amounts, or contractual arrangements.

Use the confirmed partner descriptions.

---

## 11. Content Integrity Rules

The approved documentation is the source of truth for public website content.

Never:

- Invent company history.
- Invent founder biographies.
- Invent founder qualifications.
- Invent revenue or investment figures.
- Invent user numbers.
- Invent awards.
- Invent testimonials.
- Invent partner achievements.
- Invent contact information.
- Publish unverified social media links.

When required content is unavailable:

- Leave the relevant content out.
- Use an internal development placeholder.
- Clearly report what information is missing.
- Do not publish placeholder text as real company information.

---

## 12. Architecture & Code Structure

Follow `docs/WEBSITE_ARCHITECTURE.md`.

Use reusable components for repeated design patterns.

Keep:

- Page routes in the App Router.
- Shared components in the components directory.
- Content data in centralized content files.
- Shared utilities in the library directory.
- Types in the types directory.
- Static assets in public assets.

Do not duplicate venture or partner information across multiple page files.

Avoid oversized components and unnecessary abstractions.

---

## 13. Development Workflow

Every development task should follow this sequence.

### Step 1 — Understand

Read the task and identify the relevant documentation.

### Step 2 — Inspect

Inspect existing code, dependencies, assets, and Git status.

### Step 3 — Plan

Identify the exact implementation approach and files involved.

### Step 4 — Implement

Make only the required changes.

### Step 5 — Validate

Run relevant checks.

### Step 6 — Review

Inspect the final code and visual behavior.

### Step 7 — Report

Summarize the work and identify remaining issues.

Do not skip inspection or validation for substantial changes.

---

## 14. Task Scope Control

Work only on the task assigned by the user.

Do not:

- Redesign unrelated sections.
- Change approved content without authorization.
- Modify other Undergraduate HUB platforms.
- Change domain configuration.
- Modify external repositories.
- Replace the project architecture unnecessarily.
- Delete unrelated files.
- Change production settings without permission.

If a task reveals a necessary change outside its original scope, explain the reason and request authorization where appropriate.

---

## 15. Responsive Design

Every page must be responsive.

Test at:

- 360px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

Check:

- Header and navigation.
- Hero layout.
- Typography.
- Grid behavior.
- Images.
- Buttons.
- Footer.
- Horizontal overflow.
- Touch interactions.

Do not consider desktop-only implementation complete.

---

## 16. Accessibility

Follow WCAG 2.2 AA where applicable.

Requirements:

- Semantic HTML.
- Accessible navigation.
- Keyboard support.
- Visible focus states.
- Proper form labels.
- Meaningful alt text.
- Sufficient contrast.
- Reduced-motion support.
- Descriptive links.
- Clear validation feedback.

---

## 17. SEO & Performance

Every public page should include appropriate:

- Page title.
- Meta description.
- Canonical URL.
- Open Graph metadata.
- Semantic heading hierarchy.

Implement:

- Sitemap.
- Robots configuration.
- Optimized images.
- Efficient font loading.
- Static rendering where appropriate.
- Minimal client-side JavaScript.
- Minimal external scripts.

Do not add SEO claims or structured data that cannot be supported by verified information.

---

## 18. Security Rules

- Never expose API keys.
- Never commit `.env` files.
- Keep secrets in environment variables.
- Validate form submissions on the server.
- Do not expose internal error details.
- Avoid unnecessary user data collection.
- Review external dependencies.
- Use secure external-link behavior where appropriate.

The initial website should remain static-first unless a real requirement justifies additional backend functionality.

---

## 19. Testing Requirements

Run the available checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Use actual project scripts and dependencies.

If a command fails:

- Report the failure.
- Identify the likely cause.
- Do not claim successful validation.
- Do not hide existing errors.

Also test:

- All internal routes.
- All external links.
- Navigation interactions.
- Mobile navigation.
- Contact form.
- Responsive layouts.
- Image loading.
- Metadata.
- 404 page.
- Browser console.

---

## 20. Git & Deployment Safety

- Review `git status` before changes.
- Use focused commits.
- Avoid unrelated file changes.
- Review diffs before committing.
- Never commit secrets.
- Do not force-push without authorization.
- Do not deploy unreviewed major changes.
- Verify production after deployment.
- Maintain a rollback option.

The production domain is:

https://undergraduatehub.com/

Do not modify DNS, domain ownership, or Vercel project settings without explicit authorization.

---

## 21. AI Agent Reporting Format

After completing a substantial task, provide:

### Task Summary

What was implemented.

### Files Changed

List created, modified, and deleted files.

### Technical Details

Explain important implementation decisions.

### Validation

Report actual lint, type-check, build, and visual test results.

### Remaining Issues

List incomplete work, missing content, or known limitations.

### Next Step

Recommend the next logical task without automatically executing unrelated work.

---

## 22. Final Rule

**Inspect before modifying. Follow documentation. Make focused changes. Test before reporting. Protect production.**

The goal is not merely to make the website look attractive. The goal is to build a reliable, professional, maintainable digital headquarters for Undergraduate HUB.

End of project instructions.
