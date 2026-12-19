// node vrid-render.mjs [prov …] | still prov t1 t2 … – renderar vrid-prov.html till prov/vrid/<prov>.mp4 (30 bilder/s) och ett kontaktark <prov>-kontakt.jpg
import { join } from 'path'; import { homedir } from 'os'; import { spawn } from 'child_process'; import { mkdirSync } from 'fs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, ut = dir + 'prov/vrid/', FPS = 30; mkdirSync(ut, { recursive: true });
const arg = process.argv.slice(2), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
p.on('pageerror', e => console.error(e)); p.on('console', m => console.log(m.text()));
const kor = (cmd, a) => new Promise(r => spawn(cmd, a, { stdio: 'inherit' }).on('close', r));
async function oppna(prov) { await p.goto('file://' + dir + 'vrid-prov.html?render&prov=' + prov); await p.waitForFunction(() => window.klar); return p.$('#c'); }
if (arg[0] === 'still') { const c = await oppna(arg[1]); for (const t of arg.slice(2)) { await p.evaluate(t => rita(t), +t); await c.screenshot({ path: ut + arg[1] + '-' + t + '.png' }); } }
else {
  await p.goto('file://' + dir + 'vrid-prov.html?render'); await p.waitForFunction(() => window.klar);
  const lista = arg.length ? arg : await p.evaluate(() => PROVEN);
  for (const prov of lista) { const c = await oppna(prov), L = await p.evaluate(() => LANGD), fil = ut + prov + '.mp4';
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', fil], { stdio: ['pipe', 'ignore', 'inherit'] });
    for (let i = 0; i < Math.round(L * FPS); i++) { await p.evaluate(t => rita(t), i / FPS); ff.stdin.write(await c.screenshot({ type: 'jpeg', quality: 92 })); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    const n = Math.ceil(L * 2.5);   // 2,5 bilder/s i kontaktarket, 6 per rad
    await kor('ffmpeg', ['-y', '-loglevel', 'error', '-i', fil, '-vf', `fps=2.5,scale=400:-1,tile=6x${Math.ceil(n / 6)}:padding=4:color=white`, '-frames:v', '1', '-q:v', '3', ut + prov + '-kontakt.jpg']);
    console.log(prov, L + ' s'); }
}
await b.close(); console.log('klar');
