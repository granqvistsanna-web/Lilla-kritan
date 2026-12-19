import { join } from 'path'; import { homedir } from 'os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.goto('file://' + dir + 'rigg.html?render&familj&vit'); await p.waitForFunction(() => window.klar);
for (const t of process.argv.slice(2)) { await p.evaluate(t => rita(t), +t); await p.screenshot({ path: dir + 'familj-vit-' + t + '.png' }); }
await b.close();
