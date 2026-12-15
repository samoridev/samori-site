// The home hero's sculpture (redesign 5, 2026-12-15): «the M passage».
// Seven fins cut to the outline of the SAMORI M (traced from the original logo into mark-outline.json, never redrawn)
// stand one behind another like the frames of a building. The front fin is navy lacquered metal, one is glass, the
// others are white ceramic. A thin red line is inlaid in the floor along the middle and passes under the point of
// every M. Low sunlight rakes across the fins and lays their shadows on the floor and on the next fin.
// Live (desktop only, started by src/three/hero.ts): the fins rise from the floor one after another, the red line
// draws itself, the camera turns a little toward the pointer and walks along the passage as the hero scrolls away,
// and the sun drifts slowly. Stills (`npm run stills -- hero hero-m`, scripts/render-3d.mjs): the same scene,
// finished, for phones, reduced motion and machines that cannot run it.
// The scene is symmetric, so the Persian page simply looks at it from the other side (`rtl`).
// Nothing is downloaded: the sky that lights and reflects is generated, the floor joints are drawn on a canvas.
import {
  BackSide, BoxGeometry, BufferAttribute, CanvasTexture, Color, DirectionalLight, DoubleSide, ExtrudeGeometry, Fog, Group,
  HemisphereLight, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera,
  Path, Plane, PlaneGeometry, PMREMGenerator, Scene, Shape, ShadowMaterial, SphereGeometry, SRGBColorSpace, Vector2, Vector3,
  WebGLRenderer, type BufferGeometry,
} from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import outline from './mark-outline.json';

export type PassagePreset = 'hero' | 'hero-m';
/** The page colour behind the hero (keep equal to --stage in global.css): the background and the fog. */
export const STAGE = '#f4f6f8';

const NAVY = 0x12304b; // the logo navy, measured from the artwork
const RED = 0xe01e25;
const W = 2;                  // the M is 2 wide ...
const H = W / outline.aspect; // ... and about 1.02 tall
const T = 0.07;               // thickness of the front fin and the glass one
const TF = 0.1;               // depth of the open frames
const N = 6;                  // number of fins
const GAP = 0.9;             // from one fin to the next
const GLASS = 2;              // which fin is glass (0 = the front one)
const BAND = 0.1;           // the ceramic fins are open frames this wide (0 = solid like the front one)
const BACK = -(N - 1) * GAP;  // where the last fin stands
const LINE = { from: 0.36, to: BACK - 0.7, width: 0.026 }; // the red line, along the middle of the floor

// Where the camera stands and where the front fin sits in the picture.
interface Framing {
  az: number;                   // turn around the passage, radians (0 = straight down its axis, + = from the right)
  el: number;                   // height angle, radians
  fov: number;
  look: [number, number, number];
  at: [number, number];         // centre of the front fin, 0..1 of the picture's width and height (left to right)
  size: number;                 // height of the front fin, 0..1 of the picture's height ...
  maxW: number;                 // ... but at most this part of its width
  sun: [number, number, number]; // where the sun stands (left of the passage on the English page)
}
const FRAMES: Record<PassagePreset, Framing> = {
  // the wide hero: the front fin on the right, the passage running back behind the headline into the haze
  hero: { az: -0.45, el: 0.04, fov: 32, look: [0, 0.55, BACK * 0.42], at: [0.73, 0.54], size: 0.46, maxW: 0.38, sun: [4.2, 4.0, -1.2] },
  // phones and tablets: the picture under the headline, the passage more in the middle
  'hero-m': { az: -0.45, el: 0.06, fov: 32, look: [0, 0.55, BACK * 0.45], at: [0.63, 0.5], size: 0.54, maxW: 0.52, sun: [4.2, 4.0, -1.2] },
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

// toCreasedNormals groups vertices on a 0.01 grid: work at 100x scale so close vertices of the bevel stay apart.
function creased(geo: BufferGeometry, angle: number): BufferGeometry {
  geo.scale(100, 100, 100);
  const out = toCreasedNormals(geo, angle);
  out.scale(0.01, 0.01, 0.01);
  return out;
}

const area = (p: Vector2[]) => p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q.x * r.y - r.x * q.y; }, 0) / 2;

