/**
 * src/scripts/light-table/pageZoom.ts — THE PAGE-ZOOM ESCAPE
 *
 * Two zooms live on this page. The BOARD's is ours. The PAGE's is the
 * visual viewport — a pinch on the browser itself — and it is read-only:
 * nothing here can set it back to 1.
 *
 * #workspace-viewport carries touch-none so the board can own pinch. If
 * a visitor arrives already pinched (a View Transition carries the
 * visual viewport across from the previous page), the gesture that would
 * undo it has been taken away. So while the page is zoomed the board
 * gives pinch back to the browser and says so, and takes it back the
 * moment the page is at 1:1.
 *
 * ?debugViewport puts the live numbers on screen, for a real phone with
 * no console. DEV only.
 */
import type { View } from './types';

/** iOS reports tiny fractional scales at rest. */
const ZOOMED_ABOVE = 1.02;

export function watchPageZoom(o: {
  viewport: HTMLElement;
  view: View;
  debug: boolean;
  cancelGesture: () => void;
  signal: AbortSignal;
}) {
  const { viewport, view, debug, cancelGesture, signal } = o;
  const vv = window.visualViewport;
  const probe = document.getElementById('viewport-probe');
  const notice = document.getElementById('zoom-notice');

  /* With no visualViewport there is no way to tell, so assume 1:1. An
     outerWidth/innerWidth proxy reads desktop browser zoom and docked
     devtools as a pinched page. */
  const pageScale = () => (vv ? vv.scale : 1);

  let zoomed = false;

  const paintProbe = () => {
    if (!debug || !probe) return;
    probe.textContent =
      `visualScale  ${(vv?.scale ?? NaN).toFixed(3)}\n` +
      `outer/inner  ${(window.outerWidth / window.innerWidth).toFixed(3)}\n` +
      `vv width     ${Math.round(vv?.width ?? 0)}\n` +
      `innerWidth   ${window.innerWidth}\n` +
      `dpr          ${window.devicePixelRatio}\n` +
      `board scale  ${view.s.toFixed(3)}\n` +
      `pinch        ${zoomed ? 'RELEASED to browser' : 'held by board'}`;
  };

  // a phone can pinch its way back; a laptop can't — ask for what they have
  if (notice) {
    notice.textContent = window.matchMedia('(pointer: coarse)').matches
      ? 'Page is zoomed — pinch to return to 1:1'
      : 'Page is zoomed — press ⌘/Ctrl + 0 to reset';
  }

  const sync = () => {
    const now = pageScale() > ZOOMED_ABOVE;
    if (now !== zoomed) {
      zoomed = now;
      viewport.classList.toggle('pinch-released', zoomed);
      notice?.classList.toggle('hidden', !zoomed);
      if (zoomed) cancelGesture();
    }
    paintProbe();
  };

  if (debug) probe?.classList.remove('hidden');
  sync();

  if (vv) {
    vv.addEventListener('resize', sync, { signal });
    vv.addEventListener('scroll', paintProbe, { signal });
  }
}
