// 073 Kaninen och stjärnorna i boken: uppslaget, byggt en gång. Storyboarden (scen.js) och scenen (../scener/boken/boken.js) läser samma bok,
// kort, koordinater och vyer här. Motorn ligger i produktion/three-rum/popupbok/uppslag.js.
// Vinteruppslaget från 064 på kvällen: mörkblå himmel i kod (aldrig svart), snöiga kullar (064:s kulleSno), det kala snöiga trädet
// till höger (064:s kaltTrad), en sten till vänster och stubben i mitten. Månen, stjärnorna och täcket är kritans tre teckningar.
// Spåren i snön ritas i kod på tre egna ark ovanpå marken.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, ruta, bredareC, mark, kortmotor, PARM } from '/produktion/three-rum/popupbok/uppslag.js';
import { kaltTrad } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';
import { kulleSno } from '/avsnitt/064-vintern-i-boken/kod/vinter.js';

export const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/', RQ = '/assets/rekvisita/';
export const BOK = 1.3;
// kritans tre teckningar: urklipp (.png) med kontur (-kontur.json)
// månen med ansikte (Sanna 2026-12-04 "moon have face too", kod/ansikten.py)
export const MANE = RQ + 'manen/cut/manen-ansikte', STJARNA = RQ + 'stjarna-gul/cut/stjarna-gul', TACKE = RQ + 'tacket/cut/tacket';
// kritans teckning 4 (Sanna 2026-12-05): fågelboet på snön bredvid stenen, och hålet i trädet där ekorren sover
export const BO = RQ + 'fagelbo/cut/fagelbo', BOPOS = [-0.33, 0.1], BOH = 0.07, HAL = { dx: 0.0, upp: 0.15, w: 0.085, h: 0.105 };
export const MAN = { x: -0.46, upp: 0.96, h: 0.34 };                                   // månen på himlen, högt upp till vänster
export const STJ = [[-0.04, 1.1], [0.26, 0.97], [0.52, 1.12]], STJH = 0.13;             // stjärnorna (den första ritar kritan)
export const FALLBANA = [[0.52, 1.12], [1.0, 0.68]];                                     // stjärnfallet: den tredje stjärnan lossnar och faller snett ner till höger, bakom kullen (Sanna 2026-12-05 "make it one of the three")
export const STUBBE = [0.0, 0.0, 0.15], STEN = [-0.56, -0.02, 0.11], TRAD = [0.62, -0.2, 0.74];   // [x, z, höjd]
export const TACKPOS = [-0.1, 0.34], TACKH = 0.1;   // grind 6: mindre, fri från fågeln (förut 0,13 bred som fågelns plats)                                     // täcket: ritas stående bredvid kaninen, glider sedan över den
export const KANTACKE = '/assets/karaktarer/kaninen-kanel/tacke/kanin-tacke.png', KANLIGG = '/assets/karaktarer/kaninen-kanel/tacke/kanin-ligger.png', TACKEH = 0.2;
// Sanna 2026-12-04 "match bunny laying down before and after cover, same position": kanin-ligger.png är samma Flow-bild utan täcket,
// urklippt i samma ruta, så att bilderna byts utan hopp (samma höjd TACKEH, samma plats PLATS.ligg)   // liggande kaninen, och under täcket (Flow, Sanna 2026-12-04)
export const FH = 0.34, PLATS = { bakom: [0.0, -0.07], stubbe: [0.2, 0.1], ligg: [0.22, 0.12] };   // figuren: höjden (topp till fot) och platserna
export const FAGEL = { gomd: [-0.62, -0.08], fram: [-0.42, 0.05] }, EKORRE = { gomd: [0.66, -0.26], fram: [0.5, -0.1] };
// spåren: [från, till] på sidan (x, z), främre kanten mot stenen, trädet och stubben
export const SPAR = { fagel: [[-0.2, 0.56], [-0.45, 0.07]], ekorre: [[0.38, 0.56], [0.52, -0.06]], kanin: [[0.06, 0.6], [0.12, 0.13]] };
export const MW = 2.26 * BOK, MD = 1.5 * BOK;   // markarket i världen

