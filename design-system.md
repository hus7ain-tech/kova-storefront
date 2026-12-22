# Design System Architecture

A high-contrast, editorial design system pairing stark architectural black (`#000000`), crisp white (`#FFFFFF`), and warm neutral stone (`#ECECEC`) surfaces with refined bronze/gold micro-accents (`#CB9D76` / `#CEA04C`), zero-radius structural grids, dramatic light-weight serif display typography, and fluid directional sweep interactions.

---

## 1. Color Palette

### 1.1 Surface & Canvas Hierarchy

| Token Role | Exact Value | Usage Context |
|---|---|---|
| **Primary Light Canvas** | `#FFFFFF` | Base page background and alternating primary content bands |
| **Warm Neutral Surface Band** | `#ECECEC` (`rgb(236, 236, 236)`) | Alternating section bands, icon wells on white bands, configurator panels, credential cards |
| **Auxiliary Neutral Surfaces** | `#F4F4F5`, `#E4E4E4` | Subtle utility backgrounds and secondary fill tokens |
| **Primary Dark Canvas** | `#000000` | Full-bleed hero backdrop, mid-page photographic banner, inverted feature panel, full-screen menu overlay, and footer |
| **Card Surface on Neutral Bands** | `#FFFFFF` | Structured grid cards, multi-column callout strips, and testimonial bento cards nested inside `#ECECEC` bands |
| **Footer Architectural Grid Overlay** | `#000000` + `rgba(255, 255, 255, 0.035)` | `1px` vertical/horizontal hairline pattern repeating at `64px × 64px` (`background-size: 64px 64px`) |

### 1.2 Interactive Hover Washes & Photographic Scrims

- **Light Tile Diagonal Hover Wash** (`opacity: 0 → 1`):
  `linear-gradient(135deg, #FFFFFF 0%, #F7EFE9 50%, #EAD6C3 100%)`
- **Dark Tile Diagonal Hover Wash** (`opacity: 0 → 1`):
  `linear-gradient(135deg, #000000 0%, #1A1A1A 55%, #3A3A3A 100%)`
- **Hero Dual Photographic Scrim**:
  - Vertical: `linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.20) 50%, rgba(0, 0, 0, 0.40) 100%)`
  - Horizontal: `linear-gradient(to right, rgba(0, 0, 0, 0.70) 0%, rgba(0, 0, 0, 0) 50%, transparent 100%)`
- **Mid-Page Dark Banner Dual Scrim**:
  - Horizontal: `linear-gradient(to right, #000000 0%, rgba(0, 0, 0, 0.80) 50%, rgba(0, 0, 0, 0) 100%)`
  - Vertical: `linear-gradient(to top, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.30) 100%)`

### 1.3 Frosted Chrome & Floating Overlay Surfaces

| Component | Resting Background | Active / Scrolled / Hover State |
|---|---|---|
| **Fixed Top Navigation Bar** | `rgba(10, 10, 10, 0)` (transparent) | `rgba(10, 10, 10, 0.62)` with `backdrop-filter: blur(20px) saturate(1.3)` |
| **Sticky Anchor Sub-Navigation** | `rgba(255, 255, 255, 0.90)` with `backdrop-filter: blur(8px)` | Remains pinned beneath primary header (`top: 80px`) |
| **Header Menu Trigger** | `rgba(0, 0, 0, 0.50)` with `backdrop-filter: blur(10px)` | Hover: `rgba(0, 0, 0, 0.72)` |
| **Overlay Close Control** | Outer `#FFFFFF` (`rgba(0, 0, 0, 0.08)` 1px ring), Inner `#000000` | Inner chip shifts to `#CB9D76` with `#000000` lines |
| **Floating Scroll-to-Top Button** | `rgba(0, 0, 0, 0.60)` with `backdrop-filter: blur(10px)` | Hover: `#FFFFFF` fill with `#000000` text/icon |
| **Mobile Sticky Bottom Action Bar** | `rgba(0, 0, 0, 0.78)` (`< 768px` only) | — |
| **Footer Status Pill** | `rgba(255, 255, 255, 0.10)` with `10px` dot (`rgba(255, 255, 255, 0.40)`) | — |

### 1.4 Accent Colors & Semantic Highlights

