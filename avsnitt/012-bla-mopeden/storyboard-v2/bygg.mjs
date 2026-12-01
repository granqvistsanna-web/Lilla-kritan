// node bygg.mjs [id …]   ritar frames/<id>.jpg, index.html och kontaktark.jpg ur storyboard.md (källan) och board.js. --animatik: stillbilderna med sången
import { createServer } from 'node:http'; import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const H = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname, arg = process.argv.slice(2), bara = arg.filter(a => !a.startsWith('--')), START = 15.5, SLUT = 138.0;
const RADER = [...(await readFile(H + 'storyboard.md', 'utf8')).matchAll(/^\| (\d\d[a-z]?) \| (\d+):(\d\d\.\d) \| (.*?) \| (.*?) \| (.*?) \|$/gm)].map(m => [m[1], +m[2] * 60 + +m[3], m[4], m[5], m[6]]);
const T = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.js': 'text/javascript', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
await mkdir(H + 'frames', { recursive: true });
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('FEL', e.message));
p.on('response', r => r.status() >= 400 && !r.url().includes('favicon') && console.log('SAKNAS', r.url()));
await p.goto(`http://localhost:${srv.address().port}/avsnitt/012-bla-mopeden/storyboard-v2/board.html`); await p.evaluate(() => window.klar);
const ids = await p.evaluate(() => IDS()), rid = RADER.map(r => r[0]);
console.log(rid.length, 'rader', 'utan bild:', rid.filter(i => !ids.includes(i)), 'utan rad:', ids.filter(i => !rid.includes(i)));
for (const id of rid) { if (bara.length && !bara.includes(id)) continue;
  try { await p.evaluate(id => visa(id), id); } catch (e) { console.log(id, e.message.split('\n')[0]); }
  await p.evaluate(() => Promise.all([...document.querySelectorAll('image')].map(i => i.decode().catch(() => {}))));
  await p.screenshot({ path: `${H}frames/${id}.jpg`, type: 'jpeg', quality: 90 }); }
await b.close(); srv.close();
const tid = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
await writeFile(H + 'index.html', `<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>012 Blå sången – storyboard</title><style>body{margin:0;padding:24px;background:#fbf3dc;color:#1d2a3f;font:16px/1.45 system-ui}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(330px,100%),1fr));gap:20px}figure{margin:0;background:#fff;border-radius:12px;overflow:hidden}img{width:100%;display:block}figcaption{padding:10px 14px 14px}b{color:#2459b0}i{color:#6b6350}</style><h1>Blå sången – storyboard</h1><main>${RADER.map(([id, t, pl, lj, bi]) => `<figure><img src="frames/${id}.jpg" alt="" loading="lazy"><figcaption><b>${id} · ${tid(t)}</b> <i>${pl}</i><br><strong>${lj}</strong><br>${bi}</figcaption></figure>`).join('')}</main></html>`);
const n = rid.map(id => `frames/${id}.jpg`);
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...n.flatMap(f => ['-i', H + f]), '-filter_complex', n.map((_, i) => `[${i}]scale=480:270[a${i}]`).join(';') + ';' + n.map((_, i) => `[a${i}]`).join('') + `xstack=inputs=${n.length}:fill=black:layout=` + n.map((_, i) => `${(i % 6) * 480}_${Math.floor(i / 6) * 270}`).join('|'), '-frames:v', '1', H + 'kontaktark.jpg']);
if (arg.includes('--animatik')) { const lista = H + 'frames/lista.txt', V = RADER.filter(r => r[0] !== '12');
  await writeFile(lista, V.map(([id, t], i) => `file '${id}.jpg'\nduration ${((V[i + 1]?.[1] ?? START + SLUT) - t).toFixed(3)}`).join('\n') + `\nfile '${V.at(-1)[0]}.jpg'\n`);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-i', H + '../sang.m4a', '-filter_complex', `[0:v]scale=1280:720,fps=25,format=yuv420p[v];[1:a]adelay=${START * 1000}:all=1[a]`, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '23', '-c:a', 'aac', '-t', String(START + SLUT), '-movflags', '+faststart', H + 'animatik.mp4']); }
