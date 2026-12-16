import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const terms = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './docs' }),
  schema: z.object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    tags: z.array(z.string()).default([]),
    /** One-line answer shown on the page. Falls back to description. */
    summary: z.string().optional(),
    /** Used for search engines and link previews. */
    description: z.string(),
  }),
});

export const collections = { terms };
