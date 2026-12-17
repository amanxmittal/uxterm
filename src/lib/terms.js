import { getCollection } from 'astro:content';
import { DISCIPLINES } from '../data/disciplines';
import { FLAGSHIP_WORLDS } from '../data/flagshipWorlds';
import { TERM_SPECS } from '../data/termSpecs';
import { SITE_NAME, SITE_URL } from '../data/site.mjs';

export { SITE_URL };

export const FLAGSHIP_SLUGS = Object.keys(FLAGSHIP_WORLDS);

// Markdown to plain text, for search data, structured data and llms files.
const plain = (text) =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*`]/g, '')
    // Curly quotes, to match the rest of the page.
    .replace(/(^|[\s(])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(\w)'/g, '$1’')
    .replace(/\s+/g, ' ')
    .trim();

// "### Example" sections, or the "* **Example:** ..." bullets used by older entries.
function findNote(body, bullet, heading) {
  const match =
    body.match(new RegExp(`^\\* \\*\\*${bullet}:\\*\\* (.+)$`, 'm')) ??
    body.match(new RegExp(`^#+ ${heading}\\n+([^#]+)`, 'mi'));
  return match ? plain(match[1]) : '';
}

function toTerm({ data, body }) {
  const first = data.title.replace(/^The /, 'T').match(/[a-z0-9]/i)[0].toUpperCase();
  return {
    id: data.id,
    slug: data.slug,
    title: data.title,
    letter: /\d/.test(first) ? '#' : first,
    summary: data.summary ?? data.description,
    tags: data.tags,
    situations: data.situations,
    example: findNote(body, 'Example', 'An example'),
    interview: findNote(body, 'In an interview', 'In an interview'),
    spec: TERM_SPECS[data.id] ?? null,
  };
}

// These sections have their own place on the page.
const PLACED = /^(define|in practice .*|an example|in an interview|related terms|resources)$/;

// Splits an entry's HTML at its headings so the page can place each part.
// Call after render(entry), which fills entry.rendered.
export function splitSections(entry) {
  const parts = entry.rendered.html.split(/<h[34][^>]*>(.*?)<\/h[34]>/);
  const sections = { intro: parts[0] };
  const rows = [];
  for (let i = 1; i < parts.length; i += 2) {
    const name = parts[i].toLowerCase();
    sections[name] = parts[i + 1].trim();
    if (!PLACED.test(name)) rows.push({ heading: parts[i], html: sections[name] });
  }

  // Entries not rewritten yet open with a "Define" section.
  // Its first bold line repeats the answer already shown above it.
  const older = (sections.define ?? sections.intro).replace(/^\s*<p><strong>[^<]*<\/strong><\/p>/, '').trim();
  if (older) rows.unshift({ heading: 'What it means', html: older });

  const related = sections['related terms'] ?? '';
  return {
    // The entry's own sections, in order: [{ heading, html }]
    rows,
    // "📃 Link - Publisher" becomes "Link, Publisher".
    resources: (sections.resources ?? '')
      .replace(/<li>[^<\w]+<a/g, '<li><a')
      .replace(/<\/a>\s+-\s+/g, '</a>, '),
    relatedSlugs: [...related.matchAll(/href="([^"]+)"/g)].map((match) => match[1]),
  };
}

async function getSortedEntries() {
  const entries = await getCollection('terms');
  return entries.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

let termsCache;
export async function getTerms() {
  if (import.meta.env.DEV) termsCache = undefined;
  termsCache ??= (await getSortedEntries()).map(toTerm);
  return termsCache;
}

export async function getTermPages() {
  const sorted = await getSortedEntries();
  const link = (entry) => ({ title: entry.data.title, slug: entry.data.slug });

  return sorted.map((entry, idx) => ({
    slug: entry.data.slug,
    entry,
    term: toTerm(entry),
    prevTerm: link(sorted[(idx - 1 + sorted.length) % sorted.length]),
    nextTerm: link(sorted[(idx + 1) % sorted.length]),
  }));
}

export function buildTermJsonLd({ data, body }) {
  const { id, slug, title, tags, description } = data;
  const { example, interview } = toTerm({ data, body });
  const primaryTag = tags[0] || 'UI & Visual Design';
  const topicSlug = DISCIPLINES[primaryTag]?.slug;
  const url = `${SITE_URL}${slug}`;

  const question = (name, text) => ({
    '@type': 'Question',
    name,
    acceptedAnswer: { '@type': 'Answer', text },
  });
  const faq = [question(`What is ${title} in UX design?`, description)];
  if (example) {
    faq.push(question(`What is a real-world example of ${title}?`, example));
  }
  if (interview) {
    faq.push(question(`How do you explain ${title} in a UX interview?`, interview));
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
          name: SITE_NAME,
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
