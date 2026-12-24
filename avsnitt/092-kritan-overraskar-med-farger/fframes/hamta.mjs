// Skriver data/rader.json ur storyboard/rader.mjs (raderna, Malins repliker, färgerna) och sakernas konturer (kontur.py),
// så att Rust läser samma tal som storyboarden. Kör efter varje ändring i rader.mjs:  node avsnitt/092-kritan-overraskar-med-farger/fframes/hamta.mjs
// --sprak en|de|pl: det språkets längder, ordtider och ljud → data/rader-<språk>.json. Den svenska filen rörs inte då.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const HAR = dirname(fileURLToPath(import.meta.url)), R = join(HAR, '../../../assets/rekvisita/');
const i = process.argv.indexOf('--sprak'), SPRAK = i > 0 ? process.argv[i + 1] : null;
if (SPRAK) process.env[SPRAK.toUpperCase()] = '1';
const UT = `data/rader${SPRAK ? '-' + SPRAK : ''}.json`;
const { RADER, ROST, ROSTMAPP, FARGER, SPRAK: RADSPRAK } = await import(join(HAR, '../storyboard/rader.mjs'));
const KONTUR = Object.fromEntries(Object.entries({
  applet: 'applet-rott/cut/applet-rott-v3-kontur.json', banan: 'banan/cut/banan-v2-kontur.json', groda: 'groda-abc/cut/groda-abc-kontur.json',
  morot: 'morot/cut/morot-kontur.json', glass: 'glass-rosa/cut/glass-rosa-kontur.json', druvor: 'druvor/cut/druvor-tunn-kontur.json',
  nalle: 'nalle/cut/nalle-v2-ljus-tunn-kontur.json', agg: 'agg-abc/cut/agg-abc-kontur.json',
}).map(([n, f]) => { const j = JSON.parse(readFileSync(R + f)), [x, y, w, h] = j.bbox; return [n, { d: j.d, bbox: [x, y, x + w, y + h] }]; }));
KONTUR.bar = { bbox: [14, 14, 835, 746] };   // blabar-klunga (ingen kontur.json: teckningen är ritad i teckningar.py)
const rader = RADER.filter(r => r.id !== '00').map(({ id, vy, d, sak, malin = [], ljud = [], ev = [] }) => ({ id, vy, d, sak: sak ?? null, malin, ljud, ev }));
if (RADSPRAK !== SPRAK) throw new Error(`raderna är på ${RADSPRAK}, inte ${SPRAK}`);
writeFileSync(join(HAR, UT), JSON.stringify({ RADER: rader, ROST: ROST.map(([f, l]) => [f, l]), ROSTMAPP, FARGER, KONTUR }));
console.log(`${UT}: ${rader.length} rader`);
