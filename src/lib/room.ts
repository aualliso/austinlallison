/**
 * src/lib/room.ts — the light the light table is seen in
 *
 * The light table is a dark room, and the room is lit by the same sky
 * the header draws: Lubbock's, at the visitor's clock instant. At noon
 * it is a warm mid-grey room with daylight across the desk; at golden
 * hour the light comes in low and amber from the sun's real bearing and
 * every print throws a long shadow away from it; after dark it is a
 * blue-black room with one lamp over the table, and most of the light is
 * the photographs' own (glow.ts).
 *
 * ── WHY A COPY OF THE HEADER'S CURVES ──────────────────────────────
 * The light table renders no header (hideNav), so it cannot read the
 * header's published --sun-altitude-deg the way the home page's desk
 * does. It computes the sun itself, with the SAME formulas and the SAME
 * constants as Header.astro: solarPosition(), nightness() (+3deg to
 * -10deg smoothstep), the grazing ramp and easeGrazing(), and the
 * amber-to-gold grazing colour. If one of those is retuned in the
 * header, retune it here; the point is that the sky above the album
 * and the room around the light table can never disagree about what
 * time it is.
 *
 * ── CLOUD ───────────────────────────────────────────────────────────
 * Read from the reading the header already caches for the visit
 * (sessionStorage 'horizon-weather'), never fetched here. No reading
 * means a clear sky, the same rule the header follows.
 *
 * ── WHAT IT RETURNS ─────────────────────────────────────────────────
 * Custom properties only. The stylesheet decides what they paint;
 * this decides what time it is.
 */

export const SITE_LAT = 33.5779;
export const SITE_LON = -101.8552;

/** sessionStorage key the album writes on the way in, so the light
    table's pre-paint script opens in exactly the room the album
    dimmed to. */
export const ROOM_HANDOFF_KEY = 'lt-room';

export interface Sun {
  altitudeDeg: number;
  azimuthDeg: number;
}

/* ---- the header's own functions, unchanged ---------------------------- */

export function solarPosition(date: Date, lat = SITE_LAT, lon = SITE_LON): Sun {
  const rad = Math.PI / 180;
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const dayOfYear = Math.floor(
    (Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - start) / 86400000,
  );
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);
  const eqtime =
    229.18 *
    (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
  const decl =
    0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);
  const utcMin = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  const trueSolarMin = (((utcMin + eqtime + 4 * lon) % 1440) + 1440) % 1440;
  const ha = (trueSolarMin / 4 - 180) * rad;
  const phi = lat * rad;
  const altitude = Math.asin(Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(ha));
  const azimuth = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(phi) - Math.tan(decl) * Math.cos(phi));
  return { altitudeDeg: altitude / rad, azimuthDeg: (azimuth / rad + 180 + 360) % 360 };
}

export function nightness(altitudeDeg: number): number {
  const t = Math.max(0, Math.min(1, (3 - altitudeDeg) / 13));
  return t * t * (3 - 2 * t);
}

export function rawGrazing(altitudeDeg: number): number {
  if (altitudeDeg >= 0) return Math.max(0, 1 - altitudeDeg / 12);
  return Math.max(0, 1 + altitudeDeg / 6);
}

export function easeGrazing(raw: number): number {
  const HOLD = 0.35;
  if (raw >= 1 - HOLD) return 0.85 + 0.15 * ((raw - (1 - HOLD)) / HOLD);
  const t = Math.max(0, Math.min(1, raw / (1 - HOLD)));
  return t * t * (3 - 2 * t) * 0.85;
}

type RGB = [number, number, number];

export function grazingRGB(altitudeDeg: number): RGB {
  const t = Math.pow(Math.max(0, Math.min(1, altitudeDeg / 12)), 1.8);
  return lerp([201, 98, 46], [232, 168, 92], t);
}

/* ---- the room ---------------------------------------------------------- */

