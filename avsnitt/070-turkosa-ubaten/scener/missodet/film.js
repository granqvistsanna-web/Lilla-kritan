// 070 scen "missodet": storyboard-v2 bild 22–27, sångtid 81,2–96,2 (mellanspelet: ubåten stiger, nallen trillar i, elefanten sprutar tillbaka den).
// Instrumentalt (whisper hör inget sjunget 1:20,6–1:41,5). Kritsvepet till discot läggs i satt-ihop.sh (de sista 0,9 s täcks).
const BYT = 82.5, POPP = 83.29, NH = 291 * UF.k * UB.k;          // bubbelväggen byter plats; nallens höjd i världen
const HX = () => ubSak(UB, UF.lucka);                               // luckan i världen (ubåten stilla i ytan)
const SNABEL = [ELSA + (620 - 512) * FS, SANDG + (625 - 930) * FS];   // snabelns spets (elsa-nos.png 445–660 × 444–634)
// 22: revet → ubåten stiger (slag 81,76), bubblorna täcker bytet; stranden: den poppar upp i ytan (slag 83,29)
function b22(S) {
  if (S < BYT) { HEL(); revBak(S, { djup: .3 * (1 - del(81.2, 82, S)) }); const u = urLage(S, { y: mix(520, -420, del(81.6, 82.7, S) ** 1.3), rot: mix(-2, -12, del(81.6, 82, S)) });
    ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: ALMA(S, [[0, 'jatteglad']]), nalle: NALLE(S) }); revFram(S);
    const [px, py] = ubSak(u, [0, 300]); ra(R(), 'blubb', [81.8, 81.95, 82.1, 82.25].map((t0, i) => stigBubbla(S, t0, px - 200 + 130 * i, py, 24 + 8 * (i % 2), { liv: 0.8, upp: 260 })).join('')); return; }
  HEL(); strandBak(S); const k = del(BYT + 0.2, POPP, S), u = { ...ubLage(S, mix(330, 0, k) - 34 * bula(S, POPP - 0.05, 0.4) + 10 * damp(S, POPP + 0.35, 12, 5)), rot: mix(-12, -2, k) };
  const e = strandUb(S, u, { alma: ALMA(S, [[0, 'jatteglad'], [83.6, 'glad']]), nalle: NALLE(S) }); vatten(S, e, u); strandFig(S); strandFram(S);
  ra(R(), 'plask', stank(S, POPP - 0.05, u.x, YTA, 11, 150));
}
// 23: halvnära tornet. Slag 84,31: luckan öppnas och nallen kikar upp; slag 86,36: nallen tippar framåt och trillar i
const FALL = [86.36, 87.05];                                       // nallen lämnar luckan, slår i vattnet
function nallensFall(S) {   // [x, y, rot] i världen
  const [hx, hy] = HX(), k = klm((S - FALL[0]) / (FALL[1] - FALL[0])), y0 = hy + 12, x = hx + 420 * k, y = y0 - 330 * Math.sin(Math.PI * k * 0.7) + (YTA - y0) * k * k;   // börjar där nallen satt på luckan
  return [x, y, 40 + 140 * ease(k)];
}
function b23(S) {
  const [hx, hy] = HX(); kam(2.2, hx + 80, hy + 60); strandBak(S); const u = ubLage(S), lu = del(84.2, 84.6, S);
  const kik = S < FALL[0] ? { y: 115 * del(84.45, 84.95, S) + 70 * del(85.9, 86.3, S), rot: 22 * del(86.05, 86.36, S), fram: S > 86.0, blink: ((S + .3) % 2.2) > 2.05 ? 1 : 0, mun: .4 * bula(S, 85.0, 0.8) } : null;
  const e = strandUb(S, u, { lucka: lu, kik, alma: { f: { ...mim('alma', S, [[0, 'glad'], [84.5, 'nyfiken'], [86.4, 'forvanad']]), titt: [-10, -16] }, p: { upp: .9 } }, nalle: { ute: true } }); vatten(S, e, u);
  if (S >= FALL[0]) { const [x, y, r] = nallensFall(S); if (S < FALL[1]) nalleUte(F(), x, y, NH, r, S, { mun: .6 }); }
  strandFram(S); const [fx] = nallensFall(FALL[1]); ra(R(), 'plask', stank(S, FALL[1], fx, YTA, 9, 130) + flytande(S));
}
// nallen flyter på vågorna efter plasket, halvt i vattnet (vatten över nederdelen)
const FLYT = S => [mix(nallensFall(FALL[1])[0], 920, del(FALL[1], 91.5, S)), YTA + 4 + 7 * Math.sin(S * 2.6)];
function flytande(S) { if (S < FALL[1]) return ''; const [x, y] = FLYT(S);
  const e = nalleUte(F(), x, y - NH * 0.12, NH, 90 + 6 * Math.sin(S * 2.2), S, { blink: 0, mun: .2 }); e.g.id = 'nalleute'; const d = vagLinje(x - 170, x + 170, y, 5, 120, S * 3);
  return `<mask id="mnu" maskUnits="userSpaceOnUse" x="-600" y="-600" width="3200" height="2400"><use href="#nalleute" filter="url(#vit)"/></mask>
    <g mask="url(#mnu)"><path d="${d} L${x + 170} ${y + 300} L${x - 170} ${y + 300}Z" fill="${HAV[1]}" opacity=".55"/></g>
    <path d="${vagLinje(x - NH * .6, x + NH * .6, y, 5, 120, S * 3)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/>`; }
