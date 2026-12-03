// 070 scen "bubblor2": bubbla 3 och 4 i sång v4, sångtid 66,8–88,4, i det djupare revet (DJ). Räknar direkt i v4-tid (VARP.bubblor2 rak).
// Omgjord 2026-12-03 ("ubåten upptäcker sakerna", som fisken och korallen i bubblor1): ubåten saktar in vid ett gömställe och nosar mot det,
// saken skymtar på andra "Bubblor", gömmer sig i den tysta takten och kommer fram på sitt ord.
// Orden ur sang-v4/ord.json: Bubblor 67,08 · bubblor 67,89 · vad är där 68,71 · Bubblor 70,02 · bubblor 70,49 · vad är där 71,42 · En 72,4 · mussla 72,6 ·
// Musslan 73,8 · turkos 75,1 · turkos 76,24 · En 77,0 · stor 77,22 · stor 77,88 · bubbla 78,32 · vad är där 79,15 · En 80,05 · stor 80,19 · stor 80,76 ·
// bubbla 81,3 · vad är där 82,0 · En 83,5 · sten 83,66 · Stenen 85,0 · turkos 86,1 · turkos 87,4 · (Håll 88,8 i refrang3).
// Stenen ännu djupare (Sanna 2026-12-03, andra omgången: "stenen hittar den ännu djupare ner"): DJ2 i bild 22–24, och ubåten sjunker ner i bild 22.
const DJ = 0.6, DJ2 = 0.78, KY = 1040, SAND2 = '#CBC8BA';   // SAND2: sanden längst fram i det djupa revet (uppmätt)   // KY: sanden längst fram (främre lagret), där musslan och stenen ligger, så att revets koraller inte skymmer dem
// Drama 2: hela havet håller andan i de tysta takterna (#7), ekot på "vad är där?" (#3), leoparden reagerar 0,2 s efter apan (#8).
HALLA = [[72.0, 72.4], [82.6, 83.5]];
const EKO = 0.45, nos = u => ubSak(u, NOS);
const blick = (u, [x, y]) => { const [fx, fy] = fonsterMitt(u); return [klm((x - fx) / 160, -1, 1), klm((y - fy) / 160, -1, 1)]; };
const sparBubblor = (S0, x, y, fran, till, n0) => { const ut = [], S = tA(S0);   // en lös pärlrad ur gömstället, inte i takt
  for (let i = 0, t0 = fran; t0 < till; i++, t0 += 0.3 + 0.35 * hash(i + n0)) ut.push(stigBubbla(S, t0, x + 60 * (hash(i + n0 + 1) - .5), y + 30 * hash(i + n0 + 2), 7 + 6 * hash(i + n0 + 3), { liv: 2 + .6 * hash(i + n0 + 4), upp: 480 + 140 * hash(i + n0 + 5), sv: 60 * (hash(i + n0 + 6) - .5), fas: 6.28 * hash(i + n0 + 7) }));
  return ut.join(''); };

// ============ MUSSLAN: bubblorna kommer bakom en sten på sanden, skalets kant sticker fram vid sidan, och på "mussla" hoppar den fram
// (Sanna 2026-12-03: "something better covering the clam"; förut en sandhög). Stenen är strandens grå klippa, blåtonad som revet. ============
const MUS_T = 72.6, MUS_G = [75.1, 76.24], PUFF5 = [67.08, 67.89], PUFF6 = [70.02, 70.49], VAD5 = [68.71, 71.42], SH = 170;
const C = upptackt({ fran: 66.8, in: [67.0, 68.8], ut: [76.5, 77.1], vid: [70, 1330], narma: [67.2, 69.2], nos: [67.4, 68.6], lyft: MUS_T });
let STID = 0;   // tiden för klippans darr (stilla() tar bara transformen)
const klippa = (x, y, k) => stilla(R(), 'revklippa', `<g filter="url(#dis-rev)">${bild(LAG + 'strand/klippa.png', 300, 212, 'x="-150" y="-206"')}</g>`
  + `<ellipse cx="0" cy="2" rx="150" ry="16" fill="${SAND2}" filter="url(#mjuk)"/><ellipse cx="0" cy="6" rx="125" ry="10" fill="${SAND2}"/>`, `translate(${f1(x)} ${f1(y)}) rotate(${f1(darr(STID, 72.0, 72.55, 2.5) + svar(STID, VAD5[0] + EKO, 2.5))}) scale(${k})`);
