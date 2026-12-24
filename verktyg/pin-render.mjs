// Renderar Pinterest-pinsen i verktyg/pin.html till PNG, 1000×1500, i produktion/youtube/kanal-en/pinterest/.
//   node verktyg/pin-render.mjs        -> alla, plus granska.png (hela sidan med telefonflödet)
//   node verktyg/pin-render.mjs 01 10  -> bara de här (38b = pin 38 i stil B, sagoboksidan)
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

const ROT = join(dirname(fileURLToPath(import.meta.url)), '..'), UT = join(ROT, 'produktion/youtube/kanal-en/pinterest');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  try { const data = await readFile(join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    res.writeHead(200, { 'content-type': TYP[extname(req.url.split('?')[0])] || 'application/octet-stream' }); res.end(data); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const bas = `http://localhost:${server.address().port}/verktyg/pin.html`, ids = process.argv.slice(2);
const klar = async (p, url) => { await p.goto(url); await p.waitForSelector('body[data-klar]'); await p.waitForLoadState('networkidle'); };

await mkdir(UT, { recursive: true });
const browser = await chromium.launch(), p = await browser.newPage({ viewport: { width: 1000, height: 1500 } });
await klar(p, bas);
const alla = await p.evaluate('PINS.map(p => p.id)');   // 38b = pin 38 i stil B (sagoboksidan)
for (const id of (ids.length ? ids.filter(id => alla.includes(id.replace(/b$/, ''))) : alla)) {
  await klar(p, `${bas}?id=${id.replace(/b$/, '')}${id.endsWith('b') ? '&stil=b' : ''}`);
  await p.screenshot({ path: join(UT, `pin-${id}.png`) });
  console.log(`pin-${id}.png`);
}
if (!ids.length) { await p.setViewportSize({ width: 1470, height: 900 }); await klar(p, bas); await p.screenshot({ path: join(UT, 'granska.png'), fullPage: true }); }
await browser.close(); server.close();
