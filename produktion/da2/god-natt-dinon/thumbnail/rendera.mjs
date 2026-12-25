// Miniatyren i Dinolands mall utan att ändra den delade mallen: node thumbnail/rendera.mjs [bild] [ut]   (radens värden står i RAD)
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, resolve } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = import.meta.dirname, ROT = resolve(HAR, '../../../..'), URLBAS = '/produktion/da2/god-natt-dinon/thumbnail/';
const RAD = { id: '6', ut: URLBAS, bild: URLBAS + (process.argv[2] ?? 'miniatyr-utan-text.png'), titel: ['God natt,', 'dinon'], farg: '#C8364A', ljus: '#F6BCD3', tagg: '#C83B65', kontur: '#6E2245', ...JSON.parse(process.env.RAD ?? '{}') };
const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, p)); r.writeHead(200, { 'content-type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(`http://localhost:${s.address().port}/verktyg/miniatyr-dinoland.html`); await p.waitForSelector('body[data-klar]');
await p.evaluate(async m => { document.getElementById('ut').innerHTML = svg(m, 1280); await Promise.all([...document.querySelectorAll('image')].map(i => { const b = new Image(); b.src = i.getAttribute('href'); return b.decode(); })); }, RAD);
await p.screenshot({ path: resolve(HAR, process.argv[3] ?? 'miniatyr-dinoland.png') }); await b.close(); s.close();
