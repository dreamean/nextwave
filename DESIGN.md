---
name: nextwave
description: Civic timetable design system for nextwave, a bilingual verifiable observatory of AI occupational displacement and human irreplaceability.
colors:
  railway-navy: "#0f1e36"
  railway-navy-hover: "#182e50"
  railway-navy-border: "#223b63"
  signal-cobalt: "#1d4ed8"
  signal-cobalt-soft: "#e8effc"
  tier-5-displaced: "#b92b27"
  tier-5-tint: "#fdf2f2"
  tier-4-restructure: "#b35309"
  tier-4-tint: "#fef7ed"
  tier-3-augmented: "#7d6608"
  tier-3-tint: "#fbf9ec"
  tier-2-low-exposure: "#186a60"
  tier-2-tint: "#eef8f6"
  tier-1-irreplaceable: "#164661"
  tier-1-tint: "#eef5f9"
  tier-0-unverified: "#475569"
  tier-0-tint: "#f1f5f9"
  porcelain-ground: "#f4f6f8"
  drafting-white: "#ffffff"
  rail-tint: "#eef2f6"
  surface-subtle: "#eaf0f5"
  strip-surface: "#f8fafc"
  col-focus: "#edf3f9"
  col-focus-header: "#e3edf7"
  ledger-hairline: "#d5dde6"
  frame-border: "#c6d1de"
  border-strong: "#b7c4d3"
  row-hairline: "#e4eaf1"
  ink-primary: "#0f172a"
  ink-secondary: "#334155"
  ink-muted: "#475569"
  ink-subtle: "#526071"
typography:
  headline:
    fontFamily: '"Atkinson Hyperlegible Next", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.015em"
  title:
    fontFamily: '"Atkinson Hyperlegible Next", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.025em"
  wordmark:
    fontFamily: '"Atkinson Hyperlegible Next", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  subtitle:
    fontFamily: '"Atkinson Hyperlegible Next", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0em"
  body:
    fontFamily: '"Atkinson Hyperlegible Next", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: '"Atkinson Hyperlegible Next", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0em"
  mono:
    fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace'
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
    fontFeature: '"tnum"'
rounded:
  swatch: "2px"
  track: "3px"
  default: "4px"
  tray: "6px"
  modal: "8px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  header: "52px"
  rail: "280px"
  drawer: "560px"
components:
  button-primary:
    backgroundColor: "{colors.railway-navy}"
    textColor: "{colors.drafting-white}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.railway-navy-hover}"
    textColor: "{colors.drafting-white}"
  button-outline:
    backgroundColor: "{colors.drafting-white}"
    textColor: "{colors.railway-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "8px 16px"
  button-outline-hover:
    backgroundColor: "{colors.railway-navy}"
    textColor: "{colors.drafting-white}"
  button-cobalt-outline:
    backgroundColor: "{colors.drafting-white}"
    textColor: "{colors.signal-cobalt}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "4px 10px"
  button-cobalt-outline-hover:
    backgroundColor: "{colors.signal-cobalt}"
    textColor: "{colors.drafting-white}"
  nav-tab:
    backgroundColor: "{colors.railway-navy}"
    textColor: "{colors.drafting-white}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "6px 10px"
  nav-tab-active:
    backgroundColor: "{colors.drafting-white}"
    textColor: "{colors.railway-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "6px 10px"
  input-shell-search:
    backgroundColor: "{colors.railway-navy-hover}"
    textColor: "{colors.drafting-white}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    height: "32px"
    padding: "0 64px 0 32px"
  input-field:
    backgroundColor: "{colors.drafting-white}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    height: "36px"
    padding: "0 10px"
  tier-badge-t5:
    backgroundColor: "{colors.tier-5-tint}"
    textColor: "{colors.tier-5-displaced}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "2px 8px"
  tier-badge-t4:
    backgroundColor: "{colors.tier-4-tint}"
    textColor: "{colors.tier-4-restructure}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "2px 8px"
  tier-badge-t3:
    backgroundColor: "{colors.tier-3-tint}"
    textColor: "{colors.tier-3-augmented}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "2px 8px"
  tier-badge-t2:
    backgroundColor: "{colors.tier-2-tint}"
    textColor: "{colors.tier-2-low-exposure}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "2px 8px"
  tier-badge-t1:
    backgroundColor: "{colors.tier-1-tint}"
    textColor: "{colors.tier-1-irreplaceable}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "2px 8px"
  tier-badge-t0:
    backgroundColor: "{colors.tier-0-tint}"
    textColor: "{colors.tier-0-unverified}"
    typography: "{typography.body}"
    rounded: "{rounded.default}"
    padding: "2px 8px"
  ledger-cell-focus:
    backgroundColor: "{colors.col-focus}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    padding: "10px 12px"
  ledger-header-focus:
    backgroundColor: "{colors.col-focus-header}"
    textColor: "{colors.railway-navy}"
    typography: "{typography.label}"
    padding: "10px 12px"
  sync-ribbon:
    backgroundColor: "{colors.strip-surface}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    padding: "8px 16px"
  strata-strip:
    backgroundColor: "{colors.rail-tint}"
    rounded: "{rounded.track}"
    height: "12px"
  drawer-panel:
    backgroundColor: "{colors.drafting-white}"
    textColor: "{colors.ink-primary}"
    width: "560px"
