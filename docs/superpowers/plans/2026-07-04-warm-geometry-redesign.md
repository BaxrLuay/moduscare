# Warm Geometry Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Modus Care's candy neo-brutalist visual layer with the approved "Warm Geometry" design system (logo-led teal/gold/leaf, Bricolage Grotesque + Hanken Grotesk, arch/dot/journey-path shape language) across all 6 pages, keeping every piece of information.

**Architecture:** Design tokens + component classes live in `src/app/globals.css` (Tailwind v4 `@theme` + plain CSS, the existing convention). Shared React components in `src/components/`. Pages are recomposed section-by-section per the spec's placement map; all copy/data arrays are preserved verbatim unless the spec says otherwise. New primitives: `Icon` (custom SVG glyph set), `Dots` (dot-cluster kicker), arch image classes, journey-steps layout.

**Tech Stack:** Next.js 16.2.6 (App Router, JS, docs at `node_modules/next/dist/docs/`), React 19, Tailwind CSS v4 (`@theme` tokens), `next/font/google` (Bricolage Grotesque + Hanken Grotesk — both verified present in this Next version's font data).

**Spec:** `docs/superpowers/specs/2026-07-04-warm-geometry-redesign-design.md` — the source of truth for section order and content mapping. Read it before starting any task.

## Global Constraints

- **All information is preserved.** Copy, service descriptions, pricing rows, FAQ, jobs, contact details, ABN, anchors. Placement/grouping may change per spec §4. Never invent or drop content.
- **WCAG 2.1 AAA**: body text ≥7:1 contrast, large text ≥4.5:1; visible focus (`:focus-visible` ring); no color-only meaning; `prefers-reduced-motion` kills animation (keep the existing global rule).
- **Bans** (spec §2): no emoji in UI, no candy hexes (`#FF6B9D`, `#7B2FBE`, `#FFC947`, `#2EC4B6`, `#1a1a2e`), no offset hard shadows (`Npx Npx 0`), no marquee, no dot-grid backgrounds, no squiggle, no section-label pill grammar, no modals, no `#000`/`#fff`, no em dashes in copy, fonts Outfit/Plus Jakarta Sans removed.
- **Anchors that must keep working:** `/services#daily|#accommodation|#community|#therapeutic|#coordination`, `/ndis#pricing`, `/ndis#calculator`, `/contact#referral`, `/contact#feedback`, `/contact#location`, `/careers#apply`.
- **Verification per task:** `npm run build` exits 0. Commit after every task with a `redesign:` prefix.
- Inline `style={{}}` allowed only for one-off values (e.g. a specific `maxWidth`); recurring patterns must be classes.

## Design token reference (used by every task)

Defined once in Task 1; later tasks consume via `var(--color-*)` or utility classes:

| Token | Value | Notes |
|---|---|---|
| `--color-paper` | `oklch(97.5% 0.008 90)` | page bg |
| `--color-surface` | `oklch(99% 0.005 90)` | cards |
| `--color-cloud` | `oklch(94.5% 0.014 180)` | tinted sections |
| `--color-mist` | `oklch(88% 0.02 190)` | borders |
| `--color-ink` | `oklch(25% 0.035 210)` | body text, dark bands |
| `--color-ink-soft` | `oklch(38% 0.03 205)` | muted text (AAA on paper) |
| `--color-teal` | `oklch(46% 0.075 192)` | anchor; large text/headings on paper |
| `--color-teal-deep` | `oklch(35% 0.06 195)` | small teal text, hovers, drench bands |
| `--color-gold` | `oklch(80% 0.13 85)` | accents/fills; never text on light |
| `--color-gold-soft` | `oklch(93% 0.05 88)` | gold tint bg |
| `--color-leaf` | `oklch(68% 0.12 135)` | decorative accent |
| `--color-leaf-deep` | `oklch(45% 0.08 140)` | leaf as text |
| `--color-on-dark-soft` | `oklch(80% 0.02 190)` | muted text on ink band |

Type: `--font-display` (Bricolage Grotesque), `--font-body` (Hanken Grotesk). Scale: display `clamp(2.75rem,6vw,4.25rem)/1.05`, h2 `clamp(1.9rem,3.6vw,2.6rem)/1.12`, h3 `clamp(1.25rem,2vw,1.55rem)/1.25`, body `1.0625rem/1.65`.

Key classes created in Task 1 and used everywhere: `.wrap`, `.btn`, `.btn--gold`, `.btn--quiet`, `.btn--ondark`, `.card`, `.arch`, `.arch--low`, `.kicker`, `.input-label`, `.input-field`, `.check-row`, `.check-icon`, `.tab-list`, `.tab-btn`, `.accordion-*`, `.toast-*`, `.nav-*`, `.footer-*`, `.rv`, `.rv-pop`, `.band`, `.band--ink`, `.band--teal`, `.band--cloud`.

---

### Task 1: Design system foundation (tokens, fonts, base CSS, layout.js)

**Files:**
- Modify: `src/app/globals.css` (full rewrite)
- Modify: `src/app/layout.js`

**Interfaces:**
- Produces: every token and class in the "Design token reference" above; font CSS vars `--font-display`, `--font-body`. All later tasks consume these. Old classes (`.btn-candy*`, `.sh*`, `.dot-bg`, `.squiggle`, `.marquee-*`, `.section-label`, `.price-table` old look, `.step-circle`, `.testimonial-card`, `.svc-icon`, `.modal-*`, `.badge`) are DELETED — pages will look broken until their own task lands; that is expected and fine because each page task follows immediately.

- [ ] **Step 1: Rewrite `src/app/layout.js`** with the new fonts and same metadata:

```jsx
import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google'
import './globals.css'
import Providers from '@/components/Providers'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['600', '700', '800'],
  display: 'swap',
})

const body = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata = {
  title: 'Modus Care – NDIS Support Services',
  description:
    'Person-centred NDIS support services helping participants live their best lives across Victoria.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Rewrite `src/app/globals.css`.** Structure (write it in this order):
  1. `@import "tailwindcss";` and `@theme` block with all tokens from the reference table plus `--font-display`/`--font-body` fallback stacks.
  2. Reset (keep existing box-sizing/smooth-scroll/img/button rules), body = paper bg, ink text, `--font-body`, 1.0625rem/1.65. Headings = `--font-display`, weight 700, `text-wrap: balance`, ink.
  3. Focus: `:focus-visible { outline: 3px solid var(--color-teal); outline-offset: 3px; border-radius: 4px; }`.
  4. Layout: `.wrap { max-width: 1160px; margin-inline: auto; padding-inline: clamp(1.25rem, 4vw, 2rem); }`; `.grid-2/.grid-3/.grid-4` kept (used by forms/pages) with gap `1.25rem`.
  5. Bands: `.band { padding-block: clamp(4rem, 9vw, 6.5rem); }`, `.band--cloud { background: var(--color-cloud); }`, `.band--ink { background: var(--color-ink); color: var(--color-paper); }` (headings inside inherit paper), `.band--teal { background: var(--color-teal-deep); color: var(--color-paper); }`.
  6. Buttons:

```css
.btn {
  display: inline-flex; align-items: center; gap: .5rem;
  padding: .8rem 1.7rem; border-radius: 999px;
  background: var(--color-teal); color: var(--color-paper);
  font-family: var(--font-display); font-weight: 600; font-size: 1rem;
  border: none; white-space: nowrap;
  transition: background .18s cubic-bezier(.22,1,.36,1), transform .18s cubic-bezier(.22,1,.36,1);
}
.btn:hover { background: var(--color-teal-deep); transform: translateY(-1px); }
.btn:active { transform: translateY(0); }
.btn--gold { background: var(--color-gold); color: var(--color-ink); }
.btn--gold:hover { background: oklch(75% 0.14 82); }
.btn--quiet { background: transparent; color: var(--color-ink); box-shadow: inset 0 0 0 1.5px var(--color-ink); }
.btn--quiet:hover { color: var(--color-teal-deep); box-shadow: inset 0 0 0 1.5px var(--color-teal); background: transparent; }
.btn--ondark { background: transparent; color: var(--color-paper); box-shadow: inset 0 0 0 1.5px var(--color-paper); }
.btn--ondark:hover { background: oklch(100% 0 0 / .08); }
```

  7. Card: surface bg, `1px solid var(--color-mist)`, radius 18px, padding 1.75rem, hover: `translateY(-2px)` + border-color teal + `box-shadow: 0 12px 32px -18px oklch(25% 0.035 210 / .35)` (soft, not offset).
  8. Arch: `.arch { overflow: hidden; border-radius: 999px 999px 22px 22px; } .arch img { width: 100%; height: 100%; object-fit: cover; display: block; } .arch--low { border-radius: 340px 340px 22px 22px; }` (arch--low for landscape crops).
  9. Kicker: `.kicker { display: flex; align-items: center; gap: .6rem; font-family: var(--font-display); font-weight: 600; font-size: .85rem; letter-spacing: .12em; text-transform: uppercase; color: var(--color-teal-deep); margin-bottom: 1rem; }` — used with the `Dots` component, NOT as a pill, and only where a section genuinely needs labeling (max ~1 per page).
  10. Inputs: `.input-label` (display font 600 .875rem), `.input-field` (surface bg, 1.5px mist border, radius 12px, padding .7rem 1rem; focus: border-color teal + `box-shadow: 0 0 0 3px oklch(46% 0.075 192 / .18)`).
  11. `.check-row` kept; `.check-icon` becomes 20px teal circle outline with SVG-friendly centering (icon supplied by `Icon name="check"` in markup, not the ✓ character).
  12. Tabs: `.tab-list` = segmented control (surface bg, mist border, radius 999px, padding 4px, inline-flex, wraps on mobile); `.tab-btn` = borderless pill, weight 600, `[data-active="true"]` = teal bg paper text; hover on inactive = cloud bg.
  13. Accordion: `.accordion-item` (border-bottom 1px mist only — list style, not boxes); `.accordion-trigger` (transparent, display font 600 1.05rem, padding 1.1rem 0, flex space-between, color ink; `[data-open="true"]` color teal-deep); `.accordion-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s cubic-bezier(.22,1,.36,1); } .accordion-body[data-open="true"] { grid-template-rows: 1fr; } .accordion-body > div { overflow: hidden; }`.
  14. Toast: `.toast-container` kept; `.toast-item` = ink bg, paper text, radius 12px, soft shadow; `.toast-item.success` left icon area leaf, `.toast-item.error` gold-on-ink text — no candy colors.
  15. Nav classes (consumed by Task 3): `.nav-wrap` (sticky, paper bg with `oklch(97.5% 0.008 90 / .92)` + `backdrop-filter: blur(8px)`, border-bottom 1px mist), `.nav-inner` (72px, flex), `.nav-link` (body font 600 .95rem, padding .5rem .8rem, radius 8px; hover/active: color teal-deep + background cloud), `.nav-phone` (display font 600, teal-deep), `.nav-dropdown*` (surface, mist border, radius 14px, soft shadow), `.nav-hamburger`, `.mobile-nav` (paper, full-height) — same responsive breakpoints as current file.
  16. Footer classes (Task 3): `.footer-link` (on-dark-soft; hover gold), headings paper.
  17. Reveal: keep `.rv/.rv-pop` exactly as-is (ScrollReveal depends on them); reduce distance to 14px.
  18. Journey steps: `.journey { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; } .journey-connector { position: absolute; inset-inline: 4%; top: 30px; width: 92%; height: 40px; color: var(--color-mist); } .journey-num { width: 60px; height: 60px; border-radius: 999px; background: var(--color-surface); border: 2px solid var(--color-teal); color: var(--color-teal-deep); font-family: var(--font-display); font-weight: 700; font-size: 1.35rem; display: grid; place-items: center; position: relative; margin-bottom: 1.25rem; }` plus `@media (max-width: 768px)` → single column, connector hidden, left vertical rule via `.journey::before`.
  19. Price table: clean editorial style — no outer chrome; `th` = display font 600, ink, border-bottom 2px ink; `td` border-bottom 1px mist; row hover cloud; rate cell display font 700 teal-deep.
  20. Responsive + reduced-motion blocks (keep existing breakpoints and the `prefers-reduced-motion` kill-switch).
  DELETE: `.dot-bg`, `.sh*`, `.btn-candy*`, `.btn-ghost*`, `.squiggle`, `.marquee-*`, `.section-label`, `.badge`, `.step-circle`, `.testimonial-card`, `.svc-icon`, `.modal-*`, `.img-placeholder` styles if present.

- [ ] **Step 3: Verify** — Run: `npm run build`. Expected: exit 0 (pages still reference dead classes; that's cosmetic, not a build error).

- [ ] **Step 4: Commit** — `git add -A && git commit -m "redesign: design tokens, fonts, base component system"`

---

### Task 2: Primitives — Icon set, Dots, journey connector

**Files:**
- Create: `src/components/Icon.js`
- Create: `src/components/Dots.js`

**Interfaces:**
- Produces: `<Icon name="phone" size={20} className strokeWidth />` — inline SVG, `stroke="currentColor"`, `fill="none"`, viewBox 24, `aria-hidden="true"`. `<Dots />` → three 7px circles (teal, gold, leaf) as an inline-flex `<span aria-hidden="true">`.
- Icon names required by later tasks (all must exist): `sil, sda, coordination, community, daily, personal-care, household, employment, transport, allied, early-childhood, meal, medication, family, group, transitions, behaviour, plan-mgmt` (18 services, keyed by service `id` from `src/app/services/page.js` SERVICES array, except `sil`↔`sil`, `support-coord`→`coordination`, `daily-living`→`daily`, `early-childhood`, `meal-prep`→`meal`, `family-training`→`family`, `life-transitions`→`transitions`, `behaviour`, `plan-mgmt`) plus UI glyphs: `phone, mail, pin, clock, check, arrow, plus, minus, chevron, target, eye, handshake, heart, star, search, sprout, globe, sun, instagram, facebook, linkedin, alert, calendar, wallet`.

- [ ] **Step 1: Write `src/components/Icon.js`.** Component skeleton:

```jsx
const PATHS = {
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>),
  pin: (<><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  clock: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>),
  // ...remaining glyphs authored in the same style during this task
}

