// node bygg.mjs [id …]   ritar frames/<id>.jpg, storyboard.md, index.html och kontaktark.jpg (med id:n bara de bilderna). --animatik: filmen av stillbilderna med sången
import { createServer } from 'node:http'; import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os'; import { execFileSync } from 'node:child_process';
import { RADER, START, SLUT } from './rader.mjs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const H = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname, arg = process.argv.slice(2), bara = arg.filter(a => !a.startsWith('--'));
const tid = s => (s = Math.round(s * 10) / 10, `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`);
const T = { '.html': 'text/html', '.png': 'image/png', '.js': 'text/javascript', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
await mkdir(H + 'frames', { recursive: true });
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('FEL', e.message));
p.on('response', r => r.status() >= 400 && !r.url().includes('favicon') && console.log('SAKNAS', r.url()));
await p.goto(`http://localhost:${srv.address().port}/avsnitt/008-lila-cykeln/storyboard-v2/board.html`); await p.evaluate(() => window.klar);
for (const [id] of RADER) { if (bara.length && !bara.includes(id)) continue;
  try { await p.evaluate(id => visa(id), id); } catch (e) { console.log(id, e.message.split('\n')[0]); }
  await p.evaluate(() => Promise.all([...document.querySelectorAll('image')].map(i => i.decode().catch(() => console.log(i.href.baseVal)))));
  await p.screenshot({ path: `${H}frames/${id}.jpg`, type: 'jpeg', quality: 90 }); }
await b.close(); srv.close();
const R = RADER.filter(r => r[0] !== '17'), klipp = RADER.filter(r => r[5] === 1).length, ov = k => k === 1 ? ' (klipp)' : k === 0 ? '' : ` (${k})`;
await writeFile(H + 'storyboard.md', `# Storyboard – Avsnitt 008 · Lila sången (utkast 2026-12-01)

Genererad av \`bygg.mjs\` ur \`rader.mjs\`; ändra där. Sången: \`../sang.m4a\` (tagning 2, 2:34,0, 132 bpm). **Avsnittstid = sångtid + ${START}** (sångintro 7,3 s + ritandet 7,2 s). Sången klipps aldrig.

Platser: **Vägen** (gul vägg) och **Ängen** (gula blommor). Discot är undantaget, och två korta överraskningsplatser: **inne i blomman** och **Lila himlen**. Figurer: hunden och fjärilen; kaninen och räven är gäster i discot.

Klipp: ${klipp} hårda, ${(klipp / (SLUT / 60)).toFixed(1)} per minut av sången (receptet 8–14). Utan (klipp) = samma bild, figurerna rör sig.

| id | tid | plats | ljud | bild |
|---|---|---|---|---|
${RADER.map(([id, t, pl, lj, bi, k]) => `| ${id} | ${tid(t + START)} | ${pl}${ov(k)} | ${lj} | ${bi} |`).join('\n')}
`);
await writeFile(H + 'index.html', `<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>008 Lila sången – storyboard</title><style>body{margin:0;padding:24px;background:#f6f1fb;color:#2a1d35;font:16px/1.45 system-ui}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:20px}figure{margin:0;background:#fff;border-radius:12px;overflow:hidden}img{width:100%;display:block}figcaption{padding:10px 14px 14px}b{color:#7a3fb5}i{color:#6b5a7a}</style><h1>Lila sången – storyboard</h1><main>${RADER.map(([id, t, pl, lj, bi, k]) => `<figure><img src="frames/${id}.jpg" alt=""><figcaption><b>${id} · ${tid(t + START)}</b> <i>${pl}${ov(k)}</i><br><strong>${lj}</strong><br>${bi}</figcaption></figure>`).join('')}</main></html>`);
const lista = H + 'frames/lista.txt';
const n = RADER.map(([id]) => `frames/${id}.jpg`);
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...n.flatMap(f => ['-i', H + f]), '-filter_complex', n.map((_, i) => `[${i}]scale=480:270[a${i}]`).join(';') + ';' + n.map((_, i) => `[a${i}]`).join('') + `xstack=inputs=${n.length}:fill=black:layout=` + n.map((_, i) => `${(i % 6) * 480}_${Math.floor(i / 6) * 270}`).join('|'), '-frames:v', '1', H + 'kontaktark.jpg']);
if (arg.includes('--animatik')) { const V = RADER.filter(r => r[0] !== '17');
  await writeFile(lista, V.map(([id, t], i) => `file '${id}.jpg'\nduration ${((V[i + 1]?.[1] ?? SLUT) - t).toFixed(3)}`).join('\n') + `\nfile '${V.at(-1)[0]}.jpg'\n`);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-i', H + '../sang.m4a', '-filter_complex', `[0:v]scale=1280:720,fps=25,format=yuv420p[v];[1:a]adelay=${START * 1000}:all=1[a]`, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '23', '-c:a', 'aac', '-t', String(START + SLUT), '-movflags', '+faststart', H + 'animatik.mp4']); }
