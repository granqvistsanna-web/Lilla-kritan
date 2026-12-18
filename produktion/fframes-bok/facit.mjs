// Facit: vad three.js-scenen gör vid många tider, att jämföra Rust-versionen mot.
//   node produktion/fframes-bok/facit.mjs avsnitt/072-kaninen-och-isen-i-boken [--steg 0.5]
// Skriver <avsnitt>/fframes/facit/facit.json. Per tid: kameran, alla mesher/sprites (läge, rotation, skala, syns, opacitet), figurens (f, p) till riggen,
// overlayns SVG (#ov) och KONTAKT. En gång: LJUD, DURATION, TIDER, namnlistan.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = resolve(dirname(fileURLToPath(import.meta.url)), '../..'), A = process.argv.slice(2), AV = A.find(a => !a.startsWith('--'))?.replace(/\/$/, '');
const si = A.indexOf('--steg'), STEG = si >= 0 ? +A[si + 1] : 0.5;
if (!AV) { console.error('node produktion/fframes-bok/facit.mjs avsnitt/NNN-namn [--steg 0.5]'); process.exit(1); }
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(await readFile(fil)); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const T0 = Date.now();
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
// riggens rita(G, f, p) får ett hölje som minns sista (f, p). v2rigg är en global funktion i v2-rigg.js: höljet läggs på filen när den hämtas
await p.route('**/v2-rigg.js', async r => { const res = await r.fetch();
  await r.fulfill({ response: res, body: (await res.text()) + `
;{ const orig = v2rigg; v2rigg = async (...a) => { const L = await orig(...a), rita = L.rita;
  L.rita = (...x) => { window.FACIT_FIG = { f: x[1], p: x[2] }; return rita(...x); }; return L; }; }` }); });
await p.goto(`http://localhost:${server.address().port}/${AV}/scener/boken/index.html?snabb`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready, null, { timeout: 300000 }); await p.evaluate(() => window.ready);
const stat = await p.evaluate(() => ({ LJUD: window.LJUD, DURATION: window.DURATION, TIDER: window.TIDER }));
const tider = await p.evaluate(([steg]) => {
  const ts = new Set(); for (let t = 0; t < window.DURATION - 1e-9; t += steg) ts.add(+t.toFixed(4));
  const samla = o => { if (typeof o === 'number') { if (isFinite(o) && o >= 0 && o < window.DURATION) ts.add(+o.toFixed(4)); } else if (o && typeof o === 'object') Object.values(o).forEach(samla); };
  samla(window.PROV); return [...ts].sort((a, b) => a - b);
}, [STEG]);
const poster = [];
let namn0 = null;
for (const t of tider) {
  const r = await p.evaluate(async t => {
    await window.seek(t);
    const { scen, cam } = window.QA3D, q = x => +x.toFixed(4), rad = [], namn = [];
    scen.updateMatrixWorld(true);
    const V = new cam.position.constructor(), Q = new cam.quaternion.constructor(), S = new cam.position.constructor();
    scen.traverse(o => { if (!(o.isMesh || o.isSprite)) return;
      let syns = true; for (let a = o; a; a = a.parent) if (!a.visible) { syns = false; break; }
      o.matrixWorld.decompose(V, Q, S); const m = Array.isArray(o.material) ? o.material[0] : o.material;
      namn.push(o.name || ''); rad.push([q(V.x), q(V.y), q(V.z), q(Q.x), q(Q.y), q(Q.z), q(Q.w), q(S.x), q(S.y), q(S.z), syns ? 1 : 0, m ? q(m.opacity) : 1]); });
    return { t, kam: { pos: cam.position.toArray().map(q), kvat: cam.quaternion.toArray().map(q), fov: q(cam.fov) }, namn, m: rad,
      fig: window.FACIT_FIG ? JSON.parse(JSON.stringify(window.FACIT_FIG)) : null, ov: document.getElementById('ov').innerHTML, kontakt: window.KONTAKT ? JSON.parse(JSON.stringify(window.KONTAKT)) : null };
  }, t);
  const n = r.namn.join('|'); if (n === namn0) delete r.namn; else namn0 = n;   // namnlistan bara när den ändras
  poster.push(r);
  if (poster.length % 50 === 0) console.log(poster.length, '/', tider.length);
}
const ut = join(ROT, AV, 'fframes/facit'); await mkdir(ut, { recursive: true });
const js = JSON.stringify({ steg: STEG, ...stat, kolumner: ['x', 'y', 'z', 'qx', 'qy', 'qz', 'qw', 'sx', 'sy', 'sz', 'syns', 'opacitet'], tider: poster });
await writeFile(join(ut, 'facit.json'), js);
await writeFile(join(ROT, AV, 'fframes/data/ljud.json'), JSON.stringify(stat.LJUD, null, 0));   // ljudlistan till fframes AudioMap (video.rs)
console.log('facit.json', Math.round(js.length / 1024), 'kB,', poster.length, 'tider,', Math.round((Date.now() - T0) / 1000), 's');
await b.close(); server.close();
