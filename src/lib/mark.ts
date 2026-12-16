// The SAMORI mark (the M), redrawn clean (redesign-home, 2026-12-16): one closed outline of 253 points,
// x from -2 to 2 and y from -1 to 1 (y up). The same points draw the header logo (SVG, at build time),
// the 3D mark of the home hero (src/three/hero-mark.ts) and the small mark painted on the project pictures.
// Source: samori-redesign/logo/mark-outline.json from the design package.
import points from './mark-outline.json';

export const MARK = points as [number, number][];

/** SVG path of the mark with y flipped for screen space; viewBox "-2.03 -1.06 4.06 2.12". */
export const MARK_PATH = 'M' + MARK.map(([x, y]) => `${x} ${-y}`).join('L') + 'Z';
export const MARK_VIEWBOX = '-2.03 -1.06 4.06 2.12';

/** The same path with y up (for a canvas that is flipped with scale(1, -1)). */
export const MARK_PATH_UP = 'M' + MARK.map(([x, y]) => `${x} ${y}`).join('L') + 'Z';
