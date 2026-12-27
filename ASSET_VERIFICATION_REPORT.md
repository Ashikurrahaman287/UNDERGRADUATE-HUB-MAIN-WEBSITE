# Undergraduate HUB Asset Verification Report

**Audit date:** 2026-12-27  
**Repository:** `Ashikurrahaman287/UNDERGRADUATE-HUB-MAIN-WEBSITE`  
**Scope:** Read-only visual and technical review of all files under `Public/`. No source assets were modified.

## A. Executive Summary

Seventeen raster files were inventoried and visually reviewed where supported: 12 PNGs, one JFIF, and four WebP screenshots. The browser decoded every WebP as 1280 x 1280; canvas inspection found no transparent pixels. Raster dimensions, byte sizes, selected pixel formats/alpha behavior, visual content, and SHA-256 hashes were checked without installing dependencies.

There are useful visual candidates, but no image can be called an officially approved corporate or partner logo from repository evidence alone. The clearest company mark candidates are the transparent navy UH symbol for light backgrounds and the transparent white UH symbol for dark backgrounds. Neither is a full wordmark. The venture `Logo.png` files for Library, Journal, and Cover Studio are exact copies of the same navy parent monogram. The `Public/og/` file is an exact duplicate of the black monogram and is not a social-preview composition.

The founder-named JFIF is an illustration/avatar, not a photograph. The Ashik PNG is a high-resolution formal portrait candidate. Both require identity, consent, and publication approval before use. The partner marks are incomplete or visually uncertain; the supplied SAGA LAB and AGT VENTURE URLs both resolved to the SPUDBLOCKS website in the inspected browser session, preventing independent current-logo comparisons. The SPUDBLOCKS repository candidate is a transparent gradient symbol without a wordmark, while the current site header shows a white icon-plus-wordmark lockup.

The four venture screenshots are crisp desktop-page captures and useful as product evidence after content and rights checks. The Cover Studio screenshot contains unverified usage metrics and feature claims. Library's hero image visibly includes East West University signage; no affiliation or image permission is established by the supplied project documents. E-Sports shows a mostly complete-looking interface but does not explicitly label itself in development.

**Overall readiness:** Conditional. Use the existing files only as candidates until official approval, identity, rights, product status, and screenshot claims are confirmed. The asset directory also needs an owner-approved naming/structure plan before any implementation task; this audit did not reorganize it.

## B. Company Logo Assessment

All four files below are square, 1254 x 1254 PNGs with an alpha-capable format and fully transparent sampled corners. The preview background is not embedded for these marks. None contains the full words “Undergraduate HUB.” The visual appearance does not establish official approval.

| Candidate | Visual identification | Surface and use suitability | Verification |
|---|---|---|---|
| `Public/images/Logo-Main-Nevy-Blue.png` | Large dark navy UH monogram on transparency. The image itself is sharp at native size. | Best current candidate for a light surface. Dark navy loses contrast on black/deep charcoal. Symbol may work in navigation at moderate size; it is not a complete navigation/footer lockup. Favicon use is unproven until tested at small sizes. | **Requires owner confirmation** that this is the approved primary mark, that “Nevy” is not a naming error, and that it may be used as a stand-alone symbol. |
| `Public/images/White UH Monogram Emblem.png` | White UH monogram on transparency. | Best current candidate for a dark surface and dark-background symbol placement. It will disappear on white/light surfaces. No wordmark; not a complete header/footer logo. | **Requires owner confirmation** that this is the approved white variant and that the geometry matches the primary logo. |
| `Public/images/Bold Black U-H Heraldic Monogram.png` | Black UH heraldic monogram on transparency. Visually similar in purpose to the navy monogram but a separate file/variant. | Candidate for white/light backgrounds. Not suitable over dark backgrounds. Could serve as an icon only if approved; small-size/favicons have not been tested. | **Requires owner confirmation** whether this or the navy mark is the approved dark logo and whether both variants should be retained. |
| `Public/og/Bold Black U-H Heraldic Monogram.png` | Same black monogram as above. | Not suitable as the documented Open Graph artwork: it is square, contains only the mark, and has no social-preview composition. | SHA-256 identical to `Public/images/Bold Black U-H Heraldic Monogram.png`; **requires replacement for OG-image use**. Preserve as-is during this task. |

**Recommended use by role:**

