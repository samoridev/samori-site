import rss from '@astrojs/rss';
import { publishedPosts } from '../lib/posts';
import { SITE } from '../site.config';

export async function GET(context) {
  const posts = (await publishedPosts()).slice(0, 50);
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    customData: '<language>fa</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
    })),
  });
}
