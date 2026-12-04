/**
 * scripts/arrange-plugin.mjs — SAVE FOR THE LIGHT TABLE'S ARRANGE MODE
 *
 * A Vite plugin that runs only under `astro dev` (apply: 'serve'); it is
 * not part of a build and nothing of it reaches the live site.
 *
 * Arrange mode (src/scripts/light-table/arrange.ts) POSTs the plates you
 * moved to /__arrange. This finds each one in src/data/photography.ts by
 * its `file:` line, takes out any x / y / w / after it had, and writes
 * one line in their place:
 *
 *     x: 1040, y: 580, w: 250,
 *
 * after the plate's `specs:` line. Nothing else in the file is touched:
 * captions, comments, order and line endings (CRLF stays CRLF) are all
 * left as they were. The file it replaced is kept beside node_modules'
 * cache, so one bad save is one copy away from undone:
 *
 *     node_modules/.cache/arrange/photography.ts
 *
 * A plate it cannot edit safely — its file named twice, or an x sharing
 * a line with something else — is skipped and reported, never guessed.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const DATA = 'src/data/photography.ts';

const indentOf = (line) => line.match(/^\s*/)[0];
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* A line made only of layout properties: x, y, w (numbers) and after
   (a string), with an optional trailing comment. */
const PROP = String.raw`(?:[xyw]\s*:\s*-?\d+(?:\.\d+)?|after\s*:\s*(?:'[^']*'|"[^"]*"))`;
const LAYOUT_ONLY = new RegExp(String.raw`^\s*(?:${PROP}\s*,?\s*)+(\/\/.*)?$`);
const LAYOUT_START = /^\s*(?:[xyw]|after)\s*:/;
/* ...and one tucked in after another property ('specs: …, x: 5'). */
const LAYOUT_INSIDE = /,\s*(?:[xyw]|after)\s*:/;
/** a line with its strings and comment taken out, so a caption that
 *  says "x: 4" is not mistaken for a property */
const bare = (l) => l.replace(/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`/g, "''").replace(/\/\/.*$/, '');

/** Rewrites the layout of each moved plate. Pure: text in, text out. */
export function applyMoves(src, moves) {
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const lines = src.split(/\r?\n/);
  const done = [];
  const failed = [];

  for (const m of moves) {
    const fileLine = new RegExp(String.raw`^\s*file\s*:\s*(['"\`])${escapeRe(m.file)}\1\s*,?\s*(\/\/.*)?$`);
    const hits = lines.flatMap((l, i) => (fileLine.test(l) ? [i] : []));
    if (hits.length !== 1) {
      failed.push({ file: m.file, why: hits.length ? 'its file is named more than once' : 'its file: line was not found' });
      continue;
    }
    const at = hits[0];
    const ind = indentOf(lines[at]).length;

    // the plate's own { ... }: out to the first lines indented less than its properties
    let start = at;
    while (start > 0 && !(lines[start - 1].trimEnd().endsWith('{') && indentOf(lines[start - 1]).length < ind)) start--;
    let end = at + 1;
    while (end < lines.length && !(lines[end].trim().startsWith('}') && indentOf(lines[end]).length < ind)) end++;
    if (end >= lines.length) {
      failed.push({ file: m.file, why: 'the end of its entry was not found' });
      continue;
    }

    const block = lines.slice(start, end);
    const mixed = block.find(
      (l) => (LAYOUT_START.test(l) && !LAYOUT_ONLY.test(l)) || (!LAYOUT_START.test(l) && LAYOUT_INSIDE.test(bare(l))),
    );
    if (mixed) {
      failed.push({ file: m.file, why: `its layout shares a line with something else: "${mixed.trim()}"` });
      continue;
    }

    const kept = [];
    for (const l of block) {
      const hit = l.match(LAYOUT_ONLY);
      if (!hit || !LAYOUT_START.test(l)) { kept.push(l); continue; }
      if (hit[1]) kept.push(indentOf(l) + hit[1].trim()); // keep a comment that rode on the line
    }
    const pad = indentOf(lines[at]);
    const fresh = `${pad}x: ${m.x}, y: ${m.y}, w: ${m.w},`;
    let after = kept.findIndex((l) => /^\s*specs\s*:.*,\s*(\/\/.*)?$/.test(l));
    if (after === -1) after = kept.findIndex((l) => fileLine.test(l));
    kept.splice(after + 1, 0, fresh);

    lines.splice(start, end - start, ...kept);
    done.push(m.file);
  }

  return { text: lines.join(eol), done, failed };
}

const isInt = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;

export default function arrangePlugin() {
  return {
    name: 'light-table-arrange',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__arrange', async (req, res) => {
        const reply = (status, body) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(body));
        };
        /* Only arrange.ts sends this header. A page on another site can't
           add it without a CORS preflight, which this never answers — so
           nothing but your own dev page can write the file, even when the
           dev server is opened to the network with --host. */
        if (req.method !== 'POST' || req.headers['x-light-table-arrange'] !== '1') {
          return reply(403, { error: 'arrange mode only' });
        }
        let raw = '';
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 200_000) return reply(413, { error: 'too large' });
        }
        let moves;
        try {
          moves = JSON.parse(raw).plates;
        } catch {
          return reply(400, { error: 'not JSON' });
        }
        if (
          !Array.isArray(moves) || !moves.length ||
          !moves.every((m) =>
            m && typeof m.file === 'string' && m.file.length < 300 &&
            isInt(m.x, -20000, 100000) && isInt(m.y, -20000, 100000) && isInt(m.w, 40, 4000))
        ) {
          return reply(400, { error: 'expected { plates: [{ file, x, y, w }] } with whole numbers' });
        }

        const file = path.resolve(server.config.root, DATA);
        try {
          const src = await readFile(file, 'utf8');
          const { text, done, failed } = applyMoves(src, moves);
          if (done.length) {
            const backup = path.resolve(server.config.root, 'node_modules/.cache/arrange');
            await mkdir(backup, { recursive: true });
            await writeFile(path.join(backup, 'photography.ts'), src);
            await writeFile(file, text);
          }
          server.config.logger.info(
            `[arrange] ${done.length} plate${done.length === 1 ? '' : 's'} written to ${DATA}` +
              (failed.length ? `, ${failed.length} skipped` : ''),
            { timestamp: true },
          );
          return reply(200, { done, failed });
        } catch (e) {
          return reply(500, { error: String(e?.message || e) });
        }
      });
    },
  };
}
