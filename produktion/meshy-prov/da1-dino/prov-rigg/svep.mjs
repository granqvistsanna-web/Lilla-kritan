// Riggtestets kontaktark och mätvärden (DA-1-hjälten, 2026-12-20).
//   node svep.mjs [svep …] [--fil ../dino4-rigg.glb] [--konturdjup 0.03] [--ut ark]
// För varje svep: 9 vinklar (−max … +max) i profil, trekvart och framifrån, närbild → <ut>/<svep>.jpg (3 rader × 9),
// och mätvärden var max/8 i trekvart → <ut>/matt.json. Kör genom bash verktyg/rendera-plats.sh.
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve, join, relative, extname, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf(n); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const VARDEN = opt('--varden'), VYER = (opt('--vyer') || '0,1,2').split(',').map(Number), BARA_ARK = !!VARDEN;
const FIL = opt('--fil'), KD = opt('--konturdjup'), UT = resolve(HAR, opt('--ut') || 'ark');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };
const server = createServer(async (req, res) => { try { const f = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); res.end(await readFile(f)); } catch { res.writeHead(404); res.end(); } }).listen(0);
const bas = `http://localhost:${server.address().port}/${relative(ROT, HAR)}/index.html?${[FIL && `fil=${FIL}`, KD && `konturdjup=${KD}`].filter(Boolean).join('&')}`;
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.on('pageerror', e => console.error('sidfel:', e.message)); p.on('console', m => m.type() === 'error' && console.error('konsol:', m.text()));
const oppna = async (svep, vy) => { await p.goto(`${bas}&svep=${svep}&vy=${vy}&nara&t=0`, { waitUntil: 'networkidle' }); await p.waitForFunction(() => window.ready, null, { timeout: 120000 }); };
await oppna('huvud-nick', 1);
const SVEP = await p.evaluate(() => window.SVEP), namn = args.length ? args : Object.keys(SVEP);
await mkdir(UT, { recursive: true }); const tmp = join(UT, '_tmp'); await mkdir(tmp, { recursive: true });
const MATT = JSON.parse(await readFile(join(UT, 'matt.json'), 'utf8').catch(() => '{}'));
for (const s of namn) {
  const { max, kombo } = SVEP[s], varden = kombo ? [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1].map(v => v * max) : [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(k => k * max / 4);
  if (VARDEN) varden.splice(0, 9, ...VARDEN.split(',').map(Number));
  const filer = [];
  for (const vy of VYER) { await oppna(s, vy);
    for (const v of varden) { await p.evaluate(([s, v]) => window.bild(s, v, false), [s, v]); const f = join(tmp, `${vy}-${filer.length}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 80 }); filer.push(f); } }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...filer.flatMap(f => ['-i', f]), '-filter_complex', `xstack=inputs=${filer.length}:layout=${filer.map((_, i) => `${(i % varden.length) * 960}_${Math.floor(i / varden.length) * 540}`).join('|')},scale=${480 * varden.length}:-1`, '-q:v', '4', join(UT, VARDEN ? `${s}_${VARDEN}.jpg` : `${s}.jpg`)]);
  if (!BARA_ARK) { await oppna(s, 1); MATT[s] = [];
  const fin = kombo ? Array.from({ length: 9 }, (_, i) => i / 8 * max) : Array.from({ length: 17 }, (_, i) => (i - 8) / 8 * max);
  for (const v of fin) MATT[s].push({ v: +v.toFixed(3), ...await p.evaluate(([s, v]) => window.bild(s, v, true), [s, v]) });
  await writeFile(join(UT, 'matt.json'), JSON.stringify(MATT));
  console.log(s, MATT[s].map(m => `${m.v}:${m.veck}/${m.genom}/${m.glid.oga}/${m.mage}`).join(' ')); }
}
await rm(tmp, { recursive: true }); await b.close(); server.close();
