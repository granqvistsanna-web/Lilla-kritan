// 070 scen "refrang2": storyboard-v3 bild 15–17, refräng 2 i det djupare revet (blåare ljus, korallbågen). Koden räknar i v2-tid (S), så att revet
// fortsätter från bubblor1; orden läggs ut i v4-tid via T() (VARP.refrang2 är nästan rak, ett hopp vid klippet 15 → 16). Bild 18 (fisken och maneten) är borta: v4 har ingen plats för den.
// Bilden på orden (2026-12-03): "ner" ×2 och "djupt" ×3 = ett steg ner och blåare per ord, "blubb" ×3 = en bubbla per ord, andra "ner i havet" = genom bågen, "turkos" ×2 = glitter.
const T = t => varpTid(VARP.refrang2, t);
const NER = [55.64, 57.21].map(T), DJ3 = [58.54, 59.05, 59.56].map(T), BLUBB = [59.94, 60.48, 61.0].map(T), NER2 = [61.26, 62.84].map(T), TURK = [65.4, 66.44].map(T);
const steg = (S, tider) => tider.reduce((s, t0) => s + del(t0 - 0.05, t0 + 0.25, S), 0);
const dopp = (S, tider) => Math.max(0, ...tider.map(t0 => bula(S, t0 - 0.05, 0.7)));   // nosen tippar ner på ordet och rätar upp sig
const DJUP = S => 0.45 + 0.05 * steg(S, [NER[1]]) + 0.05 * steg(S, DJ3) + 0.05 * steg(S, NER2);   // efter stupet: 0,45 → 0,75 (bubblor2 0,78), aldrig ytan igen
const UX = 640;   // ubåten till vänster i helbilden, så att bågen syns framför nosen
const ubHel = (S, o = {}) => ({ ...resaLage(S, o), x: UX });
const ubRita = (S, u, o = {}) => ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, nalle: NALLE(S), ...o });

// 15: STUPET (Sanna 2026-12-03, andra omgången; Flow-plattan lager/stup/stupet.jpg). Ubåten åker över revets hylla, ut över kanten och
// sjunker längs klippväggen ner i det mörka djupet: ett steg per "ner" och "djupt", nosen ner, kameran följer ner. Apan och nallen tittar ner
// på "djupt". Efter det är allt djupare: korallbågen (16) står på en botten långt nere (DJUP 0,6).
const LYKT_T = 53.0;   // lyktan tänds (klick)
const S15 = 52.1, ALLA15 = [...NER, ...DJ3], [KX] = STUP_KANT;
// Mjuk åkning (Sanna 3/12 15:57, 1:13: "better flow of ubåt"): ut över kanten i en båge och sedan en jämn glidning nedåt, med bara ett litet
// extra dopp per ord (förut 400 px-steg på 0,3 s, som ryckte). Samma djup som förut när "djupt" ×3 är slut.
// Start där bubblor1 bild 15 lämnar den: stilla vid kanten (880, 650), nosen ut över det mörka (drama 2 #5).
const u15 = S => { const g = ease(del(S15, NER[1] + 0.4, S)), n = ease(del(NER[1] - 0.2, DJ3[2] + 0.6, S)), y = 650 + 30 * g + 1500 * n + 22 * dopp(S, ALLA15.slice(1)) + 70 * Math.max(0, S - NER[1]);
  return { x: mix(880, KX + 420, g) + 70 * del(NER[1], DJ3[2] + 0.8, S), y: y + 8 * Math.sin(t4(S) * 1.1), k: UR.k, rot: -2 + 10 * g * (1 - .5 * del(DJ3[2], DJ3[2] + .6, S)) + 6 * dopp(S, ALLA15) + 1.2 * Math.sin(t4(S) * 1.1 + 1) }; };