export default function Icon({ name, size = 22, strokeWidth = 1.75, className = '' }) {
  const glyph = PATHS[name]
  if (!glyph) return null
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {glyph}
    </svg>
  )
}
```

Author every name in the Interfaces list, hand-drawn on the 24px grid in this exact stroke style (geometric, rounded caps, 1–3 subpaths each; simple silhouettes: `sil` = house with heart dot, `transport` = car profile, `meal` = plate + steam line, `behaviour` = head outline + dot cluster, `plan-mgmt` = bar chart, socials = standard simplified marks). Keep each glyph visually balanced (test page in Step 2).

- [ ] **Step 2: Visual check** — temporarily render all icons in a scratch page or the home page, run `npm run dev`, screenshot, confirm glyphs read at 22px; remove scratch usage.

- [ ] **Step 3: Write `src/components/Dots.js`:**

```jsx
export default function Dots({ className = '' }) {
  return (
    <span className={`dots ${className}`} aria-hidden="true">
      <span /><span /><span />
    </span>
  )
}
```

with CSS added to globals.css: `.dots { display: inline-flex; gap: 5px; } .dots span { width: 7px; height: 7px; border-radius: 999px; } .dots span:nth-child(1){background:var(--color-teal)} .dots span:nth-child(2){background:var(--color-gold)} .dots span:nth-child(3){background:var(--color-leaf)}`.

- [ ] **Step 4: Verify + commit** — `npm run build` exit 0; `git add -A && git commit -m "redesign: custom icon set and dot-cluster primitives"`

---

### Task 3: Nav + Footer

**Files:**
- Modify: `src/components/Nav.js`
- Modify: `src/components/Footer.js`

**Interfaces:**
- Consumes: `Icon` (`phone`, `mail`, `pin`, `instagram`, `facebook`, `linkedin`), nav/footer classes from Task 1.
- Produces: nothing new for later tasks.

- [ ] **Step 1: Nav.** Keep LINKS data, dropdown behavior, mobile toggle, `usePathname` active state. Changes: desktop right side becomes `[links] [phone link] [CTA]`:

```jsx
<a href="tel:0450995102" className="nav-phone">
  <Icon name="phone" size={16} /> 0450 995 102
