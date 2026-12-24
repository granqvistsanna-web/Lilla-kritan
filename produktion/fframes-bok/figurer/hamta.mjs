// Riggens tal ur figurens uttryck.html till JSON, så att Rust-riggen (src/rigg.rs) läser samma uttryck, poser och mått som JS-riggen.
// node produktion/fframes-bok/figurer/hamta.mjs kaninen-kanel   (från repots rot) → produktion/fframes-bok/figurer/kaninen-kanel.json
import { readFileSync, writeFileSync } from 'node:fs';
// det släta lejonet ligger i premium-v3 (samma rad i prov/figur/figur.html), alla andra i premium
const mapp = process.argv[2], under = mapp === 'lejonet-lage' ? 'premium-v3' : 'premium', rader = readFileSync(`assets/karaktarer/${mapp}/${under}/uttryck.html`, 'utf8').split('\n');
const fran = s => rader.findIndex(r => r.startsWith(s)), till = i => { let j = i; while (!/^(const|function) /.test(rader[j + 1] ?? 'const')) j++; return j; };
const del = s => { const i = fran(s); if (i < 0) return ''; return rader.slice(i, till(i) + 1).join('\n'); };
const kod = ['const KANT', 'const ORA_D', 'const GOM', 'const RIGG', 'const OGON', 'const LE ', 'const KAWAII', 'const LINJE', 'const NEUTRAL', 'const UTTRYCK', 'const POSE0', 'const POSER', 'const HAND', 'const KLAPP =', 'const KLAPPNY', 'const RORELSE', 'const MUNY', 'const ORONS', 'const MUN =', 'const ORA =', 'const KANSLOR =', 'const NOS =', 'const KIND', 'const MUNLINJE', 'const MUNFARG'].map(del).join('\n');
// Figurens egna mått som bara vissa riggar har (Disa: GOM, UT, VINK, LE, OGONR, KINDR, MY, CX; Hugo: MUNY, MUNS, ORONS, ORONMAX; Ludde: MY, NOS) kommer med när de finns; saknas de
// blir de undefined och JSON.stringify hoppar över dem, så att de andra figurernas JSON inte ändras.
const EGNA = ['GOM', 'UT', 'VINK', 'LE', 'OGONR', 'KINDR', 'MY', 'CX', 'MUNY', 'MUNS', 'ORONS', 'ORONMAX', 'MUN', 'ORA', 'KANSLOR', 'NOS'], egna = EGNA.map(n => `${n}: typeof ${n} === 'undefined' ? undefined : ${n}`).join(', ');
// Alla namn får saknas (Agda och Ulla har ingen MUNLINJE, Fia ingen KLAPP, taxen och ödlan inga OGON): de blir undefined och hoppas över.
const FASTA = ['RIGG', 'OGON', 'KINDER', 'FOTTER', 'KAWAII', 'LINJE', 'MUNLINJE', 'MUNFARG', 'KIND', 'NEUTRAL', 'UTTRYCK', 'POSE0', 'POSER', 'HAND', 'KLAPP', 'KLAPPNY'], tal = n => `${n}: typeof ${n} === 'undefined' ? undefined : ${n}`;
const ut = new Function('location', 'kanslorRorelser', `${kod}\nreturn { ${FASTA.map(tal).join(', ')}, blick: typeof RORELSE === 'undefined' ? undefined : RORELSE.blick, ${egna} };`)
  ({ search: '' }, () => ({}));
writeFileSync(`produktion/fframes-bok/figurer/${mapp}.json`, JSON.stringify(ut, null, 1));
console.log(Object.keys(ut.UTTRYCK ?? {}).length, 'uttryck,', Object.keys(ut.POSER ?? {}).length, 'poser');
