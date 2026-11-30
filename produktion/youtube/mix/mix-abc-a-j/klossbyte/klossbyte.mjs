// Klossbytet i ABC-mixen: en tom kloss i nästa bokstavs färg kommer in och dess yta fyller bilden, sedan backar kameran ut till nästa films första bild.
//   node klossbyte.mjs <filmA> <A:s sista bildtid> <filmB> <B:s första bildtid> <farg> <-1 från vänster | 1 från höger> <ut.mp4> [stillbildtider …]
// Ut: 63 rutor (2,1 s, 30 fps), utan ljud. A rör sig under klossen; B står stilla i sin första bild medan kameran backar (B fortsätter från den bilden).
import { createServer } from 'node:http';
import { readFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { spawn, execFileSync } from 'node:child_process';
import { join, extname, dirname, resolve, relative } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { mkdtempSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../../..');
const [A, utA, B, inB, farg, sida, UT, ...stills] = process.argv.slice(2);
const IN = 1.1, BACK = 1.0, FPS = 30;                 // sekunder: klossen in, kameran ut
const YTA = (process.env.YTA ?? '917,552').split(',').map(Number), ZOOM = 5;                     // mitten på den tomma klossens yta i B:s första bild, och zoomen där ytan (ca 460 px bred) fyller bilden
const tmp = mkdtempSync(join(tmpdir(), 'klossbyte-'));
const ff = (...a) => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...a]);
ff('-ss', utA, '-i', A, '-vf', `fps=${FPS},scale=1920:1080`, '-frames:v', String(IN * FPS), '-q:v', '2', join(tmp, 'a%03d.jpg'));
ff('-ss', inB, '-i', B, '-vf', 'scale=1920:1080:flags=lanczos', '-frames:v', '1', join(tmp, 'b.png'));

const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg' };
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden;width:1920px;height:1080px;background:#f6efe2}img,canvas{position:absolute;inset:0;width:1920px;height:1080px}
#k{filter:drop-shadow(0 26px 22px rgba(90,60,30,.28))}</style><img id="a"><canvas id="k" width="1920" height="1080"></canvas><img id="b" src="/_/b.png">
<script src="/produktion/youtube/alfabet/abc-e/klossar.js"></script>`;
const server = createServer(async (q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (p === '/') return r.writeHead(200, { 'Content-Type': 'text/html' }).end(html);
  try { const d = await readFile(p.startsWith('/_/') ? join(tmp, p.slice(3)) : join(ROT, p)); r.writeHead(200, { 'Content-Type': TYP[extname(p)] ?? 'application/octet-stream' }); r.end(d); }
  catch { r.writeHead(404); r.end(); }
}).listen(0);
const b = await chromium.launch(), s = await b.newPage({ viewport: { width: 1920, height: 1080 } });
s.on('pageerror', e => { console.error('sidfel:', e.message); process.exitCode = 1; });
await s.goto(`http://localhost:${server.address().port}/`, { waitUntil: 'networkidle' });
await s.evaluate(async c => {
  const $ = id => document.getElementById(id), K = await bokstavsklossar($('k'), [{ rund: 0.12, platta: c.farg, klister: true, djup: 0.02 }]);
  const ut = k => 1 - (1 - k) ** 3, mjuk = k => k * k * (3 - 2 * k);
  window.seek = async t => {
    const inn = Math.min(1, t / c.IN), back = Math.max(0, Math.min(1, (t - c.IN) / c.BACK));
    const a = $('a'), src = `/_/a${String(Math.min(c.IN * c.FPS, Math.round(t * c.FPS) + 1)).padStart(3, '0')}.jpg`;
    if (a.getAttribute('src') !== src) { a.src = src; await a.decode(); }
    a.style.transform = `scale(${1 + 0.05 * mjuk(inn)})`;
    // klossen: in från sidan med mjuk inbromsning medan den växer jämnt (logaritmiskt) tills plattan (0,72 av sidan) täcker bilden
    const x = ut(Math.min(1, inn / 0.85)), g = inn ** 1.7, S = 480 * (3300 / 480) ** g;
    K.rita({ klossar: [{ x: 960 + c.sida * 1330 * (1 - x), y: 640 - 100 * g, z: -S / 2, s: S, rx: 0.1 * (1 - g), ry: -c.sida * 0.55 * (1 - x), rz: 0, syns: inn < 1, k: 0, form: 0, tra: 1 }] });
    // kameran backar: samma vilopunkt, ytan i mitten först
    const e = back ** 2 * (3 - 2 * back), z = c.ZOOM ** (1 - e), m = (z - 1) / (c.ZOOM - 1);
    $('b').style.opacity = t < c.IN - 0.1 ? 0 : Math.min(1, (t - c.IN + 0.1) / 0.1);   // de två krämvita ytorna tonar ihop
    $('b').style.transformOrigin = '0 0';
    $('b').style.transform = `translate(${960 * m + c.YTA[0] * (1 - m) - c.YTA[0] * z}px,${540 * m + c.YTA[1] * (1 - m) - c.YTA[1] * z}px) scale(${z})`;
    await new Promise(r => requestAnimationFrame(r));
  };
}, { farg, sida: +sida, IN, BACK, FPS, YTA, ZOOM });
if (stills.length) for (const t of stills) { await s.evaluate(t => seek(t), +t); await s.screenshot({ path: UT.replace(/\.mp4$/, `-${t}.jpg`), type: 'jpeg' }); }
else {
  const f = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', UT], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let n = 0; n < (IN + BACK) * FPS; n++) { await s.evaluate(t => seek(t), n / FPS); f.stdin.write(await s.screenshot({ type: 'jpeg', quality: 95 })); }
  f.stdin.end(); await new Promise(r => f.on('close', r));
}
await b.close(); server.close(); await rm(tmp, { recursive: true });
