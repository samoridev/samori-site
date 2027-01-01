// Site-wide settings. Page copy lives in src/content (editable in the admin panel at /admin/);
// interface words (menus, buttons, form labels) live in src/i18n/ui.ts.

export const SITE = {
  url: 'https://samori.tech',
  name: 'SAMORI',
  city: 'New York',
  // the person behind SAMORI, the same name and title as on LinkedIn. Never "Founder" (the owner's rule):
  // the title is always "AI Automation Engineer". Used on home, about, contact, share tags and Google data.
  person: {
    name: 'Morteza Safaeian',
    nameFa: 'مرتضی صفائیان',
    jobTitle: 'AI Automation Engineer',
    jobTitleFa: 'مهندس اتوماسیون هوش مصنوعی',
  },
  // my profiles: footer, about, contact and the Person data for Google (sameAs)
  linkedin: { url: 'https://www.linkedin.com/in/morteza-safaeian/', handle: 'morteza-safaeian' },
  github: { url: 'https://github.com/samoridev', handle: 'samoridev' },
  // the site's own addresses; the server hands them on to n8n (deploy/nginx.conf: /api/…). Never n8n.samori.tech
  // itself here: that name is filtered on many networks in Iran (found 2027-01-01).
  // Workflows "SAMORI · Site chat" and "SAMORI · Site contact" in the engine repo
  chatEndpoint: '/api/chat',
  contactEndpoint: '/api/contact',
  // the free templates' email form (workflow "SAMORI · Site download"): it answers with the file's address
  downloadEndpoint: '/api/download',
  // the two Telegram channels run by the content engine: Persian, and its English edition (since 2026-12-20).
  // The footer shows only the English edition on every page (the owner's choice, 2026-12-27); English pages
  // link only the English one, Persian pages show both in their news parts (components/Follow.astro).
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
