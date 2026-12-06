// Stillbilder och korta klipp med textur som följer saken.
//   node prov.mjs bild <scen: bilen|tand> <variant|original> <ut.png> <t>
//   node prov.mjs film <scen> <variant|original> <ut.mp4> <från> <till>
import { createServer } from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan', HAR = dirname(fileURLToPath(import.meta.url));
// mal: [css, e] där e = sakens enheter per px i bild (ungefär), så att texturen blir lika stor i bild på alla saker
const SCEN = {
  bilen: { html: 'avsnitt/074-a-till-o/scener/bilen/index.html', ljud: 'avsnitt/074-a-till-o/sang.m4a', mal: [['#vfarg .fyll, #vfarg .prick, #kfarg .fyll, #kfarg .prick', 0.33]] },
  tand: { html: 'avsnitt/049-kaninen-gar-till-tandlakaren/scener/mottagningen/index.html', ljud: 'avsnitt/049-kaninen-gar-till-tandlakaren/scener/mottagningen/mottagningen.mp4',
    mal: (process.env.TAND_MAL ?? '#figurer .kanel|#figurer .figuren > *|.stolbild').split('|').map(c => [c, +(process.env.TAND_E ?? 1)]) },
};
const [lage, scen, variant, ut, a, b_] = process.argv.slice(2), S = SCEN[scen], v = variant === 'original' ? null : variant;
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/${S.html}`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
await p.addScriptTag({ path: join(HAR, 'textur.js') });
const ga = t => p.evaluate(({ t, v, mal }) => { window.seek(t); window.lkTextur(v, mal); }, { t, v, mal: S.mal });
if (lage === 'bild') { await ga(+a); await p.screenshot({ path: ut }); }
else { const FPS = 30, fran = +a, till = +b_, B = join(tmpdir(), 'tx-film-' + process.pid); await mkdir(B, { recursive: true });
  for (let i = 0; i < Math.round((till - fran) * FPS); i++) { await ga(fran + i / FPS); await p.screenshot({ path: join(B, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 95 }); }
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', FPS, '-i', join(B, '%05d.jpg'), '-ss', fran, '-t', till - fran, '-i', join(ROT, S.ljud), '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', ut]);
  await rm(B, { recursive: true }); }
await br.close(); server.close(); console.log(ut);
