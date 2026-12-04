/**
 * src/scripts/light-table/room.ts — keeps the room in step with the sky
 *
 * Writes src/lib/room.ts's custom properties onto <html> on arrival and
 * once a minute after, the same cadence as the header's applyPhase(), so
 * a long look at the desk through a sunset watches the room go down.
 *
 * On <html>, not on the desk section, because the pre-paint script in
 * [slug].astro has to write the first values before the section exists.
 * Astro's client-side swap strips <html>'s attributes on the way out, so
 * nothing written here can leak onto the next page.
 *
 * DEV ONLY: ?debugTime=<ISO> and ?debugCloud=<0-100>, the header's own
 * overrides, so a night or an overcast room can be looked at at noon.
 */
import { applyRoom, cachedCloud, roomLight } from '../../lib/room';

function now(): Date {
  if (import.meta.env.DEV) {
    const t = new URLSearchParams(location.search).get('debugTime');
    if (t) {
      const d = new Date(t);
      if (!isNaN(d.getTime())) return d;
    }
  }
  return new Date();
}

function cloud(): number {
  if (import.meta.env.DEV) {
    const v = parseFloat(new URLSearchParams(location.search).get('debugCloud') ?? '');
    if (Number.isFinite(v)) return Math.max(0, Math.min(1, v / 100));
  }
  return cachedCloud();
}

export function createRoom(signal: AbortSignal) {
  const root = document.documentElement;
  const tick = () => applyRoom(root, roomLight(now(), cloud()));
  tick();
  const id = window.setInterval(tick, 60_000);
  signal.addEventListener('abort', () => window.clearInterval(id), { once: true });
}
