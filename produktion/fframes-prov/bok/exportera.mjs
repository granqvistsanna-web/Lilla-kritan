// fframes-provet: bygger mallens bok i three.js (three/index.html) och sparar den som media/bok.glb och media/kort.json till rust-versionen.
//   node produktion/fframes-prov/bok/exportera.mjs
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../..');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(await readFile(fil)); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/produktion/fframes-prov/bok/three/index.html`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready);
const { glb, json } = await p.evaluate(() => window.exportera());
await writeFile(join(HAR, 'media/bok.glb'), Buffer.from(glb, 'base64'));
await writeFile(join(HAR, 'media/kort.json'), json);
console.log('bok.glb', Math.round(Buffer.from(glb, 'base64').length / 1024), 'kB, kort.json');
await b.close(); server.close();
