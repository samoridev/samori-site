// The share cards (og:image) of the pages, made at build time: /og/en/home.png, /og/fa/services.png ...
// Which pages and how they look: src/lib/share.ts.
import type { APIRoute, GetStaticPaths } from 'astro';
import { cardKey, renderCard, shareCards, type Card } from '../../lib/share';

export const getStaticPaths = (async () =>
  (await shareCards()).map((c) => ({ params: { card: cardKey(c) }, props: { card: c } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderCard((props as { card: Card }).card)), { headers: { 'Content-Type': 'image/png' } });
