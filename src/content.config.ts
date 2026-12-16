import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every collection keeps one folder per language: en/ and fa/. A translation has the same file name in
// the other folder (this is also how the admin panel at /admin/ stores them). Entry id = "en/<file name>".
const byPath = ({ entry }: { entry: string }) => entry.replace(/\.mdx?$/, '');
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'lowercase latin letters, digits and dashes');

const posts = defineCollection({
  loader: glob({ pattern: '{en,fa}/**/*.md', base: './src/content/posts', generateId: byPath }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // URL part of the post (latin); default: the file name without its date
    permalink: slug.optional(),
    tags: z.array(z.string()).default([]),
    // an image under public/ (the admin panel uploads to /media/); never a news-agency photo
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    source: z.enum(['manual', 'engine']).default('manual'),
    telegram: z.string().url().optional(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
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
    source: z.object({ name: z.string(), url: z.string().url() }).optional(),
    telegram: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: '{en,fa}/**/*.md', base: './src/content/work', generateId: byPath }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['live', 'building', 'planned']),
    year: z.coerce.string(),
    role: z.string().optional(),
    stack: z.array(z.string()).default([]),
    order: z.number().default(100),
    link: z.string().url().optional(),
    linkLabel: z.string().optional(),
    // redesign 4: the case-study card. A short kind ("Content system"), the three lines of the case
    // (outcome only when it is verified), and which picture to draw: a Telegram card, a phone or a browser.
    category: z.string().optional(),
    challenge: z.string().optional(),
    solution: z.string().optional(),
    outcome: z.string().optional(),
    visual: z.enum(['telegram', 'phone', 'browser']).optional(),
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
    // the drawn icon of the service (src/components/Icon.astro); default: chosen from the file name
    icon: z.enum(['automation', 'content', 'assistant', 'visuals', 'web']).optional(),
    emoji: z.string().optional(),            // kept for old files; no longer shown (redesign 4 uses drawn icons)
    cta: z.string().optional(),              // the button text of the service, e.g. "Get a quote"
    topic: z.string().optional(),            // the contact form topic that button picks (a key of UI.form.topics)
    related: z.array(slug).default([]),      // file names of projects (work) that show this service in practice
    draft: z.boolean().default(false),
  }),
});

// Copy of the fixed pages (home, services, work, writing, news, about, contact). Words between *stars* in a
// heading are set in italic. The services page's `steps` are the five stages of the process (shown on home too).
const pages = defineCollection({
  loader: glob({ pattern: '{en,fa}/*.md', base: './src/content/pages', generateId: byPath }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heading: z.string(),
    intro: z.string().optional(),
    // one large sentence under the first screen (home: what SAMORI does; about: the belief behind it)
    statement: z.string().optional(),
    now: z.string().optional(),
    cta: z.object({ title: z.string(), text: z.string().optional(), button: z.string() }).optional(),
    steps: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    principles: z.array(z.string()).default([]),
    // home page only (redesign-home, 2026-12-16). `heading` is the hero's first caption; `lines` are the next two
    // captions, shown while the 3D mark opens and closes on scroll. `tagline` is the small sentence at the bottom
    // of the hero; `story` the two paragraphs beside the figures; `rules` the rows under "You stay in charge";
    // `tools` the dark section: its sentence, the floating labels and the words of the moving strip.
    lines: z.array(z.string()).default([]),
    tagline: z.string().optional(),
    story: z.array(z.string()).default([]),
    rulesTitle: z.string().optional(),
    rules: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    tools: z.object({
      text: z.string(),
      chips: z.array(z.string()).default([]),
      belt: z.array(z.string()).default([]),
    }).optional(),
  }),
});

export const collections = { posts, news, work, services, pages };