</a>
<Link href="/contact" className="btn nav-cta" style={{ padding: '.6rem 1.3rem', fontSize: '.9rem' }}>
  Get started
</Link>
```

Dropdown chevron: replace `▾` text with `<Icon name="chevron" size={14} />`. Dropdown opens on hover AND focus-within (add `.nav-dropdown:focus-within .nav-dropdown-menu { display: block; }` to CSS). Mobile panel: larger tap targets (padding .9rem), mist dividers, phone + CTA at bottom. Button copy sentence case: "Get started".

- [ ] **Step 2: Footer.** Keep MC data (phone/email/address/ABN), link arrays, columns, legal row. Changes: ink band styling; contact rows use `Icon` (`phone`, `mail`, `pin`) instead of emoji; social links use `Icon` (`instagram`, `facebook`, `linkedin`) in 38px circle outline buttons with `aria-label` ("Modus Care on Instagram" etc.); column headings paper (not gold) with a small `Dots` under the logo blurb; footer links use `.footer-link` (hover gold). Legal row items remain plain text.

- [ ] **Step 3: Verify** — `npm run dev`, screenshot desktop + 375px mobile nav open; keyboard-tab through nav including dropdown. `npm run build` exit 0.

- [ ] **Step 4: Commit** — `git commit -am "redesign: nav and footer"`

---

### Task 4: Shared interactive components restyle

**Files:**
- Modify: `src/components/Tabs.js`
- Modify: `src/components/Accordion.js`
- Modify: `src/components/ContactForm.js`
- Modify: `src/components/BudgetCalculator.js`
- Modify: `src/components/Providers.js` (toast markup only — modal removal happens in Task 6)

**Interfaces:**
- Consumes: Task 1 classes, `Icon`.
- Produces: `Tabs`/`Accordion` same props as today (`tabs=[{label, content}]`, `items=[{title, content}]`) with proper ARIA; all forms keep exported names (`GeneralEnquiryForm, ReferralForm, SILRequestForm, CallbackForm, FeedbackForm, ComplaintForm`).

- [ ] **Step 1: Tabs ARIA.** Add `role="tablist"` to `.tab-list`; each button `role="tab"`, `aria-selected`, `id={`tab-${i}`}`, `tabIndex={active === i ? 0 : -1}`, ArrowLeft/ArrowRight key handling to move focus+selection; panel wrapper `role="tabpanel"` `aria-labelledby`. Labels come from pages (emoji stripped in page tasks).

- [ ] **Step 2: Accordion.** Trigger gets `aria-expanded={isOpen(i)}`; +/− text replaced by `<Icon name={isOpen(i) ? 'minus' : 'plus'} size={18} />`; body uses the grid-rows pattern: `<div className="accordion-body" data-open={isOpen(i)}><div>…</div></div>` (remove the `maxHeight` inline style entirely — the 800px cap currently clips long job posts).

- [ ] **Step 3: Forms.** Keep `useForm`/`Field` logic and all fields verbatim. Replace `btn-candy*` classes with `btn` / `btn--gold`; bold section headings inside forms (`Referrer Details`, `Participant Details`, etc.) get `font-family: var(--font-display)` via a `.form-heading` class instead of inline font vars. Checkbox rows: `accent-color: var(--color-teal)` via CSS rule `input[type="checkbox"] { accent-color: var(--color-teal); width: 16px; height: 16px; }`.

- [ ] **Step 4: BudgetCalculator.** Keep RATES/SERVICES data and math verbatim. Restyle results panel: ink band card (radius 18px, no offset shadow), Weekly/Annual figures in display font with gold (weekly) and paper (annual) — both AAA on ink; labels on-dark-soft. Add `aria-live="polite"` to the results container. Keep the disclaimer line. Rate info line stays but styled `.input-field`-like read-only chip.

- [ ] **Step 5: Providers toast.** Toast markup: prepend `<Icon name={t.type === 'success' ? 'check' : 'alert'} size={16} />` inside `.toast-item`. Leave modal code untouched for now (services page still uses it until Task 6).

- [ ] **Step 6: Verify + commit** — `npm run build` exit 0; `git commit -am "redesign: tabs, accordion, forms, calculator, toasts"`

---

### Task 5: Home page

**Files:**
- Modify: `src/app/page.js` (full recompose)

**Interfaces:**
- Consumes: everything above; `SERVICES`+category data imported from `@/app/services/page` is NOT allowed (page is client there) — instead the 5 category names + counts are written statically in the overview band with links to `/services#<category>`.

