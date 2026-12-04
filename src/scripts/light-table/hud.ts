/**
 * src/scripts/light-table/hud.ts — THE FIELD NOTEBOOK
 *
 * A compact card now, at every size: the series, its sheets, `fit board`
 * and one exit. Nothing opens or closes, so there is no toggle here — only
 * the two buttons, and the first-visit hint along the bottom of the desk.
 */
import type { Board } from './board';

const HINT_KEY = 'lt-desk-hint';

export function createHud(board: Board, signal: AbortSignal) {
  const sig = { signal };

  document.getElementById('btn-fit')?.addEventListener(
    'click',
    (e) => {
      e.stopPropagation();
      board.fitBoard();
    },
    sig,
  );

  document.getElementById('sheet-rail')?.addEventListener(
    'click',
    (e) => {
      const mark = (e.target as HTMLElement).closest<HTMLElement>('.sheet-mark');
      if (!mark) return;
      e.stopPropagation();
      board.glideToSheet(Number(mark.dataset.sheet));
    },
    sig,
  );

  /* The notebook's height is set by its words and the fonts arriving, so
     measure the band beside it once layout has settled. */
  const remeasure = () =>
    requestAnimationFrame(() => {
      board.measureInset();
      board.commit();
    });
  remeasure();
  document.fonts?.ready.then(() => {
    if (!signal.aborted) remeasure();
  });

  /* ── HOW TO USE THE DESK, ONCE ──────────────────────────────────────
     Shown until the reader first drags, zooms, taps or presses a key on
     the desk; then it fades and never comes back on this browser. With no
     storage (private mode that refuses it) it shows each visit and still
     leaves at the first touch. */
  const hint = document.getElementById('desk-hint');
  const viewport = document.getElementById('workspace-viewport');
  let seen = false;
  try {
    seen = localStorage.getItem(HINT_KEY) === '1';
  } catch {
    /* storage refused */
  }

  if (hint && !seen) {
    hint.hidden = false;
    const done = new AbortController();
    const dismiss = () => {
      done.abort();
      try {
        localStorage.setItem(HINT_KEY, '1');
      } catch {
        /* storage refused */
      }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        hint.hidden = true;
        return;
      }
      hint.classList.add('is-leaving');
      window.setTimeout(() => {
        hint.hidden = true;
      }, 650);
    };
    // leaving the page ends the listeners too (AbortSignal.any is too new for older Safari)
    signal.addEventListener('abort', () => done.abort(), { once: true });
    const opts = { signal: done.signal, passive: true };
    viewport?.addEventListener('pointerdown', dismiss, opts);
    viewport?.addEventListener('wheel', dismiss, opts);
    window.addEventListener('keydown', dismiss, opts);
  }

  /* input.ts still asks the notebook to get out of the way when work
     starts; a card this small never needs to. */
  return { collapse: () => {} };
}
