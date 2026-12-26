// src/data/collections/films.ts
//
// The transfers of each reel, read from film-media.json - which
// scripts/films-upload.mjs writes once the videos are in R2 - and joined to
// the reel's record by its number ('1950, 4'). Nothing here is authored;
// like images.ts, it only reads what the script recorded and writes URLs.
//
// LOUD, as plate() is: a film record with no transfer recorded stops the
// build and says which reel, rather than shipping a page with no film.

import media from './film-media.json';
import type { ResolvedItem } from './types';
import { COLLECTION as FILMS } from './allison-family-film-archive';

/** The film collection's slug. Its pages live in a folder of this name. */
export const FILM_COLLECTION = FILMS.slug;

type Kind = 'own' | 'legacybox' | 'hd-render';

type Version = {
  kind: Kind;
  source: string;
  note: string | null;
  hash: string;
  width: number;
  height: number;
  fps: number;
  duration: number;
  bytes: number;
  /** URL per rung; null while the reel is private. */
  files: Partial<Record<'960' | '480', string | null>>;
  poster: string | null;
  /** The contact sheet of preview frames; absent before they were made. */
  sheet?: Sheet | null;
  key: string;
};

type Entry = {
  reel: string;
  default: string;
  store?: 'private';
  versions: Record<string, Version>;
};

const ENTRIES = media as unknown as Record<string, Entry>;
const BY_REEL = new Map(Object.values(ENTRIES).map((e) => [e.reel, e]));

/** A contact sheet of preview frames: one frame every `interval` seconds,
 *  `cols` to a row, each `w` x `h` pixels, `count` in all. */
export type Sheet = {
  url: string | null;
  interval: number;
  cols: number;
  count: number;
  w: number;
  h: number;
};

export type Transfer = {
  id: string;
  kind: Kind;
  /** Its full name, for the record: '2013 transfer, take 2', 'Legacybox'. */
  label: string;
  /** Its short name, for the player's switch: 'Take 2', 'Legacybox'. */
  short: string;
  /** Who made it and how, in a few words. */
  made: string;
  width: number;
  height: number;
  fps: number;
  /** Seconds. */
  duration: number;
  src960: string | null;
  src480: string | null;
  poster: string | null;
  /** Preview frames for the scrubber; null where none are up (or private). */
  sheet: (Sheet & { url: string }) | null;
  isDefault: boolean;
};

export type Film = {
  reel: string;
  /** Default first, then the other 2013 transfers, then Legacybox. */
  transfers: Transfer[];
  /** True when the videos are in the private bucket and cannot be played here yet. */
  private: boolean;
};

const ORDER: Record<Kind, number> = { own: 0, 'hd-render': 1, legacybox: 2 };
const MADE: Record<Kind, string> = {
  own: 'Transferred by Austin Allison, 2013',
  'hd-render': 'HD render by Austin Allison, 2013',
  legacybox: 'Scanned frame by frame by Legacybox',
};

function build(entry: Entry): Film {
  const ids = Object.keys(entry.versions);
  if (!entry.versions[entry.default]) {
    throw new Error(
      `[films] Reel ${entry.reel}: its default transfer "${entry.default}" is not among its ` +
        `transfers (${ids.join(', ')}) in film-media.json. Run: npm run films`
    );
  }
  const sorted = ids.sort(
    (a, b) =>
      Number(b === entry.default) - Number(a === entry.default) ||
      ORDER[entry.versions[a].kind] - ORDER[entry.versions[b].kind] ||
      a.localeCompare(b)
  );
  // Takes are numbered in the order they are shown, so the default - shown
  // first - is take 1, and the switch reads 1, 2, 3 from left to right.
  const own = sorted.filter((id) => entry.versions[id].kind === 'own');
  const transfers = sorted.map((id): Transfer => {
    const v = entry.versions[id];
    const n = own.indexOf(id) + 1;
    const label =
      v.kind === 'own'
        ? `2013 transfer${own.length > 1 ? `, take ${n}` : ''}`
        : v.kind === 'hd-render'
          ? '2013 HD render'
          : 'Legacybox';
    const short =
      v.kind === 'own'
        ? own.length > 1
          ? `Take ${n}`
          : '2013 transfer'
        : v.kind === 'hd-render'
          ? 'HD render'
          : 'Legacybox';
    return {
      id,
      kind: v.kind,
      label,
      short,
      made: MADE[v.kind],
      width: v.width,
      height: v.height,
      fps: v.fps,
      duration: v.duration,
      src960: v.files['960'] ?? null,
      src480: v.files['480'] ?? null,
      poster: v.poster,
      sheet: v.sheet?.url ? { ...v.sheet, url: v.sheet.url } : null,
      isDefault: id === entry.default,
    };
  });
  return {
    reel: entry.reel,
    transfers,
    private: entry.store === 'private' || transfers.every((t) => !t.src960 && !t.src480),
  };
}

const cache = new Map<string, Film>();

/** The transfers of a film item, or null for anything that is not a film. */
export function filmOf(item: { film?: { reel: string } }): Film | null {
  if (!item.film) return null;
  const reel = item.film.reel;
  if (!cache.has(reel)) {
    const entry = BY_REEL.get(reel);
    if (!entry) return null;
    cache.set(reel, build(entry));
  }
  return cache.get(reel)!;
}

/** As filmOf, but THROWS when the reel has no transfers recorded. */
export function requireFilm(item: ResolvedItem): Film {
  const f = filmOf(item);
  if (!f) {
    throw new Error(
      `[films] ${item.slug} is reel "${item.film?.reel}", and film-media.json records no ` +
        `transfer of it. Check the reel number in allison-family-film-archive.ts, or run: npm run films`
    );
  }
  return f;
}

/** 944.4 -> '15 min 44 s'; 3725 -> '1 hr 2 min'. */
export function formatRuntime(seconds: number): string {
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h) return `${h} hr${m ? ` ${m} min` : ''}`;
  if (m) return `${m} min${r ? ` ${r} s` : ''}`;
  return `${r} s`;
}

/** The running time of a film item's default transfer, for a list; '' if none. */
export function runtimeOf(item: { film?: { reel: string } }): string {
  const f = filmOf(item);
  const d = f?.transfers[0]?.duration;
  return d ? formatRuntime(d) : '';
}

/** The running time of all these items' default transfers together, in seconds. */
export function totalRuntime(items: { film?: { reel: string } }[]): number {
  return items.reduce((n, i) => n + (filmOf(i)?.transfers[0]?.duration ?? 0), 0);
}

// Said once per build: reels with transfers but no record, and records whose
// privacy and storage disagree. Warnings, not errors - nothing is broken,
// but something is out of step.
{
  const described = new Set(FILMS.items.map((i) => i.film?.reel).filter(Boolean));
  const orphans = [...BY_REEL.keys()].filter((r) => !described.has(r));
  if (orphans.length) {
    console.warn(
      `[films] film-media.json has transfers of ${orphans.length} reel(s) with no record in ` +
        `allison-family-film-archive.ts: ${orphans.join('; ')}.`
    );
  }
  for (const i of FILMS.items) {
    const e = i.film ? BY_REEL.get(i.film.reel) : undefined;
    if (!e) continue;
    const stored = e.store === 'private';
    if (!!i.restricted !== stored) {
      console.warn(
        `[films] Reel ${e.reel}: ${i.restricted ? 'marked restricted, but its videos are still public' : 'public, but its videos are in the private bucket'}. ` +
          `Set "private" on it in film-work/reels.json to match, and run: npm run films`
      );
    }
  }
}
