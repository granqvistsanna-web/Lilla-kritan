// Skriver bara ../scener/pulka/rader.json ur rader.mjs (samma som bygg.mjs gör först), utan stillbilder och animatik:
//   node avsnitt/039-kaninen-aker-pulka/storyboard/rader-json.mjs
//   EN=1 node …/rader-json.mjs   -> rader-en.json (engelska, Shannys repliker ur rostdata-en.mjs), 2026-12-05
import { writeFileSync } from 'node:fs';
import { RADER, ROST, ORD, EN } from './rader.mjs';
const HAR = new URL('./', import.meta.url).pathname;
writeFileSync(HAR + `../scener/pulka/rader${EN ? '-en' : ''}.json`, JSON.stringify({ RADER: RADER.map(({ id, d, malin, ljud }) => ({ id, d, malin, ljud })), ROST: ROST.map(r => [r[0], r[2]]), ORD }));
