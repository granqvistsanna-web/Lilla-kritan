// node prov.mjs ark [namn]        → ark.png (alla poser)
// node prov.mjs stor sitta 2.6     → stor-sitta.png (en pose stor)
// node prov.mjs film              → gang.mp4 (står, går, stannar)
// node prov.mjs tata a b          → tata.jpg: kontaktark 6 bilder/s från a till b s i gångfilmen
import { join } from 'path'; import { homedir } from 'os'; import { spawn, execSync } from 'child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, FPS = 30, [lage = 'ark', a1, a2] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
p.on('pageerror', e => console.error(e)); p.on('console', m => { if (!m.text().includes('ERR_FILE_NOT_FOUND')) console.log(m.text()); });
await p.goto('file://' + dir + 'prov.html?render' + (process.env.KOD ? '&kod' : '') + (lage === 'ark' ? '&ark' : lage === 'stor' ? '&stor=' + a1 + '&t=' + a2 + (process.env.EXTRA ? '&extra=' + encodeURIComponent(process.env.EXTRA) : '') : '')); await p.waitForFunction(() => window.klar);
const c = await p.$('#c');
if (lage === 'stor') { await p.evaluate(() => rita(0)); await c.screenshot({ path: dir + 'stor-' + a1 + '.png' }); }
else if (lage === 'ark') { await p.evaluate(() => rita(0)); await c.screenshot({ path: dir + (a1 || 'ark') + '.png' }); }
else if (lage === 'tata') { const tmp = '/tmp/claude-501/bla-tata'; execSync(`rm -rf ${tmp}; mkdir -p ${tmp}`);
  let i = 0; for (let t = +a1; t <= +a2 + 1e-6; t += 1 / 6) { await p.evaluate(t => rita(t), t); await c.screenshot({ path: `${tmp}/${String(i++).padStart(3, '0')}.png`, clip: { x: 300, y: 150, width: 1000, height: 720 } }); }
  execSync(`ffmpeg -y -loglevel error -i ${tmp}/%03d.png -vf "scale=500:-1,tile=6x${Math.ceil(i / 6)}" -frames:v 1 ${dir}tata.jpg`); }
else { const L = await p.evaluate(() => LANGD);
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', dir + 'gang.mp4'], { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let i = 0; i < Math.round(L * FPS); i++) { await p.evaluate(t => rita(t), i / FPS); ff.stdin.write(await c.screenshot({ type: 'png' })); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
await b.close(); console.log('klar');
