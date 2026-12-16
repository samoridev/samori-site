// The 3D mark of the home hero (redesign-home): the SAMORI M extruded in five layers (glossy black, glass, red,
// white, glossy black) that slide together on load. While the hero is pinned (k from 0 to 1) the mark turns, the
// layers come apart while a red line draws itself round the front one, then they close and it turns back.
// A second, inverted scene draws the same mark as a line drawing; it is seen only through the torn blob
// (src/scripts/home/main.ts). The mark stands in front of the word SAMORI and covers part of it, so its size and
// place are measured from the letters on the page.
// Ported from the reference (three.js r149) to r187: colours are converted from sRGB by three.js itself (no
// convertSRGBToLinear), the renderer outputs sRGB, and the key light is multiplied by PI (physical light units),
// so the black stays black and does not turn grey.
import * as T from 'three';
import { MARK } from '../lib/mark';

/** The mark's colour: glossy black. The logo's own navy would be 0x12304b. */
export const LOGO = 0x0c0c0e;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const seg = (k: number, a: number, b: number) => ease(clamp((k - a) / (b - a)));
const TAU = Math.PI * 2;

export interface HeroMark {
  draw(t: number, k: number, mx: number, my: number, two: boolean, age: number): void;
  size(): void;
  dispose(): void;
}

