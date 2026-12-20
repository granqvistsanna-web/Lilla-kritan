// Mat i trädet v2: bakgrundsplattan ur 101:s värld "Dis och motljus" (avsnitt/101-var-ar-mamma/utkast-2/varld.js, riktning c),
// utan figurer och utan gräset framför (bara himlen, berget, kullarna, palmerna långt bort, gräsbanden och marken). Molnen och
// solstrålarna sparas som egna bilder (moln-1..3.png, strale.png) och rör sig i scenen som i 101, liksom fröna i ljuset (lib.rs).
// Sanna 20/12: ny plats i 101:s Dis och motljus och en hög DA-1-palm. Kör från repots rot:
//   node produktion/meshy-prov/da1-dino/mat-i-tradet/varld.mjs      → media/varld.jpg (2880 × 1620), moln-1..3.png, strale.png
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

const HAR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../../', import.meta.url).pathname;
const Q = 1.5;   // större än bilden, så att scenens zoom (upp till ca 1,5) inte blir suddig
const SIDA = `<!doctype html><canvas id="c" width="${1920 * Q}" height="${1080 * Q}"></canvas><script type="module">
import { byggVarld, kam } from '/avsnitt/101-var-ar-mamma/utkast-2/varld.js';
const X = document.getElementById('c').getContext('2d'); X.scale(${Q}, ${Q});
// molnen och solstrålarna ritas inte i plattan (de rör sig i scenen, lib.rs himlen_ror); deras bilder sparas för sig
const SKIP = ['760x230', '560x180', '680x210', '1300x200'], fangat = {}, orig = CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage = function (b, ...a) { const k = b.width + 'x' + b.height; if (this === X && SKIP.includes(k)) { fangat[k] = b.toDataURL('image/png'); return; } return orig.call(this, b, ...a); };
window.fangat = fangat;
kam.x = 760; kam.y = 540; kam.z = 1;
const V = await byggVarld(X, 'c', { spar: false });
V.bakgrund(4, { orm: 'lag' });
window.klar = true;
</script>`;
const TYP = { '.png': 'image/png', '.jpg': 'image/jpeg', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json' };
const srv = createServer(async (q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (p === '/__varld') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end(SIDA); }
  try { const d = await readFile(join(ROT, p)); r.writeHead(200, { 'Content-Type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0);
const b = await chromium.launch();
const s = await b.newPage({ viewport: { width: 1920 * Q, height: 1080 * Q } });
s.on('pageerror', e => console.error('sidfel:', e.message));
await s.goto(`http://localhost:${srv.address().port}/__varld`);
await s.waitForFunction(() => window.klar, null, { timeout: 120000 });
const d = await s.evaluate(() => document.getElementById('c').toDataURL('image/jpeg', 0.93));
await writeFile(HAR + 'media/varld.jpg', Buffer.from(d.split(',')[1], 'base64'));
const namn = { '760x230': 'moln-1', '560x180': 'moln-2', '680x210': 'moln-3', '1300x200': 'strale' };
for (const [k, u] of Object.entries(await s.evaluate(() => window.fangat))) await writeFile(HAR + `media/${namn[k]}.png`, Buffer.from(u.split(',')[1], 'base64'));
await b.close(); srv.close();
console.log(HAR + 'media/varld.jpg');