Section order per spec §4 Home. Content mapping from the current file: keep `STEPS` (rename ok), `FEATURED_SERVICES` copy, about-preview copy + 4 checkmarks, testimonial quotes, NDIS band copy + 4 category rows, locations copy, CTA copy. DELETE `MARQUEE_ITEMS` and marquee section.

- [ ] **Step 1: Hero.** `.band` on paper; `.wrap` grid `1.05fr .95fr`. Left: quiet chip (`<Dots /> Registered NDIS provider` as `.kicker`), h1 "Support that puts you first" with "you first" in `color: var(--color-teal)` (no squiggle), lede paragraph (existing copy), CTA row: `.btn` "Talk to us" (→ /contact) + `.btn--quiet` "Explore services" + a plain `tel:` link styled `.nav-phone`-like showing `<Icon name="phone"/> 0450 995 102`. Right: cream-background photo in `.arch` (aspect-ratio 4/4.6, `priority`). Behind it exactly two shapes: one gold quarter-circle (absolute, bottom-left, `border-radius: 0 100% 0 0`, ~120px) and one leaf-color dot (~48px, top-right). Hero children get staggered entrance: add `.hero-enter` CSS (`animation: rise .5s cubic-bezier(.22,1,.36,1) both;` with `animation-delay` utilities `.d1–.d4` at 80ms steps; define `@keyframes rise { from { opacity: 0; transform: translateY(14px); } }`).
- [ ] **Step 2: Services overview band** (`.band--cloud`). Header row: h2 "What we do" + link "All 18 services →" (`.btn--quiet`). Category strip: 5 links (Daily Living ×7, Accommodation ×2, Community ×4, Therapeutic ×4, Coordination ×2 — counts derived from the services table in spec) rendered as pill links to `/services#<id>` with `Icon` per category (`daily`, `sil`, `community`, `allied`, `coordination`). Then the 3 featured rows (SIL / Daily Living / Community, alternating): text block (h3, body copy kept, `.btn--quiet` CTA kept with `<Icon name="arrow"/>`) + `.arch--low` photo, `ScrollReveal` on each.
- [ ] **Step 3: How it works.** h2 "Getting started is simple" + sub (copy kept). `.journey` grid with the 4 STEPS: each cell = `.journey-num` (01–04) + h3 + body. Connector: one absolutely-positioned full-width SVG between the numbers: `<svg className="journey-connector" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20 C 120 -8, 240 44, 375 20 S 630 -8, 750 20 S 940 40, 1000 20" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="1 8" strokeLinecap="round"/></svg>`. CTA `.btn` "Start your journey" below.
- [ ] **Step 4: Proof band.** Big editorial quote (Sarah M.) in display font `clamp(1.5rem,3vw,2.2rem)` with a gold top rule (60px wide, 4px) — not full-width border; attribution row keeps initial-circle (teal outline, display font). Two supporting quotes side by side, `.card`-less: 1px mist top rule each, italic removed, names + roles kept. Then the stats sentence band: one flowing display-font sentence — "**<Counter target={500}/>+** participants supported across Victoria, **<Counter target={18}/>** registered services, a team available **7 days**, and a **<Counter target={98}/>%** satisfaction rate." Numbers `color: var(--color-teal-deep)`, sentence `clamp(1.4rem,2.6vw,2rem)`, max-width 28ch–34ch. (Counter consumed from `@/components/Counter`.)
- [ ] **Step 5: About preview.** Grid: `.arch` green-background photo (soft gold quarter-circle behind) + text (h2 "Changing lives through genuine care" with "genuine care" teal; two paragraphs kept; 4 `.check-row`s with `<span className="check-icon"><Icon name="check" size={12}/></span>`; `.btn--quiet` "Our story").
- [ ] **Step 6: NDIS band** (`.band--teal`). Left: h2 + copy kept; `.btn--gold` "Learn about the NDIS" + `.btn--ondark` "Speak to us". Right: 4 funding-category rows as a simple list — each row: colored dot (teal→gold→leaf→paper), title (display 600, paper), body (on-dark-soft). No boxes/borders per row.
- [ ] **Step 7: Locations.** h2 + sub kept. Asymmetric grid `1.4fr 1fr 1fr`: VIC feature panel (`.card` with leaf-deep "Now open" text chip — plain colored text + dot, not a pill-with-border; h3 Victoria; copy; `.btn` "Get support in VIC") and two smaller cards (NSW/QLD, "Coming soon" ink-soft chip, copy kept, `.btn--quiet` "Register interest").
- [ ] **Step 8: Final CTA** (`.band--ink`). Centered h2 "Ready to live your best life?" + copy + `.btn--gold` "Book a free consultation" + `tel:` link `.btn--ondark` "0450 995 102". One decorative element: large `Dots`-style trio of 20px circles, top-right, low opacity.
- [ ] **Step 9: Verify** — `npm run dev`; screenshot full page at 1280px and 375px; check hero entrance, journey connector alignment, reduced-motion (DevTools emulation) shows no animation. `npm run build` exit 0.
- [ ] **Step 10: Commit** — `git commit -am "redesign: home page"`

