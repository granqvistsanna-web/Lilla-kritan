// node poser-render.mjs [film [sova]|still t1 t2 …] – renderar poser.html till poser.mp4 (30 bilder/s) eller stillbilder
import { join } from 'path'; import { homedir } from 'os'; import { spawn } from 'child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, FPS = 30, [lage = 'film', ...tider] = process.argv.slice(2), sekv = lage === 'film' && tider[0] ? tider[0] : '';
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
p.on('pageerror', e => console.error(e)); p.on('console', m => console.log(m.text()));
await p.goto('file://' + dir + 'poser.html?render' + (sekv ? '&sekv=' + sekv : '')); await p.waitForFunction(() => window.klar);
const c = await p.$('#c');
if (lage === 'still') { for (const t of tider) { await p.evaluate(t => rita(t), +t); await c.screenshot({ path: dir + 'prov/still-' + t + '.png' }); } }
else { const L = await p.evaluate(() => LANGD);
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', dir + (sekv ? 'poser-' + sekv + '.mp4' : 'poser.mp4')], { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let i = 0; i < Math.round(L * FPS); i++) { await p.evaluate(t => rita(t), i / FPS); ff.stdin.write(await c.screenshot({ type: 'png' })); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
await b.close(); console.log('klar');
