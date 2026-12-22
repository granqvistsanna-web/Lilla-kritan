// Läser en Gissa teckningen ur gissa.js i mixläget (?liggande&mix) och skriver data/<ord>.json åt fframes: strecken som
// polylinjer, tiderna, ljudlistan med nivåer och den vita kantens mått. gissa.js är facit; ändras scenen, exportera igen.
//   node exportera.mjs godnatt/harborste godnatt/bok …
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { join, resolve, dirname, basename, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../../..');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try { const d = await readFile(fil); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] ?? 'application/octet-stream' }); res.end(d); }
  catch { console.error('saknas:', req.url); res.writeHead(404); res.end(); }
}).listen(0, '127.0.0.1');
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => { console.error('sidfel:', e.message); process.exitCode = 1; });
for (const ord of process.argv.slice(2)) {
  await p.goto(`http://127.0.0.1:${server.address().port}/produktion/youtube/shorts/gissa/${ord}/index.html?liggande&mix`, { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.ready);
  const data = await p.evaluate(() => {
    const { g, T, VANTA, UT, KRITA_IN, skala } = GISSA, NS = 'http://www.w3.org/2000/svg';
    if (g.mjuk || g.ton || g.bokstav || g.under || g.bild.hjul || g.bild.ben || g.bild.oga || g.liv.typ !== 'gunga' || (g.liv.vatten && g.liv.vatten.typ !== 'kran'))
      throw new Error('fframes-renderaren kan bara liv "gunga" (med eller utan vatten ur en kran) än; se src/lib.rs');
    const polylinje = d => {   // var tredje enhet längs varje drag
      const e = document.createElementNS(NS, 'path'); e.setAttribute('d', d); const L = e.getTotalLength(), n = Math.max(1, Math.ceil(L / 3));
      return Array.from({ length: n + 1 }, (_, i) => { const q = e.getPointAtLength(L * i / n); return [+q.x.toFixed(2), +q.y.toFixed(2)]; });
    };
    seek(T.svar + 1);
    const f = document.querySelector('filter[id^=kant-]'), nr = (e, a) => +e.getAttribute(a), [t1, t2] = f.querySelectorAll('feTurbulence');
    return {
      mitt: g.mitt ?? [603, 950], skala, vanta: VANTA, ut: UT, krita_in: KRITA_IN, slut: DURATION,
      t: { hmm: T.hmm, klar: T.klar, svar: T.svar, saga: T.saga, lat: T.lat, liv: T.liv, ut: T.ut },
      streck: g.streck.map(([id, d, farg, bredd, , k]) => ({ drag: d.match(/M[^M]*/g).map(polylinje), farg, bredd, tid: T[id],
        klipp: k ? g.klippD?.[k] ?? g.streck.find(s => s[0] === k)[1] : null })),
      bild: { fil: g.bild.fil ?? g.bild.sving[0], x: g.bild.x, y: g.bild.y, skala: g.bild.skala, vrid: g.bild.sving?.[1] ?? null },
      gunga: { grad: g.liv.grad ?? 16, period: g.liv.period ?? 1.7 }, vatten: g.liv.vatten ?? null,
      kant: { radie: nr(f.querySelector('feMorphology'), 'radius'), forskj: nr(f.querySelector('feDisplacementMap'), 'scale'),
        vag: nr(t1, 'baseFrequency'), fro: nr(t1, 'seed'), korn: nr(t2, 'baseFrequency') },
      ljud: LJUD.map(({ t, fil, vol, loop = false, langd = null, fade = null, ss = 0 }) => ({ t, fil, vol, loop, langd, fade, ss })),
    };
  });
  await writeFile(join(HAR, 'data', `${basename(ord)}.json`), JSON.stringify(data));
  console.log(ord, `${data.streck.length} streck, ${data.ljud.length} ljud, ${data.slut.toFixed(2)} s`);
}
await b.close(); server.close();
