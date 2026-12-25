# DESIGN.md

## Visual Direction
Editorial print meets precision engineering. Warm parchment ivory grounds the page, anchored by large rounded containers in deep espresso, burnt terracotta, and muted olive-green. Thin hairlines, orbital SVG geometry, and high-contrast display typography create an individually art-directed portfolio rather than a generic developer template.

## Color Tokens
| Token | Hex | Role |
|---|---|---|
| `--bg-parchment` | `#f5eddc` | Primary page canvas with ultra-subtle radial terracotta/olive ambient tints |
| `--bg-cream` | `#faf5ea` | Subtle elevated cards & browser frames |
| `--ink-espresso` | `#18140f` | Primary dark panels, nav, headings |
| `--ink-body` | `#393129` | Body copy on parchment |
| `--ink-muted` | `#685e52` | Secondary labels on parchment |
| `--accent-terracotta` | `#a95032` | Primary CTA, hero accent words, contact panel |
| `--accent-terracotta-dark` | `#8c4128` | Hover state for terracotta actions |
| `--surface-olive` | `#625e42` | About panel & geometric accents |
| `--border-hairline` | `rgba(24, 20, 15, 0.14)` | Card frames, rules, dividers |
| `--border-light` | `rgba(245, 237, 220, 0.18)` | Dividers on dark/olive/terracotta panels |

### Ambient Background Gradients
- Faint terracotta radial gradient (`#A95032` at ~5.5% opacity) near upper-right and lower-right edges.
- Very light muted olive radial gradient (`#625E42` at ~3.8% opacity) softly blended into the parchment base (`#F5EDDC`).

## Typography
- **Primary Display Headings:** `Manrope`, weight `600` — refined, modern editorial hierarchy.
- **Secondary Headings:** `DM Sans`, weight `500–600`.
- **Body Text:** `DM Sans`, weight `400`.
- **Small Labels:** `DM Sans`, weight `500`.
- **Selective Cursive Accent:** `Caveat`, weight `500–600` — used sparingly for decorative notes and emphasized accent words.
- Loaded via Google Fonts in `index.html`.
- Scale: Hero `clamp(2.65rem, 5.6vw, 4.75rem)`, Section titles `clamp(1.85rem, 3.4vw, 2.75rem)`, Body `1rem` with `1.62` line-height.

## Page Ending
- No footer section is used. The burnt terracotta **Contact** panel serves as the deliberate final visual anchor of the single-page portfolio with generous bottom breathing room.

## Shape & Surface System
- **Outer Container:** `max-width: 1180px`, centered with responsive horizontal padding.
- **Large Panels (Nav, Hero visual blocks, Skills, About, Contact, Footer):** `border-radius: 28px` (desktop), `20px` (mobile).
- **Buttons & Role Pills:** `border-radius: 999px` (pill shape), often paired with a small circular arrow badge.
- **Project Browser Frames:** `border-radius: 20px` with hairline border and minimal chrome bar.
- **Motion:** Pure CSS transforms and opacity with `cubic-bezier(0.16, 1, 0.3, 1)`. Subtle slow orbital rotation in the hero SVG composition and crisp hover lifts on interactive controls. Respects `prefers-reduced-motion`.

## Accessibility & Performance
- High contrast (≥4.5:1) verified across parchment, espresso, olive, and terracotta surfaces.
- Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- Keyboard focus rings styled in terracotta/cream.
- Lazy-loaded images below the fold; SVG illustrations kept lightweight and inline.
- Zero heavyweight animation or UI icon dependencies.

## Motion & Custom Cursor Guidelines
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` for smooth, deliberate editorial motion.
- **Timings:** Hero entrances `620–820ms` staggered, section reveals `720ms`, project image `clip-path` reveals `780ms`, section rule draw `820ms`. Interactive element hovers use `300–400ms` (`550ms` for project image zoom).
- **Custom Cursor (`CustomCursor.jsx`):** Active only on `@media (pointer: fine)` devices. Terracotta inner dot + interpolated dark espresso outer ring (`220ms` hover-state transitions) with contextual states (`button`, `project` showing `VIEW`, `nav`, `link`, and `is-pressed` feedback). Uses `pointer-events: none` and `requestAnimationFrame` with zero React re-renders.
- **Resume CTA:** Centralized `PROFILE.resumeUrl = '/resume.pdf'` in `src/data/portfolio.js`, surfaced as compact CTA buttons beside **Let's Talk** (header) and **Start a Conversation** (Contact section), opening in a new tab.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables the custom cursor, continuous orbital motion, and scroll transitions so content is immediately accessible.
