// 098: bygger storyboarden och animatiken i hela världen utan bok (varlden.js, scen.js). Byggd ur 097:s bygg.mjs; animatiken är nu en film där
// kameran glider (12,5 bilder/s) i stället för stillbilder. Kör från repots rot:
//   node avsnitt/NNN-namn/storyboard/bygg.mjs              stillbilderna (frames/<id>.jpg), index.html och tabellen i storyboard.md
//   node avsnitt/NNN-namn/storyboard/bygg.mjs --animatik   dessutom animatik.mp4 med röst och ljud
//   … --prov 01,05,17 (bara de stillbilderna) · --kort (rita om korten; annars bara när kort.html är nyare) · --utan-bild (bara nytt ljud)
// Raderna står i rader.mjs, scenerna i scen.html. Kostar inga krediter.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { execFileSync, spawnSync, spawn } from 'node:child_process';
import { join, extname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { RADER, ROST, KORTEN, UPPSKATTAD, TITEL, ROSTMAPP, MATTA, LANGD } from './rader.mjs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const EFF = ROT + 'assets/ljud/effekter/', RÖST = ROT + 'assets/ljud/roster/' + ROSTMAPP + '/';
// scenens tider (grind 6): scener/boken/rader.json
await mkdir(HÄR + '../scener/boken', { recursive: true });
await writeFile(HÄR + '../scener/boken/rader.json', JSON.stringify({ RADER: RADER.map(({ id, d, malin, ljud }) => ({ id, d, malin, ljud })), ROST }));
const ARG = process.argv, PROV = ARG.includes('--prov') ? ARG[ARG.indexOf('--prov') + 1].split(',') : null, FILM = ARG.includes('--animatik'), FPS = 12.5, STUM = join(tmpdir(), ROSTMAPP + '-stum.mp4');
const tid = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;

// --- stillbilderna ---------------------------------------------------------------------------------------------------------
const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpeg': 'image/jpeg', '.js': 'text/javascript', '.mjs': 'text/javascript' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), bas = `http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}`;
const gamla = KORTEN.filter(n => !existsSync(`${HÄR}kort/${n}.png`) || statSync(`${HÄR}kort/${n}.png`).mtimeMs < statSync(HÄR + 'kort.html').mtimeMs || ARG.includes('--kort'));
if (gamla.length) { const k = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 }); k.on('pageerror', e => console.error('kortfel:', e.message)); await mkdir(HÄR + 'kort', { recursive: true });
  await k.goto(bas + 'kort.html'); await k.waitForFunction(() => window.klar || document.title.startsWith('FEL'), null, { timeout: 120000 });
  for (const n of gamla) { await k.evaluate(n => window.visa(n), n); await k.waitForTimeout(250); await k.screenshot({ path: `${HÄR}kort/${n}.png`, omitBackground: true }); } await k.close(); }
const sida = async (w, h, q) => { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.error('sidfel:', e.message)); p.on('console', m => m.type() === 'error' && console.error('konsol:', m.text()));
  await p.goto(bas + 'scen.html' + q); await p.waitForFunction(() => window.klar, null, { timeout: 180000 }); return p; };
await mkdir(HÄR + 'frames', { recursive: true });
if (!ARG.includes('--utan-bild')) {
  const p = await sida(1920, 1080, '');
  for (const r of RADER) { if (PROV && !PROV.includes(r.id)) continue;
    await p.evaluate(t => window.tid(t), r.t + r.d * (r.still ?? 0.6)); await p.screenshot({ path: `${HÄR}frames/${r.id}.jpg`, type: 'jpeg', quality: 88 }); }
  await p.close();
}
if (FILM && !ARG.includes('--utan-bild')) {   // filmen: 960 × 540, en bild i taget rakt in i ffmpeg
  const p = await sida(960, 540, '?snabb'); await p.setViewportSize({ width: 960, height: 540 }); await p.addStyleTag({ content: 'canvas#bild, #iris { width:960px !important; height:540px !important; }' });
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', STUM], { stdio: ['pipe', 'inherit', 'inherit'] }), N = Math.round(LANGD * FPS);
  for (let i = 0; i < N; i++) { await p.evaluate(t => window.tid(t), i / FPS); if (!ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 92 }))) await new Promise(r => ff.stdin.once('drain', r)); if (i % 200 === 0) console.log(`bild ${i}/${N}`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await p.close();
}
await b.close(); srv.close(); if (PROV) process.exit(0);

// --- tabellen i storyboard.md och index.html -------------------------------------------------------------------------------
const repl = r => (r.malin || []).map(([n, o]) => `*"${ROST[n - 1][2]}"* (${tid(r.t + o)})`).join(' … ') || '–';
const ljudet = r => r.ljudtext;
const rad = r => `| [${r.id}](frames/${r.id}.jpg) | ${tid(r.t)} | ${r.d.toFixed(1)} s | ${r.plats} | ${repl(r)} | ${r.bild} | ${ljudet(r)} |`;
const tabell = ['| Bild | Tid | Längd | Plats, kamera | Malin säger (start) | I bild | Ljud |', '|---|---|---|---|---|---|---|', ...RADER.map(rad)].join('\n');
const md = await readFile(HÄR + 'storyboard.md', 'utf8');
await writeFile(HÄR + 'storyboard.md', md.replace(/<!-- tabell -->[\s\S]*<!-- \/tabell -->/, `<!-- tabell -->\n${tabell}\n<!-- /tabell -->`)
  .replace(/\*\*Längd:\*\*[^\n]*/, `**Längd:** ${tid(LANGD)} utan outro (ingen logga) (räknat av bygg.mjs ur raderna${UPPSKATTAD ? '; ⚠ repliklängderna är uppskattade' : ''}).`));

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/`(.+?)`/g, '<code>$1</code>');
const kort = r => `<figure class="frame"><img src="frames/${r.id}.jpg" alt="Bild ${r.id}" loading="lazy"><figcaption>
  <div class="t">${r.id} · ${tid(r.t)} · ${r.d.toFixed(1)} s · ${esc(r.plats)}</div><div class="said">${esc(repl(r))}</div>
  <p>${esc(r.bild)}</p><p class="ans">Ljud: ${esc(ljudet(r))}</p></figcaption></figure>`;
