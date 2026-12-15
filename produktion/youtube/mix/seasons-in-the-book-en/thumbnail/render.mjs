import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, dirname, extname } from 'node:path'; import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = join(dirname(fileURLToPath(import.meta.url)), '../../../../..');
const T = { '.html': 'text/html', '.png': 'image/png' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname); r.writeHead(200, { 'content-type': T[extname(p)] || 'x' }); r.end(await readFile(join(ROT, p))); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(`http://localhost:${s.address().port}/produktion/youtube/mix/seasons-in-the-book-en/thumbnail/miniatyr.html`); await p.waitForSelector('body[data-klar]'); await p.waitForTimeout(300);
await p.screenshot({ path: join(ROT, 'produktion/youtube/mix/seasons-in-the-book-en/thumbnail/miniatyr-bok-en.png') }); await b.close(); s.close();
