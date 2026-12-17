import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const terms = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './docs' }),
  schema: z.object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    /** Page title for search results, in the words people type. "| UX Bazaar" is added after it. */
    seoTitle: z.string(),
    tags: z.array(z.string()).default([]),
    /** One-line answer shown on the page. Falls back to description. */
    summary: z.string().optional(),
    /** Used for search engines and link previews. */
    description: z.string(),
    /** Everyday problems this term answers, in a visitor's words. Used by search. */
    situations: z.array(z.string()).default([]),
  }),
});

export const collections = { terms };
