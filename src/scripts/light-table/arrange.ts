/**
 * src/scripts/light-table/arrange.ts — ARRANGE MODE (dev server only)
 *
 * Lay the desk out by hand, then write the result into photography.ts.
 * index.ts imports this behind `import.meta.env.DEV`, so a build drops it
 * entirely; the live site never has an Arrange button.
 *
 *   drag a print          move it (snaps to 10; hold Alt for 1)
 *   drag its corner tab   resize it; the height follows the photograph
 *   click, then arrows    nudge 10 (Shift: 50); [ and ] narrow / widen
 *   Esc                   let go of the selected print
 *
 * The empty desk still pans and zooms as usual. A red outline means a
 * move has put a print over one it wasn't touching before.
 *
 * Save posts the moved prints to scripts/arrange-plugin.mjs, which
 * rewrites their x / y / w in src/data/photography.ts; the dev server
 * then reloads the page and arrange mode comes back where you left it.
 * Copy puts the same lines on the clipboard instead, for pasting by hand.
 *
 * A print paired with `after:` follows its partner until you move it
 * yourself; moving it pins it and takes the `after:` out on save.
 */
import type { Board } from './board';

type ArrangeRecord = {
  i: number;
  file: string;
  /** sheet index, and how far right that sheet was laid (board units) */
  sheet: number;
  ox: number;
  /** the file of the plate this one hangs beneath, or '' */
  after: string;
  /** height / width of the photograph */
  r: number;
};

type Pos = { x: number; y: number; w: number };

/* Must match photography.ts and the mount in [slug].astro. */
const CAPTION_H = 22;
const PAIR_GAP = 34;
const MAT = 0.049;
const SNAP = 10;
const MIN_W = 120;
const MAX_W = 1200;
const STATE_KEY = 'lt-arrange';