---

# Design System: nextwave

## Overview

**Creative North Star: "The Civic Timetable Board"**

The visual language of `nextwave` treats occupational AI impact like a high-trust public railway departure and wayfinding board rather than an alarmist analytics dashboard. Visitors arrive to locate an occupation across thousands of Chinese and international records within seconds, audit multi-source provenance, spot unverified gaps honestly, and copy a live API or RSS slice in lockstep with their active filters. Every surface therefore prioritizes crisp daylight legibility, calm architectural density, and zero decorative noise.

The system pairs a deep railway-navy navigation shell with a porcelain drafting ground, crisp white ledger panes, and 1px hairline partitions. Information hierarchy relies on tabular alignment, calibrated six-tier signal inks paired with geometric patterns, active-column highlight states, and progressive-focus slide-over inspection—explicitly rejecting dark neon SaaS dashboards, vanity KPI hero cards, decorative gradients, and unattributed synthetic percentages.

**Key Characteristics:**
- **Daylight Civic Clarity:** High-contrast dark ink on porcelain ground (`#f4f6f8`) and drafting white (`#ffffff`), anchored by a persistent railway-navy (`#0f1e36`) header bar.
- **Hairline Ledger Partitioning:** Structural separation is built from 1px rules (`#d5dde6`, `#c6d1de`, `#e4eaf1`) instead of stacked shadow cards.
- **Accessible Multi-Channel Risk Encoding:** Every exposure tier combines calibrated ink, tinted fill, concise tier code (`T5`–`T0`), bilingual label, numeric range, and a distinct CSS geometric pattern so meaning never relies on color alone.
- **Synchronized Wayfinding Density:** Active sorting highlights the full vertical column (`#edf3f9`) with a 2px inset navy top rule, while filter changes visibly lock the strata bar, URL-synced API/RSS ribbon, and tabular rows together.
- **Honest Uncertainty:** Unverified roles and missing metrics remain visibly dashed (`#475569` on `#f1f5f9`) with inline community submission triggers rather than fabricated values.

## Colors

A calm daylight drafting palette anchored by deep railway navy, cool porcelain neutrals, one cobalt interactive accent, and a contrast-calibrated six-tier displacement spectrum.

### Primary
- **Railway Navy** (`#0f1e36`, `--nw-shell`): Persistent top wayfinding bar, primary action buttons, active region/sector pills, drawer and modal headers, floating compare tray, and dark code blocks.
- **Railway Navy Hover** (`#182e50`, `--nw-shell-hover`): Hover state for shell tabs and primary navy buttons (dark surface controls also step across `#152847`, `#162b4d`, and `#1a3157` inside the shell chrome).
- **Railway Navy Border** (`#223b63`, `--nw-shell-border`): Hairline separator framing the bottom of the sticky top header and shell-internal dividers.
- **Signal Cobalt** (`#1d4ed8`, `--nw-accent`): Global keyboard `:focus-visible` outlines, text caret color, external provenance links, filter reset actions, multi-source citation emphasis, and outline CTA buttons for submitting missing evidence.
- **Signal Cobalt Soft** (`#e8effc`, `--nw-accent-soft`): Selected occupation row highlight in the ledger table and badge fill for multi-source (`>= 2`) citation counts.

