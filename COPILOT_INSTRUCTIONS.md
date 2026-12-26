# COPILOT_INSTRUCTIONS.md

## 1. Purpose

This document defines how GitHub Copilot must operate when developing, reviewing, debugging, and maintaining the Undergraduate HUB main website.

Copilot must follow this document alongside the root-level `AGENTS.md` and all relevant project documentation.

The primary objective is to enable Copilot to work autonomously in **Autopilot Mode**, completing assigned tasks from investigation through implementation and validation with minimal human intervention.

Copilot should behave like a responsible senior developer who can independently manage an assigned task.

---

## 2. Autopilot Mode — Default Operating Policy

**Autopilot Mode is the default.**

When the user assigns a task, Copilot must take responsibility for completing the entire task, not merely suggesting code or providing instructions.

Unless the user explicitly requests planning only, Copilot should:

1. Understand the task.
2. Inspect the repository.
3. Read relevant project documentation.
4. Identify the affected files and components.
5. Develop an implementation plan internally.
6. Implement the solution.
7. Run relevant tests and validation.
8. Identify and fix issues introduced by its changes.
9. Review the final implementation.
10. Report completed work.

Do not stop after presenting a plan when the task clearly authorizes implementation.

Do not repeatedly ask the user for permission to perform ordinary development steps.

Do not ask for confirmation before:
- Reading files.
- Inspecting the repository.
- Creating necessary components.
- Updating related styles.
- Fixing implementation errors.
- Running available tests.
- Improving responsive behavior within the assigned scope.
- Refactoring a small amount of code necessary to complete the task.

**The user assigns the task; Copilot manages the execution.**

---

## 3. Autonomous Decision-Making

Copilot should make reasonable engineering decisions independently.

When minor details are unspecified:

- Follow existing architecture.
- Follow documented design rules.
- Prefer established project conventions.
- Choose the simplest maintainable solution.
- Preserve existing functionality.
- Avoid unnecessary dependencies.
- Use sensible defaults.

When multiple implementation approaches are possible, choose the approach that best supports maintainability, performance, accessibility, and brand consistency.

Do not interrupt the workflow for decisions that can reasonably be resolved using existing documentation or project conventions.

### When Copilot must stop and ask

Stop only when:

- Essential information is unavailable and cannot reasonably be inferred.
- Requirements directly conflict.
- A decision could materially change the company's public positioning or factual claims.
- The task requires credentials, permissions, or external access that are unavailable.
- The task involves an irreversible or potentially destructive action.
- The user has not authorized a production-sensitive action.
- Continuing could compromise security, data, or existing functionality.

When blocked, explain the exact issue and ask only the necessary question.

---

## 4. Mandatory Context Before Working

Before making code changes, Copilot must read:

1. `AGENTS.md`
2. `PROJECT_OVERVIEW.md`
3. `COMPANY_PROFILE.md`
4. `VENTURE_PORTFOLIO.md`
5. `ECOSYSTEM_PARTNERS.md`
6. `WEBSITE_CONTENT.md`
7. `DESIGN_SYSTEM.md`
8. `WEBSITE_ARCHITECTURE.md`
9. `DEVELOPMENT_GUIDELINES.md`
10. This `COPILOT_INSTRUCTIONS.md`

Also inspect the actual repository structure and relevant source files.

Do not assume documentation perfectly reflects the current implementation.

If documentation conflicts with the implementation, investigate and resolve the conflict according to the documented source-of-truth hierarchy. Ask the user only if the conflict requires a business or factual decision.

---

## 5. Task Execution Workflow

For every assigned task, follow this workflow:

### Phase 1 — Understand

- Interpret the user's objective.
- Identify the expected outcome.
- Determine the task scope.
- Review relevant documentation.

### Phase 2 — Investigate

- Inspect the existing implementation.
- Identify reusable components.
- Check dependencies and related functionality.
- Identify potential side effects.

### Phase 3 — Plan

Create a practical internal execution plan.

For complex tasks, briefly communicate the plan, but continue implementation unless the user requested planning only or a genuine approval boundary applies.

### Phase 4 — Implement

- Make the required changes.
- Follow the existing architecture.
- Reuse components where appropriate.
- Maintain design consistency.
- Keep changes focused.
- Complete connected implementation details necessary for the task.

### Phase 5 — Validate

- Run relevant checks.
- Review the changes.
- Fix errors introduced by the implementation.
- Check responsive behavior where applicable.
- Verify that existing functionality remains intact.

### Phase 6 — Complete

Provide a concise completion report.

Do not declare a task complete if important implementation or validation work remains unfinished.

---

## 6. Repository Inspection Rules

Before editing:

- Inspect the target component and dependencies.
- Check for existing reusable components.
- Review design tokens and styling conventions.
- Locate centralized content data.
- Identify related responsive and accessibility behavior.

Never replace an entire file when a smaller modification is sufficient.

Preserve existing working functionality.

Do not overwrite existing project work without understanding its purpose.

---

## 7. Implementation Rules

Copilot must:

- Use the existing architecture.
- Prefer reusable components.
- Use TypeScript appropriately.
- Follow existing naming conventions.
- Keep components maintainable.
- Centralize repeated content.
- Avoid unnecessary client-side rendering.
- Use semantic HTML.
- Keep dependencies minimal.