---

### Task 6: Services page + spotlight expansion + modal removal

**Files:**
- Modify: `src/app/services/page.js`
- Modify: `src/components/Providers.js` (remove modal context/overlay)

**Interfaces:**
- Consumes: `Icon` service glyph names (mapping in Task 2 Interfaces), Tabs-style segmented control classes.
- Produces: `Providers` no longer exports `ModalContext`/`useModal`; page keeps exporting `SERVICES` (unused elsewhere but harmless — actually verify with grep `from '@/app/services/page'`; if only self-referenced, drop the `export`).

- [ ] **Step 1: Recompose page.** Keep `SERVICES` (all 18 objects: title/abbr/short/body/category) — replace `icon` emoji + `color` hex fields with `icon: '<glyph-name>'` (per Task 2 mapping) and remove per-service colors (accents come from category: daily=teal, accommodation=gold(-soft bg/ink text), community=leaf, therapeutic=teal-deep, coordination=ink). Keep `CATEGORIES`. Hero: `.band--ink`, left-aligned (not centered): h1 "Our support services", one line + count. Category filter: segmented control (`.tab-list`/`.tab-btn` with `role` group semantics via buttons + `aria-pressed`), plus invisible anchor targets `<span id="daily" />` etc. above the grid so nav/footer anchor links land here (set `scroll-margin-top: 90px`).
- [ ] **Step 2: Spotlight grid.** Grid `repeat(auto-fit, minmax(280px, 1fr))`. Each card: `Icon` in a 46px round cloud tile, abbr as small ink-soft text, h3, short copy, "Details" `.btn--quiet` small. Clicking Details sets `expandedId`; the expanded service renders a full-width panel (CSS `grid-column: 1 / -1`) directly after that card's row: panel = cloud bg, radius 18px, contains `body` copy + the 5 "What's included" check rows (list currently inlined in the modal-body HTML template at `src/app/services/page.js:78` — move it to a plain array `INCLUDED = [...]` and render as JSX, no `dangerouslySetInnerHTML`) + `.btn` "Enquire about this service" → `/contact`. Panel has `id`, button `aria-expanded` + `aria-controls`; clicking again or another card closes/moves it. Remove the whole `registerModal` `useEffect`.
- [ ] **Step 3: Rest of page.** Delivery approach: 4 steps reusing `.journey` (copy kept). Pricing teaser: `.band--teal`, copy kept, `.btn--gold` calculator + `.btn--ondark` price guide. CTA kept with `.btn` / `.btn--quiet`.
- [ ] **Step 4: Modal removal.** Grep: `rg "ModalContext|useModal|openModal|registerModal" src/`. Expected remaining: only Providers. Remove modal state/context/overlay markup from `Providers.js`; delete `.modal-*` CSS if any remains.
- [ ] **Step 5: Verify** — dev server: filter by each category, expand/collapse spotlight (mouse + keyboard), test `/services#community` scrolls correctly; screenshots. `npm run build` exit 0.
- [ ] **Step 6: Commit** — `git commit -am "redesign: services page with inline spotlight, remove modals"`

