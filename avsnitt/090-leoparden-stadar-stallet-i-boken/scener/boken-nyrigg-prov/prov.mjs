// Provet gammal/ny rigg, båda versionerna i samma körning (en plats i renderkön):
//   node prov.mjs bilder [tider.txt]   → stills/sida-N.jpg: gammal till vänster, ny till höger. En rad per tid: "40.2" eller "40.2 x y b" (utsnitt i 1920×1080, b = bredd)
//   node prov.mjs film a-b a-b …       → stills/film-<gammal|ny>-<a>.mp4, 1920×1080 30 fps, stumma
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { spawn, execFileSync } from 'node:child_process';
import { join, resolve, extname, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..'), UT = join(HAR, 'stills'), [typ, ...arg] = process.argv.slice(2); await mkdir(UT, { recursive: true });
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)), d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
async function sida(v) { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.setDefaultTimeout(180000);
  p.on('pageerror', e => console.error(v, 'sidfel:', e.message)); p.on('console', m => m.type() === 'error' && console.error(v, 'konsol:', m.text()));
  await p.goto(`http://localhost:${server.address().port}/${HAR.slice(ROT.length + 1)}/index.html?${v}`, { waitUntil: 'networkidle' }); await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready); return p; }
const seek = (p, t) => p.evaluate(t => window.seek(t), t), t0 = Date.now(), V = process.env.BARA ? [process.env.BARA] : ['gammal', 'ny'];   // BARA=ny: bara den ena
if (typ === 'bilder') {
  const rader = (await readFile(arg[0] || join(HAR, 'tider.txt'), 'utf8')).trim().split('\n').map(r => r.trim().split(/\s+/).map(Number));
  await Promise.all(V.map(async v => { const p = await sida(v); for (const [i, [t, x, y, w]] of rader.entries()) { await seek(p, t);
    await p.screenshot({ path: join(UT, `${v}-${i}.jpg`), type: 'jpeg', quality: 90, ...(w ? { clip: { x, y, width: w, height: w * 9 / 16 } } : {}) }); } }));
  const N = 6; for (let s = 0; s * N < rader.length; s++) { const del = rader.slice(s * N, s * N + N), f = del.flatMap((_, i) => V.map(v => join(UT, `${v}-${s * N + i}.jpg`)));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...f.flatMap(x => ['-i', x]), '-filter_complex', f.map((_, i) => `[${i}:v]scale=800:450[v${i}];`).join('') + f.map((_, i) => `[v${i}]`).join('') + `xstack=inputs=${f.length}:layout=${f.map((_, i) => `${i % 2 * 800}_${Math.floor(i / 2) * 450}`).join('|')}`, '-frames:v', '1', join(UT, `sida-${s}.jpg`)]); }
} else await Promise.all(arg.flatMap(a => V.map(async v => { const [f, till] = a.split('-').map(Number), p = await sida(v), n = Math.round((till - f) * 30);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-c:v', 'h264_videotoolbox', '-b:v', '14M', '-pix_fmt', 'yuv420p', join(UT, `film-${v}-${f}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
  await seek(p, f); await p.waitForTimeout(300);
  for (let i = 0; i < n; i++) { await seek(p, f + i / 30); const d = await p.screenshot({ type: 'jpeg', quality: 93 }); ff.stdin.write(d) || await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await p.close(); })));
console.log(`klart på ${((Date.now() - t0) / 1000).toFixed(0)} s`); await b.close(); server.close();
