# UX Bazaar (repository: `uxterm`)

## Purpose
UX Bazaar is an open-source, fast UX glossary built around one idea, a bazaar you can play in, crafted by Aman Mittal for product designers, engineers, and candidates preparing for design and technical interviews.

## Architecture (Astro + Preact Islands)
- Static site generation powered by Astro (`output: 'static'`) with Preact interactive islands (search, the practice cards, the flagship pages' activities and `InteractiveDemos/`).
- `docs/*/*.md` is the only source for term content. `src/lib/terms.js` reads it, and the build generates `search.json`, `llms.txt` and `llms-full.txt` from it. Frontmatter: `summary` is the one-line answer (falls back to `description`), `description` is for search engines, and `situations` lists everyday problems that search matches.
- All 100 Markdown concepts live in `docs/*/*.md` and compile cleanly to flat root URLs (`/<slug>`), with build-time backwards-compatible redirects preserved from all legacy `/<letter>/<slug>` URLs in `astro.config.mjs`.

## Core Surfaces
1. **Homepage (`/`)**: `src/pages/index.astro` + `src/components/Street/` + `src/components/TermSearch/`. A search for names or problems, a street with one shop per flagship term, then every term A to Z.
2. **Standard term pages (`/<slug>`)**: `src/pages/[slug].astro`, a painted sign in the topic's colours followed by the answer. See `DESIGN.md`.
   - **Flagship term pages** (`FLAGSHIP_SLUGS` in `src/lib/terms.js`) have their own file, e.g. `src/pages/hicks-law.astro`, and replace the specimen sheet. Order: answer first, one thing to do, why it happens, how to use it, optional extras closed, then the Markdown from `docs/`.
3. **Practice (`/practice`)**: `src/pages/practice.astro` + `src/components/ParrotCards/`. Eight cards a round, each an everyday situation with three terms to choose from. Cards live in `src/data/practiceCards.js`. `?topic=<topic slug>` preselects a topic.
4. **Topics (`/tags`, `/tags/<slug>`)**: a signpost with seven lanes, and one page per lane with three terms to start from. Topic data lives in `src/data/disciplines.js`.
5. **Global Search (`⌘K`)**: `src/components/CommandPalette/` on every page, with the same search as the homepage. It downloads `search.json` the first time it is opened.

The redesign roadmap is in `REVAMP-PLAN.md`.
