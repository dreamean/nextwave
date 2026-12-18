---
version: 1
slug: "apps-web-src-app-tsx"
primary_target: "apps/web/src/App.tsx"
related_targets: []
---

# Surface Brief — `nextwave` Main Workbench

- **Scope:** Primary interactive web workbench (`apps/web/src/App.tsx`) and its sibling workspace tabs (Explorer, Compare, Submit Evidence, Reverse Subscriptions, Open API, Sources & Changelog).
- **Visitor Mode:** Operate (code-led).
- **Audience & Task:** Bilingual (zh-CN / en) workers, career planners, researchers, and developers searching, filtering, comparing, auditing provenance, submitting missing evidence, subscribing to updates (RSS/Atom/JSON Feed/Webhook), and querying the Open API across verified Chinese and international occupation datasets.
- **Constraints:** `nextwave` strictly all-lowercase everywhere; WCAG AA contrast and non-color-only risk tier encodings; zero fabricated scores or layoff counts (null/unverified slots must stay visibly unverified with direct Submit Evidence links); runs smoothly on both live Cloudflare Workers + D1 + R2 and static GitHub Pages.
- **Memorable Moment:** Clicking any tier, sector, region, or search filter in the wayfinding shell immediately locks the occupation ledger, the consensus range strip, the live REST API query string, and the copyable filtered RSS/Webhook subscription URL into a single synchronized state.

## Direction contract

- **THESIS:** Treat occupational AI impact as a civic railway departure & wayfinding board—not a dark neon SaaS dashboard with big vanity KPI cards—so every filter locks the verifiable ledger, live API route, and reverse-subscription feed in lockstep.
- **OWN-WORLD:** Porcelain drafting ground (`#f4f6f8`), crisp white work surfaces (`#ffffff`), deep railway-navy shell (`#0f1e36`), 1px hairline ledger dividers (`#d8dfe7`), calibrated five-tier signal inks (crimson `#b92b27`, amber `#c2670e`, ochre `#8a7318`, teal `#1d7a6e`, deep marine `#164661`) plus dashed slate (`#64748b`) for unverified gaps, set in `Atkinson Hyperlegible Next` + `Noto Sans SC` with `JetBrains Mono` strictly for codes, tabular numerals, and endpoints.
- **STORY:** Within five seconds the visitor locates their occupation or sector, sees which verified datasets agree or diverge on its replacement band, inspects clickable upstream citations or unverified gaps, and either submits verifiable evidence or copies a live RSS/Webhook/API subscription for that exact slice.
- **FIRST VIEWPORT:** Top 52px railway-navy wayfinding header (`nextwave` lowercase mark, 5 workspace tabs, `⌘K`/`/` search focus trigger, `中文/EN` toggle); below it a 260px collapsible left taxonomy rail (5 tiers + unverified counts, dataset/region switches, 12 unified sectors, barrier tags) beside the main work pane containing the proportional 5-tier strata bar + view toggle (Ledger / Matrix), the live URL-synced API & RSS ribbon, and the dense sortable tabular occupation ledger with active-column highlight, multi-source consensus whisker, and progressive-focus slide-over evidence drawer.
- **FORM:** Civic Timetable & Wayfinding (candidate 4 of 7, assigned by roll, raised with tabular active-column focus from `ikeda-datamatics`, strict per-row information budgeting from `vernacular-ephemera-cassette-j-card`, and progressive drawer focus dimming from `pop-culture-shelf-streaming-title-card-wall`), `seed:387aa55eaf77fdfa`.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
