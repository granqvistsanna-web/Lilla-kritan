// node familj-render.mjs film [fråga]            → familj.mp4 (eller familj-<pose>.mp4 med fråga "pose=sitta")
// node familj-render.mjs still <fråga> t1 t2 …   → prov/familj-<fråga>-<t>.png   (fråga: "ark", "pose=sitta", "" = gångfilmen)
// node familj-render.mjs kontroll                → fötterna: sulans lutning och glapp mot marken per figur och rörelse (ska vara 0)
import { join } from 'path'; import { homedir } from 'os'; import { spawn } from 'child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, FPS = 30, [lage = 'film', fraga = '', ...tider] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1600, height: 900 } });   // omfärgningen läser lagrens pixlar, och det tillåter file:// bara med flaggan
p.on('pageerror', e => console.error(e)); p.on('console', m => { if (!m.text().includes('ERR_FILE_NOT_FOUND')) console.log(m.text()); });   // saknade egna lager är väntat (hjältens används)
await p.goto('file://' + dir + 'familj.html?render' + (fraga ? '&' + fraga : '')); await p.waitForFunction(() => window.klar);
const c = await p.$('#c'), namn = fraga.replace(/^pose=/, '').replace(/[^a-zA-Z0-9]+/g, '-');
if (lage === 'kontroll') { const r = await p.evaluate(() => fotkoll()), fel = r.filter(x => x.lutning > 0.2 || x.glapp > 1 || x.under > 1);
  console.log(`${r.length} kombinationer (figur × rörelse), störst lutning ${Math.max(...r.map(x => x.lutning))}°, störst glapp ${Math.max(...r.map(x => x.glapp))} px, djupast under marken ${Math.max(...r.map(x => x.under))} px`);
  console.log(fel.length ? fel.map(x => JSON.stringify(x)).join('\n') : 'fötterna: plana och på marken i alla rörelser'); }
else if (lage === 'still') { for (const t of tider.length ? tider : ['0']) { await p.evaluate(t => rita(t), +t); await c.screenshot({ path: dir + 'prov/familj-' + (namn || 'gang') + '-' + t + '.png' }); } }
else { const L = await p.evaluate(() => LANGD);
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', dir + (namn ? 'familj-' + namn + '.mp4' : 'familj.mp4')], { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let i = 0; i < Math.round(L * FPS); i++) { await p.evaluate(t => rita(t), i / FPS); ff.stdin.write(await c.screenshot({ type: 'png' })); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
await b.close(); console.log('klar');
