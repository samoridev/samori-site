// RSS: the writing notes and the guides (since 2026-12-31), newest first.
import rss from '@astrojs/rss';
import { posts, postSlug, guides, guideSlug } from '@/lib/content';
import { href } from '@/i18n/ui';

export async function GET(context) {
  const notes = (await posts('en')).map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: href('en', `/writing/${postSlug(p)}/`) }));
  const steps = (await guides('en')).map((g) => ({ title: g.data.title, description: g.data.description, pubDate: g.data.date, link: href('en', `/guides/${guideSlug(g)}/`) }));
  return rss({
    title: 'SAMORI — Writing and guides',
    description: 'Notes and step-by-step guides on building AI systems that do real work.',
    site: context.site,
    items: [...notes, ...steps].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
    customData: '<language>en-us</language>',
  });
}
