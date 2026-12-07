import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { blogLoader } from './content/loaders/blog';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  blog: defineCollection({
    loader: blogLoader(),
    schema: z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date(),
    }),
  }),
};
