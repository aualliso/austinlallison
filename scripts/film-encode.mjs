#!/usr/bin/env node
// film-encode.mjs: encode the family films for the website.
//
// Reads film-work/reels.json (which reels, which versions, which is default)
// and film-work/crops.json (the corners you set), and writes web-ready MP4s,
// posters and a review page to film-work/encoded/. Originals are never changed.
//
// Usage (from the website project folder):
//   node scripts/film-encode.mjs "F:\Allison Film Archive - Generation 0" --test
//   node scripts/film-encode.mjs "F:\Allison Film Archive - Generation 0"
//
// Options:
//   --test             a handful of reels, one of each kind, to check first
//   --only "1950, 4"   just these reels (comma-separated slugs or reel names
//                      in quotes; repeat --only for several)
//   --all-takes        also encode every alternate take of your own transfers
//                      (by default: each reel's default version + Legacybox)
//   --legacy "<dir>"   Legacybox folder (default below)
//   --preset slow      x264 speed/size trade-off (default medium)
//   --dry-run          print what would be encoded, encode nothing
//
// Re-running is safe: a version is skipped when its output exists and its
// corners haven't changed since. Change a reel's corners in the editor and
// run again to re-encode just that reel. Needs ffmpeg and ffprobe on PATH.
//
// POSTERS. Each version's poster is the frame 35% of the way in, unless the
// version in reels.json has "posterAt": "1:12" (minutes:seconds into that
// transfer, as the site's player counts it; "72" or "1:12.5" work too). Set
// or change posterAt and run again: only the poster is remade, never the
// film. A hand-picked poster gets its own file name (poster-72.jpg), so it
// gets a new address on the site and no cache can keep showing the old one.
//
// PREVIEW FRAMES. Each version also gets a contact sheet: one small frame
// every few seconds (at most 120 of them), 160 px wide, in rows of ten on
// one JPEG. The player shows the right one above the scrubber as the pointer
// moves along it. Versions encoded before this existed get theirs on the
// next run without being re-encoded; that pass only reads the 480 file.