function b15(S) {
  const u = u15(S), ned = steg(S, DJ3) / 3, k = del(S15, 56.5, S);
  // kameran går före ner (drama 2 #11): den följer ubåtens läge 0,25 s fram i tiden, så att mörkret kommer in i bild först
  const ka = del(S15, S15 + 1.0, S); stupKam(mix(1.2, 1.4, k), mix(1060, u.x - 140, del(S15, NER[1] + .3, S)), mix(820, u15(S + 0.25).y + 10, ka));
  // lyktan tänds när ubåten glider ut över kanten (drama 2 #4), ljusnätet på skrovet tonar bort
  LYKTA = del(LYKT_T, LYKT_T + 0.3, S); DJUP_NU = .45 * del(S15 + .3, LYKT_T + .4, S);
  stupPlatta();
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1,
    alma: { f: { ...mim(FON, S, [[0, 'glad'], [NER[0] - 0.1, 'ivrig'], [DJ3[0] - 0.1, 'forvanad'], [DJ3[2] + 0.2, 'jatteglad']]), titt: [4, 10 * ned] } }, nalle: NALLE(S, { titt: [.2, .5 * ned] }) });
  ra(R(), 'blubb', ALLA15.slice(1).map(t0 => { const [px, py] = ubSak(u15(t0), UF.peri); return puff(S, t0, px, py - 10, 3, 14, { liv: 1.0, upp: 260, sv: -40, sprid: 6 }); }).join(''));
  ra(O(), 'fartbubblor', fartbubblor(S, 1.4, .4));
}

// 16: helbild. Överraskning 2: ubåten glider genom den stora korallbågen på andra "ner i havet". Bågen ses snett, som en ring:
// bakre halvan (vänster) bakom ubåten, främre halvan (höger) framför, så att ubåten åker igenom den. Bågen står på sanden och glider med revet.
// "blubb" ×3: en bubbla per blubb ur periskopet; "ner" ×2: blåare. Sjöstjärnan på botten.
const BAGE_GENOM = T(62.15), stod = (x0, S) => x0 - panS(S) + panS(BAGE_GENOM);   // sanden glider med revet (parallax 1)
const bageStil = (d, farg = '#FF7F8A') => `<path d="${d}" fill="none" stroke="#fff" stroke-width="98" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${farg}" stroke-width="84" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#FFB0A8" stroke-width="22" stroke-linecap="round" stroke-dasharray="2 54" opacity=".9" transform="translate(-14 -10)"/>
    <path d="${d}" fill="none" stroke="#E2566A" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 70" transform="translate(16 18)"/>`;
