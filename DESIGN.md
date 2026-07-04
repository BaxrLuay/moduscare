# Design

## Register

brand

## Identity: "Warm Geometry"

Logo-led design system. The Modus Care logo (teal hands forming a heart around a leaf, with a dot cluster) supplies both the palette and the shape language. Voice: professional, premium, geometrically playful. Never clinical-white, government-grey, charity-pastel, or SaaS-gradient (see PRODUCT.md anti-references).

## Color

Strategy: **Committed teal**. Teal carries real surface area; gold and leaf are deliberate accents; all neutrals are warm-tinted. Never `#000`/`#fff`.

| Token | Value | Role |
|---|---|---|
| `--color-paper` | `oklch(97.5% 0.008 90)` | page background |
| `--color-surface` | `oklch(99% 0.005 90)` | cards |
| `--color-cloud` | `oklch(94.5% 0.014 180)` | tinted section bands |
| `--color-mist` | `oklch(88% 0.02 190)` | borders, dividers |
| `--color-ink` | `oklch(25% 0.035 210)` | body text; dark bands |
| `--color-ink-soft` | `oklch(38% 0.03 205)` | muted text |
| `--color-teal` | `oklch(42.5% 0.07 192)` | anchor; buttons, links, emphasis |
| `--color-teal-deep` | `oklch(35% 0.06 195)` | hovers, small teal text, drench bands |
| `--color-gold` | `oklch(80% 0.13 85)` | accents/fills; never text on light bg |
| `--color-gold-soft` | `oklch(93% 0.05 88)` | gold tint background |
| `--color-leaf` | `oklch(68% 0.12 135)` | decorative accent |
| `--color-leaf-deep` | `oklch(45% 0.08 140)` | leaf as text |
| `--color-on-dark-soft` | `oklch(80% 0.02 190)` | muted text on ink |

Contrast: WCAG 2.1 AAA. All body pairs >= 7:1, large text >= 4.5:1 (scripted OKLCH->WCAG audit 2026-07-04; teal tuned to L42.5 so 16px/600 button labels hit 7.4:1 on paper). Muted text on `.band--teal` uses `oklch(90% 0.015 190)` (8.2:1).

## Typography

- **Display: Bricolage Grotesque** (600/700/800) via `next/font/google`, CSS var `--font-display`. Headings, buttons, labels, big numbers.
- **Body: Hanken Grotesk** (400–700), var `--font-body`. 1.0625rem / 1.65.
- Scale: h1 `clamp(2.75rem, 6vw, 4.25rem)/1.05/-0.02em`, h2 `clamp(1.9rem, 3.6vw, 2.6rem)`, h3 `clamp(1.25rem, 2vw, 1.55rem)`.
- Sentence case everywhere. Uppercase only in `.kicker` (max ~1 per page). No em dashes in copy.

## Shape language (signature)

1. **Arch masks** (`.arch`, `.arch--low`): photos crop into round-top arches. Primary image treatment.
2. **Dot cluster** (`Dots` component, `.dots`): teal/gold/leaf trio; kicker prefix, footer mark, CTA decoration.
3. **Quarter-circle + dot shapes** (`.shape--quarter`, `.shape--dot`): flat-color geometric punctuation behind arch photos. Max 2–3 per page.
4. **Journey path** (`.journey`, `.journey-connector`, `.journey-num`): numbered steps along a dashed curved SVG line; vertical dashed rule on mobile.

## Iconography

Custom inline SVG set in `src/components/Icon.js` (~43 glyphs): 24px grid, stroke 1.75, `currentColor`, rounded caps, no fills. Includes one glyph per service id plus UI/social glyphs. **No emoji anywhere in UI.**

## Components (globals.css)

- Bands: `.band` (+ `--tight`, `--cloud`, `--ink`, `--teal`) set section rhythm.
- Buttons: `.btn` (teal pill), `.btn--gold`, `.btn--quiet` (outline), `.btn--ondark`, `.btn--sm`. Hover: color shift + 1px rise. No offset shadows anywhere.
- `.card`: surface, 1px mist border, r18, soft shadow on hover only.
- Layout: `.wrap` (1160px), `.split` (+`--hero`, `--uneven`), `.feature-row` (+`--flip`), `.mosaic` (varied-span tiles), `.triptych`, `.loc-grid`, `.svc-grid` + `.svc-spot` (inline expanding panel; modals are banned).
- Forms: `.input-label`, `.input-field`, `.form-heading`; teal focus ring; `accent-color` teal.
- `.tab-list`/`.tab-btn`: segmented control, ARIA tablist with arrow-key support (Tabs.js).
- Accordion: hairline list style, grid-rows expansion, `aria-expanded`.
- Toasts: ink pill with leaf/gold icon.
- Grid children get `min-width: 1px` (NOT `0`: the CSS minifier strips `min-width: 0` as an initial value, silently deleting the rule).

## Motion

- Hero entrance: `.hero-enter` + `.d1–.d4` (staggered 80ms rise, ease-out).
- Scroll reveals: `.rv`/`.rv-pop` via ScrollReveal (14px rise, once).
- Counter animates numbers; snaps to final value under reduced motion.
- Global `prefers-reduced-motion: reduce` kills all animation/transitions.

## Accessibility floor

WCAG 2.1 AAA contrast, `:focus-visible` 3px teal ring, keyboard-reachable dropdown (`:focus-within`), ARIA on tabs/accordion/spotlight, `aria-live` on calculator results, `scroll-margin-top: 90px` on all anchor targets, no color-only meaning, plain language.
