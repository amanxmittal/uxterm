import { SITE_URL, getTermPages } from '../lib/terms';

export async function GET() {
  const pages = await getTermPages();
  const entries = pages.map(
    ({ entry, term }) => `## ${term.title}
URL: ${SITE_URL}${term.slug}
Topics: ${term.tags.join(', ')}
Answer: ${term.summary}

${entry.body
  .trim()
  // Entry headings sit one level below the term heading.
  .replace(/^#{3,4} /gm, '### ')
  .replace(/\]\(\//g, `](${SITE_URL}/`)}
`
  );

  return new Response(`# UX Bazaar: all ${pages.length} entries

Website: ${SITE_URL}

${entries.join('\n---\n\n')}`);
}
