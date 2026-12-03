// SVG → PNG med genomskinlig bakgrund (Chromium via Playwright, samma som render.mjs): node png.mjs in.svg ut.png
import { readFile } from 'node:fs/promises'; import { homedir } from 'node:os'; import { join } from 'node:path';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const [inn, ut] = process.argv.slice(2), svg = await readFile(inn, 'utf8'), [, w, h] = svg.match(/width="(\d+)" height="(\d+)"/);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
await p.locator('svg').screenshot({ path: ut, omitBackground: true }); await b.close();
