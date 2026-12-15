// The search list of the news page: one entry per story, newest first. Served as /news/index.json and
// /fa/news/index.json (see src/pages/**/news/index.json.ts); a few KB, loaded only when someone searches.
import { href, type Lang } from '../i18n/ui';
import { formatDate, news, newsSlug } from './content';

export async function newsIndex(lang: Lang): Promise<Response> {
  const items = (await news(lang)).map((n) => ({
    title: n.data.title,
    description: n.data.description,
    url: href(lang, `/news/${newsSlug(n)}/`),
    date: formatDate(n.data.date, lang),
    tags: n.data.tags,
  }));
  return new Response(JSON.stringify({ items }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
