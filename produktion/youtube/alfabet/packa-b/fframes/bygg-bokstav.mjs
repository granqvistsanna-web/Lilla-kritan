// B:et i hörnet: samma kritbokstav som i Kritans ABC (recept 3, abc-b-recept-3/index.html A_DRAG och A_ROD), ritad av klossar.js.
//   node bygg-bokstav.mjs   -> media/bokstav-b.png (512 px, bokstavens mitt i bildens mitt, 0,605 px per bokstavsmått)
import { writeFile } from 'node:fs/promises';
import { oppna } from '../../fframes/klossar/sida.mjs';
const L = 55, drag = [];
const linje = (a, b) => { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / L));
  for (let i = 0; i < n; i++) drag.push([[a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n], [a[0] + (b[0] - a[0]) * (i + 1) / n, a[1] + (b[1] - a[1]) * (i + 1) / n]]); };
const bage = (cx, cy, r) => { const n = Math.round(Math.PI * r / L), p = i => [cx + r * Math.sin(Math.PI * i / n), cy - r * Math.cos(Math.PI * i / n)];
  for (let i = 0; i < n; i++) drag.push([p(i), p(i + 1)]); };
linje([-165, -255], [-165, 250]);
linje([-165, -255], [10, -255]); bage(10, -130, 125); linje([10, -5], [-165, -5]);
linje([-165, -5], [30, -5]); bage(30, 122.5, 127.5); linje([30, 250], [-165, 250]);
const { p, stang } = await oppna('q');   // sidan med klossar.js; bokstaven ritas ur dragen här
const url = await p.evaluate(d => K.bokstavBild(d), { drag, farg: '#2E78D2' });
await writeFile(new URL('media/bokstav-b.png', import.meta.url), Buffer.from(url.split(',')[1], 'base64'));
await stang(); console.log('klart: media/bokstav-b.png');