---

### Task 7: NDIS page

**Files:**
- Modify: `src/app/ndis/page.js`

**Interfaces:** Consumes `Tabs`, `Accordion`, `BudgetCalculator`, `Icon`, `Dots`, `.journey`.

- [ ] **Step 1:** Hero `.band--ink` left-aligned (copy kept, no emoji in chip). "What is the NDIS" section: text column (copy + `.btn--gold`→`.btn` "Talk to our team") + right column: 4 principle tiles as a 2×2 mosaic with varied treatment (two cloud tiles, one gold-soft, one plain with rule; icons `target`/`handshake`/`chart→plan-mgmt` reuse/`globe`; copy kept). Funding categories: 3 columns, each headed by icon + h3 in category color-as-text (teal-deep/leaf-deep/ink) + check rows (copy kept) — differentiated by a 3px top rule in teal/gold/leaf, not identical card boxes.
- [ ] **Step 2:** Getting-started: `.journey` with the 4 steps (copy kept). Then the **pricing + calculator feature** (`.band--cloud`, `id="pricing"` on the section, `id="calculator"` on the calculator column): h2 "NDIS support rates", intro + footnote kept; layout `1.1fr .9fr`: left = restyled `.price-table` (10 rows kept; category shown as colored-dot + text, not badge), right = calculator in a `.card` with heading "Estimate your support costs" + sub (copy kept). Both anchors get `scroll-margin-top: 90px`.
- [ ] **Step 3:** Participants/Coordinators `Tabs` (labels without emoji: "Participants & families", "Support coordinators"; all copy, check lists, photos in `.arch--low`, CTAs kept incl. `/contact#referral`). FAQ: h2 + `Accordion` with 6 items kept. CTA `.band--teal` kept copy, `.btn--gold` + `.btn--ondark`.
- [ ] **Step 4: Verify + commit** — anchors `/ndis#pricing` `/ndis#calculator` land right; calculator math unchanged (spot-check 5 weekday hours personal care = $337.80 weekly); screenshots; build exit 0. `git commit -am "redesign: ndis page"`

