// 070 scen "bubblor1": bubbla 1 och 2 i sång v4, sångtid 30,4–55,6 ("Bubblor, bubblor, vad är där?": fisken och korallen, "Håll i er! Tre, två, ett!").
// Från 2026-12-03 (v4) räknar scenen direkt i v4-tid: VARP.bubblor1 är rak, så inget sträcks ut (förut gick "Håll i er" i halv fart).
// Orden ur sang-v4/ord.json: Bubblor 30,75 · bubblor 31,45 · vad är där 32,2 · Bubblor 33,36 · bubblor 33,89 · vad är där 34,77 · En 35,92 · fisk 36,1 ·
// Fisken 37,45 · turkos 38,68 · turkos 39,81 · Bubblor 41,11 · bubblor 42,07 · vad är där 43,01 · Bubblor 44,5 · bubblor 45,13 · vad är där 45,98 ·
// En 47,04 · korall 47,29 · Korallen 48,77 · turkos 49,94 · turkos 51,06 · Håll i er 52,38 · Tre 53,84 · två 54,45 · ett 55,13.
// Bubbla 2 visar den turkosa korallen (turkorall i kit.js, 2026-12-03; förut krabban).
// Ubåten står still i världen och revet glider förbi (resa, panS). Det som följer med ubåten har fast x; det som stannar i vattnet
// glider åt vänster med revets fart (FART px/s).

// Bubbla 1 (fisken), omgjord 2026-12-03 ("ubåten upptäcker sakerna"): bubblorna kommer inte ur tomma vattnet utan stiger bakom en stor
// hjärnkorall på sanden framför ubåten. Revet saktar in och ubåten glider fram och nosar mot korallen ("vad är där?"); på andra "Bubblor"
// sticker fiskens stjärt upp bakom korallen och vickar, den dyker ner i den tysta takten, och på "fisk" hoppar fisken fram och simmar sitt varv.
const FISK_T = 36.1, FISK_G = [38.68, 39.81], PUFF1 = [30.75, 31.45], PUFF2 = [33.36, 33.89], VAD1 = [32.2, 34.77];
// Revet saktar in mot gömstället och åker igen efter andra "turkos"; ubåten glider fram och nosar mot det och lyfter nosen på "fisk" (kit.js upptackt).
const A = upptackt({ fran: 30.4, in: [31.2, 33.0], ut: [40.3, 41.0], vid: [34, 1330], narma: [31.4, 33.4], nos: [31.6, 32.8], lyft: FISK_T });
const STOPP = A.stopp, PAN1 = A.pan, gom = A.gom, U = A.U, MY = 1000, MK = 1.0;   // gömstället står vid x 1330 i bild när revet stannat
// Bubblorna ur gömstället: en pärlrad hela tiden (leder blicken), en puff per "Bubblor" (större andra gången), tyst i pausen före "fisk".
const gomBubblor = S => { const x = gom(S), y = MY - 235, ut = [];
  for (let i = 0, t0 = 30.45; t0 < 35.2; i++, t0 += 0.3 + 0.35 * hash(i + 3)) ut.push(stigBubbla(S, t0, x + 50 * (hash(i) - .5) + 30, y + 30 * hash(i + 9), 7 + 6 * hash(i + 5), { liv: 2 + .6 * hash(i + 1), upp: 480 + 140 * hash(i + 2), sv: 60 * (hash(i + 4) - .5), fas: 6.28 * hash(i + 6) }));
  PUFF1.forEach(t0 => ut.push(puff(S, t0, x, y + 10, 4, 15, { upp: 480 })));
  PUFF2.forEach(t0 => ut.push(puff(S, t0, x - 10, y + 10, 6, 20, { upp: 500 })));
  return ut.join(''); };
