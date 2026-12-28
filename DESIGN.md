# Design

## Register

brand

## Identity: "Warm Geometry, played loud"

Logo-led design system. The Modus Care logo (teal hands forming a heart around a leaf, with a dot cluster) supplies the anchor palette and the arch shape. On top of that sits a playful layer: bright colour blocks, hand-drawn doodles, cut-out people popping out of comic panels and portholes, a rounded hand-drawn heading face, and small constant motion. Voice: warm, friendly, confident. Never clinical-white, government-grey, or SaaS-gradient (see PRODUCT.md anti-references).

## Color

Strategy: **Teal anchor, colour on the page.** Teal carries buttons, dark bands and links. Bright sun, lime, coral and sky blocks give sections their own colour; their pale tints colour heroes and cards. Neutrals stay warm-tinted. Never `#000`/`#fff`.

| Token | Value | Role |
|---|---|---|
| `--color-paper` | `oklch(97.5% 0.008 90)` | page background |
| `--color-surface` | `oklch(99% 0.005 90)` | cards |
| `--color-cloud` | `oklch(94.5% 0.014 180)` | teal tint |
| `--color-mist` | `oklch(88% 0.02 190)` | borders, dividers |
| `--color-ink` | `oklch(25% 0.035 210)` | body text; the only text colour on bright blocks |
| `--color-ink-soft` | `oklch(33% 0.03 205)` | secondary text |
| `--color-teal` | `oklch(42.5% 0.07 192)` | anchor; links, emphasis |
| `--color-teal-deep` | `oklch(35% 0.06 195)` | primary buttons, dark bands |
| `--color-gold` / `-soft` | `oklch(80% 0.13 85)` / `oklch(93% 0.05 88)` | accents; never text on light bg |
| `--color-leaf` / `-deep` | `oklch(68% 0.12 135)` / `oklch(44% 0.15 145)` | accent / leaf as text |
| `--color-sun` / `-soft` | `oklch(86% 0.16 90)` / `oklch(96% 0.045 92)` | planner total, reached journey steps, quiet-button hover / hero + card hover tint |
| `--color-lime` / `-deep` / `-soft` | `oklch(88% 0.19 128)` / `oklch(80% 0.2 133)` / `oklch(96% 0.05 125)` | reviews band, **every button's hover state** / accents / tint |
| `--color-coral` / `-soft` | `oklch(76% 0.14 38)` / `oklch(95.5% 0.03 40)` | blobs, accents / tint |
| `--color-sky` / `-soft` | `oklch(80% 0.1 225)` / `oklch(96% 0.025 225)` | blobs, accents / tint |
| `--color-alert` | `oklch(48% 0.16 32)` | invalid-field border, required asterisk, form error |
| `--color-on-dark-soft` | `oklch(80% 0.02 190)` | muted text on ink |

