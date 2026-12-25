// node render.mjs  →  hjältarna algen-vinkar.png och algen-glad.png ur riggen, sedan 115-miniatyr-a.png och 115-miniatyr-b.png (1280×720)
// Hjältarna klipps som i verktyg/figur-klipp.mjs, men bara bakgrunden tas bort: där försvinner också klippen kring älgens knän, och därmed armarna och benen.
import { createServer } from 'node:http'; import { readFile, stat } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path';
import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.ttf': 'font/ttf', '.json': 'application/json' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, p)); r.writeHead(200, { 'content-type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const bas = `http://localhost:${s.address().port}`, b = await chromium.launch();
const POSE = { 'algen-vinkar': { armar: [4, 92], luta: -1, boj: -2 }, 'algen-glad': { armar: [6, -14], luta: 1, boj: 3 } };
const f = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
for (const [namn, pose] of Object.entries(POSE)) {
  await f.goto(`${bas}/assets/karaktarer/algen-ella/premium/uttryck.html?bara=glad&pose=lutaV`);
  await f.evaluate(p => { for (const k of Object.keys(POSER.lutaV)) delete POSER.lutaV[k]; Object.assign(POSER.lutaV, p); document.querySelector('rect[fill="#f6efe3"]').remove(); }, pose);
  await f.addStyleTag({ content: 'html,body,svg{background:transparent!important} #etiketter,ellipse[class*=skugga],[id*=skugga]{display:none}' });
  await f.waitForTimeout(2000);   // uttrycket är helt framme 1,2–2,8 s
  const ut = join(HAR, namn + '.png'); await f.screenshot({ path: ut, omitBackground: true });
  execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${ut}'); a.crop(a.getbbox()).save('${ut}')`]);
}
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('response', r => { if (r.status() >= 400) console.log('SAKNAS', r.url()); }); p.on('pageerror', e => console.log('FEL', e.message));
for (const v of ['a', 'b']) {
  await p.goto(`${bas}/avsnitt/115-algens-vecka/thumbnail/index.html?v=${v}`);
  await p.waitForSelector('body[data-klar]'); await p.waitForLoadState('networkidle');
  const ut = join(HAR, `115-miniatyr-${v}.png`); await p.screenshot({ path: ut }); console.log(ut, Math.round((await stat(ut)).size / 1024), 'kB');
}
await b.close(); s.close();
