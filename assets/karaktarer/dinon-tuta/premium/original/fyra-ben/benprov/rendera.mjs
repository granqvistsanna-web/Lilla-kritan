import { join } from 'path'; import { homedir } from 'os'; import { spawn } from 'child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, FPS = 30, LANGD = +(process.argv[2] || 6);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.goto('file://' + dir + '' + (process.argv[3]||'benprov') + '.html?render'); await p.waitForFunction(() => window.klar);
const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', dir + (process.argv[3]||'benprov') + '.mp4'], { stdio: ['pipe', 'ignore', 'inherit'] });
for (let i = 0; i < LANGD * FPS; i++) { await p.evaluate(t => rita(t), i / FPS); ff.stdin.write(await p.screenshot({ type: 'png' })); }
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('klar');
