import type { Lang } from '../i18n/ui';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Headline text from the content files: *words* between stars are set in italic (the only markup allowed). */
export function emphasize(text: string): string {
  return esc(text).replace(/\*(.+?)\*/g, '<em>$1</em>');
}

/** Strips the stars that mark emphasis (for <title> and meta tags). */
export const plain = (text: string) => text.replace(/\*/g, '');

/** Arrow pointing "forward" in the reading direction. */
export const arrow = (lang: Lang) => (lang === 'fa' ? '←' : '→');
export const backArrow = (lang: Lang) => (lang === 'fa' ? '→' : '←');
