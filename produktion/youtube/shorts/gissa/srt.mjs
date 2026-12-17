// Skriver SRT för alla Gissa-Shorts (sv + en + de + pl) ur sidornas egna ljudlistor (window.LJUD) och manusens texter.
//   node produktion/youtube/shorts/gissa/srt.mjs   -> produktion/youtube/shorts/undertexter/gissa-<ord>(-en).srt
//   --mix: sidorna i mixläget (?liggande&mix, utan intro och hej då; -sist med hej då, ?sist) -> undertexter/mix/gissa-<ord>{-sist}(-en).srt
//          för Gissa-mixarna (produktion/youtube/mix/gissa-bygg.sh); Shortsens egna srt rörs inte
//   --mix --ljudforst: Gissa ljudet (?ljudforst, lätet före ritandet) -> undertexter/mix/gissa-<ord>-ljud{-sist}(-en).srt
import { createServer } from 'node:http';
import { readFile, writeFile, readdir, access, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

const MIX = process.argv.includes('--mix'), LJF = MIX && process.argv.includes('--ljudforst');   // --mix --ljudforst: Gissa ljudet, gissa-<ord>-ljud{-sist}(-en).srt
const ROT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..'), G = 'produktion/youtube/shorts/gissa', UT = join(ROT, 'produktion/youtube/shorts/undertexter', MIX ? 'mix' : '');
const md = await readFile(join(ROT, G, 'ljud-att-gora.md'), 'utf8');
const ren = s => s.replace(/\[[a-z ]+\]\s*/g, '').trim();
const SV = {}, EN = {};
for (const m of md.matchAll(/\| `assets\/ljud\/roster\/([a-z0-9-]+)\.m4a` \| `([^`]+)` \|/g)) SV[m[1]] ??= ren(m[2]);
for (const m of md.matchAll(/^\| ([1-5]) \| `([^`]+)`[^|]* \| `([^`]+)`[^|]* \| `([^`]+)`[^|]* \| `([^`]+)`[^|]* \|$/gm))   // [^|]*: gamla texten inom parentes
  ['intro', 'hmm', 'vad-kan-det-vara', 'hej-da'].forEach((k, i) => EN[`${k}-${m[1]}`] = ren(m[i + 2]));
const hello = (md.split('### Hello')[1] ?? '').split('\n## ')[0];   // bara Hello-listan
for (const m of hello.matchAll(/^([1-5])\. `([^`]+)`/gm)) EN[`hello-${m[1]}`] = ren(m[2]);
const manus = async sprak => Object.fromEntries((await readFile(join(ROT, G, sprak, 'rost.txt'), 'utf8')).split('\n').filter(Boolean).map(l => l.match(/^(\S+)\s+(.+)$/)).map(([, k, t]) => [k.split('/').pop(), ren(t)]));   // svar och saga tas ur c.tal
const DE = await manus('de'), PL = await manus('pl');
const TXT = { sv: SV, en: EN, de: DE, pl: PL };
const SAML = { de: DE, pl: PL, sv: { 'var-ar-kon': 'Var är kon?', 'dar-ar-kon': 'Där är kon!' }, en: { 'var-ar-kon': 'Where is the cow?', 'dar-ar-kon': "There's the cow!" } };

const server = createServer(async (req, res) => {
  try {
    const fil = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    // Bildkonturerna importeras som JavaScript-moduler, som kräver rätt MIME-typ.
    if (/\.m?js$/.test(fil)) res.setHeader('Content-Type', 'text/javascript');
    res.end(await readFile(join(ROT, fil)));
  } catch { res.statusCode = 404; res.end(); }
}).listen(0);
const port = server.address().port;
const finns = f => access(join(ROT, f)).then(() => true, () => false);
const langd = f => +execFileSync('ffprobe', ['-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', join(ROT, f)]).toString();
const tid = s => { const ms = Math.round(s * 1000); return new Date(ms).toISOString().slice(11, 23).replace('.', ','); };

const b = await chromium.launch(), p = await b.newPage();
const sidor = [];
for (const tema of process.env.TEMA?.split(',') ?? ['bondgarden', 'fordon', 'lekplatsen', 'skogen'])   // TEMA=skogen: bara ett tema
  for (const ord of (await readdir(join(ROT, G, tema))).sort()) if (await finns(`${G}/${tema}/${ord}/index.html`)) sidor.push([tema, ord]);
const fel = [];
if (MIX) await mkdir(UT, { recursive: true });
for (const [tema, ord] of sidor) for (const sprak of ['sv', 'en', 'de', 'pl']) for (const sist of MIX ? ['', '-sist'] : ['']) {
  if (sprak !== 'sv' && !await finns(`${G}/${tema}/${ord}/${sprak}`)) continue;   // ingen inläsning på språket än
  const q = MIX ? `liggande&mix${LJF ? '&ljudforst' : ''}${sist ? '&sist' : ''}` : 'staende';
  await p.goto(`http://localhost:${port}/${G}/${tema}/${ord}/index.html?${q}${sprak === 'sv' ? '' : '&' + sprak}`, { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.ready);
  const ljud = await p.evaluate(() => window.LJUD.map(c => ({ t: c.t, fil: c.fil, tal: c.tal })));
  const rader = [];
  for (const c of ljud) {
    const fil = c.fil.replace(/^\//, ''), namn = fil.split('/').pop().replace('.m4a', '');
    let text;
    if (fil.includes('/roster/')) text = TXT[sprak][namn] ?? (/^(hor-du|vem-later-sa)-/.test(namn) ? c.tal : undefined);   // Gissa ljudets repliker: texten ur sidan
    else if (/\/(svar|saga)\.m4a$/.test(fil)) text = c.tal;
    else if (SAML[sprak][namn]) text = SAML[sprak][namn];
    else continue;   // effekter och musik
    if (!await finns(fil)) continue;   // tyst i renderingen
    if (!text) { fel.push(`${tema}/${ord} ${sprak}: ingen text för ${fil}`); continue; }
    rader.push([c.t, c.t + langd(fil), text]);
  }
  rader.sort((a, b) => a[0] - b[0]);
  const namn = ord === 'samling' ? `gissa-${tema}-samling` : `gissa-${ord}`;
  await writeFile(join(UT, `${namn}${LJF ? '-ljud' : ''}${sist}${sprak === 'sv' ? '' : '-' + sprak}.srt`), rader.map(([a, e, t], i) => `${i + 1}\n${tid(a)} --> ${tid(e)}\n${t}\n`).join('\n'));
}
await b.close(); server.close();
console.log(`${sidor.length * (MIX ? 4 : 2)} SRT`); fel.forEach(f => console.log(f));
