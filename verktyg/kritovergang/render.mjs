// Kritövergångarna (2,1 s, 63 bilder, klippet på bild 27; öppningen får rörelseoskärpa: åtta delbilder per bild) som film med alfa: bilder/<typ>-<farg>[-h].mov (qtrle). Inte PNG-följd: ffmpeg 9 tappade bildrutor när den lades över.
// node render.mjs a-f28d3c b-4fae4a-h c-000000
import { homedir } from 'os'; import { join, dirname } from 'path'; import { fileURLToPath } from 'url'; import { mkdirSync, rmSync } from 'fs';
import { execFileSync } from 'child_process'; import { createServer } from 'http'; import { readFile, writeFile } from 'fs/promises';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../..'), D = 2.1, FPS = 30;
const typ = { html: 'text/html', png: 'image/png', js: 'text/javascript', json: 'application/json' };
const server = createServer(async (q, s) => { try { const p = join(ROT, decodeURIComponent(q.url.split('?')[0]));
  s.writeHead(200, { 'content-type': typ[p.split('.').pop()] ?? 'application/octet-stream' }); s.end(await readFile(p)); }
  catch { s.writeHead(404); s.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }), q = await b.newPage();
for (const farg of process.argv.slice(2)) {
  await p.goto(`http://127.0.0.1:${server.address().port}/verktyg/kritovergang/index.html?typ=${farg[0]}&farg=${farg.slice(2, 8)}&hall=${farg.slice(9)}`);
  await p.evaluate(() => window.ready);
  const ut = join(HAR, 'bilder', farg); rmSync(ut, { recursive: true, force: true }); mkdirSync(ut, { recursive: true });
  const n = Math.round(D * FPS);
  for (let f = 0; f < n; f++) {
    const delar = f < 29 ? 1 : 8, bilder = [];
    for (let d = 0; d < delar; d++) { await p.evaluate(a => window.seek(a[0], a[1]), [(f + d * 0.07) / FPS, f]);
      bilder.push((await p.screenshot({ omitBackground: true, ...(delar === 1 ? { path: join(ut, String(f).padStart(4, '0') + '.png') } : {}) })).toString('base64')); }
    if (delar > 1) {   // medelvärde i förmultiplicerad alfa
      const png = await q.evaluate(async bs => { const c = Object.assign(document.createElement('canvas'), { width: 1920, height: 1080 }), x = c.getContext('2d', { willReadFrequently: true }), S = new Float32Array(1920 * 1080 * 4);
        for (const b of bs) { const im = new Image(); im.src = 'data:image/png;base64,' + b; await im.decode(); x.clearRect(0, 0, 1920, 1080); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, 1920, 1080).data;
          for (let i = 0; i < d.length; i += 4) { const a = d[i + 3]; S[i] += d[i] * a; S[i + 1] += d[i + 1] * a; S[i + 2] += d[i + 2] * a; S[i + 3] += a; } }
        const o = x.createImageData(1920, 1080); for (let i = 0; i < S.length; i += 4) { const a = S[i + 3] || 1; o.data[i] = S[i] / a; o.data[i + 1] = S[i + 1] / a; o.data[i + 2] = S[i + 2] / a; o.data[i + 3] = S[i + 3] / bs.length; }
        x.putImageData(o, 0, 0); return c.toDataURL().split(',')[1]; }, bilder);
      await writeFile(join(ut, String(f).padStart(4, '0') + '.png'), Buffer.from(png, 'base64'));
    }
  }
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', join(ut, '%04d.png'), '-c:v', 'qtrle', '-pix_fmt', 'argb', ut + '.mov']); rmSync(ut, { recursive: true });
  console.log(ut + '.mov', n);
}
await b.close(); server.close();
