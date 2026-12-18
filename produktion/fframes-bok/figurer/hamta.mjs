// Riggens tal ur figurens uttryck.html till JSON, så att Rust-riggen (src/rigg.rs) läser samma uttryck, poser och mått som JS-riggen.
// node produktion/fframes-bok/figurer/hamta.mjs kaninen-kanel   (från repots rot) → produktion/fframes-bok/figurer/kaninen-kanel.json
import { readFileSync, writeFileSync } from 'node:fs';
const mapp = process.argv[2], rader = readFileSync(`assets/karaktarer/${mapp}/premium/uttryck.html`, 'utf8').split('\n');
const fran = s => rader.findIndex(r => r.startsWith(s)), till = i => { let j = i; while (!/^(const|function) /.test(rader[j + 1] ?? 'const')) j++; return j; };
const del = s => { const i = fran(s); if (i < 0) return ''; return rader.slice(i, till(i) + 1).join('\n'); };
const kod = ['const RIGG', 'const OGON', 'const KAWAII', 'const LINJE', 'const NEUTRAL', 'const UTTRYCK', 'const POSE0', 'const POSER', 'const HAND', 'const KLAPP =', 'const KLAPPNY', 'const RORELSE'].map(del).join('\n');
const ut = new Function('location', 'kanslorRorelser', `${kod}\nreturn { RIGG, OGON, KINDER, FOTTER, KAWAII, LINJE, MUNLINJE, MUNFARG, KIND, NEUTRAL, UTTRYCK, POSE0, POSER, HAND, KLAPP, KLAPPNY, blick: RORELSE.blick };`)
  ({ search: '' }, () => ({}));
writeFileSync(`produktion/fframes-bok/figurer/${mapp}.json`, JSON.stringify(ut, null, 1));
console.log(Object.keys(ut.UTTRYCK).length, 'uttryck,', Object.keys(ut.POSER).length, 'poser');
