// 081 Lilla morot: musikvideo i Kritans bok (receptet: format/musikvideo-i-boken.md). Sången styr: alla tider är sångens ord och takt ur
// storyboard/takt.mjs. Uppslaget och greppet kommer ur 068 (Musen och moroten); marken är skuren i genomskärning i stället för en odlingslåda. Ingen Malin.
// s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, scenen, bild, lad, dataUrl, mat, djup, urklipp, skugga, vik, stall, PARM, fallning, figurKort, vink,
  renaOgon, ljuset, djupskarpa, SLUTET, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, P, H, ZM, HAL, KROPP, MH, MARK, byggUppslaget, marken, saken, morotbilder, morotscen, MORY } from '../../storyboard/uppslaget.js';
import { FORE, SANG, TAKT0, TAKT, ORD, VYER, DANS, IRIS } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam, R } = SC, U = await byggUppslaget(scen), J = marken(scen), { insida, satt, BAK, SOLEN, SKOG, KSKUGGA, VY } = U;
const MOR = await morotscen(scen);
const YTA = MARK + H, [X, HR] = HAL[0], K = KROPP[0], KRONA = 0.008;   // KRONA: så mycket av den färdiga moroten som sticker upp ur jorden
const TASS = 1, slag = s => (s - TAKT0) / TAKT;                       // slag: vilket taktslag vi är på
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f));   // sida till sida, n slag per sida

// ---- sakerna ----
const MB = (await morotbilder())[0], MC = MB.c, KY = Math.round(MC.height * (1 - MB.kropp)), MOROT = saken(scen, MB.map, MB.h);
const del = (y0, y1, over) => { const c = duk(MC.width, y1 - y0), x = c.getContext('2d'); x.drawImage(MC, 0, -y0); const h = MB.h * (y1 - y0) / MC.height, w = MB.h * MC.width / MC.height, g = new THREE.PlaneGeometry(w, h);
  g.translate(0, over ? h / 2 - MB.h * (y1 - KY) / MC.height : -h / 2, 0); const m = skugga(new THREE.Mesh(g, urklipp(tex(c)))); Object.assign(m.material, { side: THREE.DoubleSide, emissive: new THREE.Color('#fff'), emissiveMap: m.material.map, emissiveIntensity: 0.42 }); m.customDepthMaterial = djup(m.material.map); scen.add(m); return m; };
const BLAST = del(0, KY + 40, true), KROPPEN = del(KY, MC.height, false);   // blasten växer uppåt och kroppen nedåt från kronan
// spaden och vattenkannan: origo i greppet, följer tassen
const grepp = async (src, h, gx, gy) => { const i = await bild(src), k = h / i.height, g = new THREE.PlaneGeometry(i.width * k, h); g.translate((i.width / 2 - gx) * k, (gy - i.height / 2) * k, 0); const t = tex(i), m = skugga(new THREE.Mesh(g, urklipp(t))); m.customDepthMaterial = djup(t); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: t, emissiveIntensity: 0.15 }); m.k = k; scen.add(m); return m; };
const SPADE = await grepp(RQ + 'spade/cut/spade.png', 0.27, 512, 560), KANNA = await grepp(RQ + 'vattenkanna/cut/vattenkanna.png', 0.135, 144, 36), STRIL = v3((366 - 144) * KANNA.k, (36 - 84) * KANNA.k, 0);
SPADE.name = 'spaden'; KANNA.name = 'kannan';
const MOLN = await lad(P + 'moln-stor.png').then(m => saken(scen, m, 0.22));
const froC = duk(160, 200); { const x = froC.getContext('2d'); for (const [f, a, b] of [['#fff', 72, 92], ['#D9B173', 62, 82]]) { x.fillStyle = f; x.beginPath(); x.ellipse(80, 100, a, b, 0, 0, 7); x.fill(); } x.strokeStyle = 'rgba(140,96,48,.55)'; x.lineWidth = 6; x.lineCap = 'round'; for (const d of [-24, 0, 24]) { x.beginPath(); x.moveTo(80 + d, 50 + Math.abs(d) * 0.5); x.quadraticCurveTo(80 + d * 1.4, 100, 80 + d, 150 - Math.abs(d) * 0.5); x.stroke(); } }
const FRO = saken(scen, tex(froC), 0.062), FRO_Y = H - 0.085;
// roten ur 068: pålrot + sidorötter, ritade till u (0–1)
const ROT_H = 0.1, RT = k => { const c = [[120, 6], [100, 100], [142, 190], [118, 290]], m = 1 - k; return [0, 1].map(i => m ** 3 * c[0][i] + 3 * m * m * k * c[1][i] + 3 * m * k * k * c[2][i] + k ** 3 * c[3][i]); };
const SIDOR = [[0.28, -1, 74], [0.42, 1, 82], [0.58, -1, 62], [0.72, 1, 50]], rotC = duk(240, 300), ROT = saken(scen, tex(rotC), ROT_H);
function rot(u, svaj) { const x = rotC.getContext('2d'); x.clearRect(0, 0, 240, 300); x.lineCap = x.lineJoin = 'round'; if (u <= 0) return;
  const pal = []; for (let i = 0; i <= 40; i++) { const k = u * i / 40, [a, b] = RT(k); pal.push([a + svaj * k * k, b, (4 + 17 * Math.min(1, 1.4 * u) * (1 - i / 40) ** 0.75)]); }
  const grenar = SIDOR.map(([k, d, l]) => { const v = mjuk((u - k - 0.06) / 0.4), [a, b] = RT(k), ax = a + svaj * k * k; return v <= 0 ? [] : Array.from({ length: 17 }, (_, i) => { const q = v * i / 16; return [ax + d * l * (q - 0.15 * q * q), b + l * (0.18 * q + 0.4 * q * q), 3.2 + 7 * v * (1 - i / 16)]; }); });
  for (const [f, e] of [['#fff', 11], ['#F3E3C0', 0]]) { x.strokeStyle = f; for (const g of [...grenar, pal]) for (let i = 1; i < g.length; i++) { x.lineWidth = g[i][2] + e; x.beginPath(); x.moveTo(...g[i - 1].slice(0, 2)); x.lineTo(...g[i].slice(0, 2)); x.stroke(); } } }