await writeFile(HÄR + 'index.html', `<!doctype html>
<html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITEL} storyboard</title>
<style>
:root { --paper:#fbfaf6; --card:#fff; --ink:#2a2620; --muted:#6e675c; --line:#e6e1d6; --rosa:#d9488a }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --paper:#1d1c22; --card:#26252c; --ink:#f1ede4; --muted:#a8a196; --line:#3a3842; --rosa:#f59ac4; color-scheme:dark } }
:root[data-theme="dark"] { --paper:#1d1c22; --card:#26252c; --ink:#f1ede4; --muted:#a8a196; --line:#3a3842; --rosa:#f59ac4; color-scheme:dark }
* { box-sizing:border-box }
body { margin:0; background:var(--paper); color:var(--ink); font:16px/1.5 system-ui,sans-serif }
.wrap { max-width:1240px; margin:0 auto; padding:40px 16px 72px }
h1 { font-size:clamp(30px,6vw,52px); margin:0 } h1 span { color:var(--rosa) }
.lede { color:var(--muted); max-width:72ch }
.frames { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:16px; margin-top:24px }
.frame { margin:0; background:var(--card); border:1px solid var(--line); border-radius:12px; overflow:hidden }
.frame img { width:100%; height:auto; display:block }
figcaption { padding:12px 14px 14px; display:grid; gap:6px; font-size:14px } figcaption p { margin:0 }
.t { font:500 12px ui-monospace,monospace; color:var(--muted) }
.said { border-left:3px solid var(--rosa); padding-left:10px }
.ans { color:var(--muted); font-size:13px }
</style></head><body><div class="wrap">
<h1>${TITEL} <span>storyboard</span></h1>
<p class="lede">${tid(LANGD)} med introt. En stillbild per rad i <code>storyboard.md</code>. ${UPPSKATTAD ? '⚠ Malin är inte inspelad: repliklängderna är uppskattade (0,075 s per tecken), pauserna är manusets. ' : ''}Hela världen utan bok, i Kritans boks stil. Figurerna är platta kort: riggarna kommer i scenen (grind 6).</p>
<div class="frames">${RADER.map(kort).join('\n')}</div>
</div></body></html>
`);
console.log(`${RADER.length} bilder, ${tid(LANGD)}`);

// --- animatiken (valfri) ---------------------------------------------------------------------------------------------------
if (process.argv.includes('--animatik')) {
  const ljud = [], saknas = new Set();
  const med = (f, s, v, x) => existsSync(f) ? ljud.push([f, s, v, x]) : saknas.add(f.replace(ROT, ''));
  // jamn: förstärkningen som ger filen topp -6 dBFS, så att vol i rader.mjs betyder samma sak för alla
  const TOPP = {}, jamn = f => existsSync(f) ? TOPP[f] ??= 10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)[1])) / 20) : 1;
  // mattan: lekplatsljudet lågt (MATTA i rader.mjs), från uppslaget till stängningen
  for (let s = 3, f = EFF + MATTA[0] + '.mp3', l = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]); s < LANGD - 3; s += l) { med(f, s, MATTA[1] * jamn(f)); }
  for (const r of RADER) {
    for (const [n, o] of r.malin || []) med(RÖST + ROST[n - 1][0] + '.m4a', r.t + o, 1.0);
    for (const [f, o, v, x] of r.ljud || []) if (f) med(EFF + f + '.m4a', r.t + o, (v ?? 0.6) * jamn(EFF + f + '.m4a'), x);
  }
  if (saknas.size) console.log(`saknas (tyst i animatiken): ${saknas.size} filer, t.ex. ${[...saknas].slice(0, 3).join(', ')}`);
  const inn = ljud.flatMap(([f]) => ['-i', f]);
  const fil = ljud.map(([, s, v, x], i) => `[${i + 1}:a]${x ? `atrim=0:${x.langd},afade=t=out:st=${x.langd - x.fade}:d=${x.fade},` : ''}adelay=${Math.round(s * 1000)}:all=1,volume=${v}[a${i}]`).join(';')
    + ';' + ljud.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${ljud.length}:normalize=0,alimiter=limit=0.84:level=false,afade=t=out:st=${LANGD - 1}:d=1,atrim=0:${LANGD}[ut]`;
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', STUM, ...inn,
    '-filter_complex', fil, '-map', '0:v', '-map', '[ut]', '-c:v', 'libx264', '-crf', '21', '-r', '25', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '128k', '-t', String(LANGD), HÄR + 'animatik.mp4']);
  console.log('animatik.mp4');
}
