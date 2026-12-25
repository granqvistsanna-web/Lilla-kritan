// Raderna och rösterna i en scen på varje språk, ur den laddade sidan: { sv: { langd, rad: [[id, start, längd]], ljud: [[fil, t]] }, en: …, de: …, pl: … }.
// Tiderna är scentid (s). Kör: node produktion/youtube/shorts/sprak/tider.mjs avsnitt/NNN-namn/scener/<scen> ut.json sv de pl
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = process.cwd(), [scen, ut, ...sprak] = process.argv.slice(2), avs = '/' + scen.split('/scener/')[0], res = {};
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)), d = await readFile(f);
  r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const s of sprak) {
  const p = await b.newPage({ viewport: { width: 480, height: 270 } }), x = s === 'sv' ? '' : s; p.setDefaultTimeout(90000);
  p.on('pageerror', e => console.error(scen, s, 'sidfel:', e.message));
  await p.goto(`http://localhost:${server.address().port}/${scen}/index.html${x && '?' + x}`, { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
  res[s] = await p.evaluate(async ([avs, scen, x]) => {
    let rad = null; const g = await fetch(`/${scen}/rader${x && '-' + x}.json`), RM = await import(avs + '/storyboard/rader.mjs').catch(() => null);
    const bok = scen.endsWith('/boken');
    if (bok) rad = (await import('/produktion/three-rum/popupbok/uppslag.js')).rader(RM).RAD.map(r => [r.id, r.s, r.d]);
    else { let a = 0; rad = (g.ok ? (await g.json()).RADER : RM.RADER).filter(r => r.id !== '00').map(r => { const s = a; a += r.d; return [r.id, s, r.d]; }); }
    return { langd: window.DURATION, rad, ljud: (window.LJUD || []).map(l => [l.fil, l.t]) };
  }, [avs, scen, x]);
  await p.close();
}
await writeFile(ut, JSON.stringify(res)); await b.close(); server.close();
for (const s of sprak) { const r = res[s], l = r.rad.at(-1); console.log(scen.split('/')[1].slice(0, 3), s, 'längd', r.langd?.toFixed(2), 'rader', r.rad.length, 'slutar', (l[1] + l[2]).toFixed(2), 'röster', r.ljud.filter(l => l[0].includes('/roster/')).length); }
