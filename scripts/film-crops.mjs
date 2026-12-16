#!/usr/bin/env node
// film-crops.mjs: find the projected picture in each camera-original clip,
// straighten it (rotation and keystone), keep its edges and rounded corners
// with a black margin, and place every reel on the same black frame.
// Writes a contact sheet so the whole collection can be checked at once.
//
// Usage (from the website project folder):
//   node scripts/film-crops.mjs "F:\Allison Film Archive - Generation 0"
//   node scripts/film-crops.mjs "F:\..." --redo           re-detect every clip
//   node scripts/film-crops.mjs "F:\..." --only "1964\2"   re-detect one reel
//
// Writes, in ./film-work (add film-work/ to .gitignore):
//   crops.json          per clip: the four corners found, the margin, and the
//                       exact ffmpeg filter the encode will use. Add an
//                       "override" by hand to correct one (see the sheet);
//                       overrides are kept on every later run
//   thumbs/*.jpg        per clip: the frame as filmed, and as corrected
//   contact-sheet.html  every clip on one page; open it in a browser
//
// Nothing in the scans folder is changed. Needs ffmpeg and ffprobe on PATH.

import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { MARGIN, CANVAS, grow, measure, buildFilter, roundQuad } from './film-geometry.mjs';

// ---- settings --------------------------------------------------------------
const SAMPLE_W = 480;          // detection works on frames scaled to this width
const MAX_FRAMES = 160;        // frames combined per clip
const PERCENTILE = 0.7;        // per-pixel brightness percentile across frames
const THRESH = 0.25;           // edge level, between wall (0) and picture (1)
const SKIP = /obsolete|[\\/]youtube[\\/]|\(old\)|copy/i;

// ---- arguments -------------------------------------------------------------
const args = process.argv.slice(2);
const scansDir = args.find((a) => !a.startsWith('--'));
const redo = args.includes('--redo');
const onlyIdx = args.indexOf('--only');
const only = onlyIdx >= 0 ? args[onlyIdx + 1]?.replace(/[\\/]+$/, '') : null;
if (!scansDir || !fs.existsSync(scansDir)) {
  console.error('Give the scans folder, e.g. node scripts/film-crops.mjs "F:\\Allison Film Archive - Generation 0"');
  process.exit(1);
}
const outDir = path.resolve('film-work');
const thumbDir = path.join(outDir, 'thumbs');
fs.mkdirSync(thumbDir, { recursive: true });
const cropsPath = path.join(outDir, 'crops.json');
const crops = fs.existsSync(cropsPath) ? JSON.parse(fs.readFileSync(cropsPath, 'utf8')) : {};

// ---- find the clips --------------------------------------------------------
function findClips() {
  const out = [];
  for (const year of fs.readdirSync(scansDir)) {
    if (!/^\d{4}$/.test(year)) continue;
    const yearDir = path.join(scansDir, year);
    if (!fs.statSync(yearDir).isDirectory()) continue;
    for (const num of fs.readdirSync(yearDir)) {
      if (!/^\d+$/.test(num)) continue; // skips "3 Former 1949,3 now 1950, 6"
      const walk = (dir) => {
        for (const name of fs.readdirSync(dir)) {
          const full = path.join(dir, name);
          if (fs.statSync(full).isDirectory()) { walk(full); continue; }
          if (!/\.mov$/i.test(name)) continue;
          const rel = path.relative(scansDir, full);
          if (SKIP.test(path.sep + rel)) continue;
          out.push({ reel: `${year}, ${num}`, rel, full });
        }
      };
      walk(path.join(yearDir, num));
    }
  }
  return out.sort((a, b) => a.rel.localeCompare(b.rel, undefined, { numeric: true }));
}

// ---- probing and sampling --------------------------------------------------
function probe(file) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height:format=duration', '-of', 'json', file], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr || 'ffprobe failed');
  const j = JSON.parse(r.stdout);
  return { w: j.streams[0].width, h: j.streams[0].height, duration: parseFloat(j.format.duration) };
}

// Decode only keyframes, scaled down to grey.
function sampleFrames(file, W, H) {
  return new Promise((resolve, reject) => {
    const size = W * H;
    const ff = spawn('ffmpeg', ['-v', 'error', '-skip_frame', 'nokey', '-i', file,
      '-vf', `scale=${W}:${H},format=gray`, '-fps_mode', 'passthrough',
      '-f', 'rawvideo', 'pipe:1']);
    const frames = [];
    let buf = Buffer.alloc(0);
    let err = '';
    ff.stdout.on('data', (d) => {
      buf = Buffer.concat([buf, d]);
      while (buf.length >= size) {
        frames.push(new Uint8Array(buf.subarray(0, size)));
        buf = buf.subarray(size);
      }
    });
    ff.stderr.on('data', (d) => { err += d; });
    ff.on('close', (code) => {
      if (code !== 0 && frames.length === 0) return reject(new Error(err || `ffmpeg exited ${code}`));
      const step = Math.max(1, frames.length / MAX_FRAMES);
      const kept = [];
      for (let i = 0; i < frames.length; i += step) kept.push(frames[Math.floor(i)]);
      resolve(kept);
    });
  });
}