// Where segments ab and cd cross (not at their ends), or null.
function cross(a: Vector2, b: Vector2, c: Vector2, d: Vector2): Vector2 | null {
  const rx = b.x - a.x, ry = b.y - a.y, sx = d.x - c.x, sy = d.y - c.y;
  const den = rx * sy - ry * sx;
  if (Math.abs(den) < 1e-12) return null;
  const t = ((c.x - a.x) * sy - (c.y - a.y) * sx) / den;
  const u = ((c.x - a.x) * ry - (c.y - a.y) * rx) / den;
  return t > 1e-9 && t < 1 - 1e-9 && u > 1e-9 && u < 1 - 1e-9 ? new Vector2(a.x + rx * t, a.y + ry * t) : null;
}

// The outline moved inward by d (counter-clockwise points in, same out). Sharp inner corners make small loops:
// each crossing splits the line in two and the larger part is kept, until none is left.
function inset(src: Vector2[], d: number): Vector2[] {
  const n = src.length;
  let p = src.map((q, i) => {
    const a = src[(i - 1 + n) % n], b = src[(i + 1) % n];
    const e1 = q.clone().sub(a).normalize(), e2 = b.clone().sub(q).normalize();
    const m = new Vector2(-e1.y - e2.y, e1.x + e2.x).normalize(); // between the two inward normals
    return q.clone().addScaledVector(m, d / Math.max(0.35, m.dot(new Vector2(-e1.y, e1.x))));
  });
  for (let guard = 0; guard < 400; guard++) {
    let hit: [number, number, Vector2] | null = null;
    const k = p.length;
    for (let i = 0; i < k && !hit; i++) {
      for (let j = i + 2; j < k && !hit; j++) {
        if (i === 0 && j === k - 1) continue;
        const x = cross(p[i], p[i + 1], p[j], p[(j + 1) % k]);
        if (x) hit = [i, j, x];
      }
    }
    if (!hit) break;
    const [i, j, x] = hit;
    const loop = [x, ...p.slice(i + 1, j + 1)];
    const rest = [...p.slice(0, i + 1), x, ...p.slice(j + 1)];
    p = area(loop) > area(rest) ? loop : rest;
  }
  return p;
}

function markPoints(): Vector2[] {
  const pts = (outline.points as [number, number][]).map(([x, y]) => new Vector2((x - 0.5) * W, (1 - y) * H));
  return area(pts) < 0 ? pts.reverse() : pts;
}

// One fin: the M outline (solid, or an open frame of the given band width), extruded, standing on the floor
// (y = 0) and centred on x and z. The vertex colours darken it near the floor: painted ambient occlusion.
function finGeometry(band = 0, depth = T): BufferGeometry {
  const pts = markPoints();
  const shape = new Shape(pts);
  if (band > 0) shape.holes.push(new Path(inset(pts, band).reverse()));
  const geo = new ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.005, bevelSegments: 2, curveSegments: 1,
  });
  geo.computeBoundingBox();
  const b = geo.boundingBox!;
  geo.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
  const out = creased(geo, Math.PI / 8);
  const pos = out.attributes.position;
  const col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const k = 0.74 + 0.26 * smooth(0, 0.32, pos.getY(i));
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k;
  }
  out.setAttribute('color', new BufferAttribute(col, 3));
  return out;
}

// Stone joints on the floor: one along the middle (where the red line lies), one under every fin, fading out.
function jointsTexture(size: number, span: number, cz: number): CanvasTexture {
  const px = 2048;
  const c = document.createElement('canvas');
  c.width = c.height = px;
  const g = c.getContext('2d')!;
  const k = px / size;
  const X = (x: number) => px / 2 + x * k;
  const Z = (z: number) => px / 2 + (z - cz) * k;
  g.strokeStyle = 'rgba(18, 48, 75, 0.07)';
  g.lineWidth = 2;
  g.beginPath();
  for (let x = -span; x <= span + 1e-6; x += 1.24) { g.moveTo(X(x), 0); g.lineTo(X(x), px); }
  for (let i = -12; i <= 12; i++) { const z = i * GAP; g.moveTo(0, Z(z)); g.lineTo(px, Z(z)); }
  g.stroke();
  g.globalCompositeOperation = 'destination-in';
  const r = g.createRadialGradient(px / 2, px / 2, 0, px / 2, px / 2, px / 2);
  r.addColorStop(0, 'rgba(0,0,0,1)');
  r.addColorStop(0.5, 'rgba(0,0,0,0.55)');
  r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, px, px);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// The sky the materials reflect: a soft gradient with a warm glow where the sun is and long soft boxes for the
