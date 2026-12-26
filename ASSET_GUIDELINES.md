# ASSET_GUIDELINES.md

## 1. Purpose

Establish a consistent asset management system for the Undergraduate HUB corporate website.

All visual assets must support the brand's premium, modern, enterprise-grade identity.

Copilot should manage asset discovery, organization, optimization, and implementation autonomously while preserving original brand assets.

---

## 2. Brand Visual Direction

The website follows a premium dark corporate visual direction.

Primary visual characteristics:

- Deep black and charcoal backgrounds.
- White and soft-white typography.
- Restrained cobalt-blue accents.
- High-quality photography.
- Clean compositions.
- Subtle gradients and lighting.
- Strong contrast.
- Minimal decorative elements.
- Purposeful motion and transitions.

Assets must feel consistent with the overall visual identity.

Avoid generic stock imagery, excessive illustrations, random gradients, and unrelated visual styles.

---

## 3. Logo Guidelines

The official Undergraduate HUB logo is a protected brand asset.

### Mandatory rules

- Preserve the original logo design.
- Never redraw or modify its geometry.
- Never distort its proportions.
- Never apply unauthorized effects.
- Never change the logo's typography or symbol.
- Maintain sufficient clear space.
- Use an appropriate logo variant for the background.

### Logo Variants

Use existing approved variants where available:

- Primary logo.
- White logo for dark backgrounds.
- Dark logo for light backgrounds.
- Symbol-only variant, if officially supplied.

Do not create new logo variations without authorization.

If a suitable variant is missing, inspect the available source assets before requesting a replacement.

---

## 4. Recommended Asset Directory

Organize assets using a clear structure.

```text
public/
├── images/
│   ├── brand/
│   │   ├── logo-primary.svg
│   │   ├── logo-white.svg
│   │   └── logo-dark.svg
│   │
│   ├── og/
│   │   └── undergraduate-hub-og.jpg
│   │
│   ├── company/
│   │
│   ├── ventures/
│   │   ├── library/
│   │   ├── journal/
│   │   ├── cover-studio/
│   │   ├── esports/
│   │   ├── driving-school/
│   │   ├── tour-hub/
│   │   └── shop/
│   │
│   ├── ecosystem/
│   │   ├── spudblocks/
│   │   ├── saga-lab/
│   │   └── agt-venture/
│   │
│   └── icons/
│
└── fonts/
```

Before creating folders or moving assets, inspect the existing structure.

Do not move or rename existing files if doing so would break references.

---

## 5. Image Selection Guidelines

Choose images based on their purpose.

### Company imagery

Use imagery that communicates:

- Innovation.
- Business building.
- Technology.
- Collaboration.
- Entrepreneurship.
- Future-focused thinking.

### Venture imagery

Use real product screenshots, approved brand graphics, and authentic platform imagery wherever available.

For example:

- Library: real book collection, platform screenshots, or book-related photography.
- Journal: publishing interface and editorial imagery.
- Cover Studio: real generator interface and exported cover examples.
- E-Sports: authentic gaming and competitive entertainment imagery.
- Driving School: driving education and training imagery.
- TOUR HUB: travel experiences and destination imagery.
- SHOP: product discovery and shopping imagery.

Do not represent an upcoming venture with fabricated screenshots or pretend that its services are already operational.

### Ecosystem imagery

Use official partner logos and approved brand assets.

Do not create substitute logos or modify partner identities.

---

## 6. Image Quality and Format

Preferred formats:

| Format | Recommended Use |
|---|---|
| SVG | Logos and vector graphics |
| WebP | Website photography and graphics |
| AVIF | Optimized modern images where supported |
| PNG | Transparency and graphics requiring lossless quality |
| JPEG | Photographic compatibility |
| GIF | Only when a genuine GIF is required |

Requirements:

- Use appropriate resolution.
- Avoid blurry or pixelated imagery.
- Avoid unnecessary oversized files.
- Preserve transparency where required.
- Maintain aspect ratios.
- Avoid unnecessary image upscaling.
- Use responsive image delivery.

Use Next.js Image optimization where appropriate.

---

## 7. Image Dimensions

Recommended dimensions are guidelines, not mandatory fixed sizes.

| Asset | Recommended Dimensions |
|---|---|
| Open Graph image | 1200 × 630 |
| Venture cover | 1600 × 1000 |
| Wide section image | 1920 × 1080 |
| Square logo export | 1024 × 1024 |
| Partner logo | Original aspect ratio |
| Small UI icon | SVG or vector |

