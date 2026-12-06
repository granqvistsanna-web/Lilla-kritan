// Prov: egen kornig textur per sak (inte ett lager över hela bilden). node korn.mjs <t...>
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan', UT = '/private/tmp/claude-501/s/020745888096/scratchpad/korn2';
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto(`http://localhost:${server.address().port}/avsnitt/074-a-till-o/scener/bilen/index.html`);
await p.waitForTimeout(2500);

// Varianter: varje sak får sitt eget brus (eget frö), maskat till sakens form.
const VAR = {
  original: null,
  // A: fint papperskorn, soft-light, mitten 0,5 så att färgen inte ändras. k = styrka.
  'a': { typ: 'fractalNoise', freq: '0.8', okt: 2, mode: 'soft-light', k: 1.3, bas: -0.15 },
  'a-mjuk': { typ: 'fractalNoise', freq: '0.8', okt: 2, mode: 'soft-light', k: 0.8, bas: 0.1 },
  'a-mjukare': { typ: 'fractalNoise', freq: '0.8', okt: 2, mode: 'soft-light', k: 0.55, bas: 0.225 },
};
const SAKER = ['bil1', 'bil2', 'vagnar', 'vfarg', 'kfarg'];
for (const t of process.argv.slice(2).map(Number)) for (const [namn, v] of Object.entries(VAR)) {
  await p.evaluate(({ t, v, SAKER }) => {
    const NS = 'http://www.w3.org/2000/svg', defs = document.querySelector('defs');
    SAKER.forEach((id, i) => {
      const g = document.getElementById(id); document.getElementById('korn-' + id)?.remove();
      if (!v) return g.removeAttribute('filter');
      const f = document.createElementNS(NS, 'filter'); f.id = 'korn-' + id;
      f.setAttribute('x', '-40%'); f.setAttribute('y', '-40%'); f.setAttribute('width', '180%'); f.setAttribute('height', '180%');
      f.setAttribute('color-interpolation-filters', 'sRGB');
      f.innerHTML = `<feTurbulence type="${v.typ}" baseFrequency="${v.freq}" numOctaves="${v.okt}" seed="${7 + i * 13}" result="n"/>
        <feColorMatrix in="n" type="matrix" values="${v.k} 0 0 0 ${v.bas}  ${v.k} 0 0 0 ${v.bas}  ${v.k} 0 0 0 ${v.bas}  0 0 0 0 1" result="gra"/>
        <feBlend in="gra" in2="SourceGraphic" mode="${v.mode}" result="b"/>
        <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.66 -1.3 -0.24 0 2.2" result="mork"/>
        <feComposite in="b" in2="mork" operator="in" result="bm"/>
        <feComposite in="bm" in2="SourceGraphic" operator="over" result="ihop"/>
        <feComposite in="ihop" in2="SourceGraphic" operator="in"/>`;   // ljusa delar (vita kanten, krämvitt) får nästan inget korn
      defs.append(f); g.setAttribute('filter', `url(#korn-${id})`);
    });
    window.seek(t);
  }, { t, v, SAKER });
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${UT}/${t}-${namn}.jpg`, quality: 92 });
}
await b.close(); server.close();
