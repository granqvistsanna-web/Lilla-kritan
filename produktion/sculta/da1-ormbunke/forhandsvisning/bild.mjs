// Tar förhandsbilderna: node bild.mjs kit ut.png  |  node bild.mjs falt ut.png
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, resolve, extname, dirname, relative } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..');
const [lage, ut] = process.argv.slice(2);
const TYP = { '.html': 'text/html', '.png': 'image/png', '.glb': 'model/gltf-binary' };
const server = createServer(async (req, res) => {
  try { const f = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); const d = await readFile(f); res.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); res.end(d); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('console', m => console.log(m.text())); p.on('pageerror', e => console.error(e));
await p.goto(`http://localhost:${server.address().port}/${relative(ROT, HAR)}/index.html?${lage}`);
await p.waitForFunction(() => window.klar, null, { timeout: 120000 });
if (lage === 'falt') console.log(JSON.stringify(await p.evaluate(() => window.PLANTOR)));
await p.locator('canvas').screenshot({ path: resolve(ut) });
await b.close(); server.close();
