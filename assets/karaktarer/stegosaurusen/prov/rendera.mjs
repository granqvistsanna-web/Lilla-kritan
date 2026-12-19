// Gångprovet som film eller kontaktark (canvas, så lk-figurs film.mjs/stills.mjs som tar <svg> passar inte):
//   node assets/karaktarer/stegosaurusen/prov/rendera.mjs film <ut.mp4> [sida]            -> 30 fps, hela LANGD
//   node assets/karaktarer/stegosaurusen/prov/rendera.mjs ark <ut.jpg> [sida] t1 t2 …      -> ett ark, tiden i hörnet, 4 i bredd
// Kör filmen genom bash verktyg/rendera-plats.sh (högst två tunga jobb). sida = prov/gang.html (standard), t.ex. "prov/gang.html?nara=1".
import { createServer } from 'node:http'; import { readFile, mkdir, rm } from 'node:fs/promises';
import { join, extname } from 'node:path'; import { homedir } from 'node:os'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('../../../../', import.meta.url).pathname;
let [lage, ut, sida = 'prov/gang.html', ...ts] = process.argv.slice(2);
if (!/\.html/.test(sida)) { ts.unshift(sida); sida = 'prov/gang.html'; }
const TYP = { '.html': 'text/html', '.png': 'image/png', '.js': 'text/javascript', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto(`http://localhost:${srv.address().port}/assets/karaktarer/stegosaurusen/${sida}`); await p.waitForFunction(() => window.KLAR);
const dir = ut + '.rutor'; await rm(dir, { recursive: true, force: true }); await mkdir(dir);
const cv = await p.$('canvas');
if (lage === 'film') {
  const n = Math.round(await p.evaluate(() => window.LANGD) * 30);
  for (let i = 0; i < n; i++) { await p.evaluate(t => window.render(t), i / 30); await cv.screenshot({ path: `${dir}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 }); }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '30', '-i', `${dir}/%04d.jpg`, '-c:v', 'libx264', '-vf', 'scale=out_range=tv,format=yuv420p', '-crf', '20', '-movflags', '+faststart', ut]);
} else {
  for (const [i, t] of ts.entries()) {
    await p.evaluate(t => { window.render(+t); const c = document.querySelector('canvas').getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
      c.font = '700 72px system-ui'; c.lineWidth = 8; c.strokeStyle = '#000'; c.fillStyle = '#fff'; c.strokeText(t + ' s', 40, 90); c.fillText(t + ' s', 40, 90); }, t);
    await cv.screenshot({ path: `${dir}/${String(i).padStart(3, '0')}.png` }); }
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', `${dir}/%03d.png`, '-vf', `scale=${ts.length === 1 ? 1920 : 640}:-1,tile=${Math.min(4, ts.length)}x${Math.ceil(ts.length / 4)}`, '-frames:v', '1', ut]);
}
await rm(dir, { recursive: true }); await b.close(); srv.close(); console.log('klar', ut);
