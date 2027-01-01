// Share cards: the picture a link shows when it is sent on Telegram, LinkedIn, X or WhatsApp (og:image, 1200×630).
// They are made at build time with sharp (it comes with Astro), from the page's own words, in design 9's dark band
// (#101010 with faint vertical lines and a pale light in the corner): the logo, the page heading, the section name and
// samori.tech. No blue: on this site blue only means "a person decides here".
// - Which pages get one: shareCards(). Every page without a picture of its own; news with a photo keep the photo,
//   and a writing post keeps its cover. Paged lists (/news/page/2/) and the 404 page use public/og-default.png.
// - Address: src/pages/og/[...card].png.ts makes /og/en/home.png, /og/fa/work/content-engine.png and so on;
//   layouts/Site.astro asks cardFor(lang, path) for the og:image of each page.
// - Fonts: the TTF files in src/assets/share-fonts (Estedad for Persian, Familjen Grotesk for English; both OFL; the
//   site uses Inter since design 9, close enough at this size).
//   The site itself uses the woff2 files of @fontsource, which sharp cannot read.
import path from 'node:path';
import sharp from 'sharp';
import { bare } from '../i18n/home';
import { UI, type Lang } from '../i18n/ui';
import { fileOf, news, newsSlug, page, posts, postSlug, services, work, workSlug } from './content';

export interface Card { lang: Lang; path: string; title: string; kicker: string }

const W = 1200;
const H = 630;
const PAD = 80;
const COLOR = { text: '#ffffff', soft: '#b5bdc9' };
const FONT = {
  en: { file: 'FamiljenGrotesk-wght.ttf', title: 'Familjen Grotesk SemiBold', small: 'Familjen Grotesk Medium', sizes: [78, 68, 60, 52, 46] },
  fa: { file: 'Estedad-wght.ttf', title: 'Estedad Bold', small: 'Estedad Medium', sizes: [64, 56, 50, 44, 40] },
} as const;

/** "en/home", "fa/work/content-engine": the card's address without /og/ and .png */
const keyOf = (lang: Lang, p: string) => `${lang}/${p === '/' ? 'home' : p.replace(/^\/+|\/+$/g, '')}`;
export const cardKey = (c: Card) => keyOf(c.lang, c.path);

let list: Promise<Card[]> | undefined;
export function shareCards(): Promise<Card[]> {
  list ??= (async () => {
    const out: Card[] = [];
    for (const lang of ['en', 'fa'] as const) {
      const nav = UI[lang].nav;
      const home = (await page(lang, 'home')).data;
      out.push({ lang, path: '/', title: bare(home.heading), kicker: home.title.replace(/^SAMORI\s*[—–-]\s*/, '') });
      const sections = [['services', nav.services], ['work', nav.work], ['news', nav.news], ['writing', nav.writing], ['about', nav.about], ['contact', nav.contact]] as const;
      for (const [name, label] of sections) out.push({ lang, path: `/${name}/`, title: bare((await page(lang, name)).data.heading), kicker: label });
      for (const s of await services(lang)) if (s.data.heading) out.push({ lang, path: `/services/${fileOf(s.id)}/`, title: s.data.heading, kicker: nav.services });
      for (const w of await work(lang)) out.push({ lang, path: `/work/${workSlug(w)}/`, title: w.data.title, kicker: nav.work });
      for (const p of await posts(lang)) if (!p.data.cover) out.push({ lang, path: `/writing/${postSlug(p)}/`, title: p.data.title, kicker: nav.writing });
      for (const n of await news(lang)) if (!n.data.image) out.push({ lang, path: `/news/${newsSlug(n)}/`, title: n.data.title, kicker: nav.news });
    }
    return out;
  })();
  return list;
}

