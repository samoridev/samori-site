// The five moving drawings of the service cards (redesign-home), one per kind of service, drawn on a 2D canvas:
// automation: a workflow graph with red packets running along it; content: a grid of posts filling up;
// assistant: a dot field rippling from two voices; visuals: frames sliding past, the centred one in red;
// web: a page whose blocks rearrange. Black, off-white and grey with one red accent each.
// Used by the service cards (src/components/ServiceCards.astro) and the picture of each service page.
export type ArtKind = 'automation' | 'content' | 'assistant' | 'visuals' | 'web';
type Draw = (c: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

const TAU = Math.PI * 2;
const W = '#f0f0ec', G = '#77777c', E = '#e2331f';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

const automation: Draw = (c, w, h, t) => {
  const n = [[0.1, 0.5], [0.32, 0.24], [0.32, 0.76], [0.56, 0.5], [0.79, 0.24], [0.79, 0.76], [0.9, 0.5]];
  const l = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6]];
  l.forEach(([a, b], i) => {
    const [x, y] = n[a], [X, Y] = n[b], m = (x + X) / 2;
    c.strokeStyle = G; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x * w, y * h);
    c.bezierCurveTo(m * w, y * h, m * w, Y * h, X * w, Y * h); c.stroke();
    const u = (t * 0.45 + i * 0.31) % 1, v = 1 - u;
    const bx = v * v * v * x + 3 * v * v * u * m + 3 * v * u * u * m + u * u * u * X;
    const by = v * v * v * y + 3 * v * v * u * y + 3 * v * u * u * Y + u * u * u * Y;
    c.fillStyle = E; c.beginPath(); c.arc(bx * w, by * h, 4.5, 0, TAU); c.fill();
  });
  const s = Math.min(w, h) * 0.085;
  n.forEach(([x, y], i) => { c.fillStyle = i === 3 ? E : W; c.beginPath(); c.roundRect(x * w - s, y * h - s, s * 2, s * 2, s * 0.45); c.fill(); });
};

const content: Draw = (c, w, h, t) => {
  const k = 7, r = 4, g = w * 0.018, cw = (w - g * (k + 1)) / k, ch = (h - g * (r + 1)) / r, on = Math.floor(t * 2.2) % (k * r + 6);
  for (let i = 0; i < k * r; i++) {
    const x = g + (i % k) * (cw + g), y = g + Math.floor(i / k) * (ch + g);
    c.fillStyle = i < on ? W : i === on ? E : '#2a2a2e'; c.beginPath(); c.roundRect(x, y, cw, ch, 5); c.fill();
    if (i < on) {
      c.fillStyle = '#9a9a95'; c.fillRect(x + cw * 0.14, y + ch * 0.62, cw * 0.7, 2); c.fillRect(x + cw * 0.14, y + ch * 0.76, cw * 0.45, 2);
      c.fillStyle = '#1b1b1e'; c.fillRect(x + cw * 0.14, y + ch * 0.16, cw * 0.72, ch * 0.34);
    }
  }
};

const assistant: Draw = (c, w, h, t) => {
  const s = Math.max(9, w / 38);
  for (let y = s / 2; y < h; y += s) for (let x = s / 2; x < w; x += s) {
    const a = Math.hypot(x - w * 0.3, y - h * 0.55), b = Math.hypot(x - w * 0.74, y - h * 0.42);
    const v = Math.sin(a * 0.07 - t * 2.4) + Math.sin(b * 0.07 - t * 2);
    c.fillStyle = a < s * 1.8 ? E : W; c.globalAlpha = a < s * 1.8 ? 1 : clamp(0.28 + v * 0.4, 0.07, 1);
    c.beginPath(); c.arc(x, y, s * clamp(0.2 + v * 0.12, 0.06, 0.42), 0, TAU); c.fill();
  }
  c.globalAlpha = 1;
};

const visuals: Draw = (c, w, h, t) => {
  const n = 5, fw = w * 0.27, o = (t * 0.12) % 1;
  for (let i = -1; i < n; i++) {
    const x = (i + o) * (fw + w * 0.03), y = h * 0.12, H = h * 0.76, m = Math.abs((x + fw / 2) / w - 0.5);
    c.save(); c.globalAlpha = clamp(1.15 - m * 1.3, 0.2, 1); c.beginPath(); c.roundRect(x, y, fw, H, 9); c.clip();
    c.fillStyle = '#8c8c90'; c.fillRect(x, y, fw, H);
    c.fillStyle = m < 0.17 ? E : W; c.beginPath(); c.arc(x + fw * 0.5, y + H * 0.4, fw * 0.24, 0, TAU); c.fill();
    c.fillStyle = '#1b1b1e'; c.beginPath(); c.moveTo(x, y + H * 0.72);
    c.quadraticCurveTo(x + fw * 0.35, y + H * 0.42, x + fw * 0.62, y + H * 0.64);
    c.quadraticCurveTo(x + fw * 0.8, y + H * 0.74, x + fw, y + H * 0.56);
    c.lineTo(x + fw, y + H); c.lineTo(x, y + H); c.fill(); c.restore();
  }
};

const web: Draw = (c, w, h, t) => {
  const k = ease(clamp(Math.sin(t * 0.9) * 1.6 * 0.5 + 0.5)), x = w * 0.09, y = h * 0.1, W2 = w * 0.82, H = h * 0.98;
  c.fillStyle = W; c.beginPath(); c.roundRect(x, y, W2, H, 10); c.fill();
  c.fillStyle = '#c9c9c3'; c.fillRect(x + 14, y + 12, W2 * 0.12, 6); c.fillRect(x + W2 * 0.7, y + 12, W2 * 0.24, 6);
  const b = (f: string, X: number, Y: number, a: number, d: number) => { c.fillStyle = f; c.beginPath(); c.roundRect(x + X * W2, y + Y * H, a * W2, d * H, 6); c.fill(); };
  b('#111113', 0.04, 0.15, mix(0.92, 0.5, k), 0.34);
  b(E, mix(0.04, 0.57, k), mix(0.53, 0.15, k), mix(0.28, 0.39, k), mix(0.3, 0.16, k));
  b('#8c8c90', mix(0.36, 0.57, k), mix(0.53, 0.33, k), mix(0.28, 0.39, k), mix(0.3, 0.16, k));
  b('#c9c9c3', mix(0.68, 0.04, k), 0.53, mix(0.28, 0.92, k), 0.3);
};

export const ART: Record<ArtKind, Draw> = { automation, content, assistant, visuals, web };

/** Draws one frame of `kind` on `canvas` at its CSS size (pixel ratio capped at 2). */
export function paintArt(canvas: HTMLCanvasElement, kind: ArtKind, t: number): void {
  const w = canvas.clientWidth, h = canvas.clientHeight, p = Math.min(devicePixelRatio || 1, 2);
  if (!w || !h) return;
  const pw = Math.round(w * p), ph = Math.round(h * p);
  if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
  const c = canvas.getContext('2d');
  if (!c) return;
  c.setTransform(p, 0, 0, p, 0, 0);
  c.clearRect(0, 0, w, h);
  (ART[kind] ?? automation)(c, w, h, t);
}
