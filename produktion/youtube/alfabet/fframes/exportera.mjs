// Bokstaven utan platta (den som dansar i discot) och dess drag, ur klossar.js:   node exportera.mjs q
//   -> data/<bokstav>.json { drag }, data/<bokstav>-stor.png, <bokstav>-liten.png.   Klossarnas texturer: node klossar/exportera.mjs <bokstav>
import { writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { oppna } from './klossar/sida.mjs';
const HAR = dirname(fileURLToPath(import.meta.url)), namn = process.argv[2];
const lerp = (a, b, k) => a + (b - a) * k;
const bit = (a, b, n) => Array.from({ length: n }, (_, i) => [i, i + 1].map(k => [0, 1].map(j => lerp(a[j], b[j], k / n))));
const zick = (p, n) => p.slice(1).flatMap((q, i) => bit(p[i], q, n));
const oval = (cx, cy, rx, ry, n, a0, a1) => Array.from({ length: n }, (_, i) => [i, i + 1].map(k => { const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }));
// gemenerna, samma drag som GEMEN i varje bokstavs index.html
const GEMEN = { q: [...oval(-10, 25, 95, 95, 16, 0, -360), ...bit([85, -70], [85, 255], 7)],
  w: zick([[-170, -65], [-85, 250], [0, -65], [85, 250], [170, -65]], 5) };
if (!GEMEN[namn]) { console.error('node exportera.mjs', Object.keys(GEMEN).join('|')); process.exit(1); }
const { p, def: [{ drag, farg }], stang } = await oppna(namn);
await mkdir(join(HAR, 'data'), { recursive: true });
for (const [n, d] of [['stor', drag], ['liten', GEMEN[namn]]]) await writeFile(join(HAR, 'data', `${namn}-${n}.png`), Buffer.from((await p.evaluate(d => K.bokstavBild(d), { drag: d, farg })).split(',')[1], 'base64'));
await writeFile(join(HAR, 'data', `${namn}.json`), JSON.stringify({ drag }));
await stang(); console.log('klart:', namn);
