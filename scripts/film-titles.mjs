// scripts/film-titles.mjs
//
// Reads the 2013 abstracts (one .docx per reel) and takes ONE thing from
// each: Harold Lamar Allison's title, the "HLA Title:" line. Scenes, names
// and timecodes are left in the abstracts. Writes
// src/data/collections/film-titles.json, which the site reads.
//
//   node scripts/film-titles.mjs "F:\Allison Film Archive - Generation 0"
//
// Give it the folder the abstracts are in: the film drive (it looks through
// every year and reel folder) or any folder of .docx files. A file is matched
// to its reel by its name ("1950, 4.docx"), or by its folder (1950\4\) when
// the name doesn't say. Files with "Copy" in the name are skipped.
//
// WHAT IT CHANGES in a title, and nothing else:
//   - the quote marks around the whole title ('Tacky Party' -> Tacky Party);
//     an apostrophe that starts a year ('56 snow) is kept
//   - spacing around ; and , ("Sam , Fred ; Jack" -> "Sam, Fred; Jack")
//   - a note after the closing quote ("(lightly on reel)") goes in "note"
// Harold's wording, his "+", the transcriber's [brackets] and question marks
// all stay as written. "None" means the reel has no title: "title" is null.
//
// YOUR EDITS ARE KEPT. Change a title in film-titles.json and add
// "edited": true to that entry, and later runs leave it alone.

import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, sep } from 'node:path';
import { inflateRawSync } from 'node:zlib';

const OUT = 'src/data/collections/film-titles.json';
const REELS = 'film-work/reels.json';

const dir = process.argv[2];
if (!dir || !existsSync(dir)) {
  console.error('Usage: node scripts/film-titles.mjs "<folder with the abstracts>"');
  process.exit(1);
}
if (!existsSync(REELS)) {
  console.error(`Missing ${REELS}. Run this from the site folder.`);
  process.exit(1);
}

// ── Read a .docx without a library ────────────────────────────────────────
// A .docx is a zip; the text is word/document.xml. Read the zip's central
// directory, find that one entry and inflate it.
function documentXml(file) {
  const buf = readFileSync(file);
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  if (eocd < 0) throw new Error('not a .docx (no zip directory)');
  let p = buf.readUInt32LE(eocd + 16);
  const count = buf.readUInt16LE(eocd + 10);
  for (let i = 0; i < count; i++) {
    const method = buf.readUInt16LE(p + 10);
    const size = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nameLen);
    if (name === 'word/document.xml') {
      const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
      const data = buf.subarray(start, start + size);
      return (method === 0 ? data : inflateRawSync(data)).toString('utf8');
    }
    p += 46 + nameLen + extraLen + commentLen;
  }
  throw new Error('no word/document.xml inside');
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) =>
    e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENTITIES[e] ?? m);

function paragraphs(xml) {
  return xml
    .split(/<\/w:p>/)
    .map((p) =>
      decode(
        p
          .replace(/<w:(tab|br)\b[^>]*\/>/g, ' ')
          .replace(/<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>|<[^>]+>/g, (m, t) => t ?? ''),
      ).replace(/\s+/g, ' ').trim(),
    )
    .filter(Boolean);
}

