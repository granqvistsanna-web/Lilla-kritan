// Stillbilden till format/veckodagar.md (grind 2): de sju väggarna med älgen framför var och en, och en skarv.
//   node produktion/veckodagar/stillbild/bygg.mjs            -> mandag.jpg … sondag.jpg, skarv.jpg, vaggar.jpg (arket)
//   node produktion/veckodagar/stillbild/bygg.mjs --v2      -> v2.jpg: version 2:s sysslor och det som skulle visas i grind 2, bildrutor ur 115:s fframes-scen (bygg den först)
//   node produktion/veckodagar/stillbild/bygg.mjs --kolla 147 152 0.2   -> älgens läge per tid, för att hitta en bildruta
// Älgen och sakerna är 109:s JS-scen (avsnitt/109-vad-gor-algen/scener/papperet/), orörd: väggen läggs bakom den här.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
if (process.argv.includes('--v2')) {
  const { execFileSync } = await import('node:child_process'), R = new URL('../../../', import.meta.url).pathname;
  const B = ['06s+1.5 Måndag: ryggsäcken på kroken', '05+1.7 Märket mot sin egen vägg (gul)', '11s+1.4 Tisdag: papperet med hjärtat (förslag, ritat i kod)', '19+3 Onsdag: gräver med kaninen', '24+1.7 Torsdag: pannkakan, märket mot teal',
    '28+4.4 Fredag: filten är på väg upp', '29+1.6 Den blå filten och märket mot den blå väggen', '37+1.7 Lördag: badet med ankan', '41+1.7 Söndag: vilar, märket mot rött', '39+2 Skarven och dagens namn', '56s+4 Väggens överkant, märkena ovanför', '56+1.6 Arket'];
  execFileSync('python3', [R + 'avsnitt/115-algens-vecka/fframes/prov.py', R + 'produktion/veckodagar/stillbild/v2.jpg', ...B, '--k', '3', '--tyst'], { stdio: 'inherit' }); process.exit();
}
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('../../../', import.meta.url).pathname, UT = 'produktion/veckodagar/stillbild/';

// dag, namn på väggen, väggfärg, tid i 109, namnets plats i bild. Lördagens rörelse (läser) finns inte än: älgen står bara.
const DAGAR = [
  ['mandag', 'Måndag', '#F2B53A', 106.0, [90, 200]],
  ['tisdag', 'Tisdag', '#F07A5F', 44.6, [90, 200]],
  ['onsdag', 'Onsdag', '#5DB85C', 143.0, [90, 200]],
  ['torsdag', 'Torsdag', '#2A8C7A', 78.5, [1180, 200]],
  ['fredag', 'Fredag', '#3F6EA6', 148.4, [90, 200]],
  ['lordag', 'Lördag', '#8A6BBE', 11.0, [90, 200]],
  ['sondag', 'Söndag', '#D9534A', 199.5, [90, 200]],
];
const SKARV = { t: 50.0, a: '#F07A5F', b: '#5DB85C' };   // älgen går från tisdag till onsdag

const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const BAS = `http://localhost:${srv.address().port}/`, b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(BAS + 'avsnitt/109-vad-gor-algen/scener/papperet/index.html'); await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);

const k = process.argv.indexOf('--kolla');
if (k > 0) { const [a, z, s] = process.argv.slice(k + 1).map(Number);
  for (let t = a; t <= z + 1e-9; t += s) console.log(t.toFixed(2), JSON.stringify(await p.evaluate(t => { const d = window.data(t).alg; return Object.fromEntries(Object.entries(d).filter(([, v]) => typeof v !== 'object' || v === null || 'z' in v)); }, t)));
  await b.close(); srv.close(); process.exit(0); }

