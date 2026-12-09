import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Every post that is not a draft, newest first. */
export async function publishedPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

const dateFmt = new Intl.DateTimeFormat('fa-IR', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'Asia/Tehran',
});

/** 2026-12-09 -> ۱۸ آذر ۱۴۰۵ */
export const faDate = (d: Date) => dateFmt.format(d);

/** 12 -> ۱۲ */
export const faNum = (n: number) => n.toLocaleString('fa-IR');

/** Minutes to read, at about 200 words a minute. */
export function readingMinutes(markdown = ''): number {
  const words = markdown.replace(/[#>*_`[\]()!|-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** A tag as it appears in the address: spaces become underscores, like the channel's hashtags. */
export const tagSlug = (tag: string) => tag.trim().replace(/^#/, '').replace(/\s+/g, '_');