// highlights along the edges of the metal and the glass.
function sky(sun: Vector3): Scene {
  const s = new Scene();
  const r = 20;
  const geo = new SphereGeometry(r, 48, 24);
  const zenith = new Color(0xdce6f2), horizon = new Color(0xfbfcfd), ground = new Color(0x6d7a88);
  const pos = geo.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  const c = new Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / r;
    if (y > 0) c.copy(horizon).lerp(zenith, Math.pow(y, 0.7));
    else c.copy(horizon).lerp(ground, Math.min(1, -y * 3));
    c.toArray(cols, i * 3);
  }
  geo.setAttribute('color', new BufferAttribute(cols, 3));
  s.add(new Mesh(geo, new MeshBasicMaterial({ vertexColors: true, side: BackSide })));
  const box = (w: number, h: number, k: number, at: Vector3, tint = 0xffffff) => {
    const col = new Color(tint).multiplyScalar(k);
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: col, side: DoubleSide }));
    m.position.copy(at);
    m.lookAt(0, 0.6, 0);
    s.add(m);
  };
  const dir = sun.clone().normalize();
  box(5, 5, 6, dir.clone().multiplyScalar(14), 0xfff3e4);                 // the sun, as a big soft glow
  box(1.4, 10, 3.2, new Vector3(-dir.x * 9, 4, -9));                      // a tall strip behind, across from the sun
  box(14, 2.4, 1.5, new Vector3(0, 2.2, 13));                            // front fill
  box(10, 10, 1.6, new Vector3(0, 13, 0));                               // overhead
  box(9, 3.2, 2.6, new Vector3(10, 1.6, 9));                             // a long box low on each front side:
  box(9, 3.2, 2.6, new Vector3(-10, 1.6, 9));                            // the sheen across the lacquered faces
  return s;
}

export interface Passage {
  /** canvas size in CSS pixels and the pixel ratio to draw at */
  resize(width: number, height: number, ratio: number): void;
  /** pointer over the hero, -1..1 on both axes */
  pointer(x: number, y: number): void;
  /** how far the hero has scrolled away, 0..1 */
  scroll(p: number): void;
  /** advance time by dt seconds and draw */
  frame(dt: number): void;
  /** true once the fins have risen (always true for a still) */
  readonly settled: boolean;
  /** lower the cost on a slow machine */
  lighten(): void;
  dispose(): void;
}

