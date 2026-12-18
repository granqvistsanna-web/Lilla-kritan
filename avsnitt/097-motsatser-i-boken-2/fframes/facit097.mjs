// 097: det Rust läser ur three.js-scenen en gång, och facit-bilderna att jämföra med (som 099:s facit099.mjs).
//   node avsnitt/097-motsatser-i-boken-2/fframes/facit097.mjs data                 → data/ljud.json (window.LJUD), data/mal.json (kritans teckningar
//                                                                                     med ytornas matriser, rännan, mått), media/glass-trim.png, media/sol-ansikte.png
//   node avsnitt/097-motsatser-i-boken-2/fframes/facit097.mjs bilder <mapp> 12 40.5 …  → <mapp>/<t>s.png och <mapp>/kam.json (three.js-bilden vid t)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, extname, resolve, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../..'), AV = 'avsnitt/097-motsatser-i-boken-2';
const [LAGE, ...A] = process.argv.slice(2);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(await readFile(f)); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/${AV}/scener/boken/index.html`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready, null, { timeout: 300000 }); await p.evaluate(() => window.ready);

if (LAGE === 'data') {
  await mkdir(join(HAR, 'data'), { recursive: true }); await mkdir(join(HAR, 'media'), { recursive: true });
  await writeFile(join(HAR, 'data/ljud.json'), JSON.stringify(await p.evaluate(() => window.LJUD), null, 0));
  const ff = await p.evaluate(() => window.FF097());
  for (const [n, d] of Object.entries(ff.bilder)) await writeFile(join(HAR, `media/${n}.png`), Buffer.from(d.split(',')[1], 'base64'));
  delete ff.bilder;
  // kritans teckningar: färgen räknas när kritan ritar första gången; ytans matris och mått när den ritar
  const rit = [];
  const n = await p.evaluate(() => window.KRITA_RIT.length);
  for (let i = 0; i < n; i++) {
    const t = await p.evaluate(i => window.KRITA_RIT[i].T.rit[0] + 0.5, i);
    await p.evaluate(t => window.seek(t), t);
    rit.push(await p.evaluate(i => { const D = window.KRITA_RIT[i], m = typeof D.mesh === 'function' ? D.mesh(0) : D.mesh; m.updateMatrixWorld(true);
      m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
      return { namn: D.namn, T: D.T, fyll: D.fyll, vanta: D.vanta, r: D.r, drag: D.drag, gnista: D.gnista, tona: D.tona, farg: D.farg,
        matris: m.matrixWorld.elements, bb: [bb.min.x, bb.min.y, bb.max.x, bb.max.y] }; }, i));
  }
  await writeFile(join(HAR, 'data/mal.json'), JSON.stringify({ ...ff, RIT: rit }, null, 1));
  console.log('ljud.json, mal.json (', rit.map(r => r.namn).join(', '), '), glass-trim.png, sol-ansikte.png');
} else {
  const UT = resolve(A[0]); await mkdir(UT, { recursive: true });
  const kam = {};
  for (const t of A.slice(1).map(Number)) { await p.evaluate(t => window.seek(t), t);
    kam[t] = await p.evaluate(() => { const c = window.CAM, d = new c.position.constructor(0, 0, -1).applyQuaternion(c.quaternion); return { pos: c.position.toArray(), mal: c.position.clone().add(d).toArray(), fov: c.fov }; });
    await p.screenshot({ path: `${UT}/${t}s.png` }); }
  await writeFile(`${UT}/kam.json`, JSON.stringify(kam));
}
await b.close(); server.close();