### Secondary (Calibrated 6-Tier Displacement Spectrum)
- **T5 Core Displaced Crimson** (`#b92b27`, `--nw-tier-5`, tint `#fdf2f2`, border `#e6b4b2`): Scores `8.0–10.0` (`solid` swatch). Also used for form validation errors and mobile active-filter count badges.
- **T4 High Restructure Burnt Amber** (`#b35309`, `--nw-tier-4`, tint `#fef7ed`, border `#ecc99c`): Scores `6.0–7.9` (`diagonal` swatch), RSS signal iconography, and `pending_review` community submission status chips.
- **T3 Hybrid Augmented Ochre** (`#7d6608`, `--nw-tier-3`, tint `#fbf9ec`, border `#dfd39c`): Scores `4.0–5.9` (`horizontal` swatch), darkened for reliable WCAG AA legibility on pale cream tint and white.
- **T2 Low Exposure Deep Teal** (`#186a60`, `--nw-tier-2`, tint `#eef8f6`, border `#a9d5ce`): Scores `2.0–3.9` (`dots` swatch). Also serves as verified provenance checkmarks, clipboard copy confirmations, HTTP 200 status pills, submission receipts, and the zero-fabrication policy notice.
- **T1 Irreplaceable Craft Deep Marine** (`#164661`, `--nw-tier-1`, tint `#eef5f9`, border `#a7c5d6`): Scores `0.0–1.9` (`grid` swatch) and "most protected" indicators in the sector matrix.
- **T0 Unverified Gap Slate** (`#475569`, `--nw-tier-0`, tint `#f1f5f9`, dashed border `#cbd5e1`): Unscored roles (`N/A`, `dashed` swatch) with no verified upstream dataset coverage yet.

> Note on calibration: The shipped tokens darken T4 (`#b35309`), T3 (`#7d6608`), T2 (`#186a60`), T0 (`#475569`), and the primary hairline (`#d5dde6`) relative to early exploratory swatches so every tier badge, swatch code, and table divider clears WCAG AA contrast in daylight use.

### Neutral
- **Porcelain Ground** (`#f4f6f8`, `--nw-ground`): Global page background, table header bar, segmented control tray, and secondary workbench canvas.
- **Drafting White** (`#ffffff`, `--nw-surface`): Primary ledger table surface, detail drawer body, single-sheet content panels, and form inputs.
- **Rail Tint** (`#eef2f6`): Persistent left `TaxonomyRail` background, strata bar empty track, and neutral badge pills.
- **Surface Subtle** (`#eaf0f5`, `--nw-surface-subtle`): Region code chips (`CN`, `US`, `GLOBAL`), active legend chip background, and hover tint on neutral outline buttons.
- **Strip Surface** (`#f8fafc`): Live URL-synced API/RSS ribbon, pagination footer, barrier tags, and summary boxes inside the evidence drawer.
- **Active-Column Focus** (`#edf3f9`, `--nw-col-focus`) & **Active-Column Header** (`#e3edf7`): Vertical highlight applied to the currently sorted ledger column, bounded by subtle side hairlines (`#dce6f0` body / `#cfdbe7` header).
- **Hairline Divider Scale** (`#e4eaf1` row hairline, `#d5dde6` `--nw-border` primary divider, `#c6d1de` framed sheet/control border, `#b7c4d3` `--nw-border-strong` overlay edge and scrollbar thumb): Controls all structural partitioning without drop shadows.
- **Ledger Ink Scale** (`#0f172a` `--nw-ink` primary occupation titles & data values, `#334155` secondary copy & table headers, `#475569` `--nw-ink-muted` counts & captions, `#526071` `--nw-ink-subtle` form placeholders & secondary bilingual subtitles).

### Named Rules
**The Non-Color-Only Spectrum Rule.** No risk tier may communicate status through color alone; every `T5`–`T0` indicator pairs its calibrated ink with a geometric pattern swatch, monospace tier code, concise bilingual label, and numeric score (or `—` / `N/A` when unscored).

**The Calibrated Signal Rule.** Reserve the six tier inks strictly for occupational displacement telemetry, validation states (`T5` error, `T4` pending, `T2` verified), and the proportional strata strip; keep chrome, navigation, and structural containers strictly in Railway Navy and cool porcelain neutrals.

**The Honest Gap Rule.** Unverified occupations (`T0`) and null metric fields must never reuse scored tier fills or display synthetic numbers; they render in slate (`#475569` / `#f1f5f9`) with dashed borders and an immediate Submit Evidence link.

## Typography

