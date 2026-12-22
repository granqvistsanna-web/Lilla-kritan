// Dinolands miniatyr: node verktyg/miniatyr-dinoland-render.mjs [id …] → <ut>/miniatyr-dinoland.png (1280×720)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  try { const p = decodeURIComponent(new URL(req.url, 'http://x').pathname); const d = await readFile(join(ROT, p));
    res.writeHead(200, { 'content-type': TYP[extname(p)] || 'application/octet-stream' }); res.end(d); } catch { res.writeHead(404); res.end(); }
}).listen(0);
const bas = `http://localhost:${server.address().port}/verktyg/miniatyr-dinoland.html`;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(bas); await p.waitForSelector('body[data-klar]');
const ids = process.argv.slice(2);
await p.goto(bas); await p.waitForSelector('body[data-klar]');
for (const r of (await p.evaluate(() => DINO.map(({ id, ut }) => ({ id, ut })))).filter(r => !ids.length || ids.includes(r.id))) {
  await p.goto(`${bas}?id=${r.id}`); await p.waitForSelector('body[data-klar]');
  const fil = join(ROT, r.ut, 'miniatyr-dinoland.png'); await p.screenshot({ path: fil });
  console.log(fil.slice(ROT.length + 1), Math.round((await stat(fil)).size / 1000), 'kB');
}
await b.close(); server.close();
