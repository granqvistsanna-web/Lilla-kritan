// node produktion/youtube/mix/mix-9/thumbnail/hjalte/bild.mjs → ../miniatyr-utan-text.png (1280×720)
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../../../../..'), T = { '.html': 'text/html', '.png': 'image/png' };
const s = createServer(async (q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  try { const d = await readFile(join(ROT, u)); r.writeHead(200, { 'content-type': T[extname(u)] }); r.end(d); } catch { console.error('saknas', u); r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(`http://localhost:${s.address().port}${HAR.slice(ROT.length - (ROT.endsWith('/') ? 1 : 0))}/index.html`, { waitUntil: 'networkidle' });
await p.screenshot({ path: join(HAR, '../miniatyr-utan-text.png') }); await b.close(); s.close();
