// Djuren som genomskinliga PNG ur sina riggsidor (assets/karaktarer/<mapp>/premium/uttryck.html ?bara=<uttryck>&pose=<pose>), 1920×1080.
//   node verktyg/figur-png.mjs <utmapp> <pose> <uttryck> <mapp> [<mapp> …]   t.ex. node verktyg/figur-png.mjs /tmp/djur neutral glad raven-rut kaninen-kanel
// Gjord 2026-12-04 för det engelska bilderboksintrot (skiss-en/). Beskär med PIL (alfa > 40) om bara figuren behövs.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('..', import.meta.url).pathname.replace(/\/$/, ''), UT = process.argv[2], POSE = process.argv[3] || 'neutral', UTR = process.argv[4] || 'glad';
const DJUR = process.argv.slice(5);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mjs': 'text/javascript' };
const server = createServer(async (req, res) => { try { const f = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), d = await readFile(f); res.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); res.end(d); } catch { res.writeHead(404); res.end(); } }).listen(0);
const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
for (const d of DJUR) {
  await pg.goto(`http://localhost:${server.address().port}/assets/karaktarer/${d}/premium/uttryck.html?bara=${UTR}&pose=${POSE}`);
  await pg.waitForTimeout(1500);
  const ok = await pg.evaluate(() => { window.stilla = true; return typeof render === 'function'; });
  await pg.evaluate(() => { document.body.style.background = 'transparent'; document.body.style.display = 'block';
    const s = document.querySelector('svg'); s.style.width = '1920px'; s.querySelector(':scope > rect')?.remove(); document.getElementById('etiketter')?.remove();
    render(2); document.getElementById('brus')?.setAttribute('seed', 3); });
  await pg.waitForTimeout(400);
  await pg.screenshot({ path: `${UT}/${d}.png`, omitBackground: true, clip: { x: 0, y: 0, width: 1920, height: 1080 } });
  console.log(d, ok);
}
await b.close(); server.close();