- **Navigation:** No complete approved wordmark is present. The navy symbol is the strongest light-header candidate and the white symbol the strongest dark-header candidate, but neither should be presented as an approved complete logo. Obtain the official horizontal/stacked wordmark or explicit approval for a symbol-plus-live-text treatment.
- **Footer:** Same limitation as navigation. No full wordmark/footer lockup is available.
- **Favicon:** No confirmed favicon/icon export. The square monograms are candidates only; verify legibility at 16, 32, and 48 px and obtain approval before deriving or installing a favicon.
- **Light/dark backgrounds:** Navy/black symbols on light surfaces; white symbol on dark surfaces. Avoid using navy/black marks on deep black surfaces.
- **Social sharing:** No suitable approved social preview. Create/request a separate approved 1200 x 630 composition; do not use the square OG duplicate as-is.

## C. Company Photography

| File | Technical/visual observations | Suitability and status |
|---|---|---|
| `Public/Company/Ashik.png` | 1254 x 1254 PNG, 1,747,316 bytes, 24-bit RGB with no alpha. Square, sharp formal head-and-shoulders portrait on a white background. Close crop; jacket and shoulders reach the lower edge. | **Suitable candidate after optimization** for an approved founder/about profile. The white background is easy to place on light surfaces and can be framed against dark surfaces, but this file has no transparency. Confirm identity, consent, preferred crop, and public-use approval; filename alone is not proof of identity or role. |
| `Public/Company/Jannat.jfif` | 680 x 680 JFIF/JPEG, 32,758 bytes, 24-bit RGB/no alpha. Browser preview succeeded. It depicts an illustrated avatar wearing glasses, a dark head covering, and yellow clothing against white, not a photographic portrait. | **Requires owner confirmation** that this illustration is an approved representation of the named person. It is not a substitute for a professional founder photograph if the intended presentation calls for photography. Request an approved portrait or explicit permission to use the avatar. Do not infer identity, title, or biography from the filename. |

The Ashik image is technically high resolution but comparatively large for a square portrait. If approved for publication, deliver an appropriately sized responsive derivative while retaining the original. The JFIF preview was unavailable to the image viewer but was successfully opened and inspected in the browser.

## D. Ecosystem Partner Logos

The image assessments below are visual identifications, not proof of official status. Each partner asset requires confirmation of its source, currentness, light/dark variants, and publication rights.

### SPUDBLOCKS

`Public/Ecosystem/spudblocks..png` is a 5010 x 5009 transparent PNG, 264,297 bytes. It shows a blue-to-violet geometric D/pixel symbol on transparency, without a legible wordmark. The square canvas is exceptionally high-resolution for a web mark; the composition is a symbol rather than a complete organization lockup.

The official reference `https://spudblocks.com/` resolved to `https://www.spudblocks.com/`. Its inspected header displays a white icon-plus-SPUDBLOCKS wordmark on a dark navy bar and loads `https://www.spudblocks.com/brand/spudblocks-logo-white.svg`. The repository candidate is visually different in color and does not contain that wordmark. It may be another approved variant, but that cannot be established here. **Requires owner confirmation** before use; request the current approved horizontal logo and light/dark variants. Do not download or replace it automatically.

### SAGA LAB

`Public/Ecosystem/saga-logo.png` is a 1254 x 1254 opaque 24-bit RGB PNG, 673,408 bytes. It shows a white fingerprint-like symbol on a solid black square. No SAGA LAB wordmark is visible. It is suitable only as a dark-tile symbol candidate; the opaque black background prevents clean placement on light surfaces, and the symbol alone is not readily identifiable as SAGA LAB. **Requires owner confirmation** and likely a complete transparent logo/wordmark variant.

The supplied `https://saga-lab.spudblocks.com/` reference resolved to the SPUDBLOCKS site, so SAGA LAB branding could not be independently compared to a current official page.

### AGT VENTURE

`Public/Ecosystem/AGT Venture.png` is a 1254 x 1254 transparent 32-bit RGBA PNG, 210,054 bytes. It shows a red angular A-like mark without a visible AGT VENTURE wordmark. The transparent background and square canvas are convenient, but the symbol alone does not identify the partner or its role. **Requires owner confirmation** and a complete wordmark/light-dark variant before use.

The supplied `https://agt-venture.spudblocks.com/` reference resolved to the SPUDBLOCKS site, so AGT VENTURE branding could not be independently compared to a current official page.

