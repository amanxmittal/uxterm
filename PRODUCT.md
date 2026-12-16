# UX Terms (`uxterm`)

## Purpose
`uxterm` is an open-source, fast, poster-gallery UX & front-end engineering glossary crafted by Aman Mittal for product designers, engineers, and candidates preparing for design and technical interviews.

## Architecture (Astro + React Islands)
- Static site generation powered by Astro (`output: 'static'`) with React 18 interactive islands (`PosterGallery`, `PracticeDeck`, `CommandPalette`, and `InteractiveDemos/`).
- `docs/*/*.md` is the only source for term content. `src/lib/terms.js` reads it, and the build generates `search.json`, `llms.txt` and `llms-full.txt` from it. Frontmatter: `summary` is the one-line answer (falls back to `description`), `description` is for search engines.
- All 100 Markdown concepts live in `docs/*/*.md` and compile cleanly to flat root URLs (`/<slug>`), with build-time backwards-compatible redirects preserved from all legacy `/<letter>/<slug>` URLs in `astro.config.mjs`.

## Core Surfaces
1. **Poster Gallery (`/`)**: `src/pages/index.astro` + `src/components/PosterGallery/` — 7 discipline color worlds, `/` instant normalized search across definitions/examples/code specs, `Core 10` filter, Posters vs A–Z Index toggle.
2. **Standard term pages (`/<slug>`)**: `src/pages/[slug].astro`, a painted sign in the topic's colours followed by the answer. See `DESIGN.md`.
   - **Flagship term pages** (`FLAGSHIP_SLUGS` in `src/lib/terms.js`) have their own file, e.g. `src/pages/hicks-law.astro`, and replace the specimen sheet. Order: answer first, one thing to do, why it happens, how to use it, optional extras closed, then the Markdown from `docs/`.
3. **Practice & Flashcards (`/practice`)**: `src/pages/practice.astro` + `src/components/PracticeDeck/` — active-recall deck with interview cues, engineering specs, keyboard controls, and Quick Quiz.
4. **Discipline Index (`/tags`, `/tags/<slug>`)**: SEO & deep-link topic collections across all 7 UX disciplines.
5. **Global Search (`⌘K`)**: `src/components/CommandPalette/` on every page. It downloads `search.json` the first time it is opened.

The redesign roadmap is in `REVAMP-PLAN.md`.
