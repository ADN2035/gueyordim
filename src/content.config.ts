import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // dernière partie de l'adresse : /2021/07/08/<adresse>/. Ne change plus une fois l'article publié.
    adresse: z.string(),
    categories: z.array(z.enum(['astuces-pour-lecole', 'efficacite-personnelle', 'intelligence', 'orientation', 'theorie-de-lapprentissage', 'uncategorized'])).min(1),
    etiquettes: z.array(z.enum(['ikigai', 'nouvel-an', 'objectifs', 'resolution', 'systeme'])).default([]),
    image: z.string().optional(),
  }),
});

export const collections = { articles };