**Relationship note:** Logo appearance does not establish ownership, funding, or legal relationships. Use the relationship wording in the approved partner source document only after resolving its conflicting website-verification notes.

## E. Venture Assets

All four screenshots are opaque 1280 x 1280 WebP files. They are square captures of desktop product pages, not mobile captures. Their source UI is legible when displayed large but text/details will become small in a compact card or mobile viewport. Use a large editorial frame or separately approved crop; obtain actual mobile screenshots before claiming mobile-product behavior. Verify each capture still reflects the current live product.

### Undergraduate HUB Library

- **Logo:** `Public/Ventures/Library/Logo.png` is a 1254 x 1254 transparent navy UH monogram. It is byte-identical to the general navy mark and the Journal/Cover Studio `Logo.png` files. It does not visually distinguish the Library venture. **Requires owner confirmation** as an intentional venture mark; otherwise request a distinct approved venture lockup.
- **Screenshot:** `Public/Ventures/Library/library.undergraduatehub.com-2026-12-27-1245.webp` (832,456 bytes). Clear, wide-looking product composition placed in a square 1280 x 1280 capture. Useful visible sections include the top navigation (Home, Books, Categories, About, Contact, Member Login), illustrated hero, reading-program statement, Library CTA/account actions, search, and book-category discovery.
- **Quality/use:** Crisp and visually useful at large scale. The product UI is light, editorial, and separate from the parent company’s dark corporate direction; it can still represent the venture within a consistent portfolio frame. The hero illustration visibly includes “East West University” signage. Confirm image rights and ensure its use does not imply an unverified university affiliation. Screenshot status/currentness also needs owner confirmation.

### Undergraduate HUB Journal

- **Logo:** `Public/Ventures/Journal/Logo.png` is the same exact navy UH monogram as the general mark and the Library/Cover Studio copies. It is not a distinct Journal wordmark. **Requires owner confirmation** as an intentional shared mark.
- **Screenshot:** `Public/Ventures/Journal/journal.undergraduatehub.com-2026-12-27-1246.webp` (247,482 bytes). Useful sections include the navigation (Home, Articles, Categories, About, Contact, Login, Join), the large editorial headline “A place for your point of view,” article/writing list, and a featured illustrated card.
- **Quality/use:** Clear editorial hierarchy and suitable as a large product-showcase candidate. Its light editorial interface differs from the parent company visual system but can be presented as an independent venture. Verify the screenshot is current and confirm the rights/approval for the article illustration visible in it.

### UH Cover Studio

- **Logo:** `Public/Ventures/Cover-Studio/Logo.png` is the same exact navy UH monogram as the general mark, Library, and Journal. **Requires owner confirmation** as an intentional shared mark; no distinct Cover Studio identity is represented by this file.
- **Screenshot:** `Public/Ventures/Cover-Studio/cover-gen.undergraduatehub.com-2026-12-27-1251.webp` (67,752 bytes). Shows the create-cover flow, form fields for academic/course title, course code, semester, student name/ID, instructor, submission date, a live cover preview, and template exploration. The form preview footer says “Example data only”; names/course identifiers shown are sample data and should not be represented as real people or activity.
- **Quality/use:** The UI is clearly legible and demonstrates product functionality. The screenshot’s dashboard metrics and unsupported claims are listed in Section I. **Requires owner confirmation** before use as evidence or marketing material; do not crop or present the metrics as verified.

### Undergraduate HUB E-Sports

- **Logo:** `Public/Ventures/E-Sports/logo.png` is a distinct, transparent 1254 x 1254 RGBA PNG, 2,066,482 bytes. It shows a detailed cyan/blue/violet neon dragon wrapped around a UH-like monogram. The identity is immediately gaming-oriented and distinguishable from the corporate monogram, but the detail and large byte size may not scale well in compact navigation. **Requires owner confirmation** of official status and approved small-size variants; optimize only after approval.
- **Screenshot:** `Public/Ventures/E-Sports/e-sports.undergraduatehub.com-2026-12-27-1253.webp` (378,302 bytes). Shows dark gaming branding, tournament/ranking/community/contact navigation, Login/Register actions, an upcoming-tournaments section, feature summaries, and a footer. The empty state reads “No upcoming tournaments are published yet,” and community channels are marked “Coming soon.”
- **Quality/use:** Strong visual identity and clear gaming context, but it is more neon/gradient-heavy than the parent corporate direction. The page does not explicitly display an “In Development” status. If used in a corporate portfolio, pair it with the confirmed in-development status; do not imply every visible feature is live. Confirm screenshot date/currentness and product-feature status.

