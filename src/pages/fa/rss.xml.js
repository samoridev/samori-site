import rss from '@astrojs/rss';
import { posts, postSlug } from '@/lib/content';
import { href } from '@/i18n/ui';

export async function GET(context) {
  const list = await posts('fa');
  return rss({
    title: 'SAMORI — نوشته‌ها',
    description: 'یادداشت‌هایی درباره‌ی ساختن سیستم‌های هوش مصنوعی که کار واقعی انجام می‌دهند.',
    site: context.site,
    items: list.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: href('fa', `/writing/${postSlug(p)}/`),
    })),
    customData: '<language>fa-ir</language>',
  });
}
