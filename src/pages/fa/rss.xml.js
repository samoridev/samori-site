// RSS: the writing notes and the guides (since 2026-12-31), newest first.
import rss from '@astrojs/rss';
import { posts, postSlug, guides, guideSlug } from '@/lib/content';
import { href } from '@/i18n/ui';

export async function GET(context) {
  const notes = (await posts('fa')).map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: href('fa', `/writing/${postSlug(p)}/`) }));
  const steps = (await guides('fa')).map((g) => ({ title: g.data.title, description: g.data.description, pubDate: g.data.date, link: href('fa', `/guides/${guideSlug(g)}/`) }));
  return rss({
    title: 'SAMORI — نوشته‌ها و آموزش‌ها',
    description: 'یادداشت‌ها و آموزش‌های قدم‌به‌قدم درباره‌ی ساختن سیستم‌های هوش مصنوعی که کار واقعی انجام می‌دهند.',
    site: context.site,
    items: [...notes, ...steps].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
    customData: '<language>fa-ir</language>',
  });
}