// Fisken: gömd, stjärten upp på andra "bubblor" (vickar extra på "vad är där?"), ner i den tysta takten, hopp upp över korallen på "fisk",
// sedan varvet runt ubåten utan att vändas (simmar alltid åt vänster): över tornet, ner förbi stjärten ("turkos" 1), bakom skrovet
// tillbaka (dold), upp bakom tornet ("turkos" 2) och ut till vänster. Banan i ubåtens egna koordinater (ubSak), tider i sångtid.
const VARV = [[37.15, 250, -430], [37.95, -260, -440], [38.6, -610, -70], [39.05, -250, 50], [39.4, 230, 10], [39.75, 400, -360], [40.4, 0, -520], [41.4, -1150, -320]];
const BAK = [38.78, 39.64];   // bakom skrovet (ritas i platsens lager, under ubåten)
const HOPP = FISK_T + 0.35;
const crRom = (p0, p1, p2, p3, t) => p1.map((_, k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t));
const PEEK = S => del(33.75, 34.15, S) * (1 - del(35.1, 35.45, S));
function fiskLage(S) {   // [x, y, rot] eller null (gömd)
  const hx = gom(S);
  if (S < FISK_T - 0.12) { const k = PEEK(S); return k > 0 ? [hx + 70, MY - 85 - 80 * k, -55 + 10 * Math.sin(S * 8) * bula(S, VAD1[1], 0.6)] : null; }
  if (S < HOPP) { const k = del(FISK_T - 0.12, HOPP, S); return [mix(hx + 60, hx - 60, k), mix(MY - 200, MY - 440, k) - 60 * Math.sin(Math.PI * k), mix(-25, 0, k)]; }
  const u = U(S), pts = [[HOPP, gom(HOPP) - 60, MY - 440], ...VARV.map(([t, x, y]) => [t, ...ubSak(u, [x, y])])];
  let i = 0; while (i < pts.length - 2 && S > pts[i + 1][0]) i++;
  const q = klm((S - pts[i][0]) / (pts[i + 1][0] - pts[i][0]), 0, 1), P = k => pts[Math.max(0, Math.min(pts.length - 1, k))].slice(1);
  const [x, y] = crRom(P(i - 1), P(i), P(i + 1), P(i + 2), q);
  return [x, y + 8 * Math.sin(S * 1.3) - FISK_G.reduce((a, t0) => a + 22 * bula(S, t0 - 0.05, 0.5), 0), 0]; }
// Simningen i varvet: fisken vänder mot farten (mjuk vändning genom kanten), nosen följer banan upp och ner, och stjärten slår
// större när den simmar fort. Gömd och i hoppet tittar den åt vänster mot ubåten.
function simning(S, l) {
  if (S < HOPP) return { rot: l[2], svans: 9 };
  const [x0, y0] = fiskLage(S - 0.04), [x1, y1] = fiskLage(S + 0.04), vx = (x1 - x0) / 0.08, vy = (y1 - y0) / 0.08, v = Math.hypot(vx, vy);
  const sx = Math.tanh(-vx / 90), a = klm(Math.atan2(vy, Math.abs(vx) + 1) * 180 / Math.PI * .55, -28, 28);
  return { sx: Math.sign(sx || 1) * Math.max(.06, Math.abs(sx)), rot: -sx * a, svans: 8 + klm(v / 90, 0, 10) };
}
// Gömstället: fisken (bakom korallen, eller bakom skrovet i varvet), hjärnkorallen och bubblorna. Ritas efter ubåten (resa).
function gomstalle(S) {
  const l = fiskLage(S);
  if (l && l[0] > -300) fisk(S > BAK[0] && S < BAK[1] ? P() : F(), l[0], l[1], 150, S, { ...simning(S, l), glad: FISK_G.some(t0 => S > t0 - 0.1 && S < t0 + 0.7) ? 1 : 0 });
  korall(F(), S, 'hjarnkorall', gom(S), MY, MK, 9, false, darr(S, 35.2, 36.05, 4));
  ra(F(), 'gombubblor', gomBubblor(S));
}
// Apans blick mot en punkt i världen (titt ±14), u = ubåtens läge
const blickMot = (S, [x, y], u = U(S)) => { const [fx, fy] = fonsterMitt(u); return [klm((x - fx) / 160, -1, 1), klm((y - fy) / 160, -1, 1)]; };

