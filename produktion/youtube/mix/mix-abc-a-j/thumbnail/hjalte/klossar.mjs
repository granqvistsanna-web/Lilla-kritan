// Klipper ut bokstavsklossarna (med ansikte) ur ABC-filmernas intro, på genomskinlig botten.  BOKSTAVER=efg node …/hjalte/klossar.mjs [tid]  (från repots rot)
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = process.cwd(), UT = join(ROT, 'produktion/youtube/mix/mix-abc-a-j/thumbnail/hjalte'), t = +(process.argv[2] ?? 12);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const s = createServer(async (q, r) => { try { const f = decodeURIComponent(new URL(q.url, 'http://x').pathname); const d = await readFile(join(ROT, f)); r.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch();
for (const l of process.env.BOKSTAVER || 'abc') { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto(`http://localhost:${s.address().port}/produktion/youtube/alfabet/abc-${l}-recept-3/index.html`, { waitUntil: 'networkidle' }); await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
  await p.evaluate(t => window.seek(t), t);
  await p.addStyleTag({ content: 'html,body{background:transparent!important} body *{visibility:hidden!important} #bokstav,#ansikte,#ansikte *,#eansikte,#eansikte *{visibility:visible!important}' });
  const ut = join(UT, `kloss-${l}.png`); await p.screenshot({ path: ut, omitBackground: true });
  execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${ut}'); a.crop(a.getchannel('A').point(lambda v: 255 if v>40 else 0).getbbox()).save('${ut}'); print('${l}', Image.open('${ut}').size)`], { stdio: 'inherit' }); await p.close(); }
await b.close(); s.close();
