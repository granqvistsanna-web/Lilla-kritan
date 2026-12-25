// Miniatyren i Dinolands mall utan att ändra mallen: node render.mjs [hjältebild.jpg|png] [skala x y] → miniatyr-dinoland.png + miniatyr-utan-text.png, och prov-mobil.png bredvid avsnitt 1
// RAD är raden som ska in i DINO i verktyg/miniatyr-dinoland.html när Sanna sagt ja (då räcker miniatyr-dinoland-render.mjs 3).
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, dirname, extname } from 'node:path'; import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../../..'), T = '/produktion/da2/dinon-gommer-sig/thumbnail/', TYP = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const [kalla = 'flow/flow-original.jpeg', s = 1.1, x = 95, y = -45] = process.argv.slice(2);
const RAD = { id: '3', ut: T, bild: T + 'miniatyr-utan-text.png', titel: ['Dinon', 'gömmer sig'], farg: '#C8364A', ljus: '#F6BCD3', tagg: '#C83B65', kontur: '#6E2245' };
const srv = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, p)); r.writeHead(200, { 'content-type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const O = `http://localhost:${srv.address().port}`, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(O + '/verktyg/miniatyr-dinoland.html'); await p.waitForSelector('body[data-klar]');
const visa = async h => { await p.evaluate(async h => { document.getElementById('ut').innerHTML = h; await Promise.all([...document.querySelectorAll('image')].map(i => { const b = new Image(); b.src = i.getAttribute('href'); return b.decode(); })); }, h); };
await visa(`<svg viewBox="0 0 1280 720" width="1280" height="720"><image href="${T}${kalla}" width="1280" height="720" preserveAspectRatio="xMidYMid slice" transform="translate(${x} ${y}) scale(${s})"/></svg>`); await p.screenshot({ path: join(HAR, 'miniatyr-utan-text.png') });
await visa(await p.evaluate(m => svg(m, 1280), RAD)); await p.screenshot({ path: join(HAR, 'miniatyr-dinoland.png') });
await visa(await p.evaluate(([m]) => [168, 320].map(w => `<div class="rad">${[DINO[0], m].map(r => `<div data-t="${r.id}">${svg(r, w)}</div>`).join('')}</div>`).join(''), [RAD]));
await p.evaluate(() => document.querySelectorAll('[data-t]').forEach(e => { e.style.position = 'relative'; e.insertAdjacentHTML('beforeend', '<b style="position:absolute;right:4px;bottom:4px;background:#000c;color:#fff;font:600 11px sans-serif;padding:1px 4px;border-radius:3px">3:49</b>'); }));
await p.screenshot({ path: join(HAR, 'prov-mobil.png'), clip: { x: 0, y: 0, width: 760, height: 360 } }); await b.close(); srv.close(); console.log('klar');