// beskär en bild med en annan bilds synliga ruta (framkanten får samma storlek och plats som hela boet)
function trimSom(i, som) { const r = ruta(som), c = duk(r.w, r.h); c.getContext('2d').drawImage(i, -r.ox, -r.oy); return c; }
// kvällshimlen: Flow-himlen färgad mörkblå uppifrån och ljusare mot horisonten (mysig, inte läskig)
function kvallHimmel(i) {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  const g = x.createLinearGradient(0, 0, 0, i.height); g.addColorStop(0, '#24386E'); g.addColorStop(0.6, '#3A5795'); g.addColorStop(1, '#6A84BC');
  x.globalCompositeOperation = 'color'; x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.55; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.drawImage(i, 0, 0);   // inom bildens alfa (Bokkollen 8)
  return c;
}
// kvällston på ett urklipp: blåare och mörkare (k 0 dag, 1 kväll), alltid klippt till urklippets alfa
export function kvall(i, k = 1, farg = '#5D73A8') {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.5 * k; x.fillStyle = farg; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.drawImage(i, 0, 0);
  return c;
}
// spåren: ett ark lika stort som marken per spår, fotavtrycken i snön (ljusblå med vit vall, som 064:s fotspår)
const PX = 900 / MW;   // px per världsenhet
const tillPx = ([x, z]) => [(x + MW / 2) * PX, (z + MD / 2) * PX];
function avtryck(q, cx, cy, rx, ry, rot) {
  q.save(); q.translate(cx, cy); q.rotate(rot);
  q.filter = 'blur(1.5px)'; q.fillStyle = 'rgba(255,255,255,0.9)'; q.beginPath(); q.ellipse(0, 0, rx + 2.2, ry + 2.2, 0, 0, 7); q.fill();
  q.filter = 'blur(0.6px)'; q.fillStyle = '#7F9CCB'; q.beginPath(); q.ellipse(0, 0, rx, ry, 0, 0, 7); q.fill();
  q.filter = 'blur(1px)'; q.fillStyle = '#A7BEE2'; q.beginPath(); q.ellipse(0.6, 0.6, rx * 0.6, ry * 0.6, 0, 0, 7); q.fill(); q.restore();
}
export function sparDuk(typ) {
  const c = duk(Math.round(MW * PX), Math.round(MD * PX)), q = c.getContext('2d');
  const [a, b] = SPAR[typ].map(tillPx), dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
  const rot = Math.atan2(uy, ux) + Math.PI / 2, punkt = (s, n) => [a[0] + ux * s + nx * n, a[1] + uy * s + ny * n];
  if (typ === 'fagel') for (let s = 4, i = 0; s < len - 4; s += 11, i++) {   // små pilar: tre tår framåt, varannan åt sidan
    const [cx, cy] = punkt(s, i % 2 ? 3.2 : -3.2);
    for (const v of [-0.55, 0, 0.55]) { const r2 = rot + v; avtryck(q, cx - Math.sin(r2) * 2.6, cy + Math.cos(r2) * 2.6, 0.9, 3.0, r2); }
  }
  if (typ === 'ekorre') for (let s = 6; s < len - 6; s += 30) {   // hopp-par: två små fram, två längre bak
    for (const n of [-3, 3]) { const [fx, fy] = punkt(s + 7, n * 0.8); avtryck(q, fx, fy, 1.6, 1.9, rot); const [bx, by] = punkt(s, n * 1.4); avtryck(q, bx, by, 2.0, 3.6, rot); }
  }
  if (typ === 'kanin') for (let s = 6; s < len - 8; s += 36) {     // kaninen: två långa bak, två små fram
    for (const n of [-3.6, 3.6]) { const [bx, by] = punkt(s, n); avtryck(q, bx, by, 2.4, 6.2, rot); }
    const [f1x, f1y] = punkt(s + 13, 0.6), [f2x, f2y] = punkt(s + 18, -0.6); avtryck(q, f1x, f1y, 1.9, 2.3, rot); avtryck(q, f2x, f2y, 1.9, 2.3, rot);
  }
  return c;
}