const lerp = (a: RGB, b: RGB, k: number): RGB =>
  a.map((x, i) => Math.round(x + (b[i] - x) * k)) as RGB;
const rgb = (c: RGB) => `rgb(${c[0]} ${c[1]} ${c[2]})`;
const rgba = (c: RGB, a: number) => `rgb(${c[0]} ${c[1]} ${c[2]} / ${Math.max(0, a).toFixed(3)})`;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/* THE THREE ROOMS, and everything between them is interpolation.
   DAY is a warm mid-grey, the colour of a print room with the blinds
   half down — dark enough that the white mounts stand off it, light
   enough that it reads as daytime. OVERCAST is the same room with the
   warmth taken out. NIGHT echoes the header's #131C2C, a little darker,
   because a room is darker than the sky over it. */
const ROOM_DAY: RGB = [112, 104, 92];
const ROOM_OVERCAST: RGB = [106, 106, 104];
const ROOM_NIGHT: RGB = [13, 16, 23];
const DAYLIGHT: RGB = [255, 247, 230];
const LAMP: RGB = [255, 212, 156];
/* mount board: a cream, never pure white, and the cream low sun warms it toward */
const PAPER: RGB = [247, 243, 234];
const WARM_PAPER: RGB = [255, 228, 186];

/** Cloud cover, 0 to 1, from the header's cached reading; 0 without one. */
export function cachedCloud(): number {
  try {
    const raw = sessionStorage.getItem('horizon-weather');
    const w = raw ? JSON.parse(raw) : null;
    if (w && typeof w.cloud === 'number' && typeof w.ts === 'number' && Date.now() - w.ts < 3 * 3600_000) {
      return clamp(w.cloud / 100, 0, 1);
    }
  } catch {
    /* storage denied: a clear sky */
  }
  return 0;
}

