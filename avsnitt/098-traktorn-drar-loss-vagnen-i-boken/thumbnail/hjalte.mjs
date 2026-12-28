// Hjältebilden till miniatyren ur filmens egen 3D-scen (scener/hagen/): kaninen i traktorn nära, vagnen på släp, bara vägen, kullarna och himlen.
// Scenen ändras inte på disk: servern skickar hagen.js och varlden.js med en egen kamera och utan träd, staket, blommor och moln.
// Bilden speglas, så att traktorn kör mot titeln och vagnen syns till höger.
//   node hjalte.mjs [t] [--prov fil.png]   -> miniatyr-utan-text.png (1280×720)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, dirname, extname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..'), SCEN = '/avsnitt/098-traktorn-drar-loss-vagnen-i-boken/';
const args = process.argv.slice(2), pi = args.indexOf('--prov'), prov = pi < 0 ? null : args.splice(pi, 2)[1], t = +(args[0] ?? 104.3);
// kameran i förhållande till traktorn: [sida, höjd, avstånd], siktpunktens [sida, höjd], brännvidd
const KAM = { x: 0.026, y: 0.35, z: 1.5, my: 0.27, f: 19.5 }, NARMARE = 0.165;   // NARMARE: vagnen flyttas så mycket närmare traktorn (repet följer med), annars hamnar den utanför bilden
const byt = (s, a, b) => { if (!s.includes(a)) throw new Error('hittar inte i scenen: ' + a); return s.replace(a, b); };
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  try { const p = decodeURIComponent(new URL(req.url, 'http://x').pathname); let d = await readFile(join(ROT, p));
    if (p === SCEN + 'scener/hagen/hagen.js') d = byt(d.toString(), 'const k = kameran(i, o);', `const k = { p: v3(TRAKG.position.x + ${KAM.x}, ${KAM.y}, ${KAM.z}), m: v3(TRAKG.position.x + ${KAM.x}, ${KAM.my}, 0.13), f: ${KAM.f} }; O.stada(); for (const m of PUFFAR) m.visible = false;`), d = byt(d, "const vp = plats('vagn', t),", `const vp = plats('vagn', t)?.map((v, i) => i ? v : v + ${NARMARE}),`), d = byt(d, "t > KLICK1 ? 'inline' : 'none'", "'none'");   // leran på nosen göms, den gömmer munnen i mobilstorlek
    if (p === SCEN + 'storyboard/varlden.js') d = byt(d.toString(), 'return { VY, KSKUGGA, fia, liv };', `const stada = () => { SOL.visible = false; for (const { m } of MOLN) m.visible = false; for (const s of SAKER) for (const o of Object.values(s)) if (o?.isObject3D) o.visible = false; };
  return { VY, KSKUGGA, fia: () => { FIA.visible = false; }, liv, stada };`);
    res.writeHead(200, { 'Content-Type': TYP[extname(p)] || 'application/octet-stream' }); res.end(d); }
  catch (e) { if (e.code !== 'ENOENT') console.error(e.message); res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(180000); p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}${SCEN}scener/hagen/index.html`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready); await p.evaluate(t => window.seek(t), t);
const ra = join(tmpdir(), `hjalte-098-${process.pid}.png`), ut = prov || join(HAR, 'miniatyr-utan-text.png'); await p.screenshot({ path: ra });
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', ra, '-vf', 'hflip,scale=1280:720:flags=lanczos', '-frames:v', '1', ut]);
console.log(ut); await b.close(); server.close();
