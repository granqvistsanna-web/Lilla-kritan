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

import { KAMERA as ROR, kamLerp as lerp } from './rader.mjs';   // rörelserna ligger i rader.mjs (Sanna 19/12: alla åtta in i 102)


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