const kula = (r, sy, m) => { const d = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), m); d.scale.y = sy; scen.add(d); return d; };
const VATTEN = mat(null, { color: '#BFE6FF', emissive: '#3f86c0', emissiveIntensity: 0.4 }), slump = i => { const a = Math.sin(i * 127.1 + 3.7) * 43758.5; return a - Math.floor(a); };
const REGN = Array.from({ length: 30 }, (_, i) => ({ d: kula(0.0065, 2, VATTEN), x: X - 0.23 + 0.28 * slump(i), z: -0.1 + 0.18 * slump(i + 222), fas: slump(i + 99) }));
const STRALE = Array.from({ length: 34 }, (_, i) => ({ d: kula(0.0055, 1.9, VATTEN), fas: i / 34, sid: slump(i) - 0.5 }));
const JORDM = mat(null, { color: '#70472B' }), PUFF = Array.from({ length: 12 }, (_, i) => kula(0.006 + 0.002 * (i % 3), 1, JORDM)), ORANGE = mat(null, { color: '#F58A2C', emissive: '#F58A2C', emissiveIntensity: 0.25 }), SMUL = Array.from({ length: 12 }, (_, i) => kula(0.0028 + 0.0012 * (i % 3), 1, ORANGE));
const FLACK = new THREE.Mesh(new THREE.CircleGeometry(HR + 0.05, 40), new THREE.MeshBasicMaterial({ color: '#5E3B23', transparent: true, depthWrite: false })); FLACK.rotation.x = -Math.PI / 2; FLACK.position.set(X, YTA + 0.002, -0.03); scen.add(FLACK);
const SAKER = [MOROT, BLAST, KROPPEN, SPADE, KANNA, MOLN, FRO, ROT];

// ---- kaninen ----
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER, TOPP = 31, EN = MH / (FOT - TOPP), G = L.figur(512, FOT, 1, $('figurer')), KR0 = G.querySelector('.kanel'), HAND = L.HAND;
$('defs').insertAdjacentHTML('beforeend', '<clipPath id="jordklipp" clipPathUnits="userSpaceOnUse"><rect id="jordrekt" x="-3000" y="-3000" width="6000" height="3000"/><ellipse id="jordhal"/></clipPath><mask id="bett" maskUnits="userSpaceOnUse" x="0" y="0" width="3000" height="3000"></mask>');
KR0.querySelectorAll(':scope > .arm-l')[1].insertAdjacentHTML('beforebegin', `<g class="famn"><g class="famnklipp"><image class="morot" href="${MC.toDataURL()}" width="${MC.width}" height="${MC.height}" display="none"/></g></g>`);
VB.h = 1500;
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: MH, blink: 31, hog: 0.008, kontakt: false }), { m: kanin, BL } = FIG; kanin.name = 'kaninen';
L.rita(G, L.NEUTRAL, L.POSE0);
const FLIK = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.06), KSKUGGA); FLIK.rotation.x = -Math.PI / 2; FLIK.renderOrder = 1; scen.add(FLIK);

