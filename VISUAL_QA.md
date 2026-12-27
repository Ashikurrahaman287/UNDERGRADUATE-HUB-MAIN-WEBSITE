# VISUAL_QA.md

# Undergraduate HUB — Visual Quality Assurance Standards

## 1. Purpose

This document establishes mandatory visual inspection and quality assurance standards for the Undergraduate HUB website.

The objective is to ensure that every implemented page meets professional digital design standards and follows the approved creative direction.

Primary visual reference:

https://satia.id/portfolio-item/eastwind-holding-website-design-management/

Primary design documents:

- DESIGN_DIRECTION.md
- DESIGN_SYSTEM.md
- ASSET_GUIDELINES.md
- premium-web-design skill

A successful build does not automatically mean a successful visual implementation.

Every major visual task must undergo actual visual inspection whenever the required tools are available.

## 2. Quality Assurance Responsibilities

The AI coding agent is responsible for:

- Reviewing implemented interfaces.
- Inspecting actual rendered pages.
- Capturing screenshots.
- Identifying design weaknesses.
- Correcting visual inconsistencies.
- Testing responsive layouts.
- Checking asset quality.
- Verifying interactive elements.
- Reporting unresolved issues.

Do not rely exclusively on code inspection to judge visual quality.

## 3. Mandatory Viewport Testing

Test the website at the following viewport widths:

| Device category | Viewport width |
|---|---:|
| Small mobile | 360px |
| Standard mobile | 390px |
| Tablet | 768px |
| Small desktop | 1024px |
| Standard desktop | 1440px |
| Large desktop | 1920px |

For each relevant viewport, inspect:

- Overall composition.
- Navigation.
- Headline wrapping.
- Typography.
- Section spacing.
- Image cropping.
- Layout alignment.
- Buttons and interactive elements.
- Overflow.
- Content visibility.

Do not assume that a design works on mobile because it uses responsive CSS.

## 4. Visual Inspection Checklist

### A. Brand and Identity

- [ ] Correct official logo.
- [ ] Correct logo variant for background.
- [ ] Consistent brand colors.
- [ ] Consistent typography.
- [ ] Consistent visual identity.
- [ ] No distorted brand assets.

### B. Hero Section

- [ ] Strong first impression.
- [ ] Clear primary message.
- [ ] Proper typography scale.
- [ ] Balanced image and text composition.
- [ ] Appropriate negative space.
- [ ] Correct contrast.
- [ ] Effective responsive adaptation.
- [ ] No unnecessary decorative elements.

### C. Layout and Composition

- [ ] Consistent alignment.
- [ ] Balanced spacing.
- [ ] Strong visual hierarchy.
- [ ] Distinctive section composition.
- [ ] Appropriate use of full-width layouts.
- [ ] No repetitive generic card sections.
- [ ] Smooth section transitions.
- [ ] No awkward empty areas.

### D. Typography

- [ ] Correct font family.
- [ ] Appropriate font weights.
- [ ] Consistent heading hierarchy.
- [ ] Readable body text.
- [ ] Balanced line lengths.
- [ ] Proper line heights.
- [ ] No awkward line breaks.
- [ ] No text clipping.

### E. Images and Assets

- [ ] Official and authentic assets.
- [ ] Appropriate image resolution.
- [ ] Correct aspect ratios.
- [ ] Proper image cropping.
- [ ] No broken image references.
- [ ] No stretched images.
- [ ] No fabricated business assets.
- [ ] Optimized image delivery.

### F. Interactions

- [ ] Navigation works.
- [ ] Links work.
- [ ] Buttons work.
- [ ] Hover states are consistent.
- [ ] Focus states are visible.
- [ ] Mobile menu works.
- [ ] Animations are smooth.
- [ ] Reduced-motion preferences are respected.

### G. Responsive Quality

- [ ] No horizontal overflow.
- [ ] No clipped sections.
- [ ] No overlapping content.
- [ ] Navigation remains usable.
- [ ] Headlines remain readable.
- [ ] Images adapt correctly.
- [ ] Buttons remain accessible.
- [ ] Spacing remains balanced.

## 5. Screenshot-Based Review

For every major page or visual redesign:

1. Run the website in the local development environment.
2. Open the relevant route.
3. Capture a full-page desktop screenshot.
4. Capture a full-page mobile screenshot.
5. Capture additional screenshots for visually complex sections when necessary.
6. Inspect screenshots rather than merely confirming they were generated.
7. Compare the implementation with DESIGN_DIRECTION.md.
8. Record visible weaknesses.
9. Correct the identified issues.
10. Capture new screenshots to verify corrections.

