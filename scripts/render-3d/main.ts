// Page used only by scripts/render-3d.mjs: draws one preset of the emblem at the asked size and hands back a PNG.
import { createEmblem, type Preset } from '../../src/three/emblem';

const q = new URLSearchParams(location.search);
const preset = (q.get('preset') ?? 'hero') as Preset;
const w = Number(q.get('w') ?? 1200);
const h = Number(q.get('h') ?? 1200);
const canvas = document.getElementById('c') as HTMLCanvasElement;
canvas.style.width = `${w}px`;
canvas.style.height = `${h}px`;
const em = createEmblem(canvas, preset, { still: true });
em.resize(w, h, 1);
// two frames: the first one builds the shadow maps and the glass pass
em.frame(0);
em.frame(0);
(window as unknown as { __png: string }).__png = canvas.toDataURL('image/png');
