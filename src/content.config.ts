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

// Guides (since 2026-12-31): step-by-step guides from my own systems (kind "guide") and reviews of useful AI agent
// skills from GitHub (kind "skill"). Written by the content engine (049_guides.sql in the engine repo), checked by a
// second model, approved in Telegram. File: guides/{en,fa}/<date>-<slug>.md; a screenshot sits in guides/images/.
// The page shows no link from the article text; the template box and the skill box are the only links.
const guides = defineCollection({
  loader: glob({ pattern: '{en,fa}/**/*.md', base: './src/content/guides', generateId: byPath }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    seo_title: z.string().optional(),
    seo_description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    permalink: slug.optional(),
    kind: z.enum(['guide', 'skill']).default('guide'),
    // "what you will learn", shown in a box above the guide
    learn: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    // a real screenshot (the owner's), never a stock picture
    image: image().optional(),
    imageAlt: z.string().optional(),
    // the free template this guide leads to: a file name of src/content/templates/{en,fa}/
    template: slug.optional(),
    // show the chart of the engine's real numbers (src/data/engine-stats.json)
    chart: z.boolean().default(false),
    // a skill review: the skill and its repository, exactly as GitHub gave them
    skill: z.object({
      name: z.string(),
      repo: z.string(),
      url: link,
      stars: z.number().optional(),
      license: z.string().optional(),
    }).optional(),
    draft: z.boolean().default(false),
  }),
});

// Free templates (since 2026-12-31): a page each, with a form that asks for an email and then gives the file
// (public/downloads/). The form goes to the n8n workflow «SAMORI · Site download».
const templates = defineCollection({
  loader: glob({ pattern: '{en,fa}/*.md', base: './src/content/templates', generateId: byPath }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    seo_title: z.string().optional(),
    seo_description: z.string().optional(),
    // what the visitor gets: the file under public/downloads/ and what kind of file it is
    file: z.string().regex(/^\/downloads\/[a-z0-9.-]+$/, 'a file under public/downloads/'),
    format: z.string(),
    includes: z.array(z.string()).default([]),
    needs: z.array(z.string()).default([]),
    shot: image().optional(),
    shotAlt: z.string().optional(),
    order: z.number().default(100),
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
    // the service's own page, /services/<file name>/ (views/ServiceView.astro; made only when `heading` is there)
    heading: z.string().optional(),
    lead: z.string().optional(),
    signs: z.array(z.string()).default([]),                                      // "you probably need this if"
    run: z.array(z.object({ title: z.string(), text: z.string() })).default([]), // how it works, four steps
    yours: z.string().optional(),            // the part that stays with the client (the one blue block)
    cost: z.string().optional(),             // {cost} becomes my engine's real average per post (data/engine-stats.json)
    needs: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    work: z.string().optional(),             // file name of the project that proves it
    guide: z.string().optional(),            // address name of a guide
    template: z.string().optional(),         // file name of a free template
    seo_title: z.string().optional(),
    seo_description: z.string().optional(),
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

export const collections = { posts, news, guides, templates, work, services, pages };
