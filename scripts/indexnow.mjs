// Tells Bing, Yandex and the other IndexNow search engines which pages are new (free, no account: the key is the public
// file public/<key>.txt, which proves the site is ours). Google does not use IndexNow; it reads the sitemap.
// Runs in GitHub Actions after every build (.github/workflows/build.yml): pages whose sitemap date is from the last 26
// hours. `node scripts/indexnow.mjs --all` sends every page once (after a big change).
import { readdirSync, readFileSync } from 'node:fs';
const key = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, 32);
const xml = readdirSync('dist').filter((f) => /^sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(`dist/${f}`, 'utf8')).join('');
const fresh = Date.now() - 26 * 3600e3;
const urlList = [...xml.matchAll(/<url>(.*?)<\/url>/gs)].map(([, u]) => ({ loc: u.match(/<loc>(.*?)<\/loc>/)[1], at: Date.parse(u.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? '') }))
  .filter((u) => process.argv.includes('--all') || u.at > fresh).map((u) => u.loc);
if (!key || !urlList.length) { console.log('IndexNow: nothing new'); process.exit(0); }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: 'samori.tech', key, keyLocation: `https://samori.tech/${key}.txt`, urlList }) });
console.log(`IndexNow: ${urlList.length} pages sent, answer ${r.status}`);
