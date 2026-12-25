// node render.mjs  →  114-miniatyr-a.png och 114-miniatyr-b.png (1280×720)
import { createServer } from 'node:http'; import { readFile, stat } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path';
import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.ttf': 'font/ttf' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, p)); r.writeHead(200, { 'content-type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('response', r => { if (r.status() >= 400) console.log('SAKNAS', r.url()); }); p.on('pageerror', e => console.log('FEL', e.message));
for (const v of ['a', 'b']) {
  await p.goto(`http://localhost:${s.address().port}/avsnitt/114-kaninens-dag/miniatyr/miniatyr-114.html?v=${v}`);
  await p.waitForSelector('body[data-klar]'); await p.waitForLoadState('networkidle');
  const ut = join(HAR, `114-miniatyr-${v}.png`); await p.screenshot({ path: ut }); console.log(ut, Math.round((await stat(ut)).size / 1024), 'kB');
}
await b.close(); s.close();