// Musslans läge: bakom stenen, kanten fram vid högra sidan på andra "Bubblor" (vickar på "vad är där?"), tillbaka i den tysta takten,
// hopp fram på "mussla" (landar till höger om stenen), små glada hopp på "turkos". [x, y, rot, framfor]
function musLage(S) {
  const x = C.gom(S);
  if (S < MUS_T - 0.05) { const k = del(70.05, 70.4, S) * (1 - del(71.95, 72.25, S)); return [x + 10 + 95 * k, KY - 85 - 10 * k, 12 * k + 9 * Math.sin((S - VAD5[1]) * 9) * bula(S, VAD5[1], .7), false]; }
  // andra "turkos": musslan hoppar högre och lite åt höger, och pärlan som låg under den syns och blänker (drama 2 #15)
  const k = del(MUS_T - 0.05, MUS_T + 0.55, S), hopp = 40 * bula(S, MUS_G[0] - 0.05, 0.4) + 75 * bula(S, MUS_G[1] - 0.05, 0.55), sid = 70 * del(MUS_G[1] - 0.05, MUS_G[1] + 0.45, S);
  return [mix(x + 105, x + 290, k) + sid, mix(KY - 95, KY - SH * .42, k) - 170 * Math.sin(Math.PI * k) - 10 * Math.abs(damp(S, MUS_T + 0.55, 13, 7)) - hopp, mix(12, 0, k) - 10 * Math.sin(Math.PI * k), S > MUS_T + 0.1];
}
const parla = (x, y, S) => `<ellipse cx="${f1(x)}" cy="${f1(y + 30)}" rx="28" ry="6" fill="#9AA6A8" opacity=".5"/><circle cx="${f1(x)}" cy="${f1(y)}" r="31" fill="#fff"/><circle cx="${f1(x)}" cy="${f1(y)}" r="25" fill="url(#parlglans)"/><circle cx="${f1(x - 9)}" cy="${f1(y - 9)}" r="7" fill="#fff" opacity=".95"/>`;
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<radialGradient id="parlglans" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#E4F8F4"/><stop offset="1" stop-color="#9FDCD3"/></radialGradient>`);
function musslan(S, o = {}) {
  const x = C.gom(S), [mx, my, rot, fram] = musLage(S), glad = [MUS_T, ...MUS_G].some(t0 => S > t0 && S < t0 + .9) || o.glad ? 1 : 0, y = KY - 190;
  if (!fram) snacka(R(), mx, my, SH, S, { rot, glad, b: o.b });
  STID = S; klippa(x, KY + 8, 1.05);
  if (fram) { if (S > MUS_T + 1) ra(R(), 'parla', parla(x + 290, KY - 22, S)); snacka(R(), mx, my, SH, S, { rot, glad, b: o.b }); ra(R(), 'musfot', sandhog(x + 290 + 70 * del(MUS_G[1] - 0.05, MUS_G[1] + 0.45, S), KY + 14, 80, 10, SAND2));
    ra(R(), 'parlglimt', S > MUS_G[1] + 0.15 && S < MUS_G[1] + 0.95 ? gnista(x + 305, KY - 45, 34 * bula(S, MUS_G[1] + 0.15, 0.8), '#fff') : ''); }
  ra(R(), 'eko5', VAD5.map(t0 => ekoring(S, t0, nos(C.U(S)), [x + 20, KY - 120], EKO)).join(''));
  ra(R(), 'musbubblor', sparBubblor(S, x + 50, y, 67.0, 72.0, 40) + PUFF5.map(t0 => puff(S, t0, x + 50, y + 10, 4, 15, { upp: 480 })).join('') + PUFF6.map(t0 => puff(S, t0, x + 70, y + 10, 6, 20, { upp: 500 })).join('')
    + [[MUS_T + 0.55, x + 290]].map(([t0, px]) => { const q = (S - t0) / 0.6; return q > 0 && q < 1 ? [-1, -.5, .5, 1].map(d => `<circle cx="${f1(px + d * (60 + 60 * q))}" cy="${f1(KY - 6 - 30 * q * (1 - q) * (2 - Math.abs(d)))}" r="${f1(8 * (1 - q))}" fill="#E4EBEE" opacity="${f1(1 - q)}"/>`).join('') : ''; }).join(''));
}
// 19: vid bild. "Bubblor" ×2: puffar ur sandhögen; revet saktar in och ubåten nosar ner mot sanden; "vad är där?" 68,71: apan lutar sig.
function b19(S) {
  const u = C.U(S), [tx, ty] = blick(u, [C.gom(S), KY - 300]), f = del(67.1, 67.5, S), l = del(68.71, 69.3, S);
  resa(S, { u, glest: C.glest(320), z: 1.15, djup: DJ, pan: C.pan(S), fart: C.stopp(S), alma: { f: { ...mim(FON, S, [[0, 'glad'], [67.1, 'nyfiken'], [68.71, 'tanker'], [69.4, 'nyfiken']]), titt: [14 * tx * f, 12 * ty * f] }, p: { rikt: .45 * tx * f + .15 * l, luta: 4 * l, x: 10 * l } },
    nalle: leo(S, blick(C.U(S - .2), [C.gom(S), KY - 300]).map(v => v * del(67.1, 67.5, S - .2))) });
  kam(1.15, 1010, 560); musslan(S);
}
// 20: över axeln ner mot sanden. Andra "Bubblor": större puffar och musslans kant sticker upp; "vad är där?" 71,42: den vickar, apan förvånad;
// tyst 72,0–72,4: den sjunker ner i sanden igen, apan håller andan.
function b20(S) {
  const u = C.U(S), [fx, fy] = fonsterMitt(u), [tx, ty] = blick(u, [C.gom(S), KY - 60]), paus = del(71.95, 72.25, S);
  const fa = mim(FON, S, [[0, 'nyfiken'], [70.4, 'forvanad'], [71.2, 'tanker'], [71.95, 'forvanad']]), z = 2.1 * tryck(S, 71.95, 72.4, .06);
  resa(S, { u, glest: C.glest(320), z, djup: DJ, pan: C.pan(S), fart: C.stopp(S), alma: { f: oMun({ ...fa, titt: [14 * tx, 12 * ty] }, .7 * paus), p: { rikt: .45 * tx + .15, luta: 5 + 3 * paus, x: 12 + 10 * paus } }, nalle: leo(S, blick(C.U(S - .2), [C.gom(S), KY - 60]), [[71.95, 72.4]]) });
  kam(z, (fx + C.gom(S)) / 2 + 110, (fy + KY - 120) / 2 + 40); musslan(S);
}
// 21a (drama 2 #2): närbild på stenen och sanden på "En mussla": musslan hoppar fram stor i bild (ca 40 %), blinkar, ler och får en glimt.
// Efter 1 s klipp till halvnära (21) för "Musslan är turkos, turkos!".
const NARA3 = 73.4;
function b21a(S) {
  const u = C.U(S), x = C.gom(S);
  resa(S, { u, glest: C.glest(320), z: 2.4, djup: DJ, pan: C.pan(S), fart: C.stopp(S), alma: ALMA(S, [[0, 'forvanad'], [72.7, 'jatteglad']]), nalle: NALLE(S) });
  kam(2.4, x + 200, KY - 170); musslan(S, { glad: S > 72.9, b: S > 72.72 && S < 72.84 ? .1 : undefined });
  ra(R(), 'glitter', glans(S, MUS_T + 0.5, x + 290, KY - 80, 150, 110, 9));
}
// 21: halvnära. "mussla" 72,6: den hoppar upp ur sanden och landar bredvid, apan jublar; "turkos" ×2: ett glatt hopp och glitter per ord.
function b21(S) {
  const u = C.U(S), [mx, my] = musLage(S), [tx, ty] = blick(u, [mx, my]), j = del(76.3, 76.6, S), [lx, ly] = blick(C.U(S - .2), musLage(S - .2));
  const kl = del(73.45, 73.65, S) * (1 - del(74.1, 74.3, S)), lk = del(73.65, 73.85, S) * (1 - del(74.3, 74.5, S));   // apan tittar på leoparden efter jublet, leoparden tittar tillbaka
  resa(S, { u, glest: C.glest(320), z: 1.45, djup: DJ, pan: C.pan(S), fart: C.stopp(S), alma: { f: { ...mim(FON, S, [[0, 'forvanad'], [72.7, 'skrattar'], [73.45, 'jatteglad'], [74.3, 'glad'], [75.05, 'jatteglad'], [75.8, 'glad'], [76.2, 'jatteglad']]), titt: S < 76.3 ? [mix(14 * tx, -14, kl), mix(12 * ty, 2, kl)] : [0, 0] }, p: { armar: [60 * j, 60 * j], strack: .03 * j, rikt: -.35 * kl } },
    nalle: leo(S, S < 76.5 ? [mix(lx, 1, lk), mix(ly, 0, lk)] : [0, 0], [], MUS_G) });
  kam(1.85, (fonsterMitt(u)[0] + C.gom(S)) / 2 + 150, 788); musslan(S);   // närmare (Sanna 3/12 15:57, 1:29: "more close up")
  ra(R(), 'glitter', glans(S, MUS_T + 0.5, C.gom(MUS_T) + 95, KY - 80, 150, 110, 9) + MUS_G.map(t0 => { const [gx, gy] = musLage(t0 + 0.2); return glans(S, t0, gx, gy, 120, 100, 8, 1.1); }).join(''));
}