## F. Upcoming Venture Asset Gaps

No logo, screenshot, or dedicated image file was found for any of the following planned ventures:

| Venture | Missing assets | Recommended future approved materials |
|---|---|---|
| Undergraduate Driving School | No logo, training/vehicle photo, or interface capture. | Approved venture identity; real, licensed driving instruction/vehicle imagery; genuine interface only after a product exists. Keep visibly planned until launch. |
| Undergraduate TOUR HUB | No logo, destination/trip imagery, or interface capture. | Approved identity; licensed or owner-supplied destination/travel photographs; authentic product UI only after it exists. Keep visibly planned until launch. |
| Undergraduate SHOP | No logo, product imagery, or interface capture. | Approved identity; approved product photography/catalog examples; genuine UI only after it exists. Keep visibly planned until launch. |

Do not create fictional marks, product screens, or claims. Keep these initiatives visually distinct from operating ventures and do not make the absence of assets look like a launched product.

## G. Technical Asset Inventory

“Alpha” describes actual file transparency where checked, not the black background used by the image preview tool. All displayed ratios are width:height. PNG/JFIF dimensions and pixel-format/alpha observations came from the local Windows image API; WebP dimensions and transparency came from the browser’s native decoder and canvas. Hashes were computed with SHA-256. File sizes are exact bytes.

| File | Format | Dimensions / ratio | Bytes | Transparency / appearance | Duplicate / technical note |
|---|---|---:|---:|---|---|
| `Public/Company/Ashik.png` | PNG | 1254 x 1254 / 1:1 | 1,747,316 | Opaque 24-bit RGB; white photo background. | Unique; high-resolution portrait is large for its dimensions. |
| `Public/Company/Jannat.jfif` | JFIF/JPEG | 680 x 680 / 1:1 | 32,758 | Opaque 24-bit RGB; white illustration background. | Unique; visually an avatar illustration, not a photo. |
| `Public/Ecosystem/AGT Venture.png` | PNG | 1254 x 1254 / 1:1 | 210,054 | RGBA; sampled corners fully transparent; red symbol. | Unique. |
| `Public/Ecosystem/saga-logo.png` | PNG | 1254 x 1254 / 1:1 | 673,408 | Opaque 24-bit RGB; white symbol on black field. | Unique; background is part of the image, not transparent. |
| `Public/Ecosystem/spudblocks..png` | PNG | 5010 x 5009 / ~1.0002:1 | 264,297 | RGBA; sampled corners fully transparent; gradient symbol. | Unique; unusually large pixel dimensions; filename contains a double period. |
| `Public/images/Bold Black U-H Heraldic Monogram.png` | PNG | 1254 x 1254 / 1:1 | 259,959 | RGBA; sampled corners fully transparent; black mark. | Exact duplicate of `Public/og/Bold Black U-H Heraldic Monogram.png`; SHA-256 `B01ABC73107D16E2D1A3259CA691CFB63C02B50DB2009B15F485E4D795EB9317`. |
| `Public/images/Logo-Main-Nevy-Blue.png` | PNG | 1254 x 1254 / 1:1 | 558,798 | RGBA; sampled corners fully transparent; dark navy mark. | Exact duplicate of all three venture `Logo.png` files below; SHA-256 `2FBF1E74553EB7DACF763758555656B1CAA96283948052CE5FE3A2E0B7CAE171`. Filename spells “Nevy.” |
| `Public/images/White UH Monogram Emblem.png` | PNG | 1254 x 1254 / 1:1 | 569,067 | RGBA; sampled corners fully transparent; white mark. | Unique. |
| `Public/og/Bold Black U-H Heraldic Monogram.png` | PNG | 1254 x 1254 / 1:1 | 259,959 | RGBA; sampled corners fully transparent; black mark. | Exact duplicate of black mark above; not 1200 x 630. |
| `Public/Ventures/Cover-Studio/cover-gen.undergraduatehub.com-2026-12-27-1251.webp` | WebP | 1280 x 1280 / 1:1 | 67,752 | Opaque; browser canvas found zero non-opaque pixels. | Unique; includes unverified metrics. |
| `Public/Ventures/Cover-Studio/Logo.png` | PNG | 1254 x 1254 / 1:1 | 558,798 | RGBA; sampled corners fully transparent; dark navy mark. | Exact duplicate of general navy mark; hash above. |
| `Public/Ventures/E-Sports/e-sports.undergraduatehub.com-2026-12-27-1253.webp` | WebP | 1280 x 1280 / 1:1 | 378,302 | Opaque; browser canvas found zero non-opaque pixels. | Unique. |
| `Public/Ventures/E-Sports/logo.png` | PNG | 1254 x 1254 / 1:1 | 2,066,482 | RGBA; sampled corners fully transparent; detailed neon dragon mark. | Unique; large for a square logo export. |
| `Public/Ventures/Journal/journal.undergraduatehub.com-2026-12-27-1246.webp` | WebP | 1280 x 1280 / 1:1 | 247,482 | Opaque; browser canvas found zero non-opaque pixels. | Unique. |
| `Public/Ventures/Journal/Logo.png` | PNG | 1254 x 1254 / 1:1 | 558,798 | RGBA; sampled corners fully transparent; dark navy mark. | Exact duplicate of general navy mark; hash above. |
| `Public/Ventures/Library/library.undergraduatehub.com-2026-12-27-1245.webp` | WebP | 1280 x 1280 / 1:1 | 832,456 | Opaque; browser canvas found zero non-opaque pixels. | Unique; largest WebP capture. |
| `Public/Ventures/Library/Logo.png` | PNG | 1254 x 1254 / 1:1 | 558,798 | RGBA; sampled corners fully transparent; dark navy mark. | Exact duplicate of general navy mark; hash above. |

