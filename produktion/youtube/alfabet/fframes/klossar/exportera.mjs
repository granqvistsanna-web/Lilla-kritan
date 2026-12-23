// Sparar klossarnas färdigmålade texturer ur klossar.js:   node exportera.mjs q   →   ut/q/
//   def.json, k<i>-s<j>.png (träsidorna), k<i>-bas|fyrkant|tra.png (framsidan), k<i>-b<steg>.png (bokstaven ensam, k = steg / STEG)
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { oppna, HAR } from './sida.mjs';
const namn = process.argv[2];
if (!namn) { console.error('node exportera.mjs <bokstav>   (bokstaver/<bokstav>.mjs)'); process.exit(1); }
const STEG = 84;   // 30 steg i sekunden över de 2,8 s som bokstaven ritas
const ut = join(HAR, 'ut', namn);
await rm(ut, { recursive: true, force: true }); await mkdir(ut, { recursive: true });
const { p, def, stang } = await oppna(namn);
const spara = (fil, url) => writeFile(join(ut, fil + '.png'), Buffer.from(url.split(',')[1], 'base64'));
const meta = [];
for (const [i, d] of def.entries()) {
  const bilder = await p.evaluate(i => { const k = __K.klossar[i], ut = {};
    k.m.material.forEach((m, j) => { if (!(j === 4 && k.fram)) ut['s' + j] = m.map.image.toDataURL(); });
    for (const n of ['bas', 'fyrkant', 'tra']) if (k.fram?.[n]) ut[n] = k.fram[n].toDataURL();
    return ut; }, i);
  for (const [n, url] of Object.entries(bilder)) await spara(`k${i}-${n}`, url);
  if (d.fram) for (let s = 0; s <= STEG; s++) await spara(`k${i}-b${s}`, await p.evaluate(([i, k]) => {
    const d = DEF[i], c = document.createElement('canvas'); c.width = c.height = K.PX;
    const g = c.getContext('2d');
    // utan platta ritar klossar.js bokstaven med en annan penna, som bara finns i K.rita: stöds inte här
    if (!d.platta) throw new Error('bokstav utan platta stöds inte');
    __K.tjock(g, d.drag, d.farg, k, d.skala ?? 1, d.bubbla); return c.toDataURL(); }, [i, s / STEG]));
  meta.push({ rund: d.rund ?? 0, djup: d.djup ?? 1, klister: !!d.klister, fram: !!(d.fram || d.platta), bokstav: !!d.fram });
}
await writeFile(join(ut, 'def.json'), JSON.stringify({ steg: STEG, klossar: meta }));
await stang();
console.log('klart:', ut);