**Display & Heading Font:** `Atkinson Hyperlegible Next` (self-hosted WOFF2, weights `400–700`, `font-display: swap`), paired seamlessly with CJK sans fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`).
**Body Font:** `Atkinson Hyperlegible Next` + system CJK sans stack (`--nw-font-sans`), root size `14px` with `line-height: 1.5` and `text-rendering: optimizeLegibility`.
**Label / Mono Font:** `JetBrains Mono` (self-hosted WOFF2, weights `400–600`, `font-display: swap`), fallback `ui-monospace, SFMono-Regular, Menlo, monospace` (`--nw-font-mono`), always locked to `font-variant-numeric: tabular-nums` via `.nw-mono`.

**Character:** Engineered for sustained bilingual scanability. `Atkinson Hyperlegible Next` eliminates homoglyph ambiguity (`1`/`I`/`l`, `0`/`O`) across dense Latin occupation titles and labels while pairing cleanly with Chinese national classification titles; `JetBrains Mono` enforces strict vertical column alignment for SOC/GB codes, scores, workforce figures, SHA-256 digests, and REST endpoints.

### Hierarchy
- **Page Headline** (`700`, `20px` / `1.25rem`, `line-height: 1.4`, `#0f1e36`): Top-of-sheet `h1` on secondary workspaces (Submit Evidence, Reverse Subscriptions, Open API, Sources & Changelog).
- **Workbench & Drawer Title** (`700`, `18px` / `1.125rem`, `line-height: 1.35`, `-0.025em` tracking): Explorer `h1` in `SpectrumDistributionBar` (`#0f1e36`) and occupation `h2` leading the `EvidenceDrawer` (`#ffffff` on navy header).
- **Wordmark** (`700`, `17px` / `1.0625rem`, `-0.025em` tracking, strictly lowercase `#ffffff`): The `nextwave` brand lockup beside its 22×22 timetable emblem in the top shell.
- **Section Title** (`700`, `14px` / `0.875rem`, `line-height: 1.4`, `#0f1e36`): Sub-sheet `h2` headings (API Playground, Bulk Exports, Upstream Datasets, Sector Matrix headings) and mobile ledger row titles (`600`, `#0f172a`).
- **Ledger Body & Controls** (`400`–`600`, `12px` / `0.75rem`, `line-height: 1.5`, `1.625` relaxed for prose): Primary dense operating tier for table rows, taxonomy rail items, form fields, buttons, drawer details, and methodology summaries (constrained to `70ch–82ch` max measure for readable multi-line passages).
- **Table Headers & Compact Labels** (`600`, `11px` / `0.6875rem`, `line-height: 1.35`): Sortable column headers, secondary metadata lines, filter pills, and copy action buttons.
- **Tabular Mono Data** (`500`–`600`, `11px` standard / `10px` micro code chips, `tabular-nums`): Standard occupation codes (`CN`, `US`, `S01`–`S12`), tier codes (`T5`–`T0`), consensus scores, whisker ranges, API routes, shortcut keycaps (`/ · ⌘K`), and version badges.

### Named Rules
**The Strict Lowercase Wordmark Rule.** The brand name `nextwave` is always rendered all-lowercase across the header wordmark, page titles, documentation, API manifests, and UI copy—never capitalized or CamelCased.

**The Tabular Mono Boundary Rule.** Reserve `JetBrains Mono` (`.nw-mono`, `tabular-nums`) strictly for machine identifiers, occupation/sector/tier codes, numerical scores, workforce counts, SHA-256 hashes, timestamps, API paths, and code blocks—never for body prose or headings.

**The Direct Heading Rule.** Lead every workspace sheet and slide-over drawer directly with its `h1` or `h2` title without decorative uppercase kickers or eyebrows above headings.

## Layout

The workbench uses a constrained, edge-to-edge drafting grid calibrated for dense scanning on wide desktops and zero-overflow clarity on 390px mobile viewports.