// 10: vid bild, revet glider och saktar in. "Bubblor" ×2: puffar ur gömstället till höger; ubåten glider fram och nosar mot det;
// "vad är där?" 32,2: apan följer bubblorna med blicken och lutar sig mot glaset.
function b10(S) {
  const u = U(S), [tx, ty] = blickMot(S, [gom(S), MY - 360 - 120 * del(31, 32, S)]), f = del(30.8, 31.2, S), l = del(32.2, 32.8, S);
  resa(S, { u, z: 1.15, pan: PAN1(S), fart: STOPP(S), alma: { f: { ...mim(FON, S, [[0, 'glad'], [30.8, 'nyfiken'], [32.2, 'tanker'], [32.9, 'nyfiken']]), titt: [14 * tx * f, 12 * ty * f] }, p: { rikt: .45 * tx * f + .15 * l, luta: 4 * l, x: 10 * l } },
    nalle: NALLE(S, { titt: [.6 * f, .4 * f] }) });
  kam(1.15, 1010, 560); gomstalle(S);
}
// 11: över axeln, stora fönstret till vänster och gömstället till höger. Andra "Bubblor": större puffar och stjärten sticker upp;
// "vad är där?" 34,77: stjärten vickar, apan blir förvånad; tyst 35,2–35,9: stjärten dyker ner, apan håller andan (o-mun).
function b11(S) {
  const u = U(S), [fx, fy] = fonsterMitt(u), [tx, ty] = blickMot(S, [gom(S) + 110, MY - 320]), paus = del(35.15, 35.45, S);
  const fa = mim(FON, S, [[0, 'nyfiken'], [33.95, 'forvanad'], [34.6, 'tanker'], [35.15, 'forvanad']]), z = 2.1 * tryck(S, 35.2, 35.92);
  resa(S, { u, z, pan: PAN1(S), fart: STOPP(S), alma: { f: oMun({ ...fa, titt: [14 * tx, 12 * ty] }, .7 * paus), p: { rikt: .45 * tx + .15, luta: 5 + 3 * paus, x: 12 + 10 * paus } }, nalle: NALLE(S, { titt: [1, .5] }) });
  kam(z, (fx + gom(S)) / 2 + 30, (fy + MY - 260) / 2 + 30); gomstalle(S);
}
// 12: helbild. "fisk" 36,1: fisken hoppar fram bakom korallen, apan jublar; "turkos" ×2: glitter och ett litet glatt hopp per ord.
// Ubåten står still vid gömstället medan fisken simmar sitt varv (Sanna 2026-12-03, "ubåt stops here and fish swims around it"); revet åker igen 40,3–41,0.
function b12(S) {
  const l = fiskLage(S) || [gom(S), MY - 300], [tx] = blickMot(S, l), j = del(36.3, 36.7, S) * (1 - del(40.4, 41.0, S));
  resa(S, { u: U(S), z: 1.3, pan: PAN1(S), fart: STOPP(S), alma: { f: { ...mim(FON, S, [[0, 'forvanad'], [36.2, 'kawaii'], [36.9, 'jatteglad'], [38.6, 'skrattar'], [39.9, 'jatteglad'], [40.6, 'glad']]), titt: [14 * tx, 6] }, p: { rikt: .4 * tx, armar: [60 * j, 60 * j], strack: .03 * j, upp: -.2 * j } },
    nalle: NALLE(S, { titt: [klm(tx, -1, 1), .4] }) });
  kam(1.3, 1000, 560); gomstalle(S);
  ra(R(), 'glitter', glans(S, FISK_T, gom(FISK_T) - 20, MY - 400, 170, 130, 9) + FISK_G.map(t0 => { const [gx, gy] = fiskLage(t0 + 0.2); return glans(S, t0, gx, gy, 120, 90, 8, 1.1); }).join(''));
}
// Bubbla 2 (korallen), omgjord 2026-12-03: bubblorna stiger ur en tät tuva sjögräs framför ubåten. Revet saktar in och ubåten nosar mot
// tuvan; på andra "Bubblor" skymtar turkosa grenar mellan stråna och vickar på "vad är där?", korallen kryper ihop i den tysta takten,
// och på "korall" böjer sig sjögräset åt sidorna som en ridå och korallen sträcker på sig. Den står kvar i sanden, svajar på "turkos".
const KOR_T = 47.29, KOR_G = [49.94, 51.06], PUFF3 = [41.11, 42.07], PUFF4 = [44.5, 45.13], VAD2 = [43.01, 45.98];
const B = upptackt({ fran: 41.11, in: [41.3, 43.2], vid: [45, 1330], narma: [41.5, 43.6], nos: [41.7, 43.0], lyft: KOR_T });
const KY = 1035;   // tuvan står längre fram (främre lagret, framför revets koraller) så att inget skymmer den
const TUVA = [[-125, 'sjogras-2', .74, -1], [-60, 'sjogras-1', .82, -1], [-5, 'sjogras-2', .88, -1], [55, 'sjogras-1', .84, 1], [118, 'sjogras-2', .76, 1]];
const korSy = S => S >= KOR_T - 0.05 ? mix(.5, 1, pop((S - KOR_T + .05) / .4)) : .5 + .22 * del(44.55, 44.9, S) * (1 - del(46.35, 46.7, S));
const tuvBubblor = S => { const x = B.gom(S), y = KY - 210, ut = [];
  for (let i = 0, t0 = 41.2; t0 < 46.3; i++, t0 += 0.3 + 0.35 * hash(i + 13)) ut.push(stigBubbla(S, t0, x + 60 * (hash(i + 20) - .5), y + 30 * hash(i + 29), 7 + 6 * hash(i + 25), { liv: 2 + .6 * hash(i + 21), upp: 480 + 140 * hash(i + 22), sv: 60 * (hash(i + 24) - .5), fas: 6.28 * hash(i + 26) }));
  PUFF3.forEach(t0 => ut.push(puff(S, t0, x, y + 10, 4, 15, { upp: 480 })));
  PUFF4.forEach(t0 => ut.push(puff(S, t0, x, y + 10, 6, 20, { upp: 500 })));
  return ut.join(''); };
