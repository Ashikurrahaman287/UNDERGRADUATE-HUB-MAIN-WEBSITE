# DEVELOPMENT_GUIDELINES.md

# Undergraduate HUB — Development Guidelines

**Document:** 08  
**File:** `DEVELOPMENT_GUIDELINES.md`  
**Status:** First Draft — Awaiting Review  
**Repository:** `UNDERGRADUATE-HUB-MAIN-WEBSITE`

---

# 1. Purpose

This document defines the development standards, coding practices, AI-assisted workflow, testing requirements, and production safety rules for the Undergraduate HUB corporate website.

All development work must follow these guidelines.

The objective is to create a professional, maintainable, secure, and high-performance website without unnecessary complexity.

# 2. Development Philosophy

The project follows these principles:

1. Plan before implementation.
2. Inspect before modifying.
3. Build incrementally.
4. Reuse components where appropriate.
5. Keep dependencies minimal.
6. Validate every important change.
7. Protect production systems.
8. Document important decisions.
9. Avoid unnecessary rewrites.
10. Prioritize maintainability over shortcuts.

**Core rule:** Never make a large change when a smaller, safer change achieves the same result.

# 3. Technology Standards

Use the approved project stack:

| Technology | Standard |
|---|---|
| Next.js | App Router |
| React | Compatible stable version |
| TypeScript | Strict mode |
| Tailwind CSS | Consistent utility-based styling |
| Framer Motion | Purposeful animation |
| Lucide React | Consistent icon library |
| ESLint | Code quality |
| Vercel | Deployment |
| GitHub | Source control |

Use mutually compatible stable versions when setting up the project.

Do not introduce alternative frameworks or styling systems without approval.

# 4. Code Quality Standards

## 4.1 TypeScript

- Use TypeScript for application code.
- Keep strict type checking enabled.
- Define types for reusable content structures.
- Avoid `any` unless there is a documented technical reason.
- Validate external or user-submitted data.
- Avoid unnecessary type assertions.

## 4.2 React Components

- Prefer functional components.
- Keep components focused on one responsibility.
- Use reusable components for repeated UI patterns.
- Avoid excessively large components.
- Keep data separate from presentation.
- Avoid unnecessary client-side rendering.
- Use Server Components by default.

## 4.3 Naming Conventions

| Item | Convention | Example |
|---|---|---|
| Components | PascalCase | `VentureCard.tsx` |
| Functions | camelCase | `formatDate()` |
| Variables | camelCase | `ventureList` |
| Constants | UPPER_SNAKE_CASE when appropriate | `SITE_URL` |
| Types | PascalCase | `Venture` |
| CSS classes | Tailwind utilities | `bg-[#08090D]` |
| Routes | lowercase | `/ventures` |

Use descriptive names rather than abbreviations.

## 4.4 File Organization

- Keep files in their intended directories.
- Avoid duplicate components.
- Avoid oversized utility files.
- Keep content definitions centralized.
- Remove unused code and imports.
- Do not create unnecessary folders for one-off files.

# 5. Component Development

## 5.1 Reusability

Build reusable components when:

- The same UI pattern appears multiple times.
- The component has a clear responsibility.
- Reuse improves consistency.
- The component can be maintained independently.

Do not over-engineer simple elements.

## 5.2 Component Responsibilities

Each component should have a clear purpose.

Examples:

- `Header`: navigation and branding.
- `Footer`: site links and company information.
- `VentureCard`: venture information.
- `PartnerCard`: ecosystem partner information.
- `Button`: consistent button appearance and behavior.
- `SectionHeading`: consistent section hierarchy.

## 5.3 Props

- Define explicit prop types.
- Keep props focused.
- Avoid unnecessary configuration options.
- Use sensible defaults.
- Avoid passing large unrelated objects through multiple component levels.

# 6. Styling Standards

- Follow `DESIGN_SYSTEM.md`.
- Use the approved color palette.
- Maintain consistent spacing and typography.
- Prefer responsive Tailwind utilities.
- Avoid arbitrary values when a design token or shared utility is appropriate.
- Avoid mixing multiple styling approaches.
- Avoid unnecessary global CSS.
- Keep custom CSS organized.
- Ensure all interactive states are designed.

Do not introduce a new visual style for an individual page without considering the entire website.

# 7. Animation Standards

- Follow the motion rules in `DESIGN_SYSTEM.md`.
- Use Framer Motion only when it adds value.
- Keep animations lightweight.
- Avoid excessive scroll-triggered effects.
- Do not animate every element.
- Avoid blocking content behind long entrance animations.
- Respect reduced-motion preferences.
- Test animations on mobile devices.

# 8. Accessibility Standards

Every implementation must consider:

- Semantic HTML.
- Proper heading hierarchy.
- Keyboard accessibility.
- Visible focus states.
- Descriptive link text.
- Accessible navigation.
- Form labels and validation messages.
- Appropriate image alt text.
- Sufficient color contrast.
- Reduced-motion preferences.

Target WCAG 2.2 AA where applicable.

# 9. SEO Standards

Every public page must have:

- Unique page title.
- Unique meta description.
- Canonical URL.
- Appropriate Open Graph metadata.
- Semantic heading structure.
- Descriptive image alt text.
- Correct internal links.

Additional requirements:

- Generate a sitemap.
- Configure robots rules.
- Use the canonical domain consistently.
- Avoid duplicate metadata.
- Prevent accidental indexing of development environments.

# 10. Performance Standards

Prioritize:

- Static rendering when possible.
- Server Components by default.
- Optimized images.
- Efficient font loading.
- Minimal JavaScript.
- Lazy loading of non-critical content.
- Lightweight animations.
- Minimal third-party scripts.
- Avoiding layout shifts.

