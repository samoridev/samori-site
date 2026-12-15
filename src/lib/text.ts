import type { Lang } from '../i18n/ui';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Headline text from the content files: *words* between stars are set in italic (the only markup allowed). */
export function emphasize(text: string): string {
  return esc(text).replace(/\*(.+?)\*/g, '<em>$1</em>');
}

/** Strips the stars that mark emphasis (for <title> and meta tags). */
export const plain = (text: string) => text.replace(/\*/g, '');


/** A year as text: "2026", or "۲۰۲۶" on Persian pages (no thousands separator). */
export const yearText = (y: string | number, lang: Lang) =>
  lang === 'fa' ? String(y).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]) : String(y);
