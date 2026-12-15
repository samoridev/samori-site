// Renders the 3D stills into src/assets/3d/*.webp: hero and hero-m from the home hero's «M passage»
// (src/three/passage.ts), the others from the emblem (src/three/emblem.ts).
// Phones, reduced-motion visitors and every page other than the home hero show these pictures; the live
// scene only runs in the home hero on a desktop. Run it again after changing passage.ts or emblem.ts:
//   npm run stills              (all pictures)
//   npm run stills -- hero cta  (only these)
// Needs Google Chrome on this computer (or CHROME=<path to chrome>). Draws each picture 1.5x larger, then
// scales it down, for clean edges. Uses Vite (installed with Astro) to serve scripts/render-3d/.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'src/assets/3d');
// name: [width, height, scene] of the finished picture; without a scene it is the emblem preset of that name
const STILLS = {
  hero: [2400, 1500, 'scene=passage&preset=hero'],      // the home hero on a desktop: behind the text, cropped to fit
  'hero-m': [1200, 840, 'scene=passage&preset=hero-m'], // the home hero on phones and tablets: under the text
  cta: [1600, 1200],
  services: [1200, 1200],
  work: [1200, 1200],
  about: [1200, 1200],
  contact: [1200, 1200],
  journal: [1200, 1200],
  lost: [1000, 1000],
};
const SS = 1.5;
const only = process.argv.slice(2);
const todo = Object.entries(STILLS).filter(([n]) => !only.length || only.includes(n));

const CHROME = process.env.CHROME || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => existsSync(p));
if (!CHROME) throw new Error('Chrome not found: set CHROME=<path to chrome>');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(out, { recursive: true });

const server = await createServer({ root: join(root, 'scripts/render-3d'), logLevel: 'error', server: { host: '127.0.0.1', port: 4399, strictPort: false } });
await server.listen();
const base = server.resolvedUrls.local[0];

const port = 9500 + Math.floor(Math.random() * 300);
const profile = mkdtempSync(join(tmpdir(), 'samori-3d-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });

let ws, seq = 0;
const waiting = new Map();
const send = (method, params = {}) => new Promise((res, rej) => {
  const id = ++seq;
  waiting.set(id, { res, rej });
  ws.send(JSON.stringify({ id, method, params }));
});
try {
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(250);
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
  }
  if (!target) throw new Error('Chrome did not start');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && waiting.has(m.id)) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.rej(new Error(m.error.message)) : w.res(m.result); }
    if (m.method === 'Runtime.exceptionThrown') console.error('page error:', m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
  });
  await send('Runtime.enable');
  await send('Page.enable');
  for (const [name, [w, h, scene]] of todo) {
    const started = Date.now();
    const rw = Math.round(w * SS), rh = Math.round(h * SS);
    await send('Page.navigate', { url: `${base}?${scene ?? `preset=${name}`}&w=${rw}&h=${rh}` });
    let png;
    for (let i = 0; i < 600 && !png; i++) {
      await sleep(200);
      const r = await send('Runtime.evaluate', { expression: 'window.__png || ""', returnByValue: true });
      png = r.result.value;
    }
    if (!png) throw new Error(`${name}: no picture`);
    const buf = Buffer.from(png.split(',')[1], 'base64');
    const file = join(out, `${name}.webp`);
    await sharp(buf).resize(w, h, { kernel: 'lanczos3' }).webp({ quality: 90, effort: 6 }).toFile(file);
    console.log(`${name}.webp ${w}x${h} in ${((Date.now() - started) / 1000).toFixed(1)} s`);
  }
} finally {
  try { ws?.close(); } catch {}
  chrome.kill();
  await server.close();
  await sleep(300);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