// ---- detection -------------------------------------------------------------
function composite(frames, size) {
  const n = frames.length;
  const k = Math.min(n - 1, Math.floor(PERCENTILE * (n - 1)));
  const out = new Uint8Array(size);
  const col = new Uint8Array(n);
  for (let p = 0; p < size; p++) {
    for (let i = 0; i < n; i++) col[i] = frames[i][p];
    col.sort();
    out[p] = col[k];
  }
  return out;
}

function blur(img, W, H, r) {
  const tmp = new Float32Array(W * H), out = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let s = 0, c = 0;
    for (let d = -r; d <= r; d++) { const xx = x + d; if (xx >= 0 && xx < W) { s += img[y * W + xx]; c++; } }
    tmp[y * W + x] = s / c;
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let s = 0, c = 0;
    for (let d = -r; d <= r; d++) { const yy = y + d; if (yy >= 0 && yy < H) { s += tmp[yy * W + x]; c++; } }
    out[y * W + x] = Math.round(s / c);
  }
  return out;
}

const pct = (img, q) => { const s = Array.from(img).sort((a, b) => a - b); return s[Math.floor(q * (s.length - 1))]; };

// Least-squares line v = a*u + b, refitted after dropping outliers.
function fitLine(pts) {
  let use = pts;
  for (let pass = 0; pass < 3; pass++) {
    const n = use.length;
    if (n < 5) return null;
    let su = 0, sv = 0, suu = 0, suv = 0;
    for (const [u, v] of use) { su += u; sv += v; suu += u * u; suv += u * v; }
    const den = n * suu - su * su;
    const a = den ? (n * suv - su * sv) / den : 0;
    const b = (sv - a * su) / n;
    if (pass === 2) return { a, b };
    const res = use.map(([u, v]) => Math.abs(v - (a * u + b)));
    const med = res.slice().sort((x, y) => x - y)[Math.floor(res.length / 2)] || 0.5;
    use = use.filter((_, i) => res[i] <= Math.max(1.5, 3 * med));
  }
}

