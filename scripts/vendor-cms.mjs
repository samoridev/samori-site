// Copies the admin panel (Sveltia CMS, MIT licence) from node_modules into public/admin/cms/,
// so /admin/ loads it from this site and not from an outside CDN. Runs before dev and build.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

const src = 'node_modules/@sveltia/cms/dist';
const dst = 'public/admin/cms';
if (!existsSync(src)) {
  console.error('vendor-cms: @sveltia/cms is not installed (run npm ci)');
  process.exit(1);
}
rmSync(dst, { recursive: true, force: true });
mkdirSync(dst, { recursive: true });
cpSync(src, dst, { recursive: true, filter: (f) => !f.endsWith('.map') });
console.log('vendor-cms: admin panel copied to', dst);
