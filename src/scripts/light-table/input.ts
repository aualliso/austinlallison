/**
 * src/scripts/light-table/input.ts — WORKING THE BOARD
 *
 * Wheel, pointer (one path for mouse, touch and pen), keyboard, and
 * keyboard focus. Everything here moves board.view and commits.
 */
import type { Board } from './board';
import { clamp, MAX_SCALE, MIN_SCALE } from './board';

/** px a press may wobble and still count as a click. */
const CLICK_SLOP = 6;
/** px of clear band a keyboard-focused plate must sit inside. */
const FOCUS_MARGIN = 24;

export function createInput(o: {
  board: Board;
  viewport: HTMLElement;
  table: HTMLElement;
  isLightboxOpen: () => boolean;
  collapseHud: () => void;
  isNarrowAtLoad: boolean;
  reduceMotion: boolean;
  signal: AbortSignal;
}) {
  const { board, viewport, table, isLightboxOpen, collapseHud, isNarrowAtLoad, reduceMotion, signal } = o;
  const view = board.view;
  const sig = { signal };

  /** While the PAGE is pinch-zoomed the board gives every gesture back
      to the browser — see pageZoom.ts. */
  const released = () => viewport.classList.contains('pinch-released');
  const inNotebook = (t: EventTarget | null) =>
    !!(t as HTMLElement | null)?.closest?.('#fixed-hud-container');

  /* ── WHEEL ─────────────────────────────────────────────────────────
     Pans by default. Zooms on ctrl/cmd (a trackpad pinch arrives as
     ctrlKey+wheel) or a notched mouse wheel, which reports in lines and
     has no second axis to pan with. */
  viewport.addEventListener(
    'wheel',
    (e) => {
      if (isLightboxOpen() || released() || inNotebook(e.target)) return;
      e.preventDefault();
      board.stopGlide();
      const notched = e.deltaMode !== 0;
      if (e.ctrlKey || e.metaKey || notched) {
        board.zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * (notched ? 0.08 : 0.01)));
      } else {
        view.x -= e.deltaX;
        view.y -= e.deltaY;
        board.commit();
      }
    },
    { passive: false, signal },
  );

  /* ── POINTER: drag + pinch ─────────────────────────────────────────
     No setPointerCapture: it retargets the click and breaks the plates. */
  const active = new Map<number, { x: number; y: number }>();
  let dragging = false;
  let originX = 0;
  let originY = 0;
  let downX = 0;
  let downY = 0;
  let moved = false;
  let pinchDist = 0;
  let pinchScale = 1;

  const pts = () => [...active.values()];
  const spread = () => {
    const [a, b] = pts();
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  const beginDrag = (x: number, y: number) => {
    dragging = true;
    originX = x - view.x;
    originY = y - view.y;
    downX = x;
    downY = y;
  };

  viewport.addEventListener(
    'pointerdown',
    (e) => {
      if (isLightboxOpen() || released() || inNotebook(e.target)) return;
      active.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = false;
      if (active.size === 1) {
        board.stopGlide();
        beginDrag(e.clientX, e.clientY);
        collapseHud();
      } else if (active.size === 2) {
        dragging = false;
        pinchDist = spread();
        pinchScale = view.s;
      }
    },
    sig,
  );

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!active.has(e.pointerId)) return;
      active.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (active.size >= 2 && pinchDist > 0) {
        const [a, b] = pts();
        const rect = viewport.getBoundingClientRect();
        const px = (a.x + b.x) / 2 - rect.left;
        const py = (a.y + b.y) / 2 - rect.top;
        const next = clamp((spread() / pinchDist) * pinchScale, MIN_SCALE, MAX_SCALE);
        const k = next / view.s;
        view.x = px - (px - view.x) * k;
        view.y = py - (py - view.y) * k;
        view.s = next;
        moved = true;
        board.commit();
        return;
      }

      if (!dragging) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > CLICK_SLOP) moved = true;
      view.x = e.clientX - originX;
      view.y = e.clientY - originY;
      board.commit();
    },
    sig,
  );

  const release = (e: PointerEvent) => {
    if (!active.has(e.pointerId)) return;
    active.delete(e.pointerId);
    if (active.size === 1) {
      // came off a pinch — keep panning with the remaining finger
      const [p] = pts();
      pinchDist = 0;
      beginDrag(p.x, p.y);
    } else if (active.size === 0) {
      dragging = false;
      pinchDist = 0;
      // let the click through first, then re-arm
      window.setTimeout(() => {
        moved = false;
      }, 0);
    }
  };
  window.addEventListener('pointerup', release, sig);
  window.addEventListener('pointercancel', release, sig);

  viewport.addEventListener(
    'dblclick',
    (e) => {
      if ((e.target as HTMLElement).closest('.plate') || inNotebook(e.target)) return;
      board.fitBoard();
    },
    sig,
  );

  /* ── KEYBOARD ──────────────────────────────────────────────────────
     Ctrl/Cmd/Alt combinations belong to the browser and the OS — the
     board used to swallow Ctrl+- and Ctrl+0, trapping a page-zoomed
     visitor.

     WHERE the keys act (WCAG 2.1.4): the single-CHARACTER shortcuts —
     w a s d, + - and 0 — only while focus is on the desk itself or one
     of its plates, so they can never fire while the reader is doing
     something else. The arrow keys, which aren't character keys, also
     work with nothing focused, which is the state the page loads in. */
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isLightboxOpen()) return; // the dialog handles its own keys

      const focus = document.activeElement;
      const onDesk = !!focus && viewport.contains(focus);
      const onNothing = !focus || focus === document.body;
      const isArrow = e.key.startsWith('Arrow');
      if (!onDesk && !(isArrow && onNothing)) return;

      const step = e.shiftKey ? 240 : 80;
      switch (e.key) {
        case 'ArrowUp': case 'w': view.y += step; break;
        case 'ArrowDown': case 's': view.y -= step; break;
        case 'ArrowLeft': case 'a': view.x += step; break;
        case 'ArrowRight': case 'd': view.x -= step; break;
        case '0': board.fitBoard(); break;
        case '+': case '=': board.zoomAtBand(1.25); break;
        case '-': case '_': board.zoomAtBand(0.8); break;
        default: return;
      }
      e.preventDefault();
      board.stopGlide();
      collapseHud();
      board.commit();
    },
    sig,
  );

  /* ── KEYBOARD FOCUS MOVES THE BOARD ───────────────────────────────
     Tab walks the plates, including ones off screen. Left to itself the
     browser reveals a focused element by SCROLLING its nearest scroll
     container — overflow:hidden still scrolls programmatically — which
     moves the desk outside the view's numbers, so the next drag jumps.
     The scroll is undone as it happens and the board pans instead.
     :focus-visible only: a plate focused by a click is already under
     the pointer and must not slide away from it. */
  viewport.addEventListener(
    'scroll',
    () => {
      if (viewport.scrollLeft || viewport.scrollTop) {
        viewport.scrollLeft = 0;
        viewport.scrollTop = 0;
      }
    },
    sig,
  );

  table.addEventListener(
    'focusin',
    (e) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.plate');
      if (!el || !el.matches(':focus-visible')) return;
      viewport.scrollLeft = 0;
      viewport.scrollTop = 0;
      const { top, left } = board.insets();
      const x0 = view.x + el.offsetLeft * view.s;
      const y0 = view.y + el.offsetTop * view.s;
      const x1 = x0 + el.offsetWidth * view.s;
      const y1 = y0 + el.offsetHeight * view.s;
      const inView =
        x0 >= left + FOCUS_MARGIN &&
        y0 >= top + FOCUS_MARGIN &&
        x1 <= viewport.clientWidth - FOCUS_MARGIN &&
        y1 <= viewport.clientHeight - FOCUS_MARGIN;
      if (!inView) board.glidePanTo(el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2);
    },
    sig,
  );

  /* ── FIRST-VISIT NUDGE ─────────────────────────────────────────────
     On touch, the surface announces that it moves. Stops the instant a
     finger lands, without snapping back under it. */
  if (isNarrowAtLoad && !reduceMotion) {
    let raf = 0;
    const timer = window.setTimeout(() => {
      if (moved || isLightboxOpen() || active.size) return;
      const startX = view.x;
      const t0 = performance.now();
      const drift = (t: number) => {
        if (active.size) {
          raf = 0;
          return;
        }
        const p = Math.min((t - t0) / 1400, 1);
        view.x = startX + Math.sin(p * Math.PI) * -90;
        board.commit();
        if (p < 1) raf = requestAnimationFrame(drift);
        else {
          raf = 0;
          view.x = startX;
          board.commit();
        }
      };
      raf = requestAnimationFrame(drift);
    }, 900);
    signal.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timer);
        cancelAnimationFrame(raf);
      },
      { once: true },
    );
  }

  return {
    /** True while the current press has travelled far enough to be a drag. */
    wasDrag: () => moved,
    /** Forget any gesture in flight — the page zoom took the board's gestures away. */
    cancelGesture: () => {
      active.clear();
      dragging = false;
      pinchDist = 0;
    },
  };
}
