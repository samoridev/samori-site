import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// samori.tech: a static site. Every page is built ahead of time; the server only hands out files.
// English lives at /, Persian at /fa/ (routes are plain files under src/pages and src/pages/fa).
export default defineConfig({
  site: 'https://samori.tech',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    // no inline <style>: the server sends a strict Content-Security-Policy (deploy/nginx.conf)
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
      // the one big file is three.js (about 147 KB gzip): the live 3D of the home page, fetched only on
      // capable desktops after the page has loaded; every other visitor sees still pictures
      chunkSizeWarningLimit: 650,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin/'),
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', fa: 'fa-IR' } },
    }),
  ],
});
