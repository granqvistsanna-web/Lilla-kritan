// Renderar hjältebilderna (1280 × 720, utan text) till thumbnail/:  node render.mjs  (eller  node render.mjs a|b)
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path';
import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../../..'), bara = process.argv[2];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpeg': 'image/jpeg' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, p));
  r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => console.error(String(e)));
for (const v of ['a', 'b'].filter(v => !bara || v === bara)) {
  await p.goto(`http://localhost:${s.address().port}/avsnitt/113-borsta-tanderna-i-tva-minuter/thumbnail/hjalte/index.html${v === 'b' ? '?b' : ''}`);
  await p.waitForSelector('body[data-klar]'); await p.waitForLoadState('networkidle');
  await p.screenshot({ path: join(HAR, '..', `miniatyr-utan-text${v === 'b' ? '-b' : ''}.png`) });
}
await b.close(); s.close();