// ── Find the title in one abstract ────────────────────────────────────────
const TIMECODE = /^[‘']?\d{1,2}\s*:\s*\d\d/;
const NONE = /^none$/i;

function clean(raw) {
  let t = raw.trim();
  let note = null;
  const opened = /^[‘'"“]/.test(t);
  if (opened) t = t.slice(1);
  // Text after the closing quote is the transcriber's note, e.g.
  // ‘Red River’ (lightly on reel)
  const m = opened && t.match(/^(.*?)[’'"”]\s*(\(.+\))$/);
  if (m) [, t, note] = m;
  t = t.trim().replace(/[’'"”]$/, ''); // closing quote (sometimes the only one)
  t = t
    .replace(/\s+([;,])/g, '$1')
    .replace(/([;,])(?=\S)/g, '$1 ')
    .replace(/\s+/g, ' ')
    .replace(/[;,]\s*$/, '')
    .trim();
  if (note) note = note.slice(1, -1).trim();
  return { title: !t || NONE.test(t) ? null : t, note };
}

function readAbstract(file) {
  const ps = paragraphs(documentXml(file));
  const header = ps[0] ?? '';
  let line = ps.find((p) => /^HLA\s*Title\s*:/i.test(p));
  let raw;
  let labelled = true;
  if (line) raw = line.replace(/^HLA\s*Title\s*:\s*/i, '');
  else {
    // One abstract has the title on the second line with no "HLA Title:".
    labelled = false;
    raw = ps.find((p, i) => i > 0 && !TIMECODE.test(p) && !/^[*-]/.test(p)) ?? '';
  }
  return { header, raw, labelled, ...clean(raw) };
}

// ── Match files to reels ──────────────────────────────────────────────────
function walk(d, out = []) {
  for (const name of readdirSync(d)) {
    if (name.startsWith('~$') || name.startsWith('.')) continue; // Word lock files
    const p = join(d, name);
    let st;
    try { st = statSync(p); } catch { continue; }
    if (st.isDirectory()) walk(p, out);
    else if (/\.docx$/i.test(name)) out.push(p);
  }
  return out;
}

const reelName = (s) => {
  const m = s.match(/(\d{4})\s*,\s*(\d+)/);
  return m ? `${m[1]}, ${+m[2]}` : null;
};

function reelOf(file) {
  const fromName = reelName(basename(file));
  if (fromName) return fromName;
  const parts = dirname(file).split(/[\\/]/);
  const i = parts.findIndex((x, k) => /^\d{4}$/.test(x) && /^\d+$/.test(parts[k + 1] ?? ''));
  return i >= 0 ? `${parts[i]}, ${+parts[i + 1]}` : null;
}

const { reels } = JSON.parse(readFileSync(REELS, 'utf8'));
const bySlug = Object.fromEntries(reels.map((r) => [r.reel, r.slug]));
const old = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};

const files = walk(dir).filter((f) => !/copy/i.test(basename(f)));
const found = {};
const warnings = [];
const skippedNoReel = [];

for (const file of files.sort()) {
  const reel = reelOf(file);
  if (!reel || !bySlug[reel]) { skippedNoReel.push(file); continue; }
  if (found[reel]) { warnings.push(`${reel}: two abstracts (${basename(found[reel].file)}, ${basename(file)}); using the first`); continue; }
  try {
    found[reel] = { file, ...readAbstract(file) };
  } catch (err) {
    warnings.push(`${reel}: could not read ${basename(file)} (${err.message})`);
  }
}

// ── Write ─────────────────────────────────────────────────────────────────
const out = {};
let titled = 0, none = 0, kept = 0;
const missing = [];
for (const r of reels) {
  const prev = old[r.slug];
  if (prev?.edited) { out[r.slug] = prev; kept++; continue; }
  const a = found[r.reel];
  if (!a) { missing.push(r.reel); continue; }
  const headerReel = reelName(a.header);
  if (headerReel && headerReel !== r.reel) warnings.push(`${r.reel}: the abstract's heading says "${a.header}"; going by the file name`);
  if (!a.labelled) warnings.push(`${r.reel}: no "HLA Title:" line; took "${a.raw.slice(0, 60)}…"`);
  if (a.note) warnings.push(`${r.reel}: note split off the title: (${a.note})`);
  out[r.slug] = {
    reel: r.reel,
    title: a.title,
    ...(a.note ? { note: a.note } : {}),
    raw: a.raw,
    source: a.file.split(/[\\/]/).slice(-3).join('/'),
  };
  a.title ? titled++ : none++;
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');

console.log(`${files.length} abstracts read · ${titled} titled · ${none} "None" · ${kept} kept as edited`);
if (missing.length) console.log(`No abstract: ${missing.join('; ')}`);
if (skippedNoReel.length) console.log(`Not matched to a reel:\n  ${skippedNoReel.join('\n  ')}`);
if (warnings.length) console.log(`\nCheck:\n  ${warnings.join('\n  ')}`);
console.log(`\nWrote ${OUT}. Read through it, then commit it.`);