// ---- ljuset. Ingen bok: allt står uppfällt hela filmen (OPPNA före start, STANGT aldrig) ----
const { ljus } = ljuset(scen), LJUS = ljus.intensity, DOF = djupskarpa(SC); scen.children.at(-1).visible = false;   // ljusets drivande molnskugga ligger på sidan, under backen
const OPPNA = -10, STANGT = 1e6, DURATION = SANG + FORE, FALL = fallning(satt, OPPNA, STANGT, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const ORDNING = FALL.upp([...BAK, ...SKOG]); FALL.ner([...ORDNING, FIG]); FIG.upp = -10; FIG.ner = STANGT + SLUTET.ner[0] - 0.1; for (const k of SKOG) if (k.h < 0.2) k.hog = 0.0012;
const ladE = t => reser((t - OPPNA - 0.95) / 0.5) * (1 - mjuk((t - STANGT - SLUTET.ner[0] - 0.1) / 0.4));

// ---- moroten växer: [tid, roten, blasten, kroppen]. Ett steg på varje "väx", med en liten översläng ----
const V = ORD.vax, VAX = [[0, 0, 0, 0], [V[0][0], 0.4, 0, 0], [V[0][1], 1, 0.16, 0], [V[0][2], 1, 0.22, 0.38], [V[1][0], 1, 0.28, 0.44], [V[1][1], 1, 0.34, 0.5], [V[1][2], 1, 0.4, 0.57],
  [V[2][0], 1, 0.44, 0.6], [V[2][1], 1, 0.48, 0.63], [V[2][2], 1, 0.51, 0.66], [ORD.vaxerDu[0], 1, 0.55, 0.7], [ORD.moroten + 0.6, 1, 0.62, 0.74], [ORD.stor, 1, 0.75, 0.86],
  [V[3][0], 1, 0.79, 0.88], [V[3][1], 1, 0.83, 0.9], [V[4][0], 1, 0.87, 0.92], [V[4][1], 1, 0.92, 0.94], [V[4][2], 1, 0.96, 0.97], [V[5][0], 1, 0.98, 0.985], [V[5][1], 1, 1, 1]];
const vaxt = s => { let i = VAX.findLastIndex(v => s >= v[0]); if (i < 1) return [0, 0, 0]; const k = reser((s - VAX[i][0]) / 0.45); return [1, 2, 3].map(j => lerp(VAX[i - 1][j], VAX[i][j], j === 1 ? mjuk((s - VAX[i][0]) / 0.7) : k)); };
const puls = s => Math.max(0, ...V.flat().filter(a => a < 43).map(a => bump(a - 0.02, a + 0.34, s, 0.12)));   // trycker till på ordet

const SITT = { armar: [-14, -14], sank: 84, bred: 0.05, ben: [22, 22], benY: [-44, -44] }, SITT_NER = -0.012;   // rumpan i gräset, fötterna framför
// ---- var kaninen står: [tid, längd, x, z, skutt] (längd 0 = klipp) ----
const BAKOM = ZM - 0.05, DRAUPP = ORD.upp - 0.05, UTE = 0.22;   // UTE: så länge tar moroten på sig ur jorden, först då vrids den upp i famnen
const PLATS = [[0.5, 0.9, 0.13, BAKOM, 2], [6.3, 0.5, X, BAKOM, 1], [9.55, 0, 0.09, BAKOM, 0], [12.15, 0.6, X, BAKOM - 0.03, 1], [25.35, 0.8, -0.03, BAKOM, 2],
  [31.35, 0.8, X, BAKOM - 0.03, 2], [42.4, 0, X, BAKOM + 0.004, 0], [47.75, 0.45, X, -0.1, 1], [62.6, 0, 0.08, -0.06, 0]];
const SKUTT = [[ORD.vax[1][2], 0.5, 0.03], [ORD.vax[4][2], 0.5, 0.03], [DRAUPP + 0.02, 0.5, 0.05], [ORD.fin, 0.45, 0.025], [65.0, 0.5, 0.03]];
function plats(s) { let p = [-0.2, BAKOM], y = 0; for (const [a, d, x, z, n] of PLATS) { if (s < a) break; const w = d ? k01((s - a) / d) : 1, k = !n || w >= 1 ? 1 : (Math.floor(w * n) + mjuk(w * n % 1)) / n; if (n && w < 1) y = (n > 1 ? 0.04 : 0.05) * Math.sin(Math.PI * (w * n % 1)); p = [lerp(p[0], x, k), lerp(p[1], z, k)]; }
  for (const [a, d, h] of SKUTT) y += h * Math.sin(Math.PI * k01((s - a) / d)); return { x: p[0], z: p[1], y }; }

// ---- ansiktet: [tid, uttryck, blick] ----
const D = ORD, MIN = [[-9, 'glad'], [0.4, 'kawaii', [0, 0]], [1.7, 'glad', [13, 10]], [4.9, 'nyfiken', [13, 12]], [6.2, 'kawaii', [12, 14]], [6.5, 'glad', [0, 14]], [9.3, 'glad', [0, 4]], [9.55, 'nyfiken', [13, 10]], [11.0, 'glad', [12, 12]],
  [11.95, 'nyfiken', [0, 13]], [13.06, 'glad', [0, 4]], [14.4, 'glad', [0, 13]], [16.46, 'ivrig', [0, -4]], [17.2, 'glad', [0, 10]], [18.0, 'ivrig', [0, 0]], [19.5, 'nyfiken', [0, 15]],
  [22.5, 'glad', [13, -14]], [24.6, 'kawaii', [13, -14]], [25.5, 'forvanad', [13, -14]], [26.7, 'glad', [13, -6]], [27.9, 'nyfiken', [13, 10]], [29.3, 'tanker', [-8, -10]], [30.2, 'somnig', [0, 4]],
  [30.8, 'nyfiken', [13, 12]], [31.9, 'nyfiken', [0, 15]], [32.65, 'glad', [0, 12]], [34.02, 'ivrig', [0, 0]], [35.5, 'glad', [0, 13]], [37.9, 'glad', [0, 10]], [38.94, 'ivrig', [0, 0]], [40.5, 'kawaii', [0, 15]],
  [43.4, 'nyfiken', [0, 13]], [44.04, 'tanker', [0, 13]], [46.6, 'ivrig', [0, 8]], [48.4, 'glad', [0, 0]], [50.0, 'kawaii', [0, 0]], [52.04, 'glad', [0, 12]], [53.6, 'kawaii', [0, 0]], [56.1, 'glad', [0, 10]],
  [61.1, 'mums', [0, 0]], [62.5, 'ivrig', [0, 0]], [65.8, 'glad', [0, 0]], [67.9, 'kawaii', [0, 0]]];
const ansikte = ([, n, titt]) => ({ ...L.blanda('neutral', n, 1), ...(n === 'ivrig' && { mun: [17, 15, 1, 456] }), ...(titt && { titt }), armar: [8, 8] });

// ---- refrängens koreografi, samma varje gång: liten på "väx" 1, större på "väx" 2, sträcker sig högt på sista ordet ----
const HOJ = s => V.reduce((h, r) => h + (s >= r[0] - 0.5 && s < r[2] + 0.9 ? hoj(s, r) : 0), 0);   // raderna går i varandra: den ena sjunker medan nästa hukar
const hoj = (s, [a, b, c]) => s < a ? -mjuk((s - a + 0.45) / 0.35) : lerp(lerp(-1, -0.25, reser((s - a) / 0.4)), 1, mjuk((s - b) / 0.45)) * (1 - mjuk((s - c - 0.45) / 0.4));
const TUGG = [ORD.mums[0] - 0.22, ORD.knaster[0], ORD.knaster[1], ORD.knak];
const DRAR = { a: 43.45, upp: DRAUPP, slut: 62.5 }, greppet = s => s >= DRAR.a && s < DRAR.slut, ATER = 56.1;
const ryck = s => Math.max(0, ...D.dra.map((a, i) => bump(a - 0.05, (D.dra[i + 1] ?? D.upp) - 0.02, s, 0.16)));
const LYFT = s => 0.004 * D.dra.filter(a => s > a).length + 0.014 * ryck(s) * (s < DRAUPP ? 1 : 0) + (K + 0.03) * mjuk((s - DRAUPP) / 0.26);
const HALLER = { spade: [0.95, 4.75], fro: [4.55, 5.75], kanna: [9.55, 11.6] };
function kaninen(s) {
  const i = Math.max(0, MIN.findLastIndex(m => s >= m[0])); let f = L.blanda(ansikte(MIN[Math.max(0, i - 1)]), ansikte(MIN[i]), mjuk((s - MIN[i][0]) / 0.16));
  let p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] }; const lag = (q, k) => { if (k > 0) p = { ...p, ...L.blandaPose(p, { ...L.POSE0, ...q }, k) }; };
  [f, p] = L.vila(f, p, s + FORE); p = { ...p, armar: [0, 0], fram: [0, 0] };
  // takten i kroppen hela tiden: tyngden på slaget, öronen följer efter
  const dans = s > DANS ? mjuk((s - DANS) / 0.4) * (1 - mjuk((s - 71.6) / 0.4)) : 0, still = greppet(s) && s < D.upp ? 0 : 1, st = (0.45 + 0.9 * dans) * still * mjuk(s / 0.8), g = gunga(s), ned = Math.abs(Math.cos(Math.PI * slag(s)));
  p.luta = (p.luta || 0) + 2.2 * st * g; p.boj = 2.6 * st * gunga(s, 2, -0.08); p.strack = -0.022 * st * ned * ned; const o = 5 * st * gunga(s, 2, -0.25); p.oron = [-o, o]; p.svans = 8 * st * gunga(s, 1);
  if (dans) { const v = mjuk((s - 66.4) / 0.35); p.armar = [lerp(96 + 12 * g, 0, v) * dans, lerp(96 - 12 * g, 0, v) * dans]; p.ben = [5 * Math.max(0, g) * dans, 5 * Math.max(0, -g) * dans]; p.benY = [-16 * Math.max(0, g) * dans, -16 * Math.max(0, -g) * dans]; }
  // gräver, sår, vattnar: höger tass
  const hand = ([a, b], arm, o = {}) => lag({ ...L.POSER.haller, rikt: 1, armar: [0, arm], upp: -0.4, ...o }, bump(a - 0.35, b + 0.2, s, 0.3));
  if (s < 4.95) { hand(HALLER.spade, 6 + 30 * spad(s)); p.strack -= 0.07 * Math.max(0, ...D.grop.map(a => bump(a - 0.12, a + 0.3, s, 0.14))); }
  if (s >= 4.4 && s < 6.6) { const k = mjuk((s - 4.6) / 0.3) * (1 - mjuk((s - 6.15) / 0.3)); lag({ ...L.POSER.haller, rikt: 1, armar: [0, 12], upp: -0.8, boj: 5 * mjuk((s - 5.0) / 0.4), luta: 3 * mjuk((s - 5.0) / 0.4) }, k); }
  if (s >= 9.55 && s < 12.15) { const k = mjuk((s - 9.6) / 0.35) * (1 - mjuk((s - 11.3) / 0.3)); lag({ ...L.POSER.haller, rikt: 1, armar: [0, 14 + 20 * k], upp: -0.4 }, 1 - mjuk((s - 11.75) / 0.35)); }
  // klappar jorden: tassarna framför magen ner på "jord"
  if (s >= 6.55 && s < 9.55) { const n = Math.max(0, ...[D.tack[0] + 0.1, D.jord[0], D.tack[1], D.jord[1]].map(a => bump(a - 0.2, a + 0.2, s, 0.17))); lag({ ...L.POSER.huka, fram: [1, 1], armar: [-100, -100], klapp: 165, ben: [24, 24], armY: 95 + 75 * n, strack: -0.1 - 0.06 * n, upp: -0.6 }, mjuk((s - 6.6) / 0.3)); }
  const h = HOJ(s); if (h) { const upp = Math.max(0, h), ner = Math.max(0, -h); p.strack += 0.075 * upp - 0.17 * ner; p.bred += 0.09 * ner - 0.02 * upp; p.sank += 6 * ner; p.ben = [8 * ner, 8 * ner]; p.oron = [p.oron[0] - 8 * upp + 16 * ner, p.oron[1] - 8 * upp + 16 * ner]; p.upp += 0.35 * upp - 0.6 * ner; const ar = 104 * mjuk(upp * 1.15) - 14 * ner; p.armar = [ar, ar]; }
  for (const a of D.under) { const k = bump(a - 0.2, a + 3.3, s, 0.35); lag({ ...L.POSER.ner, boj: 3 * g }, k); }
  { const q = bump(22.6, 25.45, s, 0.45), k = bump(D.lyser[0] - 0.1, 25.5, s, 0.4); p.upp = lerp(p.upp, 1, q); if (k) p.armar = [0, 104 * k]; p.oron = [p.oron[0] - 4 * q, p.oron[1] - 4 * q]; }
  p.upp = lerp(p.upp, 0.9, bump(25.5, 27.8, s, 0.4));
  { const q = sitter(s), z = mjuk((s - 30.0) / 0.5) * q; if (q) { lag({ ...L.POSER.sitter, ...SITT }, q); p.strack -= 0.05 * bump(27.75, 28.1, s, 0.18) + 0.03 * bump(28.2, 28.6, s, 0.16); p.luta += 1.6 * gunga(s, 2) * q * (1 - z) + 3 * z; p.oron = [p.oron[0] + 10 * z, p.oron[1] + 10 * z]; p.upp = lerp(p.upp, -0.5, z); } }
  // greppet: båda tassarna om blasten, ryck på varje "dra", upp i famnen
  if (greppet(s)) { const u = mjuk((s - DRAUPP - UTE) / 0.35), k = mjuk((s - DRAR.a) / 0.3), y = ryck(s);
    lag({ ...L.POSE0, fram: [1, 1], armar: [-112, -112], klapp: lerp(150, 96, u), strack: lerp(-0.12 + 0.13 * y, 0, u), bred: lerp(0.05 - 0.05 * y, 0, u), sank: lerp(14, 0, u), upp: lerp(-0.8, 0, u), luta: lerp(2.5 * y * (D.dra.findLastIndex(a => s > a - 0.05) % 2 ? 1 : -1), 0, u) }, k);
    if (u > 0.5) { p.luta += 2 * g; p.strack -= 0.02 * ned; p.oron = [-o, o]; }
    if (s >= ATER) { const tu = Math.max(0, ...TUGG.map(a => bump(a - 0.2, a + 0.1, s, 0.14))), sedan = TUGG.findLast(a => s > a + 0.1), tug = sedan ? (0.5 + 0.5 * Math.sin((s - sedan) * 17)) * bump(sedan + 0.1, sedan + 0.75, s, 0.08) : 0;
      const m = Math.max(bump(D.mums[0], D.mums[0] + 2.3, s, 0.15)); if (m > 0) f = L.blanda(f, { ...L.param('mums'), armar: [8, 8] }, m);
      f = { ...f, mun: [lerp(f.mun[0] + 5 * tug, 24, tu), lerp(f.mun[1] + 5 * tug, 26, tu), 0, 462], streck: m ? 0 : 1 - Math.max(tu, tug) }; p.luta -= 2 * tu; p.strack += 0.015 * tu; } }
  if (s < 3) [f, p] = vink(f, p, s + 1.5, 1.9); [f, p] = vink(f, p, s - 66.6, 5.2, true);
  for (const [a, d, x, z, n] of PLATS) if (n) { lag(L.POSER.huka, 0.45 * bump(a - 0.18, a + 0.03, s, 0.1)); p.strack -= 0.045 * bump(a + d - 0.03, a + d + 0.24, s, 0.11); }
  for (const [a, d] of SKUTT) p.strack -= 0.05 * bump(a + d - 0.03, a + d + 0.2, s, 0.1);
  return [renaOgon(BL, f, s + FORE), p];
}
// sitter på marken: ner 27,9–28,35, upp igen när kameran är på väg ner i jorden. Rumpan i gräset, benen framåt, ingen skugga under (Sanna 2026-12-13)
function sitter(s) { return mjuk((s - 27.9) / 0.45) * (1 - mjuk((s - 30.95) / 0.35)); }
const spad = s => Math.max(0, ...D.grop.map(a => bump(a - 0.75, a - 0.02, s, 0.28)), 0.8 * bump(D.grop[1] + 0.1, 4.9, s, 0.2));   // spaden lyfts och sticks ner på "grop"

