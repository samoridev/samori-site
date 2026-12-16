// The motion of the home page (redesign-home, 2026-12-16), ported from samori-redesign/reference/index.html.
// Loaded by src/views/Home.astro only. One animation loop draws only the sections that are on screen; the browser
// pauses it when the tab is hidden. Everything here only adds motion: without script the page reads the same.
// - headings with class `rise` come up letter by letter (Persian: whole words, never split into letters);
// - hero: a second, inverted copy of the first screen (`.layer.alt`) is shown only through a torn black blob that
//   follows the pointer; the 3D mark (src/three/hero-mark.ts, three.js fetched on its own) turns and opens while
//   the hero is pinned, and the caption changes three times; a still picture stays without WebGL;
// - about: the statement fills in word by word; process: on narrow screens the step in the middle fills its number;
// - tools: the labels float, the strip of words moves (the other way in Persian) and speeds up with scrolling;
// - menu: a link to a section of this page closes a black three-panel curtain with the section's name, jumps,
//   then opens; the language switch plays the same curtain before it leaves.
// The service cards (ServiceCards.astro) and the project roll (ProjectRoll.astro) have their own scripts.
// The CSP allows no style attributes in HTML: changing values are set through the CSSOM (element.style).
import type { HeroMark } from '../../three/hero-mark';

const $ = <E extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<E>(s);
const $$ = <E extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<E>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fa = document.documentElement.lang === 'fa';
const TAU = Math.PI * 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const vis = (b: DOMRect) => b.bottom > 0 && b.top < innerHeight;
const el = (tag: string, cls?: string) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };

/* ---------- headings that rise ---------- */
const seen = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.remove('wait'); seen.unobserve(e.target); }
}), { threshold: 0.2 });
for (const h of $$('.rise')) {
  const text = (h.textContent ?? '').trim().replace(/\s+/g, ' ');
  if (!text) continue;
  h.setAttribute('aria-label', text);
  h.textContent = '';
  let i = 0;
  text.split(' ').forEach((w, n) => {
    if (n) h.append(' ');
    const wd = el('span', 'wd');
    wd.setAttribute('aria-hidden', 'true');
    for (const c of fa ? [w] : [...w]) {
      const ch = el('span', 'ch');
      ch.textContent = c;
      ch.style.setProperty('--i', String(fa ? 4 * i++ : i++));
      wd.append(ch);
    }
    h.append(wd);
  });
  if (!calm && h.getBoundingClientRect().top > innerHeight) h.classList.add('wait');
  seen.observe(h);
}

/* ---------- hero ---------- */
const hero = $('[data-hero]');
const stage = hero ? $('.stage', hero) : null;
const front = stage ? $('.layer.front', stage) : null;
let alt: HTMLElement | null = null;
let caps: HTMLElement[] = [];
let cap = 0;
const lines: string[] = hero ? JSON.parse(hero.dataset.lines || '[]') : [];
let mark: HeroMark | null = null;
let born = 0;

if (stage && front) {
  // the inverted copy: no second h1, no ids, nothing to focus, no still picture
  alt = front.cloneNode(true) as HTMLElement;
  alt.className = 'layer alt';
  alt.setAttribute('aria-hidden', 'true');
  alt.inert = true;
  $$('[id]', alt).forEach((e) => e.removeAttribute('id'));
  $$('.hero-still', alt).forEach((e) => e.remove());
  const h1 = $('h1', alt);
  if (h1) { const d = el('div', h1.className); d.innerHTML = h1.innerHTML; h1.replaceWith(d); }
  stage.append(alt);
  caps = $$('.cap', stage);
}

const canGL = (() => {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
})();

async function startMark() {
  if (!stage || !front || !alt || mark || !canGL) return;
  try {
    const { createHeroMark } = await import('../../three/hero-mark');
    $$('canvas', stage).forEach((c) => { c.hidden = false; });
    mark = createHeroMark(stage, front, alt, calm);
    born = performance.now();
    stage.classList.add('live');
    document.fonts?.ready.then(() => mark?.size());
  } catch (err) {
    console.error(err);
    mark = null;
    $$('canvas', stage).forEach((c) => { c.hidden = true; });
    stage.classList.remove('live');
  }
}
startMark();
addEventListener('resize', () => mark?.size());
// free the GPU when leaving; a page restored from the back/forward cache builds it again
addEventListener('pagehide', () => { mark?.dispose(); mark = null; });
addEventListener('pageshow', (e) => { if (e.persisted) startMark(); });

