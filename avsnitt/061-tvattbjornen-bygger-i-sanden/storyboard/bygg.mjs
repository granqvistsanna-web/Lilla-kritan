// Bildstoryboarden för 061 Tvättbjörnen bygger i sanden (förlaga: 057). Kör från repots rot:
//   node avsnitt/061-tvattbjornen-bygger-i-sanden/storyboard/bygg.mjs              stillbilderna (frames/<id>.jpg), index.html och tabellen i storyboard.md
//   node avsnitt/061-tvattbjornen-bygger-i-sanden/storyboard/bygg.mjs --animatik   dessutom animatik.mp4: stillbilderna i radernas längd och de ljud som finns på sina tider
// Raderna står i rader.mjs, scenerna i scen.html. Kostar inga krediter.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { RADER, ROST, UPPSKATTAD } from './rader.mjs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const EFF = ROT + 'assets/ljud/effekter/', RÖST = ROT + 'assets/ljud/roster/tvattbjornen-bygger-i-sanden/';
let t = 0; for (const r of RADER) { r.t = t; t += r.d; }
// scenens rader (grind 6): scener/stranden/index.html läser tiderna härifrån
import { VATTEN, GNUGG, RINNER, PLASK, KLIPP, RAD9, EN, X } from './rader.mjs';
await mkdir(HÄR + '../scener/stranden', { recursive: true });
// (DE=1: samma sak för tyska, rader-de.json)
// EN=1 node …/bygg.mjs: bara rader-en.json (engelska versionen, 2026-12-04), inga stillbilder eller tabeller. Djurljud med en engelsk fil
// (effekter/<familj>-en/, samma filnamn: tvättbjörnens hej och hej då) byts till den. Den svenska rader.json skrivs som förut.
const enLjud = ljud => ljud && ljud.map(([f, ...r]) => [f && existsSync(EFF + f.replace('/', X + '/') + '.m4a') ? f.replace('/', X + '/') : f, ...r]);
if (EN) { await writeFile(HÄR + '../scener/stranden/rader' + X + '.json', JSON.stringify({ RADER: RADER.map(({ id, d, malin, ljud }) => ({ id, d, malin, ljud: enLjud(ljud) })), ROST, VATTEN, GNUGG, RINNER, PLASK, KLIPP, RAD9 })); process.exit(0); }
await writeFile(HÄR + '../scener/stranden/rader.json', JSON.stringify({ RADER: RADER.map(({ id, d, malin, ljud }) => ({ id, d, malin, ljud })), ROST, VATTEN, GNUGG, RINNER, PLASK }));
const LANGD = t, tid = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;

// --- stillbilderna ---------------------------------------------------------------------------------------------------------
const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpeg': 'image/jpeg', '.js': 'text/javascript', '.mjs': 'text/javascript' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${srv.address().port}/avsnitt/061-tvattbjornen-bygger-i-sanden/storyboard/scen.html`);
await p.evaluate(() => window.klar);
await mkdir(HÄR + 'frames', { recursive: true });
for (const r of RADER) {
  await p.evaluate(id => window.rad(id), r.id); await p.waitForTimeout(120);
  await (await p.$('svg')).screenshot({ path: `${HÄR}frames/${r.id}.jpg`, type: 'jpeg', quality: 86 });
}
await b.close(); srv.close();

// --- tabellen i storyboard.md och index.html -------------------------------------------------------------------------------
const repl = r => (r.malin || []).map(([n, o]) => `*"${ROST[n - 1][2]}"* (${tid(r.t + o)})`).join(' … ') || '–';
const ljudet = r => r.ljudtext;
const rad = r => `| [${r.id}](frames/${r.id}.jpg) | ${tid(r.t)} | ${r.d.toFixed(1)} s | ${r.plats} | ${repl(r)} | ${r.bild} | ${ljudet(r)} | ${r.ansikte} |`;
const tabell = ['| Bild | Tid | Längd | Plats, kamera | Malin säger (start) | I bild | Tvättbjörnen, ljud | Ansikte |', '|---|---|---|---|---|---|---|---|', ...RADER.map(rad)].join('\n');
const md = await readFile(HÄR + 'storyboard.md', 'utf8');
await writeFile(HÄR + 'storyboard.md', md.replace(/<!-- tabell -->[\s\S]*<!-- \/tabell -->/, `<!-- tabell -->\n${tabell}\n<!-- /tabell -->`)
  .replace(/\*\*Längd:\*\*[^\n]*/, `**Längd:** ${tid(LANGD)} med 3,3 s intro (*Djuren hittar på!*), utan outro (räknat av bygg.mjs ur raderna${UPPSKATTAD ? '; ⚠ repliklängderna är uppskattade' : ''}).`));

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/`(.+?)`/g, '<code>$1</code>');
const kort = r => `<figure class="frame"><img src="frames/${r.id}.jpg" alt="Bild ${r.id}" loading="lazy"><figcaption>
  <div class="t">${r.id} · ${tid(r.t)} · ${r.d.toFixed(1)} s · ${esc(r.plats)}</div><div class="said">${esc(repl(r))}</div>
  <p>${esc(r.bild)}</p><p class="ans">Ljud: ${esc(ljudet(r))} · Ansikte: ${esc(r.ansikte)}</p></figcaption></figure>`;