**Duplicate findings:** 17 files yield 13 unique byte contents. Two duplicate groups were established by full SHA-256 hashes: the black company monogram and its `og/` copy; and the navy company monogram copied into Library, Journal, and Cover Studio folders. No other files had matching hashes.

**Optimization observations:** The four WebP screenshots are already compressed and range from 67,752 to 832,456 bytes; their square captures may need approved editorial crops or smaller responsive derivatives for actual use. Ashik’s photo and E-Sports logo are comparatively large. The 5010 x 5009 SPUDBLOCKS PNG is a potential delivery concern if served at original size. These are recommendations only; no files were optimized in this task.

## H. Design Suitability

The approved brand direction is a premium dark corporate system with black/charcoal, white, and restrained cobalt. Asset suitability does not override approval or content-verification requirements.

| Website use | Recommendation |
|---|---|
| Homepage hero | **No verified hero asset.** Do not use a venture screenshot as a substitute company hero. Request an approved corporate visual, or use a deliberate design built from an approved company wordmark/mark. |
| Company introduction / About | Ashik’s photo is a strong photographic candidate after identity/consent approval and responsive optimization. Jannat’s file is an illustration, not a photo; do not present it as a photograph. Confirm whether an approved founder photo exists or whether the avatar is intentionally approved. |
| Venture showcase | Library, Journal, and Cover Studio screenshots are useful large product candidates after currentness, imagery rights, and visible-claim checks. E-Sports screenshot is useful only with a clear in-development label and confirmed feature status. Their light and neon product identities should remain distinct from the corporate shell. |
| Ecosystem section | No partner logo is cleared for use. Prefer text-only partner names pending owner-approved complete logos; the current image marks are incomplete, opaque-background, or visually unverified. |
| Header / navigation | No approved full company wordmark is present. Candidate monograms can work only as symbols after owner approval; do not call them a complete logo. |
| Footer | Same as header. Obtain an approved full lockup or explicit approval for a symbol plus brand-name text treatment. |
| Social preview | Missing. Request/create an approved 1200 x 630 branded preview; the existing square OG file is only a duplicate black monogram. |
| Mobile | No mobile product captures are included. Obtain mobile screenshots or approved crops; dense full-page square captures will be hard to read when scaled into small layouts. Test monogram/favicon variants at actual target sizes. |

## I. Unverified Claims and Embedded Content

The Cover Studio screenshot visibly displays these numerical claims. None was found in the approved company/venture content documents inspected for this task; treat each as **unverified** and do not publish as a fact until the owner confirms the measurement, time period, source, and currency basis:

| Screenshot label | Visible value | Verification state |
|---|---:|---|
| Students Served | 5,478 | Unverified |
| Forms Generated | 7,859 | Unverified |
| Estimated Time Saved | 15,718 min | Unverified |
| Estimated Value Served | ৳78,590 | Unverified; calculation basis/currency period not shown |

