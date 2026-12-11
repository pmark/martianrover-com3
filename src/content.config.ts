import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { productSlugs } from './data/products';

/*
  Release notes: one Markdown file per release in src/content/releases.
  Short and user-facing: what changed in this version and why it matters.
  Process notes and essays belong in Field Notes instead.
*/
const releases = defineCollection({
	loader: glob({ base: './src/content/releases', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		product: z.enum(productSlugs),
		version: z.string().optional(),
		summary: z.string(),
		/** done = shipped to everyone; working = beta or rolling out. */
		status: z.enum(['done', 'working']).default('done'),
		draft: z.boolean().default(false),
	}),
});

export const collections = { releases };
