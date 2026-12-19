// Flygprovet som film: node rendera.mjs [ut.mp4] [sekunder] [fråga]   (standard ../prov/flygodlan-flyg.mp4, en loop = 14 s, 30 fps)
// Kör genom bash verktyg/rendera-plats.sh (högst två tunga jobb på datorn).
import { join } from 'path'; import { homedir } from 'os'; import { spawn } from 'child_process'; import { mkdirSync } from 'fs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, ut = process.argv[2] || join(dir, '../prov/flygodlan-flyg.mp4'), LANGD = +(process.argv[3] || 14), fraga = process.argv[4] || '';
mkdirSync(join(ut, '..'), { recursive: true });
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.goto(`file://${dir}rigg.html?render${fraga ? '&' + fraga : ''}`); await p.waitForFunction(() => window.klar);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-vf', 'scale=1920:1080', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', ut], { stdio: ['pipe', 'ignore', 'inherit'] });
for (let i = 0; i < LANGD * 30; i++) { await p.evaluate(t => rita(t), i / 30); ff.stdin.write(await p.locator('canvas').screenshot({ type: 'png' })); }
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log(ut);
