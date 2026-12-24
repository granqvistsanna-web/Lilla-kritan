// Figurprovet, JS-sidan: ritar fallen i figur.html med figurens JS-rigg och sparar js/<mapp>/NN-namn.png, fall/<mapp>.json (f och p per fall)
// och media/<mapp>/ (länkar till figurens bilder, för Rust-sidan).
//   node produktion/fframes-bok/prov/figur/facit.mjs <mapp> [tat]   (från repots rot; mapp = mappen i assets/karaktarer)
// tat: det täta rörelseprovet (figur.html&tat=1), sparat som <mapp>-tat (bildlänkarna i media/<mapp>/ är desamma).
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, rm, symlink } from 'node:fs/promises';
import { resolve, join, dirname, extname, basename } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..'), S = 0.5, MAPP = process.argv[2], TAT = process.argv[3] === 'tat', NAMN = TAT ? `${MAPP}-tat` : MAPP;
if (!MAPP) { console.error('ange figurens mapp, t.ex. raven-rut'); process.exit(1); }
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(await readFile(fil)); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => console.error('sidfel:', e.message)); p.on('console', m => console.log('sidan:', m.text()));
await p.goto(`http://localhost:${server.address().port}/produktion/fframes-bok/prov/figur/figur.html?figur=${MAPP}${TAT ? '&tat=1' : ''}`);
await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
const fall = await p.evaluate(() => window.fall), bilder = await p.evaluate(() => window.bilder), blink = await p.evaluate(() => window.blink);
const [saker, klader] = await p.evaluate(() => [window.saker, window.klader]);   // sakerna i handen och kläderna (figur.html), för Rust-sidan
for (const d of [`js/${NAMN}`, `media/${MAPP}`]) { await rm(join(HAR, d), { recursive: true, force: true }); await mkdir(join(HAR, d), { recursive: true }); }
await mkdir(join(HAR, 'fall'), { recursive: true });
for (const u of bilder) await symlink(join(ROT, decodeURIComponent(u)), join(HAR, `media/${MAPP}`, basename(decodeURIComponent(u)))).catch(() => {});
for (const [i, { n }] of fall.entries()) {
  const png = await p.evaluate(([i, s]) => window.rita(i, s), [i, S]);
  await writeFile(join(HAR, `js/${NAMN}/${String(i).padStart(3, '0')}-${n}.png`), Buffer.from(png.split(',')[1], 'base64'));
}
await writeFile(join(HAR, `fall/${NAMN}.json`), JSON.stringify({ s: S, blink, bilder: bilder.map(u => basename(u)), saker, klader, fall }, null, 1));
console.log(fall.length, 'fall,', bilder.length, 'bilder, blink', blink);
await b.close(); server.close();
