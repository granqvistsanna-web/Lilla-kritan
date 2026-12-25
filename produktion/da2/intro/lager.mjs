// Dinorna till introts varianter som PNG med alfa, 30 bilder/s: lager/rosa/000.png … och lager/flyg/000.png …, samt lager/data.json (ankaret i bilden, bildpunkter per meter, gångfarten).
//   bash verktyg/rendera-plats.sh node produktion/da2/intro/lager.mjs [prov] [g]      g: bara lagren till variant G (lager/flyg-g och lager/troll), F:s rörs inte. prov: tolv bilder per figur som kontaktark (lager/prov-rosa.jpg, lager/prov-flyg.jpg)
import { createServer } from 'node:http'; import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'; import { execFileSync } from 'node:child_process'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..'), SIDA = '/produktion/da2/dinon-sitter-fast/bas.html', PROV = process.argv.includes('prov'), G = process.argv.includes('g'), B = 900;
const ANTAL = G ? { 'flyg-g': 192, troll: 93 } : { rosa: 96, flyg: 192 };   // rosa syns till ca 2,8 s, flygdinon tills titeln åkt upp ur bild (6,25 s)
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const byt = (s, a, b) => { if (!s.includes(a)) throw new Error('hittar inte i bas.html: ' + a); return s.replace(a, () => b); };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname); let d = await readFile(join(ROT, p));
  if (p === SIDA) d = byt(byt(d.toString(), 'preserveDrawingBuffer: true', 'preserveDrawingBuffer: true, alpha: true'), '/*FILM*/', await readFile(join(HAR, 'lager.js'), 'utf8'));   // filen på disk rörs inte
  r.writeHead(200, { 'Content-Type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch (e) { r.writeHead(e.code === 'ENOENT' ? 404 : 500); r.end(String(e.message)); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), DATA = join(HAR, 'lager/data.json'), data = { ...JSON.parse(await readFile(DATA, 'utf8').catch(() => '{}')), fps: 30 };
await Promise.all(Object.entries(ANTAL).map(async ([vem, antal]) => { const p = await b.newPage({ viewport: { width: B, height: B } }); p.setDefaultTimeout(120000); p.on('pageerror', e => { console.error('SIDFEL', e.message); process.exit(1); });
  await p.goto(`http://localhost:${s.address().port}${SIDA}?vem=${vem}`); await p.waitForFunction(() => window.KLAR, null, { polling: 300 });
  const mapp = join(HAR, 'lager', PROV ? '.prov-' + vem : vem); await rm(mapp, { recursive: true, force: true }); await mkdir(mapp, { recursive: true });
  for (let i = 0; i < (PROV ? 12 : antal); i++) { const [url, a, vag] = await p.evaluate(([v, t]) => [window.LAGER_BILD(v, t), window.ANKARE, window.VAG], [vem, PROV ? i * 3 / 30 : i / 30]); await writeFile(join(mapp, String(i).padStart(3, '0') + '.png'), Buffer.from(url.split(',')[1], 'base64')); if (!i) data[vem] = { ankare: a.slice(0, 2), pxm: a[2], ...(vag && { vag: [], banpxm: 300 }) }; if (vag) data[vem].vag.push(vag.map(v => +v.toFixed(2))); }
  if (vem === 'rosa') data.rosa.fart = await p.evaluate(() => window.GANGFART);
  if (PROV) { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', `color=0xF6BCD3:s=${B}x${B}`, '-i', join(mapp, '%03d.png'), '-filter_complex', '[0][1]overlay=shortest=1,scale=450:-1,tile=4x3', '-frames:v', '1', join(HAR, 'lager', `prov-${vem}.jpg`)]); await rm(mapp, { recursive: true }); } }));
if (!PROV) await writeFile(DATA, JSON.stringify(data)); console.log(JSON.stringify(data)); await b.close(); s.close();