// 24: helbild. Nallen flyter iväg mot stranden, alpackan i fönstret tittar efter
function b24(S) {
  HEL(); strandBak(S); const u = ubLage(S);
  const e = strandUb(S, u, { lucka: 1, alma: { f: { ...mim('alma', S, [[0, 'forvanad'], [89.2, 'ledsen']]), titt: [-14, 4] }, p: { rikt: -.6 } }, nalle: { ute: true } }); vatten(S, e, u);
  strandFig(S, { elsa: { f: { ...mim('elsa', S, [[0, 'forvanad']]), titt: [10, 4] } }, alfons: { f: { ...mim('alfons', S, [[0, 'forvanad']]), titt: [10, 4] } } });
  ra(R(), 'flyt', flytande(S)); strandFram(S);
}
// 25: närbild alpackan, ledsen, öronen sjunker
function b25(S) {
  const u = ubLage(S); narStor(u, 2.8); strandBak(S); const s = del(90.6, 91.2, S);
  const e = strandUb(S, u, { lucka: 1, alma: { f: { ...mim('alma', S, [[0, 'ledsen']]), titt: [-8, 8] }, p: { oron: [18 * s, 18 * s], upp: -.3 * s } }, nalle: { ute: true } }); vatten(S, e, u); strandFram(S);
}
// 26: halvnära elefanten: ser nallen, sänker snabeln och sprutar (slag 93,00)
const STRALE = [93.0, 95.3];
function strale(S, x0, y0, x1, y1, H) {   // vattenstrålen i en båge, vit kant och droppar; växer ut på 0,35 s
  const k = del(STRALE[0], STRALE[0] + 0.35, S), slut = 1 - del(STRALE[1] - 0.3, STRALE[1], S); if (k <= 0 || slut <= 0) return '';
  const P = q => [mix(x0, x1, q), mix(y0, y1, q) - H * 4 * q * (1 - q)], n = 24, a = 1 - slut, pts = Array.from({ length: n + 1 }, (_, i) => P(a + (k - a) * i / n));
  const d = 'M' + pts.map(p => p.map(f1).join(' ')).join(' L');
  return `<g filter="url(#vaxi)"><path d="${d}" fill="none" stroke="#fff" stroke-width="44" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#9FD6FF" stroke-width="30" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="26 38" stroke-dashoffset="${f1(-S * 400)}" opacity=".85"/></g>`
    + Array.from({ length: 8 }, (_, i) => { const q = klm(k - 0.06 * i), [x, y] = P(q); return `<circle cx="${f1(x + 18 * Math.sin(i * 2 + S * 9))}" cy="${f1(y + 20 + 10 * i % 30)}" r="7" fill="#DDF1FF" stroke="#fff" stroke-width="3"/>`; }).join('');
}
function b26(S) {
  kam(1.9, ELSA + 120, 760); strandBak(S); const ner = del(92.3, 92.8, S) * (1 - del(93.6, 94, S));
  djur(F(), 'elsa', ELSA, SANDG, FS, mim('elsa', S, [[0, 'nyfiken'], [92.8, 'ivrig'], [93.1, 'jatteglad']]), { upp: -.5 * ner + .4 * del(92.9, 93.1, S), luta: -3 * ner, rikt: .3 });
  djur(F(), 'alfons', ALF, SANDG, FS, mim('alfons', S, [[0, 'forvanad']]), { rikt: .3 });
  const [x0, y0] = SNABEL; ra(R(), 'strale', strale(S, x0 + 10, y0, 1700, -100, 520)); strandFram(S);
}
// 27: helbild. Nallen far i en båge på strålen och landar i tornet (slag 95,05). Alpackan sträcker upp armarna, apan klappar.
const LANDA = 95.05;
function b27(S) {
  HEL(); strandBak(S); const u = ubLage(S), [hx, hy] = HX(), [x0, y0] = SNABEL, [fx, fy] = FLYT(93.9);
  const k = klm((S - 93.9) / (LANDA - 93.9)), sank = del(LANDA, LANDA + 0.45, S), h = del(95.0, 95.3, S);
  const kik = S >= LANDA ? { y: mix(175, 120, sank) - 18 * bula(S, LANDA, 0.3), rot: 0, blink: 0, mun: .5 * bula(S, LANDA + .1, .6) } : null;
  const e = strandUb(S, u, { lucka: 1 - del(95.6, 95.9, S) * 0, kik, alma: { f: mim('alma', S, [[0, 'forvanad'], [94.4, 'nyfiken'], [95.0, 'jatteglad']]), p: { armar: [60 * h, 60 * h], strack: .03 * h } }, nalle: { ute: true } }); vatten(S, e, u);
  const kl = Math.max(0, Math.sin(Math.PI * 2 * 2.2 * (S - 95.05))) * del(95.0, 95.2, S);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'jatteglad']]), p: { upp: .3, rikt: .3 } }, alfons: { f: mim('alfons', S, [[0, 'forvanad'], [95.05, 'jatteglad']]), p: { armar: [-60 + 30 * kl, -60 + 30 * kl], klapp: 40 } } });
  if (S < LANDA) { const P = q => [mix(fx, hx, q), mix(fy, hy - NH * .4, q) - 420 * 4 * q * (1 - q)], [x, y] = P(ease(k)); nalleUte(F(), x, y, NH, mix(90, 360, ease(k)), S, { mun: .6 }); }
  ra(R(), 'strale', strale(S, x0 + 10, y0, fx, fy, 430) + (S > LANDA - .1 ? glans(S, LANDA, hx, hy - 40, 140, 90, 7) : '')); strandFram(S);
}
kor({ fran: 81.2, till: 96.2, over: S => bubbelvagg((S - (BYT - 0.6)) / 1.2),
  bilder: [[81.2, b22], [84.0, b23], [88.0, b24], [90.4, b25], [92.0, b26], [94.0, b27]],
  ljud: [ef(81.2, 'sus/sus-1', 0.5, { langd: 1.4, fade: 0.4 }), ef(81.8, 'blubb/blubb-4', 0.5), ef(82.6, 'vagor/vagor-3', 1.1, { langd: 13.6, loop: true, fadeIn: 0.4, fade: 0.8 }), ef(POPP, 'plopp/plopp-1', 0.8), ef(POPP + 0.05, 'plask/plask-1', 0.5),
    ef(84.31, 'pop/pop-1', 0.5), ef(FALL[1], 'plask-stor/plask-stor-2', 0.8), ef(90.6, 'ledsen/ledsen-1', 0.5), ef(92.5, 'elefant-trut/elefant-trut-2', 0.6), ef(93.0, 'slang-spruta/slang-spruta-1', 0.7, { langd: 2.3, fade: 0.4 }),
    ef(LANDA, 'plopp/plopp-1', 0.8), ef(LANDA + 0.1, 'lamm-jippi/lamm-jippi-3', 0.6), ef(95.15, 'klapp/klapp-1', 0.5)] });
