// Bokstavsmärket (verktyg/klistermarke.js) som genomskinliga PNG-rutor åt pussel-prov.py: märket faller in, landar vid t0 = 0,2 s,
// bokstaven ritas och märket gungar lugnt. Kör: node produktion/youtube/pussel/bokstav-marke.mjs <bokstav> <d px> <sekunder> <utmapp>
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const [B, D, SEK, UT] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5]];
const EGNA = { J: { drag: ['M22 14 L88 14', 'M66 14 L66 98 C66 132 22 136 16 104'], mitt: 52 } };   // bokstäver som MARKE_BOKSTAVER saknar
const RUTA = Math.round(D * 1.7), FPS = 30;
const server = createServer(async (req, res) => { try { const f = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  res.writeHead(200, { 'Content-Type': extname(f) === '.js' ? 'text/javascript' : 'text/html' }); res.end(await readFile(f)); } catch { res.writeHead(404); res.end(); } }).listen(0);
await mkdir(UT, { recursive: true });
const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: RUTA, height: RUTA } });
await pg.goto(`http://localhost:${server.address().port}/verktyg/prov/klistermarke-prov.html?t=0`);
await pg.evaluate(([R]) => { document.documentElement.style.background = document.body.style.background = 'transparent';
  document.body.innerHTML = `<svg id="s" viewBox="0 0 ${R} ${R}" style="width:${R}px;height:${R}px;display:block"><g id="ov"></g></svg>`; }, [RUTA]);
const opt = EGNA[B] ? { ...EGNA[B] } : { bokstav: B };
for (let f = 0; f < Math.round(SEK * FPS); f++) {
  await pg.evaluate(([t, R, d, o]) => { document.getElementById('ov').innerHTML = klistermarke(t, { x: R / 2, y: R / 2, d, t0: 0.2, tilt: 4, ...o }); },
    [f / FPS, RUTA, D, opt]);
  await pg.locator('#s').screenshot({ path: join(UT, `${String(f).padStart(4, '0')}.png`), omitBackground: true });
}
await b.close(); server.close();
console.log(UT, Math.round(SEK * FPS), 'rutor');
