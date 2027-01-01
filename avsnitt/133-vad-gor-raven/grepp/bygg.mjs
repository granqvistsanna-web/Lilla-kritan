// Grind 2 för 133: stillbilder på greppen, ur riggsidorna (uttryck.html) och sakernas urklipp. Samma sätt som 117:s grepp/bygg.mjs, plus väggen och kamerans zoom.
//   node avsnitt/133-vad-gor-raven/grepp/bygg.mjs [--farg plommon|bla|rosa] [bild …]   -> <bild>.jpg och, utan namn, grepp.jpg (arket)
// Lager bakifrån: ['sak', fil, mitt-x, botten-y, bredd, {rot, skugga}] · ['fig', figur, x, y, skala, uttryck, pose, {utan, bara, utanSkugga}] · ['svg', markup]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
import { SCENER, MARKEN } from './scener.mjs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('../../../', import.meta.url).pathname, UT = new URL('./', import.meta.url).pathname, HAR = 'avsnitt/133-vad-gor-raven/grepp/';
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^.*raven-rut\/premium\/cut[^/]*(?=\/rut-ear-[lr]\.png$)/, '/avsnitt/133-vad-gor-raven/fframes/oron/tunn'));   // rävens hela öron, ../fframes/oron.py
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const BAS = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), arg = process.argv.slice(2), fi = arg.indexOf('--farg'), farg = fi < 0 ? 'plommon' : arg.splice(fi, 2)[1];
const marken = arg.includes('--marken');   // -> ../fframes/marke-<n>.png, genomskinliga (kör ../fframes/bygg-media.py efteråt)
const namn = marken ? MARKEN.map(m => m[0]) : arg.length ? arg : Object.keys(SCENER).filter(n => !n.startsWith('m-')), ko = [...namn], fil = n => farg === 'plommon' ? n : `${n}-${farg}`;
const arbeta = async () => { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.error('sidfel:', e.message));
  p.on('response', r => { if (r.status() === 404 && !r.url().endsWith('favicon.ico')) console.error('saknas:', r.url()); });
  for (let n; (n = ko.shift());) {
    await p.goto(BAS + HAR + 'tom.html');
    await p.evaluate(async ({ s, bas, vagg, hex, marken }) => {
      const [cx, z] = s.kam || [960, 1], H = document.createElement('div'); document.body.appendChild(H);
      H.style.cssText = `position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;transform:translate(${960 - cx * z}px,${930 - 930 * z}px) scale(${z})`;   // golvet ligger kvar på 930
      const yta = 'position:absolute;left:-1920px;top:-1080px;width:5760px;height:2160px;border:0', VB = '-1920 -1080 5760 2160';
      const svg = m => { const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('viewBox', VB); v.style.cssText = yta; v.innerHTML = m; H.appendChild(v); return v; };
      if (marken) document.documentElement.style.background = document.body.style.background = 'transparent'; else svg(`<rect x="-1920" y="-1080" width="5760" height="700" fill="${hex}"/>` + [-2940, -340, 2260].map(x => `<image href="${vagg}" x="${x}" y="-436" width="2600"/>`).join(''));
      for (const l of s.lager) {
        if (l[0] === 'svg') { svg(l[1]); continue; }
        if (l[0] === 'fig') {
          const [, fig, x, y, sk, f, po, o = {}] = l, i = document.createElement('iframe'); i.style.cssText = yta + ';background:transparent';
          i.src = `${bas}assets/karaktarer/${fig}/premium/uttryck.html`; H.appendChild(i); await new Promise(r => i.onload = r);
          const W = i.contentWindow, d = W.document; W.stilla = true; await new Promise(r => W.setTimeout(r, 150));
          d.documentElement.style.background = d.body.style.background = 'transparent';
          d.querySelectorAll('svg > rect').forEach(e => e.remove()); ['scen', 'forgrund', 'etiketter', 'figurer'].forEach(k => { const e = d.getElementById(k); if (e) e.innerHTML = ''; }); d.getElementById('kamera').removeAttribute('transform');
          d.getElementById('figurer').setAttribute('filter', 'none'); d.body.style.cssText += ';margin:0;padding:0;overflow:hidden';
          const S = d.querySelector('svg'); S.setAttribute('viewBox', VB); S.style.cssText = 'position:absolute;left:0;top:0;width:5760px;height:2160px;max-width:none;max-height:none;margin:0;background:transparent';
          W.__a = [x, y, sk, f, po, o];
          W.eval(`{ const [x, y, s, f, po, o] = window.__a, g = figur(x, y, s), F = { ...param(f[0]), ...(f[1] || {}) }, P = { ...fyll(POSE0, POSER, po[0]), ...(po[1] || {}) };
            rita(g, F, P);
            if (o.utan) g.querySelectorAll('image').forEach(e => { if (o.utan.some(k => e.classList.contains(k))) e.style.display = 'none'; });
            if (o.bara) { g.querySelectorAll('image').forEach(e => { if (!o.bara.some(k => e.classList.contains(k))) e.style.display = 'none'; }); g.querySelector('.drag').style.display = 'none'; }
            if (o.utanSkugga) g.querySelector('.skugga').style.display = 'none'; }`);
          await Promise.all([...d.querySelectorAll('image')].map(e => { const im = new W.Image(); im.src = e.href.baseVal; return im.decode().catch(() => 0); }));
        } else {
          const [, fil, x, y, w, o = {}] = l, im = new Image(); im.src = bas + 'assets/rekvisita/' + fil; await im.decode(); const h = w * im.height / im.width;
          svg(`${o.skugga === 0 ? '' : `<ellipse cx="${x}" cy="${y - 4}" rx="${w * 0.48}" ry="13" fill="#000" opacity=".09"/>`}<image href="${im.src}" x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" transform="rotate(${o.rot || 0} ${x} ${y - h / 2})"/>`);
        }
      }
    }, { s: SCENER[n], bas: BAS, vagg: `${BAS}${HAR}media/vagg-${farg}.png`, hex: { plommon: '#94597F', bla: '#5A93C0', rosa: '#D88A9E' }[farg], marken });
    await p.waitForTimeout(300);
    if (marken) { const i = MARKEN.findIndex(m => m[0] === n), [, x, y, w] = MARKEN[i]; await p.setViewportSize({ width: 1920, height: 1300 }); await p.screenshot({ path: `${ROT}avsnitt/133-vad-gor-raven/fframes/marke-${i + 1}.png`, omitBackground: true, clip: { x: x - w / 2, y: y - w / 2, width: w, height: w } }); continue; }
    await p.screenshot({ path: `${UT}${fil(n)}.jpg`, type: 'jpeg', quality: 88 }); console.log(fil(n));
  } };
await Promise.all([1, 2, 3].map(arbeta));
if (!arg.length) {
  const a = await b.newPage({ viewport: { width: 1920, height: Math.ceil(namn.length / 3) * 410 } }); await a.goto(BAS + HAR + 'tom.html');
  await a.evaluate(N => { document.body.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,640px);background:#fff;font:600 24px Fredoka,sans-serif;color:#3a2a22">${N.map(([n, t]) => `<div style="height:410px"><img src="${n}.jpg" width="632" height="355" style="display:block;margin:4px"><div style="padding:4px 12px">${t}</div></div>`).join('')}</div>`; }, namn.map(n => [fil(n), SCENER[n].text]));
  await a.waitForLoadState('networkidle'); await a.screenshot({ path: `${UT}${fil('grepp')}.jpg`, type: 'jpeg', quality: 90 });
}
await b.close(); srv.close();
