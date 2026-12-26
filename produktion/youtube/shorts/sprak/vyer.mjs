// alla kamerans bilder (klipp) i scenerna, per språk; med stillbilder (linjal i världens x) för engelskan: node vyer.mjs jobb.json ut.json
// jobb.json: vyer-jobb.json (id, l, dir, a, b ur klipp.json). Ur bilderna väljs fönstren i sikte2d.json.
import { createServer } from 'node:http'; import { readFile, writeFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = process.cwd(), J = JSON.parse(await readFile(process.argv[2])), UT = {}, M = dirname(process.argv[3]);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const s = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)), d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch();
for (const j of J) { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto(`http://localhost:${s.address().port}/${j.dir}/index.html?${j.l}`, { waitUntil: 'networkidle' }); await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
  const kam = t => p.evaluate(async t => { await window.seek(t); const k = document.getElementById('kamera').getScreenCTM(); return [k.a, k.e, k.f]; }, t);
  const v = []; let f = null;
  for (let n = Math.ceil(j.a * 30); n < j.b * 30; n += 2) { const m = await kam(n / 30), X = -m[1] / m[0];
    if (!f || Math.abs(m[0] / f[0] - 1) > 0.04 || Math.abs(X - f[1]) * m[0] > 70) v.push({ t: +(n / 30).toFixed(2), z: +m[0].toFixed(2), X: Math.round(X), X2: Math.round(X + 1920 / m[0]) });
    f = [m[0], X]; }
  UT[`${j.id}-${j.l}`] = v; await writeFile(process.argv[3], JSON.stringify(UT)); console.log(j.id, j.l, v.length);
  if (j.l === 'en') for (let i = 0; i < v.length; i++) for (const [k, d] of [['a', .45], ['b', .9]]) { const t = v[i].t + d * ((v[i + 1]?.t ?? j.b) - v[i].t), m = await kam(t);
    await p.evaluate(([m, tx]) => { document.getElementById('linjal')?.remove(); const d = document.createElement('div'); d.id = 'linjal'; d.style.cssText = 'position:fixed;inset:0;z-index:99999;font:bold 30px sans-serif;color:#fff;text-shadow:0 0 4px #000,0 0 4px #000'; let h = `<b style="position:absolute;left:8px;top:40px;font-size:44px">${tx}</b>`;
      for (let X = 0; X <= 1920; X += 100) { const x = X * m[0] + m[1]; if (x > 0 && x < 1920) h += `<i style="position:absolute;left:${x}px;top:0;height:1080px;border-left:2px solid #fff8">${X}</i>`; } d.innerHTML = h; document.body.append(d); }, [m, `${j.id} bild ${i} t ${t.toFixed(1)}`]);
    await p.screenshot({ path: join(M, `vy-${j.id}-${String(i).padStart(2, 0)}${k}.jpg`), type: 'jpeg', quality: 70 }); await p.evaluate(() => document.getElementById('linjal').remove()); }
  await p.close(); }
await b.close(); s.close(); console.log('klart');
