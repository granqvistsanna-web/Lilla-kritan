import { join } from 'path'; import { homedir } from 'os'; import { spawn } from 'child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const [url, ut, fps = '24'] = process.argv.slice(2), FPS = +fps;
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const S = +(process.env.SKALA || 1);   // 2 = rendera i 2560 och skala ned (mjukare linjer)
const p = await b.newPage({ viewport: { width: 1280 * S, height: 720 * S } });
p.on('pageerror', e => console.log('FEL', e.message));
await p.goto(url + (url.includes('?') ? '&' : '?') + 't=0');
await p.waitForFunction(() => typeof window.seek === 'function', null, { timeout: 60000 });
const D = await p.evaluate(() => window.DURATION), N = Math.round(D * FPS);
const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', ...(S > 1 ? ['-vf', 'scale=1280:720:flags=lanczos'] : []), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', ut], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let i = 0; i < N; i++) { await p.evaluate(t => window.seek(t), i / FPS); ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 92 })); }
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('klar', N, 'bilder');