Other visible claims or content that need checking before the screenshot is used as promotional evidence:

- Cover Studio claims “in minutes,” “Free to use,” “A4 document format,” and “No account required.” The repository’s website content confirms the product is described as free, but does not establish the other exact operational claims; confirm current behavior and wording.
- Cover preview includes a sample academic title, course code, semester, student name/ID, instructor, and an “Example data only” label. These are examples, not verified user or institution data.
- Library screenshot artwork visibly names East West University. The reviewed company/venture documents do not establish an affiliation or usage permission. Confirm rights and avoid implying a relationship without evidence.
- Journal screenshot contains a featured article illustration. Its source/license and continued presence on the live product were not verified.
- E-Sports screenshot shows navigation and sections for tournaments, rankings, community, login/register, plus a message that no upcoming tournaments are published and community channels are “Coming soon.” The capture does not itself label the venture “In Development”; verify feature availability and display the documented status separately.

No other numeric marketing metrics were identified in the reviewed screenshots. Dates/course identifiers in the Cover Studio example preview are sample content, not business metrics.

## J. Missing Assets

- Approved full Undergraduate HUB wordmark in horizontal and, if needed, stacked variants, with dark/light versions.
- Approved icon-only/favicon asset with tested small-size legibility.
- A designed wide Open Graph/social image in the recommended 1200 x 630 format.
- Approved, current partner logo lockups for SPUDBLOCKS, SAGA LAB, and AGT VENTURE, with appropriate light/dark treatments and transparent versions where supplied by owners.
- Distinct approved venture marks for Library, Journal, and Cover Studio, unless the owner confirms intentional use of the shared UH mark.
- Confirmed founder photograph(s) and permission for corporate publication; the current Jannat image is an illustration.
- Company-level hero/corporate imagery suitable for the approved dark editorial direction. The existing screenshots represent product sites, not a corporate hero.
- Mobile product screenshots for the existing ventures if mobile product behavior is to be shown.
- No assets at all for Driving School, TOUR HUB, or SHOP; collect only after approved visual identities and authentic materials exist.
- Local Manrope/Inter fonts, SVG brand/icon assets, and a favicon are absent from the current asset tree; obtain only if the website implementation requires approved local assets.

## K. Owner Confirmation Required

1. Which company mark is the approved primary logo: navy monogram, black heraldic monogram, or another/full wordmark? Are navy and black variants both official?
2. Is the white monogram the approved dark-background variant, and is any complete wordmark available for headers/footers?
3. Are the founder images approved for publication, and does `Jannat.jfif` intentionally represent the named co-founder? If founder photography is intended, provide/approve an actual portrait and crop.
4. Are the AGT and SAGA symbols official current logos, and can complete wordmarks/light-dark variants be supplied? Are the partner URLs in the project document accurate? The browser check redirected both to SPUDBLOCKS.
5. Is `spudblocks..png` an approved alternate SPUDBLOCKS mark? It differs from the current site’s white icon-plus-wordmark and lacks text.
6. Are Library, Journal, and Cover Studio intentionally using the exact same UH monogram as their venture mark, or are distinct official logos missing?
7. Are the four product screenshots current and approved for public corporate-site use? Confirm rights for the Library hero illustration/university signage and Journal article image.
8. Confirm the four Cover Studio dashboard metrics, their calculation/source/date, the currency basis for ৳78,590, and the current “in minutes,” A4, and no-account claims.
9. Confirm E-Sports’ current development status and which displayed features are available now versus planned/empty-state content.
10. What image/brand materials are approved for the corporate homepage hero and 1200 x 630 social preview?

## L. Asset Readiness Assessment

Labels apply to intended website use, not deletion or modification. “Suitable candidate” does not mean official approval.