export function createHeroMark(stage: HTMLElement, front: HTMLElement, alt: HTMLElement, calm: boolean): HeroMark {
  const webgl = (cv: HTMLCanvasElement) => {
    const r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
    r.outputColorSpace = T.SRGBColorSpace;
    return r;
  };
  const cv1 = front.querySelector('canvas')!, cv2 = alt.querySelector('canvas')!;
  const R = webgl(cv1), R2 = webgl(cv2);
  R.toneMapping = T.ACESFilmicToneMapping;
  R.toneMappingExposure = 1.05;
  const cam = new T.PerspectiveCamera(26, 1, 0.1, 80);
  const s1 = new T.Scene(), s2 = new T.Scene(), g1 = new T.Group(), g2 = new T.Group();
  s1.add(g1); s2.add(g2);

  // a soft studio of bright panels, baked once into the environment that the glossy black reflects
  const env = new T.Scene();
  env.background = new T.Color(0.25, 0.25, 0.26);
  const envParts: T.Mesh[] = [];
  for (const [x, y, z, w, h, p] of [[0, 7, 2, 9, 3, 7], [-7, 1, 4, 1.6, 9, 4.2], [7, 2, 3, 3, 8, 3.4], [0, -6, 3, 9, 2, 0.7], [2.4, 2, 9, 1.2, 6, 4], [-3, 5.5, 8, 3.4, 1.2, 3], [0, 0, -9, 14, 10, 1.1]]) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(p, p, p), side: T.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    env.add(m);
    envParts.push(m);
  }
  const pm = new T.PMREMGenerator(R);
  const envTex = pm.fromScene(env, 0.025).texture;
  s1.environment = envTex;
  pm.dispose();
  envParts.forEach((m) => { m.geometry.dispose(); (m.material as T.Material).dispose(); });
  const key = new T.DirectionalLight(0xffffff, 0.75 * Math.PI);
  key.position.set(-4, 6, 7);
  s1.add(key);

  const V = MARK.map((p) => new T.Vector2(p[0], p[1]));
  const shape = new T.Shape(V);
  const PM = (o: T.MeshPhysicalMaterialParameters) => new T.MeshPhysicalMaterial(o);
  const lac = PM({ color: LOGO, metalness: 0.35, roughness: 0.17, envMapIntensity: 0.95, clearcoat: 1, clearcoatRoughness: 0.04 });
  const cer = PM({ color: 0xe4e6e4, roughness: 0.42, clearcoat: 0.5 });
  const gls = PM({ color: 0xc9c9c6, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.42, clearcoat: 1, envMapIntensity: 1.5 });
  const rd = PM({ color: 0xd8141b, roughness: 0.5, envMapIntensity: 0.5, clearcoat: 0.25 });
  const defs: [number, T.Material][] = [[0.4, lac], [0.13, gls], [0.05, rd], [0.2, cer], [0.2, lac]];
  const lay: { me: T.Mesh; li: T.Group; z: number; d: number }[] = [];
  const disposables: { dispose(): void }[] = [lac, cer, gls, rd, envTex];
  let z = 0.5;
  for (const [d, m] of defs) {
    const b = Math.min(0.045, d * 0.3);
    const g = new T.ExtrudeGeometry(shape, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.9, bevelOffset: -b * 0.9, bevelSegments: 5, curveSegments: 4 });
    g.translate(0, 0, b);
    // the flat faces bulge a little in their normals, so the light runs over them like over lacquer
    const n = g.attributes.normal, q = g.attributes.position;
    for (let i = 0; i < n.count; i++) {
      if (Math.abs(n.getZ(i)) > 0.98) {
        const x = q.getX(i) * 0.2, y = q.getY(i) * 0.42 + 0.06, l = Math.hypot(x, y, 1);
        n.setXYZ(i, x / l, y / l, Math.sign(n.getZ(i)) / l);
      }
    }
    const me = new T.Mesh(g, m);
    z -= d;
    const li = new T.Group();
    const pt = (zz: number) => V.map((p) => new T.Vector3(p.x, p.y, zz));
    const col = m === rd ? 0xff4038 : 0xffffff;
    const lm = new T.LineBasicMaterial({ color: col, transparent: true, opacity: 0.95 });
    const lf = new T.LineBasicMaterial({ color: col, transparent: true, opacity: 0.4 });
    for (const qq of [0, d]) li.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(pt(qq)), lm));
    const st: T.Vector3[] = [];
    V.forEach((p, i) => { if (i % 3 === 0) st.push(new T.Vector3(p.x, p.y, 0), new T.Vector3(p.x, p.y, d)); });
    li.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(st), lf));
    disposables.push(g, lm, lf);
    g1.add(me);
    g2.add(li);
    lay.push({ me, li, z, d });
  }
  // the red line that draws itself round the front layer
  const path = new T.CatmullRomCurve3(V.map((p) => new T.Vector3(p.x, p.y, 0)), true, 'catmullrom', 0.1);
  const tg = new T.TubeGeometry(path, 700, 0.013, 6, true);
  const tubeMat = new T.MeshBasicMaterial({ color: 0xe01f26, toneMapped: false });
  const tube = new T.Mesh(tg, tubeMat);
  g1.add(tube);
  const cnt = tg.index!.count;
  disposables.push(tg, tubeMat);
  const pins = V.filter((_, i) => i % 26 === 0).map((p, i) => {
    const g = new T.SphereGeometry(i % 3 ? 0.04 : 0.06, 16, 12), mat = new T.MeshBasicMaterial({ color: i % 3 ? 0xffffff : 0xe01f26 });
    disposables.push(g, mat);
    const m = new T.Mesh(g, mat);
    m.position.set(p.x, p.y, 0.5);
    g2.add(m);
    return m;
  });

  let place = { s: 1, y: 0, up: 0 };
  const size = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const p = Math.min(devicePixelRatio || 1, w < 700 ? 1.6 : 1.75);
    for (const r of [R, R2]) { r.setPixelRatio(p); r.setSize(w, h, false); }
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    // measure the letters: the mark is as wide as about half the word and stands on its upper part
    const spans = front.querySelectorAll<HTMLElement>('.name span');
    const b = spans[0], sb = stage.getBoundingClientRect(), q = b.getBoundingClientRect(), q2 = spans[spans.length - 1].getBoundingClientRect();
    const fs = parseFloat(getComputedStyle(b).fontSize);
    const wr = Math.max(q.right, q2.right) - Math.min(q.left, q2.left);
    const top = q.top - sb.top + (q.height - fs * 0.7) / 2;
    const D = 15, u = h / (2 * D * Math.tan((13 * Math.PI) / 180));
    cam.position.z = D;
    const ws = Math.min(wr * (h > w ? 0.92 : 0.56), h * 0.98);
    place = { s: ws / 4 / u, y: (h / 2 - (top - ws * 0.2535 + fs * 0.44)) / u, up: (h / 2 - h * 0.47) / u };
  };
  size();

  const draw: HeroMark['draw'] = (t, k, mx, my, two, age) => {
    const open = seg(k, 0.14, 0.46) * (1 - seg(k, 0.66, 0.94));
    const intro = calm ? 1 : ease(clamp(age / 1.7));
    const yaw = -0.34 + Math.sin(t * 0.5) * 0.13 * (1 - open) + mx * 0.5 - open * 0.78 + seg(k, 0.62, 0.96) * (TAU + 0.34);
    const gap = open * 0.62 + (1 - intro) * 0.9;
    for (const g of [g1, g2]) {
      g.position.set(0, mix(place.y, place.up, seg(k, 0.1, 0.4)), 0);
      g.scale.setScalar(place.s * (1 + open * 0.12 + seg(k, 0.7, 1) * 0.16));
      g.rotation.set(0.05 + my * 0.26 + open * 0.2, yaw + (1 - intro) * -0.9, 0);
    }
    lay.forEach((l, i) => { const qz = l.z + (2 - i) * gap; l.me.position.z = qz; l.li.position.z = qz; });
    tube.position.z = 0.5 + 2 * gap + 0.012;
    tg.setDrawRange(0, Math.floor((cnt * clamp(Math.max(open * 1.15, 0))) / 6) * 6);
    tube.visible = open > 0.01;
    pins.forEach((n) => { n.position.z = 0.5 + 2 * gap; });
    R.render(s1, cam);
    if (two) R2.render(s2, cam);
  };

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
    R.dispose(); R2.dispose();
  };
  return { draw, size, dispose };
}
