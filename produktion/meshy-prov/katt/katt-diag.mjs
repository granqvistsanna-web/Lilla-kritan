import { join } from 'path'; import { homedir } from 'os'; import { writeFileSync } from 'fs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const b = await chromium.launch({ args: ['--use-angle=metal', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 400, height: 300 } });
p.on('pageerror', e => console.log('FEL', e.message));
await p.goto('http://localhost:8813/produktion/meshy-prov/katt/index.html?t=0&diag' + (process.argv[3] ? (process.argv[3].includes('=') ? '&' : '&modell=') + process.argv[3] : ''));
await p.waitForFunction(() => window.DIAG, null, { timeout: 60000 });
writeFileSync(process.argv[2], JSON.stringify(await p.evaluate(() => window.DIAG)));
await b.close();
