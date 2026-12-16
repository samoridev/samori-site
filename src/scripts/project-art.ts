// The pictures of the projects (redesign-home): a black and white render (src/assets/work/p1-p3.jpg) with the
// project's own words painted on it in the page's language, so even the text inside the picture is English on the
// English page and Persian on the Persian page. p1 gets a phone screen with a post waiting for approval, p3 a
// browser with the SAMORI home page; p2 (the video engine) is left as rendered.
// Two versions of each: A (the picture, "1 / 3", the name and the status) and B (blurred and darkened, with the
// name large in the middle, the summary and "View project"): the roll (src/three/roll.ts) fades from A to B on hover.
import { MARK_PATH_UP } from '../lib/mark';

export type PicKind = 'p1' | 'p2' | 'p3';
export interface ProjectText { title: string; text: string; meta: string; of: string }
export interface PaintWords { newPost: string; approve: string; edit: string; l1: string; l2: string; start: string; view: string }

/** Where the screen is in each render, as fractions of the picture: x, y, width, height. */
const RECT: Partial<Record<PicKind, [number, number, number, number]>> = {
  p1: [0.4083, 0.2013, 0.1833, 0.679],
  p3: [0.2531, 0.3154, 0.4931, 0.502],
};
const TAU = Math.PI * 2;

export const fontsFor = (fa: boolean) => ({
  F: fa ? '"Estedad Variable",Estedad,Tahoma' : '"Hanken Grotesk",sans-serif',
  H: fa ? '900' : '800',
  HF: fa ? '"Estedad Variable",Estedad,Tahoma' : 'Syne,"Arial Black"',
});

/** Waits until the fonts the pictures use are loaded (canvas text does not wait by itself). */
export function fontsReady(fa: boolean): Promise<unknown> {
  const f = document.fonts;
  if (!f) return Promise.resolve();
  return Promise.all(fa
    ? [f.load('900 60px "Estedad Variable"', 'سا'), f.load('600 20px "Estedad Variable"', 'سا')]
    : [f.load('800 60px Syne', 'Sa'), f.load('600 20px "Hanken Grotesk"', 'Sa'), f.load('400 20px "Hanken Grotesk"', 'Sa')]).catch(() => {});
}

const box = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const wrapLines = (c: CanvasRenderingContext2D, t: string, w: number) => {
  const o: string[] = [];
  let l = '';
  for (const x of t.split(' ')) {
    const n = l ? l + ' ' + x : x;
    if (c.measureText(n).width > w && l) { o.push(l); l = x; } else l = n;
  }
  o.push(l);
  return o;
};

