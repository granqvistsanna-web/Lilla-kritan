// Hjältebilden till ABC-mixens miniatyr: bokstavsklossar i ABC-rummet. Klossarna klipps ur filmerna med klossar.mjs.
//   [BOKSTAVER=efg UT=produktion/youtube/mix/mix-abc-e-h/thumbnail] node produktion/youtube/mix/mix-abc-a-j/thumbnail/hjalte/hjalte.mjs   (från repots rot) -> ../miniatyr-utan-text.png
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = process.cwd(), HAR = 'produktion/youtube/mix/mix-abc-a-j/thumbnail', L = process.env.BOKSTAVER || 'abc', UT = process.env.UT || HAR;
const T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const s = createServer(async (q, r) => { try { const f = decodeURIComponent(new URL(q.url, 'http://x').pathname); const d = await readFile(join(ROT, f)); r.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }), bas = `http://localhost:${s.address().port}`;
await p.goto(`${bas}/produktion/youtube/alfabet/abc-a-recept-3/index.html`, { waitUntil: 'networkidle' }); await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
await p.addStyleTag({ content: '#bokstav,#klossar,#klosskuggor,#eansikte,#topp{visibility:hidden!important}' });
await p.evaluate(() => window.seek(2.1));
const rum = (await p.screenshot()).toString('base64');
// [kloss, mitten x, nederkant y, sida, vridning]: A, B och C
const rad = (bs, y, s, steg, x0 = 890) => [...bs].map((l, i) => [l, x0 + (i - (bs.length - 1) / 2) * steg, y, s, [-2, 1.5, -1, 2][i]]);
const FIG = [...rad(L.slice(1, 3), 688, 345, 350, 885), ...rad(L[0], 352, 335, 0, 885)];
await p.setViewportSize({ width: 1280, height: 720 });
await p.goto(`${bas}/${HAR}/hjalte/`).catch(() => {});
await p.setContent(`<style>body{margin:0;width:1280px;height:720px;overflow:hidden;background:url(data:image/png;base64,${rum}) 0 0/100% 100%}img,i{position:absolute}
i{height:34px;border-radius:50%;background:rgba(90,60,25,.32);filter:blur(9px)}img{filter:drop-shadow(0 6px 5px rgba(80,50,20,.25))}</style>` + FIG.map(([n, x, y, h, v]) =>
  (y > 650 ? `<i style="left:${x - h * 0.5}px;top:${y - 22}px;width:${h}px"></i>` : '') + `<img src="${bas}/${HAR}/hjalte/kloss-${n}.png" style="left:${x - h / 2}px;top:${y - h}px;height:${h}px;transform:rotate(${v ?? 0}deg)">`).join(''), { waitUntil: 'networkidle' });
await p.screenshot({ path: join(ROT, UT, 'miniatyr-utan-text.png') }); await b.close(); s.close();
