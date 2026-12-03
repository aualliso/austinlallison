/**
 * src/scripts/light-table/hud.ts — THE FIELD NOTEBOOK
 *
 * The collapsible notebook, its `fit board` button and the sheet rail.
 * Collapsed by default on a phone and on any short viewport (a landscape
 * phone is wide enough for `md:` but has no height for the full body).
 */
import type { Board } from './board';
import { NARROW_PX } from './board';

export function createHud(board: Board, signal: AbortSignal) {
  const hud = document.getElementById('hud-overlay');
  const toggle = document.getElementById('hud-toggle');
  const body = document.getElementById('hud-collapsible');
  const help = document.getElementById('mobile-instructions');
  const toggleText = document.getElementById('toggle-text');
  const toggleIcon = document.getElementById('toggle-icon');
  const sig = { signal };

  const isOpen = () => hud?.getAttribute('data-expanded') === 'true';

  const setHud = (open: boolean) => {
    hud?.setAttribute('data-expanded', String(open));
    toggle?.setAttribute('aria-expanded', String(open));
    body?.classList.toggle('hidden', !open);
    // `flex`, not the default block, or the dot won't align
    help?.classList.toggle('hidden', !open);
    help?.classList.toggle('flex', open);
    if (toggleText) toggleText.textContent = open ? 'close' : 'info';
    if (toggleIcon) toggleIcon.style.transform = open ? 'rotate(45deg)' : 'rotate(0deg)';
    /* The notebook changed height, so the band beside it did too. Next
       frame, so the rect is read after layout. */
    requestAnimationFrame(() => {
      board.measureInset();
      board.commit();
    });
  };

  /** Shut the notebook when the reader starts working the board — on a
      compact screen only, where it covers the desk. */
  const collapse = () => {
    const compact =
      window.innerWidth < NARROW_PX || window.matchMedia('(max-height: 560px)').matches;
    if (compact && isOpen()) setHud(false);
  };

  toggle?.addEventListener(
    'click',
    (e) => {
      e.stopPropagation();
      setHud(!isOpen());
    },
    sig,
  );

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
      collapse();
    },
    sig,
  );

  return { collapse };
}