/** Paints picture A (and B when `both`) at TW x TH pixels. Returns null until the render has loaded. */
export function paintProject(
  kind: PicKind, im: HTMLImageElement, pic: HTMLImageElement | null, p: ProjectText, u: PaintWords,
  fa: boolean, TW: number, TH: number, both = true,
): { A: HTMLCanvasElement; B?: HTMLCanvasElement } | null {
  if (!im.complete || !im.naturalWidth) return null;
  const { F, H, HF } = fontsFor(fa);
  const A = document.createElement('canvas');
  A.width = TW; A.height = TH;
  const c = A.getContext('2d')!;
  const s = Math.max(TW / im.naturalWidth, TH / im.naturalHeight), iw = im.naturalWidth * s, ih = im.naturalHeight * s;
  const ox = (TW - iw) / 2, oy = (TH - ih) / 2;
  c.drawImage(im, ox, oy, iw, ih);
  c.direction = fa ? 'rtl' : 'ltr';
  const start: CanvasTextAlign = fa ? 'right' : 'left';
  const r = RECT[kind];
  if (r) {
    const x = ox + r[0] * iw, y = oy + r[1] * ih, w = r[2] * iw, h = r[3] * ih, e = x + w, sx = (q: number) => (fa ? e - q : x + q);
    if (kind === 'p1') {
      // a phone: "New post", the picture, a few lines of text, Approve and Edit
      const m = w * 0.09;
      c.fillStyle = '#f0f0ec'; c.textAlign = start; c.font = `600 ${w * 0.085}px ${F}`;
      c.fillText(u.newPost, sx(m), y + h * 0.115);
      const pw = pic?.naturalWidth;
      if (pic && pw) c.drawImage(pic, pw * 0.1, pw * 0.1, pw * 0.64, pw * 0.56, x + m, y + h * 0.15, w - 2 * m, h * 0.275);
      for (const [q, l] of [[0.46, 0.95], [0.505, 0.82], [0.54, 0.9], [0.575, 0.5]]) {
        c.fillStyle = q < 0.47 ? '#f0f0ec' : '#85858a';
        const lw = (w - 2 * m) * l;
        box(c, fa ? e - m - lw : x + m, y + h * q, lw, h * (q < 0.47 ? 0.018 : 0.011), 3);
      }
      c.textAlign = 'center'; c.fillStyle = '#e2331f';
      box(c, x + m, y + h * 0.68, w - 2 * m, h * 0.105, w * 0.06);
      c.fillStyle = '#fff'; c.font = `600 ${w * 0.088}px ${F}`; c.textBaseline = 'middle';
      c.fillText(u.approve, x + w / 2, y + h * 0.735);
      c.strokeStyle = '#85858a'; c.lineWidth = 2; c.beginPath(); c.roundRect(x + m, y + h * 0.81, w - 2 * m, h * 0.105, w * 0.06); c.stroke();
      c.fillText(u.edit, x + w / 2, y + h * 0.865);
      c.textBaseline = 'alphabetic';
    } else {
      // a browser: the SAMORI home page with its two lines, a button and the mark
      c.fillStyle = '#f0f0ec'; box(c, x, y, w, h, 6);
      c.fillStyle = '#c9c9c3'; c.fillRect(x, y, w, h * 0.09);
      for (let q = 0; q < 3; q++) { c.fillStyle = '#77776f'; c.beginPath(); c.arc((fa ? e - 16 - q * 15 : x + 16 + q * 15), y + h * 0.045, 4, 0, TAU); c.fill(); }
      c.fillStyle = '#0e0e10'; c.textAlign = start; c.font = `${H} ${w * 0.079}px ${HF}`;
      c.fillText(u.l1, sx(w * 0.055), y + h * 0.36);
      c.fillText(u.l2, sx(w * 0.055), y + h * 0.36 + w * (fa ? 0.115 : 0.092));
      c.fillStyle = '#a3a39c';
      for (const [q, l] of [[0.6, 0.36], [0.65, 0.3]]) box(c, fa ? e - w * 0.055 - w * l : x + w * 0.055, y + h * q, w * l, h * 0.018, 3);
      c.fillStyle = '#0e0e10'; c.font = `600 ${w * 0.028}px ${F}`;
      const bw = c.measureText(u.start).width + w * 0.06, bx = fa ? e - w * 0.055 - bw : x + w * 0.055;
      box(c, bx, y + h * 0.75, bw, h * 0.115, h * 0.06);
      c.fillStyle = '#f0f0ec'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(u.start, bx + bw / 2, y + h * 0.812);
      c.textBaseline = 'alphabetic';
      c.save(); c.translate(fa ? x + w * 0.2 : x + w * 0.8, y + h * 0.74); c.scale(w * 0.072, -w * 0.072);
      c.fillStyle = '#0e0e10'; c.fill(new Path2D(MARK_PATH_UP)); c.restore();
    }
  }
  let B: HTMLCanvasElement | undefined;
  let b: CanvasRenderingContext2D | undefined;
  if (both) {
    // B: a very small copy scaled back up is a cheap, strong blur
    B = document.createElement('canvas');
    B.width = TW; B.height = TH;
    b = B.getContext('2d')!;
    const ti = document.createElement('canvas');
    ti.width = 36; ti.height = Math.round((36 * TH) / TW);
    const tc = ti.getContext('2d')!;
    tc.imageSmoothingQuality = 'high'; tc.drawImage(A, 0, 0, ti.width, ti.height);
    b.imageSmoothingQuality = 'high'; b.drawImage(ti, 0, 0, TW, TH);
    b.fillStyle = '#08080ab8'; b.fillRect(0, 0, TW, TH);
  }
  const M = Math.round(Math.min(TW, TH) * 0.065), fs = Math.round(TW * 0.0215 + 6);
  for (const x of b ? [c, b] : [c]) {
    x.direction = fa ? 'rtl' : 'ltr'; x.fillStyle = '#f0f0ec'; x.font = `600 ${fs}px ${F}`; x.textAlign = start;
    const a = fa ? TW - M : M, z = fa ? M : TW - M;
    x.fillText(p.of, a, M + fs);
    x.textAlign = fa ? 'left' : 'right';
    if (x === b) x.fillText(u.view, z, M + fs);
    x.fillText(p.meta, z, TH - M);
    if (x === c) { x.textAlign = start; x.fillText(p.title, a, TH - M); }
  }
  if (b) {
    const narrow = TW < 1000;
    b.textAlign = 'center'; b.fillStyle = '#f0f0ec';
    let big = TW * (narrow ? 0.1 : 0.088);
    b.font = `${H} ${big}px ${HF}`;
    const tt = fa ? p.title : p.title.toUpperCase(), lw = b.measureText(tt).width;
    if (lw > TW * 0.8) { big *= (TW * 0.8) / lw; b.font = `${H} ${big}px ${HF}`; }
    b.fillText(tt, TW / 2, TH * 0.47);
    b.font = `400 ${TW * (narrow ? 0.04 : 0.0255)}px ${F}`;
    wrapLines(b, p.text, TW * (narrow ? 0.74 : 0.5)).forEach((l, i) =>
      b!.fillText(l, TW / 2, TH * 0.47 + TW * (narrow ? 0.085 : 0.062) + i * TW * (narrow ? 0.062 : 0.04) * (fa ? 1.2 : 1)));
  }
  return { A, B };
}