// ---- riggens koordinater ↔ världen (068) ----
const CTM = el => DOMMatrix.fromMatrix(el.getCTM()), iK = el => CTM(KR0).inverse().multiply(CTM(el));
const synlig = n => [...KR0.querySelectorAll(':scope > .arm-' + n)].find(g => g.getAttribute('opacity') !== '0');
const tassK = n => { const q = iK(synlig(n) || synlig(n === 'l' ? 'r' : 'l')).transformPoint(new DOMPoint(...HAND[n])); return [q.x, q.y]; };
function iBild(W) { kanin.updateMatrixWorld(true); const z = kanin.position.z, c = cam.position, u = (z - c.z) / (W.z - c.z), l = kanin.worldToLocal(c.clone().add(W.clone().sub(c).multiplyScalar(u))), q = CTM(KR0).inverse().multiply(CTM(G)).transformPoint(new DOMPoint(512 + l.x / EN, FOT - l.y / EN)); return [q.x, q.y]; }
const varld = q => { const p = CTM(G).inverse().multiply(CTM(KR0)).transformPoint(new DOMPoint(...q)); kanin.updateMatrixWorld(true); return kanin.localToWorld(v3((p.x - 512) * EN, (FOT - p.y) * EN, 0.016)); };
const matris = (x, y, v, sk, px, py) => `translate(${x} ${y}) rotate(${v}) scale(${sk}) translate(${-px} ${-py})`;

