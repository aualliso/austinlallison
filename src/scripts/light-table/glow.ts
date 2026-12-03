/**
 * src/scripts/light-table/glow.ts — the light each print throws
 *
 * The desk is a dark light table, and every print lights the surface
 * around it in its own colours: its sky above, its ground below. The
 * colours come from the photograph itself, read off the small image
 * the plate has already loaded (same origin, so a canvas may read it),
 * and are cached per image for the session.
 *
 * The glows live in their own layer (#desk-glow) under the plates,
 * never on the plates themselves: each plate is its own stacking
 * context (the turn's perspective), so a glow drawn on one plate would
 * paint over its neighbours' prints.
 *
 * Purely decorative. Without it the desk is simply dark; nothing reads
 * or waits on it, and a photograph that cannot be read just keeps the
 * neutral glow the CSS gives every plate.
 */

const CACHE_KEY = 'lt-glow-v2';

type Pair = [string, string];

const readCache = (): Record<string, Pair> => {
  try {
    return JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? '{}');
  } catch {
    return {};
  }
};

const writeCache = (c: Record<string, Pair>) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(c));
  } catch {
    /* private mode or full: the glow is recomputed next time */
  }
};

/* Average a band of pixels, then make it read as LIGHT rather than
   paint: lift saturation a little and keep the lightness in a band
   that glows on near-black without washing to grey or white. */
function bandColour(d: Uint8ClampedArray, from: number, to: number): string {
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = from * 4; i < to * 4; i += 4) {
    r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
  }
  r /= n * 255; g /= n * 255; b /= n * 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0;
  const l0 = (max + min) / 2;
  const s0 = max === min ? 0 : (max - min) / (1 - Math.abs(2 * l0 - 1));
  if (max !== min) {
    if (max === r) h = ((g - b) / (max - min)) % 6;
    else if (max === g) h = (b - r) / (max - min) + 2;
    else h = (r - g) / (max - min) + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = Math.min(0.9, s0 * 1.5 + 0.1);
  const l = Math.min(0.66, Math.max(0.5, l0));
  return `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(0)}%)`;
}

function sample(img: HTMLImageElement): Pair | null {
  try {
    const c = document.createElement('canvas');
    c.width = 12;
    c.height = 12;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, 12, 12);
    const d = ctx.getImageData(0, 0, 12, 12).data;
    // top third is the sky, bottom half the ground
    return [bandColour(d, 0, 48), bandColour(d, 72, 144)];
  } catch {
    return null; // a tainted canvas (an image from another origin)
  }
}

export function createGlow(table: HTMLElement, signal: AbortSignal) {
  const layer = document.getElementById('desk-glow');
  if (!layer) return;

  const glows = new Map<string, HTMLElement>();
  layer.querySelectorAll<HTMLElement>('.glow').forEach((g) => {
    if (g.dataset.index) glows.set(g.dataset.index, g);
  });

  const cache = readCache();
  let dirty = false;
  let flush = 0;

  const apply = (glow: HTMLElement, [sky, ground]: Pair) => {
    glow.style.setProperty('--glow-sky', sky);
    glow.style.setProperty('--glow-ground', ground);
    glow.dataset.lit = 'true';
  };

  table.querySelectorAll<HTMLElement>('.plate[data-index]').forEach((plate) => {
    const glow = glows.get(plate.dataset.index!);
    const img = plate.querySelector('img');
    if (!glow || !img) return;
    // keyed on the smallest rung, which every plate loads first
    const key = img.dataset.glowKey ?? img.getAttribute('src') ?? '';
    img.dataset.glowKey = key;

    if (cache[key]) {
      apply(glow, cache[key]);
      return;
    }
    const read = () => {
      const pair = sample(img);
      if (!pair) return;
      cache[key] = pair;
      apply(glow, pair);
      dirty = true;
      clearTimeout(flush);
      flush = window.setTimeout(() => dirty && writeCache(cache), 400);
    };
    if (img.complete && img.naturalWidth) read();
    else img.addEventListener('load', read, { once: true, signal });
  });

  /* The print under the pointer, or under keyboard focus, brightens —
     the way a print lifted toward the lamp catches more of it. */
  const setHot = (target: EventTarget | null, on: boolean) => {
    const plate = (target as Element | null)?.closest?.<HTMLElement>('.plate[data-index]');
    const glow = plate && glows.get(plate.dataset.index!);
    if (glow) glow.toggleAttribute('data-hot', on);
  };
  table.addEventListener('pointerover', (e) => setHot(e.target, true), { signal });
  table.addEventListener('pointerout', (e) => setHot(e.target, false), { signal });
  table.addEventListener('focusin', (e) => setHot(e.target, true), { signal });
  table.addEventListener('focusout', (e) => setHot(e.target, false), { signal });
}
