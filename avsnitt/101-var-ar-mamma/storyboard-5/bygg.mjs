// Kontaktarken till storyboarden (index.html): node avsnitt/101-var-ar-mamma/storyboard-5/bygg.mjs → kontaktark-1.jpg, kontaktark-2.jpg
import { join } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const H = new URL('./', import.meta.url).pathname;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => { console.error('sidfel:', e.message); process.exitCode = 1; });
await p.goto('file://' + H + 'index.html');
const h = await p.evaluate(() => document.documentElement.scrollHeight), halv = await p.evaluate(() => document.querySelectorAll('h2')[3].getBoundingClientRect().top - 8);
await p.screenshot({ path: H + 'kontaktark-1.jpg', type: 'jpeg', quality: 88, clip: { x: 0, y: 0, width: 1920, height: halv }, fullPage: true });
await p.screenshot({ path: H + 'kontaktark-2.jpg', type: 'jpeg', quality: 88, clip: { x: 0, y: halv, width: 1920, height: h - halv }, fullPage: true });
await b.close();
console.log('klart', h);
