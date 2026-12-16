---
name: UX Terms
description: A bazaar of UX terms. Each major term is a place you visit; every other term is a hand-painted shop sign.
typography:
  site: "'Anek Latin' (variable width and weight, self-hosted subset)"
  code: "'IBMPlexMono'"
---

# Design System: UX Terms

## The Idea
A bazaar. Flagship terms are places (Hick's Law is a canteen), the homepage will be the street, and the header, footer and search take the colours of wherever you are. The roadmap is in `REVAMP-PLAN.md`.

## Typeface
- Anek Latin for everything on the shared site, through `--font-site`. `--font-display` and `--font-sans` point to it.
- The subset in `public/fonts` covers English plus a few symbols. If new content needs other characters, rebuild it.
- `--font-mono` is for code only.

## Standard Term Page
- `src/pages/[slug].astro`. Order: sign, one-line answer, demo if there is one, example, meaning, pitfall, interview answer, developer notes (closed), related terms, sources.
- **The sign** (`src/components/Signboard.astro`): the name is fitted to its board at build time by `src/lib/signboard.js`. One letter height, each line stretched or squeezed to fill the width. Letter widths are in `src/lib/anekWidths.json`.
- **Topic paints** (`src/styles/topics.scss`): two colours per topic, a bright paint and a deep ink. Everything else on the page, light and dark, is mixed from those two. Add `data-paint="<topic-slug>"` to give a single element its topic's paints.

## Craft Rules
- Semantic tokens from `src/styles/tokens.scss` for all shared parts, in light and dark.
- Elevation once: a border or a colour change, not stacked shadows.
- No small labels above headings and no one-sided coloured stripes.
- Interactive targets are at least 44px. Text contrast is at least 4.5:1.

## Flagship Term Pages
- Each flagship term gets its own visual world drawn from a real-life scene that explains the idea. Hick's Law is a Delhi canteen (`src/components/HicksCanteen/`): pink and maroon, Rozha One for display, Mukta for text, dishes drawn from simple shapes.
- A world sets its own colour variables on its root class (`.canteen`) with a matching `html[data-theme='dark']` block. Shared chrome (header, footer, pager) keeps the semantic tokens above.
- One main activity per page. Everything else must make sense without being played.
- Fonts are self-hosted through `@fontsource` packages, Latin subset only.

## Shared Header, Footer and Search
- `--font-site` (Anek Latin, self-hosted variable subset) is the shared voice. Its width axis is the signature movement: the wordmark and the footer's open letter stretch, everything else stays still.
- The header has four things only: wordmark, Topics, Practice, Search. The colour setting (Auto, Light, Dark) lives in the footer.
- The footer opens the A to Z at the letter of the current term and shows one letter at a time.
- A page recolours all of it with `<BaseLayout world="name">` plus an `html[data-world='name']` block that remaps the semantic tokens and `--foot-*`. Supply a dark block too.
