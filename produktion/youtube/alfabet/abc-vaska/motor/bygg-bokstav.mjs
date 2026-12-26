// Bokstaven i hörnet: samma kritbokstav som i Kritans ABC (A_DRAG och A_ROD i abc-<b>-recept-3/index.html), ritad av klossar.js.
//   node motor/bygg-bokstav.mjs k   -> k/media/bokstav.png (512 px, bokstavens mitt i bildens mitt, 0,605 px per bokstavsmått)
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { oppna } from '../../fframes/klossar/sida.mjs';
const b = process.argv[2], html = await readFile(new URL(`../../abc-${b}-recept-3/index.html`, import.meta.url), 'utf8');
// raderna med färgen och dragen, före ansiktet: ren matematik utom lerp
const kod = html.slice(html.indexOf('const A_ROD'), html.indexOf('const HUVUD_M'));
const { drag, farg } = new Function('lerp', `${kod}; return { drag: A_DRAG, farg: A_ROD };`)((a, b, k) => a + (b - a) * k);
const { p, stang } = await oppna('q');   // sidan med klossar.js; bokstaven ritas ur dragen här
const url = await p.evaluate(d => K.bokstavBild(d), { drag, farg });
await mkdir(new URL(`../${b}/media/`, import.meta.url), { recursive: true });
await writeFile(new URL(`../${b}/media/bokstav.png`, import.meta.url), Buffer.from(url.split(',')[1], 'base64'));
await stang(); console.log(`klart: ${b}/media/bokstav.png, ${farg}, HUVUD_M ${html.match(/const HUVUD_M = (\[.*?\])/)[1]}`);
