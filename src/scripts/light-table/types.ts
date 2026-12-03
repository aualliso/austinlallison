/**
 * src/scripts/light-table/types.ts
 *
 * The shapes that cross the JSON bridge from [slug].astro, and the one
 * piece of state every module shares: the board's view.
 */

/** One plate, as #plate-data carries it. */
export type PlateRecord = {
  full: string;
  detail: string;
  w: number;
  h: number;
  title: string;
  specs: string;
  coords: string;
  caption: string;
  plate: string;
  no: string;
  href: string;
  printLink: string;
  sellable: boolean;
  /** For the back of the print: the title alone, the place alone, a
   *  pencilled note, and a scan of the real back if there is one. */
  name: string;
  place: string;
  versoNote: string;
  versoSrc: string;
};

/** One sheet, as #sheet-data carries it. Board units. */
export type SheetRecord = {
  i: number;
  label: string;
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  cx: number;
  cy: number;
};

/**
 * The board's pan (x, y, in viewport pixels) and scale. ONE mutable
 * object, created by index.ts and handed to every module that reads or
 * moves the board — the pointer code writes it, the level-of-detail
 * pass reads it, the board clamps and paints it. Anything that moves
 * it must call board.commit() (or paint(), inside an animation that
 * owns its own frames).
 */
export type View = { x: number; y: number; s: number };