Contrast: WCAG 2.1 AAA. Body pairs >= 7:1, large text >= 4.5:1. Text on sun, lime, coral and sky is always ink, never white. Body text in the teal CTA panel is full paper (the panel's lighter end is teal L42.5). Muted text on `.band--teal` uses `oklch(90% 0.015 190)`.

Service-area colours are fixed everywhere: daily living = sun, community = lime, therapeutic = sky, coordination = teal.

## Typography

- **Display: Balsamiq Sans** (400/700), var `--font-display`. Headings, big numbers, review quotes. Rounded and hand-drawn; never letter-spaced tight.
- **UI: Baloo 2** (500–700), var `--font-ui`. Buttons, nav, pills, breadcrumbs, labels.
- **Body: Hanken Grotesk** (400–700), var `--font-body`. 1.1875rem (19px) / 1.65.
- Scale: h1 `clamp(2.6rem, 5.6vw, 4.1rem)/1.06`, h2 `clamp(2rem, 3.9vw, 2.9rem)`, h3 `clamp(1.3rem, 2vw, 1.6rem)`.
- `.hero-mark`: a hand-drawn gold underline under a key phrase in a heading (one per heading at most).
- Sentence case everywhere, including buttons. No eyebrow/kicker labels above headings. No em dashes in copy.

## Shape language (signature)

1. **Free-standing cut-outs** (`CutOut`, `.cutout`): people stand in front of a soft paint blob (`blob` a, b or c; coloured by `tone`) with white squiggles, no frame or outline. In heroes the next curve hides their lower edge. Use `crop` when the arms run off the sides of the photo: the lower half is trimmed to the blob.
2. **Home hero group** (`.hero-people`): three cut-outs side by side, overlapping like a group photo, under centred words.
3. **Cut-out in a section** (`.cutout--section`): the same person-on-blob style beside text (About story, NDIS audiences, Careers culture).
4. **Doodles** (`Doodle` component): squiggle, loop, zigzag, star, sparkle, heart, dots. Hand-drawn, in brand colours, around photos and headings. Props: `depth` (pointer drift in px), `spin`, `twinkle`, `float`. Background doodles sit behind content and are hidden on phones (<=640px).
5. **Wave dividers** (`.wave-top`, `.wave-top--flip`): the lower section's own top edge is masked into a curve and pulled up by `--wave-h`, so whatever section sits above shows through the curve. The colours always match, with no extra element to keep in sync. `main > :last-child` gets a transparent `--wave-h` bottom border so content clears the footer wave.
6. **Comic-panel cards** (`.why-card`, `.loc-panel`, `.planner-board`): 2.5px ink outline, uneven corner radii and a solid offset shadow. For cards and tools only, **never around people** (owner, 28 December 2026: no panels or circles around people).
7. **Journey path** (`.journey`, `JourneyProgress`): numbered steps along a curved line that fills with teal as you scroll; each step turns sun-yellow and tilts when reached. Vertical filling rule on mobile.
8. Scene photos are plain rounded rectangles (`.photo-round`, `.photo-panel`), with no outline, tilt or arch.

## Iconography

Custom inline SVG set in `src/components/Icon.js` (~43 glyphs): 24px grid, stroke 1.75, `currentColor`, rounded caps, no fills. One glyph per service id plus UI/social glyphs. **No emoji anywhere in UI.**

## Components (globals.css)

- Bands: `.band` (+ `--tight`, `--cloud`, `--ink`, `--teal` gradient, `--lime`, `--sun`, `--soft-sun`, `--soft-coral`).
- Buttons: `.btn` (teal-deep pill), `.btn--gold` (sun), `.btn--quiet` (2px ink outline), `.btn--ondark`, `.btn--sm`. **Hover: every button flips to lime with ink text and hops up 3px with a soft shadow**; arrow icons nudge right. Quiet buttons fill with sun.
- Cards: `.card` (surface, mist border, r18). Add `.card--lift` when the card holds an action: it lifts 6px and warms to sun-soft with a gold border.
- `.area-index` / `.area-row` (home): numbered, ruled list of the service areas from `SERVICE_AREAS`: number, colour chip, name, blurb, count, arrow. A stack of three rounded `.photo-panel`s sits beside it.
- `.why-card`: stat or value card. On the home page four of them form the 2x2 `.stat-grid`.
- `.mosaic` tiles cycle sun / lime / coral / sky tints and lift on hover.
- `ReviewCarousel`: one review at a time on the lime band, gliding sideways every 7s. WAI-ARIA carousel: visible pause button, stops on hover or focus, inactive slides are `inert`, live region only when not rotating. The cards sit in a scroll-snap scroller, so touch swipes and trackpads move them too.
- `.loc-panel` (home): one wide panel, photo on one side, a dashed-rule list of states on the other.
- `BudgetCalculator` (`.planner`, /ndis#calculator): a "plan your week" board. Support chips (radio group), a Mon-Sun strip with a bar and stepper per day (typed quarter hours allowed), night toggles for sleepovers, public holiday hours per year, and a `.receipt` with line items and weekly, monthly and yearly totals. Bar colours: weekday sky, Saturday sun, Sunday coral, public holiday lime. Below 760px each day becomes a row. Totals are announced through one `role="status"` line.
- `.cta-panel`: rounded teal gradient panel with a cut-out person breaking out of the top.
- Page hero: `PageHero` (`tone`: sun, lime, coral, sky, teal). A full-width wash of the tone with a curved foot; breadcrumb (`.crumbs`) above the h1; optional `image` takes `CutOut` props. `flip` puts the person on the left.
- Lists of ticks: `CheckList` (real `<ul>`).
- Layout: `.wrap` (1160px), `.split` (+`--care`, `--reviews`), `.area-layout`, `.stat-grid`, `.intro-center`, `.svc-grid` + `.svc-spot` (inline expanding panel; modals are banned).
- Forms: `FormKit` (`Field`, `CheckGroup`, `FormShell`). 16px inputs, hints via `aria-describedby`, `:user-invalid` alert border, autocomplete. In-place `.form-done` confirmation; `.form-error` shows the phone number. Submissions go through `src/lib/submitForm.js` to the `/api/forms/[form]` route, which emails the team.
- `ReferralForm` (`.ref-board`, /referral): one form in four steps (who, about, supports, contact) with numbered dots, pill choices and a "what happens next" column. Wording and required fields change when people refer themselves. Later steps are disabled until reached, so the browser validates one step at a time.
- Tabs (`.tab-list`/`.tab-btn`, Tabs.js) and Accordion as before. `<Tabs swipe>` lets a sideways swipe change tab; keep it off for tabs that hold forms.
- No toasts: nothing auto-dismisses or times out. The only self-moving content (reviews) has a pause button.
- Nav: a floating comic-panel bar inset from the edges (sun offset shadow). The current page gets a hand-drawn yellow scribble. Round lime call button beside "Get started". Services opens a full-width panel of area tiles. At <=1080px a "Menu" pill opens a full sheet, rendered outside `<header>`.
- Home order: poster hero, service index, journey, reviews, why us (text + stats), NDIS band, locations, CTA. This structure is deliberate; don't move reviews back under the hero, and keep the home hero centred.
- Touch targets: 44px minimum on every control (WCAG 2.5.5 AAA).
- Grid children get `min-width: 1px` (NOT `0`: the minifier strips it).

## Motion

- Hero entrance: `.hero-enter` + `.d1–.d4` (staggered rise).
- Scroll reveals: `.rv` (rise) and `.rv-pop` (scale-in) via ScrollReveal, once.
- Doodles: sparkles and stars twinkle (2.4s), hearts float (5.5s), and doodles drift a few px with the mouse (`PointerTilt` sets `--mx`/`--my`; fine pointers only).
- Springy hovers: `cubic-bezier(.34,1.56,.64,1)` on lifts and hops.
- Journey line fills with scroll; counters count up.
- `prefers-reduced-motion: reduce` kills every animation and transition; carousels stop rotating; the journey shows fully filled; pointer drift is off.

## Accessibility floor

WCAG 2.1 AAA contrast, `:focus-visible` 3px teal ring, keyboard-reachable dropdown, ARIA on tabs/accordion/spotlight/carousel, pause controls on all auto-moving content (2.2.2), `aria-live` on calculator results, `scroll-margin-top: 90px` on anchor targets, no colour-only meaning, plain language.

## Photography (`public/photos/`)

Every photo is vetted against the content rules:
- People: men only, fully clothed (no shorts).
- No dancing, instruments, or chess.
- Nothing in the background: no posters, screens, figures, religious symbols.
- If a photo is in doubt, leave it out.

The brand portraits "yellow background" and "pink background" are retired (poses read as dancing). The cut-outs in `public/photos/cutouts/man-*.webp` were made from the originals on 28 December 2026 with rembg (birefnet-general-lite), and replace the older PNGs there.

**Cut-outs** (`public/photos/cutouts/*.png`) are made from the brand portraits with rembg (`isnet-general-use`), then edge-eroded 1px: `cream`, `grey`, `red`, `white`.

**Stock** comes from Unsplash (free licence). Crop with the imgix `rect=` parameter. Rename a file when you replace it, because the Next image cache keys on the path.

| File | Unsplash photo | Used on |
|---|---|---|
| participant-laughing-hd.jpg | 1709880631993-0ec9e9093fa7 (cropped to exclude a wall mural) | /services hero |
| support-chat-hd.jpg | 1683272468278-3ba6633c15a4 | /careers hero |
| together-outdoors-hd.jpg | 1505876104692-2f34b9d54303 | Home: service index |
| cooking-at-home-hd.jpg | 1556911220-dabc1f02913a | Home: service index |
| laughing-outside-hd.jpg | 1572567981652-499b7f8ef218 | Home: service index |
| daily-living-hd.jpg | 1620253610989-3ab05e06030c | Services detail: Daily Living Skills |
| accommodation-home-hd.jpg | 1770808250138-2ce5da80b312 | Not used now (was Supported Independent Living) |
| community-fishing-hd.jpg | 1621499901121-144834489ba5 | Services detail: Community Participation |
| therapeutic-brace-hd.jpg | 1706777163227-0f0eade9e932 | Services detail: Allied Health Supports |
| coordination-planner-hd.jpg | 1632772998001-cc9bf6f7c852 | Services detail: Support Coordination |
| suburb-hillside-hd.jpg | 1709165575855-64dac6707406 | Home: locations panel |
| suburb-aerial-hd.jpg | 1670154843956-c583b8bb984b | /contact, visit card |

The services detail panels use one photo per service (`SERVICE_PHOTOS` in `ServicesClient.js`). A new service needs its own photo there. The 13 below come from Pexels (free licence, no credit needed); the page is `pexels.com/photo/<id>/`.

| File | Pexels photo |
|---|---|
| service-sda.jpg (not used now) | 6592721 |
| service-behaviour.jpg (referral page hero) | 4100661 |
| service-employment.jpg | 6248964 |
| service-transport.jpg | 35831390 (cropped to exclude flags, signs and a company plate) |
| service-personal-care.jpg | 3609986 |
| service-family-training.jpg | 35745561 |
| service-plan-mgmt.jpg (not used now) | 7680681 (cropped to exclude a brand name) |
| service-group.jpg | 30552130 |
| service-life-transitions.jpg | 7203789 |
| service-medication.jpg | 8376161 |
| service-meal-prep.jpg | 3872434 |
| service-early-childhood.jpg | 6693303 |
| service-household.jpg | 33237847 |
