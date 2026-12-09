// Site-wide settings. Page copy lives in src/content (editable in the admin panel at /admin/);
// interface words (menus, buttons, form labels) live in src/i18n/ui.ts.

export const SITE = {
  url: 'https://samori.tech',
  name: 'SAMORI',
  city: 'New York',
  // n8n webhooks (workflows "SAMORI · Site chat" and "SAMORI · Site contact" in the engine repo)
  chatEndpoint: 'https://n8n.samori.tech/webhook/samori-chat',
  contactEndpoint: 'https://n8n.samori.tech/webhook/samori-contact',
  // the Persian tech channel run by the content engine
  telegram: { url: 'https://t.me/tech_pulse_fa', handle: '@tech_pulse_fa' },
  postsPerPage: 12,
  homePosts: 3,
  founded: 2026,
};