Do not add large dependencies for small visual effects.

# 11. Content Integrity

The content documents are the source of truth.

Follow:

- `PROJECT_OVERVIEW.md`
- `COMPANY_PROFILE.md`
- `VENTURE_PORTFOLIO.md`
- `ECOSYSTEM_PARTNERS.md`
- `WEBSITE_CONTENT.md`
- `DESIGN_SYSTEM.md`
- `WEBSITE_ARCHITECTURE.md`

Rules:

1. Do not invent company information.
2. Do not invent metrics or achievements.
3. Do not change venture statuses without confirmation.
4. Do not change official URLs without confirmation.
5. Do not invent founder biographies.
6. Do not publish unverified testimonials.
7. Do not describe upcoming ventures as operational.
8. Do not introduce unconfirmed ownership or funding claims.

If information is missing, use a clearly identified placeholder in development and request confirmation before publication.

# 12. GitHub Copilot Development Workflow

GitHub Copilot must follow a controlled task-based workflow.

## 12.1 Before Starting a Task

Copilot must:

1. Read `AGENTS.md`.
2. Read `.github/copilot-instructions.md`.
3. Review relevant documentation.
4. Inspect the existing project structure.
5. Identify the files that need modification.
6. Explain the proposed approach.
7. Identify possible risks.

## 12.2 During Implementation

Copilot must:

- Follow the approved architecture.
- Modify only relevant files.
- Reuse existing components where appropriate.
- Avoid unnecessary dependencies.
- Preserve existing functionality.
- Keep TypeScript types accurate.
- Follow the design system.
- Avoid unrelated refactoring.

## 12.3 After Implementation

Copilot must:

1. Summarize changes.
2. List modified and created files.
3. Run relevant lint checks.
4. Run TypeScript checks.
5. Run the production build.
6. Report any failures.
7. Identify anything requiring manual review.

Never claim that a test passed unless it was actually executed.

# 13. Task-Based Development

Development should be divided into small, reviewable tasks.

Recommended sequence:

1. Project inspection and initialization.
2. Design tokens and global styling.
3. Root layout and typography.
4. Header and navigation.
5. Footer.
6. Homepage hero.
7. Homepage content sections.
8. Venture portfolio page.
9. Ecosystem page.
10. About page.
11. Insights page.
12. Contact page.
13. Responsive refinement.
14. Motion and interaction refinement.
15. SEO implementation.
16. Accessibility and performance audit.
17. Production verification.

Each task should have:

- Task objective.
- Relevant documentation.
- Files expected to change.
- Implementation requirements.
- Restrictions.
- Acceptance criteria.
- Testing requirements.

Do not combine unrelated tasks into one large implementation request.

# 14. Git & Branch Management

Recommended workflow:

- `main`: production-ready code.
- `develop`: optional integration branch if needed.
- `feature/*`: individual development tasks.
- `fix/*`: bug fixes.
- `docs/*`: documentation changes.

Rules:

- Do not commit directly to production without review.
- Use meaningful commit messages.
- Review diffs before merging.
- Avoid committing secrets or environment files.
- Keep commits focused.
- Do not force-push shared branches without authorization.

Suggested commit format:

`type: short description`

Examples:

- `feat: add homepage hero`
- `feat: build venture portfolio`
- `fix: improve mobile navigation`
- `docs: update website architecture`
- `perf: optimize hero images`

# 15. Testing Requirements

## 15.1 Code Validation

Run the available project checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Use the actual scripts defined in `package.json`. If a script does not exist, do not claim that it ran.

## 15.2 Visual Testing

Check:

- Desktop layout.
- Tablet layout.
- Mobile layout.
- Navigation behavior.
- Image quality.
- Typography.
- Spacing.
- Button states.
- Animation behavior.
- Footer layout.

## 15.3 Functional Testing

Verify:

- All navigation links.
- All venture links.
- All partner links.
- Contact form behavior.
- Mobile menu behavior.
- CTA destinations.
- 404 handling.
- Page metadata.

## 15.4 Regression Testing

After a significant change, verify that previously working sections remain functional.

# 16. Production Safety

This is a corporate website project. Production stability must be prioritized.

Rules:

1. Inspect before modifying.
2. Never overwrite unrelated files.
3. Never delete assets without verification.
4. Never modify external venture applications.
5. Never expose environment variables.
6. Never commit private credentials.
7. Never change domain settings without authorization.
8. Never deploy unreviewed major changes.
9. Keep a rollback path.
10. Verify the live deployment after release.

# 17. Error Handling

- Avoid silent failures.
- Display understandable error messages.
- Handle missing content gracefully.
- Validate external URLs before publishing.
- Do not display fake form success messages.
- Log server-side errors appropriately.
- Do not expose internal technical errors to website visitors.

# 18. Documentation Maintenance

Update project documentation when:

- Architecture changes.
- A new page is added.
- A major component is introduced.
- Technology choices change.
- A venture status changes.
- A deployment process changes.
- Security requirements change.

Documentation must reflect the actual implementation rather than an outdated plan.

# 19. Definition of Done

A development task is complete only when:

- The requested functionality is implemented.
- The design follows the approved system.
- Responsive behavior is checked.
- No known critical errors remain.
- Relevant tests have been executed.
- The production build succeeds, where applicable.
- Modified files are documented.
- Any limitations are clearly reported.

# 20. Final Development Principle

Build deliberately. Keep the code clean. Protect what already works.

Undergraduate HUB's corporate website should be developed as a long-term brand asset, not as a temporary promotional page.

# 21. Document Status

**Document:** `DEVELOPMENT_GUIDELINES.md`  
**Stage:** Stage 2 — Content & Documentation  
**Status:** First Draft — Awaiting Review and Approval