- **Persistent Top Shell:** Sticky `52px` (`h-13`, `3.25rem`) header bar spanning full viewport width with an inner `1640px` max-width container (`px-3 sm:px-5`). On viewports below `640px`, a dedicated 5-column mobile tab strip (`grid-cols-5`, `py-1.5`) stacks cleanly beneath the brand bar with zero label clipping, and below `768px` an immediate first-viewport search bar docks below it on the Explorer tab.
- **Two-Pane Explorer Grid (`max-w-[1640px]`):**
  - **Collapsible Left Taxonomy Rail (`280px`):** Docked at `lg` (`>= 1024px`) with sticky positioning (`top: 53px`, `max-h-[calc(100vh-53px)]`, `#eef2f6` fill, `1px` `#d5dde6` right hairline), toggleable via a desktop collapse icon button in the header strip. Below `1024px`, opens as a `300px` (`max-w-[85vw]`) slide-over drawer with a dimming scrim.
  - **Fluid Main Work Pane (`min-w-0 flex-1`):** Vertically stacks three hairline-bounded horizontal bands without outer card margins: `SpectrumDistributionBar` (title, matched count, Ledger/Matrix toggle, Sort select, interactive 6-tier strata strip) → `LiveSyncRibbon` (active API endpoint + RSS copy + Subscribe Slice CTA) → `OccupationLedgerTable` (or `SpectrumMatrixView`).
- **Single-Sheet Secondary Workspaces (`max-w-[1280px]`):** Submit Evidence, Reverse Subscriptions, Open API, and Sources & Changelog sit inside a centered `1280px` container (`px-4 py-6 sm:px-6`) with a hairline-underlined page header and unified framed panels (`rounded border-[#c6d1de] bg-white`) split internally on `lg` (`>= 1024px`) by `1px` vertical dividers (`lg:divide-x lg:divide-[#d5dde6]`)—such as the `1.45fr : 1fr` form-to-queue split on Submit Evidence and equal 2-column splits on Subscribe and API Portal.
- **Responsive Column Disclosure & Breakpoints:**
  - `< 640px` (`< sm`): Ledger switches from HTML `<table>` to stacked vertical strips (`divide-y divide-[#e4eaf1]`) keeping region/code, `TierBadge`, title, sector, source count, and unverified submit CTA readable with zero horizontal scroll.
  - `640px` (`sm`): Desktop tabular ledger activates (Compare, Code, Occupation, Tier & Score, Sources); desktop nav tabs appear.
  - `768px` (`md`): Top-bar desktop search input and Consensus Whisker column (`md:table-cell`) appear.
  - `1024px` (`lg`): Persistent `280px` left rail docks; Workforce column (`lg:table-cell`) and two-column subview splits activate.
  - `1280px` (`xl`): Task Barrier Tags column (`xl:table-cell`) and header dataset version pill appear.
  - `1536px` (`2xl`): Header runtime mode indicator pill (`Live D1` / `Static Snapshot`) appears.
- **Spacing Rhythm:** Built on a strict `4px` base unit—`4px` (`gap-1`) micro-badge spacing, `8px` (`gap-2`, `py-2`) inline toolbar cadence, `12px` (`px-3 py-2.5`) ledger cell density, `16px` (`p-4`) rail and matrix panel padding, `20px` (`p-5`) drawer and subview sheet padding, and `24px` (`py-6`, `space-y-6`) vertical section rhythm.

### Named Rules
**The Single-Sheet Partition Rule.** Group related controls and panes inside one hairline-bordered white sheet separated by `1px` horizontal or vertical dividers rather than scattering disconnected boxed cards across the canvas.

## Elevation & Depth

At rest, `nextwave` is strictly flat. Depth and hierarchy come from tonal surface steps (`#f4f6f8` ground → `#eef2f6` rail → `#ffffff` work sheet → `#edf3f9` active column), crisp `1px` hairline dividers, and a `2px` inset navy rule on the active sort header—never resting drop shadows. Drop shadows and progressive-focus scrims are reserved exclusively for transient floating layers (compare tray, mobile filter drawer, evidence inspector drawer, and comparison modal).

