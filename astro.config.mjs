import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// samori.tech: a static site. Every page is built ahead of time; the server only hands out files.
export default defineConfig({
  site: 'https://samori.tech',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
