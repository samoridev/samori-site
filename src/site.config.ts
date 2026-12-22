// Site-wide settings. Page copy lives in src/content (editable in the admin panel at /admin/);
// interface words (menus, buttons, form labels) live in src/i18n/ui.ts.

export const SITE = {
  url: 'https://samori.tech',
  name: 'SAMORI',
  city: 'New York',
  // n8n webhooks (workflows "SAMORI · Site chat" and "SAMORI · Site contact" in the engine repo)
  chatEndpoint: 'https://n8n.samori.tech/webhook/samori-chat',
  contactEndpoint: 'https://n8n.samori.tech/webhook/samori-contact',
  // the two Telegram channels run by the content engine: Persian, and its English edition (since 2026-12-20).
  // Pages show the channel of their own language first (components/Follow.astro, components/SiteFooter.astro).
  telegram: { url: 'https://t.me/tech_pulse_fa', handle: '@tech_pulse_fa' },
  telegramEn: { url: 'https://t.me/tech_pulse_en', handle: '@tech_pulse_en' },
  // ways to reach me, shown on the contact page and in the footer
  email: 'samoridev@gmail.com',
  support: { url: 'https://t.me/SAMORIDEV_SUPPORTBOT', handle: '@SAMORIDEV_SUPPORTBOT' },
  // me on Telegram: where the site assistant sends people it cannot help
  owner: { url: 'https://t.me/samoridev', handle: '@samoridev' },
  postsPerPage: 12,
  homePosts: 3,
  founded: 2026,
};
