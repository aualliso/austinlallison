/**
 * src/scripts/light-table/lod.ts — LEVEL OF DETAIL
 *
 * The board is a CSS transform, and no declarative image feature can see
 * through one: `sizes` resolves against layout, density descriptors
 * against DPR, and neither knows a 300-unit plate is drawn at 14% of
 * that. So the pick is made here, from the number that decides it —
 * the image's width × board scale × pixel ratio — choosing among the
 * four sizes the image pipeline already builds (160 / 280 / 700 / 1400,
 * carried in each <img>'s data-lod as `width|url` pairs).
 *
 * UPGRADE ONLY. A file already fetched costs nothing to keep, and never
 * stepping down means a zoom-out cannot thrash the network.
 *
 * CULLED to the visible board plus a margin, so panning upgrades what
 * you're arriving at, not every plate at once.
 *
 * Rectangles are measured ONCE. Plate positions are static inline styles
 * that never move; re-reading them per pass would be several layout
 * reads per plate on every settle.
 */
import type { View } from './types';

const LOOKAHEAD = 260; // board units of margin around the view
const MAX_DPR = 3; // past this the top rung is the ceiling anyway

type LodPlate = {
  img: HTMLImageElement;
  x: number;
  y: number;
  w: number;
  h: number;
  /** The IMAGE's width — narrower than the plate by the mat — is what has to carry the pixels. */
  iw: number;
  rungs: { w: number; src: string }[];
  /** The rung reached so far. Only ever climbs. */
  at: number;
};

export function createLod(viewport: HTMLElement, table: HTMLElement, view: View) {
  const plates: LodPlate[] = [];

  table.querySelectorAll<HTMLElement>('.plate').forEach((el) => {
    const img = el.querySelector<HTMLImageElement>('img');
    const spec = img?.dataset.lod;
    if (!img || !spec) return;
    const rungs = spec
      .split(',')
      .map((r) => {
        const [w, src] = r.split('|');
        return { w: Number(w), src: src || '' };
      })
      .filter((r) => r.w > 0 && r.src);
    if (!rungs.length) return;
    plates.push({
      img,
      x: el.offsetLeft,
      y: el.offsetTop,
      w: el.offsetWidth,
      h: el.offsetHeight,
      iw: img.offsetWidth || el.offsetWidth,
      rungs,
      at: 0,
    });
  });

  /** One pass against the current view. Callers that want it run
      against a FUTURE view wrap it in board's withView via glideToSheet. */
  const run = () => {
    if (!plates.length) return;
    const x0 = -view.x / view.s - LOOKAHEAD;
    const y0 = -view.y / view.s - LOOKAHEAD;
    const x1 = (viewport.clientWidth - view.x) / view.s + LOOKAHEAD;
    const y1 = (viewport.clientHeight - view.y) / view.s + LOOKAHEAD;
    const density = view.s * Math.min(window.devicePixelRatio || 1, MAX_DPR);

    for (const p of plates) {
      if (p.at >= p.rungs.length - 1) continue;
      if (p.x + p.w < x0 || p.x > x1 || p.y + p.h < y0 || p.y > y1) continue;

      const need = p.iw * density;
      let want = p.rungs.findIndex((r) => r.w >= need);
      if (want < 0) want = p.rungs.length - 1;
      if (want <= p.at) continue;
      p.at = want;
      p.img.src = p.rungs[want].src;
    }
  };

  return { run };
}
