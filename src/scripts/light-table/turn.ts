/**
 * src/scripts/light-table/turn.ts — TURNING A PRINT OVER ON THE DESK
 *
 * Press and hold a plate and it lifts off the desk. Drag sideways and
 * it turns on its edge, following the finger; let go past the halfway
 * point and it lands face-down, otherwise it settles back. A face-down
 * plate stays that way until it's turned again, like a print left on a
 * table, and clicking it opens the viewing station showing its back.
 *
 * The HOLD is what keeps this apart from panning: a press that moves
 * before HOLD_MS is an ordinary drag of the desk and this module lets
 * it go. Once a plate is lifted, the board's own gesture is cancelled so
 * the desk stays still under it, and the click that would otherwise
 * follow the release is swallowed — lifting a print isn't opening it.
 *
 * The back is built on first lift (verso.ts), so a desk of forty plates
 * carries no extra DOM until someone turns one.
 */
import type { PlateRecord } from './types';
import { buildVerso } from './verso';

const HOLD_MS = 420;
const SLOP = 6; // px a held finger may drift and still be holding
const DEG_PER_PX = 0.6;
const TURN_THRESHOLD = 75; // degrees past which a release completes the turn

export type DeskTurn = ReturnType<typeof createDeskTurn>;

export function createDeskTurn(o: {
  viewport: HTMLElement;
  table: HTMLElement;
  plates: PlateRecord[];
  series: string;
  cancelBoardGesture: () => void;
  reduceMotion: boolean;
  signal: AbortSignal;
}) {
  const { viewport, table, plates, series, cancelBoardGesture, reduceMotion, signal } = o;
  const sig = { signal };

  const faceDown = new Set<number>();
  /** literal rotation per plate, so a turn always continues from where it rests */
  const angle = new Map<number, number>();

  const indexOf = (el: HTMLElement) => Number(el.dataset.index);
  const printOf = (el: HTMLElement) => el.querySelector<HTMLElement>('.print');

  const ensureBack = (el: HTMLElement) => {
    const print = printOf(el);
    if (!print || print.querySelector('.print-back')) return;
    const back = document.createElement('span');
    back.className = 'print-back';
    back.setAttribute('aria-hidden', 'true');
    back.append(buildVerso(plates[indexOf(el)], series));
    print.append(back);
  };

  const paintAngle = (el: HTMLElement, deg: number, animate: boolean) => {
    const print = printOf(el);
    if (!print) return;
    print.style.transition = animate && !reduceMotion ? '' : 'none';
    print.style.transform = deg % 360 === 0 ? '' : `rotateY(${deg}deg)`;
  };

  /** Turn a plate to a side from outside — the viewing station hands back
      whichever side the reader left the print on. */
  const setFaceDown = (i: number, down: boolean, animate = true) => {
    const el = table.querySelector<HTMLElement>(`.plate[data-index="${i}"]`);
    if (!el || faceDown.has(i) === down) return;
    if (down) ensureBack(el);
    const from = angle.get(i) ?? 0;
    const to = down ? from + 180 : from - 180;
    angle.set(i, to);
    faceDown[down ? 'add' : 'delete'](i);
    el.classList.toggle('is-face-down', down);
    paintAngle(el, to, animate);
  };

  /* ── the gesture ──────────────────────────────────────────────── */

  let pending: { id: number; el: HTMLElement; x: number; y: number; timer: number } | null = null;
  let lifted: { id: number; el: HTMLElement; x0: number; base: number; deg: number } | null = null;
  let swallowTimer = 0;

  /* One click, if it comes, belongs to the gesture: the release after a
     lift is not a request to open the station or follow the link.
     Capture on window, so it is stopped before the plate's own handler. */
  const swallowNextClick = () => {
    const stop = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      window.removeEventListener('click', stop, true);
    };
    window.addEventListener('click', stop, true);
    window.clearTimeout(swallowTimer);
    swallowTimer = window.setTimeout(() => window.removeEventListener('click', stop, true), 400);
  };

  const cancelPending = () => {
    if (!pending) return;
    window.clearTimeout(pending.timer);
    pending = null;
  };

  const lift = () => {
    if (!pending) return;
    const { id, el, x } = pending;
    pending = null;
    cancelBoardGesture();
    ensureBack(el);
    el.classList.add('is-lifted');
    const i = indexOf(el);
    const base = angle.get(i) ?? 0;
    lifted = { id, el, x0: x, base, deg: base };
    // a little haptic cue where there is one
    if ('vibrate' in navigator) navigator.vibrate?.(8);
  };

  const setDown = () => {
    if (!lifted) return;
    const { el, base, deg } = lifted;
    lifted = null;
    el.classList.remove('is-lifted');
    const delta = deg - base;
    const to = Math.abs(delta) > TURN_THRESHOLD ? base + Math.sign(delta) * 180 : base;
    const i = indexOf(el);
    angle.set(i, to);
    const down = ((to % 360) + 360) % 360 === 180;
    faceDown[down ? 'add' : 'delete'](i);
    el.classList.toggle('is-face-down', down);
    paintAngle(el, to, true);
    swallowNextClick();
  };

  /* On the whole desk, not just the plates: a pinch's second finger
     can land on bare desk, and it still has to put the print down. */
  viewport.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (viewport.classList.contains('pinch-released')) return;
      const el = (e.target as HTMLElement).closest<HTMLElement>('#light-table .plate');
      // a second finger means a pinch: put everything down
      if (pending || lifted) {
        cancelPending();
        if (lifted) setDown();
        return;
      }
      if (!el) return;
      pending = { id: e.pointerId, el, x: e.clientX, y: e.clientY, timer: window.setTimeout(lift, HOLD_MS) };
    },
    sig,
  );

  window.addEventListener(
    'pointermove',
    (e) => {
      if (pending && e.pointerId === pending.id) {
        if (Math.hypot(e.clientX - pending.x, e.clientY - pending.y) > SLOP) cancelPending();
        else pending.x = e.clientX;
        return;
      }
      if (!lifted || e.pointerId !== lifted.id) return;
      const raw = lifted.base + (e.clientX - lifted.x0) * DEG_PER_PX;
      lifted.deg = Math.max(lifted.base - 180, Math.min(lifted.base + 180, raw));
      paintAngle(lifted.el, lifted.deg, false);
    },
    sig,
  );

  const release = (e: PointerEvent) => {
    if (pending && e.pointerId === pending.id) cancelPending();
    if (lifted && e.pointerId === lifted.id) setDown();
  };
  window.addEventListener('pointerup', release, sig);
  window.addEventListener('pointercancel', release, sig);

  // Android shows a link's menu on a long press; while a print is in the
  // hand, the press belongs to the print.
  table.addEventListener(
    'contextmenu',
    (e) => {
      if (pending || lifted) e.preventDefault();
    },
    sig,
  );

  signal.addEventListener(
    'abort',
    () => {
      cancelPending();
      window.clearTimeout(swallowTimer);
    },
    { once: true },
  );

  return {
    isFaceDown: (i: number) => faceDown.has(i),
    setFaceDown,
  };
}
