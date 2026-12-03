// 070 scen "refrang2": storyboard-v3 bild 15–18, sångtid 52,1–65,7 (refräng 2 i det djupare revet, blåare ljus, korallbågen). Sång v2.
// Ljuset blir blåare ett steg per "ner" (djup 0 → 0,36 i bild 15, → 0,6 i bild 16, sedan kvar).
const NER15 = [52.18, 52.52, 52.86], NER16 = [56.64, 56.98, 57.32], BL15 = [53.2, 53.7, 54.3], BL16 = [58.3, 58.73, 59.2];
const steg = (S, tider) => tider.reduce((s, t0) => s + del(t0 - 0.05, t0 + 0.25, S), 0);
const DJUP = S => 0.12 * steg(S, NER15) + 0.08 * steg(S, NER16);
const UX = 640;   // ubåten till vänster i helbilderna, så att bågen och ledet syns framför nosen
const ubHel = (S, o = {}) => ({ ...resaLage(S, o), x: UX });
const ubRita = (S, u, o = {}) => ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, nalle: NALLE(S), ...o });

// 15: utsnitt B, resan. "ner" ×3: nosen tippar ner och ubåten sjunker ett steg per ner (revet glider upp), ljuset blåare.
// 53,2 · 53,7 · 54,3: tre stora bubblor ur periskopet. "runt" 55,4: bubblorna går i en ring förbi glaset, leoparden blinkar.
function b15(S) {
  const n = steg(S, NER15), lugn = del(54.9, 55.8, S), u = resaLage(S, { y: UR.y + 15 * n, rot: -2 + 3.5 * n * (1 - .6 * lugn) });
  const [px, py] = ubSak(u, UF.peri), [fx, fy] = fonsterMitt(u), fr = fonsterR(u);
  let mitt = BL15.map((t0, i) => stigBubbla(S, t0, px + 6, py - 6, 30 + 5 * i, { liv: 1.0, upp: 110 })).join('');
  resa(S, { u, dy: -110, djup: DJUP(S), mitt, fart: .8,
    alma: { f: oMun(mim(FON, S, [[0, 'glad'], [52.1, 'ivrig'], [55.3, 'jatteglad']]), Math.max(...BL15.map(t0 => bula(S, t0 - 0.05, 0.4))) * .9) },
    nalle: NALLE(S, { blink: S > 55.36 && S < 55.56 ? 1 : 0, titt: [.2 * lugn, -.3 * lugn] }) });
}

// 16: helbild. Överraskning 2: ubåten glider genom den stora korallbågen på "vattnet" (57,6–58,3). Bågen ses snett, som en ring:
// bakre halvan (vänster) bakom ubåten, främre halvan (höger) framför, så att ubåten åker igenom den. Bågen står på sanden och glider med revet.
// 58,3 · 58,7 · 59,2: en bubbla per blubb. Sjöstjärnan på botten.
const BAGE_GENOM = 57.95, stod = (x0, S) => x0 - panS(S) + panS(BAGE_GENOM);   // sanden glider med revet (parallax 1)
const bageStil = (d, farg = '#FF7F8A') => `<path d="${d}" fill="none" stroke="#fff" stroke-width="98" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${farg}" stroke-width="84" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#FFB0A8" stroke-width="22" stroke-linecap="round" stroke-dasharray="2 54" opacity=".9" transform="translate(-14 -10)"/>
    <path d="${d}" fill="none" stroke="#E2566A" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 70" transform="translate(16 18)"/>`;
const bageBak = x => `<g filter="url(#vaxi)" opacity=".92"><g filter="url(#dis-rev)">${bageStil(`M${f1(x - 130)} 950 C${f1(x - 165)} 600 ${f1(x - 110)} 290 ${f1(x)} 262`, '#E86A78')}</g></g>`;
const bageFram = x => `<g filter="url(#vaxi)">${bageStil(`M${f1(x)} 262 C${f1(x + 110)} 290 ${f1(x + 175)} 640 ${f1(x + 145)} 1035`)}</g>`;
function b16(S) {
  HEL(); const pan = panS(S), d = DJUP(S); revLangBak(S, pan, { djup: d, stjarna: false });
  sjostjarna(P(), S, stod(1100, S), 1000, 150);
  const u = ubHel(S), ax = stod(UX, S);
  ra(F(), 'bagebak', bageBak(ax)); korall(F(), S, 'sjogras-1', ax - 230, 965, .62, 2.2);
  ubRita(S, u, { alma: ALMA(S, [[0, 'glad'], [57.5, 'jatteglad']]) });
  ra(R(), 'bagefram', bageFram(ax)); korall(R(), S, 'sjogras-2', ax + 270, 1050, .7, 3.1);
  const [px, py] = ubSak(u, UF.peri);
  ra(R(), 'blubb', BL16.map((t0, i) => stigBubbla(S, t0, px + 6, py - 8, 24 + 3 * i, { liv: 0.9, upp: 160 })).join(''));
  revLangFram(S, pan, { djup: d }); ra(R(), 'glitter', glans(S, 57.62, ax + 20, 520, 260, 360, 10, 1.1));
}