function korallTuva(S) {
  const x = B.gom(S), glad = [KOR_T, ...KOR_G].some(t0 => S > t0 && S < t0 + .8) ? 1 : 0;
  const vick = 8 * Math.sin((S - VAD2[1]) * 9) * bula(S, VAD2[1], .8) + KOR_G.reduce((a, t0) => a + 9 * Math.sin((S - t0) * 10) * bula(S, t0, .7), 0);
  turkorall(R(), x, KY + 6, 360, S, { botten: true, sy: korSy(S), rot: vick, glad, ansikte: false });
  ra(R(), 'korfot', sandhog(x, KY + 8, 90, 13));
  const isar = 38 * pop((S - KOR_T) / .45) + 6 * bula(S, 44.5, 1.4) + darr(S, 46.35, 47.25, 9);   // darrar i den tysta takten   // ridån: isär på "korall", lite på glänt när grenarna skymtar
  TUVA.forEach(([dx, n, k, sid], i) => korall(R(), S, n, x + dx, KY + 4, k * .82, i * 1.3, false, sid * isar * (i % 2 ? 1.15 : 1)));
  ra(R(), 'tuvbubblor', tuvBubblor(S));
}
// 13: vid bild, revet glider och saktar in. "Bubblor" ×2: puffar ur sjögräset; ubåten glider fram och nosar mot tuvan; "vad är där?" 43,01: apan lutar sig.
function b13(S) {
  const u = B.U(S), [tx, ty] = blickMot(S, [B.gom(S), KY - 330], u), f = del(41.3, 41.7, S), l = del(43.01, 43.6, S);
  resa(S, { u, glest: B.glest(330), z: 1.15, pan: B.pan(S), fart: B.stopp(S), alma: { f: { ...mim(FON, S, [[0, 'glad'], [41.3, 'nyfiken'], [43.01, 'tanker'], [43.7, 'nyfiken']]), titt: [14 * tx * f, 12 * ty * f] }, p: { rikt: .45 * tx * f + .15 * l, luta: 4 * l, x: 10 * l } },
    nalle: NALLE(S, { titt: [.6 * f, .4 * f] }) });
  kam(1.15, 1010, 560); korallTuva(S);
}
// 13b: över axeln. Andra "Bubblor" 44,5: större puffar, grenarna skymtar; "vad är där?" 45,98: de vickar, apan förvånad; tyst: korallen kryper ihop, o-mun.
function b13b(S) {
  const u = B.U(S), [fx, fy] = fonsterMitt(u), [tx, ty] = blickMot(S, [B.gom(S), KY - 240], u), paus = del(46.35, 46.65, S);
  const fa = mim(FON, S, [[0, 'nyfiken'], [45.1, 'forvanad'], [45.8, 'tanker'], [46.35, 'forvanad']]), z = 2.1 * tryck(S, 46.35, 47.04);
  resa(S, { u, glest: B.glest(330), z, pan: B.pan(S), fart: B.stopp(S), alma: { f: oMun({ ...fa, titt: [14 * tx, 12 * ty] }, .7 * paus), p: { rikt: .45 * tx + .15, luta: 5 + 3 * paus, x: 12 + 10 * paus } }, nalle: NALLE(S, { titt: [1, .5] }) });
  kam(z, (fx + B.gom(S)) / 2 + 110, (fy + KY - 230) / 2 + 40); korallTuva(S);
}
// 14: halvnära. "korall" 47,29: sjögräset böjs isär och korallen sträcker på sig, apan jublar; "turkos" ×2: glitter och korallen svajar;
// apan jublar mot barnet efter andra "turkos".
function b14(S) {
  const u = B.U(S), x = B.gom(S), j = del(51.35, 51.7, S), [tx, ty] = blickMot(S, [x, KY - 220], u);
  const titt = S < 51.35 ? [14 * tx, 12 * ty] : [0, 0];   // tittar på korallen, sedan rakt fram mot barnet
  resa(S, { u, glest: B.glest(330), z: 1.3, pan: B.pan(S), fart: B.stopp(S), alma: { f: { ...mim(FON, S, [[0, 'forvanad'], [47.4, 'kawaii'], [48.2, 'jatteglad'], [49.85, 'fnissig'], [50.9, 'glad'], [51.3, 'jatteglad']]), titt }, p: { upp: .3 * (1 - j), armar: [65 * j, 65 * j], strack: .03 * j, oron: [-6 * j, -6 * j] } },
    nalle: NALLE(S, { titt: [.8, .3 * (1 - j)] }) });
  kam(1.45, (fonsterMitt(u)[0] + x) / 2, 640); korallTuva(S);
  ra(R(), 'glitter', glans(S, KOR_T, x, KY - 190, 190, 190, 9) + KOR_G.map(t0 => glans(S, t0, x, KY - 200, 150, 170, 8, 1.1)).join(''));
}
const HALL = 52.38, TRE_B = [53.84, 54.45, 55.13], POPP_B = [55.25, 55.35, 55.45];
// 15: närbild C på apan. "Håll i er!" 52,38: apan gör sig redo (ivrig, lutar sig bakåt, öronen bakåt), nosen lyfts lite;
// 3-2-1 poppar upp till höger om fönstret, ett per ord, och spricker; på "ett" tippar nosen ner inför refräng 2.
function b15(S) {
  const h = del(HALL + 0.05, HALL + 0.55, S), ner = del(55.1, 55.55, S);
  const u = resaLage(S, { rot: -2 - 3 * h + 5 * ner });
  resa(S, { u, z: NARA_Z, alma: ALMA(S, [[0, 'jatteglad'], [HALL, 'ivrig']], { luta: -4 * h, oron: [-8 * h, -8 * h], strack: .03 * h, upp: .2 * h }), nalle: NALLE(S, { titt: [-.3 * h, -.2 * h] }) });
}
kor({ fran: 30.4, till: 55.6, over: S => S > TRE_B[0] - 0.3 ? tre21(S, TRE_B, 1330, 160, 230, 210, POPP_B) : '',
  bilder: [[30.4, b10], [33.36, b11], [35.92, b12], [41.11, b13], [44.5, b13b], [47.04, b14], [HALL, b15]],
  ljud: [ef(30.4, 'sus/sus-1', 0.5, { langd: 25.2, loop: true, fadeIn: 0, fade: 0.05 }), ef(30.75, 'blubb/blubb-2', 0.35), ef(33.36, 'blubb/blubb-1', 0.3), ef(41.11, 'blubb/blubb-3', 0.35),
    ef(FISK_T, 'plopp/plopp-1', 0.8), ef(FISK_G[0], 'pling/pling-3', 0.8), ef(FISK_G[1], 'pling/pling-1', 0.6), ef(36.45, 'jippi/jippi-4', 0.5),
    ef(44.5, 'blubb/blubb-4', 0.3), ef(KOR_T, 'plopp/plopp-1', 0.8), ef(KOR_G[0], 'pling/pling-4', 0.8), ef(KOR_G[1], 'pling/pling-2', 0.6), ef(51.4, 'jippi/jippi-4', 0.5),
    ef(HALL + 0.1, 'propeller/propeller-2', 0.3, { langd: 3.1, fadeIn: 0.4, fade: 0.4 })] });
