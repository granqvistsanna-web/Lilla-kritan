// Sparar ett avsnitts bok som data/bok.glb, data/uppslag.json och data/rader.json (till <avsnitt>/fframes/data/).
//   node produktion/fframes-bok/exportera.mjs avsnitt/072-kaninen-och-isen-i-boken [--sprak en]
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = resolve(dirname(fileURLToPath(import.meta.url)), '../..'), AV = process.argv[2]?.replace(/\/$/, '');
// --sprak en|de|pl: raderna med det språkets tider (rader.mjs läser ?en/?de/?pl) till data/rader-<sprak>.json; boken är densamma
const SPRAK = process.argv.includes('--sprak') ? process.argv[process.argv.indexOf('--sprak') + 1] : null;
if (!AV) { console.error('node produktion/fframes-bok/exportera.mjs avsnitt/NNN-namn'); process.exit(1); }
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(await readFile(fil)); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
p.on('console', m => m.type() === 'error' && console.error('konsol:', m.text()));
await p.goto(`http://localhost:${server.address().port}/produktion/fframes-bok/export/index.html?avsnitt=${AV}&snabb${SPRAK ? '&' + SPRAK : ''}`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.exportera, null, { timeout: 120000 });
const { glb, uppslag, rader, omatt } = await p.evaluate(() => window.exportera());
const ut = join(ROT, AV, 'fframes/data'); await mkdir(ut, { recursive: true });
const buf = Buffer.from(glb, 'base64');
if (!SPRAK) { await writeFile(join(ut, 'bok.glb'), buf); await writeFile(join(ut, 'uppslag.json'), uppslag); }   // med --sprak rörs inte den svenska filmens bok
await writeFile(join(ut, SPRAK ? `rader-${SPRAK}.json` : 'rader.json'), rader);
// kontroll: namnen i GLB:ns JSON-bit
const jl = buf.readUInt32LE(12), J = JSON.parse(buf.subarray(20, 20 + jl).toString()), antal = {};
for (const n of J.nodes) if (n.name) antal[n.name] = (antal[n.name] ?? 0) + 1;
console.log(SPRAK ? `rader-${SPRAK}.json skriven, boken orörd;` : 'bok.glb', Math.round(buf.length / 1024), 'kB; uv-bakade:', omatt.join(', '));
console.log(JSON.stringify(antal));
await b.close(); server.close();