function detect(comp, W, H) {
  const img = blur(comp, W, H, 2);
  const bg = pct(img, 0.05), mid = pct(img, 0.6);
  const contrast = mid - bg;
  const t = bg + THRESH * contrast;

  // largest connected bright region = the projected picture
  const label = new Int32Array(W * H).fill(-1);
  const queue = new Int32Array(W * H);
  let best = -1, bestSize = 0;
  for (let s = 0; s < W * H; s++) {
    if (img[s] <= t || label[s] !== -1) continue;
    let head = 0, tail = 0;
    queue[tail++] = s; label[s] = s;
    while (head < tail) {
      const p = queue[head++];
      const x = p % W, y = (p / W) | 0;
      if (x > 0 && img[p - 1] > t && label[p - 1] === -1) { label[p - 1] = s; queue[tail++] = p - 1; }
      if (x < W - 1 && img[p + 1] > t && label[p + 1] === -1) { label[p + 1] = s; queue[tail++] = p + 1; }
      if (y > 0 && img[p - W] > t && label[p - W] === -1) { label[p - W] = s; queue[tail++] = p - W; }
      if (y < H - 1 && img[p + W] > t && label[p + W] === -1) { label[p + W] = s; queue[tail++] = p + W; }
    }
    if (tail > bestSize) { bestSize = tail; best = s; }
  }
  if (best < 0) return null;
  const inPic = (x, y) => label[y * W + x] === best;

  // extent of the region
  let x0 = W, x1 = 0, y0 = H, y1 = 0;
  for (let p = 0; p < W * H; p++) if (label[p] === best) {
    const x = p % W, y = (p / W) | 0;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  const bw = x1 - x0, bh = y1 - y0;

  // edge points along the straight middle of each side (corners are rounded)
  const L = [], R = [], T = [], B = [];
  for (let y = Math.round(y0 + 0.2 * bh); y <= y1 - 0.2 * bh; y++) {
    let l = -1, r = -1;
    for (let x = x0; x <= x1; x++) if (inPic(x, y)) { l = x; break; }
    for (let x = x1; x >= x0; x--) if (inPic(x, y)) { r = x; break; }
    if (l >= 0) { L.push([y, l]); R.push([y, r]); }
  }
  for (let x = Math.round(x0 + 0.2 * bw); x <= x1 - 0.2 * bw; x++) {
    let tp = -1, bt = -1;
    for (let y = y0; y <= y1; y++) if (inPic(x, y)) { tp = y; break; }
    for (let y = y1; y >= y0; y--) if (inPic(x, y)) { bt = y; break; }
    if (tp >= 0) { T.push([x, tp]); B.push([x, bt]); }
  }
  const lf = fitLine(L), rf = fitLine(R), tf = fitLine(T), bf = fitLine(B);
  if (!lf || !rf || !tf || !bf) return null;

  // corners where the edge lines meet: x = a*y + b (sides), y = c*x + d (top/bottom)
  const meet = (side, tb) => {
    const x = (side.a * tb.b + side.b) / (1 - side.a * tb.a);
    return [x + 0.5, tb.a * x + tb.b + 0.5]; // +0.5: outer edge of the pixel
  };
  return {
    quad: { tl: meet(lf, tf), tr: meet(rf, tf), bl: meet(lf, bf), br: meet(rf, bf) },
    contrast, areaShare: bestSize / (W * H),
  };
}

// ---- geometry ----------------------------------------------------------------
// grow, measure and buildFilter live in film-geometry.mjs (shared with the editor).
const scaleQuad = (q, sx, sy) => Object.fromEntries(Object.entries(q).map(([k, [x, y]]) => [k, [x * sx, y * sy]]));

function warnings(d, m) {
  if (!d) return ['no picture found'];
  const w = [];
  if (d.contrast < 25) w.push('low contrast: check the edges');
  if (d.areaShare < 0.2) w.push('picture unusually small');
  if (d.areaShare > 0.8) w.push('picture fills almost the whole frame');
  if (m.aspect < 1.2 || m.aspect > 1.5) w.push(`odd shape (${m.aspect.toFixed(2)}:1)`);
  if (Math.abs(m.tiltDeg) > 4) w.push(`large tilt (${m.tiltDeg.toFixed(1)}°)`);
  if (m.keystone > 0.08) w.push(`strong keystone (${(m.keystone * 100).toFixed(0)}%)`);
  return w;
}

// Brightest frame that is not blown out, for the thumbnails.
function pickFrame(frames) {
  let best = 0, bestMean = -1;
  frames.forEach((f, i) => {
    let s = 0; for (let p = 0; p < f.length; p += 7) s += f[p];
    const mean = (s * 7) / f.length;
    if (mean < 170 && mean > bestMean) { bestMean = mean; best = i; }
  });
  return best;
}

function still(file, time, vf, out) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', time.toFixed(2), '-i', file,
    '-frames:v', '1', '-vf', vf, '-q:v', '4', out]);
  return r.status === 0;
}