| Accent Role | Exact Hex | Usage |
|---|---|---|
| **Warm Bronze Accent** | `#CB9D76` (`rgb(203, 157, 118)`) | Header phone icon stroke, global `:focus-visible` outlines, FAQ toggle hover fill, active link highlights, card accent bar endpoints |
| **Warm Gold Accent** | `#CEA04C` (`rgb(206, 160, 76)`) | Rating stars inside inverted dark panels; midpoint of testimonial card bottom bar (`linear-gradient(to right, #CB9D76 0%, #CEA04C 50%, #CB9D76 100%)`) |
| **Warm Champagne Ink** | `#E9E1D6` | Oversized display metric numerals and editorial callout statements on dark surfaces |
| **Emerald Rating Highlight** | `#00B67A` | Compact `14×14px` rating stars in dark hero trust strip |
| **Circular Quick-Action Button** | `#25D366` (Hover: `#1EBE5B`) | Header quick-messaging circular action button with `#FFFFFF` stroke icon |

### 1.5 Button Color Tokens (Resting → Hover / Focus-Visible)

| Button Variant | Resting State | Hover / Active / Focus State |
|---|---|---|
| **Primary Dark Pill (Light Canvas)** | `#000000` fill, `#FFFFFF` label, `#FFFFFF` icon circle (`#000000` icon) | Left-to-right wipe to `#FFFFFF` fill, `#000000` label, `#000000` icon circle (`#FFFFFF` icon) |
| **Primary Light Pill (Dark Canvas)** | `#FFFFFF` fill, `#000000` label, `#000000` icon circle (`#FFFFFF` icon) | Left-to-right wipe to `#000000` fill, `#FFFFFF` label, `#FFFFFF` icon circle (`#000000` icon) |
| **Outline Pill (Dark Canvas)** | `transparent` fill, `#FFFFFF` label, `inset 0 0 0 1px rgba(255, 255, 255, 0.45)`, `#FFFFFF` icon circle (`#000000` icon) | Left-to-right wipe to `#FFFFFF` fill, `#000000` label, ring removed, `#000000` icon circle (`#FFFFFF` icon) |
| **Outline Pill (Light Canvas)** | `transparent` fill, `#000000` label, `inset 0 0 0 1px rgba(0, 0, 0, 0.30)`, `#000000` icon circle (`#FFFFFF` icon) | Left-to-right wipe to `#000000` fill, `#FFFFFF` label, `#FFFFFF` icon circle (`#000000` icon) |
| **Anchor Pills & Circular Steppers** | `transparent` fill, `#000000` label/icon, `inset 0 0 0 1px #C3C4C7` | `#000000` fill, `#FFFFFF` label/icon (and `#000000` inset border on pills) |
| **Segmented Option Chips** | `#FFFFFF` fill, `#000000` label (on `#ECECEC` panels) | Selected: `#000000` fill, `#FFFFFF` label |

### 1.6 Borders, Dividers & Structural Hairlines

- **Matrix, Grid & Sub-Nav Hairline**: `1px solid rgba(195, 195, 198, 0.70)` (`#C3C3C6` at `70%` opacity)
- **Solid Neutral Ring / Section Divider**: `1px solid #C3C4C7` (`rgb(195, 196, 199)`)
- **Subtle Content Hairline (Lists, Accordions, Panel Rules)**: `1px solid rgba(0, 0, 0, 0.15)`
- **High-Contrast Step Header Rule**: `1px solid #000000`
- **Dark-Surface Hairlines**:
  - Footer bottom separator: `1px solid rgba(255, 255, 255, 0.15)`
  - Scrolled fixed header bottom rule: `inset 0 -1px 0 rgba(255, 255, 255, 0.10)`
  - Dark outline circular icon ring: `inset 0 0 0 1px rgba(255, 255, 255, 0.45)`

### 1.7 Text Color Hierarchy

