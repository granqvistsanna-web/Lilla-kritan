// node avsnitt/109-vad-gor-algen/thumbnail/render.mjs  →  miniatyr.png (1280×720) ur index.html
import { join, dirname } from 'node:path'; import { homedir } from 'node:os'; import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('requestfailed', r => console.log('SAKNAS', r.url()));
await p.goto(pathToFileURL(join(HAR, 'index.html')).href); await p.evaluate(() => document.fonts.ready);
if (!await p.evaluate(() => [...document.fonts].some(f => f.status === 'loaded'))) console.log('FEL: typsnittet laddades inte');
await p.screenshot({ path: join(HAR, 'miniatyr.png') }); await b.close();