/* the torn blob */
const P = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, live: 0 };
stage?.addEventListener('pointermove', (e) => {
  const b = stage.getBoundingClientRect();
  P.tx = e.clientX - b.left; P.ty = e.clientY - b.top; P.live = performance.now();
});
stage?.addEventListener('pointerleave', () => { P.live = 0; });
const K = 190;
const rag = Array.from({ length: K }, (_, i) => {
  const q = (i / K) * TAU;
  return 0.07 * Math.sin(q * 9) + 0.05 * Math.sin(q * 16 + 2) + 0.035 * Math.sin(q * 31 + 1) * Math.sin(q * 4) + 0.012 * ((Math.sin(i * 91.7) * 43758.5) % 1);
});
function blob(t: number) {
  if (!stage || !alt) return;
  const w = stage.clientWidth, h = stage.clientHeight;
  // with no pointer (or a touch screen) the blob wanders by itself
  if (!P.live || performance.now() - P.live > 6000) { P.tx = w * (0.5 + 0.27 * Math.sin(t * 0.55)); P.ty = h * (0.47 + 0.2 * Math.sin(t * 0.83 + 1)); }
  const ox = P.x, oy = P.y;
  P.x = mix(P.x || w * 0.6, P.tx, 0.085); P.y = mix(P.y || h * 0.4, P.ty, 0.085);
  P.vx = mix(P.vx, P.x - ox, 0.2); P.vy = mix(P.vy, P.y - oy, 0.2);
  const R = clamp(Math.min(w, h) * 0.19, 74, 170), sp = Math.hypot(P.vx, P.vy), a = Math.atan2(P.vy, P.vx), st = clamp(sp / 46, 0, 0.5);
  const ca = Math.cos(a), sa = Math.sin(a);
  alt.style.clipPath = 'polygon(' + rag.map((n, i) => {
    const q = (i / K) * TAU, l = R * (1 + n + 0.11 * Math.sin(q * 3 + t * 1.7) + 0.07 * Math.sin(q * 5 - t * 2.3));
    const u = Math.cos(q - a) * l * (1 + st), v = Math.sin(q - a) * l * (1 - st * 0.4);
    return `${(P.x + u * ca - v * sa).toFixed(1)}px ${(P.y + u * sa + v * ca).toFixed(1)}px`;
  }).join() + ')';
}

/* ---------- about: the statement fills in word by word ---------- */
const fill = $('[data-fill]');
let words: HTMLElement[] = [];
if (fill && !calm) {
  const text = (fill.textContent ?? '').trim().split(/\s+/);
  fill.textContent = '';
  text.forEach((w, n) => { if (n) fill.append(' '); const i = el('i'); i.textContent = w; fill.append(i); });
  words = $$('i', fill);
}

/* ---------- tools: floating labels and the moving strip ---------- */
const sky = $('.sky');
const chips = sky ? $$('span', sky) : [];
function placeChips() {
  if (!sky) return;
  const nar = innerWidth < 700;
  sky.classList.add('on');
  chips.forEach((c, i) => {
    c.classList.toggle('off', i >= (nar ? 8 : 11));
    c.style.insetInlineStart = nar ? `${2 + (i % 2) * 48 + (i % 4) * 2}%` : `${3 + (i % 4) * 24 + ((i * 37) % 9)}%`;
    c.style.top = nar ? `${2 + Math.floor(i / 2) * 25 + (i % 2) * 11}%` : `${3 + Math.floor(i / 4) * 33 + ((i * 53) % 12)}%`;
  });
}
placeChips();
addEventListener('resize', placeChips);
const tools = $('.tools');
const belt = $('.belt > div');

/* ---------- process: the step in the middle of a narrow screen ---------- */
const steps = $$('.how .steps > li');

/* ---------- the menu shows which section is on screen ---------- */
const secs = $$('[data-home] [data-name]');
const navs = $$<HTMLAnchorElement>('.top nav a[href^="#"]');

/* ---------- one loop ---------- */
let last = scrollY, vel = 0, off = 0;
const M = { x: 0, y: 0, sx: 0, sy: 0 };
addEventListener('pointermove', (e) => { M.x = e.clientX / innerWidth - 0.5; M.y = e.clientY / innerHeight - 0.5; }, { passive: true });

