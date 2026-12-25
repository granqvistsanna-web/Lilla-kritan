// Grind 2 för 117: stillbilder på greppen (mössan, locket, vagnen, tornet, golvkudden), ur riggsidorna (uttryck.html) och sakernas urklipp.
//   node avsnitt/117-raven-och-kaninen-gor-tvartom/grepp/bygg.mjs [bild …]   -> <bild>.jpg och, utan namn, grepp.jpg (arket)
// Lager i ordning bakifrån: ['sak', fil, mitt-x, botten-y, bredd, {rot, o}] · ['fig', figur, x, y, skala, uttryck, pose, {bara: [delar]}] · ['svg', markup]
import { createServer } from 'node:http';
import { readFile, access } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
import { SCENER } from './scener.mjs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('../../../', import.meta.url).pathname, UT = new URL('./', import.meta.url).pathname;
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const BAS = `http://localhost:${srv.address().port}/`, b = await chromium.launch();
const sida = async () => { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.error('sidfel:', e.message));
p.on('response', r => { if (r.status() === 404 && !r.url().endsWith('favicon.ico')) console.error('saknas:', r.url()); }); return p; };
const val = process.argv.slice(2), namn = val.length ? val : Object.keys(SCENER);
const ko = [...namn], arbeta = async () => { const p = await sida(); for (let n; (n = ko.shift());) {
  await p.goto(BAS + 'avsnitt/117-raven-och-kaninen-gor-tvartom/grepp/tom.html');
  await p.evaluate(async ({ lager, bas }) => {
    const NS = 'http://www.w3.org/2000/svg', H = document.body;
    for (const l of lager) {
      if (l[0] === 'fig') {
        const [, fig, x, y, s, f, po, o = {}] = l, i = document.createElement('iframe'); i.style.cssText = 'position:absolute;inset:0;width:1920px;height:1080px;border:0;background:transparent';
        i.src = `${bas}assets/karaktarer/${fig}/premium/uttryck.html`; H.appendChild(i); await new Promise(r => i.onload = r);
        const W = i.contentWindow, d = W.document; W.stilla = true; await new Promise(r => W.setTimeout(r, 150));
        d.documentElement.style.background = d.body.style.background = 'transparent';
        d.querySelectorAll('svg > rect').forEach(e => e.remove()); ['scen', 'forgrund', 'etiketter', 'figurer'].forEach(k => { const e = d.getElementById(k); if (e) { e.innerHTML = ''; } }); d.getElementById('kamera').removeAttribute('transform');
        d.getElementById('figurer').setAttribute('filter', 'none');
        d.body.style.cssText += ';margin:0;padding:0;overflow:hidden'; d.querySelector('svg').style.cssText = 'position:absolute;left:0;top:0;width:1920px;height:1080px;max-width:none;max-height:none;margin:0;background:transparent';
        W.__a = [x, y, s, f, po, o];
        W.eval(`{ const [x, y, s, f, po, o] = window.__a, g = figur(x, y, s), F = { ...param(f[0]), ...(f[1] || {}) }, P = { ...fyll(POSE0, POSER, po[0]), ...(po[1] || {}) };
          rita(g, F, P);
          if (o.bara) g.querySelectorAll('image, ellipse, path, .kropp').forEach(e => { if (!o.bara.some(k => e.classList.contains(k))) e.style.display = 'none'; });
          if (o.utan) g.querySelectorAll('image').forEach(e => { if (o.utan.some(k => e.classList.contains(k))) e.style.display = 'none'; });
          if (o.utanSkugga) g.querySelector('.skugga').style.display = 'none'; }`);
        await Promise.all([...d.querySelectorAll('image')].map(e => { const im = new W.Image(); im.src = e.href.baseVal; return im.decode().catch(() => 0); }));
      } else {
        const v = document.createElementNS(NS, 'svg'); v.setAttribute('viewBox', '0 0 1920 1080'); v.style.cssText = 'position:absolute;inset:0;width:1920px;height:1080px'; H.appendChild(v);
        if (l[0] === 'svg') { v.innerHTML = l[1]; continue; }
        const [, fil, x, y, w, o = {}] = l, im = new Image(); im.src = bas + 'assets/rekvisita/' + fil; await im.decode(); const h = w * im.height / im.width;
        v.innerHTML = `${o.skugga === 0 ? '' : `<ellipse cx="${x}" cy="${y - 4}" rx="${w * 0.48}" ry="13" fill="#000" opacity="${o.skugga ?? 0.09}"/>`}${o.klipp ? `<clipPath id="k"><rect x="${x - w / 2}" y="0" width="${w * o.klipp}" height="1080"/></clipPath>` : ''}<image ${o.klipp ? 'clip-path="url(#k)"' : ''} ${o.mork ? `style="filter:brightness(${o.mork})"` : ''} href="${im.src}" x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" transform="rotate(${o.rot || 0} ${(o.nav || [x, y - h / 2]).join(' ')})${o.sy ? ` translate(0 ${y}) scale(1 ${o.sy}) translate(0 ${-y})` : ''}"/>`;
      }
    }
  }, { lager: SCENER[n].lager, bas: BAS });
  await p.waitForTimeout(250); await p.screenshot({ path: `${UT}${n}.jpg`, type: 'jpeg', quality: 90 }); console.log(n);
} };
await Promise.all([1, 2, 3].map(arbeta));   // tre sidor samtidigt
if (!val.length) {
  const N = Object.keys(SCENER), a = await b.newPage({ viewport: { width: 1920, height: Math.ceil(N.length / 3) * 410 } });
  await a.goto(BAS + 'avsnitt/117-raven-och-kaninen-gor-tvartom/grepp/tom.html');
  await a.evaluate(({ N, bas }) => { document.body.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,640px);background:#fff;font:600 24px Fredoka,sans-serif;color:#3a2a22">${N.map(([n, t]) => `<div style="height:410px"><img src="${bas}avsnitt/117-raven-och-kaninen-gor-tvartom/grepp/${n}.jpg" width="632" height="355" style="display:block;margin:4px"><div style="padding:4px 12px">${t}</div></div>`).join('')}</div>`; }, { N: N.map(n => [n, SCENER[n].text]), bas: BAS });
  await a.waitForLoadState('networkidle'); await a.screenshot({ path: UT + 'grepp.jpg', type: 'jpeg', quality: 90 });
}
await b.close(); srv.close();
