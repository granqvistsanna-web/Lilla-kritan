// Engelska raderna för 051 (2026-12-05, som 053): node storyboard/bygg-en.mjs -> scener/rader-en.json.
// scener/rader.json är den riktiga källan (handredigerad efter J24-rundorna 25–27/11) och rader.mjs ligger efter, så bygg.mjs får inte
// köras (den skriver över rader.json). Här räknas de engelska raderna ur den svenska rader.json, som bara läses:
//  - ROST = Shannys repliker (rostdata-en.mjs, verktyg/rostdata.mjs) + PAUS efter varje replik. I 051 är Shanny lika lång som Malin
//    (114 mot 108,5 s) och den svenska filmen har redan reaktionspauser från J24-rundorna, så PAUS 0,3 och SLAG bara efter frågorna.
//  - Allt i en rad som ligger efter en replik flyttas med replikens längdskillnad; det som ligger före eller inne i repliken står kvar,
//    utom ljuden på ett ord (ORD i ord.mjs): strumporna landar på "on!", glittret på "there!"/"on!", skuttet på "Hooray!" och
//    "all the animals", elefanten poppar upp på "An elephant!", skuttet efter "Bye-bye, little leopard!".
//  - De svenska klippta replikerna (15 bara "Oj, vilken gäspning!", 41 bara "Hej då, leoparden!") är hela på engelska.
//  - SLAG: reaktionsslag i slutet av raden efter frågor och händelser, så att leopardens svar hinner synas.
//  - Leopardens hej/hej då byts till de engelska ljuden (effekter/spinn-gullig-en/, samma filnamn).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { ROST as EN_ROST } from './rostdata-en.mjs';
import { ORD } from './ord.mjs';

const HÄR = new URL('./', import.meta.url).pathname, EFF = HÄR + '../../../assets/ljud/effekter/';
const SV = JSON.parse(readFileSync(HÄR + '../scener/rader.json', 'utf8'));
const PAUS = 0.3, r3 = x => +x.toFixed(3);
const ROST = EN_ROST.map(([n, t, l]) => [n, l ? r3(l + PAUS) : 0]);   // rostdata-en.mjs: [namn, text, längd] som rader.mjs
const SLAG = { '3': 0.4, '4': 0.4, '5': 0.4, '13a': 0.4, '23': 0.4, '24': 0.4, '30': 0.4, '32': 0.4 };
// ljud som följer ett ord: rad -> [[regex, replik, ORD-nyckel]]; ljudet flyttas med ordets nya plats (replikens start + ordet)
const ORD_LJUD = {
  '12': [[/^hopp-mjuk\//, 16, 'hurra']],
  '21': [[/^glitter\//, 25, 'pa25']],
  '27': [[/^glitter\//, 31, 'pa31']],
  '32': [[/^(pop|nalle-hopp|glitter|spinn-gullig)\//, 37, 'elefant']],
  '36': [[/^hopp-mjuk\//, 41, 'gj']],
  '40': [[/^hopp-mjuk\//, 44, 'djuren']],
};
const enLjud = f => f && existsSync(EFF + f.replace('/', '-en/') + '.m4a') ? f.replace('/', '-en/') : f;

const Lsv = (n, kl) => kl ?? SV.ROST[n - 1][1], Len = n => ROST[n - 1][1];
const RADER = SV.RADER.map(r => {
  const lin = (r.malin || []).map(([n, o, , kl]) => ({ n, o, slut: o + Lsv(n, kl), dl: Len(n) - Lsv(n, kl) }));
  const flytt = o => { let s = 0; for (const l of lin) if (o >= l.slut - 1e-9) s += l.dl; return s; };
  const ny = o => r3(o + flytt(o));
  const malin = r.malin && r.malin.map(([n, o]) => [n, ny(o)]);   // [n, tid] utan svensk klippning
  const start = n => { const m = r.malin.find(x => x[0] === n); return [m[1], ny(m[1])]; };
  let ljud = r.ljud && r.ljud.map(([f, o, v]) => {
    for (const [re, n, k] of ORD_LJUD[r.id] || []) if (re.test(f)) { const [sv, en] = start(n); return [enLjud(f), r3(o - sv - ORD.sv[k] + en + ORD.en[k]), v]; }
    if (r.id === '18') {   // strumporna: flygningen följer replikens start, landningen och reaktionen följer "on!"
      const n = o < r.malin[1][1] ? 51 : 52, [sv, en] = start(n);
      if (/^strumpa\//.test(f)) return [f, r3(o - sv + en), v];
      return [enLjud(f), r3(o - sv - ORD.sv.pa[n] + en + ORD.en.pa[n]), v];
    }
    return [enLjud(f), ny(o), v];
  });
  let d = r.d + flytt(Infinity);
  if (ljud) d = Math.max(d, ...ljud.map(([, o]) => o + 0.3));
  d = r3(d + (SLAG[r.id] || 0));
  return { id: r.id, d, ...(malin ? { malin } : {}), ...(ljud ? { ljud } : {}), ...(r.musik ? { musik: true } : {}) };
});
writeFileSync(HÄR + '../scener/rader-en.json', JSON.stringify({ RADER, ROST }));
const sum = a => a.reduce((s, r) => s + r.d, 0);
console.log(`rader-en.json: ${RADER.length} rader, ${sum(RADER).toFixed(1)} s (svenska ${sum(SV.RADER).toFixed(1)} s)`);
