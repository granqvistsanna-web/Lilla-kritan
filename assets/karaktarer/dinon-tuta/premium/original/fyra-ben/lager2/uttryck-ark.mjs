// Ark med alla uttryck: närbild av huvudet ur ?uttryck-provet, mitt i varje uttryck
import { join } from 'path'; import { homedir } from 'os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
p.on('pageerror', e => console.log('FEL', e.message));
await p.goto('file://' + dir + 'rigg.html?render&uttryck'); await p.waitForFunction(() => window.klar);
for (let i = 0; i < 20; i++) { await p.evaluate(t => rita(t), i * 1.6 + 0.8); await p.screenshot({ path: dir + `uttryck-${i}.png`, clip: { x: 360, y: 40, width: 420, height: 400 } }); }
await b.close();