---

### Task 8: About page

**Files:**
- Modify: `src/app/about/page.js`

**Interfaces:** Consumes `Icon`, `Dots`, `Counter`, `.arch`, `.band*`.

- [ ] **Step 1:** Hero `.band--ink` left-aligned (copy kept). Story: `.arch` yellow-background photo + text (3 paragraphs + 2 CTAs kept). Mission/Vision/Promise: horizontal triptych band (`.band--cloud`): three columns separated by 1px mist rules (not cards), each = small icon (`target`, `eye`, `handshake`), h3 in teal-deep, copy kept.
- [ ] **Step 2:** Values: 6 items (copy kept), mosaic grid `grid-template-columns: repeat(6, 1fr)` where tiles span `2/2/2` then `3/3` (two rows, varied widths); each tile: icon (`heart`,`star`,`handshake`,`search`,`sprout`,`globe`), h3 ink, copy ink-soft; alternating surface/cloud backgrounds, radius 18px.
- [ ] **Step 3:** Stats: sentence band identical in treatment to Home Step 4 (same copy source: 500+/18/5+/98% with Counter). Team: 3 people kept — 96px circle with monogram initial (display font, teal on cloud) instead of emoji; name + role; `.btn--quiet` "Join our team". CTA: pink-background photo full-width in `.arch--low` (height ~320) + h2/copy/CTAs kept.
- [ ] **Step 4: Verify + commit** — screenshots, build exit 0, `git commit -am "redesign: about page"`

---

### Task 9: Contact page

**Files:**
- Modify: `src/app/contact/page.js`

**Interfaces:** Consumes `Tabs`, form components, `Icon`.

- [ ] **Step 1:** Hero: compact `.band--ink` (copy kept). **Utility bar** replacing 3 cards: one `.card` strip (flex, wraps) with three groups — `Icon phone` + "Call us / Mon–Fri 9am–5pm / 0450 995 102 (link)", `Icon mail` + "Email us / We reply within 24 hrs / info@moduscare.com.au (link)", `Icon pin` + "Visit us / By appointment only / 16 Mombassa Drive, Wollert VIC 3750 (→ #location)". All data from existing `MC`/`QUICK_CARDS`.
- [ ] **Step 2:** Form tabs (labels de-emojied: "General enquiry", "Make a referral", "SIL request", "Request callback"); add `<span id="referral" />` anchor (scroll-margin) before the tabs section. Feedback & Complaints (`id="feedback"`): two columns headed "Leave feedback" / "Lodge a complaint" (display h3, not pills), forms kept, NDIS Commission note kept in a cloud panel.
- [ ] **Step 3:** Office (`id="location"`, `.band--ink`): details list with `Icon` (`pin`,`phone`,`mail`,`clock`,`alert`) in gold-outlined 38px tiles, values kept; right side: map placeholder as a cloud-on-ink panel with `Icon pin` + address text (styled, honest placeholder — no fake map).
- [ ] **Step 4: Verify + commit** — `/contact#referral`, `#feedback`, `#location` land correctly; all 6 forms submit → toast; screenshots; build exit 0. `git commit -am "redesign: contact page"`