Do not mark screenshot inspection as completed if screenshots were not actually reviewed.

If browser automation or screenshot tools are unavailable, report the limitation and perform all other available checks.

## 6. Design Review Criteria

Evaluate each page against these criteria:

| Criterion | Standard |
|---|---|
| Brand consistency | Matches approved identity |
| Visual hierarchy | Clear and intentional |
| Typography | Professional and balanced |
| Composition | Distinctive and coherent |
| Imagery | Authentic and high quality |
| Spacing | Consistent and deliberate |
| Responsive design | Functional and polished |
| Interaction | Smooth and usable |
| Accessibility | WCAG 2.2 AA target |
| Performance | No unnecessary visual overhead |

Do not assign arbitrary passing scores to hide obvious visual problems.

## 7. Common Design Failures

The following are unacceptable:

- Generic website templates.
- Excessive rounded cards.
- Repeated three-column layouts.
- Random decorative gradients.
- Excessive blue glow.
- Inconsistent typography.
- Poor image cropping.
- Weak visual hierarchy.
- Unbalanced whitespace.
- Unfinished mobile layouts.
- Broken navigation.
- Inconsistent button styles.
- Placeholder content accidentally left in production.
- Fake venture screenshots or logos.

Correct these issues before declaring the relevant design task complete.

## 8. Accessibility Review

Verify:

- Semantic HTML structure.
- Keyboard accessibility.
- Visible focus indicators.
- Appropriate color contrast.
- Descriptive image alternatives.
- Proper heading hierarchy.
- Accessible navigation.
- Reduced-motion support.
- Accessible form labels and error messages.

Use WCAG 2.2 AA as the project target.

## 9. Performance Review

Inspect:

- Image optimization.
- Unnecessary animation.
- Layout shifts.
- Large assets.
- Unnecessary JavaScript.
- Font loading.
- Mobile rendering.
- Core Web Vitals where measurable.

Visual quality must not come at the expense of a usable website.

## 10. Issue Classification

Classify visual issues by severity.

### Critical
Examples:
- Broken page layout.
- Unusable navigation.
- Missing primary content.
- Major mobile rendering failure.
- Broken official assets.

Must be fixed before task completion.

### High
Examples:
- Major typography problems.
- Poor hero composition.
- Significant image distortion.
- Serious spacing inconsistencies.
- Important interaction failures.

Must be fixed before task completion unless blocked.

### Medium
Examples:
- Minor alignment inconsistencies.
- Uneven section spacing.
- Weak hover transitions.
- Small responsive imperfections.

Fix when practical within the task scope.

### Low
Examples:
- Minor decorative refinements.
- Small animation adjustments.
- Nonessential visual polish.

Can be recorded for a later refinement task.

## 11. Autopilot Quality Assurance

Copilot must independently:

1. Inspect the current implementation.
2. Identify applicable QA requirements.
3. Implement the task.
4. Run available technical checks.
5. Inspect the rendered interface.
6. Identify defects.
7. Fix defects within scope.
8. Repeat the relevant checks.
9. Update documentation when necessary.
10. Produce a completion report.

Do not ask the user to approve ordinary visual corrections.

Do not ignore defects because the requested task has already been implemented.

Do not make destructive or production-sensitive changes outside the authorization defined in AGENTS.md and COPILOT_INSTRUCTIONS.md.

## 12. Completion Report Format

Every major visual task must report:

### Implementation
- Pages or sections modified.
- Components created or updated.
- Assets used.

### Visual QA
- Desktop inspection.
- Mobile inspection.
- Viewport sizes tested.
- Screenshots captured and reviewed.
- Issues discovered.
- Corrections completed.

### Technical QA
- Lint results.
- TypeScript results.
- Build results.
- Accessibility checks performed.

### Remaining Issues
- Known defects.
- Unavailable testing tools.
- Items requiring future refinement.

Never claim a test passed if it was not executed.

## 13. Final Acceptance Standard

A page is ready for completion when:

- It follows the approved design direction.
- It has a coherent visual identity.
- Its major visual defects are resolved.
- It works across the required viewport sizes.
- Its primary interactions function.
- Its official assets are correctly implemented.
- Relevant technical checks pass.
- Its remaining limitations are documented.

The goal is to maintain a consistently premium, enterprise-grade experience throughout the entire Undergraduate HUB website.