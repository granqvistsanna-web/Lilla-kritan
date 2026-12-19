// 102: kameraprov, fler 3D-rörelser (Sanna 19/12: "explore more camera 3d movement"). Varje rörelse ritas som start, mitt och slut
// i radens läge (rader.mjs), med vy = [x, y, d, { v, dy, mz, fov }] som V() i scen.js. Kör från repots rot:
//   node avsnitt/102-tittut-i-skogen/storyboard/kamera-prov.mjs      → kamera-prov/<nr>.jpg och kamera-prov/index.html
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
import { RADER } from './rader.mjs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

// [namn, rad, start, slut, vad]. v: + = kameran till höger, dy: höjd över målet, d: avstånd
export const ROR = [
  ['Kranen ner', '02', [0.3, 1.5, 3.2, { v: -28, dy: 0.55, fov: 36 }], [0.12, 0.38, 1.8, { v: -6, dy: -0.1 }],
    'Rad 01→02: kameran sjunker ner från kronorna i en båge (−28° → −6°) och landar framför det stora trädet. Mer djup än rakt ner.'],
  ['Båge runt stammen', '04', [0.42, 0.38, 1.6, { v: -24, dy: -0.08 }], [0.55, 0.38, 1.6, { v: 24, dy: -0.08 }],
    'Rad 03b→04: när öronen syns till vänster glider kameran runt stammen (−24° → +24°), och lammet dyker upp på andra sidan. Stammen sveper förbi i förgrunden.'],
  ['Grodperspektiv', '06', [-0.2, 0.26, 1.15, { v: 12, dy: -0.2, fov: 44 }], [-0.2, 0.5, 1.15, { v: 6, dy: -0.32, fov: 44 }],
    'Rad 06: kameran nere i mossan och tittar upp förbi lammet mot kronan när det piper, och tiltar upp.'],
  ['Uppför stammen', '07', [0.45, 0.7, 1.4, { v: -14, dy: -0.32 }], [-0.05, 1.82, 1.5, { v: -22, dy: -0.45, mz: 0.2 }],
    'Rad 07: kameran åker uppför stammen och svänger in mot kronan där fågeln sitter.'],
  ['Sidled med fågeln', '09', [-0.65, 0.6, 1.7, { v: -16, dy: 0.05, mz: 0.1, fov: 40 }], [0.45, 0.6, 1.7, { v: 16, dy: 0.05, mz: 0.1, fov: 40 }],
    'Rad 09: kameran åker i sidled med fågeln förbi de tre träden, och de nära träden glider förbi snabbare (parallax).'],
  ['Genom träden', '10', [-0.3, 0.42, 3.4, { v: 4, dy: 0.02, mz: 0.5, fov: 34 }], [-0.3, 0.42, 1.5, { v: -4, dy: 0.02, mz: 0.5, fov: 34 }],
    'Rad 10: kameran smyger in mellan de nära stammarna mot lammet som letar, som om vi letar med.'],
  ['Från sidan', '13', [0.74, 0.35, 1.5, { v: 12, dy: -0.05 }], [0.74, 0.35, 1.3, { v: 38, dy: -0.06 }],
    'Rad 13: kameran glider åt sidan runt det stora trädet tills svansen och örat syns tydligt.'],
  ['Lyft till regnbågen', '22', [-0.3, 0.4, 1.5, { v: -14, dy: -0.06, mz: 0.08 }], [-0.4, 1.1, 3.0, { v: 4, dy: -0.5, fov: 38 }],
    'Rad 21→22: från paraplyet lyfter kameran bakåt och uppåt och svänger in (−14° → +4°) tills regnbågen står över kronorna.'],
];
const lerp = (a, b, k) => { const o = {}; for (const n of new Set([...Object.keys(a[3]), ...Object.keys(b[3])])) { const x = a[3][n] ?? (n === 'fov' ? 30 : n === 'dy' ? 0.08 : 0), y = b[3][n] ?? (n === 'fov' ? 30 : n === 'dy' ? 0.08 : 0); o[n] = x + (y - x) * k; }
  return [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * k).concat([o]); };

const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname, UT = HÄR + 'kamera-prov/';
const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.js': 'text/javascript', '.mjs': 'text/javascript' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}scen.html`);
await p.waitForFunction(() => window.klar, null, { timeout: 600000 });
await mkdir(UT, { recursive: true });
for (const [i, [namn, id, a, z]] of ROR.entries()) {
  const s = RADER.find(r => r.id === id).s, nr = String(i + 1).padStart(2, '0');
  for (const [k, del] of [[0, 'a'], [0.5, 'b'], [1, 'c']]) {
    await p.evaluate(s => window.rad(s), { ...s, vy: lerp(a, z, k) }); await p.waitForTimeout(80);
    await (await p.$('#ram')).screenshot({ path: `${UT}${nr}${del}.jpg`, type: 'jpeg', quality: 84 });
  }
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...['a', 'b', 'c'].flatMap(d => ['-i', `${UT}${nr}${d}.jpg`]), '-filter_complex', '[0]scale=640:-1[a];[1]scale=640:-1[b];[2]scale=640:-1[c];[a][b][c]hstack=3', `${UT}${nr}.jpg`]);
  console.log(nr, namn);
}
await b.close(); srv.close();
await writeFile(UT + 'index.html', `<!doctype html><meta charset="utf-8"><title>102 kameraprov</title>
<style>body{font:16px system-ui;background:#fbfaf6;color:#2a2620;max-width:1960px;margin:24px auto;padding:0 16px}img{width:100%;border-radius:8px}h2{margin:28px 0 4px}p{margin:0 0 8px;color:#6e675c}</style>
<h1>102 Tittut i skogen: kamerans 3D-rörelser (prov)</h1><p>Start, mitt och slut för varje rörelse.</p>
${ROR.map(([n, id, , , t], i) => `<h2>${i + 1}. ${n} (rad ${id})</h2><p>${t}</p><img src="${String(i + 1).padStart(2, '0')}.jpg">`).join('\n')}`);
console.log('kamera-prov/index.html');
