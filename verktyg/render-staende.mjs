// Stående (1080×1920) bild ur en kodscen för Shorts, utan att röra scenen: sidan ritas i sina vanliga 1920×1080 men i 16/9 upplösning,
// och varje bildruta är ett 9:16-fönster (608 px av scenbredden) som följer figurerna (.kropp, plus kritan när den ryms).
// Klipp i kameran (stort hopp) klipper också fönstret; annars glider det mjukt efter. Bara bild: ljudet tas ur den färdiga filmen.
//   node verktyg/render-staende.mjs <scenmapp> --fran 12.3 --till 45.6 --ut ut.mp4
//   Utan figur i bild följer fönstret kritan, annars står det i mitten (där kameran siktar). --fast 'a-b:x,…' låser det (scentid).
//   --skanna: skriver ut när ingen figur syns, så att man vet var --fast kan behövas.
//   node verktyg/render-staende.mjs <scenmapp> --stills 10 20 30 --ut ark.jpg        (kontaktark, för att kolla fönstret)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { spawn, execFileSync } from 'node:child_process';
import { resolve, join, relative, extname, dirname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), dir = resolve(args.shift());
const flagga = n => { const i = args.indexOf(n); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const fran = +(flagga('--fran') ?? 0), till = +(flagga('--till') ?? 0), ut = (u => u && resolve(u))(flagga('--ut'));
// --fast 'a-b:x,…': fönstrets mitt låst till x (scenens 1920-bredd) mellan a och b (scentid), för bilder utan figur där motivet inte står i mitten
const FIGUR = flagga('--figur') ?? '.kropp';   // väljare för figurerna (016 har ingen .kropp: 'g[filter*=boil]>.kamera>g')
// --kam 'a-b:z,X,Y[>z2,X2,Y2];…': egen stående kamera (scentid, hårda klipp mellan raderna): zoom z med världens punkt X, Y mitt i fönstret, med >
// glider den mjukt dit under raden. Fönstret är 608/z brett i världen. Under zoom 1 ligger plattans botten kvar och himlen speglas uppåt (bara plattor med tom himmel).
const KAM = (flagga('--kam') ?? '').split(';').map(d => d.trim()).filter(Boolean).map(d => { const [tid, v] = d.split(':'), [a, b] = tid.split('-').map(Number), [f, t] = v.split('>').map(k => k.split(',').map(Number)); return { a, b, f, t: t ?? f }; });
const SIDA = flagga('--sida') ?? '';   // tillägg i adressen, t.ex. '?staende' (scener med egen stående kamera)
const REV = flagga('--rev');   // <commit>: sidans .html och .js ur den commiten (en scen som ändrats efter att filmen publicerades), bilder och ljud som de är nu
const FAST = (flagga('--fast') ?? '').split(',').filter(Boolean).map(d => [...d.replace('!', '').split(/[-:]/).map(Number), d.endsWith('!')]);   // x!: klipp dit (ingen glidning)
// --motiv 'a-b:X,…': mellan a och b (scentid) ska punkten X (världens x i #kamera, t.ex. det kritan ritar) synas; figuren tas med när båda ryms
const MOTIV = (flagga('--motiv') ?? '').split(',').filter(Boolean).map(d => d.split(/[-:]/).map(Number));
const skanna = args.includes('--skanna') && !!args.splice(args.indexOf('--skanna'), 1);   // skriv ut tider (scenens) utan figur, 4 per s
const stills = args.includes('--stills') ? args.splice(args.indexOf('--stills')).slice(1).map(Number) : null;
const FPS = 30, B = 1080 * 1080 / 1920, DSF = 1920 / 1080;   // fönstret är 607,5 px brett i scenen, ritat i 1080 px

const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), data = REV && /\.(html|js|json)$/.test(fil) ? execFileSync('git', ['-C', ROT, 'show', `${REV}:${relative(ROT, fil)}`], { maxBuffer: 1e9 }) : await readFile(fil);
    res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(data); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: DSF });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/${relative(ROT, dir)}/index.html${SIDA}`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready);
await p.evaluate(() => window.ready);

// mitten av det som ska synas, i skärmens x (0–1920)
const mal = (X = null) => p.evaluate(([B, FIGUR, X]) => {
  const syns = e => e.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true;
  // bara det som till stor del syns i bild räknas (en figur som sticker in i kanten drar inte iväg fönstret); rutan klipps till bilden
  const ruta = e => { const r = e.getBoundingClientRect(), l = Math.max(0, r.left), h = Math.min(1920, r.right), b = Math.min(1080, r.bottom) - Math.max(0, r.top);
    return r.width > 20 && h - l > Math.max(100, 0.4 * r.width) && b > 0.3 * r.height && syns(e) ? { left: l, right: h } : null; };
  const fig = [...document.querySelectorAll(FIGUR)].map(ruta).filter(r => r && r.right - r.left > 100);
  const k = document.getElementById('krita'), kr = k?.childElementCount ? ruta(k) : null;
  if (X != null) {   // motivet först: punkten (±80 px) alltid i bild, figurerna bara om allt ryms
    const kam = document.getElementById('kamera'), sv = kam.ownerSVGElement, pt = sv.createSVGPoint(); pt.x = X; pt.y = 0;
    const sx = pt.matrixTransform(kam.getScreenCTM()).x; let l = sx - 80, h = sx + 80;
    for (const r of fig) if (Math.max(h, r.right) - Math.min(l, r.left) < B) { l = Math.min(l, r.left); h = Math.max(h, r.right); }
    return (l + h) / 2;
  }
  if (!fig.length) return kr ? (kr.left + kr.right) / 2 : null;
  let l = Math.min(...fig.map(r => r.left)), h = Math.max(...fig.map(r => r.right));
  if (kr && Math.max(h, kr.right) - Math.min(l, kr.left) < B) { l = Math.min(l, kr.left); h = Math.max(h, kr.right); }
  return (l + h) / 2;
}, [B, FIGUR, X]);
// Line boil 2,5 px i den färdiga bilden (Sanna 2026-12-04): fönstret förstoras DSF (1,78) gånger, så värdet blir 2,5 / zoom / DSF varje
// bildruta, med zoomen ur #kamera (eller --kam). Sätts oberoende av scenens eget värde: äldre scener (020–022) har 5/zoom.
// Utan #kamera: scenens värde delat med DSF (ett värde scenen satt känns igen på att det inte är vårt eget senast skrivna).
const boil = kam => p.evaluate(([kam, DSF]) => {
  const d = document.querySelector('#boil feDisplacementMap') ?? document.getElementById('brus')?.nextElementSibling;
  if (!d) return 'ingen boil hittad';
  const s = d.getAttribute('scale'), k = document.getElementById('kamera')?.getScreenCTM();
  if (s !== window.__boilUt) window.__boilIn = +s;
  const z = kam ? 2.5 / window.__boilKam : k ? Math.hypot(k.a, k.b) : null;
  window.__boilUt = String((z ? 2.5 / z : window.__boilIn) / DSF);
  d.setAttribute('scale', window.__boilUt);
  return `boil ${s} → ${window.__boilUt} (zoom ${z?.toFixed(2) ?? '?'})`;
}, [kam, DSF]).then(r => process.env.BOIL_LOGG && console.error(r));
let x = null;
const ruta = async t => {
  await p.evaluate(t => window.seek(t), t);
  const k = KAM.find(k => t >= k.a && t < k.b);
  if (k) await p.evaluate(([z, X, Y]) => {
    const kam = document.getElementById('kamera'), ty = z < 1 ? 1080 - 1080 * z : Math.max(1080 - 1080 * z, Math.min(0, 540 - Y * z));
    kam.setAttribute('transform', `translate(${960 - X * z} ${ty}) scale(${z})`);
    window.__boilKam = 2.5 / z;   // scenens värde för den här zoomen; boil() nedan räknar om det till den färdiga bilden
    const pl = document.querySelector('#platta image'); if (z < 1 && pl) { const s = pl.cloneNode(); s.setAttribute('transform', 'scale(1 -1)'); pl.before(s); }
  }, k.f.map((v, i) => { const u = (t - k.a) / (k.b - k.a); return v + (k.t[i] - v) * u * u * (3 - 2 * u); }));
  await boil(!!k);
  const fast = k ? [0, 0, 960] : FAST.find(([a, b]) => t >= a && t < b), mot = MOTIV.find(([a, b]) => t >= a && t < b);
  const m = fast ? fast[2] : (await mal(mot ? mot[2] : null)) ?? 960;
  if (x == null || fast?.[3] || Math.abs(m - x) > 250) x = m;          // klipp
  else if (Math.abs(m - x) > 30) x += (m - x) * 0.08;     // glid efter, men stå still för andning och kok
  const x0 = Math.max(0, Math.min(1920 - B, x - B / 2));
  return p.screenshot({ type: 'jpeg', quality: 92, clip: { x: x0, y: 0, width: B, height: 1080 } });
};

if (skanna) {
  const tomma = [];
  for (let t = fran; t < till; t += 0.25) { await p.evaluate(t => window.seek(t), t); if ((await mal()) == null) tomma.push(t); }
  const r = []; for (const t of tomma) (r.length && t - r.at(-1)[1] < 0.3) ? r.at(-1)[1] = t : r.push([t, t]);
  console.log(r.map(([a, b]) => `${a.toFixed(2)}–${(b + 0.25).toFixed(2)}`).join(' ') || 'figur hela tiden');
} else if (stills) {
  const filer = [];
  for (const t of stills) { x = null; const f = join(tmpdir(), `staende-${process.pid}-${filer.length}.jpg`); await import('node:fs').then(fs => ruta(t).then(d => fs.writeFileSync(f, d))); filer.push(f); }
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...filer.flatMap(f => ['-i', f]), '-filter_complex',
    filer.map((_, i) => `[${i}:v]scale=270:480[v${i}];`).join('') + filer.map((_, i) => `[v${i}]`).join('') + `hstack=inputs=${filer.length}`, '-frames:v', '1', ut]);
} else {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-i', '-', '-vf', 'scale=1080:1920',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', ut].map(String), { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = Math.round(fran * FPS); f < Math.round(till * FPS); f++) ff.stdin.write(await ruta(f / FPS));
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log(ut);
}
await b.close();
server.close();
