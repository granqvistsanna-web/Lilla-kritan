// Skriver bara ../scener/rader-en.json ur rader.mjs (som bygg.mjs gör först), utan stillbilder och animatik, 2026-12-06 (som 041):
//   EN=1 node avsnitt/050-kaninen-bygger-torn/storyboard/rader-json.mjs   -> scener/rader-en.json (Shannys repliker ur rostdata-en.mjs)
// Den svenska scener/rader.json skrivs inte här: den har två hopp i rad 33 som bara finns där (feedback J23).
import { writeFileSync } from 'node:fs';
import { RADER, ROST, ORD, EN } from './rader.mjs';
if (!EN) { console.error('bara EN=1: den svenska rader.json skrivs av bygg.mjs'); process.exit(1); }
const HAR = new URL('./', import.meta.url).pathname;
writeFileSync(HAR + '../scener/rader-en.json', JSON.stringify({ RADER: RADER.map(({ id, d, malin, ljud, musik }) => ({ id, d, malin, ljud, musik })), ROST: ROST.map(r => [r[0], r[2]]), ORD }));
console.log('rader-en.json:', RADER.length, 'rader,', RADER.reduce((s, r) => s + r.d, 0).toFixed(1), 's');
