/**
 * src/scripts/light-table/verso.ts — THE BACK OF THE PRINT
 *
 * One builder for the back of a plate, used by the desk (a plate turned
 * face-down) and by the viewing station (Turn over). Defined once so
 * the two can never disagree about what's on the back of a print.
 *
 * A plate with `versoSrc` shows that: a scan of the real back, pencil
 * and all. That's the version to aim for — written by hand, scanned,
 * added to photography.ts as `verso`. Until then the back is DRAWN from
 * the plate's own record: its title and place in pencil, a note if one
 * is written (`versoNote`), the plate number and series, and your
 * signature in the stamp's oxblood.
 *
 * Sizes are in container units (cqi), so the same back reads right on
 * a 300-unit plate on the desk and a 900px print in the station.
 */
import type { PlateRecord } from './types';

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text?: string) => {
  const n = document.createElement(tag);
  n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

/** The short form of a place for a pencil note: 'Toole County, Montana'
    → 'Toole Co., Montana'. Only the county word is abbreviated. */
const pencilPlace = (place: string) => place.replace(/\bCounty\b/, 'Co.');

export function buildVerso(rec: PlateRecord, series: string): HTMLElement {
  if (rec.versoSrc) {
    const img = el('img', 'verso-scan');
    img.src = rec.versoSrc;
    img.alt = '';
    img.decoding = 'async';
    img.loading = 'lazy';
    const wrap = el('span', 'verso verso--scan');
    wrap.append(img);
    return wrap;
  }

  const back = el('span', 'verso');
  back.append(el('span', 'verso-title', rec.name || rec.plate));
  if (rec.place) back.append(el('span', 'verso-line', pencilPlace(rec.place)));
  if (rec.versoNote) back.append(el('span', 'verso-note', rec.versoNote));

  // the signature: /signature.svg, inked in oxblood by a CSS mask
  back.append(el('span', 'verso-sign'));

  back.append(el('span', 'verso-no', `Plate ${rec.no}`));
  if (series) back.append(el('span', 'verso-series', series));
  return back;
}

/** What a screen reader hears for the back — the same facts, as text. */
export function versoLabel(rec: PlateRecord, photographer: string) {
  return [
    `Back of ${rec.plate}`,
    rec.versoSrc ? 'scan of the back of the print' : rec.name,
    rec.versoSrc ? '' : rec.place,
    rec.versoNote,
    `signed by ${photographer}`,
  ]
    .filter(Boolean)
    .join('. ');
}