export async function byggUppslaget(scen) {
  const [HIMMEL_I, KBAK_I, KFRAM_I, STEN_I, STUBBE_I] = await Promise.all([P + 'himmel.png', P + 'kulle-bak.png', P + 'kulle-fram.png',
    B + 'skogen-saker/sten.png', RQ + 'stubbe/cut/stubbe.png'].map(bild));
  const [MANE_I, STJ_I, TACKE_I, FAGEL_I, EKORRE_I] = await Promise.all([MANE + '.png', STJARNA + '.png', TACKE + '.png',
    RQ + 'smafaglar/cut/fagel-rod-hel-oga.png', RQ + 'ekorre-orange/cut/ekorre-orange-oga.png'].map(bild));   // med ögon (Sanna 2026-12-04 "animals need eyes")
  // skrivbordet och boken: mörkblå kvällspärm med månen i siluett
  skrivbord(scen);
  const { insida, satt } = await skapaBok(scen, { farg: '#2E4A86', figur: MANE_I, doodles: true, oppna: PARM, storlek: BOK });
  const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['30,40,70', 0.36, 0.14], mjuk: true });
  // längst bak: de snöiga kullarna i kvällston. På pärmens insida: kvällshimlen, månen och stjärnorna
  const BAK = [kort(tex(kvall(bredareC(kulleSno(KBAK_I, 1), 5.2 * BOK), 0.9)), 2.15 / 5.2, 0, -0.6), kort(tex(kvall(bredareC(kulleSno(KFRAM_I, 1), 6.2 * BOK), 0.7)), 1.95 / 6.2, 0.05, -0.47)];
  BAK.forEach(k => k.m.receiveShadow = false);
  pa(tex(bredareC(kvallHimmel(HIMMEL_I), 1.5)), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
  const MANEN = pa(tex(trim(MANE_I)), MAN.h, MAN.x, MAN.upp, 0.012), MANE_R = ruta(MANE_I);
  const STJT = tex(trim(STJ_I)), STJARNOR = STJ.map(([x, y], i) => pa(STJT, STJH, x, y, 0.014 + 0.002 * i)), STJ_R = ruta(STJ_I);
  const FALLSTJ = pa(STJT, STJH, ...FALLBANA[0], 0.016);   // stjärnan som faller (scenen flyttar den)
  // marken: snö i månljus (ljus 0: blå kväll, 1: månsken). Scenen tonar mellan dem
  const MARK = [mark('#9FB2D4', '#B4C4E0', '#8799C0'), mark('#E4ECF8', '#F7FAFF', '#C6D4EC')].map(tex);
  const MARKEN = platt(MARK[0], MW, 0, 0.0, MD, SIDA + 0.0004);
  const SPAREN = Object.fromEntries(Object.keys(SPAR).map(n => [n, platt(tex(sparDuk(n)), MW, 0, 0.0, MD, SIDA + 0.0008)]));
  Object.values(SPAREN).forEach(m => { m.material.transparent = true; m.material.alphaTest = 0.02; m.material.depthWrite = false; m.renderOrder = 1; });
  // korten: trädet (snöigt, kväll), stenen, stubben, och statisterna gömda bakom stenen och stammen
  const TRADET = kort(tex(kvall(kaltTrad({ sno: 1 }), 0.6)), TRAD[2], TRAD[0], TRAD[1]);
  const STENEN = kort(tex(kvall(trim(STEN_I), 0.5)), STEN[2], STEN[0], STEN[1]);
  const STUBBEN = kort(tex(kvall(trim(STUBBE_I), 0.4)), STUBBE[2], STUBBE[0], STUBBE[1]);
  const FAGELN = kort(tex(trim(FAGEL_I)), 0.075, ...FAGEL.gomd, { flik: false });
  const EKORREN = kort(tex(trim(EKORRE_I)), 0.13, ...EKORRE.gomd, { flik: false });
  const TACKET = kort(tex(trim(TACKE_I)), TACKH, ...TACKPOS, { flik: false }), TACKE_R = ruta(TACKE_I);
  // boet i två kort: hela boet bakom fågeln, framkanten (fagelbo-fram.png, samma ruta) framför, så att fågeln sitter I boet
  const [BO_I, BOF_I] = await Promise.all([BO + '.png', BO + '-fram.png'].map(bild)), BO_R = ruta(BO_I);
  const BOET = kort(tex(trim(BO_I)), BOH, BOPOS[0], BOPOS[1] - 0.025), BOFRAM = kort(tex(trimSom(BOF_I, BO_I)), BOH, BOPOS[0], BOPOS[1], { flik: false });
  // hålet i stammen: ett mörkt ovalt hål med ljusare kant, på trädkortet (följer det när det fälls upp och ner). hal(true): svansspetsen hänger ut
  const halDuk = svans => { const c = duk(128, 160), q = c.getContext('2d');
    q.fillStyle = '#6B4A2E'; q.beginPath(); q.ellipse(64, 70, 54, 66, 0, 0, 7); q.fill();
    q.fillStyle = '#2B1D14'; q.beginPath(); q.ellipse(64, 72, 44, 56, 0, 0, 7); q.fill();
    if (svans) { q.fillStyle = '#D9822E'; q.beginPath(); q.moveTo(42, 92); q.quadraticCurveTo(22, 150, 62, 158); q.quadraticCurveTo(100, 156, 92, 112); q.quadraticCurveTo(84, 88, 60, 86); q.fill();
      q.fillStyle = '#F0B062'; q.beginPath(); q.ellipse(64, 140, 14, 10, 0.3, 0, 7); q.fill(); }
    return tex(c); };
  const HALT = [halDuk(false), halDuk(true)];
  const HALET = new THREE.Mesh(new THREE.PlaneGeometry(HAL.w, HAL.h), new THREE.MeshLambertMaterial({ map: HALT[0], transparent: true, alphaTest: 0.05 }));
  HALET.position.set(HAL.dx, HAL.upp, 0.002); TRADET.m.add(HALET);

  // ---- vyerna: [kamerans plats, målet, fov], g = figurens plats. bord (den stängda boken) och slut finns i modulen ----
  const pv = m => { scen.updateMatrixWorld(true); return m.getWorldPosition(v3()); };
  const VY = {
    in: () => [v3(0, 0.62, 1.75), v3(0, 0.3, -0.2), 32],
    himmel: () => [v3(0.06, 0.6, 1.3), v3(0.06, 0.74, -0.6), 30],              // hela kvällshimlen, kullarna nedtill
    mane: () => { const s = pv(MANEN); return [v3(s.x + 0.05, s.y - 0.12, s.z + 1.25), s, 30]; },
    kvall: () => [v3(-0.02, 0.68, 1.5), v3(-0.02, 0.6, -0.4), 32],           // månen och snön
    stubbe: () => [v3(0.04, 0.24, 0.86), v3(0.02, 0.13, -0.02), 30],
    halv: g => [g.clone().add(v3(0.06, 0.26, 0.86)), g.clone().add(v3(0, 0.15, 0)), 30],
    'halv-mane': g => [g.clone().add(v3(0.0, 0.2, 1.1)), v3(-0.04, 0.46, -0.5), 30],   // kaninen nere till höger, månen uppe till vänster
    'halv-himmel': g => [g.clone().add(v3(-0.06, 0.2, 1.15)), v3(0.06, 0.5, -0.5), 30],
    stjarna: () => { const s = pv(STJARNOR[0]); return [v3(s.x + 0.04, s.y - 0.1, s.z + 0.95), s, 30]; },
    nara: g => [g.clone().add(v3(0.04, 0.27, 0.62)), g.clone().add(v3(0.02, 0.22, 0)), 30],   // grind 6: hela huvudet och öronen med
    hopp: g => [g.clone().add(v3(-0.06, 0.22, 1.2)), v3(0.08, 0.52, -0.5), 32],        // kaninen nere, stjärnorna uppe
    sno: () => [v3(0.02, 0.62, 1.4), v3(0.02, 0.06, 0.15), 32],
    spar: () => [v3(0.02, 0.55, 1.2), v3(0.02, 0.04, 0.25), 32],
    'spar-fagel': () => [v3(-0.37, 0.36, 0.72), v3(-0.41, 0.03, 0.28), 30],   // grind 6: kaninens fot utanför bild
    sten: () => [v3(-0.46, 0.2, 0.62), v3(-0.5, 0.07, 0.0), 30],
    bo: () => [v3(-0.39, 0.14, 0.56), v3(-0.39, 0.115, 0.02), 30],   // fågeln och boet
    'spar-ekorre': () => [v3(0.57, 0.36, 0.72), v3(0.53, 0.03, 0.25), 30],   // grind 6: kaninens fötter utanför bild
    trad: () => [v3(0.58, 0.24, 0.66), v3(0.62, 0.12, -0.12), 30],
    'spar-kanin': g => [v3(0.14, 0.4, 1.05), v3(0.14, 0.13, 0.2), 30],
    'spar-kanin-nara': () => [v3(0.09, 0.3, 0.68), v3(0.09, 0.01, 0.34), 28],
    ligg: g => [g.clone().add(v3(-0.04, 0.2, 0.62)), g.clone().add(v3(0, 0.07, 0)), 30],
    tacke: g => [v3((TACKPOS[0] + g.x) / 2, 0.28, 1.12), v3((TACKPOS[0] + g.x) / 2, 0.09, 0.1), 30],   // teckningen på fri snö till vänster om stubben, kaninen till höger
    'nara-ligg': g => [g.clone().add(v3(0.0, 0.14, 0.42)), g.clone().add(v3(0.0, 0.07, 0)), 30],
    uppslag: () => [v3(0.02, 0.72, 1.62), v3(0.02, 0.56, -0.3), 34],
    'mane-hej': () => { const s = pv(MANEN); return [v3(s.x + 0.1, s.y - 0.2, s.z + 1.5), s, 30]; },
    statister: () => [v3(0.02, 0.36, 1.45), v3(0.02, 0.1, -0.05), 34],
    hejda: g => [g.clone().add(v3(-0.04, 0.2, 0.66)), g.clone().add(v3(0, 0.08, -0.05)), 32],
  };
  return { insida, satt, kort, platt, pa, BAK, MANEN, MANE_R, MANE_I, STJARNOR, STJ_R, STJ_I, FALLSTJ, MARK, MARKEN, SPAREN, TRADET, STENEN, STUBBEN,
    FAGELN, EKORREN, TACKET, TACKE_R, TACKE_I, BOET, BOFRAM, BO_R, HALET, HALT, VY };
}
