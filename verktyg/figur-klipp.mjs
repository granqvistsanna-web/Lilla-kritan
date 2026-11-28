// Klipper ut en v2-figur (glad, armarna upp) ur dess uttryck.html, på genomskinlig botten, för miniatyrer:
//   node verktyg/figur-klipp.mjs <karaktärsmapp, t.ex. grodan-gurra> <ut.png> [uttryck] [pose]   (standard jatteglad, hurra)
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = join(dirname(fileURLToPath(import.meta.url)), '..'), [fig, ut, u = 'jatteglad', po = 'hurra'] = process.argv.slice(2);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname); const d = await readFile(join(ROT, p));
  r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
await p.goto(`http://localhost:${s.address().port}/assets/karaktarer/${fig}/premium/uttryck.html?bara=${u}&pose=${po}`); await p.waitForTimeout(2000);   // uttrycket är helt framme 1,2–2,8 s
await p.addStyleTag({ content: 'html,body,svg{background:transparent!important} #etiketter{display:none}' });
await p.evaluate(() => document.querySelectorAll('rect').forEach(r => { if (+r.getAttribute('width') >= 1900 || r.getAttribute('width') === '100%') r.remove(); }));
await p.screenshot({ path: ut, omitBackground: true }); await b.close(); s.close();
execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${ut}'); a.crop(a.getbbox()).save('${ut}')`]);
console.log(ut);
