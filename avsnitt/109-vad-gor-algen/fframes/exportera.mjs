// 109 Vad gör älgen?: sparar JS-scenens rörelser som tal, som facit för Rust.
//   node avsnitt/109-vad-gor-algen/fframes/exportera.mjs      sedan: cd avsnitt/109-vad-gor-algen/fframes && cargo test --release
// Filmen räknas och ritas i Rust (src/). JS-scenen (scener/papperet/: alg.js och kanin.js kör älgens och kaninens egna uttryck.html) är
// förlagan: här räknas den en gång per bildruta (30/s) → data/lagen.json (stor, inte i git) och data/ljud.json, och testet jämför.
import { createServer } from 'node:http'; import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname, FPS = 30;
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => { try { const f = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); res.end(await readFile(f)); } catch { res.writeHead(404); res.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.setDefaultTimeout(300000);
p.on('pageerror', e => { console.error('sidfel:', e.message); process.exitCode = 1; });
await p.goto(`http://localhost:${server.address().port}/avsnitt/109-vad-gor-algen/scener/papperet/index.html`); await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
const langd = await p.evaluate(() => window.DURATION), n = Math.round(langd * FPS), rutor = [];
const kort = v => typeof v === 'number' ? +v.toFixed(4) : Array.isArray(v) ? v.map(kort) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, kort(x)])) : v;
for (let i = 0; i < n; i += 300) rutor.push(...kort(await p.evaluate(([a, z, fps]) => Array.from({ length: z - a }, (_, j) => window.data((a + j) / fps)), [i, Math.min(n, i + 300), FPS])));
const extra = await p.evaluate(() => ({ S: window.S, LJUD: window.LJUD, RADER: window.RADER, varld: { ...document.getElementById('alg').contentWindow.VARLD, ...document.getElementById('kanin').contentWindow.VARLD } }));
await mkdir(HAR + 'data', { recursive: true });
await writeFile(HAR + 'data/lagen.json', JSON.stringify({ fps: FPS, langd, S: extra.S, varld: extra.varld, rader: extra.RADER.map(r => ({ id: r.id, t: r.t, d: r.d })), rutor }));
await writeFile(HAR + 'data/ljud.json', JSON.stringify(extra.LJUD));
console.log(`${rutor.length} bildrutor, ${extra.LJUD.length} ljud, ${(JSON.stringify(rutor).length / 1e6).toFixed(1)} MB`); await b.close(); server.close();
