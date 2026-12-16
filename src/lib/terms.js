import { getCollection } from 'astro:content';
import { DISCIPLINES } from '../data/disciplines';
import termInsights from '../data/termInsights.json';

const SITE_URL = 'https://uxterm.amanmittal.me';

// Terms with a hand-made page in src/pages/<slug>.astro.
export const FLAGSHIP_SLUGS = ['/hicks-law'];

export async function getTermPages() {
  const entries = await getCollection('terms');
  const sorted = [...entries].sort((a, b) => a.data.title.localeCompare(b.data.title));
  const link = (entry) => ({ title: entry.data.title, slug: entry.data.slug });

  return sorted.map((entry, idx) => ({
    slug: entry.data.slug,
    entry,
    plateNumber: String(idx + 1).padStart(3, '0'),
    prevTerm: link(sorted[(idx - 1 + sorted.length) % sorted.length]),
    nextTerm: link(sorted[(idx + 1) % sorted.length]),
  }));
}

export function buildTermJsonLd({ id, slug, title, tags, description }) {
  const primaryTag = tags[0] || 'UI & Visual Design';
  const topicSlug = DISCIPLINES[primaryTag]?.slug;
  const url = `${SITE_URL}${slug}`;
  const insight = termInsights[slug] || {};

  const question = (name, text) => ({
    '@type': 'Question',
    name,
    acceptedAnswer: { '@type': 'Answer', text },
  });
  const faq = [question(`What is ${title} in UX design?`, description)];
  if (insight.example) {
    faq.push(question(`What is a real-world example of ${title}?`, insight.example));
  }
  if (insight.interview) {
    faq.push(question(`How do you explain ${title} in a UX interview?`, insight.interview));
  }

  const crumbs = [{ name: 'Glossary', item: `${SITE_URL}/` }];
  if (topicSlug) crumbs.push({ name: primaryTag, item: `${SITE_URL}/tags/${topicSlug}` });
  crumbs.push({ name: title, item: url });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DefinedTerm',
        '@id': `${url}#term`,
        name: title,
        description,
        url,
        termCode: id,
        inDefinedTermSet: {
          '@type': 'DefinedTermSet',
          '@id': `${SITE_URL}/#glossary`,
          name: 'The Ultimate UX Design Glossary',
          url: `${SITE_URL}/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          ...crumb,
        })),
      },
      { '@type': 'FAQPage', mainEntity: faq },
    ],
  };
}
