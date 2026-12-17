// One share picture per page, drawn at build time: /share/hicks-law.png
import { getTerms } from '../../lib/terms';
import { drawShareImage } from '../../lib/shareImage';
import { DISCIPLINES } from '../../data/disciplines';
import { FLAGSHIP_WORLDS } from '../../data/flagshipWorlds';
import { SITE_NAME } from '../../data/site.mjs';

export async function getStaticPaths() {
  const terms = await getTerms();
  const picture = (name, title, line, world) => ({ params: { name }, props: { title, line, world } });

  return [
    picture('home', SITE_NAME, 'The UX glossary you can play with', 'street'),
    picture('tags', 'UX Topics', 'Seven lanes. Follow the question you have', 'street'),
    picture('practice', 'UX Quiz', 'Read what happened. Pick the idea that explains it', 'parrot'),
    ...Object.entries(DISCIPLINES).map(([title, { slug, description }]) =>
      picture(`topic-${slug}`, title, description, slug)
    ),
    ...terms.map(({ slug, title, summary, tags }) =>
      picture(
        slug.slice(1),
        slug === '/design-systems' ? 'Design Systems' : title,
        summary,
        FLAGSHIP_WORLDS[slug] ?? DISCIPLINES[tags[0]].slug
      )
    ),
  ];
}

export async function GET({ props }) {
  return new Response(await drawShareImage(props), { headers: { 'Content-Type': 'image/png' } });
}