function frame(ms: number) {
  const t = calm ? 4 : ms / 1000, H = innerHeight;
  vel = mix(vel, scrollY - last, 0.12);
  last = scrollY;
  M.sx = mix(M.sx, M.x, 0.06); M.sy = mix(M.sy, M.y, 0.06);

  if (hero) {
    const hb = hero.getBoundingClientRect();
    if (vis(hb)) {
      const k = calm || hb.height <= H ? 0 : clamp(-hb.top / (hb.height - H));
      const c = Math.min(lines.length - 1, k < 0.16 ? 0 : k < 0.6 ? 1 : 2);
      if (c >= 0 && c !== cap) { cap = c; caps.forEach((e) => { e.textContent = lines[c]; }); }
      if (!calm) blob(t);
      mark?.draw(t, k, M.sx, M.sy, !calm, (ms - born) / 1000);
    }
  }

  if (fill && words.length) {
    const fb = fill.getBoundingClientRect();
    if (vis(fb)) {
      const p = (H * 0.86 - fb.top) / (H * 0.5 + fb.height * 0.5);
      words.forEach((w, i) => w.style.setProperty('--o', clamp(p * words.length * 1.1 - i).toFixed(2)));
    }
  }

  if (!calm && tools && vis(tools.getBoundingClientRect())) {
    chips.forEach((e, i) => { e.style.transform = `translate(${Math.sin(t * 0.5 + i * 1.7) * 16}px, ${Math.cos(t * 0.6 + i * 2.3) * 13}px)`; });
  }
  if (!calm && belt && vis(belt.getBoundingClientRect())) {
    const half = belt.scrollWidth / 2;
    if (half > 0) {
      off = (off + 0.9 + Math.abs(vel) * 0.35) % half;
      belt.style.transform = `translateX(${fa ? off : -off}px)`;
    }
  }

  steps.forEach((s) => {
    const b = s.getBoundingClientRect();
    s.classList.toggle('on', innerWidth <= 900 && b.top < H * 0.6 && b.bottom > H * 0.35);
  });

  let here = '';
  secs.forEach((s) => { if (s.getBoundingClientRect().top < H * 0.4) here = s.id; });
  navs.forEach((a) => a.classList.toggle('on', a.hash === '#' + here));

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- the curtain ---------- */
const veil = $('.veil');
const bars = veil ? $$('i', veil) : [];
const word = veil ? $('b', veil) : null;
let busy = false;
const O: KeyframeAnimationOptions = { duration: 620, easing: 'cubic-bezier(.75,0,.2,1)', fill: 'forwards' };
const closeBars = () => Promise.all(bars.map((b, i) => b.animate([{ transform: 'translateY(101%)' }, { transform: 'none' }], { ...O, delay: i * 80 }).finished));

async function sweep(label: string, mid: () => HTMLElement | null) {
  if (busy) return;
  if (calm || !veil || !word || !bars.length) { mid(); return; }
  busy = true;
  word.textContent = label;
  veil.style.visibility = 'visible';
  try {
    await closeBars();
    const h = mid();
    h?.classList.add('wait');
    await word.animate([
      { opacity: 0, transform: 'translateY(40px)' },
      { opacity: 1, transform: 'none', offset: 0.35 },
      { opacity: 1, transform: 'none', offset: 0.75 },
      { opacity: 0, transform: 'translateY(-30px)' },
    ], { duration: 850, easing: 'ease' }).finished;
    setTimeout(() => h?.classList.remove('wait'), 380);
    await Promise.all(bars.map((b, i) => b.animate([{ transform: 'none' }, { transform: 'translateY(-101%)' }], { ...O, delay: i * 80 }).finished));
  } finally {
    bars.forEach((b) => b.getAnimations().forEach((a) => a.cancel()));
    veil.style.visibility = 'hidden';
    busy = false;
  }
}

const plainClick = (e: MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

document.addEventListener('click', (e) => {
  if (!plainClick(e)) return;
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a || a.hash.length < 2) return;
  const s = document.getElementById(decodeURIComponent(a.hash.slice(1)));
  if (!s || !s.dataset.name || !s.closest('[data-home]')) return;
  e.preventDefault();
  sweep(s.dataset.name, () => {
    scrollTo({ top: s.getBoundingClientRect().top + scrollY, behavior: 'instant' });
    history.replaceState(null, '', a.hash);
    if (!s.hasAttribute('tabindex')) s.tabIndex = -1;
    s.focus({ preventScroll: true });
    return $('.rise', s);
  });
});

// the language switch: the curtain closes with the other language's name, then the other page opens
// (without the site's usual cross-fade between pages: the curtain already covers the screen)
let leaving = false;
for (const a of $$<HTMLAnchorElement>('[data-lang-switch]')) {
  a.addEventListener('click', (e) => {
    if (calm || busy || !veil || !word || !plainClick(e)) return;
    e.preventDefault();
    busy = true;
    word.textContent = a.textContent?.trim() ?? '';
    veil.style.visibility = 'visible';
    word.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 300, fill: 'forwards' });
    closeBars().finally(() => { leaving = true; location.href = a.href; });
  });
}
addEventListener('pageswap', (e) => {
  const vt = (e as Event & { viewTransition?: { skipTransition(): void } | null }).viewTransition;
  if (leaving && vt) vt.skipTransition();
  leaving = false;
});
// coming back from the other language through the back button: open the page again
addEventListener('pageshow', (e) => {
  if (!e.persisted || !veil) return;
  bars.forEach((b) => b.getAnimations().forEach((x) => x.cancel()));
  word?.getAnimations().forEach((x) => x.cancel());
  veil.style.visibility = 'hidden';
  busy = false;
});
