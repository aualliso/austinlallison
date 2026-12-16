// film-geometry.mjs: shared by film-crops.mjs and film-corners.mjs, so the
// detector and the corner editor produce exactly the same correction.

export const MARGIN = 0.05;                 // black kept around the picture, each side
export const CANVAS = { w: 1280, h: 960 };  // every reel ends up on this frame

const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

// Grow the four corners outward about their centre by the margin on every side.
export function grow(q, m) {
  const cx = (q.tl[0] + q.tr[0] + q.bl[0] + q.br[0]) / 4;
  const cy = (q.tl[1] + q.tr[1] + q.bl[1] + q.br[1]) / 4;
  const k = 1 + 2 * m;
  return Object.fromEntries(Object.entries(q).map(([key, [x, y]]) => [key, [cx + (x - cx) * k, cy + (y - cy) * k]]));
}

// Width, height, proportions, tilt and keystone of a set of corners.
export function measure(q) {
  const w = (dist(q.tl, q.tr) + dist(q.bl, q.br)) / 2;
  const h = (dist(q.tl, q.bl) + dist(q.tr, q.br)) / 2;
  const tilt = (Math.atan2(q.tr[1] - q.tl[1], q.tr[0] - q.tl[0]) + Math.atan2(q.br[1] - q.bl[1], q.br[0] - q.bl[0])) / 2;
  const keyH = Math.abs(dist(q.tl, q.tr) - dist(q.bl, q.br)) / w;
  const keyV = Math.abs(dist(q.tl, q.bl) - dist(q.tr, q.br)) / h;
  return { w, h, aspect: w / h, tiltDeg: (tilt * 180) / Math.PI, keystone: Math.max(keyH, keyV) };
}

// Where the picture (with margin) sits on the canvas.
export function placement(q, margin) {
  const m = measure(grow(q, margin));
  const s = Math.min(CANVAS.w / m.w, CANVAS.h / m.h);
  const even = (v) => Math.max(2, Math.round(v / 2) * 2);
  const ow = even(m.w * s), oh = even(m.h * s);
  return { ow, oh, ox: (CANVAS.w - ow) / 2, oy: (CANVAS.h - oh) / 2 };
}

// The exact ffmpeg filter chain the encode will use.
export function buildFilter(q, margin, frame) {
  const g = grow(q, margin);
  const c = (p) => [Math.min(frame.w, Math.max(0, p[0])).toFixed(1), Math.min(frame.h, Math.max(0, p[1])).toFixed(1)];
  const [tl, tr, bl, br] = [c(g.tl), c(g.tr), c(g.bl), c(g.br)];
  const { ow, oh } = placement(q, margin);
  return [
    `perspective=x0=${tl[0]}:y0=${tl[1]}:x1=${tr[0]}:y1=${tr[1]}:x2=${bl[0]}:y2=${bl[1]}:x3=${br[0]}:y3=${br[1]}:sense=source:interpolation=cubic`,
    `scale=${ow}:${oh}:flags=lanczos`,
    `pad=${CANVAS.w}:${CANVAS.h}:(ow-iw)/2:(oh-ih)/2:black`,
    'setsar=1',
  ].join(',');
}

export const roundQuad = (q) => q && Object.fromEntries(Object.entries(q).map(([k, [x, y]]) => [k, [+x.toFixed(1), +y.toFixed(1)]]));
