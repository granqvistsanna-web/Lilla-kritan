// Animatiken till 109 Vad gör älgen? (grind 5): stillbilder ur älgens och kaninens riggar på det benvita papperet, med Malin, ljuden och musiken.
//   node avsnitt/109-vad-gor-algen/storyboard/bygg.mjs [--bara 07,08]     stillbilderna (frames/), index.html, storyboard.md, kontaktark.jpg
//   … --animatik                                                         dessutom animatik.mp4
// Raderna: rader.mjs. Papperet: papper.html. Byggd ur 103:s bygg.mjs; bilderna ur riggarna sparas i kort/ och görs bara om när koden ändras.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join, extname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { RADER, ROST, MARKEN, MUSIK, ROSTMAPP } from './rader.mjs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname, EFF = ROT + 'assets/ljud/effekter/';
const arg = n => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1]; }, BARA = arg('--bara')?.split(',');
let t = 0; for (const r of RADER) { r.t = t; t += r.d; }
const LANGD = t, tid = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
await mkdir(HÄR + 'frames', { recursive: true }); await mkdir(HÄR + 'kort', { recursive: true });

const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpeg': 'image/jpeg', '.js': 'text/javascript', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), BAS = `http://localhost:${srv.address().port}/`;

// ---- figurerna ur riggsidorna: genomskinliga bilder, fötterna i (960, gy) ----
const SIDOR = { alg: ['algen-ella', 'bara=neutral&pose=neutral'], apple: ['algen-ella', 'rorelse=apple'], spade: ['algen-ella', 'rorelse=grava'], kana: ['algen-ella', 'rorelse=rutschkana'], gunga: ['algen-ella', 'rorelse=gunga'], kanin: ['kaninen-kanel', 'bara=neutral&pose=neutral'] };
const ren = s => s.normalize('NFD').replace(/[^a-z]/g, '');   // filnamn utan å, ä, ö
const sidor = {}, MITT = existsSync(HÄR + 'kort/mitt.json') ? JSON.parse(readFileSync(HÄR + 'kort/mitt.json')) : {};
async function sida(n) { if (sidor[n]) return sidor[n];
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1.5 }); p.on('pageerror', e => console.error(n, 'sidfel:', e.message));
  await p.goto(`${BAS}assets/karaktarer/${SIDOR[n][0]}/premium/uttryck.html?${SIDOR[n][1]}`); await p.waitForTimeout(1200);
  await p.evaluate(n => { window.stilla = true; document.body.style.cssText = 'margin:0;background:transparent;display:block'; const s = document.querySelector('svg'); s.style.width = '1920px';
    s.querySelector(':scope > rect')?.remove(); document.getElementById('etiketter')?.remove(); document.querySelector('#scen > rect')?.remove();
    window.FIG = document.querySelector('#figurer > g');
    if (n === 'spade') document.querySelectorAll('.jord-bak,.jord-hog,.jord-flyg,.jord-fram').forEach(e => e.remove()), window.FIG.jord = false;
  }, n);
  return sidor[n] = p; }
async function fanga({ sida: n, kod, x = 0 }) {
  const id = n + '-' + createHash('md5').update(kod).digest('hex').slice(0, 8), fil = `${HÄR}kort/${id}.png`;
  if (!existsSync(fil) || !MITT[id]) { const p = await sida(n);
    // kod ger [f, p]; på kana och gunga ritar render(t) först sakerna, sedan läggs ansiktet på
    MITT[id] = await p.evaluate(([n, kod]) => { const g = window.FIG; g.style.display = '';
      let m = /^@([\d.]+)(.*)$/s.exec(kod);
      if (m) { render(+m[1]); if (m[2] === 'tom') g.style.display = 'none'; else if (m[2]) { const [f, p] = ROR[n === 'kana' ? 'rutschkana' : 'gunga'](+m[1]); const u = (0, eval)(`(f=>(${m[2]}))`)(f); rita(g, { ...u, armar: f.armar, luta: f.luta, strack: f.strack }, p); } }
      else { const [f, p] = (0, eval)(kod); g.setAttribute('transform', `translate(960 1000) scale(${n === 'kanin' ? 0.7 : 0.75}) translate(-512 ${-FOTTER})`); g.ansikte = f; g.pose = p; rita(g, f, p); }
      document.querySelector('svg').setAttribute('viewBox', '0 0 1920 1080'); document.getElementById('boilskala')?.setAttribute('scale', 2.5); document.getElementById('brus')?.setAttribute('seed', 3);
      const k = g.querySelector('.kropp').getBoundingClientRect(); return [k.x + k.width / 2, k.y + k.height / 2]; }, [n, kod]);
    await p.waitForTimeout(60); await p.screenshot({ path: fil, omitBackground: true }); writeFileSync(HÄR + 'kort/mitt.json', JSON.stringify(MITT)); }
  return { fil: `/${fil.slice(ROT.length)}`, gy: n === 'kana' ? 1045 : 1000, mitt: MITT[id] }; }