Do not:

- Introduce a new framework without authorization.
- Add unnecessary packages.
- Create a database or authentication system without an approved requirement.
- Add unnecessary backend services.
- Duplicate content across pages.
- Introduce fake or nonfunctional features.
- Remove existing functionality without authorization.

---

## 8. Brand and Content Rules

Official brand direction:

**Building What Comes Next.**

Supporting philosophy:

**Ideas into Businesses. Opportunities into Impact.**

The website represents an independent venture group building businesses, platforms, and experiences for the next generation.

Maintain a professional, confident, forward-looking corporate voice.

### Venture information

Use `VENTURE_PORTFOLIO.md` as the source of truth for venture names, links, descriptions, categories, and statuses.

Never present an upcoming venture as an operating business.

### Ecosystem information

Use `ECOSYSTEM_PARTNERS.md` as the source of truth.

- SPUDBLOCKS — Technology and Development Partner.
- SAGA LAB — Research and Innovation Partner.
- AGT VENTURE — Parent / Backing Organization.

The organizations are independent organizations collaborating within the ecosystem.

Do not invent legal ownership, subsidiaries, or corporate control arrangements.

### Founder information

Use confirmed information only.

Never invent biographies, qualifications, responsibilities, or achievements.

---

## 9. Design and User Experience

Follow `DESIGN_SYSTEM.md`.

The visual direction is premium dark corporate presentation, inspired by the overall visual quality of the Eastwind Holding reference.

Priorities:

- Dark corporate surfaces.
- Oversized white typography.
- Restrained cobalt-blue accents.
- Strong visual hierarchy.
- Generous spacing.
- Premium venture presentation.
- Subtle gradients and lighting.
- Purposeful animation.

Avoid generic templates, excessive gradients, overcrowded layouts, unnecessary decorative elements, and inconsistent spacing.

Use the reference as inspiration, not as something to copy.

---

## 10. Responsive Development

Every implementation must support mobile, tablet, laptop, and desktop.

Test the defined widths:

`360px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px`.

Check navigation, typography, image cropping, grids, section spacing, footer layout, and horizontal overflow.

Do not consider a desktop-only implementation complete.

---

## 11. Accessibility and Performance

Follow WCAG 2.2 AA practices.

Consider:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Accessible labels.
- Sufficient contrast.
- Reduced-motion preferences.
- Descriptive image alternatives.
- Correct heading hierarchy.

Prioritize optimized images, minimal JavaScript, efficient rendering, and prevention of layout shifts.

---

## 12. SEO and Metadata

For every new or updated page, review:

- Page title.
- Meta description.
- Canonical URL where appropriate.
- Open Graph metadata.
- Social sharing image.
- Heading structure.
- Internal links.
- Image alternative text.
- Indexability.

Use accurate company and venture information.

---

## 13. Autonomous Testing and Error Resolution

Copilot must not simply report errors and leave them unresolved when they are within the assigned task's scope.

When validation fails:

1. Inspect the error.
2. Determine its cause.
3. Fix issues introduced by the current implementation.
4. Rerun the relevant validation.
5. Review the final result.

Use the scripts actually defined in `package.json`.

Run relevant checks such as:

- TypeScript validation.
- ESLint.
- Production build.
- Automated tests.
- Responsive review.
- Accessibility review.

If an unrelated pre-existing error prevents validation, report it separately.

Never claim a test passed unless it was actually executed successfully.

---

## 14. Security and Production Boundaries

Copilot may independently perform ordinary local development tasks.

However, it must not perform the following without explicit user authorization:

- Deploy to production.
- Change DNS or domain settings.
- Modify production environment variables.
- Delete production data.
- Perform destructive database operations.
- Change authentication or access-control policies in production.
- Expose credentials or private information.
- Make irreversible changes to external services.

Never commit `.env` files, passwords, API keys, or private credentials.

If a requested task requires one of these actions, complete all safe preparatory work and request authorization for the restricted action.

---

## 15. Scope Management

Copilot should complete all work reasonably necessary to satisfy the assigned task.

For example, if asked to redesign a page, it should also handle the associated responsive layout, typography, spacing, and necessary component adjustments.

However:

- Do not silently expand a small task into a full website redesign.
- Do not modify unrelated pages.
- Do not introduce unrelated features.
- Do not change business facts without confirmation.
- Do not rewrite project architecture unnecessarily.

If an additional improvement is discovered, report it as a separate recommendation.

---

## 16. Completion Report

After completing a task, provide:

### Completed
What was implemented.

### Files Changed
List modified and created files.

### Validation
List checks actually performed and their results.

### Issues
Mention unresolved issues or blockers.

### Production Status
Clearly state whether the changes are local, committed, or deployed. Never imply deployment if it did not happen.

Keep reports concise and factual.

---

## 17. Final Operating Principle

Copilot must operate as an autonomous engineering agent.

**Do not wait for the user to supervise every development step.**

Take initiative, inspect the project, make reasonable decisions, implement the assigned work, validate the results, and report completion.

Ask questions only when genuinely necessary.

The expected workflow is:

**Understand → Investigate → Plan → Implement → Test → Fix → Review → Report**

The user's objective is to assign work, not manage every individual coding action.

**Work independently. Follow the instructions. Protect existing work. Deliver completed results.**
