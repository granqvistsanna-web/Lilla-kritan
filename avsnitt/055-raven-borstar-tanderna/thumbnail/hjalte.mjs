// Miniatyrens hjälte ur 055:s egen scen: räven ler med blanka tänder och håller upp den lagom röda borsten, muggen och tuben som i filmen.
//   node avsnitt/055-raven-borstar-tanderna/thumbnail/hjalte.mjs [ut.png] [zoom cx cy]  → miniatyr-utan-text.png (1280×720)
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..'), [ut = join(HAR, 'miniatyr-utan-text.png'), ...k] = process.argv.slice(2);
const kam = k.length ? k.map(Number) : [2, 895, 395];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.jpeg': 'image/jpeg' };
const s = createServer(async (q, r) => { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  try { const d = await readFile(f); r.writeHead(200, { 'content-type': T[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => console.error(e.message));
await p.goto(`http://localhost:${s.address().port}/avsnitt/055-raven-borstar-tanderna/scener/badet/index.html`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
await p.evaluate(kam => window.eval(`
  S['8'] = () => BAD({ kam: ${JSON.stringify(kam)}, hartKlipp: true, styv: true, f: F('flinar', { tander: Array(8).fill(1) }), p: P({ armar: [HA, 0], oron: [-8, -8] }),
    hall: { href: LAGOM, v: 92, s: SK }, kant: { tub: 'bredvid' } });
  T_VAGG = Infinity;                      // den jättestora borsten mot väggen är inte med
  document.getElementById('vagg').style.display = 'none';   // handduken hamnar vid strimmans kant
  window.seek(RR['8'].s + 0.9);
`), kam);
await p.waitForTimeout(500); await p.screenshot({ path: ut }); await b.close(); s.close();
