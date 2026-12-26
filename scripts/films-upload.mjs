// scripts/films-upload.mjs
//
// Uploads the encoded family films to R2 and writes
// src/data/collections/film-media.json, which the site reads. The videos
// never enter Git; that JSON file does. Same .env and buckets as iiif-tiles.mjs.
//
//   npm run films                      upload new or changed versions
//   npm run films -- --dry-run         list what would happen, upload nothing
//   npm run films -- --only reel-020   one reel (slug or "1950, 4"); repeatable
//   npm run films -- --purge           delete the public copies of private reels
//
// WHAT IT READS. film-work/reels.json (reels, versions, default, and an optional
// "private": true on a reel) and film-work/encoded/index.json (what
// film-encode.mjs made). Run film-encode.mjs first; this uploads its output.
//
// ADDRESSES. films/<slug>/<version>-<hash>/960.mp4, 480.mp4 and poster.jpg on
// the image host. The hash is the encode's own, which changes whenever a reel
// is re-encoded (new corners, say), so a new encode gets a new address and an
// old one can never be served from a stale cache. That is why every upload can
// be marked immutable, as the tiles are. A poster picked by hand ("posterAt" in
// reels.json) has its own name, poster-72.jpg, for the same reason; when only
// the poster changed, only the poster is uploaded. The same goes for the
// contact sheet of preview frames (sheet.jpg): a version that has none up
// yet gets just its sheet, and film-media.json its address and layout.
//
// PRIVATE REELS. Public by default. Put "private": true on a reel in
// reels.json and it follows the same rules as a private scan in iiif-tiles.mjs:
//   - a reel not yet uploaded goes straight to R2_PRIVATE_BUCKET
//   - a public reel made private is COPIED to the private bucket, bucket to
//     bucket, and its public copy is left until you run --purge, after the
//     new build is live (then clear Cloudflare's cache)
//   - a private reel made public again is copied back and deleted from the
//     private bucket
// Private reels can't be played on the site until the family sign-in serves
// video; until then their page should say so.
//
// LARGE FILES go up in 16 MB parts, four at a time, each part retried, so a
// dropped connection costs one part, not the reel. The manifest is saved after
// every version, so an interrupted run picks up where it stopped.

import {
  closeSync, existsSync, mkdirSync, openSync, readFileSync, readSync, statSync, writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import {
  AbortMultipartUploadCommand, CompleteMultipartUploadCommand, CopyObjectCommand,
  CreateMultipartUploadCommand, DeleteObjectsCommand, ListObjectsV2Command,
  PutObjectCommand, S3Client, UploadPartCommand, UploadPartCopyCommand,
} from '@aws-sdk/client-s3';

// ── Settings ──────────────────────────────────────────────────────────────
const MANIFEST_PATH = 'src/data/collections/film-media.json';
const WORK = 'film-work';
const ENCODED = join(WORK, 'encoded');
const PREFIX = 'films';
const PART = 16 * 1024 * 1024;     // multipart part size
const PART_CONCURRENCY = 4;
const SINGLE_MAX = 32 * 1024 * 1024; // below this, one plain PUT
const COPY_PART = 512 * 1024 * 1024; // bucket-to-bucket copy part size
const CONTENT_TYPES = { '.mp4': 'video/mp4', '.jpg': 'image/jpeg' };
const CACHE = 'public, max-age=31536000, immutable';

// ── Environment ───────────────────────────────────────────────────────────
function env(key) {
  const value = process.env[key];
  if (!value) {
    console.error(`Missing ${key} in .env`);
    process.exit(1);
  }
  return value;
}

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const PURGE = args.includes('--purge');
const ONLY = args.flatMap((a, i) => (a === '--only' && args[i + 1] ? [args[i + 1]] : []));

const IIIF_BASE = env('IIIF_BASE').replace(/\/+$/, '');
const BUCKET = DRY ? null : env('R2_BUCKET');
const PRIVATE_BUCKET = process.env.R2_PRIVATE_BUCKET || null;

const s3 = DRY ? null : new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT || `https://${env('R2_ACCOUNT_ID')}.r2.cloudflarestorage.com`,
  forcePathStyle: !!process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: env('R2_ACCESS_KEY_ID'),
    secretAccessKey: env('R2_SECRET_ACCESS_KEY'),
  },
});

function needPrivateBucket() {
  if (PRIVATE_BUCKET || DRY) return;
  console.error(
    'A reel is private, and R2_PRIVATE_BUCKET is not in .env.\n' +
      'Add the name of the private bucket, e.g.  R2_PRIVATE_BUCKET=austinlallison-private',
  );
  process.exit(1);
}

// ── Helpers ───────────────────────────────────────────────────────────────
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const ext = (p) => p.slice(p.lastIndexOf('.')).toLowerCase();
const mb = (n) => (n / 1e6).toFixed(0);

