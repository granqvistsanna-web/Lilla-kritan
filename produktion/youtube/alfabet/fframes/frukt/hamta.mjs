// Jordgubbsriggens gemensamma tal (uttryck, poser, färger) ur uttryck.html till rigg.json. Samma för alla figurer på riggen.
//   node produktion/youtube/alfabet/fframes/frukt/hamta.mjs   (från repots rot)
import { readFileSync, writeFileSync } from 'node:fs';
const rader = readFileSync('assets/karaktarer/jordgubben-jossan/premium/uttryck.html', 'utf8').split('\n');
const del = s => { const i = rader.findIndex(r => r.startsWith(s)); let j = i; while (!/^(const|function) /.test(rader[j + 1] ?? 'const')) j++; return rader.slice(i, j + 1).join('\n'); };
const kod = ['const LINJE', 'const NEUTRAL', 'const UTTRYCK', 'const POSE0', 'const POSER'].map(del).join('\n');
const ut = new Function(`${kod}\nreturn { LINJE, MUNLINJE, MUNFARG, KIND, NEUTRAL, UTTRYCK, POSE0, POSER };`)();
// jackan porteras inte; riggens gamla 'sitter' byts mot den nya (benen ut framför, figurens tal i figurer/<namn>.json)
for (const n of ['jacka', 'jackaOppen', 'jackaY']) delete ut.POSE0[n];
ut.POSE0.sitter = 0;
ut.POSER.sitter = { namn: 'sitter', sitter: 1, armar: [6, 6] };
writeFileSync(new URL('rigg.json', import.meta.url), JSON.stringify(ut, null, 1) + '\n');
