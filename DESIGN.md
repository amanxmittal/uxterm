---
name: UX Terms Poster Gallery (uxterm)
description: Bold chromatic UX discipline poster gallery paired with warm paper reading surfaces and front-end engineering depth.
colors:
  paper-canvas: "#FCFBF9"
  stone-subtle: "#F3F1EC"
  elevated-surface: "#FFFFFF"
  teal-ink: "#0C3636"
  teal-slate: "#3F4D4E"
  teal-muted: "#5C6A6B"
  accent-fill: "#F16B0C"
  accent-text: "#C85100"
  dark-canvas: "#0B1113"
  dark-subtle: "#121C20"
  dark-elevated: "#162227"
  dark-ink: "#ECF2F3"
  dark-accent: "#FF8234"
typography:
  display: "'MarkPro', sans-serif"
  body: "'IBMPlexSans', sans-serif"
  mono: "'IBMPlexMono', monospace"
---

# Design System: UX Terms Poster Gallery (`uxterm`)

## Creative North Star
**"Poster Gallery, Designer at Heart, Engineer in Mind."**
- Gallery cards use **7 chromatic UX discipline poster fields** (`src/data/disciplines.js`) paired with bespoke SVG compositions (`src/components/PosterArtwork/`)—never repeated generic fallback icons.
- Concept specimen pages place **interactive labs and real CSS/WCAG/engineering specs** above long prose, dropping heavy wiki sidebars and TOC clutter.
- Semantic CSS variables (`--surface-canvas`, `--surface-subtle`, `--surface-elevated`, `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--border-hairline`, `--border-strong`, `--accent-fill`, `--accent-text`) live in `src/styles/tokens.scss` and stay synchronized across light and `html[data-theme='dark']` modes.

## Craft Floor Rules
- Reserve `IBMPlexMono` (`--font-mono`) strictly for code, `<kbd>`, plate numbers, counts, formulas, and `tabular-nums` metrics.
- Declare elevation once (`1px` border or subtle lift, never stacked wide shadows + borders).
- Avoid eyebrow kickers above headings, one-sided colored stripes on rounded boxes, and repetitive boilerplate footers on gallery cards.

## Flagship Term Pages
- Each flagship term gets its own visual world drawn from a real-life scene that explains the idea. Hick's Law is a Delhi canteen (`src/components/HicksCanteen/`): pink and maroon, Rozha One for display, Mukta for text, dishes drawn from simple shapes.
- A world sets its own colour variables on its root class (`.canteen`) with a matching `html[data-theme='dark']` block. Shared chrome (header, footer, pager) keeps the semantic tokens above.
- One main activity per page. Everything else must make sense without being played.
- Fonts are self-hosted through `@fontsource` packages, Latin subset only.