await writeFile(HÄR + 'index.html', `<!doctype html>
<html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tvättbjörnen bygger i sanden</title>
<style>
:root { --paper:#fbfaf6; --card:#fff; --ink:#2a2620; --muted:#6e675c; --line:#e6e1d6; --rosa:#b8506a }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --paper:#1d1c22; --card:#26252c; --ink:#f1ede4; --muted:#a8a196; --line:#3a3842; --rosa:#f2a7b8; color-scheme:dark } }
:root[data-theme="dark"] { --paper:#1d1c22; --card:#26252c; --ink:#f1ede4; --muted:#a8a196; --line:#3a3842; --rosa:#f2a7b8; color-scheme:dark }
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
<h1>Tvättbjörnen bygger i sanden <span>storyboard</span></h1>
<p class="lede">Avsnitt 061, ${tid(LANGD)} med 3,3 s intro (*Djuren hittar på!*). En stillbild per rad i <code>storyboard.md</code>. ${UPPSKATTAD ? '⚠ Malin är inte inspelad: repliklängderna är uppskattade (0,075 s per tecken), pauserna är manusets. ' : ''}Stranden (stranden-v2), tvättbjörnen ur sin v2-rigg, gula hinken och röda spaden; gropen, vattnet, vågorna och dropparna i kod, spaden i ritintrot. Röda streckade pilar visar rörelsen. ${RADER.length} bilder.</p>
<div class="frames">${RADER.map(kort).join('\n')}</div>
</div></body></html>
`);
console.log(`${RADER.length} bilder, ${tid(LANGD)}`);

// --- animatiken (valfri) ---------------------------------------------------------------------------------------------------
if (process.argv.includes('--animatik')) {
  const lista = RADER.map(r => `file '${HÄR}frames/${r.id}.jpg'\nduration ${r.d}`).join('\n') + `\nfile '${HÄR}frames/${RADER.at(-1).id}.jpg'\n`;
  await writeFile(join(tmpdir(), 'tvattbjornen-bygger-i-sanden-lista.txt'), lista);
  const ljud = [], saknas = new Set();
  const med = (f, s, v) => existsSync(f) ? ljud.push([f, s, v]) : saknas.add(f.replace(ROT, ''));
  for (const r of RADER) {
    for (const [n, o] of r.malin || []) med(RÖST + ROST[n - 1][0] + '.m4a', r.t + o, 1.0);
    for (const [f, o, v] of r.ljud || []) if (f) med(EFF + f + ".m4a", r.t + o, v ?? 0.7);
  }
  if (saknas.size) console.log(`saknas (tyst i animatiken): ${saknas.size} filer, t.ex. ${[...saknas].slice(0, 3).join(', ')}`);
  const inn = ljud.flatMap(([f]) => ['-i', f]);
  const fil = ljud.map(([, s, v], i) => `[${i + 1}:a]adelay=${Math.round(s * 1000)}:all=1,volume=${v}[a${i}]`).join(';')
    + ';' + ljud.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${ljud.length}:normalize=0,atrim=0:${LANGD}[ut]`;
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(tmpdir(), 'tvattbjornen-bygger-i-sanden-lista.txt'), ...inn,
    '-filter_complex', fil, '-map', '0:v', '-map', '[ut]', '-vf', 'scale=1280:720,fps=25,format=yuv420p', '-c:v', 'libx264', '-crf', '24',
    '-c:a', 'aac', '-b:a', '128k', '-t', String(LANGD), HÄR + 'animatik.mp4']);
  console.log('animatik.mp4');
}