const IM = G.querySelector('.morot'), FK = G.querySelector('.famnklipp');
let smulor = null;
function ritaKanin(s) {
  const q = plats(s); q.y -= SITT_NER * sitter(s); kanin.position.set(q.x, YTA + q.y, q.z); FIG.y = YTA + q.y; let [f, p] = kaninen(s); L.rita(G, f, p);
  IM.setAttribute('display', 'none'); FK.removeAttribute('clip-path');
  const drar = greppet(s) && s < DRAUPP + 0.6; kanin.material.depthTest = !drar; kanin.renderOrder = drar ? 5 : 0; if (!greppet(s)) return;
  const u = mjuk((s - DRAUPP - UTE) / 0.35), k = mjuk((s - DRAR.a) / 0.3), kh = MC.height, C = MC.width / 2, sk = MB.h / kh / EN, gp = [C, kh * (1 - MB.kropp) * 0.5];
  const bot = v3(X, YTA - K + KRONA + LYFT(s), ZM), top = bot.clone().setY(bot.y + MB.h), gW = bot.clone().lerp(top, 1 - gp[1] / kh);
  IM.setAttribute('display', 'inline');
  if (u < 1) { const mal = iBild(gW), h = (tassK('l')[1] + tassK('r')[1]) / 2; p = { ...p, armY: (p.armY || 0) + Math.max(-40, Math.min(170, mal[1] - h)) * k * (1 - u) }; L.rita(G, f, p); }
  const A = iBild(bot), T = iBild(top), gA = iBild(gW), l = tassK('l'), r = tassK('r'), mitt = [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2], skA = Math.hypot(T[0] - A[0], T[1] - A[1]) / kh, vA = Math.atan2(T[0] - A[0], A[1] - T[1]) * 180 / Math.PI;
  const a = mjuk((s - ATER + 0.001) / 0.001), n = TUGG.filter(x => s >= x).length, spets = kh * (1 - 0.085 * n), hP = a ? { p: [C, spets - 10], at: [500, 490], v: 115 } : { p: [C, kh * (1 - MB.kropp * 0.62)], at: [mitt[0] - 4, mitt[1] + 26], v: 74 };
  const at = [lerp(gA[0], hP.at[0], u), lerp(gA[1], hP.at[1], u)], pv = [lerp(gp[0], hP.p[0], u), lerp(gp[1], hP.p[1], u)]; IM.setAttribute('transform', matris(at[0], at[1], lerp(vA, hP.v, u), lerp(skA, sk, u) * (a ? 0.85 : 1), pv[0], pv[1]));
  if (s < DRAUPP + UTE) { const c = iBild(v3(X, YTA, ZM)), h = iBild(v3(X + HR, YTA, ZM)), m = iBild(v3(X, YTA, ZM + 0.026)); $('jordrekt').setAttribute('height', 3000 + m[1]); for (const [a, b] of Object.entries({ cx: c[0], cy: c[1], rx: Math.abs(h[0] - c[0]), ry: m[1] - c[1] })) $('jordhal').setAttribute(a, b); FK.setAttribute('clip-path', 'url(#jordklipp)'); }   // bara det som kommit upp ur gropen syns
  if (n) { $('bett').innerHTML = '<rect width="3000" height="3000" fill="#fff"/>' + Array.from({ length: n }, (_, i) => { const y = kh * (1 - 0.085 * (i + 1)); return `<rect x="0" y="${y + 26}" width="${MC.width}" height="900"/><circle cx="${C - 34}" cy="${y + 34}" r="42"/><circle cx="${C + 34}" cy="${y + 26}" r="40"/>`; }).join(''); IM.setAttribute('mask', 'url(#bett)'); } else IM.removeAttribute('mask');
}
function ihanden(s) {   // spaden, fröet och kannan i höger tass
  const h = varld(tassK('r')), i = (o, d = 0.2) => bump(o[0], o[1], s, d);
  if (s < HALLER.spade[0]) { SPADE.visible = true; SPADE.position.set(0.245, YTA + 0.125, 0.0); SPADE.rotation.z = 0.06; }   // står i jorden
  else if (s < HALLER.spade[1]) { const k = mjuk((s - HALLER.spade[0]) / 0.3); SPADE.visible = true; SPADE.position.set(lerp(0.245, h.x, k), lerp(YTA + 0.125, h.y, k), lerp(0, h.z, k)); SPADE.rotation.z = lerp(0.06, 0.42 + 0.25 * spad(s), k); }
  else if (s < 6.85) { SPADE.visible = true; const u = mjuk((s - HALLER.spade[1]) / 0.55); SPADE.position.set(lerp(h.x, 0.66, u), lerp(h.y, YTA + 0.125, u) + 0.05 * Math.sin(Math.PI * u), lerp(h.z, -0.15, u)); SPADE.rotation.z = lerp(0.45, -0.06, u); }
  else { SPADE.visible = true; SPADE.position.set(0.66, YTA + 0.125, -0.15); SPADE.rotation.z = -0.06; }
  if (s >= HALLER.kanna[0] && s < HALLER.kanna[1]) { const k = mjuk((s - 9.6) / 0.3) * (1 - mjuk((s - 11.25) / 0.3)); KANNA.visible = true; KANNA.position.copy(h); KANNA.rotation.z = -0.62 * k + 0.03 * Math.sin(s * 9) * k; }
  else if (s >= HALLER.kanna[1]) { const u = mjuk((s - HALLER.kanna[1]) / 0.6); KANNA.visible = true; KANNA.position.set(s > 21.5 ? -0.46 : lerp(h.x, -0.16, u), lerp(h.y, YTA + 0.128, mjuk(u * 1.5)), lerp(h.z, -0.13, mjuk(u * 2))); KANNA.rotation.z = 0; } else if (s < 9.55) { KANNA.visible = true; KANNA.position.set(-0.46, YTA + 0.128, -0.1); KANNA.rotation.z = 0; }
  const sl = 5.6; if (s >= 4.6 && s < D.fro) { const u = k01((s - sl) / (D.fro - sl)), a = h.clone().add(v3(0.008, -0.03, 0.004)); if (s < sl) froPos = a; FRO.visible = true; FRO.position.set(lerp(froPos.x, X, mjuk(u * 1.4)), lerp(froPos.y, MARK + FRO_Y - 0.02, u * u), lerp(froPos.z, ZM, k01(u * 4))); FRO.scale.setScalar(lerp(0.62, 1, mjuk(u * 1.3)) * reser((s - 4.65) / 0.3)); FRO.rotation.z = 2 * Math.PI * mjuk(u); }
}
let froPos = v3(X, YTA + 0.1, 0);

