import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every collection keeps one folder per language: en/ and fa/. A translation has the same file name in
// the other folder (this is also how the admin panel at /admin/ stores them). Entry id = "en/<file name>".
const byPath = ({ entry }: { entry: string }) => entry.replace(/\.mdx?$/, '');
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'lowercase latin letters, digits and dashes');
// Every link field: an absolute http(s) address. z.string().url() alone also takes javascript: and data:,
// which would run script on samori.tech when clicked (security review 2026-12-31): the build stops instead.
const link = z.string().url().refine((u) => /^https?:\/\//i.test(u), 'an absolute http(s) address');

const posts = defineCollection({
  loader: glob({ pattern: '{en,fa}/**/*.md', base: './src/content/posts', generateId: byPath }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    seo_title: z.string().optional(),       // <title> for Google only; the page shows `title`
    seo_description: z.string().optional(), // meta description for Google only
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // URL part of the post (latin); default: the file name without its date
    permalink: slug.optional(),
    tags: z.array(z.string()).default([]),
    // an image under public/ (the admin panel uploads to /media/); never a news-agency photo
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    source: z.enum(['manual', 'engine']).default('manual'),
    telegram: link.optional(),
    sources: z.array(z.object({ title: z.string(), url: link })).default([]),
    draft: z.boolean().default(false),
  }),
});

// News written by the content engine from the stories of the Telegram channel (approved in Telegram first).
// File: news/{en,fa}/<date>-<slug>.md; the picture (if any) sits in news/images/ and both languages share it.
const news = defineCollection({
  loader: glob({ pattern: '{en,fa}/**/*.md', base: './src/content/news', generateId: byPath }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    permalink: slug.optional(),
    // the key points, shown in a box above the article
    summary: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    // only our own pictures (AI-made or the owner's), never a news-agency photo
    image: image().optional(),
    imageAlt: z.string().optional(),
    source: z.object({ name: z.string(), url: link }).optional(),
    telegram: link.optional(),
    draft: z.boolean().default(false),
  }),
});

// Projects. `repo` is the public GitHub repository (if any). `shots` are real screenshots of the project, kept in
// work/images/ and shared by both languages; they show on the project page and the first one on the work list.
const work = defineCollection({
  loader: glob({ pattern: '{en,fa}/**/*.md', base: './src/content/work', generateId: byPath }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    seo_title: z.string().optional(),       // <title> for Google only; the page shows `title`
    seo_description: z.string().optional(), // meta description for Google only
    status: z.enum(['live', 'building', 'planned']),
    year: z.coerce.string(),
    role: z.string().optional(),
    stack: z.array(z.string()).default([]),
    order: z.number().default(100),
    link: link.optional(),
    linkLabel: z.string().optional(),
    repo: link.optional(),
    shots: z.array(z.object({ image: image(), alt: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '{en,fa}/**/*.md', base: './src/content/services', generateId: byPath }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    includes: z.array(z.string()).default([]),
    order: z.number().default(100),
    cta: z.string().optional(),              // a button under the service, e.g. "استعلام قیمت"
    topic: z.string().optional(),            // the contact form topic that button picks (a key of UI.form.topics)
    draft: z.boolean().default(false),
  }),
});

// Copy of the fixed pages (home, services, work, writing, about, contact).
const pages = defineCollection({
  loader: glob({ pattern: '{en,fa}/*.md', base: './src/content/pages', generateId: byPath }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    seo_title: z.string().optional(),       // <title> for Google only; the page shows `title`
    seo_description: z.string().optional(), // meta description for Google only
    heading: z.string(),
    intro: z.string().optional(),
    now: z.string().optional(),
    cta: z.object({ title: z.string(), text: z.string().optional(), button: z.string() }).optional(),
    steps: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    principles: z.array(z.string()).default([]),
    // about page: what I am working on now (a dated list), and the tools I build with, by group
    nowDate: z.coerce.date().optional(),
    nowList: z.array(z.string()).default([]),
    tools: z.array(z.object({ title: z.string(), items: z.array(z.string()) })).default([]),
  }),
});

export const collections = { posts, news, work, services, pages };