const bageBak = x => `<g filter="url(#vaxi)" opacity=".92"><g filter="url(#dis-rev)">${bageStil(`M${f1(x - 130)} 950 C${f1(x - 165)} 600 ${f1(x - 110)} 290 ${f1(x)} 262`, '#E86A78')}</g></g>`;
const bageFram = x => `<g filter="url(#vaxi)">${bageStil(`M${f1(x)} 262 C${f1(x + 110)} 290 ${f1(x + 175)} 640 ${f1(x + 145)} 1035`)}</g>`;
// 16 (Sanna 3/12 15:57, 1:14: "boat can go in tunnel and come out other side"): en tunnel av sten och korall (Flow, lager/tunnel/, i stället för
// korallbågen) står på sanden och glider med revet. Ubåten (lite mindre, helbild) åker in i vänstra mynningen, är dold bakom stenen och kommer ut
// ur den högra på BAGE_GENOM (glitter). Två lager: hela tunneln bakom ubåten och en kopia utan mynningarna framför, så att ubåten syns i
// mynningarna och är gömd mellan dem. "blubb" ×3 ur periskopet innan den åker in.
const TS = 1.16, TB = 1376, TH = 768, TMUN = [[275, 515], [1130, 515]], TFOT = 650, TY = 1012;   // tunnelns skala, bildens mått, mynningarnas mitt och foten (bildens px)
const tunnelX = S => stod(960, S);   // tunnelns mitt i bild, glider med sanden
const munX = (S, i) => tunnelX(S) + (TMUN[i][0] - TB / 2) * TS, MUN_Y = TY - (TFOT - TMUN[0][1]) * TS;
const tunnelBild = (S, del_) => `<image href="${LAG}tunnel/tunnel-${del_}.png" width="${TB}" height="${TH}" transform="translate(${f1(tunnelX(S) - TB / 2 * TS)} ${f1(TY - TFOT * TS)}) scale(${TS})"/>`;
const UK16 = 0.5;
// korallerna framför tas bort där tunneln står under hela bilden (världens x i främre lagret, parallax 1,3)
const TGLEST = () => { const v = [56.5, 60.0].flatMap(S => [tunnelX(S) - 880 + 1.3 * panS(S), tunnelX(S) + 880 + 1.3 * panS(S)]); return { fram: [Math.min(...v), Math.max(...v)] }; };
// Mynningarna vetter mot kameran, så ubåten åker inte in från sidan (då gick den genom stenväggen: Sanna 3/12 "some overlap of enter and exit cave").
// In: den simmar fram till vänstra mynningen och åker sedan in i den, bort från oss (blir mindre och tonas in i mörkret). Så länge den är större
// än mynningen ritas den framför tunneln; när den är mindre ritas den bakom stenkanten (bara mynningen syns). Ut: samma baklänges ur högra mynningen.
// Bättre in och ut (Sanna 2026-12-03, "improve animation going in tunnel"): djupled i stället för att stå still och krympa. Ubåten kommer nära och
// lågt (framför tunneln, större), glider sedan uppåt och inåt mot mynningens mitt medan den krymper, nosen lite ner mot öppningen; stenkanten
// täcker den så fort den ryms i mynningen (K_MUN), och den mörknar in i skuggan (brightness) i stället för att bli genomskinlig. Lyktan lyser in i
// tunneln och slocknar i mörkret, och ett litet bubbelspår blir kvar i mynningen. Ut: samma baklänges ur högra mynningen, mot oss och ner.
const K_MUN = 0.33, K_IN = 0.17, NARA = 85;   // NARA: hur mycket lägre (närmare) ubåten åker framför tunneln
const IN16 = [56.95, 57.95], UT16 = [BAGE_GENOM - 0.75, BAGE_GENOM + 0.15];
function u16(S, u0) {
  const y0 = MUN_Y - 6 + .5 * (u0.y - UR.y - 60), mork = k => 1 - .75 * del(K_MUN + .04, K_IN, k);   // ljusstyrkan 1 → 0,25 när den åker in
  if (S < IN16[0]) { const q = ease(del(56.5, IN16[0], S)); return { x: mix(150, munX(S, 0) - 70, q), y: y0 + NARA - 30 * (1 - q), k: UK16, lj: 1, op: 1, rot: 0 }; }
  if (S < IN16[1]) { const q = ease(del(...IN16, S)), k = mix(UK16, K_IN, q);
    return { x: mix(munX(S, 0) - 70, munX(S, 0), Math.min(1, q * 1.4)), y: y0 + NARA * (1 - q), k, lj: mork(k), op: 1 - del(.85, 1, q), rot: 5 * Math.sin(Math.PI * q) }; }
  if (S < UT16[0]) return { x: munX(S, 0), y: y0, k: K_IN, lj: .25, op: 0, rot: 0 };
  if (S < UT16[1]) { const q = ease(del(...UT16, S)), k = mix(K_IN, UK16, q);
    return { x: mix(munX(S, 1), munX(S, 1) + 90, Math.max(0, q * 1.4 - .4)), y: y0 + NARA * q, k, lj: mork(k), op: del(0, .15, q), rot: -5 * Math.sin(Math.PI * q) }; }
  const q = del(UT16[1], 60.0, S); return { x: munX(S, 1) + 90 + 1100 * q * q * .6 + 450 * q, y: y0 + NARA - 40 * q, k: UK16, lj: 1, op: 1, rot: 0 };
}
function b16(S) {
  kam(1, 960, 560); const pan = panS(S), d = DJUP(S); revLangBak(S, pan, { djup: d, stjarna: false });
  const u0 = resaLage(S), l = u16(S, u0), u = { ...u0, x: l.x, y: l.y, k: l.k, rot: -1 + l.rot + .6 * Math.sin(t4(S) * 1.1) }, iMun = l.k < K_MUN;
  ra(F(), 'tunnelbak', tunnelBild(S, 'bak'));
  const e = ubRita(S, u, { alma: ALMA(S, [[0, 'glad'], [IN16[0] - 0.2, 'nyfiken'], [UT16[0], 'jatteglad']]) });
  e.g.setAttribute('opacity', f1(l.op)); e.g.style.filter = l.lj < .999 ? `brightness(${l.lj.toFixed(3)})` : '';
  ra(F(), 'tunnelfram', iMun ? tunnelBild(S, 'fram') : '');   // stenkanten framför bara när ubåten ryms i mynningen
  LYKTA = del(.25, .6, l.lj) * l.op;   // lyktan lyser in i tunneln och slocknar i mörkret (drama 2 #4)
  const [px, py] = ubSak(u, UF.peri);
  ra(R(), 'blubb', BLUBB.map((t0, i) => stigBubbla(S, t0, px + 6, py - 8, 18 + 3 * i, { liv: 0.9, upp: 160 })).join(''));
  // bubbelspåret blir kvar i vänstra mynningen när ubåten har åkt in, och puffar ut ur den högra före ubåten
  ra(F(), 'munbubblor', [0, 1, 2, 3].map(i => stigBubbla(S, IN16[0] + .35 + .17 * i, munX(S, 0) - 30 + 25 * (i % 2), MUN_Y + 40 - 12 * i, 10 + 4 * (i % 3), { liv: 1.3, upp: 210, sv: -20 })).join('')
    + [0, 1, 2].map(i => stigBubbla(S, UT16[0] - .1 + .12 * i, munX(S, 1) + 10 + 30 * (i % 2), MUN_Y + 30, 11 + 4 * i, { liv: 1.1, upp: 200, sv: 30 })).join(''));
  revLangFram(S, pan, { djup: d, glest: TGLEST() }); ra(R(), 'glitter', glans(S, BAGE_GENOM - 0.1, munX(S, 1) + 60, MUN_Y + 40, 260, 220, 10, 1.1));
}

