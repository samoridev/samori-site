import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const url = z.string().regex(/^https?:\/\//, 'must start with http:// or https://');

// A post is one Markdown file in src/content/posts/, named YYYY-MM-DD-<slug>.md.
// The content engine writes the same format; see README-fa.md.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'English letters, digits and dashes only').optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(), // e.g. /images/posts/<slug>.jpg (file in public/images/posts/)
    coverAlt: z.string().optional(),
    source: z.enum(['manual', 'engine']).default('manual'),
    telegram: url.optional(), // link to the same story on the Telegram channel
    sources: z.array(z.object({ title: z.string(), url })).default([]),
    draft: z.boolean().default(false),
  }),
});

// A project is one Markdown file in src/content/projects/.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['live', 'building', 'planned']).default('building'),
    order: z.number().default(100),
    link: url.optional(),
    linkLabel: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, projects };
