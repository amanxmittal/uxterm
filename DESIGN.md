---
name: UX Terms
description: A bazaar of UX terms. Each major term is a place you visit; every other term is a hand-painted shop sign.
typography:
  site: "'Anek Latin' (variable width and weight, self-hosted subset)"
  code: "'IBMPlexMono'"
---

# Design System: UX Terms

## The Idea
A bazaar. Flagship terms are places (Hick's Law is a canteen), the homepage is the street, and the header, footer and search take the colours of wherever you are. The roadmap is in `REVAMP-PLAN.md`.

## Typeface
- Anek Latin for everything on the shared site, through `--font-site`. `--font-display` and `--font-sans` point to it.
- The subset in `public/fonts` covers English plus a few symbols. If new content needs other characters, rebuild it.
- `--font-mono` is for code only.

## Standard Term Page
- `src/pages/[slug].astro`. Order: sign, one-line answer, demo if there is one, example, meaning, pitfall, interview answer, developer notes (closed), related terms, sources.
- **The sign** (`src/components/Signboard.astro`): the name is fitted to its board at build time by `src/lib/signboard.js`. One letter height, each line stretched or squeezed to fill the width. Letter widths are in `src/lib/anekWidths.json`.
- **Topic paints** (`src/styles/topics.scss`): two colours per topic, a bright paint and a deep ink. Everything else on the page, light and dark, is mixed from those two. Add `data-paint="<topic-slug>"` to give a single element its topic's paints.

## Share Pictures
- `src/lib/shareImage.js` draws a 1200 × 630 sign for every page at build time, with the site's own fonts and daytime paints. Paint values are repeated there, so change both places.
- A new flagship page needs its world in `src/data/flagshipWorlds.js`, its paints in `PAINTS` and its lettering in `SIGN_FONTS`.

## Craft Rules
- Semantic tokens from `src/styles/tokens.scss` for all shared parts, in light and dark.
- Elevation once: a border or a colour change, not stacked shadows.
- No small labels above headings and no one-sided coloured stripes.
- Interactive targets are at least 44px. Text contrast is at least 4.5:1.
- Movement that starts by itself stops within 5 seconds.
- Every page's `<main>` has `id="main"` and `tabindex="-1"`, for the skip link.
- When a press replaces the button that was pressed, move the focus (`useFocusOnChange`).

## Flagship Term Pages
- Each flagship term gets its own visual world drawn from a real-life scene that explains the idea. Hick's Law is a Delhi canteen (`src/components/HicksCanteen/`): pink and maroon, Rozha One for display, Mukta for text, dishes drawn from simple shapes. Fitts's Law is a ring toss stall (`src/components/FittsFair/`): sky blue by day and indigo by night, Shrikhand for display, Anek Latin for text. Anchoring is a street market (`src/components/AnchorMarket/`): tangerine by day and plum by night, Rakkas for display. Card Sorting is a corner grocery (`src/components/SortingShop/`): leaf green by day and bottle green by night, Modak for display. Design Systems is a block-printing workshop (`src/components/PrintWorkshop/`): lilac by day and violet by night, Gajraj One for display. Recognition over Recall is a kitchen spice tin (`src/components/SpiceKitchen/`): turquoise by day and cocoa by night, Yatra One for display. Progressive Disclosure is a stacked lunchbox (`src/components/TiffinLunch/`): railway blue by day and train-yard black by night, Ranga for display.

The homepage is the street itself (`src/components/Street/`): yellow by day, deep teal by night, with the shops always lit. Each shop borrows the paints, sign lettering and goods of its own page. It follows our own advice on choices and cognitive load: a wide screen shows four shops and a "Show all" button, and on a phone the street stays in view and slides sideways as you scroll down, with a link to skip it. People who turn off motion, and very short screens, swipe instead. The walk's length in `street.scss` is set for eight shops. It holds eight at most, with the Practice parrot last. Once it is full, a new page replaces a shop. Pages without a shop are still marked as playable in their topic's lane and in the homepage A to Z. Everything in a shop is sized from `--col`, its column's width. To open a new shop, add it to `SHOPS` in `Street.astro`, draw its roof in `Roof.jsx`, add its paints in `street.scss`, and make a small sign font in `public/fonts/signs/` holding only the letters on the sign.

Search accepts a problem as well as a name. Each term lists everyday `situations` in its frontmatter, in the words a visitor would use. Ranking lives in `src/lib/searchTerms.js`.

Topics is a signpost on the same street: seven arrow boards, each asking the question its lane answers. A lane page uses its topic's paints, names three terms to start with, then lists the rest. Edit the questions and starting terms in `src/data/disciplines.js`.

Practice is a parrot that picks cards (`src/components/ParrotCards/`): vermilion by day, wine by night. Cards live in `src/data/practiceCards.js`. Each gives an everyday situation, the right term, two wrong ones and a one-line reason. A wrong answer must be clearly wrong to someone who knows the terms, and every topic needs at least eight cards.
- New worlds start from `src/styles/place.scss` (`.place`, loaded with `@use` from the world's own file), which holds the shared structure: buttons, two-column sections, the optional test, the reading section and the pager. Set `--display` and the colours in the world's own file. The canteen predates it and keeps its own copy.
- Use a different action and opening layout for each world: choose (canteen), aim (fair), slide (market), carry (grocery), change (workshop), remember (spice tin), open and pack (lunchbox).
- Never invent visitor data. Compare people with themselves, with a published study or with named example characters.
- A world sets its own colour variables on its root class (`.canteen`) with a matching `html[data-theme='dark']` block. Shared chrome (header, footer, pager) keeps the semantic tokens above.
- One main activity per page. Everything else must make sense without being played.
- Fonts are self-hosted through `@fontsource` packages, Latin subset only.

## Shared Header, Footer and Search
- `--font-site` (Anek Latin, self-hosted variable subset) is the shared voice. Its width axis is the signature movement: the wordmark and the footer's open letter stretch, everything else stays still.
- The header has four things only: wordmark, Topics, Practice, Search. The colour setting (Auto, Light, Dark) lives in the footer.
- The footer opens the A to Z at the letter of the current term and shows one letter at a time.
- A page recolours all of it with `<BaseLayout world="name">` plus an `html[data-world='name']` block that remaps the semantic tokens and `--foot-*`. Supply a dark block too.