---

### Task 10: Careers page

**Files:**
- Modify: `src/app/careers/page.js`

**Interfaces:** Consumes `Accordion`, `Icon`, `ScrollReveal`, form classes.

- [ ] **Step 1:** Hero `.band--ink` (copy kept, chip de-emojied → `Dots` + "We're hiring"). Why join: 6 benefits (copy kept) in the same mosaic treatment as About values; icons: `wallet`, `sprout→star` (paid training=star or calendar), `clock`, `heart`, `sprout`, `users→group`. Pick sensible glyphs from the set; no emoji.
- [ ] **Step 2:** Open roles: `Accordion` with 4 jobs — title row: role name + type as colored-text chip (teal-deep) + location with `Icon pin` (all data kept); job content JSX kept but `check-icon` colors normalized to teal and `btn-candy*`→`btn`. Application form (`id="apply"`): heading + sub kept; `ApplicationForm` fields kept verbatim; submit `.btn`.
- [ ] **Step 3:** Culture: text + red-background photo `.arch` (copy + 4 check rows kept). CTA `.band--teal` (copy kept, `.btn--gold`).
- [ ] **Step 4: Verify + commit** — `/careers#apply` lands; accordion opens long job content fully (no clipping); form submits → toast; screenshots; build exit 0. `git commit -am "redesign: careers page"`

---

### Task 11: Final audit & polish pass

**Files:** touched files only as fixes require.

- [ ] **Step 1: Ban greps** — all must return zero matches in `src/`:
  - `rg -n "FF6B9D|7B2FBE|FFC947|2EC4B6|1a1a2e" src/`
  - `rg -n "px 0 oklch| 0 #| 0px 0" src/app/globals.css | rg "box-shadow: [0-9]+px [0-9]+px 0"` (offset shadows)
  - `rg -n "[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]" src/` (emoji; PowerShell alt: `Get-ChildItem src -Recurse -File | Select-String -Pattern '[\u{1F300}-\u{1FAFF}]'` — or visually grep page files)
  - `rg -n "Outfit|Plus_Jakarta|jakarta" src/`
  - `rg -n "marquee|squiggle|dot-bg|btn-candy|section-label|ModalContext" src/`
- [ ] **Step 2: Contrast audit** — write a throwaway Node script in the scratchpad that converts each token pair used for text (ink/paper, ink-soft/paper, teal-deep/paper, paper/ink, on-dark-soft/ink, paper/teal-deep, ink/gold, ink/cloud) to sRGB and computes WCAG ratio; adjust token L values in globals.css until body pairs ≥7:1, large-text pairs ≥4.5:1. Record final values in a comment block at the top of the `@theme`.
- [ ] **Step 3: Keyboard walk** — dev server: Tab through nav (dropdown reachable), tabs (arrow keys), accordions, spotlight, calculator, every form; confirm visible focus everywhere.
- [ ] **Step 4: Viewport sweep** — screenshots of all 6 pages at 375px, 768px, 1280px; fix any overflow/wrap issues (common: journey grid, price table → wrap table in `overflow-x: auto` container on mobile, utility bar stacking).
- [ ] **Step 5: Reduced motion** — emulate `prefers-reduced-motion: reduce`; confirm no hero entrance, no reveals, counters still show final values (Counter animates via rAF — acceptable since it renders text progressively, but if it feels like motion, set target immediately when `matchMedia('(prefers-reduced-motion: reduce)').matches`; implement this guard in `Counter.js`).
- [ ] **Step 6: Build + anchors** — `npm run build` exit 0; click every anchor listed in Global Constraints from nav/footer/buttons.
- [ ] **Step 7: Update DESIGN.md** — create `DESIGN.md` at repo root documenting the final tokens, type scale, shape language, and component classes (so impeccable context loads it next session).
- [ ] **Step 8: Final commit** — `git add -A && git commit -m "redesign: final audit, contrast fixes, DESIGN.md"`

---

## Self-review notes

- Spec §2 removals → Tasks 1 (CSS), 5 (marquee), 6 (modals), 11 (greps). Spec §3 language → Tasks 1–2. Spec §4 placement → Tasks 5–10 mirror it section-for-section. Spec §6 states → Tasks 4 (aria-live, toasts), 11 (reduced-motion Counter guard). Spec §7 verification → Task 11. Covered.
- Types/names: `Icon name` strings defined in Task 2 and consumed in 3, 5–10 with the service-id mapping stated once in Task 2. `Dots`, band/btn/arch class names consistent throughout.
- Icon glyph paths are intentionally authored during Task 2 with an in-browser visual check (design work can't be fully pre-specified in text); component API and six reference glyphs are fully specified.
