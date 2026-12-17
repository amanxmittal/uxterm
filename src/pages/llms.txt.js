import { DISCIPLINES, DISCIPLINE_ORDER } from '../data/disciplines';
import { SITE_URL, getTerms } from '../lib/terms';

export async function GET() {
  const terms = await getTerms();
  const topics = DISCIPLINE_ORDER.map((name) => {
    const { slug, description } = DISCIPLINES[name];
    const count = terms.filter((term) => term.tags.includes(name)).length;
    return `- [${name}](${SITE_URL}/tags/${slug}) (${count} terms): ${description}`;
  });
  const list = terms.map(
    (term) => `- [${term.title}](${SITE_URL}${term.slug}): ${term.summary} [${term.tags.join(', ')}]`
  );

  return new Response(`# UX Bazaar

> A UX glossary that explains each term with a plain answer, a real example and an interview-ready summary.

Website: ${SITE_URL}
All entries in one file: ${SITE_URL}/llms-full.txt
Practice with everyday situations: ${SITE_URL}/practice

## Topics

${topics.join('\n')}

## Terms (${terms.length})

${list.join('\n')}
`);
}
