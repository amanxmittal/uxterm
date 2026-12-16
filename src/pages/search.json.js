import { getTerms } from '../lib/terms';

export async function GET() {
  const terms = await getTerms();
  return Response.json(
    terms.map(({ title, slug, summary, tags, example, interview, spec }) => ({
      title,
      slug,
      summary,
      topics: tags.join(' '),
      more: [example, interview, spec?.inCode, spec?.metric].filter(Boolean).join(' '),
    }))
  );
}
