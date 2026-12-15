// The SAMORI emblem in 3D (redesign 4): the stills of the inner pages (rendered once by `npm run stills` into
// src/assets/3d/). Since redesign 5 the home hero is «the M passage» (src/three/passage.ts); the 'hero' preset and
// the live mode here are no longer used and go when the inner pages are redesigned.
// Parts: the M of the logo (traced from the original artwork into mark-outline.json, never redrawn) as
// lacquered navy metal; a round plinth ringed by a thin navy line (the logo's circle); frosted glass panes
// (the layers of a system); the red stroke of the wordmark's R. Each preset arranges the same parts.
// No textures are downloaded: the photo studio that lights and reflects is generated, the floor grid is drawn on a canvas.
import {
  BackSide, BufferAttribute, CanvasTexture, Color, CylinderGeometry, DoubleSide, SphereGeometry, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, Mesh,
  MeshBasicMaterial, MeshPhysicalMaterial, NeutralToneMapping, PerspectiveCamera, PlaneGeometry, PMREMGenerator,
  Scene, Shape, ShadowMaterial, SRGBColorSpace, TorusGeometry, Vector2, Vector3, VSMShadowMap, WebGLRenderer,
  type BufferGeometry, type Object3D,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import outline from './mark-outline.json';

export type Preset = 'hero' | 'cta' | 'services' | 'work' | 'about' | 'contact' | 'journal' | 'lost';
/** Page colours the stills are rendered on (keep in step with --stage and --navy-deep in global.css). */
export const STAGE = '#f4f6f8';
export const DEEP = '#0b1d2d';

const NAVY = 0x12304b;
const RED = 0xe01e25;
const FLOOR = -0.07; // the plinth's top is y = 0

type Pose = { p?: [number, number, number]; r?: [number, number, number]; s?: number; on?: boolean };
interface Layout {
  bg: string;
  dark?: boolean;
  fov: number;
  cam: [number, number, number];
  look: [number, number, number];
  rig?: [number, number, number]; // rotation of everything on the plinth
  grid?: number;                   // size of the fading floor grid (default 5.6); smaller = it fades closer in
  fit?: number;                    // how far (0..1 of the half frame) the sculpture may reach; default 0.88
  parts: Partial<Record<PartName, Pose>>;
}
type PartName = 'mark' | 'plinth' | 'blade' | 'paneA' | 'paneB' | 'ring' | 'sheet1' | 'sheet2' | 'sheet3' | 'columns' | 'card1' | 'card2' | 'card3';

// Where every part stands in each picture. Units: the M is 2 wide and about 1 tall.
const PI = Math.PI;
const LAYOUTS: Record<Preset, Layout> = {
  // the home hero: the M on its plinth, two glass layers behind, the red stroke at its foot
  hero: {
    // the camera stands back far enough that the whole plinth ring fits, and the grid fades before the edges
    bg: STAGE, fov: 30, cam: [2.95, 2.09, 5.24], look: [0.05, 0.52, 0], rig: [0, -0.05, 0], grid: 4.6, fit: 0.95,
    parts: {
      mark: {}, plinth: {},
      paneA: { p: [-0.55, 0, -0.62], r: [0, 0.32, 0] },
      paneB: { p: [0.88, 0, -0.5], r: [0, -0.35, 0] },
      blade: { p: [1.1, 0, 0.42], r: [0, -0.25, 0], s: 0.5 },
    },
  },
  // the closing call on navy: the light M inside the standing ring of the logo
  cta: {
    bg: DEEP, dark: true, fov: 28, cam: [-1.6, 1.35, 5.3], look: [0, 0.66, -0.35], rig: [0, 0.12, 0], fit: 0.96,
    parts: {
      mark: {}, plinth: {},
      ring: { p: [0, 1.336, -0.9] },
      blade: { p: [0.98, 0, 0.42], r: [0, 0.3, 0], s: 0.5 },
    },
  },
  // services: a system as layers, an exploded view
  services: {
    bg: STAGE, fov: 30, cam: [3.5, 2.55, 4.7], look: [0.12, 0.66, 0], rig: [0, -0.42, 0], fit: 0.84, // room for the shadows
    parts: {
      plinth: {},
      sheet1: { p: [-0.3, 0.035, -0.24], s: 0.92 },
      sheet2: { p: [0, 0.62, 0], s: 0.84 },
      sheet3: { p: [0.3, 1.2, 0.24], s: 0.72 },
      blade: { p: [0.42, 1.235, 0.3], r: [0, -0.3, 0], s: 0.5 },
    },
  },
  // projects: the M from a low, monumental angle
  work: {
    bg: STAGE, fov: 32, cam: [1.7, 0.55, 4.5], look: [0, 0.6, 0], rig: [0, -0.28, 0],
    parts: {
      mark: {}, plinth: {},
      blade: { p: [0.9, 0, 0.5], r: [0, -0.2, 0], s: 0.5 },
    },
  },
  // about: the circular emblem of the logo, in 3D
  about: {
    bg: STAGE, fov: 30, cam: [0.85, 1.3, 5.7], look: [0, 0.98, -0.45], rig: [0, -0.08, 0],
    parts: {
      mark: {}, plinth: {},
      ring: { p: [0.32, 1.336, -0.85] },
      blade: { p: [1.08, 0, 0.36], r: [0, -0.2, 0], s: 0.5 },
    },
  },
  // contact: a close-up of the foot of the M and the red stroke
  contact: {
    bg: STAGE, fov: 32, cam: [2.25, 0.8, 2.65], look: [0.55, 0.38, 0.15], rig: [0, -0.1, 0], fit: 0.95,
    parts: {
      mark: {}, plinth: {},
      paneB: { p: [0.15, 0, -0.6], r: [0, -0.2, 0] },
      blade: { p: [0.98, 0, 0.45], r: [0, 0.35, 0], s: 0.6 },
    },
  },
  // news and blog: glass cards standing in a row, the red stroke between them like a bookmark
  journal: {
    bg: STAGE, fov: 30, cam: [3.3, 2.0, 4.25], look: [0, 0.68, 0], rig: [0, -0.15, 0],
    parts: {
      plinth: {},
      card1: { p: [-0.66, 0, 0.02], r: [0, PI / 2 + 0.14, 0] },
      card2: { p: [-0.1, 0, 0], r: [0, PI / 2 - 0.06, 0] },
      card3: { p: [0.5, 0, -0.02], r: [0, PI / 2 + 0.1, 0] },
      blade: { p: [0.22, 0, 0.1], r: [0, PI / 2 - 0.18, 0], s: 0.75 },
    },
  },
  // the 404 page: the M has fallen over
  lost: {
    bg: STAGE, fov: 30, cam: [2.4, 2.6, 4.4], look: [0, 0.22, 0], rig: [0, -0.2, 0],
    parts: {
      plinth: {},
      mark: { p: [-0.05, 0.151, 0.1], r: [-PI / 2, 0, 0.35] },
      paneA: { p: [-0.62, 0, -0.78], r: [0, 0.35, 0] },
      blade: { p: [1.32, -0.033, 0.92], r: [-PI / 2, 0, 0.8], s: 0.5 },
    },
  },
};

// toCreasedNormals groups vertices on a 0.01 grid: work at 100x scale so close vertices of the bevel stay apart.
function creased(geo: BufferGeometry, angle = Math.PI / 7): BufferGeometry {
  geo.scale(100, 100, 100);
  const out = toCreasedNormals(geo, angle);
  out.scale(0.01, 0.01, 0.01);
  return out;
}

// ---------- geometry ----------
function markGeometry(): BufferGeometry {
  const w = 2;
  const h = w / outline.aspect;
  const pts = (outline.points as [number, number][]).map(([x, y]) => new Vector2((x - 0.5) * w, (1 - y) * h));
  const geo = new ExtrudeGeometry(new Shape(pts), {
    depth: 0.24, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.022, bevelSegments: 5, curveSegments: 1,
  });
  geo.computeBoundingBox();
  const b = geo.boundingBox!;
  geo.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
  // smooth along the curves, crisp at the sharp corners of the outline
  return creased(geo);
}

// The red stroke under the R: measured from the logo (bottom on the baseline, leaning right).
function bladeGeometry(): BufferGeometry {
  const k = 0.66;
  const pts = [[0, 0], [0.94, 0], [0.32, 1], [-0.36, 0.6]].map(([x, y]) => new Vector2(x * k, y * k));
  const geo = new ExtrudeGeometry(new Shape(pts), { depth: 0.05, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.009, bevelSegments: 3 });
  geo.computeBoundingBox();
  const b = geo.boundingBox!;
  geo.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
  return creased(geo);
}

function gridTexture(dark: boolean): CanvasTexture {
  const size = 2048, cells = 24;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  g.strokeStyle = dark ? 'rgba(214, 228, 245, 0.16)' : 'rgba(18, 48, 75, 0.16)';
  g.lineWidth = 2.2;
  g.beginPath();
  for (let i = 0; i <= cells; i++) {
    const p = Math.round((i * size) / cells) + 0.5;
    g.moveTo(p, 0); g.lineTo(p, size);
    g.moveTo(0, p); g.lineTo(size, p);
  }
  g.stroke();
  // fade towards the edges, so the floor melts into the page colour
  g.globalCompositeOperation = 'destination-in';
  const r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  r.addColorStop(0, 'rgba(0,0,0,1)');
  r.addColorStop(0.45, 'rgba(0,0,0,0.65)');
  r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, size, size);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// A photo studio, generated: a grey sweep with soft boxes. Long smooth highlights, the look of a product shot.
function studio(dark: boolean): Scene {
  const s = new Scene();
  const r = 20;
  const sky = new SphereGeometry(r, 48, 24);
  const top = new Color(dark ? 0x1a3149 : 0xe6ebf1), mid = new Color(dark ? 0x0d2033 : 0xf6f8fa), low = new Color(dark ? 0x020509 : 0x58636f);
  const pos = sky.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  const c = new Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / r;
    if (y > 0) c.copy(mid).lerp(top, y);
    else c.copy(mid).lerp(low, Math.min(1, -y * 2.4));
    c.toArray(cols, i * 3);
  }
  sky.setAttribute('color', new BufferAttribute(cols, 3));
  s.add(new Mesh(sky, new MeshBasicMaterial({ vertexColors: true, side: BackSide })));
  const box = (w: number, h: number, k: number, x: number, y: number, z: number) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(k, k, k), side: DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 1, 0);
    s.add(m);
  };
  box(7, 4.5, dark ? 2.2 : 3.4, -6.5, 6.5, 5.5); // key softbox, upper left in front
  box(1.3, 9, dark ? 6 : 4.2, 7.5, 3, -3.5);     // strip light behind on the right: the bright line along the edges
  box(10, 3, dark ? 0.5 : 1.3, 0, 1.6, 9.5);     // front fill
  box(9, 9, dark ? 0.9 : 1.8, 0, 11, 0);         // overhead
  if (dark) box(1.2, 7, 2.4, -8, 2.5, -4);        // a second strip on the left for the light M on navy
  return s;
}

