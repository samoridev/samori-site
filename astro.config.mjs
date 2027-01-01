import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Sitemap dates (<lastmod>): the `updated` or `date` of every news story, guide and post, read from its Markdown file,
// so Google sees what is new. The URL rule is the one in src/lib/content.ts: `permalink`, else the file name
// without its leading date.
const lastmods = new Map();
for (const [dir, section] of [['news', 'news'], ['guides', 'guides'], ['posts', 'writing']]) {
  for (const lang of ['en', 'fa']) {
    let files = [];
    try { files = readdirSync(`./src/content/${dir}/${lang}`).filter((f) => f.endsWith('.md')); } catch { continue; }
    for (const f of files) {
      const head = readFileSync(`./src/content/${dir}/${lang}/${f}`, 'utf8').split(/^---\s*$/m)[1] ?? '';
      const field = (k) => head.match(new RegExp(`^${k}:\\s*["']?([^"'\\n]+)`, 'm'))?.[1]?.trim();
      const when = new Date(field('updated') ?? field('date') ?? '');
      if (Number.isNaN(when.getTime())) continue;
      const slug = field('permalink') ?? f.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
      lastmods.set(`https://samori.tech${lang === 'fa' ? '/fa' : ''}/${section}/${slug}/`, when.toISOString());
    }
  }
}


// Headings and list items on the site carry no emoji. The engine writes some with one at either end (its Telegram habit);
// they are taken off here, so the files of the engine stay as they are.
const E = '[\\p{Extended_Pictographic}\\uFE0F\\u200D]+';
const START = new RegExp(`^\\s*${E}\\s*`, 'u'), END = new RegExp(`\\s*${E}\\s*$`, 'u');
const trim = (parts, ctx) => {
  const first = parts?.[0], last = parts?.at(-1);
  const cut = (node, was, now) => { if (now !== was) ctx.setProperty(node, 'value', now); };
  if (first && first === last && first.type === 'text') return cut(first, first.value, first.value.replace(START, '').replace(END, ''));
  if (first?.type === 'text') cut(first, first.value, first.value.replace(START, ''));
  if (last?.type === 'text') cut(last, last.value, last.value.replace(END, ''));
};
const noEmoji = {
  name: 'no-emoji-in-headings-and-lists',
  heading: (node, ctx) => trim(node.children, ctx),
  listItem: (node, ctx) => trim(node.children[0]?.type === 'paragraph' ? node.children[0].children : undefined, ctx),
};

// Code in guides: the highlighter writes colours as style="…", which the server's security rule blocks, so the code had
// no colours at all. Here each colour becomes a class; the colours themselves are in src/styles/pages.css (.tok-…).
const TOKENS = { '#D73A49': 'tok-key', '#032F62': 'tok-text', '#6A737D': 'tok-note', '#005CC5': 'tok-value', '#6F42C1': 'tok-name', '#E36209': 'tok-value', '#22863A': 'tok-name' };
const colourClasses = {
  name: 'colour-classes',
  pre: (node) => { delete node.properties.style; },
  span: (node) => {
    const colour = String(node.properties.style ?? '').match(/color:\s*(#[0-9a-f]{6})/i)?.[1]?.toUpperCase();
    delete node.properties.style;
    if (TOKENS[colour]) node.properties.class = TOKENS[colour];
  },
};

// samori.tech: a static site. Every page is built ahead of time; the server only hands out files.
// English lives at /, Persian at /fa/ (routes are plain files under src/pages and src/pages/fa).
export default defineConfig({
  site: 'https://samori.tech',
  trailingSlash: 'ignore',
  markdown: { processor: satteri({ mdastPlugins: [noEmoji] }), shikiConfig: { theme: 'github-light', transformers: [colourClasses] } },
  // the video engine is not ready, so its page is a hidden draft (src/content/work/*/video-engine.md);
  // old links go to the project list. Remove these two lines when the page comes back.
  redirects: {
    '/work/video-engine': '/work/',
    '/fa/work/video-engine': '/fa/work/',
  },
  build: {
    format: 'directory',
    // no inline <style>: the server sends a strict Content-Security-Policy (deploy/nginx.conf)
    inlineStylesheets: 'never',
  },
  // cssTarget: without it the CSS minifier folds `animation-timeline` into the `animation` shorthand, which no browser reads,
  // and every scroll effect of the site is silently off (found 2027-01-01)
  vite: { build: { assetsInlineLimit: 0, cssTarget: ['chrome115', 'safari16.4', 'firefox115'] } },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin/'),
      serialize: (item) => (lastmods.has(item.url) ? { ...item, lastmod: lastmods.get(item.url) } : item),
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', fa: 'fa-IR' } },
    }),
  ],
});