async function fyll(S) { const ut = { ...S, lager: [] };
  for (const l of S.lager || []) { if (!l.sida) { ut.lager.push(l); continue; }
    const F = await fanga(l), s = l.s || 1; ut.lager.push({ ...l, ...F, sida: undefined, kod: undefined });
    if (S.folj === l.n && l.n) { const z = S.z || 1, mx = l.x + (l.spegel ? -1 : 1) * (F.mitt[0] - 960) * s, my = (l.y ?? 900) + (F.mitt[1] - F.gy) * s; ut.kam = { x: mx + (S.dx || 0), y: my + (S.dy || 0), z }; } }
  ut.marken = (S.marken || []).map(m => ({ ...MARKEN[m.ord], ...m, bild: `/${HÄR.slice(ROT.length)}kort/marke-${ren(m.ord)}.png?${Date.now()}`, kod: undefined })); return ut; }

const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.error('sidfel:', e.message)); p.on('console', m => m.type() === 'error' && console.error('papper:', m.text()));
await p.goto(`${BAS}${HÄR.slice(ROT.length)}papper.html`); await p.waitForFunction(() => window.klar);
for (const [ord, m] of Object.entries(MARKEN)) { if (BARA && existsSync(`${HÄR}kort/marke-${ren(ord)}.png`) && !BARA.includes('marken')) continue;
  await p.evaluate(s => window.visa(s, true), await fyll(m.bild)); await p.screenshot({ path: `${HÄR}kort/marke-${ren(ord)}.png`, omitBackground: true, clip: { x: 420, y: 0, width: 1080, height: 1080 } }); }
let antal = 0;
for (const r of RADER) for (const [i, [, S]] of r.vyer.entries()) { antal++;
  if (BARA && !BARA.includes(r.id)) continue;
  await p.evaluate(s => window.visa(s), await fyll(S)); await p.screenshot({ path: `${HÄR}frames/${r.id}-${i}.jpg`, type: 'jpeg', quality: 88 }); }
await b.close(); srv.close();

// ---- tabellen, index.html och kontaktarket ----
const nr = id => ROST.findIndex(q => q[0].startsWith(id + '-')), repl = r => r.malin.map(([n, o]) => `*"${ROST[nr(n)][2]}"* (${tid(r.t + o)})`).join(' … ') || '–';
const ljudet = r => [...new Set(r.ljud.map(l => `\`${l[0].split('/').pop()}\``))].join(', ') || '–', visad = r => r.vyer[r.visa ?? 0] && `${r.id}-${r.visa ?? 0}.jpg`;
const tabell = ['| Rad | Tid | Längd | I bild | Malin säger (start) | Ljud |', '|---|---|---|---|---|---|', ...RADER.map(r => `| [${r.id}](frames/${visad(r)}) | ${tid(r.t)} | ${r.d.toFixed(1)} s | ${r.bild} | ${repl(r)} | ${ljudet(r)} |`)].join('\n');
await writeFile(HÄR + 'storyboard.md', `# 109 Vad gör älgen? – animatiken (grind 5)\n\nGjord av \`bygg.mjs\` ur \`rader.mjs\`: ändra där, inte här. ${RADER.length} rader, ${antal} stillbilder, **${tid(LANGD)}** utan prenumerera-kortet och outrot.\n\n${tabell}\n`);
const esc = s => s.replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/`(.+?)`/g, '<code>$1</code>');
await writeFile(HÄR + 'index.html', `<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>109 storyboard</title><style>body{font:15px/1.45 system-ui;margin:32px;background:#faf8f2;color:#2a2620}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}img{width:100%;border:1px solid #e6e1d6;border-radius:8px}figure{margin:0}small{color:#6e675c}</style><h1>109 Vad gör älgen?</h1><p>${tid(LANGD)}, ${antal} bilder</p><main>${RADER.map(r => `<figure><img loading="lazy" src="frames/${visad(r)}" alt="${r.id}"><figcaption><b>${r.id}</b> <small>${tid(r.t)}, ${r.d.toFixed(1)} s</small><br>${esc(repl(r))}<br>${esc(r.bild)}<br><small>${esc(ljudet(r))}</small></figcaption></figure>`).join('')}</main></html>`);
console.log(`${RADER.length} rader, ${antal} bilder, ${tid(LANGD)}`);

