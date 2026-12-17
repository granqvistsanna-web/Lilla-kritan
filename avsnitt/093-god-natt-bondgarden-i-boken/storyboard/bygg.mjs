// 093 (kopia av 090:s, utan kort.html; nattmattan med syrsor, ljud med längd/toning och de bearbetade ljuden ur grind 4) Bildstoryboarden för ett avsnitt i Kritans bok (stillbilderna i three.js-boken). Namnen läses ur rader.mjs och mappen. Kör från repots rot:
//   node avsnitt/NNN-namn/storyboard/bygg.mjs              stillbilderna (frames/<id>.jpg), index.html och tabellen i storyboard.md
//   node avsnitt/NNN-namn/storyboard/bygg.mjs --animatik   dessutom animatik.mp4: stillbilderna i radernas längd och de ljud som finns på sina tider
// Raderna står i rader.mjs, scenerna i scen.html. Kostar inga krediter.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { RADER, ROST, UPPSKATTAD, TITEL, ROSTMAPP, MATTA } from './rader.mjs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const EFF = ROT + 'assets/ljud/effekter/', RÖST = ROT + 'assets/ljud/roster/' + ROSTMAPP + '/';
// scenens tider (grind 6): scener/boken/rader.json
await mkdir(HÄR + '../scener/boken', { recursive: true });
await writeFile(HÄR + '../scener/boken/rader.json', JSON.stringify({ RADER: RADER.map(({ id, d, malin, ljud }) => ({ id, d, malin, ljud })), ROST }));
let t = 0; for (const r of RADER) { r.t = t; t += r.d; }
const LANGD = t, tid = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;

// --- stillbilderna ---------------------------------------------------------------------------------------------------------
const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.jpeg': 'image/jpeg', '.js': 'text/javascript', '.mjs': 'text/javascript' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), bas = `http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}`;
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}scen.html`);
await p.waitForFunction(() => window.klar, null, { timeout: 120000 });
await mkdir(HÄR + 'frames', { recursive: true });
for (const r of RADER) {
  await p.evaluate(s => window.rad(s), r.s); await p.waitForTimeout(80);
  await (await p.$('canvas')).screenshot({ path: `${HÄR}frames/${r.id}.jpg`, type: 'jpeg', quality: 86 });
}
await b.close(); srv.close();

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
:root { --paper:#fbfaf6; --card:#fff; --ink:#2a2620; --muted:#6e675c; --line:#e6e1d6; --rosa:#2F3A6B }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --paper:#1d1c22; --card:#26252c; --ink:#f1ede4; --muted:#a8a196; --line:#3a3842; --rosa:#9fb0f0; color-scheme:dark } }
:root[data-theme="dark"] { --paper:#1d1c22; --card:#26252c; --ink:#f1ede4; --muted:#a8a196; --line:#3a3842; --rosa:#9fb0f0; color-scheme:dark }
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
<p class="lede">${tid(LANGD)} med introt. En stillbild per rad i <code>storyboard.md</code>. ${UPPSKATTAD ? '⚠ Malin är inte inspelad: repliklängderna är uppskattade (0,075 s per tecken), pauserna är manusets. ' : ''}Stillbilderna är ritade i three.js-boken (Kritans bok). Djuren är 075:s kort och sovläge A ur grind 2; rörelserna (gäspningar, traktorn, kritan som färgar) kommer i scenen (grind 6).</p>
<div class="frames">${RADER.map(kort).join('\n')}</div>
</div></body></html>
`);
console.log(`${RADER.length} bilder, ${tid(LANGD)}`);

