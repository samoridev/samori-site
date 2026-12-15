// Page used only by scripts/render-3d.mjs: draws one picture at the asked size and hands back a PNG.
//   ?preset=<emblem preset>          a still of the emblem (src/three/emblem.ts): the pictures of the inner pages
//   ?scene=passage&preset=hero|hero-m the home hero's M passage (src/three/passage.ts); &rtl=1 the Persian side;
//                                    &t=<seconds> a moment of the live intro instead of the finished picture (checks)
import { createEmblem, type Preset } from '../../src/three/emblem';
import { createPassage, type PassagePreset } from '../../src/three/passage';

const q = new URLSearchParams(location.search);
const w = Number(q.get('w') ?? 1200);
const h = Number(q.get('h') ?? 1200);
const canvas = document.getElementById('c') as HTMLCanvasElement;
canvas.style.width = `${w}px`;
canvas.style.height = `${h}px`;
if (q.get('scene') === 'passage') {
  const t = q.get('t');
  const p = createPassage(canvas, {
    preset: (q.get('preset') ?? 'hero') as PassagePreset, rtl: q.get('rtl') === '1', still: true, live: t !== null,
    frame: q.get('f') ? JSON.parse(q.get('f')!) : undefined, // &f={"az":-0.6} tries another camera or sun
  });
  p.resize(w, h, 1);
  // two frames: the first one builds the shadow maps and the glass pass
  p.frame(t !== null ? Number(t) : 0);
  p.frame(0);
} else {
  const em = createEmblem(canvas, (q.get('preset') ?? 'hero') as Preset, { still: true });
  em.resize(w, h, 1);
  // two frames: the first one builds the shadow maps and the glass pass
  em.frame(0);
  em.frame(0);
}
(window as unknown as { __png: string }).__png = canvas.toDataURL('image/png');
