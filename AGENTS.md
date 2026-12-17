---
description: Design system, visual consistency, and Impeccable skill workflow rules for UX Bazaar.
---

# UX Bazaar (`uxterm`) Workspace Rules

## Start here
UX Bazaar (https://uxbazaar.com) is a UX glossary you can play with: 100 terms, seven of them built as places you visit. It was called UX Terms until 17 December 2026. The repository is still `uxterm`.

| File | What it holds |
|---|---|
| `REVAMP-PLAN.md` | Everything still to do, what was decided, and mistakes already corrected. Read it before suggesting work |
| `DESIGN.md` | How the site looks and why, and how to build a new place or shop |
| `PRODUCT.md` | What each page is for and which files make it |
| `docs/<letter>/<term>.md` | The only source for term text |
| `src/data/site.mjs` | Site name, address and support link |

Building stopped on purpose on 17 December 2026 so the site could be tried on real phones and submitted to award sites.

## Working with Aman
- Aman makes every commit, merge and push. Don't do it, and don't offer to. Leave changes in the working tree and say which files changed.
- Work happens on `new-revamp`. Pushing to `main` publishes the site.
- Reply in short, plain words, and say honestly what was not tested.

## Hosting
- Netlify builds `main` with `npm run build` and serves `dist`. The primary domain is `uxbazaar.com`. `uxterm.amanmittal.me` must stay connected to the same Netlify site, because old links redirect through it.
- DNS is at Cloudflare, set to "DNS only". Turning the orange cloud on once made the site take 20 seconds to open.
- Redirects are written to `dist/_redirects` by `astro.config.mjs`. Cache and security headers are in `public/_headers`. A new outside script, font or image host must be added to the content rules there, or browsers block it.
- Visits are counted by Cloudflare Web Analytics, with no cookies. The token in `src/layouts/BaseLayout.astro` is public and works only for `uxbazaar.com`.
- `public/googlef51c2c393ca862af.html` proves ownership to Google. Never delete it.

## Code to know about
- Astro static pages with Preact islands, imported from `preact/compat`. React was removed to keep pages light: don't add it, or an icon library, back.
- A build makes 111 pages. All 100 term addresses must keep working. If one changes, add a redirect.
- Check for `npm run dev` before running `npm run clear` or a build in this folder: both can break a running preview. Restart the preview after adding files to `public/` or changing packages.
- Don't run `npm audit fix --force`. It installs an older Astro.

## Content rules
- Plain words, short sentences, one-line answer first. Explain Indian words for readers elsewhere.
- Check every claim against its source and link it. Never copy text, and never invent statistics, quotes or visitor data.

## Visual & Design System Consistency
1. **Follow `DESIGN.md` and `PRODUCT.md` as the source of truth** before editing any Astro, SCSS, or JSX surface.
2. **Use semantic CSS custom properties only** (`--surface-canvas`, `--surface-subtle`, `--surface-elevated`, `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--border-hairline`, `--border-strong`, `--accent-fill`, `--accent-text`). Never hardcode light-only hex values for canvas surfaces or UI text.
3. **Preserve dark-mode parity**: Every new component, poster card, button, input, and interactive lab must work under both light mode and `html[data-theme='dark']`.
4. **Follow Impeccable Craft Floor rules** (`.agents/skills/impeccable/reference/craft-floor.md`):
   - Do not add eyebrow/kicker labels above headings.
   - Use monospace (`IBMPlexMono`) for code only.
   - Declare elevation once (`1px` border OR shadow, never both stacked).
   - Avoid one-sided colored accent bars on rounded boxes/paragraphs and repeated generic fallback icons across cards.
   - Theme browser surfaces (`::selection`, `caret-color`, `:focus-visible`) and respect `prefers-reduced-motion`.
5. **Verification**: After UI or content changes, run `npm run build` and expect 111 pages. Then check the changed pages, plus `/`, a standard term page, `/tags` and `/practice`:
   - light and dark, at 1280, 768, 375 and 320 pixels wide, with no sideways scrolling
   - by keyboard, with reduced motion, and with axe
   - after pressing every button in an activity, not only on load
   - the phone street on the homepage, on short and tall screens
   - Lighthouse on phone: 95 or more for speed, 100 for the rest