const solC = { n: '' }; function ritaSol(s) { const r = v => Math.round(v * 12) / 12, g = r(0.8 * bump(23.2, 25.8, s, 0.4)), b = r(0.6 * bump(0, 0.26, (s + 9) % 4.3, 0.11)), v = r(bump(D.lyser[1], D.lyser[1] + 0.5, s, 0.15)), n = [g, b, v].join(); if (n === solC.n) return; solC.n = n; SOLEN.material.map.image = U.solMin({ glad: g, blink: [b, Math.max(b, v)] }); SOLEN.material.map.needsUpdate = true; }
const puffar = (lista, kulor, t0s, pos, s, b, h) => { const a = t0s.findLast(q => s > q && s < q + 0.6); kulor.forEach((d, i) => { d.visible = a != null; if (a == null) return; const w = (s - a) / 0.6, v = i / kulor.length * 2 * Math.PI, o = pos(); d.position.set(o.x + b * Math.cos(v) * (0.5 + slump(i)) * w, o.y + h * (0.6 + 0.6 * slump(i + 5)) * Math.sin(Math.PI * w * 0.85) - (h > 0.05 ? 0 : 0.06 * w * w), o.z + 0.02 * Math.sin(v)); d.scale.setScalar(1 - 0.6 * w); }); };

