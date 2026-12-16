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
    metric: 'About 7 items (Miller, 1956), nearer 4 chunks (Cowan, 2001)',
    inCode:
      'Format long identifiers (card numbers, Aadhaar, OTPs, license keys) visually in 3–4 character chunks on input without storing spaces in the underlying payload value.',
    snippet: `// Visual grouping in UI, clean digits in state\nconst display = digits.replace(/(\\d{4})(?=\\d)/g, '$1 ');`,
  },
  'chunking': {
    metric: '3–4 items per scannable group',
    inCode:
      'Replace long 20-field single forms with fieldset groups using clear <legend> headings and spaced rhythm (gap: 8px inside group vs 28px between groups).',
    snippet: `<fieldset class="form-group">\n  <legend>Shipping Address</legend>\n  <!-- 3-4 related fields -->\n</fieldset>`,
  },
  'cognitive-load': {
    metric: 'Intrinsic + Extraneous + Germane load',
    inCode:
      'Eliminate extraneous cognitive load in state transitions: preserve user input across validation errors, use inline field validation on blur rather than before typing finishes, and keep CTAs verb-first ("Save draft", not "Submit").',
    snippet: `<input\n  aria-describedby="pwd-hint pwd-error"\n  aria-invalid={Boolean(error)}\n  autocomplete="new-password"\n/>`,
  },
  'gestalt-laws-of-grouping': {
    metric: 'Proximity · Similarity · Closure · Common Region',
    inCode:
      'Encode hierarchy in spacing tokens before reaching for card borders or divider hairlines: make inner item spacing <= 0.5x outer section spacing so Proximity carries grouping automatically.',
    snippet: `.field-stack { gap: 6px; }\n.section-stack { gap: 28px; }`,
  },
  '8020-rule': {
    metric: 'Count real use first, then decide what loads first',
    inCode:
      'Instrument product analytics by task frequency, lazy-load heavy secondary drawers/charts with dynamic imports, and keep primary workflows in the initial zero-scroll viewport.',
    snippet: `// Split rare admin drawers out of main bundle\nconst ExportModal = lazy(() => import('./ExportModal'));`,
  },
  'web-accessibility': {
    metric: 'WCAG 2.2 AA · 4.5:1 body · 3:1 large',
    inCode:
      'Rely on native interactive elements (<button>, <a href>, <label for>) before adding ARIA. Always test keyboard Tab order, visible :focus-visible rings, and screen-reader announcements with aria-live.',
    snippet: `:focus-visible {\n  outline: 2px solid var(--accent-fill);\n  outline-offset: 2px;\n}`,
  },
  'inclusive-design': {
    metric: 'WCAG 2.2: focus not hidden · targets 24px+ · no repeat typing',
    inCode:
      'Satisfy WCAG 2.2 SC 3.3.7 (Redundant Entry) by auto-populating previously entered values across multi-step checkouts, and honor prefers-reduced-motion in every CSS transition.',
    snippet: `@media (prefers-reduced-motion: reduce) {\n  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }\n}`,
  },
  'progressive-disclosure': {
    metric: 'Core controls first -> Advanced on demand',
    inCode:
      'Use native <details>/<summary> for lightweight disclosure blocks with zero JS overhead, or lazy-mount complex secondary panels only when expanded.',
    snippet: `<details>\n  <summary>Advanced export options</summary>\n  <!-- Secondary flags -->\n</details>`,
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
  },
  'ai-ux-patterns': {
    metric: 'Streaming · Grounded Citations · Editable Undo',
    inCode:
      'Stream tokens incrementally with a visible "Stop generating" control, surface inline verifiable citations, and render structured diffs/confirmations before mutating user state.',
    snippet: `<button type="button" onClick={() => abortController.abort()}>\n  Stop generating\n</button>`,
  },
  'dark-patterns': {
    metric: 'As easy to cancel as it was to join',
    inCode:
      'Ensure cancellation and opt-out flows mirror opt-in symmetry in clicks and visual hierarchy; avoid pre-checked marketing checkboxes and fake urgency countdown timers.',
    snippet: `<!-- Explicit opt-in: unchecked by default -->\n<input type="checkbox" id="newsletter" defaultChecked={false} />`,
  },
  'responsive-web-design': {
    metric: 'Fluid grids · clamp() · Container queries',
    inCode:
      'Combine CSS fluid typography (clamp()), flex/grid auto-fit tracks, and @container queries so reusable cards adapt to their slot rather than only viewport breakpoints.',
    snippet: `font-size: clamp(1.75rem, 3.5vw, 3rem);\ngrid-template-columns: repeat(auto-fit, minmax(280px, 1fr));`,
  },
  'ab-testing': {
    metric: 'Set the number of visitors before you start',
    inCode:
      'Assign deterministic bucketing via feature flags at session/server render before first paint so users never see flickering layout shifts between A and B.',
    snippet: `const variant = hashBucket(userId, 'checkout-cta') < 0.5 ? 'A' : 'B';`,
  },
  'leading': {
    metric: '1.45–1.65 body line-height · 1.08–1.2 display',
    inCode:
      'Always use unitless line-height (1.6) rather than fixed px values so child elements scale proportionally without overlapping when font sizes adjust.',
    snippet: `.prose { font-size: 1.0625rem; line-height: 1.62; max-width: 68ch; }\nh1 { line-height: 1.1; }`,
  },
  'affordance': {
    metric: 'Signifier + Action Possibility + Feedback',
    inCode:
      'Match native semantics to visual affordance: buttons trigger actions (<button>), navigation changes location (<a href>), and hover/active states confirm clickability immediately.',
    snippet: `<button class="btn-primary" type="submit">Save Changes</button>`,
  },
  'ux-vs-ui': {
    metric: 'Journey Architecture (UX) × Surface Craft (UI)',
    inCode:
      'UX determines state architecture, latency budget, error recovery, and flow sequence; UI translates those states into accessible DOM semantics, spacing, typography, and motion.',
  },
  'user-experience': {
    metric: 'Core Web Vitals: loading (LCP), response (INP), layout shift (CLS)',
    inCode:
      'Every millisecond of INP (Interaction to Next Paint), optimistic update, and preserved scroll/form state is part of UX—frontend engineering speed directly shapes perceived quality.',
  },
  'usability': {
    metric: 'Effectiveness · Efficiency · Satisfaction',
    inCode:
      'Measure real task completion rate, time-on-task, and error recovery clicks in production instrumentation rather than guessing from clean visual comps.',
  },
  'information-architecture': {
    metric: 'Groups · Labels · Paths · Search',
    inCode:
      'Mirror clean Information Architecture directly in URL structure (/fitts-law over /docs/a/b/c), semantic landmarks (<nav>, <main>, <article>), and predictable breadcrumbs.',
  },
  'card-sorting': {
    metric: 'Open Sort (Discovery) · Closed Sort (Validation)',
    inCode:
      'Validate the resulting labels with tree testing before writing nested router layouts so URL segments and sitemap categories match user mental models.',
    trap: 'Creating "Miscellaneous" or "Other" buckets usually signals unclear category labels rather than weird items.',
  },
  'wireframe': {
    metric: 'Low-fi Structure · Content Priority · Flow',
    inCode:
      'Prototype tricky responsive edge cases (long translated strings, 0-item lists, 30-character titles) directly in HTML/CSS wireframe shells early.',
  },
};