// Väggen ritas i världens px med samma kamera som älgen. golv: väggens nederkant (marken är 900).
const vagg = o => p.evaluate(({ farg, farg2, skarv, namn, plats }) => {
  const A = document.getElementById('alg').contentWindow, NS = 'http://www.w3.org/2000/svg', GOLV = 750, STEG = 240;
  if (!document.getElementById('vagg')) {
    const v = document.createElementNS(NS, 'svg'); v.id = 'vagg'; v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'; document.body.insertBefore(v, document.getElementById('textur'));
    A.document.head.insertAdjacentHTML('beforeend', '<style>path[stroke="#D9CDB6"]{display:none}</style>');   // marklinjen och tuvorna hör till papperet
    document.getElementById('marken').style.display = 'none';
    document.getElementById('over').insertAdjacentHTML('beforeend', '<text id="dag" font-family="Fredoka" font-weight="600" font-size="150" fill="#FAF8F2" filter="url(#krita)"></text>'); }
  const v = document.getElementById('vagg'), vb = A.document.querySelector('svg').getAttribute('viewBox'), [x0, y0, w] = vb.split(' ').map(Number); v.setAttribute('viewBox', vb);
  const ljus = c => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * 0.78 + 255 * 0.22).toString(16).padStart(2, '0')).join('');
  const kant = x => GOLV + 3 * Math.sin(x * 0.013) + 2 * Math.sin(x * 0.041);   // lite ojämn kritkant mot golvet, fast i världen
  const del = (c, xa, xb) => { let d = `M${xa} ${y0 - 50}L${xb} ${y0 - 50}`; for (let x = xb; x > xa; x -= 40) d += `L${x} ${kant(x).toFixed(1)}`; d += `L${xa} ${kant(xa).toFixed(1)}Z`;
    let prick = ''; for (let rad = 0, y = GOLV - 150; y > y0 - 50; rad++, y -= 200) for (let x = Math.floor(xa / STEG) * STEG + (rad % 2 ? STEG / 2 : 0); x < xb; x += STEG) if (x > xa + 30 && x < xb - 30) prick += `<circle cx="${x}" cy="${y}" r="13"/>`;
    return `<path d="${d}" fill="${c}"/><g fill="${ljus(c)}" opacity="0.6">${prick}</g><path d="${d}" fill="#fff" filter="url(#korn)" opacity="0.3"/>`; };
  v.innerHTML = `<filter id="korn" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.9 -0.42"/><feComposite in2="SourceGraphic" operator="in"/></filter>`
    + (farg2 ? del(farg, x0 - 50, skarv - 12) + del(farg2, skarv + 12, x0 + w + 50) : del(farg, x0 - 50, x0 + w + 50));
  const dag = document.getElementById('dag'); dag.textContent = namn || ''; if (plats) { dag.setAttribute('x', plats[0]); dag.setAttribute('y', plats[1]); }
  return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
}, o);

for (const [fil, namn, farg, t, plats] of DAGAR) { await p.evaluate(t => window.seek(t), t); await vagg({ farg, namn, plats }); await p.waitForTimeout(150); await p.screenshot({ path: `${ROT}${UT}${fil}.jpg`, type: 'jpeg', quality: 92 }); }
await p.evaluate(t => window.seek(t), SKARV.t);
const mitt = await p.evaluate(() => { const [x0, , w] = document.getElementById('alg').contentWindow.document.querySelector('svg').getAttribute('viewBox').split(' ').map(Number); return x0 + w * 0.62; });
await vagg({ farg: SKARV.a, farg2: SKARV.b, skarv: mitt }); await p.waitForTimeout(150); await p.screenshot({ path: `${ROT}${UT}skarv.jpg`, type: 'jpeg', quality: 92 });

// arket: sju dagar och skarven, fyra över fyra
const ark = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await ark.setContent(`<body style="margin:0;background:#FAF8F2;display:grid;grid-template-columns:repeat(4,480px);grid-auto-rows:270px;align-content:center;height:100vh">${[...DAGAR.map(d => d[0]), 'skarv'].map(f => `<img src="${BAS}${UT}${f}.jpg?${Date.now()}" width="480" height="270">`).join('')}</body>`, { waitUntil: 'networkidle' });
await ark.screenshot({ path: `${ROT}${UT}vaggar.jpg`, type: 'jpeg', quality: 92, clip: { x: 0, y: 270, width: 1920, height: 540 } });
await b.close(); srv.close(); console.log('klart:', UT + 'vaggar.jpg');
