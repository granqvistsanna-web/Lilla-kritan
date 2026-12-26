// node sikte2d.mjs: räknar ut varje språks --kam ur sikte2d.json (exakta klipptider ur scenens egen kamera) och skriver in dem i klipp.json
import { createServer } from 'node:http'; import { readFile, writeFile, readdir } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = process.cwd(), HAR = 'produktion/youtube/shorts/sprak', SI = JSON.parse(await readFile(`${HAR}/sikte2d.json`)), P = JSON.parse(await readFile(`${HAR}/klipp.json`));
const J = JSON.parse(await readFile(process.argv[2])), KAM = {};   // [{id, l, dir}]
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const s = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)), d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), antal = {};
for (const { id, l, dir } of J) { if (!SI[id]) continue; const r = P[`${id}-${l}`], p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto(`http://localhost:${s.address().port}/${dir}/index.html?${l}`, { waitUntil: 'networkidle' }); await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
  const kam = t => p.evaluate(async t => { await window.seek(t); const k = document.getElementById('kamera').getScreenCTM(); return [k.a, -k.e / k.a]; }, t);
  const hopp = (f, m) => Math.abs(m[0] / f[0] - 1) > 0.04 || Math.abs(m[1] - f[1]) * m[0] > 70;
  const t0 = [r.a]; let f = await kam(r.a), forr = r.a;
  for (let t = r.a + 1 / 15; t < r.b; t += 1 / 15) { const m = await kam(t);
    if (hopp(f, m)) { let lo = forr, hi = t; while (hi - lo > 0.002) { const mi = (lo + hi) / 2; hopp(f, await kam(mi)) ? hi = mi : lo = mi; } t0.push(hi); }
    f = m; forr = t; }
  antal[id] ??= t0.length; if (antal[id] !== t0.length) throw Error(`${id}-${l}: ${t0.length} bilder, väntade ${antal[id]}`);
  t0.push(r.b + 1); const rep = i => r.a + r.srt[i][0] - 0.25;
  KAM[`${id}-${l}`] = SI[id].map(([n, z, X, Y, fr, ti]) => `${(fr != null ? rep(fr) : t0[n]).toFixed(3)}-${(ti != null ? rep(ti) : t0[n + 1]).toFixed(3)}:${z},${X},${Y}`).join(';'); console.log(id, l, KAM[`${id}-${l}`]); await p.close(); }
await b.close(); s.close();
const P2 = JSON.parse(await readFile(`${HAR}/klipp.json`)); for (const [k, v] of Object.entries(KAM)) { P2[k].kam = v; P2[k].fast = ''; } await writeFile(`${HAR}/klipp.json`, JSON.stringify(P2, null, 1)); console.log('klart');
