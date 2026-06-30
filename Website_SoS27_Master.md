# Website_SoS27 — Master Document

**Project:** oSUMMIT 2027 landing page
**Event:** oSUMMIT — the international, cross-industry summit on sustainability × software, hosted by osapiens
**When / where:** 24–25 July 2027 · Rosengarten Congress-Centrum, Mannheim, Germany
**Last updated:** 2026-06-30

---

## 1. Overview

A single-page (`index.html`) marketing site for oSUMMIT 2027. It is a static site —
plain HTML, CSS and vanilla JavaScript, no build step and no framework. All motion
respects `prefers-reduced-motion`.

| Concern        | File                |
|----------------|---------------------|
| Markup         | `index.html`        |
| Styles         | `css/styles.css`    |
| Interactions   | `js/main.js`        |
| Media (raster) | `img/`              |
| SVG / logos    | `assets/`           |

---

## 2. File & folder structure

```
Website_SoS27/
├─ index.html                 # the whole page
├─ css/
│  └─ styles.css              # all styling
├─ js/
│  └─ main.js                 # all interactions (IIFE, "use strict")
├─ img/                       # photographic / video assets
│  ├─ HERO_1600x900_LandingPad_II_desktop.mp4
│  ├─ hero_1600x900_desktop.jpg      (video poster)
│  ├─ HERO_desktop_05.jpg            ┐
│  ├─ HERO_desktop_10.jpg            │ motto-section stack
│  ├─ HERO_desktop_15.jpg            │ (each 2289 × 1321)
│  ├─ HERO_desktop_20.jpg            ┘
│  ├─ logo_osapiens_horizontal_halfwhite.svg   # brand logo (nav + footer)
│  └─ footer_1200x1600_desktop.jpg
├─ assets/                    # placeholder SVGs, partner marks (older logo-osapiens.svg now unused)
├─ CLAUDE.md
└─ Website_SoS27_Master.md    # this document
```

---

## 3. Page hierarchy (top → bottom)

The site is organized into numbered sections. Order on screen:

| # | Section id            | Name                         | Notes |
|---|-----------------------|------------------------------|-------|
| — | `#nav`                | SECTION 005 — Navigation     | Fixed header + slide-in drawer |
| 1 | `#motto`              | **SECTION 005 — Mottosection** | **First content section** — scroll-pinned image fade |
| 2 | `#hero`               | SECTION 010 — Hero           | Video background, countdown, parallax |
| 3 | `#overview`           | SECTION 020 — Overview       | Intro copy + stats |
| 4 | `#voices`             | SECTION 030 — Voices         | Scroll-stacked quote cards |
| 5 | `#agenda`             | SECTION 040 — Agenda trailer | Flip cards |
| 6 | `#details`            | SECTION 050 — Summit details | Bento grid |
| 7 | `#highlights`         | SECTION 060 — Highlights     | 2026 recap collage |
| 8 | `#partner`            | SECTION 070 — Partner        | Logo grid + marquee |
| 9 | `#register-trailer`   | SECTION 080 — Register        | Aero-glass CTA card |
| 10| `#map`                | SECTION 090 — Getting there  | Animated SVG travel arcs |
| 11| `#contact` (`footer`) | SECTION 100 — Contact & Impressum | Slide-reveal footer image |

---

## 4. SECTION 005 — Mottosection (detailed)

The motto section is the **first thing visitors see**. It is a full-viewport,
black (`#000`) stage that crossfades a stack of four images while the visitor scrolls.

### Layout
- Section spans the full viewport: `100vw` wide, `100vh` tall (visible stage).
- Background color: `#000000`.
- Four images, all centered horizontally and vertically, **identical position**,
  differing only in **z-index** and **opacity**.
- Each image is fitted with `object-fit: contain` — it scales to the maximum width
  **or** height that fits the viewport, never distorting its aspect ratio. The black
  background fills any letterbox/pillarbox margin.

### Image stack

| Image                 | z-index | Initial state            |
|-----------------------|:-------:|--------------------------|
| `HERO_desktop_05.jpg` | 1 (low) | Opaque — the visible base layer |
| `HERO_desktop_10.jpg` | 2       | Transparent (hidden)     |
| `HERO_desktop_15.jpg` | 3       | Transparent (hidden)     |
| `HERO_desktop_20.jpg` | 4 (high)| Transparent (hidden)     |

Higher layers each fade from transparent → opaque on scroll, so the images are
revealed **in sequence** (05 → 10 → 15 → 20) on top of one another.

### Scroll behavior

The section sits on a 400 px **pin track** (`height: calc(100vh + 400px)`), and the
inner stage is `position: sticky`. Image opacity is driven by JS in lockstep with
scroll position. Let `p` = pixels scrolled into the section.

| Scroll range (`p`) | Section            | Image action |
|--------------------|--------------------|--------------|
| `0 → 100 px`       | Pinned (does not move) | `HERO_desktop_10.jpg` fades from transparent to fully opaque |
| `100 → 400 px`     | Pinned (does not move) | `HERO_desktop_15.jpg` fades from transparent to fully opaque |
| `400 → 1000 px`    | Eases into scrolling away | `HERO_desktop_20.jpg` fades from transparent to fully opaque over 600 px (ease-in curve, `t³`) |