| Asset / asset group | Classification | Intended use / limitation |
|---|---|---|
| `Public/images/Logo-Main-Nevy-Blue.png` | **Requires owner confirmation** | Best navy symbol candidate on light surfaces; not a full lockup; copied in three venture folders. |
| `Public/images/White UH Monogram Emblem.png` | **Requires owner confirmation** | Best white symbol candidate on dark surfaces; not a full lockup. |
| `Public/images/Bold Black U-H Heraldic Monogram.png` | **Requires owner confirmation** | Black symbol candidate on light surfaces; approval and relation to navy variant unknown. |
| `Public/og/Bold Black U-H Heraldic Monogram.png` | **Requires replacement** for OG use | Duplicate square mark, not a social preview; do not modify/delete the original during this task. |
| `Public/Company/Ashik.png` | **Suitable after optimization** | Formal portrait candidate; owner must confirm identity, consent, and corporate publication. |
| `Public/Company/Jannat.jfif` | **Requires replacement** if founder photography is intended; otherwise **requires owner confirmation** | Avatar illustration, not a photo; confirm identity/approved use before any representation. |
| `Public/Ecosystem/spudblocks..png` | **Requires owner confirmation** | Transparent gradient symbol candidate; no wordmark and differs from current SPUDBLOCKS site header. |
| `Public/Ecosystem/saga-logo.png` | **Requires owner confirmation** | White symbol on opaque black background; no wordmark; SAGA site comparison unavailable. |
| `Public/Ecosystem/AGT Venture.png` | **Requires owner confirmation** | Transparent red symbol only; no wordmark; AGT site comparison unavailable. |
| `Public/Ventures/Library/Logo.png`, `Public/Ventures/Journal/Logo.png`, `Public/Ventures/Cover-Studio/Logo.png` | **Requires owner confirmation** | Exact copies of the navy parent monogram; confirm intentional shared identity or supply distinct approved marks. |
| `Public/Ventures/E-Sports/logo.png` | **Requires owner confirmation** | Distinct transparent gaming mark; confirm approval and obtain small-size variant; large 2,066,482-byte file. |
| Library WebP screenshot | **Suitable after optimization** | Useful product-showcase candidate; confirm currentness and rights for East West University-signage artwork. |
| Journal WebP screenshot | **Suitable after optimization** | Useful editorial product-showcase candidate; confirm screenshot currentness and featured illustration rights. |
| Cover Studio WebP screenshot | **Requires owner confirmation** | Useful UI evidence, but dashboard metrics and feature claims are unverified. |
| E-Sports WebP screenshot | **Requires owner confirmation** | Visually strong gaming product candidate; current feature status and development label need verification. |
| Driving School assets | **Missing** | No files found. Do not fabricate. |
| TOUR HUB assets | **Missing** | No files found. Do not fabricate. |
| SHOP assets | **Missing** | No files found. Do not fabricate. |
| Full company wordmark, favicon, corporate hero image, approved social preview, fonts, approved complete partner lockups | **Missing** | Request/approve before production use. |

## Directory Review

Current structure is uppercase `Public/Company`, `Public/Ecosystem`, `Public/Ventures/{Cover-Studio,E-Sports,Journal,Library}`, `Public/images`, and `Public/og`. The guidelines recommend lowercase `public/` and a nested `images/{brand,company,ventures,ecosystem,icons}`, `fonts/`, and `og/` organization. Missing recommended folders include `brand`, `company` under `images`, `ventures` under `images`, `ecosystem` under `images`, `icons`, and `fonts`; do not create or move them during this task.

Naming inconsistencies include mixed capitalization and spaces (`Logo-Main-Nevy-Blue.png`, `White UH Monogram Emblem.png`, `AGT Venture.png`), generic repeated `Logo.png`, the apparent “Nevy” spelling in the navy candidate filename, and `spudblocks..png` with a double dot. Venture folder naming uses `E-Sports` rather than the guideline example `esports`. The `Public/` versus lowercase `public/` case difference is a case-sensitive deployment risk. No names or directories were changed.

## Audit Method and Limitations

- Visually opened all 17 repository assets. The image viewer could not decode the JFIF, so that file was opened and inspected in the browser instead.
- Used the browser’s native WebP decoder and canvas to verify all four screenshot dimensions and that all pixels are opaque.
- Used Windows `System.Drawing` to inspect PNG/JFIF dimensions, pixel format, and sampled alpha corners; computed SHA-256 hashes across all assets.
- Opened the three partner reference URLs without downloading assets. All three browser sessions ended at `https://www.spudblocks.com/`; therefore only the current SPUDBLOCKS site branding was compared. SAGA LAB and AGT VENTURE branding remain unverified.
- Transparency classification for PNGs uses pixel format plus sampled corners; this is not an exhaustive alpha-pixel scan. No image files were modified, re-encoded, optimized, or downloaded.
