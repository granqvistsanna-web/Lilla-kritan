// node prov-render.mjs ark              → prov/ark.png (alla poser)
// node prov-render.mjs film ga [s]      → prov/ga.mp4 (+ prov/ga-6fps.jpg, täta bilder)
// node prov-render.mjs still pose t     → prov/pose-t.png
import { join } from 'path'; import { homedir } from 'os'; import { spawn, execSync } from 'child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, [lage = 'ark', pose = 'ga', arg = '4'] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1000, height: 760 } });
p.on('pageerror', e => console.error(e));
await p.goto('file://' + dir + 'prov.html'); await p.waitForFunction(() => window.klar);
const c = await p.$('#c'), sh = async (po, t, f) => { await p.evaluate(([a, b]) => rita(a, b, 0.92), [po, t]); await c.screenshot({ path: f }); };
if (lage === 'ark') {
  const P = [['sta', 1.4], ['ga', 1.6], ['hoppa', 1.0], ['fnissa', 1.0], ['sitta', 2.6], ['plocka', 1.2], ['ata', 0.6], ['huka', 0], ['sova', 5]];
  for (const [po, t] of P) await sh(po, t, dir + `prov/a-${po}.png`);
  execSync(`ffmpeg -y -loglevel error ${P.map(([po]) => `-i ${dir}prov/a-${po}.png`).join(' ')} -filter_complex "${P.map((_, i) => `[${i}]scale=500:-1[v${i}]`).join(';')};${P.map((_, i) => `[v${i}]`).join('')}xstack=inputs=${P.length}:layout=0_0|w0_0|w0+w1_0|0_h0|w0_h0|w0+w1_h0|0_h0+h1|w0_h0+h1|w0+w1_h0+h1" ${dir}prov/ark.png`);
} else if (lage === 'still') await sh(pose, +arg, dir + `prov/${pose}-${arg}.png`);
else { const L = +arg, FPS = 30, ut = dir + `prov/${pose}.mp4`;
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', ut], { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let i = 0; i < L * FPS; i++) { await p.evaluate(([a, t]) => rita(a, t, 1.05), [pose, i / FPS]); ff.stdin.write(await c.screenshot({ type: 'png' })); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  execSync(`ffmpeg -y -loglevel error -i ${ut} -vf "fps=6,scale=333:-1,tile=6x${Math.ceil(L)}" -frames:v 1 ${dir}prov/${pose}-6fps.jpg`); }
await b.close(); console.log('klar');
