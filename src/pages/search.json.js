import { getTerms } from '../lib/terms';

export async function GET() {
  const terms = await getTerms();
  return Response.json(
    terms.map(({ title, slug, summary, tags, situations, example, interview, spec }) => ({
      title,
      slug,
      summary,
      situations,
      topics: tags.join(' '),
      more: [example, interview, spec?.inCode, spec?.metric].filter(Boolean).join(' '),
    }))
  );
}
