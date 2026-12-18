// 091: det Rust läser ur three.js-scenen en gång, och facit-bilderna att jämföra med.
//   node avsnitt/091-leoparden-bygger-en-lekplats-i-boken/fframes/facit091.mjs data                     → data/rader.json, data/mal.json (raderna med st, kritans teckningar, FF091)
//   node avsnitt/091-leoparden-bygger-en-lekplats-i-boken/fframes/facit091.mjs bilder <mapp> 12 40.5 …  → <mapp>/<t>s.png och <mapp>/kam.json (three.js-bilden vid t)
// Världen: node produktion/fframes-bok/exportera-scen.mjs avsnitt/091-leoparden-bygger-en-lekplats-i-boken/scener/boken avsnitt/091-leoparden-bygger-en-lekplats-i-boken/fframes/data --bort "tuss,sandstrale,hunden"
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, extname, resolve, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../..'), AV = 'avsnitt/091-leoparden-bygger-en-lekplats-i-boken';
const [LAGE, ...A] = process.argv.slice(2);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(await readFile(f)); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/${AV}/scener/boken/index.html`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready, null, { timeout: 300000 }); await p.evaluate(() => window.ready);

if (LAGE === 'data') {
  // raderna som rader() i uppslag.js räknar dem (s, d) med st (vy, hundens plats, fordonens lägen), ljud, rösten och mattan
  const rd = await p.evaluate(async av => { const RM = await import(`/${av}/storyboard/rader.mjs`), { rader } = await import('/produktion/three-rum/popupbok/uppslag.js');
    const RD = rader(RM); return { RAD: RD.RAD.map(r => ({ id: r.id, s: r.s, d: r.d, malin: r.malin || [], ljud: r.ljud || [], vy: r.st?.vy ?? null, st: r.st || {} })), ROST: RM.ROST, ORD: {}, ROSTMAPP: RM.ROSTMAPP, MATTA: RM.MATTA, DURATION: RD.DURATION,
      RM: { UT_T: RM.UT_T, GRAV: RM.GRAV, TAL: RM.TAL, SANDEN: RM.SANDEN, HEJDA: RM.HEJDA, NER: RM.NER } }; }, AV);
  await writeFile(join(HAR, 'data/rader.json'), JSON.stringify(rd, null, 0));
  for (const t of [30, 60]) await p.evaluate(t => window.seek(t), t);
  const mal = await p.evaluate(() => ({ FF: window.FF091, RIT: window.KRITA_RIT.map(D => ({ namn: D.namn, T: D.T, fyll: D.fyll, vanta: D.vanta, r: D.r, drag: D.drag, gnista: D.gnista, tona: D.tona, farg: D.farg, fran: !!D.fran })) }));
  await writeFile(join(HAR, 'data/mal.json'), JSON.stringify(mal, null, 1));
  // teckningarnas "fyllning" (konturen ritad på duk, ritning() i boken.js) som bilder i media/
  await mkdir(join(HAR, 'media'), { recursive: true });
  const hrefs = await p.evaluate(() => window.KRITA_RIT.map(D => [D.namn, D.href]));
  for (const [n, h] of hrefs) await writeFile(join(HAR, `media/ritning-${n}.png`), Buffer.from(h.split(',')[1], 'base64'));
  console.log('rader.json,', rd.RAD.length, 'rader,', rd.DURATION, 's; mal.json,', mal.RIT.length, 'teckningar');
} else {
  const UT = resolve(A[0]); await mkdir(UT, { recursive: true });
  const kam = {};
  for (const t of A.slice(1).map(Number)) { await p.evaluate(t => window.seek(t), t);
    kam[t] = await p.evaluate(() => { const c = window.CAM, d = new c.position.constructor(0, 0, -1).applyQuaternion(c.quaternion); return { pos: c.position.toArray(), mal: c.position.clone().add(d).toArray(), fov: c.fov }; });
    await p.screenshot({ path: `${UT}/${t}s.png` }); }
  await writeFile(`${UT}/kam.json`, JSON.stringify(kam));
}
await b.close(); server.close();
