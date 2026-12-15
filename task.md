# UX Terms (`uxterm`) — Project Task List & Roadmap

> Tracks completed Phase 1 foundation work, newly discovered link fixes, and upcoming Phase 2 & Phase 3 enhancements.

---

## Phase 1: Cleanup & Trustworthiness (Completed)

### 1.1 Search & Site Configuration (`docusaurus.config.js`)
- [x] Replace leftover Eightshift Algolia config (`infinum_eightshift`) with `@easyops-cn/docusaurus-search-local`
- [x] Remove leftover Eightshift `gtag` (`GTM-P5GG5DH`)
- [x] Add `@docusaurus/plugin-client-redirects` for renamed term slugs
- [x] Update `customFields.keywords` and `customFields.image` from Eightshift WordPress defaults to UX Terms metadata
- [x] Clean up commented-out Eightshift boilerplate config and update `package.json` (`name`, `description`, `repository`, `author`, `keywords`, `bugs`)
- [x] Rewrite `README.md` for `uxterm` (local setup, project overview, license/attribution)

### 1.2 Content & Data-Integrity Fixes (`docs/` & `sidebars.js`)
- [x] Remove `docs/u/ux-companion.md` (duplicate `80/20 Rule` text) and remove it from `sidebars.js`
- [x] Restore real public URLs for the resource links in the 8 term files currently pointing to `https://amanmittal.me` (keeping `url-first-design.md`'s readable-URL example)
- [x] Fix formatting and structure in `docs/num/8020-rule.md` (title `80/20 Rule`, add `#### Define` heading, remove inline backticks on plain text)
- [x] Clean up stray empty `####` headings and commented Eightshift prose in `docs/welcome.md`
- [x] Audit and fix OCR/transcription typos across all remaining 93 term files
- [x] Rename `docs/m/minimum-vable-product.md` → `docs/m/minimum-viable-product.md` and `docs/m/mobile-First Design.md` → `docs/m/mobile-first-design.md`, update `sidebars.js`, and add client redirects

### 1.3 De-branding & Dead Code Removal
- [x] Remove unlisted Eightshift doc files (`docs/welcome copy.md`, `docs/eightshift-libs.md`, `docs/eightshift-frontend-libs.md`, `docs/migrations/`)
- [x] Remove orphaned Eightshift pages (`src/pages/get-started.js`, `src/pages/abc.txt`)
- [x] Remove unused Eightshift theme sections (`src/theme/sections/*`), swizzled Algolia SearchBar (`src/theme/SearchBar/*`), unused components/pages SCSS, and unused imports in `src/scss/application.scss`
- [x] Remove unused Eightshift images (`static/img/blog/*`, `static/img/docs/*`, `static/img/showcase/*`, and unused `ic-*`/`img-*` assets) while keeping `favicon1.png`, `ux-guide-by-aman-mittal-logo.svg`, and `static/googlef51c2c393ca862af.html`
- [x] Remove unused global FontAwesome / Iconify full-pack imports in `src/theme/MDXComponents.js`

### 1.4 Build & Verification
- [x] Install dependencies (`npm install`) and verify `npm run build` succeeds cleanly with local search and redirects working

---

## Phase 1.5: External Link Hygiene (Newly Discovered)

- [x] **Audit all external URLs across the 93 term files**
  - *Proposed solution*: Scan both `http://` and `https://` resource links for `404`/`500`/unreachable errors and unrelated domain-homepage redirects.
- [x] **Replace or remove dead / homepage-hijacked resource links**
  - *Proposed solution*: Replace retired 2012–2016 blog URLs (`blog.usabilla.com`, `ixdchecklist.com`, `digital-photo-secrets.com`, `dummies.com`, `jnd.org`, `kickerstudio.com`, `maketools.com`, `presentationzen.com`, `userfocus.co.uk`, `agile-ux.com`, `theuxreview.co.uk`, `ux-lady.com`, `jonkolko.com`, `welcomdigital.com`, etc.) with verified canonical replacements (e.g., NN/g, MDN, Wikipedia, Interaction Design Foundation, updated author domains) or remove unrecoverable dead entries so every listed link works.

---

## Phase 2: Better Learning UX & Information Architecture

- [x] **Add discipline/topic tags across all glossary entries**
  - *Proposed solution*: Assign Docusaurus `tags` frontmatter (e.g., `ux-laws`, `user-research`, `information-architecture`, `ui-visual-design`, `accessibility-ethics`, `product-strategy`, `testing-validation`) so learners can browse by topic via `/tags` as well as A–Z.
- [x] **Add top-level navbar navigation & enable Dark Mode**
  - *Proposed solution*: Re-enable `colorMode.disableSwitch: false` with proper dark-theme CSS variable overrides in `src/scss/`, and add concise navbar items (*Browse by Topic* `/tags`, *UX Laws* `/tags/ux-laws`, *Start Here* `/`, plus a theme toggle).
- [x] **Upgrade term format with "Why It Matters / Example", "In Interviews", and "Related Terms"**
  - *Proposed solution*: Enrich entries with a practical UI/product example, an interview framing tip (aligned with the job-search tagline), and bidirectional `Related Terms` links connecting concepts (e.g., *Cognitive Load* ↔ *Chunking* ↔ *Miller's Law* ↔ *Hick's Law*).
- [x] **Upgrade `/` (`welcome.md`) into an interactive Glossary Hub**
  - *Proposed solution*: Build a lightweight React/MDX component on the landing page with an instant live term filter, topic/tag quick-jump cards, a "Random Term" button, and a curated *"New to UX? Start with these 10 core terms"* reading path.
- [x] **Improve sidebar ergonomics**
  - *Proposed solution*: Enable `collapsed: true` (or smart active-category expansion) with a "Collapse/Expand All" feel and clean category counts so 93 items don't overwhelm mobile/desktop navigation.

---

## Phase 3: Content Modernization, Interactivity & Stack Upgrade

- [x] **Add modern 2020s UX & AI-era glossary entries**
  - *Proposed solution*: Add high-value modern terms such as *Design Systems & Design Tokens*, *AI / LLM UX Patterns* (human-in-the-loop, streaming states, confidence & trust), *Microinteractions*, *UI States* (empty, loading/skeleton, error, optimistic UI), *UX Writing & Content Design*, *Inclusive Design & WCAG 2.2*, and *Product-Led Growth (PLG)*.
- [x] **Build interactive MDX micro-widgets for flagship UX laws**
  - *Proposed solution*: Add small React components embedded directly in key MDX pages (e.g., an interactive *Fitts's Law* target-size/distance demo, a *Hick's Law* choice-count comparison, a *Gestalt* proximity/similarity toggle, and a *WCAG Contrast* preview).
- [x] **Add Flashcards / Quick Quiz study mode**
  - *Proposed solution*: Generate a lightweight `/practice` (or `/quiz`) React page from the glossary metadata so job seekers can actively test themselves on UX definitions.
- [x] **Upgrade stack & social sharing metadata**
  - *Proposed solution*: Migrate from Docusaurus 2.4.1 / React 17 to **Docusaurus v3 + React 18** (MDX v3, cleaner Node 26 compatibility, fewer deprecated packages) and add per-term OpenGraph `description` / social cards for sharing.

---

## Phase 4: Editorial Craft, Brand Alignment & Functional UX (Priority Queue)

- [x] **P0 — Unify brand palette, typography & navbar/search polish**
  - *Proposed solution*: Replace leftover Eightshift coral (`#E84E4E`) with the logo's **Burnt Orange (`#F16B0C`)** and **Deep Forest Teal (`#0C3636`)** on warm paper (`#FAF8F5`) / stone (`#F1EFEA`) surfaces; refine heading hierarchy (`h1` 44px, crisp section labels), polish navbar + `@easyops-cn/docusaurus-search-local` styling, and add `"dev": "docusaurus start"` in `package.json`.
- [x] **P1 — Redesign `/` Home Glossary Hub as an editorial A–Z directory**
  - *Proposed solution*: Hide the redundant right TOC on `welcome.md`, expand the home reading width cleanly, and replace the 100-card wall + pill clutter with an editorial header, unified filter + **A–Z jump bar**, a compact numbered **10-term Starter Path**, and a **grouped A–Z Dictionary Index** with clean two-column rows.
- [x] **P2 — Elevate term page layout, Practice/Interview blocks & interactive demos**
  - *Proposed solution*: Style `In Practice & Interviews` and `Related Terms` cleanly for scannability, tighten spacing, and give `FittsLawDemo`, `HicksLawDemo`, `GestaltDemo`, and `ContrastDemo` tactile instrumentation styling (`tabular-nums`, crisp controls, clear visual feedback).
- [x] **P3 — Upgrade `/practice` into a keyboard-friendly Study Deck**
  - *Proposed solution*: Add keyboard shortcuts (`Space` to flip, `←`/`→` to navigate, `1–4` for quiz answers), a progress bar, and tactile card styling on `/practice`.
- [x] **P4 — Build & verify rendered UI/UX**
  - *Proposed solution*: Run `npm run build` and verify layout, light/dark modes, local search, interactive demos, `/tags`, and `/practice`.
