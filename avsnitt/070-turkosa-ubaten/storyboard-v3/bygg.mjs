// Bygger storyboarden för 070 Turkosa sången, v3 för sång v2 (sang-v2/sang-v2.mp3).
//
//   node avsnitt/070-turkosa-ubaten/storyboard-v3/bygg.mjs
//
// 1. Läser tabellen i storyboard.md, kollar att avsnittstid = sångtid + OFFSET och räknar hårda klipp per minut
//    och längsta helbild. Siffrorna skrivs in mellan <!-- RAKNING --> och <!-- /RAKNING -->.
// 2. Renderar skissarket (skissark.jpg, en bild per rad i tabellen) ur board.html med stills.mjs ur lk-figur.
import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HÄR = dirname(fileURLToPath(import.meta.url)), ROT = join(HÄR, '../../..');
const OFFSET = 13.2, SANG = 154.56;
const sek = s => { const [m, r] = s.split(':'); return +m * 60 + +r; };
const tid = s => s.toFixed(1).replace('.', ',');

const md = await readFile(join(HÄR, 'storyboard.md'), 'utf8');
const rader = md.split('\n').filter(r => /^\| \d/.test(r)).map(r => r.split('|').slice(1, -1).map(c => c.trim()));
const bilder = rader.map(([id, sang, avs, inn, plats]) => {
  const [a, b] = sang === '–' ? [] : sang.split('–').map(sek);
  return { id, a, b, inn, plats, avs };
});

const fel = [];
for (const b of bilder) if (b.a !== undefined) {
  const [x, y] = b.avs.split('–').map(sek);
  if (Math.abs(x - b.a - OFFSET) > 0.05 || Math.abs(y - b.b - OFFSET) > 0.05) fel.push(`${b.id}: avsnittstid ${b.avs} ≠ sångtid + ${OFFSET}`);
}
const sang = bilder.filter(b => b.a !== undefined);
sang.forEach((b, i) => { if (i && Math.abs(sang[i - 1].b - b.a) > 0.05) fel.push(`${b.id}: glapp mot ${sang[i - 1].id}`); });
const klipp = sang.filter(b => b.inn === 'klipp').length;
const hel = sang.filter(b => b.plats.includes('helbild')).sort((x, y) => (y.b - y.a) - (x.b - x.a));
const langst = +(hel[0].b - hel[0].a).toFixed(1);
const langsta = hel.filter(b => +(b.b - b.a).toFixed(1) === langst).map(b => b.id);
const ovr = {}; for (const b of bilder) if (['zoom', 'bubbel', 'kritsvep', 'iris'].includes(b.inn)) ovr[b.inn] = (ovr[b.inn] || 0) + 1;
const film = SANG + OFFSET - 8.7;   // från ritintrot till kritirisen (introt har inga klipp)

const text = `<!-- RAKNING -->
- **Hårda klipp:** ${klipp} under sången (2:34,6) = **${tid(klipp / SANG * 60)} per minut**. Från ritintrot till kritirisen (${tid(film)} s) ${tid(klipp / film * 60)} per minut. Målet är 8–14.
- **Övergångar som inte är klipp:** bubbelövergång ${ovr.bubbel || 0}, kritsvep ${ovr.kritsvep || 0}, kritiris ${ovr.iris || 0}.
- **Längsta helbild:** ${tid(langst)} s (bild ${langsta.join(' och ')}). Ingen helbild står still: ubåten, fiskarna eller dansarna rör sig hela tiden.
- **Bilder:** ${sang.length} i sången, ${bilder.filter(b => /^00[a-z]/.test(b.id)).length} i ritintrot.
<!-- /RAKNING -->`;
await writeFile(join(HÄR, 'storyboard.md'), md.replace(/<!-- RAKNING -->[\s\S]*<!-- \/RAKNING -->/, text));
console.log(text);
if (fel.length) { console.error('FEL:\n' + fel.join('\n')); process.exit(1); }

if (!process.argv.includes('--bara-rakna')) {
  execFileSync('node', [join(ROT, '.claude/skills/lk-figur/scripts/stills.mjs'), 'avsnitt/070-turkosa-ubaten/storyboard-v3/board.html',
    join(HÄR, 'skissark.jpg'), ...bilder.map((_, i) => String(i))], { stdio: 'inherit', cwd: ROT });
  console.log('skissark.jpg:', bilder.length, 'bilder');
}
