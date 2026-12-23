// 100 Kulan rullar, scenen utan bok (Sanna 2026-12-17: "not have a book here, just like a scene like kritans musik"). Storyboardens rader
// (../../storyboard/rader.mjs) med fyra ändringar:
//   01  ingen bok och inget "En bok!": titeln kommer i himlen och kameran åker ner till banan (format/kritans-musik.md, som 093)
//   02  inget prassel eller pop (inga kort fälls upp), ett svisch när kameran åker ner
//   20–22  avslutet (Sanna: "maybe ball press a button which trigger clock"): bollen landar i hinken, hinken trycker ner den röda knappen
//       och den stora klockan svänger och ringer direkt. "Oj! Bollen flög!" medan bollen flyger, "Hör du?" när klockan redan ringer,
//       "Klockan ringer! Ding, ding!" i närbild. "Plopp! Rakt i hinken." (20) utgår: klockan kommer i samma ögonblick som bollen landar
//   34  kritringen sluter sig runt kulan i stället för att boken stängs
import * as SB from '../../storyboard/rader.mjs';
export const { TITEL, ROSTMAPP, UPPSKATTAD, MATTA, ROST, N, L, TAL, FARG, EN: ENG } = SB;   // ENG, inte EN: uppslag.js lägger annars på sin egen luft (PAUS_EN) en gång till
const M = (nr, s) => [N(nr), s], GLES = 1.1;
const R = SB.RADER.map(r => ({ ...r }));
const byt = (id, ny) => { const i = R.findIndex(r => r.id === id); R.splice(i, 1, ...[].concat(ny)); };
const bort = id => R.splice(R.findIndex(r => r.id === id), 1);
byt('01', { id: '01', d: 3.8, plats: 'Himlen, titeln', ljud: [['glimt/glimt-1', 0.1, 0.35]], bild: 'Titeln "Kulan rullar" kommer bokstav för bokstav i himlen', s: { vy: 'titel' } });
byt('02', { ...R.find(r => r.id === '02'), d: 2.4 + L('02') + GLES, malin: [M('02', 2.4)], ljud: [['swoosh/swoosh-1', 0.2, 0.3]], ljudtext: 'swoosh', s: { vy: 'hel' },
  bild: 'Kameran åker ner ur himlen till banan: rutschkanan, bäcken, brickorna, gungbrädan, hinken på knappen och den stora klockan' });
byt('20', { id: '20', d: 2.2 + 1.2, plats: 'Gungbrädan, hinken och klockan', malin: [M('19', 0.35)], ljud: [], ljudtext: 'klonk, boing, plopp, klick, ding (rörelsen)',
  bild: 'Den blå brickan trycker ner gungbrädan, bollen flyger i en båge medan Malin säger det, landar i hinken, hinken trycker ner knappen och klockan ringer **först**', s: { vy: 'flyg' } });
byt('21', { id: '21', d: 0.3 + L('21') + 0.6, plats: 'Hinken och klockan', malin: [M('21', 0.3)], ljud: [], bild: 'Klockan svänger och ringer', s: { vy: 'klocka' } });
byt('22', { id: '22', d: 0.2 + L('22') + GLES, plats: 'Klockan, närbild', malin: [M('22', 0.2)], ljud: [], bild: 'Klockan i närbild svänger och ringer på "ding, ding"', s: { vy: 'klocka2' } });
bort('23');
byt('28', { ...R.find(r => r.id === '28'), ljud: [], ljudtext: 'boing, plopp, klick, ding (rörelsen)', bild: 'Bollen flyger sakta, landar i hinken, knappen trycks ner och klockan ringer, glimtar' });
byt('29', { ...R.find(r => r.id === '29'), ljud: [], bild: 'Hela banan, klockan klingar ut' });
byt('33', { ...R.find(r => r.id === '33'), s: { vy: 'kulan' } });
byt('34', { id: '34', d: 3.0, plats: 'Kulan, kritringen', ljud: [], bild: 'Kritringen sluter sig runt kulan, till svart' });
for (const r of R) r.d += Math.max(0, ...(r.malin || []).map(([n]) => SB.LUFT(n)));   // luften ligger i radens d, så att satt-ihop.sh räknar rätt
let s0 = {}; for (const r of R) r.s = s0 = { ...s0, ...r.s };   // vyn ärvs från raden före
export const RADER = R;