// backen öppnar sig medan kameran åker ner i jorden (vyn 'rot') och sluter sig när den åker upp igen
const ROTVYER = VYER.flatMap(([a, vy, hur, d], i) => vy === 'rot' ? [[hur === 'glid' ? a : a - 0.5, hur === 'glid' ? d : 0, VYER[i + 1][0], VYER[i + 1][3]]] : []);
const underjord = s => { const v = ROTVYER.find(([a, , b, u]) => s >= a && s < b + u); return !v ? 0 : s < v[2] ? v[1] ? mjuk((s - v[0] - 0.12 * v[1]) / (0.88 * v[1])) : 1 : 1 - mjuk((s - v[2]) / (0.85 * v[3])); };
// ---- de dansande morötterna: samma koreografi som kaninen i refrängen (liten, växer, sträcker sig), sedan skutt på varannat slag ----
const ryttla = v => Math.max(0, Math.sin(Math.PI * v));
function morotterna(s) {
  const b = slag(s), n = Math.floor(b), q = b - n, show = s > 50; MOR.farg(+show); const h = show ? 0 : HOJ(s);
  for (const { m, blad, s: sk, x, i } of MOR.lista) {
    const av = Math.abs(i - 2) * 0.07, steg = (a, fr, till) => lerp(0, till - fr, reser((s - a - av) / 0.42));
    const g = show ? 1 : 0.58 + steg(V[4][0], 0.58, 0.72) + steg(V[4][1], 0.72, 0.86) + steg(V[4][2], 0.86, 1);
    const min = (n + i) % 2 === 0, hopp = show ? (min ? ryttla(q) : 0) : 0, fin = show ? 0 : V[5].slice(2).reduce((y, a) => y + ryttla(k01((s - a - av) / 0.5)), 0);   // sista "morot": alla skuttar, mitten först
    const y = 0.05 * hopp + 0.055 * fin, land = show ? 0.07 * bump(-0.05, 0.4, min ? q + 1 : q, 0.2) * (min ? 0 : 1) : 0.03 * Math.abs(Math.cos(Math.PI * b)) ** 3, hj = 0.1 * h - land;
    m.position.y = y; m.scale.set(g * (1 - 0.55 * hj), g * (1 + hj), 1); const sv = (show ? 8 : 6) * gunga(s, 2, -0.03 * i); m.rotation.z = -sv * Math.PI / 180;
    blad.rotation.z = -((show ? 9 : 7) * gunga(s, 2, -0.03 * i - 0.22) - 0.35 * sv) * Math.PI / 180; blad.scale.set(1 + 0.4 * land, 1 - 0.8 * land + 0.06 * hopp, 1);
    sk.position.x = x; sk.scale.setScalar(g * (1 - 5 * y)); }
}
async function bildruta(t) {
  const s = t - FORE, e = ladE(t), oppet = e > 0.9; FALL.parm(t);
  const uppe = mjuk((t - OPPNA - 1.9) / 0.5) * (t < STANGT ? 1 : 0);
  ORDNING.forEach((k, i) => { stall(k, FALL.e(k, t)); if (k.lyft) k.m.position.y += k.lyft * Math.min(1, e); if (SKOG.includes(k) && !k.still) k.m.rotation.z = uppe * (k.h > 0.3 ? 0.013 : 0.05) * gunga(s, 2, i * 0.13); });   // träden och blommorna gungar i takt
  for (const k of SAKER) k.visible = false;
  J.fall(e); const ner = underjord(s); MOR.G.visible = cam.position.y > MORY / 2; if (MOR.G.visible) morotterna(s); for (const k of SKOG) { if (k.slutt) k.m.visible = ner < 0.5; k.m.position.y += (k.mh ?? H) * Math.min(1, e) + Math.abs(Math.sin(k.m.rotation.z)) * k.w / 2; if (k.flik) k.flik.position.y = MARK + H * Math.min(1, e) + 0.001; }   // träden och blommorna står på markens ovansida; lyfts lite när de gungar, så att hörnet inte går ner i gräset
  const [ro, bl, kr] = vaxt(s), borta = s >= DRAR.a;
  { const gr = 0.5 * mjuk((s - D.grop[0]) / 0.18) + 0.5 * mjuk((s - D.grop[1]) / 0.18), tackt = 0.5 * mjuk((s - D.jord[0] + 0.05) / 0.2) + 0.5 * mjuk((s - D.jord[1] + 0.05) / 0.2), o = gr * (1 - tackt), upp = mjuk((s - DRAUPP) / 0.2), kl = Math.max(o, mjuk((kr - 0.5) / 0.4));
    J.klumpar.visible = kl > 0.02; J.klumpar.scale.y = Math.max(0.01, kl); J.grop(Math.max(o, upp), lerp(0.125, K + 0.005, upp), lerp(HR, 0.056, upp)); J.oppna(ner, cam, SC.W * SC.PR, SC.H * SC.PR); }
  ritaSol(s); SOLEN.scale.setScalar(1 + 0.05 * bump(23.1, 25.9, s, 0.3) * Math.abs(Math.cos(Math.PI * slag(s) / 1))); SOLEN.rotation.z = 0.05 * gunga(s); ljus.intensity = LJUS * (1 + 0.12 * bump(23.2, 25.7, s, 0.6) - 0.1 * bump(25.85, 27.9, s, 0.2));
  U.MOLNEN.forEach(o => o.m.position.x = o.x + 0.03 * Math.sin(t * 0.1 + o.i * 2));
  // fröet i jorden, roten, moroten
  if (oppet && s >= D.fro && !borta) {
    const pu = puls(s);
    if (kr < 0.3) { const v = 1 - mjuk(kr / 0.28); FRO.visible = v > 0.02; FRO.position.set(X, MARK + FRO_Y - 0.02, ZM); FRO.rotation.z = 0.1 * gunga(s, 1) * mjuk((s - 11.9) / 0.2); FRO.scale.set((1 + 0.14 * pu) * v, (1 - 0.1 * pu) * v, 1); }
    if (ro > 0.01 && kr < 0.72) { rot(ro, 7 * gunga(s)); ROT.material.map.needsUpdate = true; const q = 1 - 0.75 * mjuk((kr - 0.4) / 0.3); ROT.visible = true; ROT.scale.set(q, q, 1); ROT.position.set(X, lerp(MARK + FRO_Y - 0.012, YTA + KRONA - K * kr + 0.012, mjuk(kr / 0.36)) - ROT_H * q, ZM - 0.003); }
    if (bl > 0.01) { const b = bl ** 0.85; BLAST.visible = true; BLAST.scale.set(b * (1 + 0.05 * pu), b * (1 - 0.05 * pu), 1); BLAST.position.set(X, YTA + KRONA - (1 - mjuk(kr / 0.3)) * 0.012, ZM - 0.002); BLAST.rotation.z = 0.05 * gunga(s); }
    if (kr > 0.01) { KROPPEN.visible = true; KROPPEN.scale.set(kr ** 0.8 * (1 + 0.07 * pu), kr * (1 - 0.04 * pu), 1); KROPPEN.position.set(X, YTA + KRONA, ZM); }
  }
  // regnet och vattnet
  { if (s >= 24.9 && s < 29) MOLN.satt(X - 0.1 - 1.15 * (1 - mjuk((s - 25.0) / 0.95)) - 1.15 * mjuk((s - 27.75) / 1.1), 0.74 + 0.008 * Math.abs(gunga(s, 1)), -0.05, 0.02 * gunga(s)); const topp = MARK + 0.78; for (const o of REGN) { const u = (t / 0.8 + o.fas) % 1, fod = s - 0.8 * u; o.d.visible = fod > D.regnet - 0.2 && fod < 27.3; o.d.position.set(o.x, lerp(topp, YTA + 0.006, u), o.z); } }
  { const k = Math.max(0.9 * mjuk((s - 10.2) / 1.2) * (1 - mjuk((s - 16) / 4)), 0.9 * mjuk((s - 26.5) / 1) * (1 - mjuk((s - 31) / 4))); FLACK.visible = k > 0.01 && oppet; FLACK.scale.set(0.3 + 0.7 * k, 0.33 * (0.3 + 0.7 * k), 1); FLACK.material.opacity = 0.5 * k; }
  // kaninen
  ritaKanin(s); const syns = true; kanin.visible = syns;
  const q0 = plats(s), me = FALL.e(FIG, t, 1); if (t > STANGT) FIG.y = MARK + 0.004 + H * Math.min(1, e) + q0.y; vik(FIG, me);
  if (oppet || t < STANGT && e > 0.5) ihanden(s);
  const q = plats(s); FLIK.visible = t < STANGT && sitter(s) < 0.3; FLIK.position.set(q.x, YTA + 0.0016, q.z + 0.004); FLIK.scale.setScalar((1 - 4 * q.y) * (1 - sitter(s) / 0.3));
  { const on = s > 9.95 && s < 11.8; let S0; if (on) { KANNA.updateMatrixWorld(true); S0 = KANNA.localToWorld(STRIL.clone()); } for (const o of STRALE) { const u = ((s / 0.42) + o.fas) % 1, fod = s - u * 0.42; o.d.visible = on && fod > 9.95 && fod < 11.25; if (!on) continue; o.d.position.set(S0.x + (0.03 + 0.03 * o.sid) * u, lerp(S0.y, YTA + 0.004, 0.3 * u + 0.7 * u * u), lerp(S0.z, ZM, u) + 0.01 * o.sid); } }
  puffar(0, PUFF, [...D.grop, DRAUPP], () => v3(X, YTA + 0.01, ZM), s, 0.1, 0.08); puffar(0, SMUL, TUGG, () => varld([506, 505]).add(v3(0, 0, 0.02)), s, 0.12, 0.03);
  if (t >= STANGT) for (const k of SAKER) if (k.visible) { const fe = 1 - mjuk((t - STANGT - 0.3) / 0.4); k.rotation.x = Math.PI / 2 * (1 - fe); k.position.y = MARK + 0.004 + (k.position.y - MARK) * fe; if (fe < 0.02) k.visible = false; } else; else for (const k of SAKER) k.rotation.x = 0;
  await FIG.textur(t); { const uppe = cam.position.y > MORY / 2, v = KAM.aktiv(t); DOF.fokus(uppe ? { mal: v3(0, MORY + 0.2, 0.05), blur: 0 } : v.mal.y > MORY / 2 ? { mal: kanin.position, blur: 0.002 } : v); }   // i irisen ritas två vyer: skärpan efter den som ritas scen.updateMatrixWorld(true);
  DOF.komp.render();
}

