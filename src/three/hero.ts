// The live «M passage» of the home hero (src/three/passage.ts). Loaded by src/components/Hero.astro only on a desktop
// with a fine pointer, WebGL 2, no data saver and no reduced motion; everyone else keeps the rendered stills.
// The canvas fills the whole first screen behind the text and fades in with its first frame; the frames then rise.
// It follows the pointer a little, walks along the passage as the hero scrolls away, and stops drawing when the hero
// is off screen or the tab is hidden (the sun's slow drift is the only motion while nobody moves).
// A slow machine gets a lighter drawing; a very slow one gets the still back (`fail`).
import { createPassage } from './passage';

export function startHero(stage: HTMLElement, fail: () => void): void {
  const hero = (stage.closest('[data-hero]') as HTMLElement | null) ?? stage;
  const canvas = document.createElement('canvas');
  canvas.className = 'stage-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  stage.append(canvas);

  let scene: ReturnType<typeof createPassage>;
  try {
    scene = createPassage(canvas, { preset: 'hero', live: true, rtl: document.documentElement.dir === 'rtl' });
  } catch {
    canvas.remove();
    fail();
    return;
  }

  const ratio = () => Math.min(window.devicePixelRatio || 1, 1.5);
  const fit = () => {
    const r = stage.getBoundingClientRect();
    scene.resize(r.width, r.height, ratio());
  };
  fit();
  new ResizeObserver(fit).observe(stage);

  hero.addEventListener('pointermove', (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const r = hero.getBoundingClientRect();
    const y = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
    scene.pointer(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
  }, { passive: true });
  hero.addEventListener('pointerleave', () => scene.pointer(0, 0));

  let visible = true, running = false, stopped = false, first = true, last = 0;
  // speed check once the frames have risen: skip 15 frames, then judge two windows of 60 frames
  let warm = 15, n = 0, sum = 0, checks = 0;
  const loop = (time: number) => {
    if (stopped || !visible || document.hidden) { running = false; return; }
    const dt = last ? Math.min(0.05, (time - last) / 1000) : 1 / 60;
    last = time;
    const r = hero.getBoundingClientRect();
    scene.scroll(Math.max(0, Math.min(1, -r.top / Math.max(1, r.height))));
    scene.frame(dt);
    if (first) {
      first = false;
      requestAnimationFrame(() => stage.classList.add('is-live'));
    }
    if (checks < 2 && scene.settled) {
      if (warm > 0) warm--;
      else if (++n, (sum += dt), n === 60) {
        const avg = sum / 60;
        n = 0; sum = 0; checks++;
        if (checks === 1) { if (avg > 1 / 34) scene.lighten(); else checks = 2; }
        else if (avg > 1 / 22) {
          stopped = true; running = false;
          stage.classList.remove('is-live');
          fail();
          setTimeout(() => { canvas.remove(); scene.dispose(); }, 1200);
          return;
        }
      }
    }
    requestAnimationFrame(loop);
  };
  const wake = () => {
    if (!stopped && !running && visible && !document.hidden) { running = true; last = 0; requestAnimationFrame(loop); }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(hero);
  document.addEventListener('visibilitychange', wake);
  wake();
}
