// DA-1 scenskiss: renderar en stillbild per scen (stillbilder/NN.jpg, 1920×1080) och kontaktarket (kontaktark.jpg).
// Kör från repots rot, genom platskön:  bash verktyg/rendera-plats.sh node produktion/da1-scenskiss/rendera.mjs [--bara 3,5] [--collage]
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../', import.meta.url).pathname;
const ARG = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const C = process.argv.includes('--collage'), UT = C ? 'stillbilder-collage' : 'stillbilder';
const ALLA = ['1', '2', '3', '4', '5', '6', '7', '8'], BARA = ARG('--bara')?.split(',') || ALLA, T = 3;
const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.js': 'text/javascript', '.mjs': 'text/javascript' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(); await mkdir(HÄR + UT, { recursive: true });
let namn = {};
for (const s of BARA) {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error(`scen ${s} sidfel:`, e.message)); p.on('console', m => m.type() === 'error' && console.error(`scen ${s} konsol:`, m.text()));
  await p.goto(`http://localhost:${srv.address().port}/produktion/da1-scenskiss/scen.html?s=${s}${C ? '&c=1' : ''}`); await p.waitForFunction(() => window.klar, null, { timeout: 180000 });
  namn = await p.evaluate(() => window.SCENER);
  const url = await p.evaluate(async T => { await window.bild(T); return document.getElementById('bild').toDataURL('image/jpeg', 0.92); }, T);
  await writeFile(HÄR + `${UT}/${s.padStart(2, '0')}.jpg`, Buffer.from(url.split(',')[1], 'base64')); console.log('scen', s, namn[s]); await p.close();
}
await b.close(); srv.close();
await writeFile(HÄR + UT + '/namn.json', JSON.stringify(namn, null, 1));
execFileSync('python3', [HÄR + 'kontaktark.py', UT], { stdio: 'inherit' });