// ---------- the scene ----------
export interface Emblem {
  /** canvas size in CSS pixels and the pixel ratio to draw at */
  resize(width: number, height: number, ratio: number): void;
  /** pointer position over the hero, -1..1 on both axes (live hero only) */
  pointer(x: number, y: number): void;
  /** how far the hero has scrolled away, 0..1 (live hero only) */
  scroll(p: number): void;
  /** advance the motion by dt seconds and draw */
  frame(dt: number): void;
  /** lower the cost on a slow machine */
  lighten(): void;
  dispose(): void;
}

export function createEmblem(canvas: HTMLCanvasElement, preset: Preset, opts: { live?: boolean; still?: boolean } = {}): Emblem {
  const L = LAYOUTS[preset];
  const dark = !!L.dark;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: !!opts.still, powerPreference: 'high-performance' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = dark ? 1.05 : 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = VSMShadowMap;
  renderer.transmissionResolutionScale = opts.live ? 0.75 : 1;

  const scene = new Scene();
  scene.background = new Color(L.bg);
  const pmrem = new PMREMGenerator(renderer);
  const room = studio(dark);
  scene.environment = pmrem.fromScene(room, 0.02).texture;
  scene.environmentIntensity = 1;
  room.traverse((o) => {
    const m = o as Mesh;
    if (m.isMesh) { m.geometry.dispose(); (m.material as MeshBasicMaterial).dispose(); }
  });
  pmrem.dispose();

  // light: a soft key from the upper left that casts the shadow, a cool rim from behind, a little sky fill
  const key = new DirectionalLight(0xffffff, dark ? 1.1 : 1.5);
  key.position.set(-3.6, 6.2, 3.8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 1, far: 20 });
  key.shadow.radius = 9;
  key.shadow.blurSamples = 18;
  key.shadow.bias = -0.0004;
  scene.add(key);
  const rim = new DirectionalLight(dark ? 0x9fc2ff : 0xdbe7ff, dark ? 1.6 : 0.6);
  rim.position.set(4.5, 3.2, -5);
  scene.add(rim);
  scene.add(new HemisphereLight(0xffffff, dark ? 0x0b1d2d : 0xdfe6ee, dark ? 0.15 : 0.25));

  // materials
  const lacquer = new MeshPhysicalMaterial({
    color: dark ? 0xeef2f7 : NAVY, metalness: dark ? 0.1 : 0.5, roughness: dark ? 0.4 : 0.34,
    clearcoat: 1, clearcoatRoughness: 0.2,
  });
  const red = new MeshPhysicalMaterial({ color: RED, metalness: 0.05, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.18 });
  const stone = new MeshPhysicalMaterial({ color: dark ? 0x10243a : 0xffffff, roughness: dark ? 0.9 : 0.6, metalness: 0, clearcoat: dark ? 0 : 0.25, clearcoatRoughness: 0.4 });
  const line = new MeshPhysicalMaterial({ color: dark ? 0xc9d6e6 : NAVY, metalness: 0.6, roughness: 0.35 });
  const glass = new MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: 0.26, transmission: 1, thickness: 0.35, ior: 1.46,
    attenuationColor: new Color(dark ? 0x7fa6d8 : 0xc4d8f0), attenuationDistance: 0.9,
    clearcoat: 1, clearcoatRoughness: 0.12, specularIntensity: 1,
  });
  const silver = new MeshPhysicalMaterial({ color: dark ? 0xd7e0ea : 0xc5ced9, metalness: 1, roughness: 0.28 });

  // parts: only the ones this picture uses are built
  const rig = new Group();
  scene.add(rig);
  const pane = (w: number, h: number) => {
    const m = new Mesh(new RoundedBoxGeometry(w, h, 0.05, 4, 0.024), glass);
    m.geometry.translate(0, h / 2, 0); // panes stand on their bottom edge (nothing hangs below the floor)
    return m;
  };
  const sheet = (m: MeshPhysicalMaterial) => Object.assign(new Mesh(new RoundedBoxGeometry(2.0, 0.07, 1.4, 4, 0.03), m), { castShadow: m !== glass, receiveShadow: true });
  const MAKE: Record<PartName, () => Object3D> = {
    mark: () => Object.assign(new Mesh(markGeometry(), lacquer), { castShadow: true }), // no self-shadow: stripes (acne) on the curves
    plinth: () => {
      const g = new Group();
      const disc = new Mesh(new CylinderGeometry(1.45, 1.47, 0.07, 160), stone);
      disc.position.y = -0.035;
      disc.receiveShadow = true;
      disc.castShadow = true;
      const edge = new Mesh(new TorusGeometry(1.56, 0.0055, 8, 360), line);
      edge.rotation.x = -Math.PI / 2;
      edge.position.y = FLOOR + 0.006;
      g.add(disc, edge);
      return g;
    },
    blade: () => Object.assign(new Mesh(bladeGeometry(), red), { castShadow: true }),
    paneA: () => pane(1.25, 0.98),
    paneB: () => pane(1.05, 0.36),
    // the ring of the logo, standing on its edge
    ring: () => Object.assign(new Mesh(new TorusGeometry(1.32, 0.016, 16, 260), silver), { castShadow: true }),
    sheet1: () => sheet(stone), sheet2: () => sheet(glass), sheet3: () => sheet(lacquer),
    columns: () => {
      const g = new Group();
      for (const [x, z] of [[-0.92, -0.62], [0.92, -0.62], [-0.92, 0.62], [0.92, 0.62]]) {
        const c = new Mesh(new CylinderGeometry(0.011, 0.011, 1.14, 12), line);
        c.position.set(x, 0.57, z);
        c.castShadow = true;
        g.add(c);
      }
      return g;
    },
    card1: () => pane(1.2, 0.8), card2: () => pane(1.2, 0.8), card3: () => pane(1.2, 0.8),
  };
  const parts = {} as Record<PartName, Object3D>;
  for (const name of Object.keys(L.parts) as PartName[]) {
    const pose = L.parts[name]!;
    if (pose.on === false) continue;
    const obj = (parts[name] = MAKE[name]());
    if (pose.p) obj.position.set(...pose.p);
    if (pose.r) obj.rotation.set(...pose.r);
    if (pose.s) obj.scale.setScalar(pose.s);
    (name === 'plinth' ? scene : rig).add(obj);
  }
  if (L.rig) rig.rotation.set(...L.rig);

  // the floor: a soft shadow and a fading drawing grid
  const floor = new Mesh(new PlaneGeometry(30, 30), new ShadowMaterial({ color: dark ? 0x000000 : 0x0b1d2d, opacity: dark ? 0.45 : 0.17 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR;
  floor.receiveShadow = true;
  scene.add(floor);
  const gridMap = gridTexture(dark);
  const grid = new Mesh(new PlaneGeometry(L.grid ?? 5.6, L.grid ?? 5.6), new MeshBasicMaterial({ map: gridMap, transparent: true, depthWrite: false, toneMapped: false }));
  grid.rotation.x = -Math.PI / 2;
  grid.position.y = FLOOR + 0.001;
  scene.add(grid);

  const camera = new PerspectiveCamera(L.fov, 1, 0.1, 100);
  const camBase = new Vector3(...L.cam);
  const look = new Vector3(...L.look);
  camera.position.copy(camBase);
  camera.lookAt(look);

  // Framing: the camera stands back (never closer than the layout says) until every part and the whole plinth ring
  // fit inside the frame with a margin, so nothing is cut at the edge of a still or of the live stage.
  const fitPoints: Vector3[] = [];
  const dir = camBase.clone().sub(look);
  const dist0 = dir.length();
  dir.normalize();
  const reach = (d: number) => {
    camera.position.copy(look).addScaledVector(dir, d);
    camera.lookAt(look);
    camera.updateMatrixWorld(true);
    const v = new Vector3();
    let m = 0;
    for (const p of fitPoints) {
      v.copy(p).project(camera);
      m = Math.max(m, Math.abs(v.x), Math.abs(v.y));
    }
    return m;
  };
  const fit = () => {
    if (!fitPoints.length) {
      scene.updateMatrixWorld(true);
      for (const obj of [rig, parts.plinth]) {
        obj?.traverse((o) => {
          const m = o as Mesh;
          if (!m.isMesh) return;
          const pos = m.geometry.getAttribute('position');
          const step = Math.max(1, Math.floor(pos.count / 1500));
          for (let i = 0; i < pos.count; i += step) fitPoints.push(new Vector3().fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld));
        });
      }
    }
    const limit = L.fit ?? 0.88;
    let d = dist0;
    if (reach(d) > limit) {
      let lo = d, hi = d * 2.5;
      for (let i = 0; i < 20; i++) {
        const mid = (lo + hi) / 2;
        if (reach(mid) > limit) lo = mid; else hi = mid;
      }
      d = hi;
    }
    camBase.copy(look).addScaledVector(dir, d);
    camera.position.copy(camBase);
    camera.lookAt(look);
  };

  // motion state (live hero): eased pointer and scroll, a slow float
  const pA = parts.paneA, pB = parts.paneB;
  const base = { ry: rig.rotation.y, aY: pA?.position.y ?? 0, aX: pA?.position.x ?? 0, bY: pB?.position.y ?? 0, bX: pB?.position.x ?? 0 };
  const want = { x: 0, y: 0, s: 0 };
  const now = { x: 0, y: 0, s: 0 };
  let t = 0;
  let width = 1, height = 1;

  const apply = () => {
    rig.rotation.y = base.ry + now.x * 0.3 + now.s * 0.5 + Math.sin(t * 0.21) * 0.035;
    rig.rotation.x = now.y * 0.05;
    if (pA) pA.position.set(base.aX - now.s * 0.35 - now.x * 0.05, base.aY + 0.03 + Math.sin(t * 0.55) * 0.03, pA.position.z);
    if (pB) pB.position.set(base.bX + now.s * 0.3 + now.x * 0.04, base.bY + 0.02 + Math.sin(t * 0.7 + 1.3) * 0.02, pB.position.z);
    camera.position.set(camBase.x - now.x * 0.25, camBase.y + now.y * 0.18 + now.s * 0.55, camBase.z + now.s * 0.6);
    camera.lookAt(look);
  };

  return {
    resize(w, h, ratio) {
      width = Math.max(1, w);
      height = Math.max(1, h);
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // keep the whole group in view on narrow frames
      camera.fov = L.fov * Math.max(1, 1 / camera.aspect);
      camera.updateProjectionMatrix();
      fit();
    },
    pointer(x, y) { want.x = x; want.y = y; },
    scroll(p) { want.s = p; },
    frame(dt) {
      if (opts.live) {
        t += dt;
        const k = 1 - Math.exp(-dt * 3.2); // frame-rate independent easing
        now.x += (want.x - now.x) * k;
        now.y += (want.y - now.y) * k;
        now.s += (want.s - now.s) * (1 - Math.exp(-dt * 6));
        apply();
      }
      renderer.render(scene, camera);
    },
    lighten() {
      renderer.setPixelRatio(1);
      renderer.setSize(width, height, false);
      renderer.transmissionResolutionScale = 0.5;
      key.shadow.blurSamples = 8;
    },
    dispose() {
      scene.traverse((o) => {
        const m = o as Mesh;
        if (m.isMesh) m.geometry.dispose();
      });
      for (const mat of [lacquer, red, stone, line, glass, silver]) mat.dispose();
      gridMap.dispose();
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
