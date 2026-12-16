export const DISCIPLINES = {
  'UX Laws & Psychology': {
    slug: 'ux-laws-psychology',
    shortLabel: 'UX Laws',
    posterBg: '#0E3A3A',
    posterBgDark: '#103235',
    posterInk: '#FAF6EE',
    posterMuted: '#B8D0CE',
    posterAccent: '#FF7D45',
    description:
      'Cognitive biases, behavioral psychology, and foundational human-computer interaction laws that govern how users perceive, decide, and act.',
  },
  'User Research': {
    slug: 'user-research',
    shortLabel: 'Research',
    posterBg: '#7C2D19',
    posterBgDark: '#5C2214',
    posterInk: '#FFF7F2',
    posterMuted: '#ECC9BC',
    posterAccent: '#FFB37B',
    description:
      'Qualitative and generative discovery methods—interviews, ethnography, personas, job stories, and journey mapping—for understanding real user needs.',
  },
  'Information Architecture': {
    slug: 'information-architecture',
    shortLabel: 'IA & Flows',
    posterBg: '#142F48',
    posterBgDark: '#13283D',
    posterInk: '#F4F8FB',
    posterMuted: '#B6CCE0',
    posterAccent: '#6AD0F5',
    description:
      'Structuring, labeling, and organizing content and navigation so users can find and understand information effortlessly.',
  },
  'UI & Visual Design': {
    slug: 'ui-visual-design',
    shortLabel: 'UI Craft',
    posterBg: '#1C2227',
    posterBgDark: '#1A2026',
    posterInk: '#F7F5F0',
    posterMuted: '#B8C0C7',
    posterAccent: '#F58229',
    description:
      'Interface craft, layout systems, typography, color contrast, design tokens, microinteractions, and complete screen states.',
  },
  'Testing & Validation': {
    slug: 'testing-validation',
    shortLabel: 'Validation',
    posterBg: '#3A1F44',
    posterBgDark: '#2E1936',
    posterInk: '#FBF6FC',
    posterMuted: '#D6BFE0',
    posterAccent: '#F6BE4F',
    description:
      'Evaluative methods—usability testing, heuristic reviews, A/B experiments, and metrics—to validate designs with real evidence.',
  },
  'Product Strategy': {
    slug: 'product-strategy',
    shortLabel: 'Strategy',
    posterBg: '#233824',
    posterBgDark: '#1D2E1E',
    posterInk: '#F5F7F2',
    posterMuted: '#BED1BF',
    posterAccent: '#F2B830',
    description:
      'Lean UX, MVPs, Agile workflows, product-led growth, and prioritization models that align user value with business outcomes.',
  },
  'Accessibility & Ethics': {
    slug: 'accessibility-ethics',
    shortLabel: 'A11y & Ethics',
    posterBg: '#142E6E',
    posterBgDark: '#132759',
    posterInk: '#F5F8FF',
    posterMuted: '#BDCBF0',
    posterAccent: '#FACC15',
    description:
      'Inclusive design, WCAG 2.2 standards, privacy by design, and ethical persuasion without deceptive dark patterns.',
  },
};

export const DISCIPLINE_ORDER = [
  'UX Laws & Psychology',
  'User Research',
  'Information Architecture',
  'UI & Visual Design',
  'Testing & Validation',
  'Product Strategy',
  'Accessibility & Ethics',
];

export function getDisciplineTheme(primaryTag) {
  return (
    DISCIPLINES[primaryTag] || {
      slug: 'ui-visual-design',
      shortLabel: 'UX Term',
      posterBg: '#1C2227',
      posterBgDark: '#1A2026',
      posterInk: '#F7F5F0',
      posterMuted: '#B8C0C7',
      posterAccent: '#F58229',
    }
  );
}
