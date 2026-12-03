/**
 * src/scripts/light-table/board.ts — THE BOARD
 *
 * The pan/zoom state's one owner: clamping, painting, framing, sheets
 * and every animated move. Input, the album arrival and the notebook
 * all move the board through here.
 *
 * TWO RULES THAT EVERYTHING ELSE DEPENDS ON:
 *
 *  1. Any animation targets settled(), never a raw position. The frame
 *     after an animation ends runs clampPan, and an end the clamp
 *     disagrees with is a visible jump.
 *  2. Resting views centre on the VISIBLE BAND — the part of the
 *     viewport the notebook doesn't cover — through panFor(). The one
 *     exception is the opening view (centerOnScreen), which keeps the
 *     composed full-screen framing and lets clampPan move a sheet
 *     clear of the notebook when it fits inside the band.
 */
import type { SheetRecord, View } from './types';

export const MIN_SCALE = 0.2;
export const MAX_SCALE = 1.6;
/** Board units of slack around the plates. */
export const EDGE_PAD = 160;
/** Below this viewport width the board behaves as a phone. */
export const NARROW_PX = 768;

/** ms of stillness before the settle pass (level of detail, sheet tracking). */
const SETTLE_MS = 160;
const SHEET_GLIDE_MS = 620;
const PAN_GLIDE_MS = 460;

export const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
const easeOut = (u: number) => 1 - Math.pow(1 - u, 3);

export type Board = ReturnType<typeof createBoard>;