export function createPassage(
  canvas: HTMLCanvasElement,
  opts: { preset?: PassagePreset; live?: boolean; still?: boolean; rtl?: boolean; frame?: Partial<Framing> } = {},
): Passage {
  const F: Framing = { ...FRAMES[opts.preset ?? 'hero'], ...opts.frame };
  const live = !!opts.live;
  const side = opts.rtl ? -1 : 1;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: !!opts.still, powerPreference: 'high-performance' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.localClippingEnabled = true;
  renderer.transmissionResolutionScale = live ? 0.7 : 1;

  const scene = new Scene();
  scene.background = new Color(STAGE);
  scene.fog = new Fog(STAGE, 6, 14);

  const sunAt = new Vector3(F.sun[0] * side, F.sun[1], F.sun[2]);
  const pmrem = new PMREMGenerator(renderer);
  const room = sky(sunAt);
  scene.environment = pmrem.fromScene(room, 0.03).texture;
  scene.environmentIntensity = 0.9;
  room.traverse((o) => {
    const m = o as Mesh;
    if (m.isMesh) { m.geometry.dispose(); (m.material as MeshBasicMaterial).dispose(); }
  });
  pmrem.dispose();

  // light: a low warm sun that casts the shadows, a cool sky fill
  const centre = new Vector3(0, 0, BACK / 2);
  const sun = new DirectionalLight(0xfff5ea, 2.4);
  sun.target.position.copy(centre);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -4.2, right: 4.2, top: 4.2, bottom: -4.2, near: 0.5, far: 24 });
  sun.shadow.radius = 2.5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.012;
  scene.add(sun, sun.target);
  scene.add(new HemisphereLight(0xf2f6fc, 0xcdd5df, 0.35));
  const placeSun = (drift: number) => {
    const a = Math.atan2(sunAt.x, sunAt.z) + drift;
    const flat = Math.hypot(sunAt.x, sunAt.z);
    sun.position.set(centre.x + Math.sin(a) * flat, sunAt.y, centre.z + Math.cos(a) * flat);
  };
  placeSun(0);

  // materials: fins are clipped at the floor, so they can rise out of it
  const floorClip = [new Plane(new Vector3(0, 1, 0), 0)];
  const lacquer = new MeshPhysicalMaterial({
    color: NAVY, metalness: 0.55, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.14, vertexColors: true,
    clippingPlanes: floorClip, clipShadows: true,
  });
  const ceramic = new MeshPhysicalMaterial({
    color: 0xe8ebee, metalness: 0, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.26, vertexColors: true,
    clippingPlanes: floorClip, clipShadows: true,
  });
  const glass = new MeshPhysicalMaterial({
    color: 0xf4f8fd, metalness: 0, roughness: 0.28, transmission: 1, thickness: 0.2, ior: 1.5,
    attenuationColor: new Color(0xb9cfea), attenuationDistance: 1.2, clearcoat: 1, clearcoatRoughness: 0.06,
    specularIntensity: 1, clippingPlanes: floorClip, clipShadows: true,
  });
  const red = new MeshPhysicalMaterial({ color: RED, metalness: 0.1, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12 });

  // the fins
  const finGeo = finGeometry();
  const frameGeo = BAND > 0 ? finGeometry(BAND, TF) : finGeo;
  const fins: Mesh[] = [];
  for (let i = 0; i < N; i++) {
    const m = new Mesh(i === 0 || i === GLASS ? finGeo : frameGeo, i === 0 ? lacquer : i === GLASS ? glass : ceramic);
    m.position.set(0, 0, -i * GAP);
    m.castShadow = i !== GLASS;
    m.receiveShadow = true;
    fins.push(m);
    scene.add(m);
  }

  // a faint reflection, as on polished stone: a mirrored copy of the opaque fins under a floor that lets 9% through
  const below = [new Plane(new Vector3(0, -1, 0), 0)];
  const mirrorMats = new Map<MeshPhysicalMaterial, MeshPhysicalMaterial>();
  for (const m of [lacquer, ceramic]) {
    const c = m.clone();
    c.clippingPlanes = below;
    // the deeper a point lies under the floor, the more it melts into the page colour (in output colours, like fog)
    c.onBeforeCompile = (sh) => {
      sh.uniforms.pageColour = { value: new Vector3(0xf4 / 255, 0xf6 / 255, 0xf8 / 255) };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vBelow;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\nvBelow = -(modelMatrix * vec4(transformed, 1.0)).y;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vBelow;\nuniform vec3 pageColour;')
        .replace('#include <fog_fragment>', '#include <fog_fragment>\ngl_FragColor.rgb = mix(gl_FragColor.rgb, pageColour, smoothstep(0.0, 0.75, vBelow));');
    };
    mirrorMats.set(m, c);
  }
  const mirror = new Group();
  mirror.scale.y = -1;
  const echoes: Mesh[] = [];
  fins.forEach((f, i) => {
    if (i === GLASS) return;
    const e = new Mesh(f.geometry, mirrorMats.get(f.material as MeshPhysicalMaterial));
    e.position.copy(f.position);
    echoes[i] = e;
    mirror.add(e);
  });
  scene.add(mirror);

  // the red line: grows from its front end towards the back
  const lineLen = LINE.from - LINE.to;
  const lineGeo = new BoxGeometry(LINE.width, 0.006, lineLen);
  lineGeo.translate(0, 0.003, -lineLen / 2);
  const line = new Mesh(lineGeo, red);
  line.position.z = LINE.from;
  line.receiveShadow = true;
  scene.add(line);

  // the floor: the page colour itself, carrying the shadows and the faint stone joints
  const floorGeo = new PlaneGeometry(40, 40);
  floorGeo.rotateX(-Math.PI / 2);
  const shadowMat = new ShadowMaterial({ color: 0x0b1d2d, opacity: 0.24 });
  const floor = new Mesh(floorGeo, shadowMat);
  floor.receiveShadow = true;
  floor.renderOrder = 2;
  const glossMat = new MeshBasicMaterial({ color: STAGE, transparent: true, opacity: 0.91, toneMapped: false, depthWrite: false });
  const gloss = new Mesh(floorGeo, glossMat);
  gloss.renderOrder = 1;
  scene.add(gloss, floor);
  const JS = 13;
  const jointsTex = jointsTexture(JS, 4.96, BACK / 2);
  const jointsGeo = new PlaneGeometry(JS, JS);
  jointsGeo.rotateX(-Math.PI / 2);
  const jointsMat = new MeshBasicMaterial({ map: jointsTex, transparent: true, depthWrite: false });
  const joints = new Mesh(jointsGeo, jointsMat);
  joints.position.set(0, 0.0005, BACK / 2);
  joints.renderOrder = 3;
  scene.add(joints);

  // ---------- camera ----------
  const camera = new PerspectiveCamera(F.fov, 1, 0.1, 60);
  let width = 1, height = 1, dist = 6;
  const frontCorners: Vector3[] = [];
  for (const x of [-W / 2, W / 2]) for (const y of [0, H]) for (const z of [-T / 2, T / 2]) frontCorners.push(new Vector3(x, y, z));
  const v = new Vector3();
  const place = (d: number, yaw: number, pitch: number, walk: number) => {
    const az = F.az * side + yaw, el = F.el + pitch;
    const lx = F.look[0], ly = F.look[1], lz = F.look[2] - walk;
    camera.position.set(lx + d * Math.sin(az) * Math.cos(el), ly + d * Math.sin(el), lz + d * Math.cos(az) * Math.cos(el));
    camera.lookAt(lx, ly, lz);
    camera.updateMatrixWorld();
  };
  const bounds = () => {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of frontCorners) {
      v.copy(p).project(camera);
      x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y);
    }
    return { x0, x1, y0, y1 };
  };
  // find the distance that gives the front fin its size, then shift the lens (not the camera) to put it in place
  const fit = () => {
    camera.aspect = width / height;
    camera.clearViewOffset();
    camera.updateProjectionMatrix();
    for (let i = 0; i < 10; i++) {
      place(dist, 0, 0, 0);
      const b = bounds();
      dist *= Math.max((b.y1 - b.y0) / 2 / F.size, (b.x1 - b.x0) / 2 / F.maxW);
    }
    place(dist, 0, 0, 0);
    const b = bounds();
    const tx = (opts.rtl ? 1 - F.at[0] : F.at[0]) * 2 - 1;
    const ty = 1 - F.at[1] * 2;
    camera.setViewOffset(width, height, ((b.x0 + b.x1) / 2 - tx) / 2 * width, (ty - (b.y0 + b.y1) / 2) / 2 * height, width, height);
    const fog = scene.fog as Fog;
    fog.near = dist * 0.92;
    fog.far = dist + 4.6;
  };

  // ---------- motion ----------
  let time = live ? 0 : 1e3;
  let px = 0, py = 0, yaw = 0, pitch = 0, scrolled = 0, walk = 0, light = false;
  const START = 0.15, STEP = 0.13, RISE = 1.3;
  const lineStart = START + 3 * STEP + 0.4;
  const settledAt = Math.max(START + (N - 1) * STEP + RISE, lineStart + 1.3);
  const draw = () => {
    for (let i = 0; i < N; i++) {
      const p = easeOut(clamp01((time - (START + (N - 1 - i) * STEP)) / RISE));
      fins[i].position.y = -(H + 0.03) * (1 - p);
      fins[i].visible = p > 0;
      if (echoes[i]) { echoes[i].position.y = fins[i].position.y; echoes[i].visible = p > 0; }
    }
    const lp = easeOut(clamp01((time - lineStart) / 1.3));
    line.scale.z = Math.max(1e-4, lp);
    line.visible = lp > 0;
    const push = 1 + 0.07 * (1 - easeOut(clamp01(time / 2.8)));
    placeSun(live ? Math.sin(time * 0.22) * 0.07 : 0);
    place(dist * push, yaw, pitch, walk);
    renderer.render(scene, camera);
  };

  return {
    resize(w, h, ratio) {
      width = Math.max(1, Math.round(w));
      height = Math.max(1, Math.round(h));
      renderer.setPixelRatio(light ? Math.min(ratio, 1.2) : ratio);
      renderer.setSize(width, height, false);
      fit();
    },
    pointer(x, y) { px = x; py = y; },
    scroll(p) { scrolled = clamp01(p); },
    frame(dt) {
      time += dt;
      const k = 1 - Math.exp(-dt * 2.6);
      yaw += (px * 0.075 - yaw) * k;
      pitch += (-py * 0.035 - pitch) * k;
      walk += (scrolled * 1.5 - walk) * (1 - Math.exp(-dt * 6));
      if (!live) { yaw = pitch = walk = 0; }
      draw();
    },
    get settled() { return time >= settledAt; },
    lighten() {
      if (light) return;
      light = true;
      renderer.setPixelRatio(Math.min(renderer.getPixelRatio(), 1.2));
      renderer.setSize(width, height, false);
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
      glass.transmission = 0;
      glass.transparent = true;
      glass.opacity = 0.35;
      glass.needsUpdate = true;
    },
    dispose() {
      finGeo.dispose(); frameGeo.dispose(); lineGeo.dispose(); floorGeo.dispose(); jointsGeo.dispose(); jointsTex.dispose();
      for (const m of [lacquer, ceramic, glass, red, shadowMat, glossMat, jointsMat, ...mirrorMats.values()]) m.dispose();
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
