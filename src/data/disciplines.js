// The seven topics. Their paints live in src/styles/topics.scss.
// `start` lists the three terms to read first, in order.
export const DISCIPLINES = {
  'UX Laws & Psychology': {
    slug: 'ux-laws-psychology',
    question: 'Why do people do that?',
    description: 'How people notice, choose, remember and act, and what that means for your design.',
    start: ['/hicks-law', '/fitts-law', '/anchoring'],
  },
  'User Research': {
    slug: 'user-research',
    question: 'What do people really need?',
    description: 'Ways to learn about people before you design: watching, asking and mapping what they do.',
    start: ['/card-sorting', '/personas', '/user-journey'],
  },
  'Information Architecture': {
    slug: 'information-architecture',
    question: 'Where should this go?',
    description: 'How to name, group and arrange things so people can find them.',
    start: ['/card-sorting', '/information-architecture', '/findability'],
  },
  'UI & Visual Design': {
    slug: 'ui-visual-design',
    question: 'How should it look and behave?',
    description: 'Layout, type, colour, components and the small details that make a screen clear.',
    start: ['/design-systems', '/gestalt-laws-of-grouping', '/ui-states'],
  },
  'Testing & Validation': {
    slug: 'testing-validation',
    question: 'Does it actually work?',
    description: 'Ways to check a design with real people and real numbers, before and after launch.',
    start: ['/user-testing', '/heuristic-evaluation', '/ab-testing'],
  },
  'Product Strategy': {
    slug: 'product-strategy',
    question: 'What should we build first?',
    description: 'How teams decide what is worth building, what can wait and how to work together.',
    start: ['/minimum-viable-product', '/8020-rule', '/kano-model'],
  },
  'Accessibility & Ethics': {
    slug: 'accessibility-ethics',
    question: 'Who could this leave out or harm?',
    description: 'Design that works for everyone, respects privacy and doesn’t trick people.',
    start: ['/web-accessibility', '/inclusive-design', '/dark-patterns'],
  },
};

export const DISCIPLINE_ORDER = Object.keys(DISCIPLINES);
