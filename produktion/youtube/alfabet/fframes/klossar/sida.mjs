// Gemensamt för exportera.mjs och jamfor.mjs: repots rot över http och en tom sida med klossar.js.
// klossar.js hämtas orörd men lämnar också ut klossarna och bokstavsritaren (window.__K), så att inget målas om här.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

export const HAR = dirname(fileURLToPath(import.meta.url));
export const ROT = resolve(HAR, '../../../../..');
const TYP = { '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript', '.png': 'image/png', '.json': 'application/json' };

export async function oppna(namn) {
  const server = createServer(async (req, res) => {
    const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (u === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end('<canvas id="c" width="1920" height="1080"></canvas><script src="/produktion/youtube/alfabet/abc-e/klossar.js"></script>'); }
    try { let d = await readFile(join(ROT, u));
      if (u.endsWith('/abc-e/klossar.js')) { const s = String(d), mal = 'return { rita, skarm,';
        if (!s.includes(mal)) throw new Error('klossar.js har ändrats');
        d = s.replace(mal, 'window.__K = { klossar, tjock }; ' + mal); }
      res.writeHead(200, { 'Content-Type': TYP[extname(u)] || 'application/octet-stream' }); res.end(d); }
    catch (e) { console.error(u, e.message); res.writeHead(404); res.end(); }
  }).listen(0);
  const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error('sidfel:', e.message));
  await p.goto(`http://localhost:${server.address().port}/`, { waitUntil: 'networkidle' });
  const def = (await import(join(HAR, 'bokstaver', namn + '.mjs'))).default;
  await p.evaluate(async def => { window.K = await bokstavsklossar(document.getElementById('c'), def); window.DEF = def; }, def);
  return { p, def, stang: async () => { await b.close(); server.close(); } };
}
