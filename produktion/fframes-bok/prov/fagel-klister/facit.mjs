// Fågel- och klistermärkesprovet, JS-sidan: ritar fallen i prov.html och sparar js/fagel-NN-namn.png, js/klister-NN-namn.png och fall.json.
//   node produktion/fframes-bok/prov/fagel-klister/facit.mjs   (från repots rot)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(await readFile(fil)); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/produktion/fframes-bok/prov/fagel-klister/prov.html`);
await p.waitForFunction(() => window.ready);
const fall = await p.evaluate(() => window.fall);
await mkdir(join(HAR, 'js'), { recursive: true });
for (const typ of ['fagel', 'klister']) for (const [i, { n }] of fall[typ].entries()) {
  const png = await p.evaluate(([typ, i]) => window[typ](i), [typ, i]);
  await writeFile(join(HAR, `js/${typ}-${String(i).padStart(2, '0')}-${n}.png`), Buffer.from(png.split(',')[1], 'base64'));
}
await writeFile(join(HAR, 'fall.json'), JSON.stringify(fall, null, 1));
console.log(fall.fagel.length + fall.klister.length, 'fall');
await b.close(); server.close();
