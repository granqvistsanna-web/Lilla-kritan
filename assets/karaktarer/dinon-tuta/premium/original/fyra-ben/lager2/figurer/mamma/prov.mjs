// node prov.mjs ark   → prov-rigg/ark.png      node prov.mjs film → prov-rigg/gang.mp4 (+ gang-tat.jpg, 6 bilder/s)
import { join } from 'path'; import { homedir } from 'os'; import { spawn, execSync } from 'child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, FPS = 30, lage = process.argv[2] || 'ark', FIG = process.env.FIG || 'mamma', fq = FIG === 'mamma' ? '' : 'fig=' + FIG + '&', suf = FIG === 'mamma' ? '' : '-' + FIG;
// FIG=syskon1 node prov.mjs ark → samma prov för syskonen (prov-rigg/ark-syskon1.png)
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 2600, height: 1300 } });
p.on('pageerror', e => console.error(e)); p.on('console', m => { if (!m.text().includes('ERR_FILE')) console.log(m.text()); });
await p.goto('file://' + dir + 'prov.html?' + fq + (lage === 'ark' ? 'ark' : '')); await p.waitForFunction(() => window.klar);
const c = await p.$('#c');
if (lage === 'nara') { await p.goto('file://' + dir + 'prov.html?' + fq + 'nara&' + process.argv[3]); await p.waitForFunction(() => window.klar); await (await p.$('#c')).screenshot({ path: dir + 'prov-rigg/nara-' + process.argv[3].replace(/[^a-z0-9.]+/g, '-') + suf + '.png' }); }
else if (lage === 'uttryck') { await p.goto('file://' + dir + 'prov.html?' + fq + 'uttryck'); await p.waitForFunction(() => window.klar); await (await p.$('#c')).screenshot({ path: dir + 'prov-rigg/uttryck' + suf + '.png' }); }
else if (lage === 'ark') await c.screenshot({ path: dir + 'prov-rigg/ark' + suf + '.png' });
else { const L = await p.evaluate(() => LANGD), ut = dir + 'prov-rigg/gang.mp4';
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-loglevel', 'error', ut], { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let i = 0; i < Math.round(L * FPS); i++) { await p.evaluate(t => rita(t), i / FPS); ff.stdin.write(await c.screenshot({ type: 'png' })); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  execSync(`ffmpeg -y -loglevel error -i ${ut} -vf "fps=6,scale=480:-1,tile=6x7" -frames:v 1 ${dir}prov-rigg/gang-tat.jpg`); }
await b.close(); console.log('klar');