export function roomLight(date: Date, cloud: number): Record<string, string> {
  const sun = solarPosition(date);
  const alt = sun.altitudeDeg;
  const night = nightness(alt);
  const graze = easeGrazing(rawGrazing(alt));
  const warm = grazingRGB(alt);
  const c = clamp(cloud, 0, 1);

  /* the surface */
  const day = lerp(ROOM_DAY, ROOM_OVERCAST, c);
  const warmed = lerp(day, warm, graze * 0.3 * (1 - 0.6 * c) * (1 - night));
  const desk = lerp(warmed, ROOM_NIGHT, night);

  /* LIGHT ACROSS THE DESK, from the sun's real bearing. Seen from above
     with north up, a gradient at (azimuth + 180)deg starts on the sun's
     side and runs away from it. Strongest and most amber low; cloud
     flattens it to almost nothing. */
  const rakeA = (1 - night) * (0.06 + 0.3 * graze) * (1 - 0.75 * c);
  const rake = lerp(DAYLIGHT, warm, graze);
  const layers = [
    `radial-gradient(ellipse 130% 120% at 50% 50%, transparent 52%, rgb(0 0 0 / ${(0.16 + 0.32 * night).toFixed(3)}) 100%)`,
    `radial-gradient(ellipse 68% 60% at 52% 46%, ${rgba(LAMP, 0.075 * night)}, transparent 72%)`,
    `radial-gradient(ellipse 95% 85% at 50% 40%, ${rgba([255, 252, 244], 0.09 * (1 - night) * (1 - 0.5 * c))}, transparent 75%)`,
    `linear-gradient(${(sun.azimuthDeg + 180).toFixed(1)}deg, ${rgba(rake, rakeA)} 0%, ${rgba(rake, rakeA * 0.35)} 32%, transparent 72%)`,
  ].join(', ');

  /* ── THE MOUNTS ──────────────────────────────────────────────────
     The paper is the desk's side of the line the album draws: light
     touches the desk and the mount, never the photograph. So the mount
     is lit by the room like everything else on the desk, and is pure
     white at no hour — at noon it is a bright cream, at golden hour it
     warms, under cloud it greys a little, under the night lamp it is
     warm and dimmer. That is what lets the photographs be the brightest
     thing on the table instead of twenty white rectangles.

     Across each mount the paper falls off away from the light (a
     gradient at the same bearing as the rake), the edge facing the sun
     catches a hairline of light and the far edge a hairline of shade —
     paper has a thickness and a lit side, and those two pixels are the
     whole of what says so. */
  const sunUp = alt > 0.5;
  const azR = (sun.azimuthDeg * Math.PI) / 180;
  // on screen, with north up: the direction AWAY from the sun
  const ax = -Math.sin(azR);
  const ay = Math.cos(azR);

  let paper = lerp(PAPER, WARM_PAPER, 0.32 * graze * (1 - night) * (1 - 0.6 * c));
  paper = lerp(paper, LAMP, 0.16 * night);
  paper = lerp(paper, [236, 236, 234], 0.35 * c * (1 - night));
  const level = 0.975 - 0.05 * graze * (1 - night) - 0.17 * night - 0.04 * c;
  paper = paper.map((v) => Math.round(v * level)) as RGB;
  const lit = paper.map((v) => Math.min(255, Math.round(v * 1.035))) as RGB;
  const shade = paper.map((v) => Math.round(v * 0.955)) as RGB;
  const paperAngle = sunUp ? sun.azimuthDeg + 180 : 180;

  const edge = sunUp
    ? `inset ${(-ax).toFixed(2)}px ${(-ay).toFixed(2)}px 0 rgb(255 255 255 / ${(0.55 * (1 - night)).toFixed(2)}), inset ${ax.toFixed(2)}px ${ay.toFixed(2)}px 0 rgb(40 30 20 / 0.12)`
    : 'inset 0 1px 0 rgb(255 240 215 / 0.35), inset 0 -1px 0 rgb(40 30 20 / 0.12)';

  /* SHADOWS. A tight contact shadow where the board meets the desk, ONE
     shadow cast away from the sun while it is up — longer the lower it
     is, softer the cloudier — and the lamp's, straight down, after dark.
     No all-round haze: that read as each print glowing dark rather than
     lying on something. Lengths are in board pixels, so they scale with
     the zoom the way a real shadow would. */
  let sunShadow = '0 0 0 transparent';
  if (sunUp) {
    const len = clamp(4.5 / Math.tan((alt * Math.PI) / 180), 3, 20);
    const a = 0.42 * (1 - 0.6 * c) * (1 - night);
    sunShadow = `${(ax * len).toFixed(1)}px ${(ay * len).toFixed(1)}px ${(3 + 0.6 * len + 14 * c).toFixed(1)}px rgb(20 14 8 / ${a.toFixed(3)})`;
  }
  const lampShadow = `0 ${(1.5 + 6 * night).toFixed(1)}px ${(4 + 14 * night).toFixed(1)}px rgb(0 0 0 / ${(0.18 + 0.4 * night).toFixed(3)})`;

  return {
    '--room-desk': rgb(desk),
    '--room-layers': layers,
    '--room-mount': rgb(paper),
    '--room-paper': `linear-gradient(${paperAngle.toFixed(1)}deg, ${rgb(lit)} 0%, ${rgb(paper)} 55%, ${rgb(shade)} 100%)`,
    '--room-shadow': `0 0.5px 1px rgb(20 14 8 / 0.45), ${sunShadow}, ${lampShadow}, ${edge}`,
    /* the window's cut edge: a light core line, then its shadow */
    '--room-bevel': `0 0 0 1px ${rgb(lit.map((v) => Math.min(255, v + 6)) as RGB)}, 0 0 0 1.6px rgb(60 45 30 / 0.28)`,
    /* the prints' own light shows more the darker the room is */
    '--room-glow': (0.2 + 0.6 * night).toFixed(3),
    '--room-night': night.toFixed(3),
  };
}

export function applyRoom(el: HTMLElement, vars: Record<string, string>) {
  for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
}
