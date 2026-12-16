// The roll of projects (redesign-home): one continuous, tilted, curved strip of large cards. The curve belongs to the
// screen, not to the cards: every card is a plane, and each vertex gets z = k * y * y where y is its height on the
// screen, so the cards bend as they travel along the strip. The whole group is tilted about 5.5 degrees (the other
// way on the Persian page); k grows a little with scroll speed. The strip wraps (a copy of the last card above the
// first, of the first below the last), so it never looks empty with three projects.
// On hover the picture fades to its blurred version with the name and summary (src/scripts/project-art.ts); on a
// touch screen the centred card does it by itself. The real links stay in the HTML for keyboard and screen readers.
// Loaded on demand by src/components/ProjectRoll.astro (three.js only when the roll comes near).
import * as T from 'three';
import { fontsReady, paintProject, type PaintWords, type PicKind, type ProjectText } from '../scripts/project-art';

export interface RollItem { kind: PicKind; src: string; text: ProjectText; link: HTMLAnchorElement }

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const VERT = `uniform float o,k,v;uniform vec2 S;varying vec2 u;
void main(){u=uv;float y=position.y*S.y+o;float z=k*y*y;float x=position.x*S.x+v*y*.06;
gl_Position=projectionMatrix*modelViewMatrix*vec4(x,y,min(z,6.),1.);}`;
// rounded corners drawn in the shader (with fwidth for a clean edge); h mixes the picture and its hover version
const FRAG = `uniform sampler2D a,b;uniform float h;uniform vec2 S;varying vec2 u;
void main(){vec2 p=(u-.5)*S,q=abs(p)-S*.5+.11;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.11;float e=fwidth(d);
vec4 c=mix(texture2D(a,u),texture2D(b,u),h);gl_FragColor=vec4(c.rgb,1.-smoothstep(-e,e,d));}`;