`HERO_desktop_05.jpg` remains the visible base throughout. The scroll-away in the
final phase is the native sticky release (smooth, not scroll-jacked); the ease-in is
applied to `HERO_desktop_20.jpg`'s fade.

### Reduced motion
Under `prefers-reduced-motion: reduce`, the pin track collapses to `100vh` and the
scroll-driven fade is disabled — only the base image (`05`) is shown.

### Where it lives in code
- **HTML:** `index.html` — `<section class="motto" id="motto">` (first child of `<main>`)
- **CSS:** `css/styles.css` — block headed `A2 · SECTION 005 — MOTTOSECTION`
- **JS:** `js/main.js` — block headed `B2 · Motto section: scroll-pinned image reveal`

---

## 4b. SECTION 005 — Navigation (detailed)

The fixed header (`#nav`) holds, left to right: a **burger menu icon**, a thin
**vertical divider line**, and the **osapiens logo**. The right side is intentionally
empty (no CTA button).

### Brand logo
- Both the nav and the footer use **`img/logo_osapiens_horizontal_halfwhite.svg`**
  (horizontal lockup: spiral icon + "osapiens" wordmark). This replaced the older
  `assets/logo-osapiens.svg`.
- Nav default height: **54 px** (the larger, "160%" default size).
- Footer height: **56 px** ("200%" size).

### Burger icon + divider
- The burger is **three lines only** — the previous rounded-square border/background was
  removed; just a transparent 46 px hit-area with a hover/active scale.
- A 1 px × 30 px **vertical divider** (`.nav__divider`, `rgba(255,255,255,0.35)`) sits
  between the burger and the logo. Its left/right **margins** (not a flex `gap`) set the
  two gaps independently so they can differ.

### Scroll animation (driven by `.nav.is-scrolled`)
All three animate together over **1.2 s, `cubic-bezier(0.22, 1, 0.36, 1)`** (ease-out):

| Element        | Default        | Scrolled (after animation) |
|----------------|----------------|----------------------------|
| Logo           | `54px` (scale 1) | `transform: scale(0.6)` — shrinks via `transform-origin: left center` (left edge pinned) |
| Burger ↔ line gap | `1.25rem`   | `0.6rem` (moderate)        |
| Line ↔ logo gap   | `1.25rem`   | `1.1rem` (wider)           |

Because the logo scales from its **left edge**, the divider-to-logo spacing stays
accurate during the scale.

### Where it lives in code
- **HTML:** `index.html` — `<header class="nav" id="nav">` (burger, `.nav__divider`, `.nav__logo`)
- **CSS:** `css/styles.css` — `.nav*` rules (`.nav__left`, `.nav__divider`, `.nav__toggle`, `.nav__logo`)
- **JS:** `js/main.js` — block headed `A · Nav: solid on scroll`

---

## 5. Other interactions (`js/main.js`)

All logic runs inside a single strict-mode IIFE and is gated by two feature checks:
`reduceMotion` (`prefers-reduced-motion`) and `isTouch` (coarse pointer / no hover).

- **Nav** — header turns solid after scrolling 24 px (`.nav.is-scrolled`, toggled at
  `scrollY > 24`). This same state also drives the scroll animation of the nav logo and
  divider (see §4b).
- **Hero parallax** — background image and text rows scroll at different rates; text
  fades as the hero leaves the viewport.
- **Slide-in drawer menu** — accessible dialog with focus trap, Escape to close,
  scrim click to dismiss, and drag-to-close on touch.
- **Hero sound cursor** — signature interaction to toggle the hero video's sound.
- **Countdown** — live days/hours/minutes/seconds to the event.
- **Voices** — scroll-stacked quote cards.
- **Flip cards** — agenda trailer.
- **Map arcs** — animated SVG travel arcs converging on Mannheim.
- **Footer reveal** — slide-in footer image.

---

## 6. Styling conventions (`css/styles.css`)

- BEM-style class names (`block__element--modifier`), e.g. `motto__sticky`,
  `hero__inner`, `voice-card__meta`.
- CSS custom properties for theme tokens (`--bg`, `--text`, `--muted`, `--accent`,
  `--ff-display`, `--section-pad`, …).
- Fluid sizing with `clamp()` throughout.
- Each section's rules are grouped under a banner comment matching its number/letter.
- Responsive + reduced-motion overrides live at the bottom of the file.

---

## 7. Conventions for future edits

- Keep the **section banner comments** (letter · `SECTION 0xx` · name) in sync across
  `index.html`, `css/styles.css`, and `js/main.js`.
- New raster/video assets go in `img/`; logos and placeholder SVGs go in `assets/`.
- Any new motion must have a `prefers-reduced-motion` fallback.
- No build step — edit the three source files directly and reload the page.
