// Kritanprovet, JS-sidan: kör kritan.html (riktiga kritan-ritar.js) och sparar js/NN-t.png vid TIDER, fall.json och media/skridskor.png.
//   node produktion/fframes-bok/prov/kritan/facit.mjs   (från repots rot)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..');
// in 0–0,4 · ritar 0,55–6,0 · glider till väntplatsen 6,1–7,0 · fylls 7,0–7,65 · flyger ut 7,7–8,4 (glimtar 7,0 och 7,3)
const TIDER = [0.2, 0.5, 0.9, 1.6, 2.4, 3.2, 4.0, 4.8, 5.6, 6.05, 6.5, 6.9, 7.15, 7.35, 7.55, 7.8, 8.1, 8.3];
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(await readFile(fil)); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/produktion/fframes-bok/prov/kritan/kritan.html`);
await p.waitForFunction(() => window.ready);
const data = await p.evaluate(() => window.data);
await mkdir(join(HAR, 'js'), { recursive: true });
for (const [i, t] of TIDER.entries()) {
  const png = await p.evaluate(t => window.png(t), t);
  await writeFile(join(HAR, `js/${String(i).padStart(2, '0')}-${t.toFixed(2)}.png`), Buffer.from(png.split(',')[1], 'base64'));
}
await writeFile(join(HAR, 'media/skridskor.png'), Buffer.from(data.skridskor.split(',')[1], 'base64'));
delete data.skridskor;
await writeFile(join(HAR, 'fall.json'), JSON.stringify({ tider: TIDER, ...data }, null, 1));
console.log(TIDER.length, 'bilder, farg', data.farg, 'ruta', JSON.stringify(data.r));
await b.close(); server.close();