if (process.argv.includes('--animatik')) {
  const rutor = []; for (const r of RADER) r.vyer.forEach(([s], i) => rutor.push([r.t + s, `${HÄR}frames/${r.id}-${i}.jpg`]));
  await writeFile(join(tmpdir(), '109-lista.txt'), rutor.map(([s, f], i) => `file '${f}'\nduration ${((rutor[i + 1]?.[0] ?? LANGD) - s).toFixed(3)}`).join('\n') + `\nfile '${rutor.at(-1)[1]}'\n`);
  const TOPP = {}, jamn = f => TOPP[f] ??= 10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)[1])) / 20);   // topp −6 dBFS, så att vol betyder samma sak för alla
  const ljud = [];
  // 46, 57 och 58 är de lugnaste orden och lyfts lite
  for (const r of RADER) { for (const [n, o] of r.malin) ljud.push([`${ROT}assets/ljud/roster/${ROSTMAPP}/${ROST[nr(n)][0]}.m4a`, r.t + o, { 46: 1.4, 57: 1.4, 58: 1.6 }[n] ?? 1]);
    for (const [f, o, v = 0.4, x] of r.ljud) { const fil = `${EFF}${f}.m4a`; if (!existsSync(fil)) throw new Error('saknas ' + fil); ljud.push([fil, r.t + o, v * jamn(fil), x]); } }
  const sov = RADER.find(r => r.id === '43').t, ark = RADER.find(r => r.id === '49').t, hej = RADER.find(r => r.id === '59').t;
  const fil = ljud.map(([, s, v, x], i) => `[${i + 1}:a]aresample=44100,aformat=channel_layouts=stereo,${x ? `atrim=0:${x.langd},afade=t=out:st=${x.langd - 0.3}:d=0.3,` : ''}adelay=${Math.round(s * 1000)}:all=1,volume=${v.toFixed(4)}[a${i}]`).join(';')
    + `;[${ljud.length + 1}:a]aresample=44100,aformat=channel_layouts=stereo,volume='${MUSIK.vol}*(1-0.5*between(t,${sov},${ark})-0.5*gte(t,${hej}))':eval=frame,afade=t=in:d=1.5,afade=t=out:st=${LANGD - 3}:d=3[mus];`
    + ljud.map((_, i) => `[a${i}]`).join('') + `[mus]amix=inputs=${ljud.length + 1}:normalize=0:duration=longest,alimiter=limit=0.84:level=false,atrim=0:${LANGD}[ut]`;
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(tmpdir(), '109-lista.txt'), ...ljud.flatMap(([f]) => ['-i', f]), '-stream_loop', '-1', '-i', ROT + MUSIK.fil,
    '-filter_complex', fil, '-map', '0:v', '-map', '[ut]', '-vf', 'fps=25,scale=1280:720,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-c:a', 'aac', '-b:a', '160k', '-t', String(LANGD), HÄR + 'animatik.mp4']);
  console.log('animatik.mp4'); }