Use the dimensions appropriate to the actual layout.

Never stretch an image to force it into a required size.

---

## 8. Typography Assets

The primary typeface is Manrope.

Inter may be used as an alternative when appropriate.

Requirements:

- Use existing font assets where available.
- Prefer optimized font loading.
- Avoid unnecessary font families.
- Use consistent font weights.
- Maintain readable line heights.
- Avoid excessive font-weight variation.

Do not download or introduce additional font families without a clear design requirement.

---

## 9. Icons and Illustrations

Use Lucide React or the existing approved icon library.

Rules:

- Maintain consistent icon sizing.
- Use icons only when they improve comprehension.
- Avoid unnecessary decorative icons.
- Maintain consistent stroke weight.
- Prefer simple, recognizable symbols.

Do not mix unrelated icon libraries.

Custom illustrations should follow the established visual direction.

---

## 10. Motion and Animation Assets

Animation should improve the experience, not distract from content.

Preferred effects:

- Subtle fade-ins.
- Controlled transitions.
- Gentle parallax.
- Restrained hover effects.
- Smooth navigation transitions.
- Subtle background movement.

Avoid:

- Excessive particle effects.
- Constant movement.
- Heavy animated backgrounds.
- Distracting transitions.
- Large animation libraries for minor effects.

Respect reduced-motion preferences.

Ensure animation does not compromise accessibility or performance.

---

## 11. Asset Naming Convention

Use descriptive, lowercase, hyphen-separated filenames.

Examples:

```text
undergraduate-hub-logo-white.svg
undergraduate-hub-og.jpg
library-book-collection.webp
journal-publishing-interface.webp
cover-studio-preview.webp
spudblocks-partner-logo.svg
saga-lab-partner-logo.svg
agt-venture-partner-logo.svg
```

Avoid:

```text
IMG_001.png
final-final2.jpg
new-image-copy.webp
untitled.svg
```

Do not rename existing assets without checking their references.

---

## 12. Copyright and Asset Sources

Use only:

- User-provided assets.
- Official company and partner assets.
- Properly licensed stock assets.
- Original assets created for the project.
- Publicly available assets whose usage rights permit the intended use.

Do not download or reuse copyrighted images without appropriate permission.

Do not copy images, logos, or illustrations from the Eastwind Holding reference website.

The reference is for visual inspiration only.

---

## 13. Asset Optimization

Copilot should autonomously optimize assets where necessary.

Priorities:

1. Preserve visual quality.
2. Reduce unnecessary file size.
3. Use suitable formats.
4. Avoid loading large images unnecessarily.
5. Lazy-load below-the-fold images where appropriate.
6. Prioritize important hero imagery.
7. Prevent layout shifts by defining image dimensions.

Do not sacrifice quality to achieve an arbitrary file-size target.

---

## 14. Missing Asset Handling

If an asset is unavailable:

1. Inspect existing project assets.
2. Search for an approved alternative within the repository.
3. Reuse an existing suitable asset if appropriate.
4. Use a deliberate, visually consistent fallback if necessary.
5. Report missing assets that require user approval or original files.

Never invent official logos, product screenshots, or company photography.

Do not leave broken image references in the production implementation.

---

## 15. Asset Management Rules for Autopilot

Copilot should independently:

- Inspect the existing asset library.
- Reuse suitable existing assets.
- Organize new assets logically.
- Optimize image delivery.
- Update references after approved file changes.
- Check for broken asset paths.
- Maintain consistent image presentation.
- Preserve original source assets.

Do not delete original or potentially important assets merely because they are currently unused.

Do not replace official branding without authorization.

---

## 16. Asset Quality Checklist

Before completing an asset-related task, verify:

- [ ] Correct logo variant.
- [ ] Logo proportions preserved.
- [ ] Appropriate image resolution.
- [ ] Correct aspect ratio.
- [ ] Descriptive filename.
- [ ] Suitable image format.
- [ ] Optimized delivery.
- [ ] No broken references.
- [ ] Appropriate alternative text.
- [ ] Consistent visual direction.
- [ ] Copyright and usage rights considered.
- [ ] Mobile presentation checked.

---

## 17. Final Principle

**Every asset must strengthen the Undergraduate HUB brand.**

Prioritize authenticity, quality, consistency, performance, and visual clarity.

Use real brand assets whenever available. Never sacrifice brand integrity for decoration.