async function retry(fn, label) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= 5) throw new Error(`${label}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
    }
  }
}

async function pool(items, limit, fn) {
  let next = 0;
  const worker = async () => {
    while (next < items.length) await fn(items[next++]);
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

function progress(text) {
  process.stdout.write(`\r  ${text}`.padEnd(70));
}

async function uploadFile(file, key, bucket) {
  const size = statSync(file).size;
  const meta = { Bucket: bucket, Key: key, ContentType: CONTENT_TYPES[ext(file)] ?? 'application/octet-stream', CacheControl: CACHE };
  if (size <= SINGLE_MAX) {
    await retry(() => s3.send(new PutObjectCommand({ ...meta, Body: readFileSync(file) })), key);
    return size;
  }
  const { UploadId } = await retry(() => s3.send(new CreateMultipartUploadCommand(meta)), key);
  const fd = openSync(file, 'r');
  const started = Date.now();
  let sent = 0;
  try {
    const parts = Array.from({ length: Math.ceil(size / PART) }, (_, i) => i + 1);
    const done = [];
    await pool(parts, PART_CONCURRENCY, async (n) => {
      const start = (n - 1) * PART;
      const len = Math.min(PART, size - start);
      const buf = Buffer.alloc(len);
      readSync(fd, buf, 0, len, start);
      const { ETag } = await retry(() => s3.send(new UploadPartCommand({
        Bucket: bucket, Key: key, UploadId, PartNumber: n, Body: buf,
      })), `${key} part ${n}`);
      done.push({ PartNumber: n, ETag });
      sent += len;
      const rate = sent / 1e6 / ((Date.now() - started) / 1000);
      progress(`${key.split('/').slice(-2).join('/')}  ${mb(sent)}/${mb(size)} MB  ${rate.toFixed(1)} MB/s`);
    });
    done.sort((a, b) => a.PartNumber - b.PartNumber);
    await retry(() => s3.send(new CompleteMultipartUploadCommand({
      Bucket: bucket, Key: key, UploadId, MultipartUpload: { Parts: done },
    })), key);
    progress('');
    process.stdout.write('\r');
    return size;
  } catch (err) {
    await s3.send(new AbortMultipartUploadCommand({ Bucket: bucket, Key: key, UploadId })).catch(() => {});
    throw err;
  } finally {
    closeSync(fd);
  }
}

async function listFolder(bucket, folder) {
  const objs = [];
  let token;
  do {
    const page = await s3.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: folder, ContinuationToken: token }));
    for (const o of page.Contents ?? []) objs.push({ Key: o.Key, Size: o.Size });
    token = page.IsTruncated ? page.NextContinuationToken : undefined;
  } while (token);
  return objs;
}

// Bucket to bucket. A single copy is limited to 5 GB, so bigger objects are
// copied in parts; nothing passes through this computer either way.
async function copyObject(from, to, { Key, Size }) {
  const source = `${from}/${Key.split('/').map(encodeURIComponent).join('/')}`;
  if (Size < 4.5e9) {
    await retry(() => s3.send(new CopyObjectCommand({ Bucket: to, Key, CopySource: source })), Key);
    return;
  }
  const { UploadId } = await s3.send(new CreateMultipartUploadCommand({
    Bucket: to, Key, ContentType: CONTENT_TYPES[ext(Key)], CacheControl: CACHE,
  }));
  const parts = [];
  for (let n = 1, start = 0; start < Size; n++, start += COPY_PART) {
    const end = Math.min(Size, start + COPY_PART) - 1;
    const r = await retry(() => s3.send(new UploadPartCopyCommand({
      Bucket: to, Key, UploadId, PartNumber: n, CopySource: source, CopySourceRange: `bytes=${start}-${end}`,
    })), Key);
    parts.push({ PartNumber: n, ETag: r.CopyPartResult.ETag });
  }
  await s3.send(new CompleteMultipartUploadCommand({ Bucket: to, Key, UploadId, MultipartUpload: { Parts: parts } }));
}

async function copyFolder(from, to, folder) {
  const objs = await listFolder(from, folder);
  if (!objs.length) throw new Error(`nothing under ${folder} in ${from}`);
  await pool(objs, 4, (o) => copyObject(from, to, o));
  return objs.length;
}

async function deleteFolder(bucket, folder) {
  const objs = await listFolder(bucket, folder);
  for (let n = 0; n < objs.length; n += 1000) {
    await s3.send(new DeleteObjectsCommand({
      Bucket: bucket,
      Delete: { Objects: objs.slice(n, n + 1000).map(({ Key }) => ({ Key })), Quiet: true },
    }));
  }
  return objs.length;
}

function saveManifest(m) {
  const sorted = Object.fromEntries(Object.keys(m).sort().map((k) => [k, m[k]]));
  mkdirSync(dirname(MANIFEST_PATH), { recursive: true });
  writeFileSync(MANIFEST_PATH, JSON.stringify(sorted, null, 2) + '\n');
}

// ── Load ──────────────────────────────────────────────────────────────────
for (const p of [join(WORK, 'reels.json'), join(ENCODED, 'index.json')]) {
  if (!existsSync(p)) {
    console.error(`Missing ${p}. Run film-encode.mjs first.`);
    process.exit(1);
  }
}
const { reels } = readJson(join(WORK, 'reels.json'));
const encoded = readJson(join(ENCODED, 'index.json'));
const manifest = existsSync(MANIFEST_PATH) ? readJson(MANIFEST_PATH) : {};
const chosen = reels.filter((r) => !ONLY.length || ONLY.includes(r.slug) || ONLY.includes(r.reel));

// ── Purge ─────────────────────────────────────────────────────────────────
if (PURGE) {
  if (DRY) {
    console.error('--purge deletes; it has no dry run.');
    process.exit(1);
  }
  let n = 0, files = 0;
  for (const r of chosen) {
    const m = manifest[r.slug];
    if (!m || m.store !== 'private' || !r.private) continue;
    for (const v of Object.values(m.versions)) {
      for (const folder of [...(v.publicCopy ? [v.key] : []), ...(v.publicStale ?? [])]) {
        files += await deleteFolder(BUCKET, folder);
      }
      delete v.publicCopy;
      delete v.publicStale;
    }
    saveManifest(manifest);
    n++;
    console.log(`- ${r.reel} (${r.slug})`);
  }
  console.log(`\n${n} private reel(s) removed from the public bucket, ${files} files`);
  if (n) console.log('Now clear Cloudflare\'s cache (Caching > Configuration > Purge Everything), then commit film-media.json.');
  process.exit(0);
}

// ── Upload ────────────────────────────────────────────────────────────────
let uploaded = 0, skipped = 0, failed = 0, moved = 0, bytes = 0;
const started = Date.now();

for (const r of chosen) {
  const wantPrivate = !!r.private;
  if (wantPrivate) needPrivateBucket();
  const entry = manifest[r.slug] ??= { reel: r.reel, versions: {} };
  entry.reel = r.reel;
  entry.default = r.default;

  // Move what is already up if the reel changed sides.
  const havePrivate = entry.store === 'private';
  if (!DRY && wantPrivate !== havePrivate && Object.keys(entry.versions).length) {
    try {
      for (const v of Object.values(entry.versions)) {
        const folder = v.key;
        if (wantPrivate) {
          await copyFolder(BUCKET, PRIVATE_BUCKET, folder);
          v.publicCopy = true;
        } else {
          if (!v.publicCopy) await copyFolder(PRIVATE_BUCKET, BUCKET, folder);
          await deleteFolder(PRIVATE_BUCKET, folder);
          delete v.publicCopy;
          delete v.publicStale;
        }
        // Private files have no public address.
        for (const rung of Object.keys(v.files)) v.files[rung] = wantPrivate ? null : `${IIIF_BASE}/${folder}${rung}.mp4`;
        v.poster = wantPrivate ? null : `${IIIF_BASE}/${folder}${v.posterName ?? 'poster.jpg'}`;
        if (v.sheet) v.sheet.url = wantPrivate ? null : `${IIIF_BASE}/${folder}${v.sheet.name}`;
      }
      if (wantPrivate) entry.store = 'private';
      else delete entry.store;
      saveManifest(manifest);
      moved++;
      console.log(`→ ${wantPrivate ? 'private' : 'public '}  ${r.reel} (${r.slug})`);
    } catch (err) {
      failed++;
      console.error(`✗ ${r.reel}: could not move it (${err.message})`);
      continue;
    }
  }
  if (wantPrivate) entry.store = 'private';
  else delete entry.store;
  const bucket = wantPrivate ? PRIVATE_BUCKET : BUCKET;

  for (const v of r.versions) {
    const e = encoded[`${r.slug}/${v.id}`];
    if (!e) continue; // not encoded (an alternate take, say)
    const have = entry.versions[v.id];
    // "s-1950-4/own-x-poster-72.jpg" -> "poster-72.jpg"
    const posterName = e.poster.split('/').pop().slice(`${v.id}-`.length);
    // "s-1950-4/own-x-sheet.jpg" -> "sheet.jpg"; none if not made yet.
    const sheetName = e.sheet ? e.sheet.file.split('/').pop().slice(`${v.id}-`.length) : null;
    if (have && have.hash === e.hash) {
      const posterDue = (have.posterName ?? 'poster.jpg') !== posterName;
      const sheetDue = !!sheetName && have.sheet?.name !== sheetName;
      if (!posterDue && !sheetDue) { skipped++; continue; }
      // Same film: upload only the poster or preview frames that are new.
      const extras = [
        ...(posterDue ? [[join(ENCODED, e.poster), `${have.key}${posterName}`, 'poster']] : []),
        ...(sheetDue ? [[join(ENCODED, e.sheet.file), `${have.key}${sheetName}`, 'sheet']] : []),
      ];
      const gone = extras.find(([f]) => !existsSync(f));
      if (gone) { failed++; console.error(`✗ ${r.reel} · ${v.id}: missing ${gone[0]}`); continue; }
      console.log(`${DRY ? '(dry run) ' : ''}↑ ${r.reel} (${r.slug}) · ${v.id}  ${extras.map(([, , what]) => (what === 'poster' ? `new poster ${posterName}` : 'preview frames')).join(', ')}`);
      if (DRY) continue;
      try {
        for (const [file, key, what] of extras) {
          bytes += await uploadFile(file, key, bucket);
          if (what === 'poster') {
            have.poster = wantPrivate ? null : `${IIIF_BASE}/${key}`;
            have.posterName = posterName;
          } else {
            const { interval, cols, count, w, h } = e.sheet;
            have.sheet = { url: wantPrivate ? null : `${IIIF_BASE}/${key}`, name: sheetName, interval, cols, count, w, h };
          }
        }
        saveManifest(manifest);
        uploaded++;
      } catch (err) {
        failed++;
        console.error(`\n✗ ${r.reel} · ${v.id}: ${err.message}`);
      }
      continue;
    }

    const folder = `${PREFIX}/${r.slug}/${v.id}-${e.hash}/`;
    const files = [
      ...Object.entries(e.files).map(([rung, f]) => [join(ENCODED, f), `${folder}${rung}.mp4`, rung]),
      [join(ENCODED, e.poster), `${folder}${posterName}`, 'poster'],
      ...(sheetName ? [[join(ENCODED, e.sheet.file), `${folder}${sheetName}`, 'sheet']] : []),
    ];
    const missing = files.find(([f]) => !existsSync(f));
    if (missing) { failed++; console.error(`✗ ${r.reel} · ${v.id}: missing ${missing[0]}`); continue; }

    const size = files.reduce((s, [f]) => s + statSync(f).size, 0);
    console.log(`${DRY ? '(dry run) ' : ''}↑ ${r.reel} (${r.slug}) · ${v.id}  ${mb(size)} MB${wantPrivate ? '  [private]' : ''}`);
    if (DRY) continue;

    try {
      const t0 = Date.now();
      for (const [file, key] of files) bytes += await uploadFile(file, key, bucket);
      const url = (key) => (wantPrivate ? null : `${IIIF_BASE}/${key}`);
      const next = {
        kind: e.kind, source: e.source, note: e.note ?? null, hash: e.hash,
        width: e.width, height: e.height, fps: e.fps, duration: e.duration, bytes: size,
        files: Object.fromEntries(files.filter(([, , rung]) => rung !== 'poster' && rung !== 'sheet').map(([, key, rung]) => [rung, url(key)])),
        poster: url(`${folder}${posterName}`),
        posterName,
        sheet: sheetName
          ? { url: url(`${folder}${sheetName}`), name: sheetName, interval: e.sheet.interval, cols: e.sheet.cols, count: e.sheet.count, w: e.sheet.w, h: e.sheet.h }
          : null,
        key: folder,
      };
      // A re-encode of a version already up: the old files stay where they
      // were (nothing is deleted on an ordinary run), remembered for --purge
      // when they sit in the public bucket of a private reel.
      if (have && have.key !== folder && wantPrivate && have.publicCopy) {
        next.publicStale = [...(have.publicStale ?? []), have.key];
      }
      entry.versions[v.id] = next;
      saveManifest(manifest);
      uploaded++;
      console.log(`  done in ${((Date.now() - t0) / 60000).toFixed(1)} min`);
    } catch (err) {
      failed++;
      console.error(`\n✗ ${r.reel} · ${v.id}: ${err.message}`);
    }
  }
}

const mins = ((Date.now() - started) / 60000).toFixed(0);
console.log(`\n${uploaded} uploaded (${(bytes / 1e9).toFixed(2)} GB), ${skipped} already up, ${moved} moved, ${failed} failed · ${mins} min`);
const awaiting = Object.values(manifest).filter((m) => Object.values(m.versions).some((v) => v.publicCopy || v.publicStale?.length)).length;
if (awaiting) {
  console.log(`\n${awaiting} private reel(s) still have a copy in the public bucket. Commit and push, wait\n` +
    'for the site to deploy, then run:  npm run films -- --purge');
}
if (uploaded || moved) console.log(`\nCommit ${MANIFEST_PATH}.`);
if (failed) process.exit(1);