// --- animatiken (valfri) ---------------------------------------------------------------------------------------------------
if (process.argv.includes('--animatik')) {
  const lista = RADER.map(r => `file '${HÄR}frames/${r.id}.jpg'\nduration ${r.d}`).join('\n') + `\nfile '${HÄR}frames/${RADER.at(-1).id}.jpg'\n`;
  await writeFile(join(tmpdir(), ROSTMAPP + '-lista.txt'), lista);
  const ljud = [], saknas = new Set();
  const med = (f, s, v) => existsSync(f) ? ljud.push([f, s, v]) : saknas.add(f.replace(ROT, ''));
  // jamn: förstärkningen som ger filen topp -6 dBFS, så att vol i rader.mjs betyder samma sak för alla
  const TOPP = {}, jamn = f => existsSync(f) ? TOPP[f] ??= 10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)[1])) / 20) : 1;
  // de bearbetade ljuden ur grind 4 (ljud/provlyssna-ljud.py), som tillfälliga filer
  const SPEC = { MOTORSTOPP: ['tuff-tuff/tuff-tuff-2', 'atrim=0:4,asetrate=44100*0.92,aresample=44100,lowpass=f=2500,afade=t=out:st=1.2:d=2.8'],
    GASP_KO: ['gaspning/gaspning-2', 'asetrate=44100*0.82,aresample=44100'], GASP_LAMM: ['gaspning/gaspning-2', 'asetrate=44100*1.18,aresample=44100,atrim=0:1.3,afade=t=out:st=1.0:d=0.3'] };
  const ljudfil = (f, o = {}) => { let [k, af] = SPEC[f] || [f, ''];
    if (o.langd) af = (af ? af + ',' : '') + `atrim=0:${o.langd},afade=t=out:st=${o.langd - (o.fade ?? 0.5)}:d=${o.fade ?? 0.5}`;
    if (!af) return EFF + k + '.m4a';
    const ut = join(tmpdir(), `093-${f.replace(/\W/g, '-')}-${o.langd ?? ''}.wav`); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', EFF + k + '.m4a', '-af', af + ',aresample=44100', ut]); return ut; };
  // nattmattan från rad 03, i loop (syrsor-1 är 30 s), med 2 s överlapp
  const [MF, MV] = MATTA, mf = EFF + MF + '.m4a', ml = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mf]);
  const m0 = RADER.find(r => r.id === '03').t, m1 = RADER.find(r => r.id === '31').t + 2;
  for (let s = m0; s < m1; s += ml - 2) med(ljudfil(MF, { langd: +Math.min(ml, m1 - s + 1).toFixed(2), fade: 2 }), s, MV * jamn(mf));
  for (const r of RADER) {
    for (const [n, o] of r.malin || []) med(RÖST + ROST[n - 1][0] + '.m4a', r.t + o, 1.0);
    for (const [f, o, v, op] of r.ljud || []) if (f) { const ff = ljudfil(f, op); med(ff, r.t + o, (v ?? 0.6) * jamn(SPEC[f] || op ? ff : EFF + f + '.m4a')); }
  }
  if (saknas.size) console.log(`saknas (tyst i animatiken): ${saknas.size} filer, t.ex. ${[...saknas].slice(0, 3).join(', ')}`);
  const inn = ljud.flatMap(([f]) => ['-i', f]);
  const fil = ljud.map(([, s, v], i) => `[${i + 1}:a]adelay=${Math.round(s * 1000)}:all=1,volume=${v}[a${i}]`).join(';')
    + ';' + ljud.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${ljud.length}:normalize=0,alimiter=limit=0.84:level=false,atrim=0:${LANGD}[ut]`;
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(tmpdir(), ROSTMAPP + '-lista.txt'), ...inn,
    '-filter_complex', fil, '-map', '0:v', '-map', '[ut]', '-vf', 'scale=1280:720,fps=25,format=yuv420p', '-c:v', 'libx264', '-crf', '24',
    '-c:a', 'aac', '-b:a', '128k', '-t', String(LANGD), HÄR + 'animatik.mp4']);
  console.log('animatik.mp4');
  // kontaktarket: alla stillbilder i radernas ordning, 8 per rad (ffmpeg här saknar drawtext: ordningen är tabellens)
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...RADER.flatMap(r => ['-i', `${HÄR}frames/${r.id}.jpg`]), '-filter_complex',
    RADER.map((r, i) => `[${i}:v]scale=320:180[v${i}]`).join(';') + ';' + RADER.map((_, i) => `[v${i}]`).join('')
    + `xstack=inputs=${RADER.length}:layout=` + RADER.map((_, i) => `${(i % 8) * 320}_${Math.floor(i / 8) * 180}`).join('|') + ':fill=black',
    '-frames:v', '1', '-q:v', '4', HÄR + 'kontaktark.jpg']);
  console.log('kontaktark.jpg');
}