// ============ STENEN: den gömmer sig bakom en stor solfjäder; på varje "stor" väller en större bubbla fram bakom den (bubblorna visar var
// något gömmer sig, inget gömmer sig i en bubbla: Sanna 2026-12-03). Kanten tittar fram mot ubåten på andra "stor, stor", och på "sten"
// hoppar turkosstenen fram på sanden (rund och slät med ådror, lager/saker/sten-svg.py). ============
const STEN_X = 330, STEN_T = 83.66, STEN_G = [86.1, 87.4], STOR = [77.22, 77.88, 80.19, 80.76], RB = [34, 48, 64, 82], VAD6 = [79.15, 82.0], GH = 170;
const D = upptackt({ fran: 77.0, in: [77.0, 78.4], vid: [79.5, 1360], narma: [77.1, 78.8], nos: [77.3, 78.4], lyft: STEN_T });
function stenLage(S) {   // [x, y, rot, framfor]
  const x = D.gom(S);
  if (S < STEN_T - 0.05) { const k = del(80.3, 80.65, S) * (1 - del(82.6, 82.9, S)); return [x + 10 - 105 * k, KY + 35 - 135 * k, -8 * k + 8 * Math.sin((S - VAD6[1]) * 9) * bula(S, VAD6[1], .7), false]; }
  const k = del(STEN_T - 0.05, STEN_T + 0.55, S), hopp = STEN_G.reduce((a, t0) => a + 36 * bula(S, t0 - 0.05, 0.4), 0);
  // Stenen hoppar ut åt HÖGER, bort från ubåten, och landar på sanden STEN_X till höger om solfjädern, där den får en närbild
  // (Sanna 2026-12-03 kväll, 1:35: "make sten jump out more to right side and close up"). Den flyter inte längre upp till fönstret (1:38).
  return [mix(x + 40, x + STEN_X, k), mix(KY - 100, KY - GH * .45, k) - 230 * Math.sin(Math.PI * k) - 8 * Math.abs(damp(S, STEN_T + 0.55, 13, 7)) - hopp, mix(10, 0, k) + 14 * Math.sin(Math.PI * k), S > STEN_T + 0.1];
}
const stenSken = S => Math.max(bula(S, STEN_T + 0.1, 1.1), ...STEN_G.map(t0 => .7 * bula(S, t0, 0.8)));   // turkost sken på apan
function stenen(S, o = {}) {
  const x = D.gom(S), [sx, sy, rot, fram, sh = GH] = stenLage(S), glad = [STEN_T, ...STEN_G].some(t0 => S > t0 + .1 && S < t0 + 1) ? 1 : 0, y = KY - 330;
  // stenen glimmar som en ädelsten (drama 2 #10): en ljusstrimma på "sten" och varje "turkos", fyra strålar på "sten"
  const sm = [STEN_T + 0.15, ...STEN_G].map(t0 => (S - t0) / 0.6).find(q => q > 0 && q < 1) ?? -1, st = bula(S, STEN_T + 0.15, 0.6), so = { stilla: true, rot, glad, strimma: sm, stralar: st, b: o.b };
  if (!fram) sten(R(), sx, sy, GH, S, so);
  korall(R(), tA(S), 'solfjader', x, KY + 6, 1.25, 2, false, darr(S, 82.6, 83.6, 4) + svar(S, VAD6[0] + EKO, 3)); ra(R(), 'stengom', sandhog(x, KY + 16, 190, 58, SAND2));
  if (fram) { sten(R(), sx, sy, sh, S, so); ra(R(), 'stenfot', sandhog(x + STEN_X, KY + 12, 100, 11, SAND2)); }
  ra(R(), 'eko6', VAD6.map(t0 => ekoring(S, t0, nos(D.U(S)), [x + 30, KY - 220], EKO)).join(''));
  ra(R(), 'stenbubblor', sparBubblor(S, x + 20, y, 77.3, 83.2, 70)
    + STOR.map((t0, i) => stigBubbla(S, t0, x + 30 * (hash(i + 80) - .5), y, RB[i], { liv: 2.6 + .3 * i, upp: 640 + 60 * i, sv: 50 * (hash(i + 81) - .5), fas: 6.28 * hash(i + 82) }) + puff(S, t0 + 0.1, x, y + 20, 3 + i, 12, { upp: 420 })).join(''));
}
// 22: vid bild. "En stor, stor bubbla": den växer upp ur sanden till höger, ett steg per "stor", revet saktar in; "vad är där?" 79,15: den dallrar.
function b22(S) {
  const sj = 1 - del(77.0, 78.1, S), u0 = D.U(S), u = { ...u0, y: u0.y - 300 * sj * sj, rot: u0.rot + 9 * sj };   // kommer ner uppifrån: ännu djupare
  ra(R(), 'nerbubblor', puff(S, 77.05, u.x - 260, u.y - 40, 6, 16, { liv: 1.2, upp: 300, sprid: 10 }));
  const [tx, ty] = blick(u, [D.gom(S), KY - 450]), f = del(77.3, 77.7, S), l = del(79.15, 79.7, S);
  resa(S, { u, glest: D.glest(320), z: 1.15, djup: DJ2, pan: D.pan(S), fart: D.stopp(S), alma: { f: { ...mim(FON, S, [[0, 'glad'], [77.25, 'forvanad'], [78.4, 'nyfiken'], [79.15, 'tanker'], [79.8, 'nyfiken']]), titt: [14 * tx * f, 12 * ty * f] }, p: { rikt: .45 * tx * f + .15 * l, luta: 4 * l, x: 10 * l } },
    nalle: leo(S, blick(D.U(S - .2), [D.gom(S), KY - 450]).map(v => v * del(77.3, 77.7, S - .2))) });
  kam(1.15, 1010, 560); stenen(S);
}
// 23: över axeln, lite vidare så att jättebubblan ryms. "stor, stor" 80,19 · 80,76: den växer till lika hög som ubåten; "vad är där?" 82,0: den dallrar;
// tyst 82,6–83,5: den darrar, apan håller andan.
function b23(S) {
  const u = D.U(S), [fx, fy] = fonsterMitt(u), [tx, ty] = blick(u, [D.gom(S) - 150, KY - 150]), paus = del(82.6, 82.9, S);
  const fa = mim(FON, S, [[0, 'nyfiken'], [80.2, 'forvanad'], [81.6, 'tanker'], [82.55, 'forvanad']]), z = 1.6 * tryck(S, 82.6, 83.5);
  resa(S, { u, glest: D.glest(320), z, djup: DJ2, pan: D.pan(S), fart: D.stopp(S), alma: { f: oMun({ ...fa, titt: [14 * tx, 12 * ty] }, .7 * paus), p: { rikt: .45 * tx + .15, luta: 5 + 3 * paus, x: 12 + 10 * paus } }, nalle: leo(S, blick(D.U(S - .2), [D.gom(S) - 150, KY - 150]), [[82.55, 83.5]]) });
  kam(z, (fx + D.gom(S)) / 2 + 40, 640); stenen(S);
}
// 24a (drama 2 #2): närbild på solfjädern på "En sten": stenen hoppar fram stor i bild (ca 40 %), glimmar (#10), blinkar och ler.
// Efter 1 s klipp till halvnära (24) för "Stenen är turkos, turkos!".
const NARA4 = 84.5;
function b24a(S) {
  const u = D.U(S), x = D.gom(S);
  resa(S, { u, glest: D.glest(320), z: 2.4, djup: DJ2, pan: D.pan(S), fart: D.stopp(S), alma: ALMA(S, [[0, 'forvanad'], [STEN_T + 0.1, 'kawaii']]), nalle: NALLE(S), sken: stenSken(S) });
  kam(2.2, x + 170, KY - 190); stenen(S, { b: S > 84.0 && S < 84.12 ? .1 : undefined });
  ra(R(), 'glitter', glans(S, STEN_T + 0.5, x + STEN_X, KY - 90, 150, 120, 9));
}
// 24: halvnära. "sten" 83,66: jättebubblan släpper och stiger iväg uppåt, stenen ligger kvar och hoppar till, glitter, apan jublar;
// "turkos" ×2: ett hopp och glitter per ord; sista sekunden lugn (kritsvepet till refräng 3).
function b24(S) {
  const u = D.U(S), [sx, sy] = stenLage(S), [tx, ty] = blick(u, [sx, sy]), j = del(87.5, 87.8, S) * (1 - del(88.1, 88.4, S));
  resa(S, { u, glest: D.glest(320), z: 1.45, djup: DJ2, pan: D.pan(S), fart: D.stopp(S), alma: { f: { ...mim(FON, S, [[0, 'forvanad'], [STEN_T + 0.1, 'kawaii'], [84.6, 'jatteglad'], [86.05, 'skrattar'], [87.3, 'jatteglad']]), titt: S < 87.5 ? [14 * tx, 12 * ty] : [0, 0] }, p: { armar: [60 * j, 60 * j], strack: .03 * j } },
    nalle: leo(S, S < 87.7 ? blick(D.U(S - .2), stenLage(S - .2)) : [0, 0], [], STEN_G), sken: stenSken(S) });
  // närbild på stenen till höger (1:35), sista 0,6 s glider kameran ut mot ubåten inför refräng 3
  const ut = ease(del(87.8, 88.4, S)); kam(mix(2.3, 1.45, ut), mix(D.gom(S) + STEN_X, (fonsterMitt(u)[0] + D.gom(S)) / 2 + 40, ut), mix(KY - 140, 710, ut)); stenen(S);
  ra(R(), 'glitter', glans(S, STEN_T + 0.5, D.gom(STEN_T) + STEN_X, KY - 90, 150, 120, 9) + STEN_G.map(t0 => { const [gx, gy] = stenLage(t0 + 0.2); return glans(S, t0, gx, gy, 120, 110, 8, 1.1); }).join(''));
}

