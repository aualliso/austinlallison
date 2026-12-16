// scripts/film-photos.mjs
//
// Copies the photograph of each film reel from the film drive into the
// scans folder, named for the reel's page, so `npm run iiif` can tile it:
//
//   F:\...\1950\4\1950, 4.jpg     ->  <SCANS_DIR>\allison-family-film-archive\1950-4.jpg
//   F:\...\1956\5\1956, 5_1.jpg   ->  <SCANS_DIR>\allison-family-film-archive\1956-5-2.jpg
//
//   node --env-file=.env scripts/film-photos.mjs "F:\Allison Film Archive - Generation 0"
//
// Run it from the site folder. It reads the list of reels from
// src/data/collections/film-media.json, and looks for each reel's photograph
// by NAME ("1950, 4.jpg", a stray space before the dot allowed) anywhere
// under that reel's year folder - a few photographs sit in a neighbouring
// reel's folder. A second photograph of a reel ("1956, 5_1.jpg") becomes
// "1956-5-2.jpg", which is a `views` entry in allison-family-film-archive.ts.
//
// Safe to run again: a file already in place at the same size is left alone.
// The originals are only read, never moved or changed.

import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, extname, join, relative } from 'node:path';

const COLLECTION = 'allison-family-film-archive';
const SKIP = /obsolete|^youtube$|\(old\)/i;

const root = process.argv[2];
if (!root || !existsSync(root)) {
  console.error('Usage: node --env-file=.env scripts/film-photos.mjs "<film drive folder>"');
  process.exit(1);
}
const scans = process.env.SCANS_DIR;
if (!scans) {
  console.error('Missing SCANS_DIR in .env (the same scans folder npm run iiif uses).');
  process.exit(1);
}
const media = JSON.parse(readFileSync('src/data/collections/film-media.json', 'utf8'));
const reels = Object.values(media)
  .map((e) => e.reel)
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

const dest = join(scans, COLLECTION);
mkdirSync(dest, { recursive: true });

// Every .jpg under a year folder, read once per year.
const byYear = new Map();
function photosIn(year) {
  if (byYear.has(year)) return byYear.get(year);
  const out = [];
  const walk = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      if (SKIP.test(e.name)) continue;
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/^\.jpe?g$/i.test(extname(e.name))) out.push(p);
    }
  };
  walk(join(root, year));
  byYear.set(year, out);
  return out;
}

let copied = 0;
let same = 0;
const missing = [];
const notes = [];

for (const reel of reels) {
  const [year, n] = reel.split(',').map((x) => x.trim());
  const slug = `${year}-${n}`;
  // "1950, 4" / "1950, 4 " / "1950,4", then an optional _1, _2 ...
  const pattern = new RegExp(`^${year}\\s*,\\s*${n}\\s*(?:_(\\d+))?\\s*$`, 'i');
  const found = new Map(); // view number -> paths
  for (const p of photosIn(year)) {
    const m = basename(p, extname(p)).match(pattern);
    if (!m) continue;
    const k = m[1] ? Number(m[1]) + 1 : 1;
    found.set(k, [...(found.get(k) ?? []), p]);
  }
  if (!found.has(1)) {
    missing.push(reel);
    continue;
  }
  for (const [k, paths] of [...found].sort((a, b) => a[0] - b[0])) {
    // Several of the same name: the one in the reel's own folder, else the
    // one nearest the top.
    const own = join(root, year, n);
    const pick =
      paths.find((p) => dirname(p) === own) ?? [...paths].sort((a, b) => a.length - b.length)[0];
    if (paths.length > 1) {
      notes.push(`${reel}: ${paths.length} files named ${basename(pick)}; used ${relative(root, pick)}`);
    }
    const name = k === 1 ? `${slug}.jpg` : `${slug}-${k}.jpg`;
    const to = join(dest, name);
    if (existsSync(to) && statSync(to).size === statSync(pick).size) {
      same++;
      continue;
    }
    copyFileSync(pick, to);
    copied++;
    console.log(`${relative(root, pick)}  ->  ${COLLECTION}/${name}`);
    if (k > 1) notes.push(`${reel}: a second photograph, ${name} - it needs a \`views\` entry in allison-family-film-archive.ts if it has none`);
  }
}

console.log(`\n${copied} copied, ${same} already there, ${missing.length} reels with no photograph found.`);
if (missing.length) console.log(`No photograph: ${missing.join('; ')}`);
if (notes.length) console.log(`\nCheck:\n  ${notes.join('\n  ')}`);
console.log('\nNext: npm run iiif');
