// Prov i rörelse: papperskorn på sakerna i 074 bilen (inte på bakgrunden), stilla på pappret. Ljusa delar (vita kanten) får nästan inget korn.
//   node korn-film.mjs <från> <till> <ut.mp4> [--utan]   (--utan: samma bit utan korn, för jämförelse)
//   KORN_SCEN=<scenens index.html> KORN_SAKER=<css för sakernas grupper> KORN_LJUD=<ljudfil, scenens t = filens t>: en annan scen (standard 074 bilen)
//   KORN_FREQ (lägre = större korn), KORN_OKT, KORN_K (styrka)
import { createServer } from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan', [fran, till, ut] = [+process.argv[2], +process.argv[3], process.argv[4]];
const utan = process.argv.includes('--utan'), FPS = 30, BILDER = join(tmpdir(), 'korn-film-' + process.pid);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/${process.env.KORN_SCEN ?? 'avsnitt/074-a-till-o/scener/bilen/index.html'}`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
const FREQ = process.env.KORN_FREQ ?? '0.8', OKT = process.env.KORN_OKT ?? '2', K = +(process.env.KORN_K ?? 0.8);   // korn: storlek (lägre = större korn), lager, styrka
const SAKER = process.env.KORN_SAKER ?? '#vag > g[filter], #kulle > g[filter]';
if (!utan) await p.evaluate(({ FREQ, OKT, K, SAKER }) => {
  const NS = 'http://www.w3.org/2000/svg', defs = document.querySelector('defs'); let n = 0;
  // brus i soft-light kring 0,5 (färgen ändras inte), ljusa delar (krämvitt, vitt) nästan utan korn
  const korn = el => { const id = 'korn' + n++, f = document.createElementNS(NS, 'filter');
    f.id = id; f.setAttribute('x', '-40%'); f.setAttribute('y', '-40%'); f.setAttribute('width', '180%'); f.setAttribute('height', '180%');
    f.setAttribute('color-interpolation-filters', 'sRGB');
    f.innerHTML = `<feTurbulence type="fractalNoise" baseFrequency="${FREQ}" numOctaves="${OKT}" seed="${7 + n * 13}" result="n"/>
      <feColorMatrix in="n" type="matrix" values="${K} 0 0 0 ${0.5 - K / 2}  ${K} 0 0 0 ${0.5 - K / 2}  ${K} 0 0 0 ${0.5 - K / 2}  0 0 0 0 1" result="gra"/>
      <feBlend in="gra" in2="SourceGraphic" mode="soft-light" result="b"/>
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.66 -1.3 -0.24 0 2.2" result="mork"/>
      <feComposite in="b" in2="mork" operator="in" result="bm"/>
      <feComposite in="bm" in2="SourceGraphic" operator="over" result="ihop"/>
      <feComposite in="ihop" in2="SourceGraphic" operator="in"/>`;
    defs.append(f);
    el.setAttribute('filter', `url(#${id})`); };
  // Kornet ligger UTANPÅ line boil (en grupp runt varje boil-grupp), så det står still på pappret: boilen darrar formen,
  // inte kornet. (Inuti saken flyttade boilen kornet 2,5 px 6 gånger/s, så det skimrade.) Bakgrunden får inget korn.
  [...document.querySelectorAll(SAKER)].forEach(bg => {
    const g = document.createElementNS(NS, 'g'); bg.replaceWith(g); g.append(bg); korn(g); });
}, { FREQ, OKT, K, SAKER });
await mkdir(BILDER, { recursive: true });
const N = Math.round((till - fran) * FPS);
for (let i = 0; i < N; i++) { await p.evaluate(t => window.seek(t), fran + i / FPS); await p.screenshot({ path: join(BILDER, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 95 }); }
await b.close(); server.close();
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', FPS, '-i', join(BILDER, '%05d.jpg'), '-ss', fran, '-t', till - fran, '-i', join(ROT, process.env.KORN_LJUD ?? 'avsnitt/074-a-till-o/sang.m4a'),
  '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', ut]);
await rm(BILDER, { recursive: true });
console.log(ut);
