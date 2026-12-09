// Makes the site's logo files from the brand PNGs (navy + red on white, no transparency).
// Usage: node scripts/brand-assets.mjs F:/brand
// Writes public/brand/*.png, public/favicon-32.png, public/apple-touch-icon.png, public/og-default.png.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const src = (process.argv[2] || 'F:/brand').replace(/\\/g, '/').replace(/\/$/, '');
const STACKED = `${src}/IMG_7495.PNG`; // M mark above the SAMORI word, square
const out = new URL('../public/', import.meta.url);
mkdirSync(new URL('brand/', out), { recursive: true });

// Measure the two brand colours from the logo itself.
async function brandColours(file) {
  const { data } = await sharp(file).resize(600).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const sum = { navy: [0, 0, 0, 0], red: [0, 0, 0, 0] };
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const k = r > 150 && g < 80 && b < 80 ? 'red' : r < 40 && b > 50 && b < 110 ? 'navy' : null;
    if (k) { sum[k][0] += r; sum[k][1] += g; sum[k][2] += b; sum[k][3]++; }
  }
  const avg = (s) => s.slice(0, 3).map((v) => Math.round(v / s[3]));
  return { navy: avg(sum.navy), red: avg(sum.red) };
}

// White background -> transparent. Each pixel belongs to navy or red; its opacity comes from
// how far it is from white in the channel where that colour differs most from white.
async function toTransparent(file, colours, paint) {
  const img = sharp(file).trim({ background: '#ffffff', threshold: 10 });
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const outBuf = Buffer.alloc(info.width * info.height * 4);
  const { navy, red } = colours;
  for (let p = 0, q = 0; p < data.length; p += 3, q += 4) {
    const [r, g, b] = [data[p], data[p + 1], data[p + 2]];
    const isRed = r - b > 40;
    const base = isRed ? red : navy;
    const a = isRed ? (255 - g) / (255 - base[1]) : (255 - r) / (255 - base[0]);
    const alpha = Math.max(0, Math.min(1, a));
    const col = paint ? paint(isRed, base) : base;
    if (alpha < 0.04) continue; // stays 0,0,0,0 so trim() sees one background colour
    outBuf[q] = col[0]; outBuf[q + 1] = col[1]; outBuf[q + 2] = col[2];
    outBuf[q + 3] = Math.round(alpha * 255);
  }
  return sharp(outBuf, { raw: { width: info.width, height: info.height, channels: 4 } });
}

// The M mark is the part above the widest band of empty rows.
async function splitMark(transparent) {
  const { data, info } = await transparent.clone().raw().toBuffer({ resolveWithObject: true });
  const empty = [];
  for (let y = 0; y < info.height; y++) {
    let any = false;
    for (let x = 0; x < info.width && !any; x++) any = data[(y * info.width + x) * 4 + 3] > 20;
    empty.push(!any);
  }
  let best = [0, 0], start = -1;
  for (let y = 0; y <= info.height; y++) {
    if (y < info.height && empty[y]) { if (start < 0) start = y; }
    else if (start >= 0) { if (y - start > best[1] - best[0]) best = [start, y]; start = -1; }
  }
  return best[0] > 0 ? best[0] : Math.round(info.height * 0.55);
}

const colours = await brandColours(STACKED);
const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
console.log('navy', hex(colours.navy), 'red', hex(colours.red));

const logo = await toTransparent(STACKED, colours);
const logoPng = await logo.png().toBuffer();
await sharp(logoPng).resize({ height: 240 }).png().toFile(new URL('brand/logo.png', out).pathname.slice(1));
// on dark backgrounds the brand red reads too dark at small sizes, so the white versions use a lighter red
const white = await toTransparent(STACKED, colours, (isRed) => (isRed ? [255, 59, 63] : [255, 255, 255]));
const whitePng = await white.png().toBuffer();
await sharp(whitePng).resize({ height: 240 }).png().toFile(new URL('brand/logo-white.png', out).pathname.slice(1));

// Crop to the pixels that are visible (sharp's trim() does not look at transparency here).
async function cropVisible(png, region) {
  const { data, info } = await sharp(png).extract(region).raw().toBuffer({ resolveWithObject: true });
  let [x0, y0, x1, y1] = [info.width, info.height, -1, -1];
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    if (data[(y * info.width + x) * 4 + 3] > 20) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  return sharp(png).extract({ left: region.left + x0, top: region.top + y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }).png().toBuffer();
}
const cut = await splitMark(sharp(logoPng));
const meta = await sharp(logoPng).metadata();
const markPng = await cropVisible(logoPng, { left: 0, top: 0, width: meta.width, height: cut });
await sharp(markPng).resize({ height: 160 }).png().toFile(new URL('brand/mark.png', out).pathname.slice(1));
// The SAMORI word alone (below the gap), for a side-by-side header logo.
const wordPng = await cropVisible(logoPng, { left: 0, top: cut, width: meta.width, height: meta.height - cut });
await sharp(wordPng).resize({ height: 80 }).png().toFile(new URL('brand/wordmark.png', out).pathname.slice(1));
// White versions of both, for the dark header and hero (same crop boxes as the navy ones).
const markWhite = await cropVisible(whitePng, { left: 0, top: 0, width: meta.width, height: cut });
await sharp(markWhite).resize({ height: 160 }).png().toFile(new URL('brand/mark-white.png', out).pathname.slice(1));
const wordWhite = await cropVisible(whitePng, { left: 0, top: cut, width: meta.width, height: meta.height - cut });
await sharp(wordWhite).resize({ height: 80 }).png().toFile(new URL('brand/wordmark-white.png', out).pathname.slice(1));
// Admin logo: the white mark on a navy-to-blue rounded tile, so it reads on light and dark screens.
const tile = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a64a0"/><stop offset="1" stop-color="#0c1f33"/></linearGradient></defs><rect width="256" height="256" rx="58" fill="url(#g)"/></svg>');
const badgeMark = await sharp(markWhite).resize({ width: 150 }).png().toBuffer();
await sharp(tile).composite([{ input: badgeMark, gravity: 'center' }]).png().toFile(new URL('brand/badge.png', out).pathname.slice(1));
for (const f of ['logo', 'logo-white', 'mark', 'wordmark', 'mark-white', 'wordmark-white', 'badge']) {
  const m = await sharp(new URL(`brand/${f}.png`, out).pathname.slice(1)).metadata();
  console.log(`${f}.png ${m.width}x${m.height}`);
}

// Square icons: navy M on white, with a little margin.
async function icon(size, file) {
  const inner = Math.round(size * 0.78);
  const m = await sharp(markPng).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } })
    .composite([{ input: m, gravity: 'centre' }]).png().toFile(new URL(file, out).pathname.slice(1));
}
await icon(32, 'favicon-32.png');
await icon(180, 'apple-touch-icon.png');

// Default share picture (1200x630): white logo on navy.
const ogLogo = await sharp(whitePng).resize({ height: 330 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: hex(colours.navy) } })
  .composite([{ input: ogLogo, gravity: 'centre' }]).png().toFile(new URL('og-default.png', out).pathname.slice(1));
console.log('brand assets written');
