// Mäter den stående kameran (?short) i böckernas shorts utan att rita: hopp på en enda ruta som inte är ett klipp (2026-12-26).
//   node mat-kamera.mjs jobb.json [--fix]     jobb: [{ id, dir, lang, a, b }]; --fix provar rättningen av sikta() utan att ändra filen
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, resolve, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = resolve(import.meta.dirname, '../../../..'), FIX = process.argv.includes('--fix'), LAG = process.argv.includes('--lagen') && process.argv[process.argv.indexOf('--lagen') + 1], ALLA = {}, jobb = JSON.parse(await readFile(process.argv[2]));
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const GAMMAL = "const v = VYER[Math.max(0, VYER.findLastIndex(w => w.t <= t))], dir = cam.getWorldDirection(v3()), d = v.mal.clone().sub(cam.position).dot(dir);\n    cam.position.addScaledVector(v3().setFromMatrixColumn";
const byt = (s, a, b) => { if (!s.includes(a)) throw new Error('hittar inte: ' + a.slice(0, 60)); return s.replace(a, () => b); };
const server = createServer(async (q, r) => { try { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); let d = await readFile(join(ROT, u));
  if (u.endsWith('/popupbok/uppslag.js')) { let s = String(d);
    if (FIX) s = byt(s, GAMMAL, GAMMAL.replace('const v = VYER[Math.max(0, VYER.findLastIndex(w => w.t <= t))]', 'const v = API.aktiv(t)'));
    if (FIX) s = byt(byt(s, 'return { VY, VYER, platser, vy, glid, P0,', 'const API = { VY, VYER, platser, vy, glid, P0,'), 'return r; } } : pk2; } };', 'return r; } } : pk2; } }; return API;');
    s = byt(s, 'return IRIS ? { ...pk2,', 'window.KAMMAT = { cam, VYER, rita: pk2.rita, aktiv: t => this.aktiv(t) }; return IRIS ? { ...pk2,'); d = s; }
  r.writeHead(200, { 'Content-Type': TYP[extname(u)] || 'application/octet-stream' }); r.end(d); } catch (e) { if (/hittar/.test(e.message)) console.error(e.message); r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const j of jobb) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.setDefaultTimeout(120000);
  try {
    await p.goto(`http://localhost:${server.address().port}/${j.dir}/index.html?${[j.lang === 'sv' ? '' : j.lang, 'short'].filter(Boolean).join('&')}`); await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
    const r = await p.evaluate(async ({ a, b }) => {
      const { cam, VYER, rita, aktiv } = window.KAMMAT, L = [], n0 = Math.round(a * 30), n1 = Math.round(b * 30);
      for (let n = n0; n < n1; n++) await rita(n / 30, async () => { cam.updateMatrixWorld(); L.push({ t: n / 30, M: aktiv(n / 30).mal.clone(), V: cam.matrixWorld.clone().invert(), P: cam.projectionMatrix.clone() }); });
      const pr = (q, l) => { const v = q.clone().applyMatrix4(l.V), z = -v.z; return [v.x / z * l.P.elements[0] * 540, v.y / z * l.P.elements[5] * 960, l.P.elements[5] / z]; };
      const H = []; for (let i = 1; i < L.length; i++) { const A = pr(L[i - 1].M, L[i - 1]), B = pr(L[i - 1].M, L[i]); H.push({ t: L[i].t, x: B[0] - A[0], y: B[1] - A[1], px: Math.hypot(A[0] - B[0], A[1] - B[1]), s: (B[2] / A[2] - 1) * 100, sk: Math.abs(B[2] / A[2] - 1) * 100 }); }
      const klipp = VYER.filter((v, i) => v.rorelse !== 'glid' && VYER[i - 1]?.rorelse !== 'glid').map(v => v.t), nk = t => klipp.some(k => k > t - 1 / 30 - 1e-6 && k <= t + 1e-6);
      // knyck: rutans rörelse mot båda grannarnas (farten ändras tvärt fram och tillbaka), i px och i procent storlek
      const ut = []; H.forEach((h, i) => { if (nk(h.t)) return; const g = [H[i - 1], H[i + 1]].filter(x => x && !nk(x.t)); if (!g.length) return;
        const kp = Math.min(...g.map(x => Math.hypot(h.x - x.x, h.y - x.y))), ks = Math.min(...g.map(x => Math.abs(h.s - x.s))); if (kp > 6 || ks > 0.8) ut.push([+(h.t - a).toFixed(2), +kp.toFixed(1), +ks.toFixed(2)]); });
            const kl = H.filter(h => nk(h.t)).map(h => `${(h.t - a).toFixed(2)} s: ${h.px.toFixed(0)} px, ${h.sk.toFixed(1)} %`); const lagen = L.map(l => { const w = l.V.clone().invert().elements; return [w[12], w[13], w[14], w[8], w[9], w[10], l.P.elements[5]].map(v => +v.toFixed(6)); }); return { lagen, rutor: L.length, klipp: kl.length, kl, ut };
    }, j);
    ALLA[`${j.id}-${j.lang}`] = r.lagen;
    console.log(`${j.id}-${j.lang}`.padEnd(10), `${r.rutor} rutor, ${r.klipp} klipp |`, r.ut.map(([t, px, sk]) => `${t} s: ${px} px, ${sk} %`).join('; ') || 'inget hopp', process.env.KLIPP ? '  KLIPP ' + r.kl.join('; ') : '');
  } catch (e) { console.log(`${j.id}-${j.lang} FEL`, e.message.slice(0, 200)); }
  await p.close();
}
if (LAG) await (await import('node:fs/promises')).writeFile(LAG, JSON.stringify(ALLA));
await b.close(); server.close();
