// node skarm.mjs → a.png b.png c.png (1280×720) av index.html?v=…, serverat från repots rot
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../../..');
const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.js': 'text/javascript' };
const server = createServer(async (req, res) => {
  try { const p = decodeURIComponent(new URL(req.url, 'http://x').pathname); const d = await readFile(join(ROT, p));
    res.writeHead(200, { 'content-type': TYP[extname(p)] || 'application/octet-stream' }); res.end(d); } catch { res.writeHead(404); res.end(); }
}).listen(0);
const bas = `http://localhost:${server.address().port}/${HAR.slice(ROT.length + 1)}/enkel.html`;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
for (const v of '123') { await p.goto(`${bas}?v=${v}`); await p.waitForSelector('body[data-klar]'); await p.waitForTimeout(300); await p.screenshot({ path: join(HAR, `e${v}.png`) }); }
await b.close(); server.close();
