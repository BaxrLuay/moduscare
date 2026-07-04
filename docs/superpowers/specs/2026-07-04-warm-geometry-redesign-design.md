# Modus Care "Warm Geometry" Redesign — Design Spec

Date: 2026-07-04
Status: Approved by owner (direction + logo-led palette)

## 1. Goal

Replace the current neo-brutalist "candy" visual layer with a professional, premium, geometrically playful design that:

- Aligns the site with the actual Modus Care logo (deep teal hands/heart, leaf green, warm gold).
- Keeps **all existing information** (copy, services, pricing, FAQs, jobs, contact details) — only placement, grouping, and presentation change.
- Reads as designed by a senior human team. No AI-slop tells.
- Meets WCAG 2.1 AAA (per PRODUCT.md): 7:1 body contrast, keyboard, focus, reduced motion, plain language.

Register: **brand** (marketing site; design is the product). Stack unchanged: Next.js 16 (App Router, JS), Tailwind CSS v4 via `@theme` tokens, `next/font/google`.

## 2. What gets removed (slop inventory)

- Candy palette (pink `#FF6B9D`, purple `#7B2FBE`, amber `#FFC947`, teal `#2EC4B6`, navy `#1a1a2e`) — everywhere, including hex literals inside page files.
- Hard offset shadows (`4px 4px 0`) on buttons, cards, inputs, tables, badges, images.
- All emoji used as UI (icons, marquee, footer contact, tab labels, section labels, social links).
- Scrolling marquee section (home).
- Squiggle underline, dot-grid `dot-bg` backgrounds, dashed borders, rotated floating squares.
- "Section label" pill above every heading (repeated tracked-label scaffolding).
- Service detail **modals** (replaced with inline expansion).
- Identical icon+title+text card grids as the default section pattern.
- Fonts Outfit + Plus Jakarta Sans.

## 3. Design language

### 3.1 Color — "Committed teal" (logo-led)

Approximate OKLCH targets; fine-tune during build with AAA contrast checks:

| Token | Value | Role |
|---|---|---|
| `--color-teal` | `oklch(46% 0.08 192)` | anchor: brand surfaces, links, emphasis |
| `--color-teal-deep` | `oklch(36% 0.06 195)` | hover/darker brand surface |
| `--color-ink` | `oklch(26% 0.04 200)` | body text; dark band background |
| `--color-gold` | `oklch(80% 0.13 85)` | geometric accents, highlights, hover fills |
| `--color-leaf` | `oklch(70% 0.13 130)` | secondary accent, success |
| `--color-paper` | `oklch(97.5% 0.008 90)` | page background (warm, never #fff) |
| `--color-cloud` | `oklch(94% 0.015 180)` | tinted section surface |
| `--color-mist` | `oklch(88% 0.02 190)` | borders, dividers |

Rules: gold/leaf never used for small text on light backgrounds; on-teal text is paper; on-ink text is paper with gold accents. No `#000`/`#fff`. No color-only meaning.

### 3.2 Typography

- **Display: Bricolage Grotesque** (`next/font/google`), weights 600–800. Headings, big numbers, blockquotes.
- **Body: Hanken Grotesk**, weights 400–600. 1.6–1.7 line-height, 65–72ch max measure.
- Fluid modular scale, ratio ≥1.3: e.g. h1 `clamp(2.6rem, 6vw, 4.5rem)`, h2 `clamp(1.9rem, 3.5vw, 2.8rem)`, h3 ~1.35rem.
- Sentence case everywhere; caps only for small labels (used sparingly, not above every heading).

### 3.3 Signature shape language (from the logo)

The logo = hands forming an arch/heart around a leaf + a cluster of dots. Site-wide vocabulary:

1. **Arch mask** — photos crop into round-top arch windows (`border-radius: 999px 999px 24px 24px` or SVG clip). Primary image treatment.
2. **Quarter-circle + leaf blocks** — large, few, flat-color geometric punctuation at section corners/edges. 2–3 per page max.
3. **Dot cluster** — 3–5 dots in brand colors as list/step markers and section transitions (replaces check-circles where appropriate; checks remain for true checklists as SVG).
4. **Journey path** — a drawn curved SVG line connecting sequential steps (home how-it-works, NDIS getting-started).

### 3.4 Iconography

Custom inline SVG icon set (~20 glyphs), single stroke style (1.75–2px stroke, rounded caps, geometric construction) for: 18 services, phone, mail, pin, clock, socials (Instagram/Facebook/LinkedIn), check, arrow. One `Icon` component with a name prop. No emoji anywhere in UI.

### 3.5 Components (restyled system in globals.css + shared components)

- **Buttons**: solid teal pill (primary), quiet outline (secondary), on-dark variant. Hover: subtle rise + gold underline-sweep or fill shift; no offset-shadow jumps.
- **Cards**: used only where cards are the right affordance; soft 1px `mist` border, generous padding, no default shadow; hover lift 2px + border→teal.
- **Forms**: calm inputs (1px border, focus ring teal), clear labels, existing validation/toast logic kept.
- **Tabs / Accordion / Calculator / Toast / Nav / Footer**: logic kept, fully restyled; ARIA roles audited (tablist/tab/tabpanel, accordion buttons with `aria-expanded`, calculator outputs `aria-live`).
- **SpotlightGrid (new)**: services grid where "Details" expands an inline full-width panel within the grid flow (replaces modal). Modal/Providers infrastructure removed if unused afterwards.

### 3.6 Motion

- One orchestrated hero entrance per page: staggered rise+fade (80ms stagger, 500ms, ease-out-expo).
- Scroll reveals kept but subtler (12px rise, once).
- Journey path draws in on scroll (stroke-dashoffset).
- Counter component kept for stat numbers.
- All motion gated behind `prefers-reduced-motion` (existing global rule kept).

## 4. Information re-placement (content unchanged, order/grouping changes)

### Home (`/`)
1. **Hero**: left-aligned headline ("Support that puts you first" kept), sub, primary CTA + visible phone number (audience calls); arch-masked photo right; quiet "Registered NDIS Provider" chip; 2–3 geometric shapes only.
2. **Services overview**: 18 services grouped under the 5 categories as a scannable band + the 3 featured services (SIL, Daily Living, Community) as alternating arch-photo rows (copy kept). Marquee deleted; its information is redundant with this section.
3. **How it works**: 4 steps (copy kept) on the journey path.
4. **Proof**: big editorial quote + 2 supporting quotes (kept) + stats as a flowing sentence band with Counter numbers ("**500+** participants… **18** services… **98%** satisfaction") — not a big-number grid. (Stats sourced from About page; shown as band here, kept on About too.)
5. **About preview**: story paragraph + 4 checkmarks (kept), arch photo → link to /about. Moved *after* proof: visitors care what/how/trust before who.
6. **NDIS band** (teal drench): heading/copy + 4 funding-category rows (kept).
7. **Locations**: VIC (open) + NSW/QLD (coming) — VIC emphasized, copy kept.
8. **Final CTA** (ink band): copy kept, CTA + phone.

### Services (`/services`)
1. Compact hero (ink band, no giant centered stack): title + line + count.
2. Category filter as segmented control (sticky on scroll within section); count text kept.
3. Service grid with **inline spotlight expansion** (full body copy + "what's included" list kept, shown in-place; CTA "Enquire about this service" → /contact).
4. Delivery approach 4 steps (kept, path motif variant).
5. Pricing teaser band → links to /ndis calculator + price guide (kept).
6. CTA (kept).

### NDIS (`/ndis`)
1. Hero (kept copy).
2. What is the NDIS + 4 principle tiles (kept, varied mosaic not identical cards).
3. Funding categories (3 lists kept).
4. Getting-started 4 steps on journey path (kept).
5. **Pricing + calculator as one feature section**: table (10 rows kept) beside/above the budget calculator, calculator visually promoted. Anchors `#pricing`, `#calculator` kept.
6. Participants / Coordinators tabs (kept).
7. FAQ accordion (6 items kept).
8. CTA (kept).

### About (`/about`)
1. Hero (kept) → Story (kept, arch photo).
2. Mission/Vision/Promise as a connected triptych band (kept copy).
3. Values: 6 tiles in varied mosaic (kept copy), geometric glyphs not emoji.
4. Stats band (Counter, sentence treatment; kept).
5. Team: 3 people (kept), simple monogram/portrait circles, no emoji heads.
6. CTA (kept, photo band).

### Contact (`/contact`)
1. Compact hero (kept copy).
2. **Utility bar**: call / email / visit as one horizontal strip with SVG icons (info kept; replaces 3 cards).
3. Form tabs: General / Referral / SIL / Callback (kept; `#referral` anchor preserved).
4. Feedback & Complaints two-column (kept, incl. NDIS Commission note).
5. Office section (`#location` kept): details list + styled map card placeholder (kept as placeholder, styled to match).

### Careers (`/careers`)
1. Hero (kept).
2. Why join: 6 benefits, mosaic treatment (kept copy).
3. Open roles accordion (4 jobs, full descriptions kept).
4. Application form (kept fields/logic; `#apply` anchor).
5. Culture section (kept) → CTA (kept).

### Nav / Footer
- Nav: logo, 6 links (Services keeps dropdown), phone number link, one CTA. Sticky, paper background, 1px border. Mobile: full-height panel, large targets.
- Footer: ink band; logo, blurb, ABN, service links, quick links, contact with SVG icons, social SVG icons; legal row. All info kept.

## 5. Technical approach

- **Read `node_modules/next/dist/docs/` guides before writing code** (AGENTS.md: this Next.js version has breaking changes).
- Tokens in `globals.css` `@theme`; component classes in same file (existing convention) — inline style objects in pages largely replaced by classes; page-specific one-offs allowed sparingly.
- Files touched: `globals.css`, `layout.js`, all 6 pages, `Nav.js`, `Footer.js`, `Tabs.js`, `Accordion.js`, `BudgetCalculator.js`, `ContactForm.js`, `Counter.js`, `ScrollReveal.js`, `Providers.js` (modal removal if unused), new `Icon.js` (+ small shape/path components).
- Photos: existing 7 brand images kept, recropped via arch masks.
- No new runtime dependencies.

## 6. Error handling & states

- Forms keep existing simulated submit + toast; toasts restyled; error toast style AAA-compliant.
- Calculator: guard against zero/empty inputs (existing behavior preserved or improved), outputs announced via `aria-live="polite"`.
- Images: explicit width/height (no CLS); `priority` only on hero.
- JS-off: all content readable (spotlight panels render content accessibly; accordion/tabs progressive behavior unchanged from current app).

## 7. Testing / verification

- `npm run build` passes.
- Manual drive of every page at 360px, 768px, 1280px viewports (screenshots).
- Keyboard walk: nav (incl. dropdown), tabs, accordion, spotlight expansion, all forms, calculator.
- Contrast audit of every text/background pair against AAA.
- Reduced-motion check (emulate `prefers-reduced-motion`).
- Anchors still resolve: `/services#accommodation` etc. (nav dropdown + footer links), `/ndis#pricing`, `/ndis#calculator`, `/contact#referral`, `/contact#feedback`, `/contact#location`, `/careers#apply`.
- Grep confirms: no emoji in UI code, no candy hex literals, no `4px 4px 0` shadows, no modal openers left.

## 8. Out of scope

- Copy rewrites beyond micro-adjustments needed by new layouts (all information preserved).
- Real map embed, real team photos, CMS, backend for forms.
- New pages or removed pages.
- Logo changes.