export function createArrange(o: {
  board: Board;
  table: HTMLElement;
  viewport: HTMLElement;
  signal: AbortSignal;
}) {
  const { board, table, viewport, signal } = o;
  const dataEl = document.getElementById('arrange-data');
  if (!dataEl?.textContent) return;
  const records: ArrangeRecord[] = JSON.parse(dataEl.textContent);
  const sig = { signal };

  const plateEl = (i: number) => table.querySelector<HTMLElement>(`.plate[data-index="${i}"]`)!;
  const glowEl = (i: number) => document.querySelector<HTMLElement>(`#desk-glow .glow[data-index="${i}"]`);
  const byFile = new Map(records.map((r) => [r.file, r]));

  /* Where every print is now, in board units, read once from the page. */
  const pos = new Map<number, Pos>();
  for (const r of records) {
    const el = plateEl(r.i);
    pos.set(r.i, { x: parseFloat(el.style.left), y: parseFloat(el.style.top), w: parseFloat(el.style.width) });
  }
  const start = new Map([...pos].map(([i, p]) => [i, { ...p }]));
  /** prints you have moved yourself, which save writes */
  const moved = new Set<number>();

  /* ── styles, injected: none of this exists in a build ──────────── */
  const style = document.createElement('style');
  style.textContent = `
    html.lt-arranging .plate { cursor: move !important; }
    html.lt-arranging #desk-hint { display: none; }
    /* outlines divided by the board's scale, so they read the same at any zoom */
    html.lt-arranging .plate .print-front { outline: calc(1px / var(--arr-s, 1)) dashed rgb(250 244 232 / 0.5); outline-offset: calc(3px / var(--arr-s, 1)); }
    html.lt-arranging .plate.arr-moved .print-front { outline: calc(2px / var(--arr-s, 1)) solid #E8B04A; }
    html.lt-arranging .plate.arr-hit .print-front { outline: calc(2.5px / var(--arr-s, 1)) solid #E05A4A; }
    /* the selected print rides above its neighbours, so its corner tab is never under one */
    html.lt-arranging .plate.arr-sel { z-index: 40; }
    html.lt-arranging .plate.arr-sel .print-front { outline: calc(2.5px / var(--arr-s, 1)) solid #7FB7E8; outline-offset: calc(4px / var(--arr-s, 1)); }
    .arr-handle { display: none; }
    html.lt-arranging .plate:is(.arr-sel, :hover) .arr-handle {
      /* a constant 18 screen pixels at any zoom: the board is scaled, so the tab is divided by that scale */
      --t: calc(18px / var(--arr-s, 1));
      display: block; position: absolute; right: calc(var(--t) / -2); bottom: calc(${CAPTION_H}px - var(--t) / 2);
      width: var(--t); height: var(--t); pointer-events: auto !important;
      background: #7FB7E8; border: calc(2px / var(--arr-s, 1)) solid #12100E; border-radius: 2px; cursor: nwse-resize; z-index: 5;
    }
    #arrange-bar {
      position: fixed; left: 12px; bottom: 12px; z-index: 300; display: flex; align-items: center; gap: 6px;
      flex-wrap: wrap; max-width: calc(100vw - 24px);
      font: 11px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.04em;
      color: #FAF4E8; background: rgb(18 16 14 / 0.92); border: 1px solid rgb(250 244 232 / 0.18);
      border-radius: 4px; padding: 6px; box-shadow: 0 6px 20px rgb(0 0 0 / 0.4);
    }
    #arrange-bar button {
      font: inherit; color: inherit; background: rgb(250 244 232 / 0.08); border: 1px solid rgb(250 244 232 / 0.2);
      border-radius: 3px; padding: 5px 9px; cursor: pointer;
    }
    #arrange-bar button:hover:not(:disabled) { background: rgb(250 244 232 / 0.18); }
    #arrange-bar button:disabled { opacity: 0.35; cursor: default; }
    #arrange-bar button[data-act='save']:not(:disabled) { background: #E8B04A; color: #12100E; border-color: #E8B04A; }
    #arrange-bar .arr-read { padding: 0 6px; opacity: 0.85; white-space: nowrap; }
    #arrange-bar .arr-msg { padding: 0 6px; color: #E8B04A; }
    #arrange-bar .arr-tag { padding: 0 4px; color: #7FB7E8; text-transform: uppercase; letter-spacing: 0.14em; }
  `;
  document.head.append(style);
  signal.addEventListener('abort', () => style.remove(), { once: true });

  for (const r of records) {
    const h = document.createElement('span');
    h.className = 'arr-handle';
    h.setAttribute('aria-hidden', 'true');
    plateEl(r.i).append(h);
  }

  /* ── the bar ──────────────────────────────────────────────────── */
  const bar = document.createElement('div');
  bar.id = 'arrange-bar';
  document.body.append(bar);
  signal.addEventListener('abort', () => bar.remove(), { once: true });

  let on = false;
  let selected: number | null = null;
  let msg = '';

  const render = () => {
    if (!on) {
      bar.innerHTML = `<button type="button" data-act="on" title="Dev only: move and resize prints, then save them to photography.ts">Arrange</button>`;
      return;
    }
    const sel = selected == null ? null : records[selected];
    const p = selected == null ? null : pos.get(selected)!;
    const read = sel && p
      ? `Plate ${String(sel.i + 1).padStart(2, '0')} · x ${Math.round(p.x - sel.ox)} y ${Math.round(p.y)} w ${Math.round(p.w)}`
      : 'Drag a print · corner tab resizes';
    bar.innerHTML = `
      <span class="arr-tag">Arrange</span>
      <span class="arr-read"></span>
      <button type="button" data-act="save" ${moved.size ? '' : 'disabled'}>Save ${moved.size || ''}</button>
      <button type="button" data-act="copy" ${moved.size ? '' : 'disabled'}>Copy</button>
      <button type="button" data-act="revert" ${moved.size ? '' : 'disabled'}>Revert</button>
      <button type="button" data-act="off" ${moved.size ? 'disabled title="Save or revert first"' : ''}>Done</button>
      ${msg ? '<span class="arr-msg"></span>' : ''}`;
    bar.querySelector('.arr-read')!.textContent = read;
    const m = bar.querySelector('.arr-msg');
    if (m) m.textContent = msg;
  };

  /* Keep the corner tabs a constant size on screen while arranging. */
  let scaleFrame = 0;
  let lastS = 0;
  const trackScale = () => {
    if (board.view.s !== lastS) {
      lastS = board.view.s;
      table.style.setProperty('--arr-s', String(lastS));
    }
    scaleFrame = requestAnimationFrame(trackScale);
  };
  signal.addEventListener('abort', () => cancelAnimationFrame(scaleFrame), { once: true });

  const setOn = (v: boolean) => {
    on = v;
    cancelAnimationFrame(scaleFrame);
    if (v) trackScale();
    document.documentElement.classList.toggle('lt-arranging', v);
    if (!v) select(null);
    markHits();
    render();
  };

  /* ── moving things ────────────────────────────────────────────── */
  const heightOf = (i: number) => pos.get(i)!.w * records[i].r;

  const paintPlate = (i: number) => {
    const p = pos.get(i)!;
    const el = plateEl(i);
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
    el.style.width = `${p.w}px`;
    const m = Math.max(6, MAT * Math.sqrt(p.w * heightOf(i)));
    el.style.setProperty('--mat', `${m.toFixed(1)}px`);
    el.style.setProperty('--mat-foot', `${m.toFixed(1)}px`);
    el.classList.toggle('arr-moved', moved.has(i));
    // the light it throws, by the same rule as the page's markup
    const g = glowEl(i);
    if (g) {
      const h = heightOf(i) + 48;
      g.style.left = `${Math.round(p.x - p.w * 0.8)}px`;
      g.style.top = `${Math.round(p.y - h * 0.9)}px`;
      g.style.width = `${Math.round(p.w * 2.6)}px`;
      g.style.height = `${Math.round(h * 2.8)}px`;
    }
  };

  /** Prints paired beneath this one follow it, unless you've moved them. */
  const carryFollowers = (i: number, depth = 0) => {
    if (depth > records.length) return;
    const t = pos.get(i)!;
    for (const r of records) {
      if (r.after !== records[i].file || moved.has(r.i)) continue;
      const p = pos.get(r.i)!;
      p.x = t.x;
      p.y = t.y + heightOf(i) + CAPTION_H + PAIR_GAP;
      paintPlate(r.i);
      carryFollowers(r.i, depth + 1);
    }
  };

  /* Overlap is marked only where a move MADE it: a hand-laid desk often
     overlaps on purpose, and outlining every print that already touches
     another would bury the one you just put down on top of something. */
  const overlaps = (A: Map<number, Pos>, a: number, b: number) => {
    const pa = A.get(a)!, pb = A.get(b)!;
    const ha = pa.w * records[a].r + CAPTION_H, hb = pb.w * records[b].r + CAPTION_H;
    return pa.x < pb.x + pb.w && pb.x < pa.x + pa.w && pa.y < pb.y + hb && pb.y < pa.y + ha;
  };
  const markHits = (live?: number) => {
    const hit = new Set<number>();
    if (on) {
      for (const a of live == null ? moved : new Set([...moved, live])) {
        for (const r of records) {
          const b = r.i;
          if (b === a || records[a].sheet !== r.sheet) continue;
          if (overlaps(pos, a, b) && !overlaps(start, a, b)) {
            hit.add(a);
            hit.add(b);
          }
        }
      }
    }
    for (const r of records) plateEl(r.i).classList.toggle('arr-hit', hit.has(r.i));
  };

  const select = (i: number | null) => {
    if (selected != null) plateEl(selected).classList.remove('arr-sel');
    selected = i;
    if (i != null) plateEl(i).classList.add('arr-sel');
  };

  const commitMove = (i: number) => {
    const p = pos.get(i)!;
    const s = start.get(i)!;
    if (Math.round(p.x) !== Math.round(s.x) || Math.round(p.y) !== Math.round(s.y) || Math.round(p.w) !== Math.round(s.w)) {
      moved.add(i);
    }
    paintPlate(i);
    carryFollowers(i);
    markHits();
    msg = '';
    render();
  };

  const snap = (v: number, fine: boolean) => (fine ? Math.round(v) : Math.round(v / SNAP) * SNAP);

  /* ── pointer: capture phase on window, so the board's own pan, the
     hold-to-turn and the click that opens the viewing station never see
     a gesture that began on a print ─────────────────────────────── */
  let drag: null | { i: number; kind: 'move' | 'size'; px: number; py: number; from: Pos; id: number } = null;
  let swallowClick = false;

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (!on || e.button !== 0) return;
      const t = e.target as HTMLElement;
      if (!viewport.contains(t)) return;
      const el = t.closest<HTMLElement>('#light-table .plate');
      if (!el) return;
      e.stopPropagation();
      e.preventDefault();
      const i = Number(el.dataset.index);
      select(i);
      drag = {
        i,
        kind: t.classList.contains('arr-handle') ? 'size' : 'move',
        px: e.clientX,
        py: e.clientY,
        from: { ...pos.get(i)! },
        id: e.pointerId,
      };
      swallowClick = true;
      render();
    },
    { capture: true, signal },
  );

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      e.stopPropagation();
      const s = board.view.s;
      const dx = (e.clientX - drag.px) / s;
      const dy = (e.clientY - drag.py) / s;
      const p = pos.get(drag.i)!;
      if (drag.kind === 'move') {
        p.x = snap(drag.from.x + dx, e.altKey);
        p.y = snap(drag.from.y + dy, e.altKey);
      } else {
        p.w = Math.min(MAX_W, Math.max(MIN_W, snap(drag.from.w + dx, e.altKey)));
      }
      paintPlate(drag.i);
      carryFollowers(drag.i);
      markHits(drag.i);
      render();
    },
    { capture: true, signal },
  );

  const endDrag = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    e.stopPropagation();
    const i = drag.i;
    drag = null;
    commitMove(i);
  };
  window.addEventListener('pointerup', endDrag, { capture: true, signal });
  window.addEventListener('pointercancel', endDrag, { capture: true, signal });

  // the click that follows a press on a print: not a link, not the viewing station
  window.addEventListener(
    'click',
    (e) => {
      if (!on) return;
      if (swallowClick || (e.target as HTMLElement).closest?.('#light-table .plate')) {
        e.preventDefault();
        e.stopPropagation();
      }
      swallowClick = false;
    },
    { capture: true, signal },
  );

  window.addEventListener(
    'keydown',
    (e) => {
      if (!on || selected == null) return;
      if ((e.target as HTMLElement).closest?.('input, textarea, dialog')) return;
      const p = pos.get(selected)!;
      const step = e.shiftKey ? 50 : SNAP;
      const moves: Record<string, () => void> = {
        ArrowLeft: () => (p.x -= step),
        ArrowRight: () => (p.x += step),
        ArrowUp: () => (p.y -= step),
        ArrowDown: () => (p.y += step),
        '[': () => (p.w = Math.max(MIN_W, p.w - step)),
        ']': () => (p.w = Math.min(MAX_W, p.w + step)),
        Escape: () => select(null),
      };
      const act = moves[e.key];
      if (!act) return;
      e.preventDefault();
      e.stopPropagation();
      const was = selected;
      act();
      if (was != null && e.key !== 'Escape') commitMove(was);
      else render();
    },
    { capture: true, signal },
  );

  /* ── saving ───────────────────────────────────────────────────── */
  const payload = () =>
    [...moved].sort((a, b) => a - b).map((i) => {
      const r = records[i];
      const p = pos.get(i)!;
      return { file: r.file, x: Math.round(p.x - r.ox), y: Math.round(p.y), w: Math.round(p.w) };
    });

  const asLines = () =>
    payload()
      .map((m) => `// ${m.file}${byFile.get(m.file)?.after ? '   (remove its after:)' : ''}\nx: ${m.x}, y: ${m.y}, w: ${m.w},`)
      .join('\n\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asLines());
      msg = 'Copied: paste each line into its plate';
    } catch {
      console.log(asLines());
      msg = 'Clipboard refused: the lines are in the console';
    }
    render();
  };

  const remember = () => {
    try {
      sessionStorage.setItem(STATE_KEY, JSON.stringify({ path: location.pathname, view: { ...board.view } }));
    } catch {
      /* storage refused */
    }
  };

  const forget = () => {
    try {
      sessionStorage.removeItem(STATE_KEY);
    } catch {
      /* storage refused */
    }
  };

  const save = async () => {
    msg = 'Saving…';
    render();
    /* Before the request, not after: the dev server can reload the page
       on the file change before this response is even read. */
    remember();
    let res: Response;
    try {
      res = await fetch('/__arrange', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Light-Table-Arrange': '1' },
        body: JSON.stringify({ plates: payload() }),
      });
    } catch {
      forget();
      return copy().then(() => ((msg = 'Save failed; copied instead'), render()));
    }
    if (!res.ok) forget();
    if (res.status === 404) {
      await copy();
      msg = 'Saving needs arrange-plugin.mjs in astro.config — copied instead';
      return render();
    }
    const out = (await res.json().catch(() => ({}))) as { done?: string[]; failed?: { file: string; why: string }[]; error?: string };
    if (!res.ok) {
      msg = `Not saved: ${out.error || res.status}`;
      return render();
    }
    if (out.failed?.length) {
      console.warn('[arrange] not written:', out.failed);
      msg = `${out.failed.length} not written (see console)`;
      render();
      if (!out.done?.length) return forget();
    }
    // the dev server reloads the page once photography.ts changes; this is only a backstop
    window.setTimeout(() => location.reload(), 2500);
  };

  bar.addEventListener(
    'click',
    (e) => {
      const act = (e.target as HTMLElement).closest<HTMLElement>('button')?.dataset.act;
      e.stopPropagation();
      if (act === 'on') setOn(true);
      else if (act === 'off') setOn(false);
      else if (act === 'copy') copy();
      else if (act === 'save') save();
      else if (act === 'revert') {
        for (const i of moved) {
          Object.assign(pos.get(i)!, start.get(i)!);
        }
        const was = [...moved];
        moved.clear();
        for (const i of was) {
          paintPlate(i);
          carryFollowers(i);
        }
        markHits();
        msg = '';
        render();
      }
    },
    sig,
  );
  // the bar is not the desk: a press on it must not start a pan
  bar.addEventListener('pointerdown', (e) => e.stopPropagation(), sig);
  bar.addEventListener('wheel', (e) => e.stopPropagation(), sig);

  /* ── back after a save's reload: same mode, same view ───────────── */
  let back: { path: string; view: { x: number; y: number; s: number } } | null = null;
  try {
    back = JSON.parse(sessionStorage.getItem(STATE_KEY) || 'null');
    sessionStorage.removeItem(STATE_KEY);
  } catch {
    /* storage refused */
  }
  if (back && back.path === location.pathname) {
    setOn(true);
    msg = 'Saved to photography.ts';
    render();
    requestAnimationFrame(() => {
      board.stopGlide();
      Object.assign(board.view, back!.view);
      board.commit();
    });
  } else {
    render();
  }
}