import { spawn, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_LEGACY = 'C:\\Users\\aualliso\\Documents\\Allison Family Film Archive - Legacy Box';
const TEST_REELS = ['1950, 4', '1954, 1', '1947, 1', '1952, 1', '1965, 1'];
const CANVAS = { w: 1280, h: 960 }; // must match film-geometry.mjs
const SMALL = { w: 640, h: 480 };

// ---- arguments -------------------------------------------------------------
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(n);
const values = (n) => argv.flatMap((a, i) => (a === n && argv[i + 1] ? [argv[i + 1]] : []));
const scansDir = argv.find((a, i) => !a.startsWith('--') && !['--only', '--legacy', '--preset'].includes(argv[i - 1]));
const legacyDir = values('--legacy')[0] || DEFAULT_LEGACY;
const preset = values('--preset')[0] || 'medium';
const allTakes = flag('--all-takes');
const dryRun = flag('--dry-run');
const only = flag('--test') ? TEST_REELS : values('--only');
if (!scansDir || !fs.existsSync(scansDir)) {
  console.error('Give the scans folder, e.g. node scripts/film-encode.mjs "F:\\Allison Film Archive - Generation 0" --test');
  process.exit(1);
}

const work = path.resolve('film-work');
const outRoot = path.join(work, 'encoded');
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
for (const f of ['reels.json', 'crops.json']) {
  if (!fs.existsSync(path.join(work, f))) { console.error(`Missing film-work/${f}`); process.exit(1); }
}
const { reels } = readJson(path.join(work, 'reels.json'));
const crops = readJson(path.join(work, 'crops.json'));
const indexPath = path.join(outRoot, 'index.json');
fs.mkdirSync(outRoot, { recursive: true });
const index = fs.existsSync(indexPath) ? readJson(indexPath) : {};
const saveIndex = () => { fs.writeFileSync(indexPath + '.tmp', JSON.stringify(index, null, 2)); fs.renameSync(indexPath + '.tmp', indexPath); };

// ---- what to encode ----------------------------------------------------------
const chosen = reels.filter((r) => !only.length || only.some((o) => o === r.reel || o === r.slug));
if (only.length && chosen.length !== only.length) {
  const found = new Set(chosen.flatMap((r) => [r.reel, r.slug]));
  console.warn('Not found in reels.json: ' + only.filter((o) => !found.has(o)).join('; '));
}

function plan(reel, v) {
  const isDefault = v.id === reel.default;
  if (v.kind === 'own' && !isDefault && !allTakes) return null;
  if (v.kind === 'own') {
    const c = crops[v.source];
    if (!c || !c.filter) return { error: 'no corners saved for ' + v.source };
    if (!c.checked) return { error: 'corners not checked in the editor: ' + v.source };
    return {
      input: path.join(scansDir, v.source), inputArgs: [], gop: 30,
      chain: c.filter, rungs: ['960', '480'], duration: c.duration,
    };
  }
  if (v.kind === 'legacybox') {
    return {
      input: path.join(legacyDir, v.source), inputArgs: [], gop: 17,
      chain: 'setsar=1', rungs: ['480'], duration: null,
    };
  }
  if (v.kind === 'hd-render') {
    // 2013 render: interlaced, raw MPEG-2 stream with no timestamps.
    // Deinterlace, then use corners set in the editor if there are any.
    const c = crops[v.source];
    if (c && c.filter && c.checked) {
      return {
        input: path.join(scansDir, v.source), inputArgs: ['-r', '30000/1001'], gop: 30,
        chain: `bwdif=mode=send_frame:parity=tff,${c.filter}`, rungs: ['960', '480'], duration: c.duration,
      };
    }
    return {
      input: path.join(scansDir, v.source), inputArgs: ['-r', '30000/1001'], gop: 30,
      chain: `bwdif=mode=send_frame:parity=tff,scale=${CANVAS.w}:${CANVAS.h}:force_original_aspect_ratio=decrease:flags=lanczos,` +
        `pad=${CANVAS.w}:${CANVAS.h}:(ow-iw)/2:(oh-ih)/2:black,setsar=1`,
      rungs: ['960', '480'], duration: null,
    };
  }
  return { error: 'unknown kind ' + v.kind };
}

// "1:12" -> 72. Null when the version has no posterAt.
function posterTime(v) {
  if (v.posterAt == null || String(v.posterAt).trim() === '') return null;
  const parts = String(v.posterAt).trim().split(':').map(Number);
  if (parts.length > 3 || parts.some((n) => !Number.isFinite(n) || n < 0)) {
    throw new Error(`posterAt "${v.posterAt}" is not a time like 1:12`);
  }
  return parts.reduce((s, n) => s * 60 + n, 0);
}
// 72 -> "-72", 72.5 -> "-72_5", none -> "" (the plain poster.jpg).
const posterTag = (t) => (t == null ? '' : '-' + String(+t.toFixed(2)).replace('.', '_'));

function grabPoster(video, at, duration, out) {
  const t = Math.max(0, Math.min(at ?? duration * 0.35, duration - 0.1));
  if (at != null && at > duration) console.log(`  posterAt is past the end (${duration.toFixed(1)} s); using the last frame`);
  fs.rmSync(out, { force: true });
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', t.toFixed(2), '-i', video, '-frames:v', '1', '-q:v', '3', out]);
  return fs.existsSync(out);
}

// The contact sheet. SHEET_W and SHEET_COLS are read by the player from
// film-media.json, so they can change here alone; if they do, change
// SHEET_NAME too, so the new sheets get new addresses past the caches.
const SHEET_W = 160, SHEET_COLS = 10, SHEET_MAX = 120, SHEET_NAME = 'sheet';
function makeSheet(video, duration, out) {
  const interval = Math.max(2, Math.ceil(duration / SHEET_MAX));
  // ffmpeg takes one frame from the middle of each interval-long stretch:
  // frame k shows about k * interval + interval / 2, and covers the time
  // from k * interval to (k + 1) * interval. A last stretch shorter than
  // the interval gets no frame of its own.
  const count = Math.max(1, Math.floor(duration / interval));
  const rows = Math.ceil(count / SHEET_COLS);
  fs.rmSync(out, { force: true });
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', video,
    '-vf', `fps=1/${interval},scale=${SHEET_W}:-2,tile=${SHEET_COLS}x${rows}`,
    '-frames:v', '1', '-q:v', '6', out]);
  if (!fs.existsSync(out)) return null;
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=height', '-of', 'csv=p=0', out], { encoding: 'utf8' });
  const h = Math.round(parseInt(r.stdout, 10) / rows);
  if (!h) return null;
  return { file: path.relative(outRoot, out).replace(/\\/g, '/'), interval, cols: SHEET_COLS, count, w: SHEET_W, h };
}

const x264 = (crf, gop) => ['-c:v', 'libx264', '-preset', preset, '-crf', String(crf), '-tune', 'film',
  '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-g', String(gop), '-keyint_min', String(gop),
  '-sc_threshold', '0', '-movflags', '+faststart', '-an'];

