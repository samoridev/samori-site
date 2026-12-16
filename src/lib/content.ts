import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'posts'>;
export type News = CollectionEntry<'news'>;
export type Work = CollectionEntry<'work'>;
export type Service = CollectionEntry<'services'>;
export type Page = CollectionEntry<'pages'>;

/** "en/2026-12-09-introducing-samori" -> "en" */
export const langOf = (id: string): Lang => (id.startsWith('fa/') ? 'fa' : 'en');
/** "en/2026-12-09-introducing-samori" -> "2026-12-09-introducing-samori" */
export const fileOf = (id: string) => id.slice(id.indexOf('/') + 1);

/** URL slug of a post: its `permalink` field, else the file name without a leading date. */
export function postSlug(p: Post): string {
  return p.data.permalink ?? fileOf(p.id).replace(/^\d{4}-\d{2}-\d{2}-/, '');
}
export const workSlug = (w: Work) => fileOf(w.id);
export const newsSlug = (n: News): string => n.data.permalink ?? fileOf(n.id).replace(/^\d{4}-\d{2}-\d{2}-/, '');

const live = <T extends { data: { draft: boolean } }>(e: T) => !e.data.draft;

export async function posts(lang: Lang): Promise<Post[]> {
  const all = await getCollection('posts', (p) => langOf(p.id) === lang && live(p));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function news(lang: Lang): Promise<News[]> {
  const all = await getCollection('news', (n) => langOf(n.id) === lang && live(n));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function work(lang: Lang): Promise<Work[]> {
  const all = await getCollection('work', (w) => langOf(w.id) === lang && live(w));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function services(lang: Lang): Promise<Service[]> {
  const all = await getCollection('services', (s) => langOf(s.id) === lang && live(s));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function page(lang: Lang, name: string): Promise<Page> {
  const p = (await getEntry('pages', `${lang}/${name}`)) ?? (await getEntry('pages', `en/${name}`));
  if (!p) throw new Error(`missing page copy: src/content/pages/${lang}/${name}.md`);
  return p;
}

/** The same post in the other language, if it exists (same file name in the other folder). */
export async function translationOf(p: Post): Promise<Post | undefined> {
  const other = langOf(p.id) === 'en' ? 'fa' : 'en';
  const t = await getEntry('posts', `${other}/${fileOf(p.id)}`);
  return t && !t.data.draft ? t : undefined;
}
export async function newsTranslationOf(n: News): Promise<News | undefined> {
  const other = langOf(n.id) === 'en' ? 'fa' : 'en';
  const t = await getEntry('news', `${other}/${fileOf(n.id)}`);
  return t && !t.data.draft ? t : undefined;
}
export async function workTranslationOf(w: Work): Promise<Work | undefined> {
  const other = langOf(w.id) === 'en' ? 'fa' : 'en';
  const t = await getEntry('work', `${other}/${fileOf(w.id)}`);
  return t && !t.data.draft ? t : undefined;
}

export function formatDate(d: Date, lang: Lang): string {
  return lang === 'fa'
    ? new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'long', day: 'numeric' }).format(d)
    : new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(d);
}

export function readingMinutes(text: string, lang: Lang): number {
  const words = text.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / (lang === 'fa' ? 180 : 230)));
}

export const num = (n: number, lang: Lang) => (lang === 'fa' ? n.toLocaleString('fa-IR') : String(n));