// 17: utsnitt C, närbild apan. "turkos" (1:a): glitter runt fönsterringen; andra "turkos": jublar med kawaiiögon (1 av 3).
function b17(S) {
  const u = resaLage(S, { y: UR.y + 45 }), h = del(TURK[1] - 0.23, TURK[1] + 0.07, S);
  resa(S, { u, z: NARA_Z, djup: DJUP(S), fart: .6,
    alma: { f: mim(FON, S, [[0, 'glad'], [TURK[0] - 0.04, 'jatteglad'], [TURK[1] - 0.08, 'jatteglad']]), p: { armar: [44 * h, 44 * h], strack: .03 * h, oron: [-6 * h, -6 * h] } }, nalle: leo(S, [.3, 0], [], TURK) });   // leoparden gläds 0,2 s efter apan (drama 2 #8); kawaii bara på toppar (granskningen)
  const [fx, fy] = fonsterMitt(u), r = fonsterR(u) * 1.22;
  ra(R(), 'glitter', glans(S, TURK[0], fx, fy, r, r, 10, 1.0) + glans(S, TURK[1], fx, fy, r * 1.15, r * 1.15, 8, 0.8));
}

kor({ fran: 52.1, till: 61.4,
  bilder: [[52.1, b15], [56.5, b16], [60.0, b17]],
  ljud: [ef(52.1, 'sus/sus-1', 0.5, { langd: 11.3, loop: true, fadeIn: 0, fade: 0.05 }), ef(LYKT_T, 'lampa-klick/lampa-klick-2', 0.35), ...BLUBB.map((t, i) => ef(t, `blubb/blubb-${i + 1}`, 0.35)),
    ef(57.1, 'swoosh/swoosh-3', 0.35), ef(BAGE_GENOM - 0.6, 'swoosh/swoosh-2', 0.3), ef(BAGE_GENOM - 0.1, 'tindra/tindra-4', 0.55),
    ef(TURK[0], 'jippi/jippi-4', 0.6, { langd: 1.3, fade: 0.3 }), ef(TURK[1], 'tindra/tindra-2', 0.5)] });   // jublet på första "turkos" och tonat före klippet (förut på andra, klipptes av: Sanna 2026-12-03 "yaay sounds clipped")
