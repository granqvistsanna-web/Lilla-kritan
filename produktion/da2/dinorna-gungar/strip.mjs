// node strip.mjs namn "a:b:steg,t,t…" [kolumner] [bredd] [--js uttryck]   (scenen en gång, bilder till st/<namn>.jpg)
import { createServer } from 'node:http'; import { readFile, mkdir, rm } from 'node:fs/promises'; import { execFileSync } from 'node:child_process'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan', TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, p)); r.writeHead(200, { 'Content-Type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const A = process.argv.slice(2), ji = A.indexOf('--js'), js = ji >= 0 ? A.splice(ji, 2)[1] : null;
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 960, height: 540 } }); p.setDefaultTimeout(80000);
p.on('pageerror', e => { console.error('SIDFEL', e.stack); process.exit(1); }); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && console.error('KONSOL', m.text()));
await p.goto(`http://localhost:${s.address().port}/produktion/da2/dinorna-gungar/index.html?snabb&rost${process.env.FRAGA ?? ""}`); await p.waitForFunction(() => window.FILM, null, { polling: 200 }); await p.evaluate(() => window.ready);
if (process.env.TIDER) console.log(JSON.stringify(await p.evaluate(() => window.TIDER)));
if (js) console.log(JSON.stringify(await p.evaluate(x => window.DBG(x), js)));
const jobb = []; for (let i = 0; i < A.length; ) { const n = A[i++], sp = A[i++], k = /^\d+$/.test(A[i] ?? '') ? +A[i++] : 5, w = /^\d+$/.test(A[i] ?? '') ? +A[i++] : 380; jobb.push([n, sp, k, w]); }
for (const [n, sp, k, w] of jobb) { const T = sp.split(',').flatMap(x => { const [a, c, d] = x.split(':').map(Number); if (c === undefined) return [a]; const u = []; for (let t = a; t <= c + 1e-6; t += d) u.push(+t.toFixed(3)); return u; });
  const D = `st/${n}`; await rm(D, { recursive: true, force: true }); await mkdir(D, { recursive: true });
  for (let i = 0; i < T.length; i++) { await p.evaluate(t => window.seek(t), T[i]); await p.screenshot({ path: `${D}/${String(i).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 88 }); }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '5', '-i', `${D}/%03d.jpg`, '-vf', `scale=${w}:-1,tile=${k}x${Math.ceil(T.length / k)}`, '-frames:v', '1', `st/${n}.jpg`]); console.log(n, T.length); }
await b.close(); s.close();
