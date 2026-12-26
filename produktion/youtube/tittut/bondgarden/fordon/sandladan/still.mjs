// node produktion/youtube/tittut/bondgarden/fordon/sandladan/still.mjs <utmapp> namn?fråga [namn?fråga …]
// Stillbilder ur sandladan/index.html, t.ex. "a?vy=rad" "b?vy=hel&f=himmel:CFE8F8,gravskopa:4E535C&stall=traktor,-0.52,-0.54,0" -> <utmapp>/a.png, b.png
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan', [UT, ...BILDER] = process.argv.slice(2);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => { try { const f = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), b = await readFile(f); res.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); res.end(b); } catch { res.writeHead(404); res.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const s of BILDER) { const [namn, q] = s.split('?'), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.error(s, 'sidfel:', e.message));
  await p.goto(`http://localhost:${server.address().port}/produktion/youtube/tittut/bondgarden/fordon/sandladan/index.html?${q}`, { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.ready, null, { timeout: 60000 }); await p.waitForTimeout(300); await p.screenshot({ path: `${UT}/${namn}.png` }); await p.close(); }
await b.close(); server.close();
