// Practitioner & engineering notes connecting UX principles to production code and metrics.
export const TERM_SPECS = {
  'fitts-law': {
    metric: 'T = a + b · log2(2D / W)',
    inCode:
      'Give touch actions at least a 44×44px interactive box (24×24px minimum under WCAG 2.2 SC 2.5.8). When an icon must stay compact visually (18px), expand its hit area with padding or an ::after pseudo-element rather than shrinking click targets.',
    snippet: `.icon-btn {\n  position: relative;\n  min-width: 44px;\n  min-height: 44px;\n  touch-action: manipulation;\n}`,
    trap: 'Do not place destructive actions ("Delete", "Discard") flush beside primary actions—large targets cut travel time but raise accidental tap cost.',
  },
  'hicks-law': {
    metric: 'RT = a + b · log2(n + 1)',
    inCode:
      'Break flat 15-item dropdowns into semantic optgroup clusters or searchable comboboxes. Pre-select safe defaults and move secondary actions behind a progressive Menu/More overflow trigger.',
    snippet: `<select aria-label="Export format">\n  <optgroup label="Recommended">\n    <option selected>PNG (2x)</option>\n    <option>SVG Vector</option>\n  </optgroup>\n  <optgroup label="Archive">\n    <option>PDF Print</option>\n  </optgroup>\n</select>`,
    trap: 'Over-splitting every screen into tiny multi-step wizards increases navigation clicks when users already know what they want.',
  },
  'millers-law': {
    metric: '7 ± 2 working memory chunks',
    inCode:
      'Format long identifiers (card numbers, Aadhaar, OTPs, license keys) visually in 3–4 character chunks on input without storing spaces in the underlying payload value.',
    snippet: `// Visual grouping in UI, clean digits in state\nconst display = digits.replace(/(\\d{4})(?=\\d)/g, '$1 ');`,
    trap: 'Miller’s Law is NOT a strict rule to limit navigation menus to 7 links—it governs short-term working memory, so group large sets cleanly.',
  },
  'chunking': {
    metric: '3–4 items per scannable group',
    inCode:
      'Replace long 20-field single forms with fieldset groups using clear <legend> headings and spaced rhythm (gap: 8px inside group vs 28px between groups).',
    snippet: `<fieldset class="form-group">\n  <legend>Shipping Address</legend>\n  <!-- 3-4 related fields -->\n</fieldset>`,
    trap: 'Visual chunking fails when margins between unrelated groups equal margins inside a group.',
  },
  'cognitive-load': {
    metric: 'Intrinsic + Extraneous + Germane load',
    inCode:
      'Eliminate extraneous cognitive load in state transitions: preserve user input across validation errors, use inline field validation on blur rather than before typing finishes, and keep CTAs verb-first ("Save draft", not "Submit").',
    snippet: `<input\n  aria-describedby="pwd-hint pwd-error"\n  aria-invalid={Boolean(error)}\n  autocomplete="new-password"\n/>`,
    trap: 'Stripping helpful microcopy in the name of minimalism lowers extraneous clutter only to raise intrinsic confusion.',
  },
  'gestalt-laws-of-grouping': {
    metric: 'Proximity · Similarity · Closure · Common Region',
    inCode:
      'Encode hierarchy in spacing tokens before reaching for card borders or divider hairlines: make inner item spacing <= 0.5x outer section spacing so Proximity carries grouping automatically.',
    snippet: `.field-stack { gap: 6px; }\n.section-stack { gap: 28px; }`,
    trap: 'Wrapping every element in nested bordered boxes adds visual noise without improving grouping.',
  },
  '8020-rule': {
    metric: 'Pareto Principle (80% usage in 20% surface)',
    inCode:
      'Instrument product analytics by task frequency, lazy-load heavy secondary drawers/charts with dynamic imports, and keep primary workflows in the initial zero-scroll viewport.',
    snippet: `// Split rare admin drawers out of main bundle\nconst ExportModal = lazy(() => import('./ExportModal'));`,
    trap: 'Hiding edge-case accessibility or recovery controls inside an "80/20 purge" breaks real power and assistive-tech users.',
  },
  'web-accessibility': {
    metric: 'WCAG 2.2 AA · 4.5:1 body · 3:1 large',
    inCode:
      'Rely on native interactive elements (<button>, <a href>, <label for>) before adding ARIA. Always test keyboard Tab order, visible :focus-visible rings, and screen-reader announcements with aria-live.',
    snippet: `:focus-visible {\n  outline: 2px solid var(--accent-fill);\n  outline-offset: 2px;\n}`,
    trap: 'Treating accessibility as a color-contrast audit at handoff misses keyboard traps, unlabeled icon buttons, and missing live-region feedback.',
  },
  'inclusive-design': {
    metric: 'Focus Appearance · Target Size 24px+ · Redundant Entry',
    inCode:
      'Satisfy WCAG 2.2 SC 3.3.7 (Redundant Entry) by auto-populating previously entered values across multi-step checkouts, and honor prefers-reduced-motion in every CSS transition.',
    snippet: `@media (prefers-reduced-motion: reduce) {\n  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }\n}`,
    trap: 'Designing only for permanent disabilities forgets situational and temporary barriers: bright sunlight glare, one-handed holding, or slow 3G connections.',
  },
  'progressive-disclosure': {
    metric: 'Core controls first -> Advanced on demand',
    inCode:
      'Use native <details>/<summary> for lightweight disclosure blocks with zero JS overhead, or lazy-mount complex secondary panels only when expanded.',
    snippet: `<details>\n  <summary>Advanced export options</summary>\n  <!-- Secondary flags -->\n</details>`,
    trap: 'Burying mandatory prerequisites or error-causing settings behind "Advanced" causes silent failure during form submission.',
  },
  'design-systems': {
    metric: 'Primitive -> Semantic -> Component tokens',
    inCode:
      'Never reference raw hex values like #FCFBF9 inside components; bind components to semantic CSS custom properties (--surface-elevated, --ink-primary) so light, dark, and high-contrast themes flip cleanly.',
    snippet: `:root { --surface-card: #ffffff; }\n[data-theme='dark'] { --surface-card: #162227; }`,
    trap: 'Over-tokenizing every one-off margin creates rigid abstraction layers that slow down real feature iteration.',
  },
  'ui-states': {
    metric: 'Explain why · Show next step · Avoid dead ends',
    inCode:
      'Design every async list/table with four explicit UI states in code from day one: loading (skeleton), populated, empty (clear CTA or reset filter), and error (retry button).',
    snippet: `if (status === 'error') return <RetryBanner onRetry={refetch} />;\nif (!items.length) return <EmptyReset onClear={resetFilters} />;`,
    trap: 'Leaving an empty table blank after a filter returns zero results makes users think the app crashed.',
  },
  'ai-ux-patterns': {
    metric: 'Streaming · Grounded Citations · Editable Undo',
    inCode:
      'Stream tokens incrementally with a visible "Stop generating" control, surface inline verifiable citations, and render structured diffs/confirmations before mutating user state.',
    snippet: `<button type="button" onClick={() => abortController.abort()}>\n  Stop generating\n</button>`,
    trap: 'Dumping unformatted markdown walls from an AI model without verification affordances erodes trust immediately.',
  },
  'dark-patterns': {
    metric: 'FTC / DMA / EU DSA compliance risk',
    inCode:
      'Ensure cancellation and opt-out flows mirror opt-in symmetry in clicks and visual hierarchy; avoid pre-checked marketing checkboxes and fake urgency countdown timers.',
    snippet: `<!-- Explicit opt-in: unchecked by default -->\n<input type="checkbox" id="newsletter" defaultChecked={false} />`,
    trap: 'Roach-motel subscriptions spike short-term retention metrics while wrecking chargeback rates, app store ratings, and regulatory trust.',
  },
  'responsive-web-design': {
    metric: 'Fluid grids · clamp() · Container queries',
    inCode:
      'Combine CSS fluid typography (clamp()), flex/grid auto-fit tracks, and @container queries so reusable cards adapt to their slot rather than only viewport breakpoints.',
    snippet: `font-size: clamp(1.75rem, 3.5vw, 3rem);\ngrid-template-columns: repeat(auto-fit, minmax(280px, 1fr));`,
    trap: 'Testing only iPhone and 1440px desktop misses tablet and split-screen breakpoints where 2-column bars wrap awkwardly.',
  },
  'ab-testing': {
    metric: 'Control (A) vs Variant (B) · Statistical Power',
    inCode:
      'Assign deterministic bucketing via feature flags at session/server render before first paint so users never see flickering layout shifts between A and B.',
    snippet: `const variant = hashBucket(userId, 'checkout-cta') < 0.5 ? 'A' : 'B';`,
    trap: 'Peeking at results early or stopping as soon as p < 0.05 creates false positives.',
  },
  'leading': {
    metric: '1.45–1.65 body line-height · 1.08–1.2 display',
    inCode:
      'Always use unitless line-height (1.6) rather than fixed px values so child elements scale proportionally without overlapping when font sizes adjust.',
    snippet: `.prose { font-size: 1.0625rem; line-height: 1.62; max-width: 68ch; }\nh1 { line-height: 1.1; }`,
    trap: 'Using a generous 1.6 line-height on large multi-line H1 headings breaks visual unity between lines.',
  },
  'affordance': {
    metric: 'Signifier + Action Possibility + Feedback',
    inCode:
      'Match native semantics to visual affordance: buttons trigger actions (<button>), navigation changes location (<a href>), and hover/active states confirm clickability immediately.',
    snippet: `<button class="btn-primary" type="submit">Save Changes</button>`,
    trap: 'Styling non-interactive status pills identically to clickable filter chips trains users to click dead elements.',
  },
  'ux-vs-ui': {
    metric: 'Journey Architecture (UX) × Surface Craft (UI)',
    inCode:
      'UX determines state architecture, latency budget, error recovery, and flow sequence; UI translates those states into accessible DOM semantics, spacing, typography, and motion.',
    trap: 'Polishing button shadows (UI) on a confusing 6-step checkout flow (UX) still loses users.',
  },
  'user-experience': {
    metric: 'Perception = Performance + Utility + Clarity',
    inCode:
      'Every millisecond of INP (Interaction to Next Paint), optimistic update, and preserved scroll/form state is part of UX—frontend engineering speed directly shapes perceived quality.',
    trap: 'Confusing UX with static Figma mockups ignores network failures, slow devices, and keyboard interactions.',
  },
  'usability': {
    metric: 'Effectiveness · Efficiency · Satisfaction',
    inCode:
      'Measure real task completion rate, time-on-task, and error recovery clicks in production instrumentation rather than guessing from clean visual comps.',
    trap: 'Assuming a high aesthetic score means high usability—Aesthetic-Usability Effect masks friction in quick tests until real tasks fail.',
  },
  'information-architecture': {
    metric: 'Ontology · Taxonomy · Choreography',
    inCode:
      'Mirror clean Information Architecture directly in URL structure (/fitts-law over /docs/a/b/c), semantic landmarks (<nav>, <main>, <article>), and predictable breadcrumbs.',
    trap: 'Organizing navigation around internal company org charts forces users to guess which team built which feature.',
  },
  'card-sorting': {
    metric: 'Open Sort (Discovery) · Closed Sort (Validation)',
    inCode:
      'Validate resultingIA labels with tree testing before writing nested router layouts so URL segments and sitemap categories match user mental models.',
    trap: 'Creating "Miscellaneous" or "Other" buckets usually signals unclear category labels rather than weird items.',
  },
  'wireframe': {
    metric: 'Low-fi Structure · Content Priority · Flow',
    inCode:
      'Prototype tricky responsive edge cases (long translated strings, 0-item lists, 30-character titles) directly in HTML/CSS wireframe shells early.',
    trap: 'Using Lorem Ipsum in wireframes hides real truncation bugs until late visual polish.',
  },
};
