// The live sculpture of the home hero. Loaded on demand by src/components/Hero.astro, only on a desktop with a
// fine pointer, WebGL 2, no data saver and no reduced motion; everyone else keeps the still (src/assets/3d/hero.webp).
// The canvas fades in over the still once its first frame is drawn, so the swap is invisible.
// It turns toward the pointer, drifts apart a little as the hero scrolls away, and stops drawing when the hero
// is off screen or the tab is hidden. A slow machine gets a lighter drawing; a very slow one keeps the still.
import { createEmblem } from './emblem';

export function startHero(stage: HTMLElement): void {
  const hero = (stage.closest('[data-hero]') as HTMLElement | null) ?? stage;
  const canvas = document.createElement('canvas');
  canvas.className = 'stage-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  stage.append(canvas);

  let em: ReturnType<typeof createEmblem>;
  try {
    em = createEmblem(canvas, 'hero', { live: true });
  } catch {
    canvas.remove();
    return;
  }

  const ratio = () => Math.min(window.devicePixelRatio || 1, 1.75);
  const fit = () => {
    const r = stage.getBoundingClientRect();
    em.resize(r.width, r.height, ratio());
  };
  fit();
  new ResizeObserver(fit).observe(stage);

  hero.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    const x = ((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2));
    const y = ((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2));
    em.pointer(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
  }, { passive: true });
  hero.addEventListener('pointerleave', () => em.pointer(0, 0));

  let visible = true, running = false, stopped = false, first = true, last = 0;
  // speed check: skip 15 warm-up frames, then judge two windows of 60 frames
  let warm = 15, n = 0, sum = 0, checks = 0;
  const loop = (time: number) => {
    if (stopped || !visible || document.hidden) { running = false; return; }
    const dt = last ? Math.min(0.05, (time - last) / 1000) : 1 / 60;
    last = time;
    const r = hero.getBoundingClientRect();
    em.scroll(Math.max(0, Math.min(1, -r.top / Math.max(1, r.height))));
    em.frame(dt);
    if (first) {
      first = false;
      requestAnimationFrame(() => stage.classList.add('is-live'));
    }
    if (checks < 2) {
      if (warm > 0) warm--;
      else if (++n, (sum += dt), n === 60) {
        const avg = sum / 60;
        n = 0; sum = 0; checks++;
        if (checks === 1) { if (avg > 1 / 34) em.lighten(); else checks = 2; }
        else if (avg > 1 / 22) { stopped = true; running = false; stage.classList.remove('is-live'); return; }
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