### Shadow & Focus Vocabulary
- **Active Sort Column Indicator** (`box-shadow: inset 0 2px 0 0 #0f1e36`): Structural top rule inside the active `<th>` cell, paired with `#e3edf7` header tint and `#edf3f9` body column tint.
- **Floating Compare Tray & Mobile Filter Drawer** (`box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)`): Lifts the bottom fixed navy comparison tray (`z-30`) and mobile left rail (`z-50`) cleanly above scrolled rows.
- **Evidence Slide-Over Drawer & Comparison Modal** (`box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25)`): Anchors the `560px` right-hand provenance inspector (`z-40`) and `max-w-5xl` side-by-side comparison modal (`z-50`).
- **Progressive-Focus Dimming Scrim:** Evidence drawer dims the background ledger with `rgba(15, 30, 54, 0.32)` and `backdrop-filter: blur(2px)` fading in over `180ms` (`nw-scrim-in`), while the panel glides `28px` right-to-left over `210ms` (`nw-drawer-in`) on an exponential ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`). Mobile rail and compare overlays dim at `rgba(15, 30, 54, 0.40)`. All animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

### Named Rules
**The Flat-By-Default Ledger Rule.** Resting surfaces, tables, ribbons, and workspace sheets carry zero drop shadow; elevation is strictly reactive to transient overlays (`z-30`–`z-50`).

**The Progressive-Focus Overlay Rule.** Opening the `EvidenceDrawer` must dim and softly blur (`2px`) the underlying ledger while sliding the `560px` inspector in over `210ms` (`cubic-bezier(0.16, 1, 0.3, 1)`), keeping context visible without competing for attention and honoring `prefers-reduced-motion`.

## Shapes

The form language follows technical drafting instruments: tight, purposeful corner radii, hairline 1px strokes, and unambiguous solid-vs-dashed border semantics.

- **Corner Radius Scale:**
  - `1px`–`2px` (`rounded-[2px]`): Geometric tier pattern swatches (`10px` and `12px` squares) and matrix breakdown bars.
  - `3px` (`rounded-[3px]`): Proportional header strata strip and inner tabs of the Ledger/Matrix segmented toggle.
  - `4px` (`0.25rem`, default `rounded`): Universal corner radius for buttons, nav tabs, inputs, selects, tier badges, barrier chips, code blocks, and framed workspace sheets.
  - `6px` (`0.375rem`, `rounded-md`): Floating bottom compare tray.
  - `8px` (`0.5rem`, `rounded-lg`): Side-by-side comparison modal container (`rounded-t-lg sm:rounded-lg`).
  - `9999px` (`rounded-full`): Strictly reserved for data-plot geometry—`ConsensusWhisker` spread track/marker, unverified whisker placeholder, and `6px` runtime status indicator dot.
- **Border Semantics:** Verified containers and controls use `1px solid` (`#d5dde6` / `#c6d1de`). Dashed `1px` strokes (`border-dashed`) appear exclusively for `T0` unverified tier badges (`#cbd5e1`), unverified drawer banners (`#94a3b8`), empty submission/citation notices (`#d5dde6`), and missing metric trigger underlines (`decoration-dashed`).
- **6-Tier Geometric Swatch Patterns (`.nw-pattern-*`):**
  - `T5` (`solid`): Solid crimson fill (`#b92b27`), no overlay.
  - `T4` (`diagonal`): `-45deg` diagonal white hatching (`rgba(255,255,255,0.28)`, `2px` stripe / `5px` pitch).
  - `T3` (`horizontal`): `0deg` horizontal white bars (`rgba(255,255,255,0.30)`, `1.5px` stripe / `4px` pitch).
  - `T2` (`dots`): `4px × 4px` white micro-dot matrix (`rgba(255,255,255,0.42)` `1px` radial dots).
  - `T1` (`grid`): Crisp white inner frame (`inset 0 0 0 2px rgba(255,255,255,0.55)`).
  - `T0` (`dashed`): `90deg` vertical white dash bars (`rgba(255,255,255,0.45)`, `3px` stripe / `6px` pitch).

## Components

Every component is concise, keyboard-accessible, and built for rapid bilingual operation without visual bloat. Iconography uses uniform `1.75px` stroke Lucide SVGs (`12px`–`16px`) alongside the custom `22px × 22px` railway timetable SVG brand mark.

### Buttons
- **Shape:** Tight drafting corners (`4px` radius).
- **Primary Navy Action:** Solid Railway Navy (`#0f1e36`), white semibold `12px` text, `8px 16px` padding (`px-4 py-2`), shifting to `#1a3157` / `#182e50` on hover and `45%` opacity when disabled.
- **Outline Navy / Cobalt Action:** Drafting white fill (`#ffffff`), `1px` border (`#0f1e36` for Subscribe Slice / GitHub Issue fallback; `#1d4ed8` for Submit Evidence CTAs), inverting to solid fill with white text on hover (`150ms` color transition).
- **Utility / Copy & Pagination Buttons:** Compact `11px`–`12px` controls on `#ffffff` or `#f8fafc` with `#c6d1de` or `#d5dde6` borders, softening to `#eef2f6` / `#f1f5f9` on hover; copy actions swap the copy icon for a `#186a60` checkmark for `1800ms`.
- **Segmented Mode Switcher:** Recessed `#f4f6f8` track with `1px` `#c6d1de` border (`p-0.5`, `4px` radius) housing `3px`-radius Ledger and Matrix buttons; the active segment fills with `#0f1e36` and white text.

