---
description: Design system, visual consistency, and Impeccable skill workflow rules for UX Bazaar.
---

# UX Bazaar (`uxterm`) Workspace Rules

## Visual & Design System Consistency
1. **Follow `DESIGN.md` and `PRODUCT.md` as the source of truth** before editing any Astro, SCSS, or JSX surface.
2. **Use semantic CSS custom properties only** (`--surface-canvas`, `--surface-subtle`, `--surface-elevated`, `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--border-hairline`, `--border-strong`, `--accent-fill`, `--accent-text`). Never hardcode light-only hex values for canvas surfaces or UI text.
3. **Preserve dark-mode parity**: Every new component, poster card, button, input, and interactive lab must work under both light mode and `html[data-theme='dark']`.
4. **Follow Impeccable Craft Floor rules** (`.agents/skills/impeccable/reference/craft-floor.md`):
   - Do not add eyebrow/kicker labels above headings.
   - Do not use monospace (`IBMPlexMono`) for non-data UI headings or prose labels; reserve it for code, `<kbd>`, plate numbers, counts, and `tabular-nums` measurements.
   - Declare elevation once (`1px` border OR shadow, never both stacked).
   - Avoid one-sided colored accent bars on rounded boxes/paragraphs and repeated generic fallback icons across cards.
   - Theme browser surfaces (`::selection`, `caret-color`, `:focus-visible`) and respect `prefers-reduced-motion`.
5. **Verification**: After UI or content changes, run `npm run clear && npm run build` and verify static routes, redirects, JSON-LD, and rendered light/dark views across `/`, term specimen pages, `/tags`, and `/practice`.