// 17: utsnitt C, närbild apan. "turkos" 60,14: glitter runt fönsterringen; "ubåt" 60,68: jublar med kawaiiögon (1 av 3).
function b17(S) {
  const u = resaLage(S, { y: UR.y + 45 }), h = del(60.45, 60.75, S);
  resa(S, { u, z: NARA_Z, djup: DJUP(S), fart: .6,
    alma: { f: mim(FON, S, [[0, 'glad'], [60.1, 'jatteglad'], [60.6, 'kawaii']]), p: { armar: [44 * h, 44 * h], strack: .03 * h, oron: [-6 * h, -6 * h] } } });
  const [fx, fy] = fonsterMitt(u), r = fonsterR(u) * 1.22;
  ra(R(), 'glitter', glans(S, 60.14, fx, fy, r, r, 10, 1.0) + glans(S, 60.68, fx, fy, r * 1.15, r * 1.15, 8, 0.8));
}

// 18: helbild, instrumentalt. Fisken och maneten simmar in från höger (fisken åt vänster, aldrig vänd) och lägger sig i ett led
// framför nosen, med samma fart som ubåten: fisken tittar på apan, maneten guppar på slaget. Sjöstjärnan blinkar (62,7).
function b18(S) {
  HEL(); const pan = panS(S), d = DJUP(S); revLangBak(S, pan, { djup: d, stjarna: false });
  sjostjarna(P(), S, 1650 - 260 * (S - 61.4), 1000, 150);
  const u = ubHel(S), a1 = del(61.4, 62.6, S), a2 = del(61.7, 63.0, S), fram = ubSak(u, [480, 40]);
  const fx = mix(2150, fram[0] + 190, a1) - 6 * (S - 62.6) * (S > 62.6), fy = mix(640, fram[1] - 30, a1) + 10 * Math.sin(S * 1.3) - 10 * gupp(S);
  const mx = mix(2250, fx + 320, a2), my = fy - 110 + 18 * Math.sin(S * 2.2) - 14 * gupp(S);
  ubRita(S, u, { alma: { f: { ...mim(FON, S, [[0, 'jatteglad'], [62.4, 'glad']]), titt: [12 * a1, -2] }, p: { rikt: .3 * a1 } }, nalle: NALLE(S, { titt: [.5 * a1, -.2] }) });
  fisk(F(), fx, fy, 180, S, { glad: S > 63.2 && S < 63.9 ? 1 : 0 }); krabba(F(), mx, my, 150, S, { fas: S * 2.2, glad: S > 64.3 && S < 65 ? 1 : 0 });
  revLangFram(S, pan, { djup: d });
}

// Sång v3: "Där solen glittrar! (Glittrar!)" 61,40 · 61,98 · 62,71 · 63,15 – solstrålar och glitter (kit solGlitter), inte bubbelringen.
const SOLG2 = [61.4, 61.98, 62.71, 63.15].map(t => varpTid(VARP.refrang2, t));
kor({ fran: 52.1, till: 65.7, over: S => solGlitter(S, SOLG2),
  bilder: [[52.1, b15], [56.5, b16], [60.0, b17], [61.4, b18]],
  ljud: [ef(52.1, 'sus/sus-1', 0.5, { langd: 13.6, loop: true, fadeIn: 0, fade: 0.05 }), ef(SOLG2[1] - 0.03, 'glitter/glitter-1', 0.4), ef(SOLG2[2] - 0.03, 'tindra/tindra-1', 0.35), ef(57.5, 'swoosh/swoosh-3', 0.45), ef(57.62, 'tindra/tindra-4', 0.55),
    ef(60.14, 'tindra/tindra-2', 0.5), ef(60.68, 'lamm-jippi/lamm-jippi-2', 0.6), ef(61.6, 'swoosh/swoosh-4', 0.3)] });
