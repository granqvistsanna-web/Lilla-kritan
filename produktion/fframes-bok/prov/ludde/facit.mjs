// Luddeprovet, JS-sidan: ritar fallen i ludde.html med JS-riggen och sparar js/NN-namn.png och fall.json (f och p per fall).
//   node produktion/fframes-bok/prov/ludde/facit.mjs   (från repots rot)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..'), S = 0.5;
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(await readFile(fil)); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/produktion/fframes-bok/prov/ludde/ludde.html`);
await p.waitForFunction(() => window.ready);
const fall = await p.evaluate(() => window.fall), kontur = await p.evaluate(() => window.kontur);
await mkdir(join(HAR, 'js'), { recursive: true });
for (const [i, { n }] of fall.entries()) {
  const png = await p.evaluate(([i, s]) => window.rita(i, s), [i, S]);
  await writeFile(join(HAR, `js/${String(i).padStart(2, '0')}-${n}.png`), Buffer.from(png.split(',')[1], 'base64'));
}
await writeFile(join(HAR, 'fall.json'), JSON.stringify({ s: S, kontur, fall }, null, 1));
console.log(fall.length, 'fall');
await b.close(); server.close();
