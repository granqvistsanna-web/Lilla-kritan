// 099: det Rust läser ur three.js-scenen en gång, och facit-bilderna att jämföra med.
//   node avsnitt/099-dinon-och-agget-i-boken/fframes/facit099.mjs data            → data/rader-v1.json, data/mal-v1.json (three.js v1: mätta tal, kritans teckningar; rader-v2.mjs gör v2 av dem), media/siffra-N.png
//   node avsnitt/099-dinon-och-agget-i-boken/fframes/facit099.mjs bilder <mapp> 12 40.5 …   → <mapp>/<t>s.png och <mapp>/kam.json (three.js-bilden vid t)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, extname, resolve, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../..'), AV = 'avsnitt/099-dinon-och-agget-i-boken';
const [LAGE, ...A] = process.argv.slice(2);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(await readFile(f)); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/${AV}/scener/boken/index.html`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready, null, { timeout: 300000 }); await p.evaluate(() => window.ready);

if (LAGE === 'data') {
  // raderna som rader() i uppslag.js räknar dem (s, d), med radernas ljud, rösten och mattan (kritan::rader, kritan::ljud::ur_rader)
  const rd = await p.evaluate(async av => { const RM = await import(`/${av}/scener/boken/rader.mjs`), { rader } = await import('/produktion/three-rum/popupbok/uppslag.js');
    const RD = rader(RM); return { RAD: RD.RAD.map(r => ({ id: r.id, s: r.s, d: r.d, malin: r.malin || [], ljud: r.ljud || [], vy: r.st?.vy ?? null })), ROST: RM.ROST, ORD: {}, ROSTMAPP: RM.ROSTMAPP, MATTA: RM.MATTA, DURATION: RD.DURATION }; }, AV);
  await writeFile(join(HAR, 'data/rader-v1.json'), JSON.stringify(rd, null, 0));
  // kritans teckningar: färgen räknas när kritan ritar första gången
  for (const t of [12, 53]) await p.evaluate(t => window.seek(t), t);
  const mal = await p.evaluate(() => ({ ...window.DINO099, RIT: window.KRITA_RIT.map(D => ({ namn: D.namn, T: D.T, fyll: D.fyll, vanta: D.vanta, r: D.r, drag: D.drag, gnista: D.gnista, tona: D.tona, farg: D.farg })) }));
  await writeFile(join(HAR, 'data/mal-v1.json'), JSON.stringify(mal, null, 1));
  // siffrorna 1–5 (boken.js siffra) i Fredoka 700 som bilder: fs 300, foten i (250, 420) i en 500 × 560-ruta, ingen lutning.
  // Allt i siffran är proportionellt mot fs, så Rust skalar bilden (fs / 300) och vrider den
  const FARG = ['#2FB5A8', '#F2CB4E', '#F28DB2', '#F29A4A', '#4F8FE0'];
  await mkdir(join(HAR, 'media'), { recursive: true });
  for (let i = 0; i < 5; i++) {
    const fs = 300, txt = (extra, fyll) => `<text x="0" y="0" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" ${extra} fill="${fyll}">${i + 1}</text>`;
    const svg = `<svg id="siffra" xmlns="http://www.w3.org/2000/svg" width="500" height="560" style="position:fixed;left:0;top:0;z-index:99;background:transparent"><g transform="translate(250 420)">`
      + `<g transform="translate(${fs * 0.03} ${fs * 0.04})">${txt(`stroke="rgba(40,60,30,0.18)" stroke-width="${fs * 0.2}" stroke-linejoin="round"`, 'rgba(40,60,30,0.18)')}</g>`
      + txt(`stroke="#FFFDF6" stroke-width="${fs * 0.2}" stroke-linejoin="round" paint-order="stroke"`, FARG[i]) + '</g></svg>';
    await p.evaluate(s => { document.getElementById('siffra')?.remove(); document.body.insertAdjacentHTML('beforeend', s); document.getElementById('bild').style.visibility = 'hidden'; document.getElementById('vinjett').style.display = 'none'; document.body.style.background = 'transparent'; document.documentElement.style.background = 'transparent'; }, svg);
    await p.evaluate(() => document.fonts.ready);
    await p.locator('#siffra').screenshot({ path: join(HAR, `media/siffra-${i + 1}.png`), omitBackground: true });
  }
  console.log('rader-v1.json, mal-v1.json, siffra-1–5.png');
} else {
  const UT = resolve(A[0]); await mkdir(UT, { recursive: true });
  const kam = {};
  for (const t of A.slice(1).map(Number)) { await p.evaluate(t => window.seek(t), t);
    kam[t] = await p.evaluate(() => { const c = window.CAM, d = new c.position.constructor(0, 0, -1).applyQuaternion(c.quaternion); return { pos: c.position.toArray(), mal: c.position.clone().add(d).toArray(), fov: c.fov }; });
    await p.screenshot({ path: `${UT}/${t}s.png` }); }
  await writeFile(`${UT}/kam.json`, JSON.stringify(kam));
}
await b.close(); server.close();
