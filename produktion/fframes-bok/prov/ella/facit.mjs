// Ellaprovet, JS-sidan: tar bildrutor ur 109:s lagen.json och ritar dem med älgens egen sida (uttryck.html), figurerna uppsatta som i
// avsnitt/109-vad-gor-algen/scener/papperet/alg.js. Sparar js/NNN-figur-ruta.png (genomskinlig, 0,75 px per riggpx) och fall.json.
//   node produktion/fframes-bok/prov/ella/facit.mjs [ruta,ruta,…]   (från repots rot; utan rutor: listan nedan)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..'), [VX, VY, VW, VH] = [-240, -360, 1504, 1360], S = 0.75;
const RUTOR = process.argv[2] ? process.argv[2].split(',').map(Number) : [
  100, 110, 118, 126, 400, 880,                                             // går
  205, 230, 250, 330, 800,                                                  // står, vinkar, funderar
  969, 985, 993, 1000, 1015, 1030, 1060, 1080, 1090, 1100, 1150, 1230, 1245, 1290, 1330, 1355, 1380, 1398, 1405, 1430, 1475,   // äpplet
  1500, 1612, 1658, 1800, 1905, 1990, 2060, 2130, 2155, 2200, 2300, 2400, 2455, 2478, 2520, 2620, 2690, 2714,                  // stegen, rutschkanan
  2732, 2755, 2775, 2850,                                                   // hoppar av
  2920, 3000, 3035, 3075, 3110, 3240, 3270, 3400,                           // gungan
  3550, 3600, 3930, 4000,
  4115, 4145, 4180, 4200, 4250, 4275, 4300, 4340, 4370,                     // spaden
  4392, 4415, 4455, 4560, 4640,                                             // glädjehoppen
  5025, 5100, 5215, 5230, 5250, 5285,                                       // gäspar, handen för munnen
  5360, 5412, 5425, 5440, 5455, 5465, 5470, 5480, 5500, 5600, 6000, 6500, 6900];   // hukar, lägger sig, sover
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(await readFile(fil)); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const { rutor } = JSON.parse(await readFile(join(ROT, 'avsnitt/109-vad-gor-algen/fframes/data/lagen.json'), 'utf8'));
const fall = RUTOR.map(n => { const { fig, f, p } = rutor[n].alg; return { n, fig, f, p, dy: p.golv[0] }; });   // dy: bilden följer med upp på stegen
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: VW * S, height: VH * S } });
p.on('pageerror', e => { console.error('sidfel:', e.message); process.exitCode = 1; });
await p.goto(`http://localhost:${server.address().port}/assets/karaktarer/algen-ella/premium/uttryck.html`, { waitUntil: 'networkidle' });
await p.evaluate(async vb => {
  window.stilla = true;
  const svg = document.querySelector('svg'), F = document.getElementById('figurer');
  document.documentElement.style.background = 'transparent'; document.body.style.cssText = 'margin:0;background:transparent;display:block;overflow:hidden';
  svg.style.cssText = 'display:block;width:100vw;height:100vh'; svg.setAttribute('viewBox', vb.join(' ')); document.getElementById('kamera').removeAttribute('transform');
  svg.querySelector(':scope > rect').remove(); document.getElementById('etiketter').remove(); F.innerHTML = ''; F.removeAttribute('filter');
  document.getElementById('scen').innerHTML = ''; document.getElementById('forgrund').innerHTML = '';
  // som alg.js
  const FIG = Object.fromEntries(['fri', 'apple', 'spade', 'kana', 'gunga'].map(n => [n, figur(960, 1000, 0.75)]));
  const APPLE = PROVSAKER.apple(); APPLE.bett = [...APPLE.bett, [364, 418, 700]];
  sakIn(FIG.apple, APPLE); sakIn(FIG.spade, PROVSAKER.spade()); jordIn(FIG.spade);
  FIG.spade.querySelectorAll('.jord-bak,.jord-hog,.jord-flyg,.jord-fram').forEach(x => x.remove()); FIG.spade.jord = false;
  window.provrita = ({ fig, f, p, dy }) => { for (const [n, g] of Object.entries(FIG)) g.setAttribute('display', n === fig ? 'inline' : 'none');
    FIG[fig].setAttribute('transform', `translate(0 ${dy})`); rita(FIG[fig], f, p); };
  await Promise.all([...document.querySelectorAll('image')].map(i => i.decode?.().catch(() => {})));
}, [VX, VY, VW, VH]);
await p.waitForLoadState('networkidle');
await rm(join(HAR, 'js'), { recursive: true, force: true }); await mkdir(join(HAR, 'js'));
for (const [i, c] of fall.entries()) {
  await p.evaluate(c => { window.provrita(c); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, c);
  await p.screenshot({ path: join(HAR, `js/${String(i).padStart(3, '0')}-${c.fig}-${c.n}.png`), omitBackground: true });
}
await writeFile(join(HAR, 'fall.json'), JSON.stringify({ vb: [VX, VY, VW, VH], fall }));
console.log(fall.length, 'fall');
await b.close(); server.close();
