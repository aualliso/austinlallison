/**
 * src/scripts/light-table/arrival.ts — HOW THE BOARD OPENS
 *
 * Three ways in, resolved once at init:
 *
 *  - ?plate=NN (1-based) — a deep link into the viewing station. The
 *    board frames that plate's sheet and opens normally; index.ts then
 *    opens the lightbox. No handoff animation: the lightbox is the intent.
 *  - ?from=N (0-based) — the album's handoff. See the dolly below.
 *  - neither — the composed default view.
 *
 * Both parameters name a plate, so the plate's SHEET is resolved before
 * anything frames anything; framing the wrong sheet would run the dolly
 * against bare desk.
 */
import type { Board } from './board';

/* EXIT_WIDTH_VW IS A CONTRACT with photography.astro, which ends its own
   animation with the plate occupying this much of the viewport, centred.
   Change one, change both. */
const EXIT_WIDTH_VW = 34;
const DOLLY_MS = 620;

export function openBoard(o: {
  board: Board;
  table: HTMLElement;
  viewport: HTMLElement;
  plateParam: string | null;
  fromParam: string | null;
  total: number;
  reduceMotion: boolean;
  signal: AbortSignal;
  runLod: () => void;
}) {
  const { board, table, viewport, plateParam, fromParam, total, reduceMotion, signal, runLod } = o;

  const plateEl = (i: number) => table.querySelector<HTMLElement>(`.plate[data-index="${i}"]`);

  /* Sheet first. */
  {
    const want = plateParam ?? fromParam;
    const n = want === null ? NaN : Number.parseInt(want, 10);
    if (Number.isInteger(n)) {
      const i = plateParam !== null ? n - 1 : n;
      const el = i >= 0 && i < total ? plateEl(i) : null;
      if (el) board.markSheet(board.sheetOfPlate(el));
    }
  }

  /* Then the notebook's footprint — every opening view is framed
     against the band beside or below it. */
  board.measureInset();

  const fromIdx = fromParam === null ? NaN : Number.parseInt(fromParam, 10);
  const cover =
    Number.isInteger(fromIdx) && fromIdx >= 0 && fromIdx < total ? coverRect(plateEl(fromIdx)) : null;

  const end = board.defaultView();

  if (!cover || reduceMotion || plateParam !== null) {
    board.centerOnScreen(end.cx, end.cy, end.s);
  } else {
    dolly(cover, end);
  }

  /* The parameter has done its job. Left in the bar, a reload or a
     shared link replays the arrival from a page nobody came from. */
  if (fromParam !== null) {
    const url = new URL(window.location.href);
    url.searchParams.delete('from');
    history.replaceState(history.state, '', url);
  }

  /* ── THE DOLLY ────────────────────────────────────────────────────
     The board opens in exactly the album's final state — same plate,
     same size, same place on screen — and pulls back to its default
     view, so the navigation between the two pages is invisible.

     The clamp is OFF during the flight: it would pull a cover near the
     edge of the sheet back into range, and MAX_SCALE would refuse the
     opening scale on a wide display (34vw against a 400-unit plate is
     about 2.2). Either correction lands the arrival somewhere other than
     where the album left off. The END frame is taken through settled(),
     so the final commit() agrees with it and nothing jumps. */
  function dolly(rect: { x: number; y: number; w: number; h: number }, endRaw: { cx: number; cy: number; s: number }) {
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    const aim = board.screenPan(endRaw.cx, endRaw.cy, endRaw.s);
    const endPos = board.settled(aim);
    const finish = {
      cx: (vw / 2 - endPos.x) / endPos.s,
      cy: (vh / 2 - endPos.y) / endPos.s,
      s: endPos.s,
    };
    const start = {
      cx: rect.x + rect.w / 2,
      cy: rect.y + rect.h / 2,
      s: (vw * EXIT_WIDTH_VW) / 100 / rect.w,
    };

    board.setNoClamp(true);
    board.paintScreenView(start.cx, start.cy, start.s);
    /* Synchronous, not on the settle: the arrival opens with one plate
       at roughly 2x, and waiting would show the 160 thumb blown up
       through the first frames of the one animation that must be
       seamless. */
    runLod();

    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const u = Math.min(1, (now - t0) / DOLLY_MS);
      const e = 1 - Math.pow(1 - u, 3);
      board.paintScreenView(
        start.cx + (finish.cx - start.cx) * e,
        start.cy + (finish.cy - start.cy) * e,
        start.s + (finish.s - start.s) * e,
      );
      if (u < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      raf = 0;
      board.setNoClamp(false);
      board.commit();
    };
    raf = requestAnimationFrame(step);

    signal.addEventListener(
      'abort',
      () => {
        cancelAnimationFrame(raf);
        board.setNoClamp(false);
      },
      { once: true },
    );
  }
}

/** The cover image's rectangle in board units: the plate is positioned
    against the table and the image against the plate, so the offsets sum. */
function coverRect(el: HTMLElement | null) {
  const img = el?.querySelector<HTMLImageElement>('img');
  if (!el || !img || !img.offsetWidth) return null;
  return {
    x: el.offsetLeft + img.offsetLeft,
    y: el.offsetTop + img.offsetTop,
    w: img.offsetWidth,
    h: img.offsetHeight,
  };
}