function ffmpegArgs(p, files) {
  const args = ['-hide_banner', '-v', 'error', '-y', '-progress', 'pipe:1', '-nostats', ...p.inputArgs, '-i', p.input];
  if (p.rungs.length === 2) {
    args.push('-filter_complex', `[0:v]${p.chain},split=2[m][s0];[s0]scale=${SMALL.w}:${SMALL.h}:flags=lanczos,setsar=1[s]`,
      '-map', '[m]', ...x264(20, p.gop), files['960'],
      '-map', '[s]', ...x264(23, p.gop), files['480']);
  } else {
    args.push('-vf', p.chain, '-map', '0:v:0', ...x264(20, p.gop), files['480']);
  }
  return args;
}

function probe(file) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries',
    'stream=width,height,avg_frame_rate:format=duration,size', '-of', 'json', file], { encoding: 'utf8' });
  if (r.status !== 0) return null;
  const j = JSON.parse(r.stdout);
  const [n, d] = (j.streams[0].avg_frame_rate || '0/1').split('/').map(Number);
  return { width: j.streams[0].width, height: j.streams[0].height, fps: d ? +(n / d).toFixed(3) : null,
    duration: +parseFloat(j.format.duration).toFixed(3), bytes: +j.format.size };
}

function run(args, total, label) {
  return new Promise((resolve, reject) => {
    const ff = spawn('ffmpeg', args);
    let err = '', last = -1;
    ff.stdout.on('data', (d) => {
      const m = String(d).match(/out_time_us=(\d+)/g);
      if (!m || !total) return;
      const t = +m[m.length - 1].split('=')[1] / 1e6;
      const pct = Math.min(99, Math.floor((t / total) * 100));
      if (pct !== last) { last = pct; process.stdout.write(`\r  ${label} ${pct}%   `); }
    });
    ff.stderr.on('data', (d) => { err += d; });
    ff.on('close', (code) => {
      process.stdout.write('\r' + ' '.repeat(60) + '\r');
      code === 0 ? resolve() : reject(new Error(err.trim().split('\n').slice(-3).join(' | ') || `ffmpeg exited ${code}`));
    });
  });
}