kor({ fran: 66.8, till: 88.4,
  bilder: [[66.8, b19], [70.02, b20], [72.4, b21a], [NARA3, b21], [77.0, b22], [80.05, b23], [83.5, b24a], [NARA4, b24]],
  // platsljudet tystnar i de tysta takterna (HALLA) och kommer tillbaka på ordet (drama 2 #7); ett svagt pling på ekot (#3), pärlan (#15)
  ljud: [ef(66.8, 'sus/sus-1', 0.5, { langd: 5.25, loop: true, fadeIn: 0, fade: 0.25 }), ef(72.4, 'sus/sus-1', 0.5, { langd: 10.25, loop: true, fadeIn: 0.03, fade: 0.25 }), ef(83.5, 'sus/sus-1', 0.5, { langd: 4.9, loop: true, fadeIn: 0.03, fade: 0.05 }),
    ef(MUS_G[1] + 0.15, 'glimt/glimt-1', 0.4), ef(STEN_T + 0.15, 'glitter/glitter-1', 0.35),
    ef(67.08, 'blubb/blubb-2', 0.35), ef(70.02, 'blubb/blubb-1', 0.3), ef(MUS_T, 'plopp/plopp-1', 0.7), ef(MUS_T + 0.55, 'landa-mjuk/landa-mjuk-2', 0.4),
    ef(MUS_G[0], 'pling/pling-3', 0.7), ef(MUS_G[1], 'pling/pling-1', 0.6), ef(72.8, 'jippi/jippi-4', 0.45),
    ...STOR.map((t, i) => ef(t, 'plupp/plupp-' + [1, 2, 3, 4][i], 0.4 + 0.05 * i)), ef(STEN_T, 'plopp/plopp-1', 0.7), ef(STEN_T + 0.55, 'landa-mjuk/landa-mjuk-2', 0.4),
    ef(STEN_T + 0.05, 'pling/pling-4', 0.6), ef(STEN_G[0], 'pling/pling-3', 0.7), ef(STEN_G[1], 'pling/pling-2', 0.6)] });   // inget jubel (jippi) efter stenen (Sanna 2026-12-03 kväll, 1:35: "remove yay")
