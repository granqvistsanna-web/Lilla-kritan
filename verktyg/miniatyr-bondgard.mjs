// Bondgårdsböckernas miniatyrer (075–077, 080; Sanna 2026-12-13 "more farm themed"): klipper ut leoparden i bondgårdskläderna ur 080:s scen,
// en pose per avsnitt → <avsnitt>/thumbnail/hjalte-gard.png, och djuren ur sina riggar (som 075:s djurBild) → verktyg/miniatyr-gard/<djur>.png
//   node verktyg/miniatyr-bondgard.mjs
import { createServer } from 'node:http'; import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = join(dirname(fileURLToPath(import.meta.url)), '..');
// uttryck, vänster och höger arm (grader ut från kroppen), öron
const POSER = {
  '075-leoparden-matar-djuren-i-boken': ['jatteglad', 55, 55, [-5, 6]],
  '076-leoparden-halsar-pa-djuren-i-boken': ['glad', 78, 12, [-3, 6]],
  '077-leoparden-mjolkar-kon-i-boken': ['jatteglad', 25, 5, [-6, 2]],
  '080-leoparden-odlar-morotter-i-boken': ['glad', 62, 25, [-4, 6]],
  '090-leoparden-stadar-stallet-i-boken': ['jatteglad', 30, 75, [-5, 6]],   // höger arm upp mot högaffeln
};
const BARA = process.argv.slice(2);   // t.ex. 090: bara de avsnitten, så att de andras bilder inte skrivs om
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.jpg': 'image/jpeg' };
const s = createServer(async (q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  try { const d = await readFile(join(ROT, u)); r.writeHead(200, { 'content-type': T[extname(u)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1700, height: 1500 } });
p.on('pageerror', e => console.error(e.message));
await p.goto(`http://localhost:${s.address().port}/avsnitt/080-leoparden-odlar-morotter-i-boken/scener/boken/index.html?snabb`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.seek && window.ready, null, { timeout: 90000 });
const trimma = f => execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${f}'); a=a.crop(a.getbbox()); a.save('${f}'); print('${f.slice(ROT.length + 1)}', a.size)`], { stdio: 'inherit' });

await mkdir(join(ROT, 'verktyg/miniatyr-gard'), { recursive: true });
for (const n of BARA.length ? [] : ['ko', 'gris', 'hona']) {
  const url = await p.evaluate(async n => { const M = `/assets/rekvisita/${n}-fyra/`, rig = await fetch(`${M}${n}-rigg.json`).then(r => r.json());
    const bild = u => new Promise((ok, nej) => { const i = new Image(); i.onload = () => ok(i); i.onerror = nej; i.src = u; });
    const c = document.createElement('canvas'); c.width = c.height = rig.storlek; const q = c.getContext('2d');
    for (const d of rig.lager) q.drawImage(await bild(M + (d === 'body' ? rig.kropp : rig.delar[d].fil)), 0, 0);
    for (const [x, y, r] of rig.kinder || []) { q.fillStyle = rig.kind_farg || '#EE8C95'; q.globalAlpha = 0.7; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); q.globalAlpha = 1; }
    for (const [x, y, r] of rig.oga) { q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x, y, r, r * 1.15, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x - r * 0.35, y - r * 0.4, r * 0.35, 0, 7); q.fill(); }
    if (rig.mun) { const [x, y, w] = rig.mun; q.strokeStyle = '#4A2A1E'; q.lineWidth = 6; q.lineCap = 'round'; q.beginPath(); q.moveTo(x - w / 2, y); q.quadraticCurveTo(x, y + w * 0.35, x + w / 2, y); q.stroke(); }
    return c.toDataURL(); }, n);
  const f = join(ROT, `verktyg/miniatyr-gard/${n}.png`); await writeFile(f, Buffer.from(url.split(',')[1], 'base64')); trimma(f);
}

// fågelskrämman med ansiktet (080:s skramma() i storyboard/uppslaget.js)
if (!BARA.length) { const url = await p.evaluate(async () => { const i = new Image(); i.src = '/assets/rekvisita/fagelskramma/cut/fagelskramma.png'; await i.decode();
  const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const q = c.getContext('2d'); q.drawImage(i, 0, 0);
  const el = (x, y, a, b, f, o = 1) => { q.globalAlpha = o; q.fillStyle = f; q.beginPath(); q.ellipse(x, y, a, b, 0, 0, 7); q.fill(); q.globalAlpha = 1; };
  for (const x of [598, 794]) { el(x, 488, 27, 34, '#3B2A22'); el(x - 9, 475, 9, 9, '#fff'); } el(530, 566, 42, 30, '#F29C85', 0.6); el(862, 566, 42, 30, '#F29C85', 0.6);
  q.lineJoin = q.lineCap = 'round'; q.fillStyle = q.strokeStyle = '#F2994A'; q.lineWidth = 12; q.beginPath(); q.moveTo(676, 540); q.lineTo(718, 540); q.lineTo(697, 572); q.closePath(); q.fill(); q.stroke();
  q.strokeStyle = '#5A2E14'; q.lineWidth = 14; q.beginPath(); q.moveTo(618, 604); q.quadraticCurveTo(696, 676, 774, 604); q.stroke(); return c.toDataURL(); });
  const f = join(ROT, 'verktyg/miniatyr-gard/fagelskramma.png'); await writeFile(f, Buffer.from(url.split(',')[1], 'base64')); trimma(f); }

await p.evaluate(async () => { await window.ready; await window.seek(140);
  const svg = document.getElementById('kort'); svg.setAttribute('viewBox', '-350 -250 1700 1500'); svg.setAttribute('width', 1700); svg.setAttribute('height', 1500);
  svg.style.cssText = 'position:fixed;left:0;top:0;visibility:visible;overflow:visible';
  document.getElementById('figurer').parentElement.removeAttribute('filter');
  document.querySelectorAll('#figurer > g').forEach((e, i) => i && e.remove());
  document.querySelectorAll('canvas,#ov,#vinjett').forEach(e => e.remove()); document.documentElement.style.background = document.body.style.background = 'transparent'; });
for (const [ep, pose] of Object.entries(POSER).filter(([e]) => !BARA.length || BARA.some(b => e.startsWith(b)))) {
  await p.evaluate(async ([u, v, h, oron]) => { const L = window.LEO_ ??= await v2rigg('leoparden-lova'), G = document.querySelector('#figurer > g'), A = L.ARMROR;
    let f = L.blanda('neutral', u, 1), q = { ...L.POSE0, oron }; [f, q] = A.satt(f, q, 0, v, 1); [f, q] = A.satt(f, q, 1, h, 1); L.rita(G, f, q);
    for (const n of ['l', 'r']) G.querySelector('.byxben-' + n).setAttribute('transform', `translate(0 -18) ${G.querySelector('.leg-' + n).getAttribute('transform') || ''}`); }, pose);   // byxbenen 18 px upp: ingen ljus springa under magen
  await p.waitForTimeout(500); const f = join(ROT, 'avsnitt', ep, 'thumbnail/hjalte-gard.png'); await p.screenshot({ path: f, omitBackground: true }); trimma(f);
}
await b.close(); s.close();