// ---- contact sheet ---------------------------------------------------------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function writeSheet() {
  const entries = Object.entries(crops).sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }));
  const flagged = entries.filter(([, e]) => e.warnings?.length && !e.override).length;
  const cards = entries.map(([rel, e]) => {
    const flag = e.warnings?.length && !e.override;
    const q = e.used;
    const poly = (qq) => q ? ['tl', 'tr', 'br', 'bl'].map((k) => `${(qq[k][0] / e.frame.w * 100).toFixed(2)},${(qq[k][1] / e.frame.h * 100).toFixed(2)}`).join(' ') : '';
    const note = e.override ? '<p class="ok">override in use</p>'
      : (e.warnings || []).map((w) => `<p class="warn">${esc(w)}</p>`).join('');
    const m = e.measure;
    return `<figure${flag ? ' class="flag"' : ''}>
<div class="pair"><div class="wall"><img src="thumbs/${esc(e.thumb)}-wall.jpg" loading="lazy" alt="">
${q ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="${poly(grow(q, e.margin))}" class="keep"/><polygon points="${poly(q)}" class="edge"/></svg>` : ''}</div>
<img src="thumbs/${esc(e.thumb)}-fixed.jpg" loading="lazy" alt=""></div>
<figcaption><b>${esc(e.reel)}</b> <span>${esc(rel)}</span>
${m ? `<span>tilt ${m.tiltDeg.toFixed(1)}° · keystone ${(m.keystone * 100).toFixed(1)}% · ${m.aspect.toFixed(2)}:1</span>` : ''}${note}</figcaption></figure>`;
  }).join('\n');
  const html = `<!doctype html><meta charset="utf-8"><title>Film crops</title>
<style>body{font:14px system-ui,sans-serif;background:#1b1714;color:#ede7da;margin:24px}
h1{font-weight:600;font-size:20px}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(560px,1fr));gap:16px}
figure{margin:0;background:#2a231e;padding:8px;border:2px solid transparent}figure.flag{border-color:#d9a93a}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:6px;align-items:center}.wall{position:relative}
.pair img{width:100%;display:block}svg{position:absolute;inset:0;width:100%;height:100%}
.keep{fill:none;stroke:#7dff7d;stroke-width:.5;vector-effect:non-scaling-stroke}
.edge{fill:none;stroke:#ffb000;stroke-width:1;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}
figcaption span{display:block;color:#b7a993;font-size:12px}.warn{color:#e8b44f;margin:4px 0 0}.ok{color:#9fd49a;margin:4px 0 0}
code{background:#000;padding:1px 4px}</style>
<h1>${entries.length} clips &middot; ${flagged} flagged for a look</h1>
<p>Left: as filmed. Dashed orange = picture edge found (corners extended to where the straight edges meet); green = what is kept, margin included. Right: straightened, on the ${CANVAS.w}&times;${CANVAS.h} frame.</p>
<p>To correct a clip, give its entry in crops.json an override in full-size pixels, then run the script again:
<code>"override": {"tl":[x,y],"tr":[x,y],"bl":[x,y],"br":[x,y]}</code> for new corners, and/or <code>"margin": 0.08</code> for more black.</p>
<main>${cards}</main>`;
  fs.writeFileSync(path.join(outDir, 'contact-sheet.html'), html);
}

// ---- main ------------------------------------------------------------------
const clips = findClips();
console.log(`${clips.length} clips found.`);
let n = 0;
for (const clip of clips) {
  n++;
  const prev = crops[clip.rel];
  const current = prev && prev.version === 2;
  const wanted = only ? (clip.rel + path.sep).startsWith(only.replace(/[\\/]/g, path.sep) + path.sep) : redo || !current;
  if (!wanted) continue;
  process.stdout.write(`[${n}/${clips.length}] ${clip.rel} ... `);
  const keepOverride = current ? prev.override ?? null : null;
  try {
    const info = probe(clip.full);
    const frame = { w: info.w, h: info.h };
    const W = SAMPLE_W, H = Math.round((SAMPLE_W * info.h) / info.w / 2) * 2;
    const frames = await sampleFrames(clip.full, W, H);
    if (!frames.length) throw new Error('no frames decoded');
    const d = detect(composite(frames, W * H), W, H);
    const detected = d ? scaleQuad(d.quad, info.w / W, info.h / H) : null;
    const o = keepOverride || {};
    const used = o.tl && o.tr && o.bl && o.br ? { tl: o.tl, tr: o.tr, bl: o.bl, br: o.br } : detected;
    const margin = typeof o.margin === 'number' ? o.margin : MARGIN;
    const m = used ? measure(used) : null;
    const filter = used ? buildFilter(used, margin, frame) : null;
    const thumbName = clip.rel.replace(/[\\/: ,]+/g, '_').replace(/\.mov$/i, '');
    const time = (info.duration * (pickFrame(frames) + 0.5)) / frames.length;
    still(clip.full, time, 'scale=480:-2', path.join(thumbDir, thumbName + '-wall.jpg'));
    if (filter) still(clip.full, time, `${filter},scale=360:-2`, path.join(thumbDir, thumbName + '-fixed.jpg'));
    crops[clip.rel] = {
      version: 2, reel: clip.reel, frame, duration: info.duration,
      detected: roundQuad(detected), used: roundQuad(used), margin, measure: m, filter,
      warnings: warnings(d && !keepOverride?.tl ? d : (used ? { contrast: 99, areaShare: 0.5 } : null), m),
      thumb: thumbName, time, override: keepOverride, checked: prev?.checked ?? false,
    };
    console.log(m ? `tilt ${m.tiltDeg.toFixed(1)}°, keystone ${(m.keystone * 100).toFixed(1)}%` : 'NO PICTURE FOUND');
  } catch (e) {
    console.log('FAILED: ' + e.message.split('\n')[0]);
    crops[clip.rel] = { version: 2, reel: clip.reel, used: null, warnings: ['failed: ' + e.message.split('\n')[0]], thumb: '', override: keepOverride };
  }
  fs.writeFileSync(cropsPath, JSON.stringify(crops, null, 2));
}
writeSheet();
console.log(`Done. Open ${path.join(outDir, 'contact-sheet.html')}`);