/** The share card of a page, or undefined when the page has none (then Site.astro uses /og-default.png). */
export async function cardFor(lang: Lang, p: string): Promise<string | undefined> {
  const k = keyOf(lang, p);
  return (await shareCards()).some((c) => cardKey(c) === k) ? `/og/${k}.png` : undefined;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fontFile = (f: string) => path.join(process.cwd(), 'src/assets/share-fonts', f);

/** One block of text as a transparent PNG; Pango joins the Persian letters and orders mixed-direction text. */
async function words(s: string, lang: Lang, font: string, size: number, color: string, width: number, spacing?: number) {
  const buf = await sharp({
    text: { text: `<span foreground="${color}">${esc(s)}</span>`, font: `${font} ${size}`, fontfile: fontFile(FONT[lang].file),
            rgba: true, width, wrap: 'word', rtl: lang === 'fa', ...(spacing ? { spacing } : {}) },
  }).png().toBuffer();
  const m = await sharp(buf).metadata();
  return { input: buf, w: m.width ?? 0, h: m.height ?? 0 };
}

function ground(lang: Lang) {
  const glow = lang === 'fa' ? 0.15 : 0.85;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <pattern id="l" width="12" height="${H}" patternUnits="userSpaceOnUse"><rect width="1" height="${H}" fill="#ffffff" fill-opacity=".035"/></pattern>
    <radialGradient id="r" cx="${glow}" cy=".02" r=".7"><stop offset="0" stop-color="#dfe6f2" stop-opacity=".16"/><stop offset="1" stop-color="#dfe6f2" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#101010"/>
  <rect width="${W}" height="${H}" fill="url(#l)"/>
  <rect width="${W}" height="${H}" fill="url(#r)"/>
  <rect x="${PAD}" y="${H - 118}" width="${W - 2 * PAD}" height="2" fill="${COLOR.soft}" fill-opacity=".28"/>
</svg>`);
}

let logo: Promise<{ input: Buffer; w: number; h: number }> | undefined;
function brand() {
  logo ??= (async () => {
    const input = await sharp(path.join(process.cwd(), 'public/brand/logo-white.png')).resize({ height: 66 }).png().toBuffer();
    const m = await sharp(input).metadata();
    return { input, w: m.width ?? 0, h: m.height ?? 0 };
  })();
  return logo;
}

/** The PNG of one card. */
export async function renderCard(c: Card): Promise<Buffer> {
  const f = FONT[c.lang];
  const rtl = c.lang === 'fa';
  const at = (w: number) => (rtl ? W - PAD - w : PAD); // the start edge of the language
  const end = (w: number) => (rtl ? PAD : W - PAD - w);
  // the heading: the largest size that fits in four lines above the rule
  let title = await words(c.title, c.lang, f.title, f.sizes[0], COLOR.text, W - 2 * PAD - 40, rtl ? 6 : undefined);
  for (const size of f.sizes.slice(1)) {
    if (title.h <= 300) break;
    title = await words(c.title, c.lang, f.title, size, COLOR.text, W - 2 * PAD - 40, rtl ? 6 : undefined);
  }
  // the section name stays on one line: a long one gets a little smaller
  let kicker = await words(c.kicker, c.lang, f.small, rtl ? 26 : 28, COLOR.soft, 820);
  for (const size of rtl ? [23, 20] : [25, 22]) {
    if (kicker.h <= (rtl ? 52 : 40)) break;
    kicker = await words(c.kicker, c.lang, f.small, size, COLOR.soft, 820);
  }
  const domain = await words('samori.tech', 'en', FONT.en.small, 28, COLOR.soft, 300);
  const mark = await brand();
  const line = H - 118;
  return sharp(ground(c.lang))
    .composite([
      { input: mark.input, left: at(mark.w), top: 64 },
      { input: title.input, left: at(title.w), top: Math.max(150, line - 42 - title.h) },
      { input: kicker.input, left: at(kicker.w), top: line + 34 },
      { input: domain.input, left: end(domain.w), top: line + 34 },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer();
}