/** Starts the roll; returns false if WebGL is not available (the plain cards stay). */
export function startRoll(roll: HTMLElement, items: RollItem[], words: PaintWords, picSrc: string): boolean {
  const cv = roll.querySelector('canvas')!;
  const list = roll.querySelector('ul')!;
  const cur = document.querySelector<HTMLElement>('.cur');
  const fa = document.documentElement.lang === 'fa';
  const touch = matchMedia('(hover: none)').matches;
  const N = items.length;
  let R: T.WebGLRenderer;
  try {
    R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  } catch {
    return false;
  }
  roll.classList.remove('flat');
  const cam = new T.PerspectiveCamera(30, 1, 0.1, 60), sc = new T.Scene(), G = new T.Group();
  sc.add(G);
  cam.position.z = 10;
  const VH = 2 * 10 * Math.tan((15 * Math.PI) / 180);
  G.rotation.z = (fa ? -1 : 1) * 0.098;

  const imgs = items.map((it) => { const i = new Image(); i.decoding = 'async'; i.src = it.src; return i; });
  const pic = new Image();
  pic.src = picSrc;
  const U = items.map(() => ({ a: { value: null as T.Texture | null }, b: { value: null as T.Texture | null }, h: { value: 0 } }));
  const sh = { k: { value: 0.05 }, v: { value: 0 } };
  const geo = new T.PlaneGeometry(1, 1, 30, 44);
  const mesh: T.Mesh<T.PlaneGeometry, T.ShaderMaterial>[] = [];
  for (let i = 0; i < N + 2; i++) {
    const j = (i - 1 + N) % N;
    const m = new T.Mesh(geo, new T.ShaderMaterial({
      transparent: true, vertexShader: VERT, fragmentShader: FRAG,
      uniforms: { ...U[j], ...sh, o: { value: 0 }, S: { value: new T.Vector2(1, 1) } },
    }));
    m.frustumCulled = false;
    m.userData = { j };
    G.add(m);
    mesh.push(m);
  }

  let W = 1, Hh = 1, TW = 1280, TH = 880;
  const paintOne = (j: number) => {
    const out = paintProject(items[j].kind, imgs[j], pic, items[j].text, words, fa, TW, TH);
    if (!out) return;
    for (const [key, x] of [['a', out.A], ['b', out.B!]] as const) {
      U[j][key].value?.dispose();
      const t = new T.CanvasTexture(x);
      t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy());
      t.minFilter = T.LinearMipmapLinearFilter;
      U[j][key].value = t;
    }
  };
  const paintAll = () => { items.forEach((_, j) => paintOne(j)); fontsReady(fa).then(() => items.forEach((_, j) => paintOne(j))); };
  const size = () => {
    const w = cv.clientWidth, h = cv.clientHeight, nar = w < 700;
    if (!w || !h) return;
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    R.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    const vw = (VH * w) / h, tw = nar ? 880 : 1280, th = nar ? 1020 : 880;
    W = Math.min(vw * (nar ? 0.86 : 0.74), VH * 1.36);
    Hh = (W * th) / tw;
    mesh.forEach((m) => m.material.uniforms.S.value.set(W, Hh));
    if (tw !== TW) { TW = tw; TH = th; paintAll(); }
  };
  size();
  addEventListener('resize', size);
  [...imgs, pic].forEach((i) => { i.onload = () => paintAll(); });
  paintAll();

  let ptr: { x: number; y: number } | null = null, hov = -1, foc = -1;
  const pick = () => {
    if (!ptr) return -1;
    const b = cv.getBoundingClientRect();
    const y = -((ptr.y - b.top) / b.height * 2 - 1) * VH / 2, x = ((ptr.x - b.left) / b.width * 2 - 1) * VH / 2 * cam.aspect;
    const a = -G.rotation.z, X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a);
    for (const m of mesh) if (Math.abs(Y - m.material.uniforms.o.value) < Hh / 2 && Math.abs(X) < W / 2) return m.userData.j as number;
    return -1;
  };
  cv.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') ptr = { x: e.clientX, y: e.clientY }; });
  cv.addEventListener('pointerleave', () => { ptr = null; });
  cv.addEventListener('click', (e) => {
    const keep = ptr;
    ptr = { x: e.clientX, y: e.clientY };
    const j = pick();
    ptr = keep;
    if (j >= 0) items[j].link.click();
  });
  // a link reached with the keyboard: scroll the roll to its card and show its hover version
  list.addEventListener('focusin', (e) => {
    foc = Number((e.target as HTMLElement).dataset.i ?? -1);
    const r = roll.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + (roll.offsetHeight - innerHeight) * (N > 1 ? foc / (N - 1) : 0), behavior: 'instant' });
  });
  list.addEventListener('focusout', () => { foc = -1; });

  let near = false, running = false, last = scrollY, vel = 0;
  const frame = () => {
    if (!near || document.hidden) { running = false; cur?.classList.remove('on'); return; }
    vel = mix(vel, scrollY - last, 0.12);
    last = scrollY;
    const rb = roll.getBoundingClientRect();
    const k = clamp(-rb.top / Math.max(1, rb.height - innerHeight));
    const gp = VH * 0.035, st = Hh + gp, pos = mix(-0.12, N - 1 + 0.12, k) * st;
    mesh.forEach((m, i) => { m.material.uniforms.o.value = pos - (i - 1) * st; });
    sh.k.value = 0.042 + clamp(Math.abs(vel) / 900, 0, 0.03);
    sh.v.value = clamp(-vel / 60, -1, 1) * 0.5;
    hov = pick();
    const act = Math.round(clamp(pos / st, 0, N - 1));
    for (let j = 0; j < N; j++) {
      const on = foc >= 0 ? foc === j : touch ? act === j && Math.abs(pos / st - j) < 0.34 : hov === j;
      U[j].h.value = mix(U[j].h.value, on ? 1 : 0, 0.11);
    }
    if (ptr && cur) { cur.style.setProperty('--cx', `${ptr.x}px`); cur.style.setProperty('--cy', `${ptr.y}px`); }
    cur?.classList.toggle('on', hov >= 0 && !touch);
    roll.classList.toggle('on', hov >= 0 && !touch);
    R.render(sc, cam);
    requestAnimationFrame(frame);
  };
  const wake = () => { if (near && !running && !document.hidden) { running = true; last = scrollY; requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { near = e.isIntersecting; wake(); }).observe(roll);
  document.addEventListener('visibilitychange', wake);
  // free the big pictures on the GPU when the page is left; paint them again if it comes back from the
  // back/forward cache
  addEventListener('pagehide', () => {
    U.forEach((u) => { u.a.value?.dispose(); u.b.value?.dispose(); u.a.value = null; u.b.value = null; });
    R.renderLists.dispose();
  });
  addEventListener('pageshow', (e) => { if (e.persisted) { paintAll(); wake(); } });
  return true;
}
