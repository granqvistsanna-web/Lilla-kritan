// Kritans bok-miniatyren: node verktyg/miniatyr-bok-render.mjs [id …] → <ut>/miniatyr-bok.png (1280×720) per rad, och miniatyr-bok-en.png (-de, -pl) för rader med en: (de:, pl:) i verktyg/miniatyr-bok.html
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
const bas = `http://localhost:${server.address().port}/verktyg/miniatyr-bok.html`;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(bas); await p.waitForSelector('body[data-klar]');
const rader = (await p.evaluate(() => window.BOK.map(({ id, ut, en, de, pl }) => ({ id, ut, sprak: ['', en && '-en', de && '-de', pl && '-pl'].filter(s => s != null) })))).filter(r => process.argv.length < 3 || process.argv.slice(2).includes(r.id));
for (const r of rader) for (const sprak of r.sprak) {
  await p.goto(`${bas}?id=${r.id}${sprak.replace('-', '&')}`); await p.waitForSelector('body[data-klar]'); await p.waitForTimeout(300);
  const fil = join(ROT, r.ut, `miniatyr-bok${sprak}.png`); await p.screenshot({ path: fil });
  console.log(`${r.ut}/miniatyr-bok${sprak}.png ${Math.round((await stat(fil)).size / 1000)} kB`);
}
await b.close(); server.close();
