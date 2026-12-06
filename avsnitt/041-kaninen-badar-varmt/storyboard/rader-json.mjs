// Skriver bara ../scener/badet/rader.json ur rader.mjs (samma som bygg.mjs gör först), utan stillbilder och animatik:
//   node avsnitt/041-kaninen-badar-varmt/storyboard/rader-json.mjs
//   EN=1 node …/rader-json.mjs   -> rader-en.json (engelska, Shannys repliker ur rostdata-en.mjs), 2026-12-05
import { writeFileSync } from 'node:fs';
import { RADER, ROST, ORD, BORTA_T, EN } from './rader.mjs';
const HAR = new URL('./', import.meta.url).pathname;
writeFileSync(HAR + `../scener/badet/rader${EN ? '-en' : ''}.json`, JSON.stringify({ RADER: RADER.map(({ id, d, malin, ljud }) => ({ id, d, malin, ljud })), ROST: ROST.map(r => [r[0], r[2]]), BORTA_T, ORD }));