### Chips & Tier Badges
- **TierBadge:** Inline pill (`4px` radius, `2px 8px` padding, `12px` medium) carrying a `10px × 10px` patterned swatch (`2px` radius), monospace tier code (`T5`–`T0`), bilingual label (omitted in compact mode), and tabular score (`0.0`–`10.0` or `—`). Uses tier-specific tint fill, ink text, and `1px solid` (or `1px dashed` for `T0`) border.
- **ConsensusWhisker:** `96px`-wide (`w-24`) calibrated `0–10` ruler (`2px` `#dce3ec` baseline with `0`, `5`, and `10` vertical `#c4cfdc` tick marks), semi-transparent `40%` range bar (`6px` height) across multi-source `min–max` spread, and a `10px` white-ringed consensus dot colored in the tier ink, paired with a monospace range (`7.2–8.8`) or single score; null scores display a `96px` dashed capsule and `N/A`.
- **Barrier & Classification Chips:** Flat `10px`–`11px` tags (`#f8fafc` fill, `1px` `#d5dde6` border, `#334155` ink) for task barriers (capped at 2 per ledger row to preserve row rhythm) and `#eaf0f5` mono region chips (`CN`, `US`, `GLOBAL`).

### Cards / Containers
- **Corner Style:** `4px` radius (`rounded`) across unified workspace panels and drawer subsections; zero drop shadow at rest.
- **Background:** `#ffffff` main sheets on `#f4f6f8` ground; `#f8fafc` / `#fafcfe` for subordinate drawer summaries and community queues; `#eef8f6` with `#a9d5ce` border for the zero-fabrication provenance banner.
- **Border & Partitioning:** Outer `1px solid #c6d1de` frame with internal `1px` `#d5dde6` / `#e2e8f0` dividers.
- **Internal Padding:** `16px` (`p-4`) on compact cards and matrix rows; `20px` (`p-5`) on full workspace sheets and drawers.

### Inputs / Fields
- **Shell Search Input:** `32px` height (`h-8`), dark navy recessed surface (`#152847` desktop / `#0f1e36` mobile), `1px` `#294572` border, `#aac2df` placeholder, `#60a5fa` focus border, left search icon, and right monospace `/ · ⌘K` physical keycap (`#0f1e36` bg, `#345487` border, `#bfd3ec` text) that swaps to a clear `×` button when populated.
- **Standard Form Inputs & Selects:** `36px` height (`h-9`, `32px` for inline toolbar sort select), `#ffffff` fill (`#f8fafc` for API path/slug inputs), `1px` `#c6d1de` border, `4px` radius, `12px` `#0f172a` text (`#526071` placeholders), focusing with a `2px` `#1d4ed8` outline (`outline-offset: 2px`) or `#1d4ed8` border.
- **Checkboxes:** `14px × 14px` native checkboxes styled with `#9eb0c4` border and `accent-[#0f1e36]` for provenance switches and up-to-4 occupation compare selection.

### Navigation
- **TopWayfindingBar:** Sticky `52px` Railway Navy (`#0f1e36`) header with `1px` `#223b63` bottom border. Active workspace tab inverts to `#ffffff` fill with `#0f1e36` text; inactive tabs use `#d2e0f0` text with `#182e50` hover fill. Includes bilingual `EN` / `中文` monospace toggle and mobile filter button with crimson `#b92b27` active-filter count badge.
- **TaxonomyRail:** Sticky `280px` `#eef2f6` left rail organized into five clean vertical blocks: 2-column Region Scope grid, 6-tier Exposure list with `12px` patterned swatches + mono counts, hairline-bounded Provenance switches (`border-y border-[#cdd7e3]`), 12 Unified Sectors (`S01`–`S12`, inverting to `#0f1e36` fill when active), and wrapping Task Barrier pills.

