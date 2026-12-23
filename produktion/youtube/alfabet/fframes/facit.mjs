// Facit: vad JS-scenen (recept 3) gör, att jämföra Rust-motorn mot. Sidan är oförändrad: en liten krok läggs in när den hämtas.
//   node facit.mjs abc-q-recept-3 [--steg 0.5]            -> prov/<scen>/facit.json: tal var 0,5 s, delarnas starter, LJUD
//   node facit.mjs abc-q-recept-3 --bild 3 7.5 12 [--dolj quokka,quetzal]   -> prov/<scen>/js/<t>.png, figurerna dolda
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..'), A = process.argv.slice(2), SCEN = A.shift();
const flagga = (n, r) => { const i = A.indexOf(n); return i < 0 ? r : A.splice(i, 2)[1]; };
const STEG = +flagga('--steg', 0.5), DOLJ = flagga('--dolj', '').split(',').filter(Boolean), bi = A.indexOf('--bild'), BILD = bi < 0 ? null : A.slice(bi + 1).map(Number);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), d = await readFile(fil); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(d); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
// Kroken: delarnas starter (t vid rubrikerna) och FACIT(t), talen efter rita(t)
const KROK = `
window.FACIT = t => { rita(t); const a = (e, ...n) => n.map(k => +e.getAttribute(k)), syns = e => e.style.display !== 'none';
  return { t, kam: kamLage(t), kloss: KLOSSAR.map(X => klossO(X, t)),
    sak: Object.fromEntries(Object.values(SAKER).map(s => [s.namn, { m: s.o.getAttribute('transform'), syns: syns(s.o), rit: +(s.kg.style.opacity || 1), b: +s.b.getAttribute('opacity'), fyll: +s.fyll.getAttribute('r'),
      liv: s.liv.getAttribute('transform') || '', vagga: s.kg.getAttribute('transform') || '', mark: s.mark.map(e => a(e, 'cx', 'cy', 'rx', 'ry', 'opacity')) }])),
    krita: { syns: syns(kritaG), p: kritan(t).slice(0, 2), v: kritVinkel(t) + kSvarV(t) }, klosskrita: klossKrita(t)?.((u, v) => KB.skarm(0, u, v)) ?? null,
    ansikte: syns(ansG) ? { oga: aOgon.map(([e]) => a(e, 'cx', 'cy', 'rx', 'ry')), mun: syns(aMun) ? aMun.getAttribute('d') : aSmil.getAttribute('d') } : null,
    kula: syns(kulaG) ? kulaG.getAttribute('transform') : null, fdans: fdSvg.style.display !== 'none' ? { clip: fdSvg.style.clipPath, fig: fdFig.map(F => syns(F.g) ? F.g.getAttribute('transform') : null) } : null }; };
window.DOLJ = n => { for (const k of n) { const s = SAKER[k], css = e => e.style.visibility = 'hidden'; css(s.o); s.mark.forEach(css);
  VAN.forEach((x, i) => x === s && css(vanPlats[i])); } };
rita(0);
if (render) return;`;
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.route(`**/${SCEN}/index.html`, async r => { const res = await r.fetch();
  await r.fulfill({ response: res, body: (await res.text()).replace('rita(0);\nif (render) return;', KROK).replace(/^\/\/ ([1-8])\. .*$/gm, (m, n) => `${m}\n;{ const T_ = (() => { try { return t; } catch { return 0; } })(); ((window.DELAR ??= {})['${n}'] ??= []).push(T_); }`) }); });
await p.goto(`http://localhost:${server.address().port}/produktion/youtube/alfabet/${SCEN}/index.html`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready, null, { timeout: 120000 });
const ut = join(HAR, 'prov', SCEN);
if (BILD) {
  await mkdir(join(ut, 'js'), { recursive: true }); await p.evaluate(n => window.DOLJ(n), DOLJ);
  for (const t of BILD.sort((x, y) => x - y)) { await p.evaluate(t => window.seek(t), t); await p.screenshot({ path: join(ut, 'js', `${t.toFixed(2)}.png`) }); }
  console.log(BILD.length, 'bilder i', join(ut, 'js'));
} else {
  const d = await p.evaluate(steg => { const tider = []; for (let t = 0; t < window.DURATION; t += steg) tider.push(window.FACIT(+t.toFixed(4)));
    return { DURATION: window.DURATION, DELAR: window.DELAR, TIDER: window.TIDER, LJUD: window.LJUD, tider }; }, STEG);
  await mkdir(ut, { recursive: true }); await writeFile(join(ut, 'facit.json'), JSON.stringify(d));
  console.log(join(ut, 'facit.json'), d.tider.length, 'tider,', d.DURATION.toFixed(2), 's', JSON.stringify(d.DELAR), JSON.stringify(d.TIDER));
}
await b.close(); server.close();
