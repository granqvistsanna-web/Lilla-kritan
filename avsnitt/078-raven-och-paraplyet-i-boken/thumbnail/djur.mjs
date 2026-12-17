// 078:s miniatyr: musen och igelkotten ur sina riggar, glada och vända åt höger (mot räven), som storyboard/djur.js ritar dem.
//   node avsnitt/078-raven-och-paraplyet-i-boken/thumbnail/djur.mjs → thumbnail/mus.png, thumbnail/igelkott.png
// Räven: node verktyg/figur-klipp.mjs raven-rut avsnitt/078-raven-och-paraplyet-i-boken/thumbnail/hjalte-klipp.png jatteglad nar
import { createServer } from 'node:http'; import { readFile, writeFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..');
const s = createServer(async (q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  try { const d = await readFile(join(ROT, u)); r.writeHead(200, { 'content-type': { '.png': 'image/png', '.json': 'application/json' }[extname(u)] || 'text/html' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage();
await p.goto(`http://localhost:${s.address().port}/avsnitt/078-raven-och-paraplyet-i-boken/thumbnail/djur.mjs`);
for (const n of ['mus', 'igelkott']) {
  const url = await p.evaluate(async n => {
    const bas = `/assets/rekvisita/${n}-fyra/`, rig = await fetch(`${bas}${n}-rigg.json`).then(r => r.json()), P = rig.delar, M = '#2B2523', MUN = '#5A2E14';
    const bild = u => new Promise((ok, nej) => { const i = new Image(); i.onload = () => ok(i); i.onerror = nej; i.src = u; });
    const c = document.createElement('canvas'); c.width = c.height = rig.storlek; const q = c.getContext('2d');
    q.translate(rig.storlek, 0); q.scale(-1, 1);   // riggen tittar åt vänster: spegla så att djuret tittar mot räven
    const ell = (x, y, a, b, f) => { q.fillStyle = f; q.beginPath(); q.ellipse(x, y, a, b, 0, 0, 7); q.fill(); };
    for (const d of rig.lager) {
      q.drawImage(await bild(bas + (d === 'body' ? rig.kropp : P[d].fil)), 0, 0);
      if (d !== 'huvud') continue;
      for (const [x, y, r] of rig.kinder) { const G = q.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, rig.kind_farg + 'AA'); G.addColorStop(0.6, rig.kind_farg + '66'); G.addColorStop(1, rig.kind_farg + '00'); ell(x, y, r, r * 0.78, G); }
      q.lineCap = q.lineJoin = 'round'; q.strokeStyle = M;
      for (const [x, y, r] of rig.oga) { q.lineWidth = r * 0.5; q.beginPath(); q.arc(x, y + r * 0.5, r, 1.12 * Math.PI, 1.88 * Math.PI); q.stroke(); }   // glada ögon
      const [nx, ny, nr] = rig.nos; ell(nx, ny, nr, nr * 0.8, rig.nos_farg); q.strokeStyle = 'rgba(70,20,20,0.28)'; q.lineWidth = 4; q.stroke(); ell(nx - nr * 0.2, ny - nr * 0.32, nr * 0.25, nr * 0.17, 'rgba(255,255,255,0.45)');
      const [mx, my, w] = rig.mun; q.strokeStyle = q.fillStyle = MUN; q.lineWidth = 6; q.beginPath(); q.moveTo(mx - w / 2, my - 4); q.quadraticCurveTo(mx, my + w * 0.75, mx + w / 2, my - 4); q.closePath(); q.fill(); q.stroke();
    }
    return c.toDataURL(); }, n);
  const f = join(HAR, `${n}.png`); await writeFile(f, Buffer.from(url.split(',')[1], 'base64'));
  execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${f}'); a=a.crop(a.getbbox()); a.save('${f}'); print('${n}', a.size)`], { stdio: 'inherit' });
}
await b.close(); s.close();
