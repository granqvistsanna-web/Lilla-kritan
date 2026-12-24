// Engelska raderna för 053 (2026-12-04): node storyboard/bygg-en.mjs -> scener/sovrummet/rader-en.json.
// 053 är kodtyp C: scener/sovrummet/rader.json är den riktiga källan (handredigerad sedan 26/11) och rader.mjs ligger efter,
// så bygg.mjs får inte köras (den skriver över rader.json). Här räknas de engelska raderna ur den svenska rader.json, som bara läses:
//  - ROST = Shannys repliker (rostdata-en.mjs, verktyg/rostdata.mjs) + PAUS efter varje replik (Shanny är snabbare än Malin, Sanna 4/12).
//  - Allt i en rad som ligger efter en replik flyttas med replikens längdskillnad (som formlerna 0.3 + L(n) + … i rader.mjs och scenen);
//    det som ligger före eller inne i repliken står kvar (fysik och kast räknas från radens start), utom orden i ORD (ord.mjs):
//    plopp/klonk/glitter på "plop!" (31, 34, 39) och hålens glimt på "circle, square, triangle" (41).
//  - En replik som går över i nästa rad (37 i 25a) flyttar nästa rad i stället.
//  - SLAG: reaktionsslag i slutet av raden efter frågor och händelser, så att leopardens svar hinner synas.
//  - Leopardens hej/hej då byts till de engelska ljuden (effekter/spinn-gullig-en/, samma filnamn).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { ORD } from './ord.mjs';

// PL=1 / DE=1 (eller --pl / --de): samma räkning för polska och tyska -> rader-pl.json / rader-de.json (2026-12-23).
const SPR = ['pl', 'de'].find(s => process.env[s.toUpperCase()] === '1' || process.argv.includes('--' + s)) || 'en';
const { ROST: EN_ROST } = await import(`./rostdata-${SPR}.mjs`), O = ORD[SPR];   // O = språkets ordtider
const HÄR = new URL('./', import.meta.url).pathname, EFF = HÄR + '../../../assets/ljud/effekter/';
const SV = JSON.parse(readFileSync(HÄR + '../scener/sovrummet/rader.json', 'utf8'));
// Bara svenska: rad 31 väntar ut mjau-spinn (0,67 s under "Hej då, leoparden!" i sv, EN-QA 2026-12-06). I EN slutar mjauet redan 0,07 s
// in i repliken, så EN räknas från de gamla värdena och rader-en.json blir oförändrad.
const SV_BARA = { '31': { d: 4.36, malin: [[45, 0.4]], ljud: [['spinn-gullig/spinn-gullig-8c', 3.51, null]] } };
SV.RADER = SV.RADER.map(r => SV_BARA[r.id] ? { ...r, ...SV_BARA[r.id] } : r);
const PAUS = 0.6, r3 = x => +x.toFixed(3);
const ROST = EN_ROST.map(([n, l, t]) => [n, l ? r3(l + PAUS) : 0, t]);
const SLAG = { '1': 0.6, '1b': 0.5, '2': 0.6, '4': 0.6, '5c': 0.6, '6': 0.4, '8': 0.6, '9': 0.6, '10c': 0.6, '11': 0.6, '11b': 0.6, '13': 0.4,
  '14': 0.4, '15': 0.6, '16': 0.4, '17': 0.6, '19': 0.6, '20': 0.4, '20b': 0.4, '22': 0.6, '23': 0.6, '24': 0.4, '26': 0.6, '27c': 0.4,
  '28': 0.6, '29': 0.4, '30': 0.6, '30b': 0.6, '31': 0.4, '32': 0.4 };
const FAST = { '21': true };
const FASTD = { '10b': 1.7 };   // gisspausen: tystnaden under 3 s (EN-QA 2026-12-05; med 2,8 s blev den 4,1 s)   // kastet (S0 + 2,0 i scenen), tassen och dunsen när fyrkanten landar räknas från radens start
const ORD_RAD = { '20': 31, '22': 34, '27b': 39 };   // ploppet: plopp, klonk −0,04, glitter +0,05 följer ordet
const plopp = (ord, n, L) => L(n) - ord.plopp[n];   // s in i repliken
// Leopardens "hej då" (8c, 8e) säger det på svenska: saknas det på språket blir det det ordlösa förtjusta 2 / 2b. "Hej!" (1d) får vara kvar i pl/de.
const ORDLOST = { 'spinn-gullig/spinn-gullig-8c': 'spinn-gullig/spinn-gullig-2', 'spinn-gullig/spinn-gullig-8e': 'spinn-gullig/spinn-gullig-2b' };
const enLjud = f => f && existsSync(EFF + f.replace('/', `-${SPR}/`) + '.m4a') ? f.replace('/', `-${SPR}/`) : SPR !== 'en' && ORDLOST[f] || f;

const Lsv = n => SV.ROST[n - 1][1], Len = n => ROST[n - 1][1];
let bar = 0;   // skillnaden från en replik som gick över i den här raden
const RADER = SV.RADER.map(r => {
  const lin = (r.malin || []).map(([n, o]) => ({ n, o, slut: o + Lsv(n), dl: Len(n) - Lsv(n) }));
  const flytt = o => { let s = bar; for (const l of lin) if (o >= l.slut - 1e-9) s += l.dl; return s; };
  const ny = o => r3(FAST[r.id] ? o : o + flytt(o));   // inne i en replik flyttar bara de repliker som redan slutat
  const malin = r.malin && r.malin.map(([n, o]) => [n, r3(o + flytt(o))]);
  let ljud = r.ljud && r.ljud.map(([f, o, v]) => [enLjud(f), ny(o), v]);
  if (ORD_RAD[r.id]) {   // plopp-raden: ljuden på ordet följer det engelska "plop!"
    const n = ORD_RAD[r.id], [, o] = r.malin.find(m => m[0] === n), gammal = o + plopp(ORD.sv, n, Lsv), nytt = o + flytt(o) + plopp(O, n, Len);
    ljud = r.ljud.map(([f, x, v]) => [enLjud(f), /^(plopp|klonk|glitter)\//.test(f) ? r3(x - gammal + nytt) : ny(x), v]);
  }
  if (r.id === '29') {   // hålen glimtar på orden i 41
    let i = 0; ljud = r.ljud.map(([f, x, v]) => [f, /^glimt\//.test(f) ? O.glimt[i++] : ny(x), v]);
  }
  const over = lin.filter(l => l.slut > r.d + 1e-9);   // repliken fortsätter i nästa rad
  let d = r.d + flytt(Infinity) - over.reduce((s, l) => s + l.dl, 0);
  if (FAST[r.id]) d = Math.max(r.d, d);
  bar = over.reduce((s, l) => s + l.dl, 0);
  d = r3(FASTD[r.id] ?? d + (SLAG[r.id] || 0));
  return { id: r.id, d, ...(malin ? { malin } : {}), ...(ljud ? { ljud } : {}) };
});
writeFileSync(HÄR + `../scener/sovrummet/rader-${SPR}.json`, JSON.stringify({ RADER, ROST }));
const sum = a => a.reduce((s, r) => s + r.d, 0);
console.log(`rader-${SPR}.json: ${RADER.length} rader, ${sum(RADER).toFixed(1)} s (svenska ${sum(SV.RADER).toFixed(1)} s)`);
