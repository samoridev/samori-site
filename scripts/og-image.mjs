// Makes public/og-default.png, the picture people see when a link to the site is shared (1200 x 630).
// Design 9 colours ("Attio", 2026-12-31): the dark band of the site (#101010, faint vertical lines) and the engine's white
// approval card; only its Publish key is blue, because blue means a person decides. Font: Inter, from node_modules.
// Usage: node scripts/og-image.mjs   (needs Edge or Chrome on this computer; set BROWSER to its path if it is elsewhere)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const file = (p) => pathToFileURL(join(root, p)).href;
const browser = [process.env.BROWSER, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium']
  .find((p) => p && existsSync(p));
if (!browser) throw new Error('no browser found: set BROWSER');

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: F; src: url(${file('node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2')}); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; padding: 56px 60px; display: grid; grid-template-columns: 1fr 430px; gap: 56px; overflow: hidden; font-family: F; color: #fff;
  background: radial-gradient(80% 80% at 85% 0%, rgb(223 230 242 / .14) 0%, transparent 70%), repeating-linear-gradient(90deg, rgb(255 255 255 / .035) 0 1px, transparent 1px 12px), #101010; }
.l { display: flex; flex-direction: column; justify-content: space-between; }
.b { display: flex; align-items: center; gap: 16px; } .b img:first-child { height: 40px; } .b img:last-child { height: 22px; }
h1 { font-size: 66px; line-height: 1.04; letter-spacing: -.03em; font-weight: 600; }
p { font-size: 25px; color: #b5bdc9; }
.y { border-radius: 16px; background: #fff; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; gap: 16px; color: #1c1d1f; box-shadow: 0 0 0 1px rgb(255 255 255 / .1), 0 40px 80px -30px #000; }
.c { border-radius: 12px; overflow: hidden; box-shadow: 0 0 0 1px rgb(0 0 0 / .08); } .c img { display: block; width: 100%; height: 268px; object-fit: cover; object-position: 50% 42%; }
.c b { display: block; padding: 18px 20px 20px; font-size: 25px; line-height: 1.2; font-weight: 600; letter-spacing: -.015em; }
.k { display: flex; gap: 10px; } .k span { flex: 1; display: grid; place-items: center; height: 58px; border-radius: 10px; background: #f1f2f4; font-size: 22px; font-weight: 500; } .k span:first-child { flex: 1.4; background: #2563eb; color: #fff; }
</style><div class="l"><div class="b"><img src="${file('public/brand/mark-white.png')}"><img src="${file('public/brand/wordmark-white.png')}"></div>
<h1>AI systems that do the work and ask before they act.</h1><p>samori.tech</p></div>
<div class="y"><div class="c"><img src="${file('src/content/news/images/midjourney-v9-text-inside-images.jpg')}"><b>Midjourney V9 now writes text inside images</b></div>
<div class="k"><span>Publish</span><span>Edit</span><span>Reject</span></div></div>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
writeFileSync(join(dir, 'og.html'), html);
const shot = join(dir, 'og.png');
execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${join(dir, 'p')}`,
  '--window-size=1200,900', '--virtual-time-budget=3000', `--screenshot=${shot}`, pathToFileURL(join(dir, 'og.html')).href], { stdio: 'ignore' });
await sharp(shot).extract({ left: 0, top: 0, width: 1200, height: 630 }).png({ compressionLevel: 9 }).toFile(join(root, 'public/og-default.png'));
console.log('public/og-default.png');