// ---- kameran: klippen ligger på sångens rader ----
satt(PARM[1]); scen.updateMatrixWorld(true);
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /rot|mor/.test(n) ? 0 : /nara|fro|tugg/.test(n) ? 0.004 : /dans|hel|start|regn|sol/.test(n) ? 0.0015 : 0.003 });
KAM.vy(0, 'start'); KAM.glid(0.2, 2.2, 'hel');   // hela landskapet → kaninen, i ett
for (const [s, vy, hur, d] of VYER) if (hur === 'glid') KAM.glid(s + FORE, d, vy); else { KAM.vy(s + FORE, vy); if (hur === 'iris') KAM.VYER.at(-1).in = 'iris'; }
KAM.irisVid(IRIS + FORE, v3(0.08, YTA + 0.19, -0.06));   // kritringen runt den vinkande kaninen, till svart (prenumerera-kortet öppnar sig ur svart)

// ---- ljudet: sången oförändrad (vol 2,5 × 0,4 = 1) och svaga effekter på handlingen ----
const E = (f, s, vol) => ({ t: s + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol });
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, KAM.plan(DURATION), bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [], extra: [
  { t: FORE, fil: 'avsnitt/081-lilla-morot-i-boken/sang.m4a', vol: 2.5 },
  { t: 0.3, fil: 'assets/ljud/effekter/swoosh/swoosh-1.m4a', vol: 0.5 }, ...V[4].map(a => E('pop/pop-1', a, 0.35)),
  ...D.grop.map((a, i) => E(`sand/sand-${i + 1}`, a - 0.05, 2)), E('plopp/plopp-1', D.fro, 0.8), ...D.jord.map((a, i) => E(`tass-klapp/tass-klapp-${i + 1}`, a, 0.4)), { ...E('regn-droppar/regn-droppar-1-stark', 10, 0.6), langd: 1.7, fade: 0.3 }, { ...E('regn-droppar/regn-droppar-1-stark', 26, 0.7), langd: 2, fade: 0.4 },
  E('plupp/plupp-1', D.upp, 1), ...TUGG.map(a => E('knaper-morot/knaper-morot-1', a, 1.2)).map(c => ({ ...c, langd: 0.5, fade: 0.15 }))] });