### Occupation Ledger Table
- **Row Rhythm & Budget:** Dense `12px` tabular rows separated by `1px` `#e4eaf1` dividers (`10px 12px` cell padding), hovering to `#f6f9fc` and locking to `#e8effc` when inspected in the drawer. Every row budgets strictly for compare checkbox, region/code, title + single subcategory line, `TierBadge` (plus inline `Submit` pill when `T0`), `ConsensusWhisker`, up to 2 barrier tags, citation count, and workforce.
- **Active-Column Focus:** Sorting by Occupation, Tier & Score, Sources, or Workforce elevates the entire vertical column: `<th>` takes `#e3edf7` fill, `#cfdbe7` side hairlines, `#0f1e36` text, and `inset 0 2px 0 0 #0f1e36`; every unselected `<td>` in that column shifts to `--nw-col-focus` (`#edf3f9`) with `#dce6f0` side borders.

### Live Sync Ribbon & Spectrum Strata Strip
- **SpectrumDistributionBar:** Full-width `12px`-tall (`h-3`, `3px` radius) proportional 6-tier bar where each segment carries its tier ink, geometric pattern overlay, and `1px` white separator (`border-white/60`). Selecting a tier dims unselected segments to `28%` opacity. When the left rail is collapsed or below `1024px`, a compact interactive inline legend appears directly underneath.
- **LiveSyncRibbon:** Single-strip `#f8fafc` bar directly below the strata header displaying the URL-synced `GET /api/v1/occupations?...` (or `/data/occupations.json` in static mode) monospace pill, one-click Copy API and Copy RSS XML buttons, and the Subscribe Slice outline button.

### Progressive-Focus Evidence Drawer & Compare Tray
- **EvidenceDrawer:** `560px` right-hand slide-over (`border-l border-[#b7c4d3]`, `shadow-2xl`, `nw-drawer-panel` 210ms slide-in) over a blurred dimming scrim (`nw-drawer-scrim`). Opens with a Railway Navy header showing the title directly followed by bilingual subtitle and code/sector chips, an action strip (Compare toggle, Submit Evidence, Official Source link), consensus summary or dashed unverified banner, hairline-divided upstream citations (raw score + normalized `x/10` + clickable URL + excerpt), an 8-row official metrics `<dl>` where null values render dashed interactive submit links, and attached community submissions.
- **Floating Compare Tray & CompareDrawer:** Selecting 1–4 occupations raises a centered fixed `#0f1e36` tray (`max-w-2xl`, `6px` radius, `shadow-xl`) at the bottom viewport edge; clicking Compare opens a `max-w-5xl` modal table (`8px` radius, `shadow-2xl`) aligning up to 4 occupations across 10 verifiable dimensions.

## Do's and Don'ts

### Do:
- **Do** write `nextwave` strictly all-lowercase across every wordmark, heading, tab title, manifest, and body reference.
- **Do** pair every exposure tier indicator with its calibrated ink, CSS geometric pattern swatch (`.nw-pattern-*`), monospace tier code (`T5`–`T0`), bilingual label, and tabular score so risk is never color-only.
- **Do** keep resting surfaces flat on `#f4f6f8` / `#ffffff`, using `1px` hairline dividers (`#d5dde6`, `#c6d1de`, `#e4eaf1`) and surface tint steps (`#eef2f6`, `#f8fafc`, `#edf3f9`) to establish hierarchy.
- **Do** apply `JetBrains Mono` (`.nw-mono`, `tabular-nums`) to codes, scores, workforce figures, timestamps, hashes, and API routes while keeping prose and headings in `Atkinson Hyperlegible Next` + CJK sans.
- **Do** mark unscored occupations (`T0`) and missing metric fields with dashed borders, neutral slate ink (`#475569`), and a direct Submit Evidence action instead of inventing placeholder scores.
- **Do** preserve keyboard accessibility (`/` and `⌘K` search focus, `Enter`/`Space` row open, `Escape` drawer dismiss, `2px` `#1d4ed8` `:focus-visible` outlines, and `prefers-reduced-motion` compliance).

### Don't:
- **Don't** capitalize or CamelCase `nextwave` anywhere in UI chrome, documentation, or exports.
- **Don't** introduce dark neon dashboard backgrounds, decorative gradients, vanity KPI hero tiles, or resting drop shadows on tables and workspace sheets.
- **Don't** add uppercase kickers or eyebrows above page, section, or drawer headings; lead directly with the primary heading.
- **Don't** replace Lucide `1.75px` stroke SVG icons or geometric tier swatches with raw emoji or glyph icons.
- **Don't** fabricate unverified scores, layoff figures, or salary rows to fill empty slots in the ledger, comparison table, or evidence drawer.
- **Don't** use `JetBrains Mono` for multi-line editorial explanations or body paragraphs.
