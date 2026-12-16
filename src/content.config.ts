import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const terms = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './docs' }),
  schema: z.object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    tags: z.array(z.string()).default([]),
    description: z.string(),
  }),
});

export const collections = { terms };
