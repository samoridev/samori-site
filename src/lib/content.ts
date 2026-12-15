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
export const serviceSlug = (s: Service) => fileOf(s.id);

/** The drawn icon of a service: its `icon` field, else a guess from the file name. */
export type ServiceIcon = 'automation' | 'content' | 'assistant' | 'visuals' | 'web';
const ICON_BY_FILE: Record<string, ServiceIcon> = {
  automation: 'automation', 'content-engines': 'content', assistants: 'assistant', visuals: 'visuals', 'web-design': 'web',
};
export const serviceIcon = (s: Service): ServiceIcon => s.data.icon ?? ICON_BY_FILE[serviceSlug(s)] ?? 'automation';

/** The picture of a case study: its `visual` field, else a guess from the file name. */
export type CaseVisualKind = 'telegram' | 'phone' | 'browser';
export const workVisual = (w: Work): CaseVisualKind =>
  w.data.visual ?? (/video/.test(workSlug(w)) ? 'phone' : /site|tech|web/.test(workSlug(w)) ? 'browser' : 'telegram');

/** The neighbours of an item in a list (lists are newest first, so "newer" is the one before). */
export function neighbours<T>(list: T[], item: T, same: (a: T, b: T) => boolean): { newer?: T; older?: T } {
  const i = list.findIndex((x) => same(x, item));
  return i < 0 ? {} : { newer: list[i - 1], older: list[i + 1] };
}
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
export async function serviceTranslationOf(s: Service): Promise<Service | undefined> {
  const other = langOf(s.id) === 'en' ? 'fa' : 'en';
  const t = await getEntry('services', `${other}/${fileOf(s.id)}`);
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
/** Two-digit index for labels and lists: 1 -> "01" (Persian digits on Persian pages). */
export const idx = (n: number, lang: Lang) => {
  const s = String(n).padStart(2, '0');
  return lang === 'fa' ? s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]) : s;
};

/** The most used tags of a list, most frequent first (for the filter chips of the news page). */
export function topTags(items: { data: { tags: string[] } }[], max = 6): string[] {
  const count = new Map<string, number>();
  for (const it of items) for (const t of it.data.tags) count.set(t, (count.get(t) ?? 0) + 1);
  return [...count.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, max).map(([t]) => t);
}