| Hierarchy Level | Color Value | Usage |
|---|---|---|
| **Primary Light-Mode Ink** | `#000000` | Headings (`h1`–`h3`), primary step titles, interactive controls, key table values |
| **Secondary Body Copy (Card)** | `rgba(0, 0, 0, 0.75)` | Feature grid card descriptions |
| **Muted Body, Eyebrows & Labels** | `#615E5E` (`rgb(97, 94, 94)`) | Section intro copy, uppercase eyebrows, table keys, FAQ answers, metric captions |
| **De-emphasized Split Clause** | `rgba(0, 0, 0, 0.55)` | Secondary half of two-tone editorial summary statements |
| **Primary Dark-Mode Ink** | `#FFFFFF` | Dark-canvas headings, inverted buttons, active links |
| **Warm Dark-Panel Display Ink** | `#E9E1D6` | Oversized numeric stat & highlight statement on `#000000` bento panel |
| **Hero Body & Rating Text** | `rgba(255, 255, 255, 0.85)` | Hero lead paragraph and trust indicator label |
| **Hero Scroll Cue & Footer Lead** | `rgba(255, 255, 255, 0.70)` | Secondary hero microcopy and footer narrative paragraph |
| **Dark Banner Body / Eyebrows** | `rgba(255, 255, 255, 0.65)` (body) / `rgba(255, 255, 255, 0.60)` (eyebrows, legal lines) | Mid-page dark banner secondary copy and footer legal rows |
| **Footer Column Headers** | `rgba(255, 255, 255, 0.50)` | Uppercase navigation category labels |
| **Footer Navigation Links** | `#C1C0C1` → Hover `#FFFFFF` | Multi-column footer directory links |

---

## 2. Typography

### 2.1 Font Families & Substitutes

- **Observed Display Serif Stack**: `Reckless, Georgia, "Times New Roman", serif`
  - Loaded via self-hosted WOFF2 `@font-face` (`font-display: swap`), primarily **Light (`300`)** normal & italic, with variable range `100 900`.
- **Observed Primary UI & Body Sans Stack**: `"Lenia Sans", "Helvetica Neue", Helvetica, Arial, sans-serif`
  - Loaded via self-hosted WOFF2 `@font-face` (`400` regular/italic, `500` medium, `700` bold).
  - *(Base `<body>` stylesheet rule declares `Satoshi, "Helvetica Neue", Helvetica, Arial, sans-serif` at `17px` / `1.55`, overridden by `"Lenia Sans"` across `<main>` and `<footer>`.)*
