// node rendera.mjs remsa|film [1,2,3]   remsa: bildkarta 4 bilder/s till st/remsa-N.jpg   film: skiss-N.mp4 (960 × 540, 30 bilder/s, med jingeln)
import { createServer } from 'node:http'; import { readFile, mkdir, rm } from 'node:fs/promises'; import { execFileSync } from 'node:child_process'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = dirname(fileURLToPath(import.meta.url)), TYP = { '.json': 'application/json', '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.m4a': 'audio/mp4' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, p)); r.writeHead(200, { 'Content-Type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const [lage = 'remsa', vilka = '1,2,3'] = process.argv.slice(2), FPS = lage === 'film' ? 30 : 4, INFO = { 4: [6.8, 'dino-jingel-b.m4a'] };
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.on('pageerror', e => { console.error('SIDFEL', e.stack); process.exit(1); });
for (const n of vilka.split(',')) { const [LANGD, JINGEL] = INFO[n] ?? [5.4, 'dino-jingel-c.m4a'];
  await p.goto(`http://localhost:${s.address().port}/index.html?ren&t=0&v=${n}`); await p.waitForFunction(() => window.klar); await p.waitForLoadState('networkidle');
  const D = join(ROT, 'st', lage + n); await rm(D, { recursive: true, force: true }); await mkdir(D, { recursive: true }); const N = Math.round(LANGD * FPS);
  for (let i = 0; i < N; i++) { await p.evaluate(t => window.seek(t), i / FPS); await p.screenshot({ path: `${D}/${String(i).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 90 }); }
  if (lage === 'film') execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '30', '-i', `${D}/%03d.jpg`, '-i', join(ROT, JINGEL), '-t', String(LANGD), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-af', `afade=t=out:st=${LANGD - 0.5}:d=0.5`, join(ROT, `skiss-${n}.mp4`)]);
  else execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '4', '-i', `${D}/%03d.jpg`, '-vf', 'scale=480:-1,tile=6x4', '-frames:v', '1', join(ROT, 'st', `remsa-${n}.jpg`)]);
  console.log(lage, n, N);
}
await b.close(); s.close();
