// Engelska repliker i en bilderbok: mäter Shannys filer och skriver ROST åt avsnittet (plan-alla-avsnitt.md, fas 0, 2026-12-04).
//   node verktyg/rostdata.mjs avsnitt/NNN-namn --mall   -> en/rost-mall.txt: samma namn och ordning som avsnittets ROST, svensk text att skriva om
//   node verktyg/rostdata.mjs avsnitt/NNN-namn          -> storyboard/rostdata-en.mjs: export const ROST, längderna mätta med ffprobe
//   [--mapp namn]  röstmappen under assets/ljud/roster/ (utan -en); annars den som avsnittets kod nämner oftast
// en/rost.txt ("NN-namn  [tagg] Text" per rad) använder samma namn som ROST i storyboard/rader.mjs. Utfilen följer ROST:s ordning,
// eftersom raderna slås upp på plats i listan och ROST ofta skiljer sig från rost.txt (055, 028, 029, 061, 068, 069). En replik som
// inte används i filmen får utelämnas: den blir [namn, 0, ''] så att platserna stämmer (verktyget listar dem; kolla att de inte används).
// Tupeln får samma form som avsnittets svenska ROST ([namn, längd], [namn, längd, text] eller [namn, text, längd]).
// I rader.mjs (både node och webbläsaren):
//   const EN = globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
//   export const ROST = EN ? (await import('./rostdata-en.mjs')).ROST : [ …svenska… ];
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, join } from 'node:path';

const ROT = resolve(new URL('..', import.meta.url).pathname), args = process.argv.slice(2);
const MALL = args.includes('--mall') && !!args.splice(args.indexOf('--mall'), 1);
const SPR = args.includes('--sprak') ? args.splice(args.indexOf('--sprak'), 2)[1] : 'en';   // --sprak de: de/rost.txt -> rostdata-de.mjs (077)
const mappArg = args.includes('--mapp') ? args.splice(args.indexOf('--mapp'), 2)[1] : undefined;
const AV = resolve(args[0] ?? ''), fel = m => { console.error(m); process.exit(1); };
if (!existsSync(join(AV, 'storyboard/rader.mjs'))) fel('användning: node verktyg/rostdata.mjs avsnitt/NNN-namn [--mall] [--mapp namn]');

const SV = (await import(join(AV, 'storyboard/rader.mjs'))).ROST;
const RAD = l => l.match(/^(\S+)\s+(?:\[[^\]]*\]\s*)?(.*)$/)?.slice(1);
const las = f => existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(RAD) : [];
const textNr = r => typeof r[1] === 'string' ? 1 : 2;   // var texten ligger i avsnittets tupel

if (MALL) {
  const svText = Object.fromEntries(las(join(AV, 'rost.txt')));
  const ut = join(AV, 'en/rost-mall.txt');
  execFileSync('mkdir', ['-p', join(AV, 'en')]);
  writeFileSync(ut, SV.map(r => `${r[0]}  ${r[textNr(r)] ?? svText[r[0]] ?? ''}`).join('\n') + '\n');
  console.log(`${ut}: ${SV.length} rader i ROST-ordning. Skriv om texten (engelska-manus.md) och spara som en/rost.txt.`);
  process.exit(0);
}

// röstmappen: --mapp, annars den mapp under roster/ som avsnittets kod nämner oftast
let mapp = mappArg;
if (!mapp) {
  const n = {}, gå = d => { for (const e of readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory() && !['aldre', 'film', 'node_modules', 'stills'].includes(e.name)) gå(join(d, e.name));
    else if (/\.(m?js|html)$/.test(e.name)) for (const m of readFileSync(join(d, e.name), 'utf8').matchAll(/roster\/([a-z0-9-]+)|(?:ROSTMAPP\s*=\s*|rost:\s*)'([a-z0-9-]+)'/g)) { const k = m[1] ?? m[2]; n[k] = (n[k] ?? 0) + 1; } } };
  gå(AV);
  mapp = Object.entries(n).filter(([k]) => !/-(en|de|pl)$/.test(k)).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!mapp) fel('hittar ingen röstmapp i koden: ange --mapp');
}
const ROSTER = join(ROT, 'assets/ljud/roster', mapp + '-' + SPR);

const EN = las(join(AV, SPR + '/rost.txt'));
if (!EN.length) fel(`${AV}/en/rost.txt saknas (gör en mall med --mall)`);
const fels = [], ENT = Object.fromEntries(EN), SVN = new Set(SV.map(r => r[0]));
const okand = EN.filter(([namn]) => !SVN.has(namn)).map(([namn]) => namn);
if (okand.length) fels.push(`finns inte i ROST (stavning?): ${okand.join(', ')}`);
const saknas = EN.filter(([namn]) => !existsSync(join(ROSTER, namn + '.m4a'))).map(([namn]) => namn);
if (saknas.length) fels.push(`saknas i ${ROSTER}: ${saknas.join(', ')}`);
if (fels.length) fel(fels.join('\n'));

const langd = namn => +(+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', join(ROSTER, namn + '.m4a')])).toFixed(2);
const tomma = [];
const ROST = SV.map(r => { const namn = r[0], text = ENT[namn], l = text == null ? (tomma.push(namn), 0) : langd(namn);
  return r.length === 2 ? [namn, l] : textNr(r) === 1 ? [namn, text ?? '', l] : [namn, l, text ?? '']; });
if (tomma.length) console.error(`inte i en/rost.txt (längd 0, ska inte användas i filmen): ${tomma.join(', ')}`);
const ut = join(AV, 'storyboard/rostdata-' + SPR + '.mjs');
writeFileSync(ut, `// Skriven av verktyg/rostdata.mjs ur ${SPR}/rost.txt och assets/ljud/roster/${mapp}-${SPR}/ (ffprobe). Ändra inte för hand: kör om.\nexport const ROST = [\n${ROST.map(r => '  ' + JSON.stringify(r)).join(',\n')},\n];\n`);
console.log(`${ut}: ${ROST.length - tomma.length} repliker, ${ROST.reduce((s, r) => s + r[textNr(r) === 1 ? 2 : 1], 0).toFixed(1)} s (${mapp}-${SPR})`);
