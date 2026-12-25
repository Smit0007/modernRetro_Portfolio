# PRODUCT.md

## Overview
A single-page personal engineering portfolio built with an editorial, art-directed visual language inspired by warm parchment print, deep espresso surfaces, burnt terracotta accents, and muted olive-green panels.

## Audience & Purpose
- **Primary audience:** Engineering managers, technical founders, recruiters, and freelance/contract collaborators.
- **Core goal:** Communicate engineering craft, systems thinking, and featured work quickly while making it effortless to inspect live projects, source code, skills, experience, and contact channels.
- **Mode:** Experience / Persuade — the work and visual identity lead, with clean editorial hierarchy and zero SaaS template clutter.

## Information Architecture (Single Scrolling Page)
1. **Top Navigation** (`#home`): Sticky dark rounded bar with geometric emblem + brand name, anchor links (`Home`, `Projects`, `Skills`, `Experience`, `About`, `Contact`), and a terracotta `Let's Talk` CTA button. Collapses into a compact mobile drawer on small viewports.
2. **Hero / Landing**: Two-column editorial intro. Left: role pill, high-contrast dark/terracotta headline, concise intro, `View Projects` and `Contact Me` buttons. Right: layered CSS/SVG engineering composition (terracotta disc, olive block, wireframe grid, orbital ring, nodes, and personal initials badge).
3. **Featured Projects** (`#projects`): Alternating left/right showcase blocks inside browser frames. Each entry includes title, concise description, **exactly two** technical/feature highlights, `View Live Project` button, and `GitHub Source Code` button. All entries live in `src/data/portfolio.js` for effortless editing.
4. **Skills** (`#skills`): Placed immediately after Projects inside a contrasting deep espresso panel. Categorized into Programming Languages, Backend Development, Frontend Development, AI / Machine Learning, Databases and Infrastructure, and Development Tools using compact labels and clean visual indicators (no fabricated percentage bars).
5. **Experience** (`#experience`): Placed directly below Skills. Vertical editorial timeline clearly distinguishing employment, internships, and independent projects, with role, organization, duration, and concise responsibility summary.
6. **About Me** (`#about`): Muted olive-green rounded editorial panel with a four-to-five-line personal introduction, decorative technical SVG marks, and key location/availability metadata.
7. **Contact** (`#contact`): Prominent burnt terracotta CTA panel with collaboration invitation, Email (`mailto:`), WhatsApp (`wa.me`), GitHub, Facebook, LinkedIn, and a `Start a Conversation` button.
8. **Footer**: Matching dark rounded footer with brand emblem, anchor navigation, copyright, and decorative wireframe globe.

## Content Integrity & Placeholders
No personal bio, real project URLs, screenshots, or employer history were provided in the initial brief. All editable profile fields, project entries, skills, and experience entries are isolated inside `src/data/portfolio.js` with clear placeholder markers so real information and screenshots can be swapped in without touching component code.