- **Closest Google Fonts Equivalents *(inferred substitutes)*:**
  - **Display Serif (`Reckless` Light 300)**: [`Newsreader`](https://fonts.google.com/specimen/Newsreader) (weight `300`, tight `-0.02em` tracking) for editorial poise and crisp serifs, or [`Cormorant Garamond`](https://fonts.google.com/specimen/Cormorant+Garamond) (`300`) / [`Instrument Serif`](https://fonts.google.com/specimen/Instrument+Serif) (`400`) for high-contrast display scale.
  - **Body & UI Sans (`Lenia Sans` / `Satoshi`)**: [`Plus Jakarta Sans`](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (`400`, `500`, `700`) or [`DM Sans`](https://fonts.google.com/specimen/DM+Sans) / [`Inter`](https://fonts.google.com/specimen/Inter) for clean geometric proportions and crisp uppercase micro-labels.

### 2.2 Desktop Type Scale (`1440px` Viewport, `1rem = 16px`)

| Element Role | Family | Size (`px` / `rem`) | Weight | Line-Height | Letter-Spacing | Transform |
|---|---|---|---|---|---|---|
| **Oversized Bento Stat** | `Reckless` | `128px` / `8rem` | `300` | `0.85` (`108.8px`) | `-2.56px` (`-0.02em`) | `none` |
| **Hero `h1`** | `Reckless` | `112px` / `7rem` | `300` | `0.95` (`106.4px`) | `-2.24px` (`-0.02em`) | `none` |
| **Footer `h2`** | `Reckless` | `88px` / `5.5rem` | `300` | `0.98` (`86.24px`) | `-1.76px` (`-0.02em`) | `none` |
| **Standard Section `h2`** | `Reckless` | `76px` / `4.75rem` | `300` | `1.00` (`76px`) | `-1.52px` (`-0.02em`) | `none` |
| **Dark Banner `h2`** | `Reckless` | `72px` / `4.5rem` | `300` | `1.02` (`73.44px`) | `-1.44px` (`-0.02em`) | `none` |
| **Comparison `h3` / 4-Col Metrics** | `Reckless` | `52px` / `3.25rem` | `300` | `0.95–1.00` | `-1.04px` (`-0.02em`) / `-5.2px` (`-0.1em`) | `none` |
| **Configurator Stepper Count** | `Reckless` | `48px` / `3rem` | `300` | `1.00` (`48px`) | `-4.8px` (`-0.1em`) | `none` |
| **Credentials Strip `h2`** | `Reckless` | `40px` / `2.5rem` | `300` | `1.10` (`44px`) | `-0.8px` (`-0.02em`) | `none` |
| **Panel Heading** | `Reckless` | `36px` / `2.25rem` | `300` | `1.10` (`39.6px`) | `-0.72px` (`-0.02em`) | `none` |
| **Feature Card `h3` / Steps / FAQ `summary`** | `Reckless` | `32px` / `2rem` | `300` | `1.05–1.15` | `-0.64px` (`-0.02em`) | `none` |
| **Two-Tone Editorial Statement** | `Lenia Sans` | `32px` / `2rem` | `400` | `1.25` (`40px`) | `-0.32px` (`-0.01em`) | `none` |
| **Inverted Bento Statement** | `Lenia Sans` | `28px` / `1.75rem` | `400` | `1.25` (`35px`) | `normal` | `none` |
| **Testimonial Blockquote** | `Lenia Sans` | `26px` / `1.625rem` | `500` | `1.30` (`33.8px`) | `-0.26px` (`-0.01em`) | `none` |
| **Numbered List Item Title** | `Lenia Sans` | `22px` / `1.375rem` | `500` | `1.55` (`34.1px`) | `-0.22px` (`-0.01em`) | `none` |
| **Hero Lead & Section Intro `p`** | `Lenia Sans` | `20px` / `1.25rem` | `400` | `1.55` (`31px`) | `normal` | `none` |
| **Dark Banner & Footer Lead `p`** | `Lenia Sans` | `18px` / `1.125rem` | `400` | `1.60` (`28.8px`) | `normal` | `none` |
| **Base Body & FAQ Answer** | `Lenia Sans` | `17px` / `1.0625rem` | `400` | `1.55–1.60` | `normal` | `none` |
| **Primary Pill CTA Label** | `Lenia Sans` | `17px` / `1.0625rem` | `500` | `1.00` (`17px`) | `normal` | `none` |
| **Header Utility Link / Card Body `p`** | `Lenia Sans` | `16px` / `1rem` | `400` | `1.55–1.60` | `normal` | `none` |
| **Spec Value (`dd`), Metric Subcopy, Footer Links** | `Lenia Sans` | `15px` / `0.9375rem` | `400` | `1.55` (`23.25px`) | `normal` | `none` |
| **Sub-Nav Pills & Option Chips** | `Lenia Sans` | `14px` / `0.875rem` | `500` | `1.55` (`21.7px`) | `normal` | `none` |
| **Section Eyebrows / Kickers** | `Lenia Sans` | `13px` / `0.8125rem` | `500` | `1.20` (`15.6px`) | `1.04px` (`0.08em`) | `uppercase` |
| **Card Indices (`01`–`06`), Small Captions** | `Lenia Sans` | `13px` / `0.8125rem` | `400` | `1.55` (`20.15px`) | `0.52px` (`0.04em`) / `normal` | `none` |
| **Step Tags, Footer Category Headers** | `Lenia Sans` | `12px` / `0.75rem` | `500` | `1.20` (`14.4px`) | `0.96px` (`0.08em`) | `uppercase` |
| **Spec Keys (`dt`), Attribution Sublabels** | `Lenia Sans` | `11px` / `0.6875rem` | `500` | `1.20` (`13.2px`) | `0.88px` (`0.08em`) | `uppercase` |

*(Note: `h4` headings are not utilized in this architecture.)*

### 2.3 Heading-to-Body Size Ratios

Computed relative to the `17px` base body size (and `16px` card/step body copy):

- **`H1` (`112px`) / Body**: **`6.59×`** (`7.00×` vs `16px`)
- **`H2` Footer (`88px`) / Body**: **`5.18×`** (`5.50×` vs `16px`)
- **`H2` Standard Section (`76px`) / Body**: **`4.47×`** (`4.75×` vs `16px`)
- **`H2` Dark Banner (`72px`) / Body**: **`4.24×`** (`4.50×` vs `16px`)
- **`H2` Credentials Strip (`40px`) / Body**: **`2.35×`** (`2.50×` vs `16px`)
- **`H3` Comparison Card (`52px`) / Body**: **`3.06×`** (`3.25×` vs `16px`)
- **`H3` Grid Card / Step / FAQ (`32px`) / Body**: **`1.88×`** (`2.00×` vs `16px`)

### 2.4 Responsive Scaling (`390px` Mobile → `1440px` Desktop)

Typography steps via discrete utility breakpoints (`640px`, `768px`, `1024px`, `1280px`, `1536px`) rather than fluid `clamp()`:

- **`h1`**: `56px` → `112px`
- **Standard `h2`**: `44px` → `76px` | **Dark Banner `h2`**: `44px` → `72px` | **Footer `h2`**: `48px` → `88px` | **Credentials `h2`**: `32px` → `40px`
- **Comparison `h3`**: `40px` → `52px` | **Feature Card `h3`**: `28px` → `32px`
- **4-Col Metric Numeral**: `48px` → `52px` | **Bento Oversized Stat**: `96px` → `128px`
- **Hero Lead**: `18px` → `20px` | **Blockquote**: `22px` → `26px` | **FAQ Question**: `26px` → `32px`
- **Primary Pill CTA**: `14px` (`< 768px`) → `17px` (`>= 768px`)

---

## 3. Section Rhythm (Top to Bottom)

Global outer container uses `max-width: 1820px`, centered, with responsive horizontal padding: `24px` (`< 768px`) → `40px` (`768px–1023px`) → `64px` (`>= 1024px`). Standard bands alternate between `#FFFFFF` and `#ECECEC` with `128px` (`8rem`) vertical padding (expanding to `160px` on mid-page emphasis bands), punctuated by `#000000` full-bleed photographic anchors.

| # | Section Archetype | Surface | Desktop Height | Layout Grid & Structural Rhythm |
|---|---|---|---|---|
| **00a** | **Fixed Top Navigation Bar** | Transparent → `rgba(10, 10, 10, 0.62)` + blur | `120px` → `80px` scrolled | Fixed full-width flex row (`space-between`, `padding: 0 80px` desktop / `24px` mobile). Left primary mark (`223×21px`, collapses to compact mark on mobile); right utility cluster (`gap: 24px`) with text link (`hidden md:inline-flex`), circular quick-action icon (`44×44px`), and rectangular Menu trigger (`113×48px`). |
| **00b** | **Full-Bleed Dark Hero** | `#000000` + Cover Photo + Dual Scrims | `900px` (`100vh`) | Lower-left flex column (`max-width: 1265px`, `gap: 24px`): tracked uppercase kicker with leading rule, `112px` serif `h1`, `20px` lead paragraph, horizontal CTA pair (`gap: 12px`) alongside a 5-star trust indicator (`14×14px` stars + `14px` label). Bottom-right absolute scroll cue (`bottom: 80px; right: 80px`). |
| **00c** | **Sticky Anchor Sub-Navigation** | `rgba(255, 255, 255, 0.90)` + `8px` blur | `73px` | Sticky bar (`top: 80px`), `1px` bottom hairline. Flex row (`padding: 0 64px`): 6 outline anchor pills (`height: 40px`, `gap: 8px`, horizontally scrollable on mobile) on left + compact dark solid pill CTA (`height: 40px`, `hidden md:inline-flex`) on right. |
| **01** | **Overview Comparison Matrix** | `#FFFFFF` | `1068px` (`py: 128px`) | Flex stack (`gap: 56px`): top 12-col split header (`gap: 32px`: eyebrow + `h2` left, `20px` intro right) over an equal 3-column CSS grid (`gap: 0`) enclosed by `1px` structural borders. Each cell (`padding: 40px`, `gap: 40px`) houses header row (`01–03` index + `48×48px` `#ECECEC` icon well), `52px` `h3`, 4 hairline-separated key/value spec rows (`110px 1fr`, `gap: 16px`, `py: 12px`), and footer chevron link. Converts to horizontal peek-carousel on mobile (`390px`). |
| **02** | **Asymmetric Media-Left Split & Process** | `#FFFFFF` | `1255px` (`py: 128px`) | 2-column asymmetric split (`5:6` track ratio, `gap: 80px`). Left: tall vertical photograph (`aspect ~0.55:1`, `object-fit: cover`). Right (`py: 16px`, `gap: 48px`): eyebrow + `76px` `h2` + `20px` intro; `2×2` numbered item grid (`01–04`, `gap: 32px 40px`, `1px` top hairlines, `pt: 24px`); and 3-column horizontal step row (`gap: 32px`, `1px solid #000000` top rules, `32px` serif titles). |
| **03** | **Mirrored Media-Right Split + Callout Strip** | `#ECECEC` | `1387px` (`py: 128px`) | Mirrored 2-column split (`6:5` ratio, `gap: 80px`). Left (`gap: 48px`): repeats eyebrow/heading/intro + `2×2` numbered grid, inserts a 3-column `#FFFFFF` bordered summary strip (`height: 126px`, `padding: 24px`/cell), and closes with the 3-column step row. Right: full-height vertical photograph (`aspect ~0.49:1`). |
| **04** | **4-Column Metrics + Configurator Split** | `#FFFFFF` | `1402px` (`py: 128px`) | Vertical stack (`gap: 56px`): (1) 12-col split header; (2) full-width 4-column metrics matrix (`height: 242px`, `padding: 32px`/cell, `1px` outer/internal hairlines, top-right `32×32px` icon, `52px` numeral, `15px` caption); (3) symmetric 2-column split (`1:1`, `gap: 80px`) with `2×2` numbered list + 3-col step row on left, and an `#ECECEC` interactive estimator card (`padding: 40px`: `36px` `h3`, circular `-`/`+` stepper with `48px` numeral, `2×2` option chips, `1px` divider, live summary, primary dark CTA) on right. |
| **05** | **Left-Rail + 3×2 Feature Grid** | `#ECECEC` | `1141px` (`py: 160px`) | 12-column asymmetric split (`gap: 56px`): narrow left rail (`3` cols) holds eyebrow; wide right column (`9` cols, `gap: 56px`) stacks `76px` `h2`, a tight `3×2` card grid (`gap: 6px`) of sharp `#FFFFFF` cards (`padding: 32px`, `gap: 24px`, `01–06` index + `32px` `h3` + `16px` copy), and a closing `32px` two-tone editorial line. |
| **06** | **Full-Bleed Dark CTA Banner** | `#000000` + Cover Photo + Scrims | `720px` | Full-bleed edge-to-edge dark canvas. Left-anchored vertical stack (`max-width: 880px`, `padding: 160px 80px`, `gap: 32px`): eyebrow, `72px` white `h2`, `18px` body text, and dual `60px` pill CTAs (`gap: 12px`: solid white + outline white). |
| **07** | **Social Proof Bento + Inverted Stat Panel** | `#ECECEC` | `1349px` (`py: 128px`) | Top 12-col split header (`gap: 56px` to grid) over a 3-column micro-gapped bento (`gap: 3px`, `height: 922px`): left 2 columns form a `2×2` grid (`gap: 3px`) of `#FFFFFF` quote cards (`padding: 40px`, `gap: 48px`, `26px` quote, `44×44px` circular black monogram + role/category attribution, bottom `4px` bronze-gold progress accent); right 1 column is a full-height `#000000` vertical flex panel (`padding: 40px`, `space-between`) with `128px` champagne stat + gold stars on top, and wordmark + `28px` statement + `48px` white pill CTA on bottom. |
| **08** | **Asymmetric FAQ Accordion Band** | `#FFFFFF` | `660px` (`py: 128px`) | 12-column asymmetric split (`4` cols left / `8` cols right, `gap: 56px`). Left rail (`gap: 24px`): eyebrow, `76px` `h2`, and primary dark pill CTA. Right column: 4 stacked `<details>` rows separated by `1px solid rgba(0, 0, 0, 0.15)` dividers (`summary` `height: 100px`, `py: 28px`, `32px` question + `44×44px` circular `+` button). |
| **09** | **Credentials Strip** | `#FFFFFF` | `316px` (`pb: 128px`) | Top `1px solid #C3C4C7` rule with `padding-top: 64px`. 12-col horizontal layout (`gap: 40px`): left eyebrow + `40px` `h2`; right 2-column grid (`gap: 3px`) of `#ECECEC` rectangular cards (`padding: 32px`, `gap: 24px`) pairing a `48×48px` dark circular badge/mark with a 2-line caption. |
| **10** | **Multi-Column Grid-Textured Dark Footer** | `#000000` + `64px` Subtle Grid | `853px` (`p: 128px 64px 144px`) | Vertical flex stack (`gap: 80px`). Upper 12-col grid (`gap: 64px`): left 6-col CTA block (`gap: 32px`: wordmark, `88px` `h2`, `18px` paragraph, dual `60px` pill CTAs); right 6-col directory split into 3 equal link columns (`gap: 40px`, `12px` uppercase headers, `15px` links with `12px` vertical spacing). Lower 3-col utility bar (`border-top: 1px solid rgba(255, 255, 255, 0.15)`, `pt: 32px`): left legal lines (`13px`), center 5 circular outline social buttons (`44×44px`, `gap: 8px`), right live status pill (`height: 44px`). |
| **11** | **Persistent Floating Chrome** | `#000000` / Frosted Dark | Overlay | Fixed right-edge vertical recognition tab (`53×171px`, `top: 450px`, `z-index: 45`); fixed bottom-right scroll-to-top button (`162×48px` desktop → `44×44px` circle mobile, fades in on scroll); fixed mobile-only bottom dual-CTA bar (`< 768px`, `height: 62px`). |

---

## 4. UI Patterns & Interactive Mechanics

### 4.1 Buttons & Pill Actions

- **Primary Sweep Pill CTA**:
  - **Shape & Sizing**: `border-radius: 9999px`, `height: 60px` (`42px` `< 768px`), `padding: 0 28px 0 12px` (`0 18px 0 8px` mobile), `gap: 16px` (`11px` mobile), `display: inline-flex`, `align-items: center`, `box-shadow: none` (solid) or `inset 0 0 0 1px` ring (outline).
  - **Trailing Circular Icon Well**: `36×36px` circle (`26×26px` mobile) housing a `16×16px` stroke SVG (`14×14px` mobile).
  - **Hover Mechanics**: A `::before` sweep layer expands horizontally from left (`transform: scaleX(0)` → `scaleX(1)`, `transform-origin: left center`) over `0.55s cubic-bezier(0.22, 1, 0.36, 1)`. Label color transitions in `0.45s cubic-bezier(0.22, 1, 0.36, 1)`, while the circular icon well inverts contrast and slides `transform: translateX(3px)` over `0.45s cubic-bezier(0.22, 1, 0.36, 1)`.
- **Compact Pill Variants**:
  - Sticky Sub-Nav CTA: `height: 40px`, `padding: 0 16px 0 20px`, `border-radius: 9999px`, `14px` text.
  - Inverted Bento Panel CTA: `height: 48px`, `padding: 0 20px 0 24px`, `border-radius: 9999px`, `15px` text.
- **Rectangular Control Button (Menu & Scroll-to-Top)**:
  - **Shape & Sizing**: `height: 48px` (`36px` `< 768px`), `padding: 0 8px 0 18px`, `border-radius: 10px`, `gap: 14px`, `16px` medium text (`14px` mobile), housing a `32×32px` nested icon frame (`border-radius: 7px`).
  - **Hover Mechanics**: Paired `1.5px`-tall horizontal bars offset asymmetrically on hover (`left: 10px` on upper bar, `translateX(-3px)` on lower bar); scroll-to-top up-arrow shifts `translateY(-3px)` over `0.5s cubic-bezier(0.22, 1, 0.36, 1)`.
- **Full-Screen Menu Drawer**:
  - `position: fixed; z-index: 50; inset: 0` `#000000` canvas featuring `60px` `Reckless` serif links and a two-bar `45deg`/`-45deg` close icon that rotates to `135deg`/`45deg` on hover.

### 4.2 Cards, Elevation & Hover Architecture

- **Zero-Radius, Flat-Elevation Philosophy**:
  - All primary content cards, comparison columns, metric tiles, configurator surfaces, testimonial blocks, and credential cards enforce **`border-radius: 0px`** and **`box-shadow: none`**.
  - Depth and hierarchy rely strictly on crisp tonal contrast (`#FFFFFF` vs `#ECECEC` vs `#000000`), `1px` hairline frames (`rgba(195, 195, 198, 0.70)`), or tight structural micro-gaps (`3px` or `6px`).
  - Real `backdrop-filter` glass blurring (`blur(8px)` / `blur(20px) saturate(1.3)`) is reserved exclusively for pinned navigation and floating scroll controls.
- **Matrix & Metric Tile Hover State**:
  - On hover, a `::before` warm diagonal wash fades in (`opacity: 0 → 1`, `0.6s cubic-bezier(0.22, 1, 0.36, 1)`), numeric index/metric text scales `1.28×`, and corner icons transform `scale(1.25) rotate(-8deg)` over `0.7s cubic-bezier(0.22, 1, 0.36, 1)`.
- **Testimonial Card Hover State**:
  - Bottom-left `4px`-tall `#CB9D76 → #CEA04C → #CB9D76` accent rule expands from `scaleX(0.35)` (`~35%` width) to `scaleX(1)` (`100%` width) over `0.7s cubic-bezier(0.22, 1, 0.36, 1)`.

### 4.3 Interactive Controls & Accordions

- **Anchor Pills**: `height: 40px`, `padding: 0 18px`, `border-radius: 9999px`, `1px` `#C3C4C7` inset ring, `transition: 0.3s ease` → solid `#000000` fill / `#FFFFFF` text on hover/active.
- **Quantity Steppers**: `40×40px` circles (`border-radius: 9999px`, `inset 0 0 0 1px #C3C4C7`, `transition: 0.3s ease`), inverting to `#000000` fill / `#FFFFFF` icon on hover.
- **Segmented Selection Chips**: `height: 40px`, `padding: 0 16px`, `border-radius: 9999px`, `14px` medium text (`transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1)`).
- **Accordion (`<details>` / `<summary>`)**:
  - `summary` row height `100px` (`padding: 28px 0`), native disclosure marker hidden (`display: none`).
  - Trailing `44×44px` `#000000` circle with `20×20px` `#FFFFFF` `+` icon; on `summary:hover`, fill shifts to `#CB9D76` and icon to `#000000` (`0.3s ease`).
  - When `[open]`, `+` icon rotates `45deg` (`0.5s cubic-bezier(0.22, 1, 0.36, 1)`), expanding answer body (`padding: 0 64px 32px 0`).

### 4.4 Iconography Style

- **Mono-Line Geometric Stroke Vectors**: Inline `<svg viewBox="0 0 24 24">` icons with `fill="none"` and `stroke-linecap="round"`.
  - **UI & Badge Stroke Weight (`1.5px`)**: Header phone (`20×20px`, `#CB9D76`), quick-action chat (`22×22px`, `#FFFFFF`), CTA directional arrows (`16×16px`), comparison badges (`24×24px` inside `48×48px` `#ECECEC` square), FAQ `+` toggle (`20×20px`), and social icon buttons (`18–20px` inside `44×44px` outline circles).
  - **Display Metric Stroke Weight (`1.1px`)**: Lighter hairline precision on larger `32×32px` metric tile icons (`#615E5E`).
  - **Solid-Fill Exceptions**: 5-star review glyphs (`14×14px` `#00B67A` and `20×20px` `#CEA04C`).

### 4.5 Core Motion & Token Summary

```css
:root {
  /* Base Spacing & Radii */
  --spacing-unit: 0.25rem;      /* 4px base grid */
  --container-max: 1820px;
  --radius-card: 0px;           /* Sharp rectangular architectural cards */
  --radius-control: 10px;       /* Menu / floating bar triggers */
  --radius-control-inner: 7px;
  --radius-pill: 9999px;        /* CTAs, anchor nav, chips, circular badges */

  /* Easing & Durations */
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --duration-fast: 150ms;
  --duration-ui: 300ms;
  --duration-sweep: 550ms;
  --duration-reveal: 700ms;

  /* Accessibility */
  /* Honor @media (prefers-reduced-motion: reduce) by disabling sweep/scale transforms */
}
```