export function createBoard(o: {
  viewport: HTMLElement;
  table: HTMLElement;
  hud: HTMLElement | null;
  view: View;
  sheets: SheetRecord[];
  sheetMarks: HTMLElement[];
  reduceMotion: boolean;
  signal: AbortSignal;
  /** The level-of-detail pass. Run on settle, and against a glide's destination before it starts. */
  runLod: () => void;
}) {
  const { viewport, table, hud, view, sheets, sheetMarks, reduceMotion, signal, runLod } = o;

  /* WHOLE-DESK bounds. clampPan uses these, so panning is free across
     every sheet — they are laid side by side on one surface, and walling
     each one off would undo the reason for that. */
  const desk = {
    minX: Number(table.dataset.minX) - EDGE_PAD,
    minY: Number(table.dataset.minY) - EDGE_PAD,
    maxX: Number(table.dataset.maxX) + EDGE_PAD,
    maxY: Number(table.dataset.maxY) + EDGE_PAD,
  };
  const homeX = Number(table.dataset.centerX) || (desk.minX + desk.maxX) / 2;
  const homeY = Number(table.dataset.centerY) || (desk.minY + desk.maxY) / 2;

  const vw = () => viewport.clientWidth;
  const vh = () => viewport.clientHeight;
  /* Read live everywhere. An init-time value goes stale the moment a
     phone is rotated. */
  const isNarrow = () => vw() < NARROW_PX;

  /* Off only while the album handoff is in flight: its opening frame is
     deliberately outside the legal range, and it ends inside it. */
  let noClamp = false;

  /* ── THE NOTEBOOK'S FOOTPRINT ─────────────────────────────────────
     On a phone the notebook spans most of the width, so it is a TOP
     BAND; on anything wider it is a LEFT PANEL. Insetting the wrong axis
     reserves a strip where nothing is in the way while leaving the sheet
     centred behind the panel. Each inset is capped at half its axis so
     the notebook can never leave the desk with nowhere to go.

     Cached, because clampPan runs on every frame and a rect read is a
     layout read. Re-measured at init (before any framing), on resize,
     and when the notebook opens or shuts. */
  let topInset = 0;
  let leftInset = 0;

  const measureInset = () => {
    topInset = 0;
    leftInset = 0;
    if (!hud) return;
    const r = hud.getBoundingClientRect();
    if (r.width / vw() > 0.6) topInset = Math.min(r.bottom + 12, vh() * 0.55);
    else leftInset = Math.min(r.right + 16, vw() * 0.5);
  };

  const insets = () => ({ top: topInset, left: leftInset });

  const bandCenter = () => ({
    x: leftInset + (vw() - leftInset) / 2,
    y: topInset + (vh() - topInset) / 2,
  });

  /** The pan that puts board point (cx, cy) at the band's centre at scale s. */
  const panFor = (cx: number, cy: number, s: number): View => {
    const b = bandCenter();
    return { x: b.x - cx * s, y: b.y - cy * s, s };
  };

  /* ── THE CLAMP ──────────────────────────────────────────────────
     The viewport's CENTRE stays on the desk, not the whole viewport.
     The stricter rule cannot be satisfied together with centring a
     sheet at either end of the desk. Content smaller than the band is
     centred in the band. */
  const clampPan = () => {
    if (noClamp) return;
    const cw = (desk.maxX - desk.minX) * view.s;
    const ch = (desk.maxY - desk.minY) * view.s;
    const availW = vw() - leftInset;
    const availH = vh() - topInset;
    const midX = (leftInset + vw()) / 2;
    const midY = (topInset + vh()) / 2;

    view.x = cw <= availW
      ? leftInset + (availW - cw) / 2 - desk.minX * view.s
      : clamp(view.x, midX - desk.maxX * view.s, midX - desk.minX * view.s);

    view.y = ch <= availH
      ? topInset + (availH - ch) / 2 - desk.minY * view.s
      : clamp(view.y, midY - desk.maxY * view.s, midY - desk.minY * view.s);
  };

  /** Run fn with the view temporarily set to v, then put it back. */
  const withView = <T>(v: View, fn: () => T): T => {
    const saved = { ...view };
    Object.assign(view, v);
    try {
      return fn();
    } finally {
      Object.assign(view, saved);
    }
  };

  /** Where v WILL end up once clamped, without moving anything. Always
      clamps, even mid-handoff — the handoff asks it for its end frame. */
  const settled = (v: View): View => {
    const nc = noClamp;
    noClamp = false;
    try {
      return withView(v, () => {
        clampPan();
        return { ...view };
      });
    } finally {
      noClamp = nc;
    }
  };

  /* ── PAINT ──────────────────────────────────────────────────────
     The board's transform and the desk's ruling are ONE operation. The
     plat is painted on the viewport and the board slides across it, so
     the ruling never stops at the board's edge; writing both together
     means they can never drift apart by a frame. */
  const paint = () => {
    table.style.transform = `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.s})`;
    viewport.style.setProperty('--plat-k', String(view.s));
    viewport.style.setProperty('--plat-x', `${view.x}px`);
    viewport.style.setProperty('--plat-y', `${view.y}px`);
  };

  let frame = 0;
  let settleTimer = 0;
  let gliding = 0;

  const scheduleSettle = () => {
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      runLod();
      markSheet(sheetUnderView());
      settleIntoSheet();
    }, SETTLE_MS);
  };

  /** Batch a move into the next frame: clamp, paint, then settle. */
  const commit = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      clampPan();
      paint();
      scheduleSettle();
    });
  };

  /* ── SHEETS ─────────────────────────────────────────────────────
     Sheets are regions of one desk, not pages. Framing works on the
     active sheet; panning is free across all of them. */
  let activeSheet = 0;

  /** The framing bounds: the active sheet, or the whole desk when the
      gallery never named any. */
  const sheetFrame = () => {
    const sh = sheets[activeSheet];
    if (!sh) return desk;
    return {
      minX: sh.minX - EDGE_PAD,
      minY: sh.minY - EDGE_PAD,
      maxX: sh.maxX + EDGE_PAD,
      maxY: sh.maxY + EDGE_PAD,
    };
  };

  const markSheet = (k: number) => {
    if (k === activeSheet || !sheets[k]) return;
    activeSheet = k;
    sheetMarks.forEach((m) =>
      m.setAttribute('data-current', String(Number(m.dataset.sheet) === k)),
    );
  };

  /** The sheet whose centre is nearest a board point. */
  const nearestSheet = (x: number, y: number) => {
    if (sheets.length < 2) return 0;
    let best = 0;
    let bestD = Infinity;
    for (const sh of sheets) {
      const d = Math.hypot(sh.cx - x, sh.cy - y);
      if (d < bestD) {
        bestD = d;
        best = sh.i;
      }
    }
    return best;
  };

  /** Which sheet you are over — keeps the rail honest while panning. */
  const sheetUnderView = () => {
    const b = bandCenter();
    return nearestSheet((b.x - view.x) / view.s, (b.y - view.y) / view.s);
  };

  const sheetOfPlate = (el: HTMLElement) =>
    nearestSheet(el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2);

  /* ── FRAMING ────────────────────────────────────────────────────── */

  /** The one place a sheet's fit is worked out: the button and the
      rail can never land a sheet in two different places. */
  const fitTarget = () => {
    const pad = isNarrow() ? 20 : 64;
    const f = sheetFrame();
    const availW = vw() - leftInset;
    const availH = vh() - topInset;
    return {
      cx: (f.minX + f.maxX) / 2,
      cy: (f.minY + f.maxY) / 2,
      s: clamp(
        Math.min((availW - pad * 2) / (f.maxX - f.minX), (availH - pad * 2) / (f.maxY - f.minY)),
        MIN_SCALE,
        1,
      ),
    };
  };

  /* How a phone should arrive. Fitting both axes is right for a button
     called "fit board" and wrong as an arrival: a landscape sheet in a
     portrait viewport is bound by width and lands as a strip of tiny
     squares. A light table is a thing you stand over part of, so a
     phone fills the band below the notebook with the sheet's HEIGHT and
     pans. Scale capped at 0.5 so a short sheet isn't blown up. */
  const narrowView = () => {
    const f = sheetFrame();
    const availH = vh() - topInset - 24;
    return {
      cx: (f.minX + f.maxX) / 2,
      cy: (f.minY + f.maxY) / 2,
      s: clamp(availH / (f.maxY - f.minY), MIN_SCALE, 0.5),
    };
  };

  /** The composed opening view: a phone stands over its sheet, a
      desktop sees the gallery's chosen centre at 0.65 — UNLESS the visit
      named a plate on another sheet (?plate=, or the album handing over
      a plate with ?from=). Then the desktop opens on that sheet's centre
      instead, or the board would open on sheet one behind a plate on
      sheet three, and the album's handoff would dolly back to a sheet
      the plate isn't on. */
  const defaultView = () => {
    if (isNarrow()) return narrowView();
    const sh = sheets[activeSheet];
    if (sh && nearestSheet(homeX, homeY) !== activeSheet) return { cx: sh.cx, cy: sh.cy, s: 0.65 };
    return { cx: homeX, cy: homeY, s: 0.65 };
  };

  /* ── MOTION ─────────────────────────────────────────────────────── */

  /** Anything the reader does to the board — grab, wheel, key — wins
      over a glide in flight. */
  const stopGlide = () => {
    if (!gliding) return;
    cancelAnimationFrame(gliding);
    gliding = 0;
  };

  /* One tween for every glide. `gliding` is CLEARED at the end, not left
     holding a spent rAF id: other code reads it as "is something in
     flight", and a spent id is still truthy. Reduced motion gets a cut
     to the same destination. */
  const tween = (to: View, ms: number) => {
    stopGlide();
    if (reduceMotion) {
      Object.assign(view, to);
      commit();
      return;
    }
    const from = { ...view };
    const t0 = performance.now();
    const step = (t: number) => {
      const e = easeOut(Math.min(1, (t - t0) / ms));
      view.x = from.x + (to.x - from.x) * e;
      view.y = from.y + (to.y - from.y) * e;
      view.s = from.s + (to.s - from.s) * e;
      paint();
      if (e < 1) {
        gliding = requestAnimationFrame(step);
        return;
      }
      gliding = 0;
      commit();
    };
    gliding = requestAnimationFrame(step);
  };

  const fitBoard = () => {
    const t = fitTarget();
    stopGlide();
    Object.assign(view, panFor(t.cx, t.cy, t.s));
    commit();
  };

  /* Flipping a sheet SLIDES the desk — a cut would make sheets look like
     pages. The destination is warmed through the level-of-detail pass
     BEFORE the glide, or it arrives at the resolution it had while off
     screen and sharpens a beat after landing. */
  const glideToSheet = (k: number) => {
    if (!sheets[k]) return;
    markSheet(k);
    const t = isNarrow() ? narrowView() : fitTarget();
    const to = settled(panFor(t.cx, t.cy, t.s));
    withView(to, runLod);
    tween(to, SHEET_GLIDE_MS);
  };

  /** Pan-only glide to a board point, keeping the reader's scale. */
  const glidePanTo = (cx: number, cy: number) => {
    tween(settled(panFor(cx, cy, view.s)), PAN_GLIDE_MS);
  };

  /* A gutter at a phone's scale is half the screen of bare desk. Free
     panning stays, but ending a drag parked between sheets settles the
     nearest one back under you. Phones only — a desktop has room enough
     to see where it is. */
  const settleIntoSheet = () => {
    if (!isNarrow() || sheets.length < 2 || gliding) return;
    const cx = (bandCenter().x - view.x) / view.s;
    const onPaper = sheets.some((sh) => cx >= sh.minX - EDGE_PAD && cx <= sh.maxX + EDGE_PAD);
    if (onPaper) return;
    const sh = sheets[sheetUnderView()];
    if (sh) glidePanTo(sh.cx, sh.cy);
  };

  /** Zoom about a client point, keeping it fixed under the pointer. */
  const zoomAt = (clientX: number, clientY: number, factor: number) => {
    const rect = viewport.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const next = clamp(view.s * factor, MIN_SCALE, MAX_SCALE);
    const k = next / view.s;
    view.x = px - (px - view.x) * k;
    view.y = py - (py - view.y) * k;
    view.s = next;
    commit();
  };

  /** Keyboard zoom: about the centre of the band, not the screen. */
  const zoomAtBand = (factor: number) => {
    const rect = viewport.getBoundingClientRect();
    const b = bandCenter();
    zoomAt(rect.left + b.x, rect.top + b.y, factor);
  };

  /** Full-viewport centring, without the band. Used by the opening view
      and the album handoff — see rule 2 above. */
  const screenPan = (cx: number, cy: number, s: number): View => ({
    x: vw() / 2 - cx * s,
    y: vh() / 2 - cy * s,
    s,
  });

  const centerOnScreen = (cx: number, cy: number, s: number) => {
    Object.assign(view, screenPan(cx, cy, clamp(s, MIN_SCALE, MAX_SCALE)));
    commit();
  };

  /** Straight to the screen, skipping commit's batching and the clamp —
      for an animation that owns its own frames. */
  const paintScreenView = (cx: number, cy: number, s: number) => {
    Object.assign(view, screenPan(cx, cy, s));
    paint();
  };

  signal.addEventListener(
    'abort',
    () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(gliding);
      window.clearTimeout(settleTimer);
    },
    { once: true },
  );

  return {
    view,
    insets,
    measureInset,
    commit,
    paint,
    settled,
    setNoClamp: (on: boolean) => {
      noClamp = on;
    },
    zoomAt,
    zoomAtBand,
    fitBoard,
    glideToSheet,
    glidePanTo,
    stopGlide,
    defaultView,
    centerOnScreen,
    paintScreenView,
    screenPan,
    markSheet,
    sheetOfPlate,
  };
}