// ---- main ------------------------------------------------------------------
let encoded = 0, skipped = 0, failed = 0, postered = 0, sheeted = 0;
const started = Date.now();
for (const reel of chosen) {
  for (const v of reel.versions) {
    const p = plan(reel, v);
    if (!p) continue;
    const key = `${reel.slug}/${v.id}`;
    if (p.error) { console.log(`${reel.reel} · ${v.id}: SKIPPED, ${p.error}`); failed++; continue; }
    if (!fs.existsSync(p.input)) { console.log(`${reel.reel} · ${v.id}: SOURCE NOT FOUND ${p.input}`); failed++; continue; }

    const dir = path.join(outRoot, reel.slug);
    const files = Object.fromEntries(p.rungs.map((r) => [r, path.join(dir, `${v.id}-${r}.mp4`)]));
    let at;
    try { at = posterTime(v); } catch (e) { console.log(`${reel.reel} · ${v.id}: SKIPPED, ${e.message}`); failed++; continue; }
    const poster = path.join(dir, `${v.id}-poster${posterTag(at)}.jpg`);
    const posterRel = path.relative(outRoot, poster).replace(/\\/g, '/');
    const hash = crypto.createHash('sha1').update(JSON.stringify([p.chain, p.rungs, preset, v.source])).digest('hex').slice(0, 12);
    const sheet = path.join(dir, `${v.id}-${SHEET_NAME}.jpg`);
    const prev = index[key];
    if (prev && prev.hash === hash && Object.values(files).every((f) => fs.existsSync(f))) {
      const posterOk = prev.poster === posterRel && fs.existsSync(poster);
      const sheetOk = prev.sheet && prev.sheet.file === path.relative(outRoot, sheet).replace(/\\/g, '/') && fs.existsSync(sheet);
      if (posterOk && sheetOk) { skipped++; continue; }
      // The film is unchanged; only its poster or its preview frames are due.
      if (!posterOk) {
        console.log(`${reel.reel} (${reel.slug}) · ${v.id}: new poster at ${at == null ? '35%' : v.posterAt}`);
        if (!dryRun) {
          if (grabPoster(files[p.rungs[0]], at, prev.duration, poster)) {
            prev.poster = posterRel;
            prev.posterAt = at == null ? null : String(v.posterAt);
            saveIndex();
            postered++;
          } else { failed++; console.log('  FAILED: ffmpeg made no poster'); }
        }
      }
      if (!sheetOk) {
        console.log(`${reel.reel} (${reel.slug}) · ${v.id}: preview frames`);
        if (!dryRun) {
          // The smallest file: the frames are 160 px wide, and it reads fastest.
          const s = makeSheet(files[p.rungs[p.rungs.length - 1]], prev.duration, sheet);
          if (s) { prev.sheet = s; saveIndex(); sheeted++; } else { failed++; console.log('  FAILED: ffmpeg made no preview frames'); }
        }
      }
      continue;
    }

    console.log(`${reel.reel} (${reel.slug}) · ${v.id}${v.id === reel.default ? ' [default]' : ''}`);
    if (dryRun) { console.log('  ffmpeg ' + ffmpegArgs(p, files).map((a) => (/\s/.test(a) ? `"${a}"` : a)).join(' ')); continue; }
    fs.mkdirSync(dir, { recursive: true });
    const total = p.duration || probe(p.input)?.duration || null;
    const t0 = Date.now();
    try {
      await run(ffmpegArgs(p, files), total, v.id);
      const info = Object.fromEntries(p.rungs.map((r) => [r, probe(files[r])]));
      const main = info['960'] || info['480'];
      grabPoster(files[p.rungs[0]], at, main.duration, poster);
      const sheetInfo = makeSheet(files[p.rungs[p.rungs.length - 1]], main.duration, sheet);
      index[key] = {
        reel: reel.reel, slug: reel.slug, version: v.id, kind: v.kind, source: v.source,
        default: v.id === reel.default, note: v.note || null, hash,
        files: Object.fromEntries(p.rungs.map((r) => [r, path.relative(outRoot, files[r]).replace(/\\/g, '/')])),
        poster: posterRel, posterAt: at == null ? null : String(v.posterAt),
        sheet: sheetInfo,
        width: main.width, height: main.height, fps: main.fps, duration: main.duration,
        bytes: Object.values(info).reduce((s, i) => s + (i?.bytes || 0), 0),
        encodedAt: new Date().toISOString(),
      };
      saveIndex();
      encoded++;
      const mins = ((Date.now() - t0) / 60000).toFixed(1);
      console.log(`  done in ${mins} min · ${(index[key].bytes / 1e6).toFixed(0)} MB · ${main.duration.toFixed(0)} s`);
    } catch (e) {
      failed++;
      console.log(`  FAILED: ${e.message}`);
    }
  }
}

// ---- review page -------------------------------------------------------------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const bySlug = {};
for (const e of Object.values(index)) (bySlug[e.slug] ||= []).push(e);
const cards = reels.filter((r) => bySlug[r.slug]).map((r) => {
  const vs = bySlug[r.slug].sort((a, b) => (b.default - a.default) || a.version.localeCompare(b.version));
  return `<section><h2>${esc(r.reel)} <small>${r.slug}</small></h2><div class="row">${vs.map((e) => `
<figure><video controls preload="none" poster="${esc(e.poster)}" src="${esc(e.files['960'] || e.files['480'])}"></video>
<figcaption>${e.default ? '<b>default</b> · ' : ''}${esc(e.version)} · ${e.width}×${e.height} · ${e.fps} fps · ${Math.round(e.duration)} s · ${(e.bytes / 1e6).toFixed(0)} MB${e.note ? ' · ' + esc(e.note) : ''}</figcaption></figure>`).join('')}</div></section>`;
}).join('\n');
const totalMB = Object.values(index).reduce((s, e) => s + e.bytes, 0) / 1e6;
fs.writeFileSync(path.join(outRoot, 'review.html'), `<!doctype html><meta charset="utf-8"><title>Encoded films</title>
<style>body{font:14px system-ui,sans-serif;background:#1b1714;color:#ede7da;margin:24px}h1{font-size:20px}
h2{font-size:16px;margin:28px 0 8px}small{color:#8a7a6a;font-weight:400}.row{display:flex;flex-wrap:wrap;gap:16px}
figure{margin:0;width:480px}video{width:100%;background:#000;display:block}figcaption{color:#b7a993;font-size:12px;margin-top:4px}</style>
<h1>${Object.keys(index).length} versions encoded · ${(totalMB / 1000).toFixed(2)} GB</h1>${cards}`);

const mins = ((Date.now() - started) / 60000).toFixed(0);
console.log(`\n${encoded} encoded, ${postered} new posters, ${sheeted} new preview sheets, ${skipped} already up to date, ${failed} problems · ${mins} min`);
console.log(`Review: ${path.join(outRoot, 'review.html')}`);
