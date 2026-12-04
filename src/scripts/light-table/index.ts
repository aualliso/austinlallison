/**
 * src/scripts/light-table/index.ts — the light table's entry point
 *
 * Reads the page, builds each part and wires them together. The parts:
 *
 *   board.ts     pan/zoom state, clamp, framing, sheets, every glide
 *   lod.ts       which image size each plate loads
 *   arrival.ts   how the board opens: default view, ?plate=, ?from= handoff
 *   hud.ts       the notebook, `fit board`, the sheet rail
 *   input.ts     wheel, drag, pinch, keyboard, keyboard focus
 *   lightbox.ts  the viewing station (<dialog>), including Turn over
 *   turn.ts      holding a plate on the desk and turning it face-down
 *   verso.ts     the back of a print, for both
 *   pageZoom.ts  handing pinch back while the page itself is zoomed
 *   glow.ts      the light each print throws on the dark desk
 *   room.ts      the room's own light, from Lubbock's sky (src/lib/room.ts)
 *   arrange.ts   dev server only: move and resize prints, save to photography.ts
 *
 * The page works without any of this: plates are links to their plate
 * records and the desk scrolls (see the <noscript> rules in
 * [slug].astro). This script is what turns the desk into a light table.
 */
import { createBoard } from './board';
import { createLod } from './lod';
import { openBoard } from './arrival';
import { createHud } from './hud';
import { createInput } from './input';
import { createLightbox } from './lightbox';
import { createDeskTurn } from './turn';
import { watchPageZoom } from './pageZoom';
import { createGlow } from './glow';
import { createRoom } from './room';
import type { PlateRecord, SheetRecord, View } from './types';

const readJson = <T>(id: string, fallback: T): T => {
  const el = document.getElementById(id);
  if (!el?.textContent) return fallback;
  try {
    return JSON.parse(el.textContent) as T;
  } catch {
    return fallback;
  }
};

export function initLightTable() {
  const viewport = document.getElementById('workspace-viewport');
  const table = document.getElementById('light-table');
  const modal = document.getElementById('lightbox-modal');
  if (!viewport || !table || !(modal instanceof HTMLDialogElement)) return;

  // idempotent: the first call and astro:page-load can both arrive
  if (viewport.dataset.tableReady === 'true') return;

  const plates = readJson<PlateRecord[]>('plate-data', []);
  if (!plates.length) return;
  viewport.dataset.tableReady = 'true';

  /* Window-level listeners outlive the page on a View Transition — the
     document is swapped, `window` isn't. Every listener registers
     against this signal, and it fires on the way out. */
  const ac = new AbortController();
  const signal = ac.signal;
  document.addEventListener('astro:before-swap', () => ac.abort(), { once: true });

  const params = new URLSearchParams(window.location.search);
  const plateParam = params.get('plate');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isNarrowAtLoad = viewport.clientWidth < 768;

  const view: View = { x: 0, y: 0, s: 0.65 };
  const lod = createLod(viewport, table, view);
  const board = createBoard({
    viewport,
    table,
    hud: document.getElementById('hud-overlay'),
    view,
    sheets: readJson<SheetRecord[]>('sheet-data', []),
    sheetMarks: Array.from(document.querySelectorAll<HTMLElement>('#sheet-rail .sheet-mark')),
    reduceMotion,
    signal,
    runLod: lod.run,
  });

  const hud = createHud(board, signal);
  createRoom(signal);
  createGlow(table, signal);

  // created below; the board's input only asks whether it's open
  let lightboxOpen = () => false;

  const input = createInput({
    board,
    viewport,
    table,
    isLightboxOpen: () => lightboxOpen(),
    collapseHud: hud.collapse,
    isNarrowAtLoad,
    reduceMotion,
    signal,
  });

  /* The back of a print names its series and photographer; both come
     off the dialog's data attributes, set by the page from photography.ts. */
  const series = modal.dataset.series || '';
  const photographer = modal.dataset.photographer || '';

  const deskTurn = createDeskTurn({
    viewport,
    table,
    plates,
    series,
    cancelBoardGesture: input.cancelGesture,
    reduceMotion,
    signal,
  });

  /* BACK ON THE DESK. The desk is the index of the series, so closing
     the viewer leaves you at the plate you were last looking at: if it
     is off-screen the desk glides to it, and its glow flares once so the
     eye lands on it. Without this, stepping through ten plates and
     closing drops you back where you started, nowhere near them. */
  const findOnDesk = (i: number) => {
    const el = table.querySelector<HTMLElement>(`.plate[data-index="${i}"]`);
    if (!el) return;
    const { view } = board;
    const { top, left } = board.insets();
    const M = 24;
    const x0 = view.x + el.offsetLeft * view.s;
    const y0 = view.y + el.offsetTop * view.s;
    const x1 = x0 + el.offsetWidth * view.s;
    const y1 = y0 + el.offsetHeight * view.s;
    const inView = x0 >= left + M && y0 >= top + M && x1 <= viewport.clientWidth - M && y1 <= viewport.clientHeight - M;
    if (!inView) board.glidePanTo(el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2);
    const glow = document.querySelector<HTMLElement>(`#desk-glow .glow[data-index="${i}"]`);
    if (glow && !reduceMotion) {
      glow.classList.remove('is-found');
      void glow.offsetWidth; // restart the flare if it is still running
      glow.classList.add('is-found');
      glow.addEventListener('animationend', () => glow.classList.remove('is-found'), { once: true });
    }
  };

  const lightbox = createLightbox({
    modal,
    table,
    plates,
    wasDrag: input.wasDrag,
    isFaceDown: deskTurn.isFaceDown,
    onClose: (i, down) => {
      deskTurn.setFaceDown(i, down, false);
      findOnDesk(i);
    },
    series,
    photographer,
    reduceMotion,
    signal,
  });
  lightboxOpen = lightbox.isOpen;

  openBoard({
    board,
    table,
    viewport,
    plateParam,
    fromParam: params.get('from'),
    total: plates.length,
    reduceMotion,
    signal,
    runLod: lod.run,
  });

  /* ARRANGE MODE, on the dev server only. The DEV guard is a constant
     at build time, so this import and the whole of arrange.ts are left
     out of the live site. */
  if (import.meta.env.DEV) {
    import('./arrange').then(({ createArrange }) => {
      if (!signal.aborted) createArrange({ board, table, viewport, signal });
    });
  }

  let resizeTimer = 0;
  window.addEventListener(
    'resize',
    () => {
      window.clearTimeout(resizeTimer);
      /* A rotation rewraps the sheet rail and moves the notebook's edge,
         so the band is re-measured before the board is re-clamped. */
      resizeTimer = window.setTimeout(() => {
        board.measureInset();
        board.commit();
      }, 120);
    },
    { signal },
  );
  signal.addEventListener('abort', () => window.clearTimeout(resizeTimer), { once: true });

  watchPageZoom({
    viewport,
    view,
    debug: import.meta.env.DEV && params.has('debugViewport'),
    cancelGesture: input.cancelGesture,
    signal,
  });

  /* ?plate=04 opens straight into the viewing station. Out of range is
     ignored, not clamped: a stale link should show the board, not plate
     1 pretending to be plate 40. */
  if (plateParam) {
    const n = Number.parseInt(plateParam, 10);
    if (Number.isInteger(n) && n >= 1 && n <= plates.length) {
      lightbox.open(n - 1, table.querySelector<HTMLElement>(`.plate[data-index="${n - 1}"]`));
    } else {
      lightbox.syncUrl(null);
    }
  }
}
