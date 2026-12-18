// 081 Lilla morot: musikvideo i Kritans bok (receptet: format/musikvideo-i-boken.md). Sången styr: alla tider är sångens ord och takt ur
// storyboard/takt.mjs. Uppslaget och greppet kommer ur 068 (Musen och moroten); marken är skuren i genomskärning i stället för en odlingslåda. Ingen Malin.
// s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, scenen, bild, lad, dataUrl, mat, djup, urklipp, skugga, vik, stall, PARM, fallning, figurKort, vink,
  renaOgon, ljuset, DAGSLJUS, djupskarpa, SLUTET, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, P, H, ZM, HAL, KROPP, MH, MARK, byggUppslaget, marken, saken, morotbilder, morotscen, MORY, HIMMELSY } from '../../storyboard/uppslaget.js';
import { FORE, TAKT, ORD, VYER, DANS, VINK, SITT as SITTER, DYGN, BLI3D, REGNA, MONSTER, KLIPP1, IRIS, SLUT, SISTA, KAST, UPPE, NER, FANGA, B, slag, narmast, EN_SANG, tillSv, tillEn, tillEnH, enLjud, enOrd, enHoj, gungSlag, narmastEn, VYER_EN, ENB } from '../../storyboard/takt.mjs';
import { morot3d, stralar, titeln } from '../../storyboard/flykt.js';

const SC = scenen(), { scen, cam, R } = SC, U = await byggUppslaget(scen), J = marken(scen), { insida, satt, BAK, SOLEN, MANEN, HIMLEN, SKOG, KSKUGGA, VY } = U;
const ENG = new URLSearchParams(location.search).has('en');   // ?en (render.mjs --en): Little Carrot på den engelska tagningen, se längst ner
// på engelska körs bilden i den svenska tiden s (filmen går genom kartan), men det som har takt eller ligger på refrängens ord räknas i den engelska tiden ENt() (takt.mjs)
let EN_T = 0; const ENt = () => EN_T - FORE, takt = s => ENG ? gungSlag(ENt()) : slag(s), ET = s => ENG ? ENt() : s;
const MOR = await morotscen(scen), ORD_TITEL = ENG ? 'Little Carrot' : 'Lilla morot';
const ny3d = await morot3d(), FLYG = ny3d(KROPP[0]), STRALAR = stralar(U.HIMLEN, cam), TITEL = await titeln(scen, ORD_TITEL, 0.15, '#F58A2C'); scen.add(FLYG.G); TITEL.G.position.set(0.1, HIMMELSY - 0.27, 0);
for (const o of MOR.lista) { o.d3 = ny3d(0.61 * o.h); MOR.G.add(o.d3.G); o.d3.G.position.set(o.x, 0, o.m.position.z); }   // de rosa morötterna är i 3D och snurrar ett varv i taget
const slagpuls = s => Math.abs(Math.cos(Math.PI * takt(s))) ** 6;   // 1 på slaget
const YTA = MARK + H, [X, HR] = HAL[0], K = KROPP[0], KRONA = 0.008;   // KRONA: så mycket av den färdiga moroten som sticker upp ur jorden
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (takt(s) / n + f));   // sida till sida, n slag per sida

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
for (const n of ['leg-l', 'leg-r']) G.querySelectorAll('.' + n).forEach(e => (e.matches('image') ? [e] : [...e.querySelectorAll('image')]).forEach(i => i.setAttribute('href', `/avsnitt/081-lilla-morot-i-boken/scener/ben/kanin-${n}.png`)));   // ben med långa rötter (scener/ben/gor-ben.py)
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: MH, blink: 31, hog: 0.008, kontakt: false, kant: 1 }), { m: kanin, BL } = FIG; kanin.name = 'kaninen';
L.rita(G, L.NEUTRAL, L.POSE0);
const FLIK = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.06), KSKUGGA); FLIK.rotation.x = -Math.PI / 2; FLIK.renderOrder = 1; scen.add(FLIK);

// ---- ljuset. Ingen bok: allt står uppfällt hela filmen (OPPNA före start, STANGT aldrig) ----
const { ljus, hemi } = ljuset(scen, DAGSLJUS), LJUS = ljus.intensity, HEMI = hemi.intensity, DOF = djupskarpa(SC); scen.children.at(-1).visible = false;   // ljusets drivande molnskugga ligger på sidan, under backen
const OPPNA = -10, STANGT = 1e6, DURATION = SLUT + FORE, FALL = fallning(satt, OPPNA, STANGT, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const ORDNING = FALL.upp([...BAK, ...SKOG]); FALL.ner([...ORDNING, FIG]); FIG.upp = -10; FIG.ner = STANGT + SLUTET.ner[0] - 0.1; for (const k of SKOG) if (k.h < 0.2) k.hog = 0.0012;
const ladE = t => reser((t - OPPNA - 0.95) / 0.5) * (1 - mjuk((t - STANGT - SLUTET.ner[0] - 0.1) / 0.4));

// ---- moroten växer: [tid, roten, blasten, kroppen]. Ett steg på varje "väx", med en liten översläng ----
const V = ORD.vax, VAX = [[0, 0, 0, 0], [V[0][0], 0.4, 0, 0], [V[0][1], 1, 0.16, 0], [V[0][2], 1, 0.2, 0.38], [V[1][0], 1, 0.24, 0.41], [V[1][1], 1, 0.28, 0.44], [V[1][2], 1, 0.32, 0.46],
  [V[2][0], 1, 0.34, 0.47], [V[2][1], 1, 0.36, 0.48], [V[2][2], 1, 0.38, 0.49], [ORD.dar[0], 1, 0.4, 0.55], [ORD.grona, 1, 0.46, 0.55], [ORD.blad, 1, 0.52, 0.56], ...ORD.dagfor.map((a, i) => [a, 1, 0.56 + 0.04 * i, 0.565 + 0.005 * i]), [ORD.vaxer, 1, 0.7, 0.63], [ORD.moroten, 1, 0.72, 0.7], [ORD.mer, 1, 0.75, 0.78],
  [V[3][0], 1, 0.77, 0.78], [V[3][1], 1, 0.82, 0.78], [V[4][0], 1, 0.82, 0.74], [ORD.under[1], 1, 0.86, 0.8], [ORD.dar[1], 1, 0.92, 0.89], [ORD.bor[1], 1, 1, 1]];   // V[4]–V[5] syns inte: de dansande morötterna. Tre tydliga steg när vi är tillbaka under jorden
const VAXT = ENG ? VAX.map(([a, ...r]) => [a && enOrd(a), ...r]) : VAX;   // på engelska: stegen på de engelska orden
const vaxt = s0 => { const s = ET(s0); let i = VAXT.findLastIndex(v => s >= v[0]); if (i < 1) return [0, 0, 0]; const k = reser((s - VAXT[i][0]) / 0.45); return [1, 2, 3].map(j => lerp(VAXT[i - 1][j], VAXT[i][j], j === 1 ? mjuk((s - VAXT[i][0]) / 0.7) : k)); };
const PULS = [...V.flat(), ...ORD.dar, ORD.under[1], ORD.bor[1], ORD.blad, ...ORD.dagfor, ORD.vaxer, ORD.moroten, ORD.mer].map(a => ENG ? enOrd(a) : a);
const puls = s => Math.max(0, ...PULS.map(a => bump(a - 0.02, a + 0.34, ET(s), 0.12)));   // trycker till på ordet

const SITT = { armar: [-14, -14], sank: 84, bred: 0.05, ben: [22, 22], benY: [-44, -44] }, SITT_NER = -0.012;   // rumpan i gräset, fötterna framför
// ---- dansen (lk-figur 3c, som 082; Sanna 2026-12-13: "polish dancing"): tyngden landar på slaget, åt sidan och ner, öron och huvud lite efter. Fyra slag med armarna i tur och ordning, fyra slag med båda uppe och små skutt ----
// Omgång 8 (Sanna 2026-12-13: "better fluid flow in dance"): en enda lång rörelse i stället för steg och stopp. Förut var hon i luften på vartannat slag medan tyngden bytte sida på varje. Nu går kroppen i en båge från fot till fot och landar på varje slag, vandrar mjukt åt sidan och tillbaka på åtta slag, och kropp, huvud, armar och svans följer efter varandra
const vikt = x => Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)), REFR = [[V[0][0] - 0.4, 43.5], [V[3][0] - 0.4, 73.4]];   // i refrängen gungar kroppen likadant, armarna följer koreografin
const gung = x => 0.6 * Math.cos(Math.PI * x) + 0.4 * vikt(x);   // tyngden på slaget, men utan att stanna där
function dansen(s) {
  const k = Math.max(...DANS.map(([a, b]) => mjuk((s - a) / 0.45) * mjuk((b - s) / 0.9))), r = 0.75 * Math.max(...REFR.map(([a, b]) => bump(a, b, s, 0.5))), D = DANS.find(d => s < d[1] + 0.1) ?? DANS[1];
  const x = takt(s), n = x - Math.ceil(slag(D[0]) - 1e-3), S = gung(x), M = gung(x - 0.12), E = gung(x - 0.24), A = gung(x - 0.34), ner = (1 + Math.cos(2 * Math.PI * x)) / 2, upp = mjuk(0.5 - 0.9 * Math.sin(Math.PI * (n - 0.3) / 4)), skutt = k * (0.45 + 0.55 * upp) * (1 - ner);
  return { k, r, S, M, E, A, ner, upp, skutt, dx: (0.02 * k + 0.009 * r) * S - 0.045 * k * (1 - Math.cos(Math.PI * n / 4)), dy: 0.004 * r * (1 - ner) + 0.02 * skutt };
}
// ---- var kaninen står: [tid, längd, x, z, skutt] (längd 0 = klipp) ----
const BAKOM = ZM - 0.05, DRAUPP = ORD.upp - 0.05, UTE = 0.22;   // UTE: så länge tar moroten på sig ur jorden, först då vrids den upp i famnen
const PLATS = [[B(8), 2 * TAKT, 0.13, BAKOM, 2], [B(30), TAKT, X, BAKOM, 1], [KLIPP1, 0, 0.09, BAKOM, 0], [B(49), TAKT, X, BAKOM - 0.03, 1], [B(84), 2 * TAKT, -0.03, BAKOM, 2],
  [B(105), TAKT, X, BAKOM - 0.03, 1], [B(142), 2 * TAKT, 0.02, BAKOM - 0.02, 2], [98.5, 0, 0.0, BAKOM - 0.02, 0], [B(174), TAKT, X, BAKOM + 0.004, 1], [B(196), TAKT, X, -0.1, 1], [148.5, 0, 0.08, -0.06, 0]];
const SKUTT = [[narmast(V[1][2]), TAKT, 0.035], [narmast(V[2][2]), TAKT, 0.035], [DRAUPP + 0.02, 0.5, 0.05], [KAST - 0.02, 0.5, 0.03], [FANGA + 0.02, 0.4, 0.02], [SISTA - 0.5, 0.5, 0.05]];
// varje skutt (Sanna 2026-12-15: "polish bunny hop, more natural"): huk på slaget, avstamp efter LUFT0, en båge i luften med jämn fart framåt, landar på nästa slag
// omgång 12 (samma punkt igen): hon vänder sig dit hon ska (åt: −1 vänster, 1 höger, 0 på stället), lutar sig in i avstampet, benen släpar efter och sträcks fram före landningen
// på engelska: skutten ligger på de engelska slagen och tar lika många slag som på svenska (inte hälften i de täta delarna)
const RSL = 0.6356 / TAKT, PL = ENG ? PLATS.map(([a, d, ...r]) => [d ? narmastEn(tillEnH(a)) : tillEnH(a), d * RSL, ...r]) : PLATS, SK = ENG ? SKUTT.map(([a, d, h]) => [tillEnH(a), d === TAKT ? d * RSL : d, h]) : SKUTT;
const LUFT0 = 0.35, SKUTTEN = PL.flatMap(([a, d, x, , n], i) => { const dx = x - (i ? PL[i - 1][2] : -0.3), at = Math.abs(dx) > 0.04 ? Math.sign(dx) : 0; return Array.from({ length: n }, (_, j) => [a + (j + LUFT0) * d / n, a + (j + 1) * d / n, at]); });
function plats(s0) { const s = ET(s0); let p = [-0.3, BAKOM], y = 0; for (const [a, d, x, z, n] of PL) { if (s < a) break; const w = d ? k01((s - a) / d) : 1; let k = 1;
    if (n && w < 1) { const l = k01((w * n % 1 - LUFT0) / (1 - LUFT0)); k = (Math.floor(w * n) + lerp(l, mjuk(l), 0.3)) / n; y = (n > 1 ? 0.05 : 0.06) * 4 * l * (1 - l); }
    p = [lerp(p[0], x, k), lerp(p[1], z, k)]; }
  for (const [a, d, h] of SK) y += h * Math.sin(Math.PI * k01((s - a) / d)); const D = dansen(s0); return { x: p[0] + D.dx, z: p[1], y: y + D.dy }; }

// ---- ansiktet: [tid, uttryck, blick] ----
const D = ORD, MIN = [[-9, 'glad'], [5.5, 'kawaii', [0, 0]], [6.7, 'glad', [13, 10]], [9.5, 'ivrig', [0, 0]], [11.3, 'nyfiken', [13, 12]], [13.0, 'kawaii', [0, 0]], [14.4, 'nyfiken', [13, 12]], [15.9, 'kawaii', [12, 14]], [16.5, 'ivrig', [0, 0]], [17.7, 'kawaii', [0, 0]],
  [18.8, 'glad', [0, 14]], [21.9, 'glad', [0, 4]], [KLIPP1, 'nyfiken', [13, 10]], [25.2, 'glad', [12, 12]], [27.4, 'kawaii', [12, 12]],
  [29.2, 'nyfiken', [0, 13]], [33.6, 'glad', [0, 13]], [36.1, 'ivrig', [0, -4]], [38.4, 'glad', [0, 10]], [40.7, 'ivrig', [0, 0]], [43.2, 'nyfiken', [0, 15]],
  [48.2, 'glad', [13, -14]], [50.5, 'kawaii', [13, -14]], [51.6, 'forvanad', [13, -14]], [53.0, 'glad', [13, -6]], [54.3, 'nyfiken', [13, 12]], [55.3, 'kawaii', [13, 12]], [57.6, 'nyfiken', [13, 10]], [59.3, 'tanker', [-8, -10]], [60.5, 'glad', [13, 8]], [61.6, 'somnig', [0, 4]],
  [62.9, 'nyfiken', [13, 12]], [67.4, 'glad', [0, 12]], [69.88, 'ivrig', [0, 0]], [72.6, 'glad', [0, 10]], [82.5, 'kawaii', [0, 15]],
  [86.6, 'ivrig', [0, 0]], [90.6, 'glad', [0, 0]], [92.0, 'kawaii', [0, 0]], [101, 'ivrig', [0, 0]], [104.4, 'glad', [0, 0]], [106.4, 'nyfiken', [0, 13]], [110.0, 'tanker', [0, 13]], [112.3, 'nyfiken', [0, 0]], [113.3, 'ivrig', [0, 0]], [114.6, 'tanker', [0, 13]], [116.1, 'forvanad', [0, 13]],
  [D.upp, 'ivrig', [0, 8]], [118.8, 'glad', [0, 0]], [120.3, 'kawaii', [0, 0]], [KAST - 0.1, 'ivrig', [0, -14]], [NER, 'forvanad', [0, -14]], [FANGA, 'ivrig', [0, 4]], [126.4, 'glad', [0, 10]],
  [131.4, 'kawaii', [0, 0]], [133.3, 'ivrig', [0, 4]], [135.4, 'glad', [0, 10]], [140.8, 'kawaii', [0, 10]], [144.4, 'mums', [0, 0]], [146.2, 'ivrig', [0, 0]], [153.8, 'glad', [0, 0]], [155.6, 'kawaii', [0, 0]], [157.6, 'glad', [0, 0]], [SISTA - 0.4, 'ivrig', [0, 0]], [163.1, 'kawaii', [0, 0]]];
const ansikte = ([, n, titt]) => ({ ...L.blanda('neutral', n, 1), ...(n === 'ivrig' && { mun: [17, 15, 1, 456] }), ...(titt && { titt }), armar: [8, 8] });

// ---- refrängens koreografi, samma varje gång: liten på "väx" 1, större på "väx" 2, sträcker sig högt på sista ordet ----
const HOJ = s => ENG ? enHoj(ENt()) : V.reduce((h, r) => h + (s >= r[0] - 0.5 && s < r[2] + 1.6 ? hoj(s, r) : 0), 0);   // raderna går i varandra: den ena sjunker medan nästa hukar
const hoj = (s, [a, b, c]) => s < a ? -mjuk((s - a + 0.45) / 0.35) : lerp(lerp(lerp(-1, -0.2, mjuk((s - a) / 0.5)), 0.5, mjuk((s - b + 0.1) / 0.6)), 1, mjuk((s - c + 0.12) / 0.5)) * (1 - mjuk((s - c - 0.75) / 0.75));   // växer mjukt i tre steg, ett per ord, och sjunker lugnt igen
const TUGG = [...ORD.knapra, ORD.mun];
const DRAR = { a: 108.3, upp: DRAUPP, slut: 148 }, greppet = s => s >= DRAR.a && s < DRAR.slut, ATER = 126.35;
const ryck = s => Math.max(0, ...D.dra.map((a, i) => bump(a - 0.05, (D.dra[i + 1] ?? 114.4) - 0.02, s, 0.16)), (0.9 + 0.1 * Math.sin(9 * s)) * bump(D.sadar - 0.08, D.upp + 0.15, s, 0.2));   // ett ryck på varje dra, en, två, tre, och det stora på "så där"
const LYFT = s => 0.004 * D.dra.filter(a => s > a).length + 0.014 * ryck(s) * (s < DRAUPP ? 1 : 0) + 0.008 * reser((s - D.sadar) / 0.4) + (K + 0.002) * mjuk((s - DRAUPP) / 0.26);   // "så där": moroten lossnar och kommer upp en bit, resten på "upp"
const HALLER = { spade: [6.7, 9.55], fro: [11.35, 15.35], kanna: [KLIPP1, 27.5] }, SL = 15.2, HALL = [KLIPP1 + 0.2, 26.75];   // SL: fröet släpps och landar på "jorden", HALL: vattnet rinner
function kaninen(s) {
  const i = Math.max(0, MIN.findLastIndex(m => s >= m[0])); let f = L.blanda(ansikte(MIN[Math.max(0, i - 1)]), ansikte(MIN[i]), mjuk((s - MIN[i][0]) / 0.16));
  let p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] }; const lag = (q, k) => { if (k > 0) p = { ...p, ...L.blandaPose(p, { ...L.POSE0, ...q }, k) }; };
  [f, p] = L.vila(f, p, ENG ? EN_T : s + FORE); p = { ...p, armar: [0, 0], fram: [0, 0] };
  if (s > DYGN[0] && s < DYGN[1]) { const d = dygn(s), [x, y] = d.natt > 0.5 ? d.mane : d.sol, k = bump(DYGN[0] + 0.3, DYGN[1] - 0.2, s, 0.5) * (1 - 0.8 * bump(0.42, 0.58, d.natt, 0.08)); f = { ...f, titt: [lerp(f.titt?.[0] || 0, 13 * Math.max(-1, Math.min(1, (x - 0.05) / 0.7)), k), lerp(f.titt?.[1] || 0, -15 * k01((y - 0.4) / 0.6), k)] }; }   // blicken följer solen och månen
  // takten i kroppen hela tiden: tyngden på slaget, öronen följer efter
  const D3 = dansen(s), dans = D3.k, refr = D3.r, lugn = 1 - Math.max(dans, refr), still = greppet(s) && s < D.upp ? 0 : 1, st = 0.45 * lugn * still * mjuk(s / 0.8), g = gunga(s), ned = Math.abs(Math.cos(Math.PI * takt(s)));
  p.luta = (p.luta || 0) + 2.2 * st * g; p.boj = 2.6 * st * gunga(s, 2, -0.08); p.strack = -0.022 * st * ned * ned; const o = 5 * st * gunga(s, 2, -0.25); p.oron = [-o, o]; p.svans = 8 * st * gunga(s, 1);
  if (dans || refr) { const q = Math.max(dans, refr), { S, M, E, A } = D3, steg = dans + 0.6 * refr, fot = v => mjuk(Math.max(0, v));
    p.luta += 3.2 * S * q; p.boj += 4 * M * q; p.strack += (-0.036 * D3.ner) * q + 0.026 * D3.skutt; p.bred = (p.bred || 0) + 0.02 * D3.ner * q; p.rikt = 0.14 * E * q; p.oron = [p.oron[0] - 7 * E * q, p.oron[1] + 7 * E * q]; p.svans += 10 * A * q;
    p.ben = [7 * fot(S) * steg, 7 * fot(-S) * steg]; p.benY = [-30 * fot(S) * steg, -30 * fot(-S) * steg];   // foten utan tyngd lyfts
    if (dans) { const v = Math.max(bump(91.7, 95.6, s, 0.5), mjuk((s - 156.5) / 0.9)); p.armar = [1, -1].map(i => dans * (1 - v) * lerp(52 + 24 * i * A, 98 + 22 * i * A, D3.upp)); } }
  // gräver, sår, vattnar: höger tass
  const hand = ([a, b], arm, o = {}) => lag({ ...L.POSER.haller, rikt: 1, armar: [0, arm], upp: -0.4, ...o }, bump(a - 0.35, b + 0.2, s, 0.3));
  if (s < 9.8) { hand(HALLER.spade, 6 + 30 * spad(s)); p.strack -= 0.07 * Math.max(0, ...D.grop.map(a => bump(a - 0.12, a + 0.3, s, 0.14))); }
  if (s >= 11.2 && s < 16.4) { const k = mjuk((s - 11.4) / 0.3) * (1 - mjuk((s - SL - 0.4) / 0.25)); lag({ ...L.POSER.haller, rikt: 1, armar: [0, 12], upp: -0.8, boj: 5 * mjuk((s - SL + 0.6) / 0.4), luta: 3 * mjuk((s - SL + 0.6) / 0.4) }, k); }
  if (s >= KLIPP1 && s < 28.1) { const k = mjuk((s - KLIPP1 + 0.1) / 0.35) * (1 - mjuk((s - 26.8) / 0.3)); lag({ ...L.POSER.haller, rikt: 1, armar: [0, 14 + 20 * k], upp: -0.4 }, 1 - mjuk((s - 27.65) / 0.35)); }
  // trampar till jorden: en fot i taget, platt ner på varje slag, armarna ut för balansen
  if (s >= 19.4 && s < KLIPP1) { const T = [...D.klapp, B(35)], lyft = i => Math.max(0, ...T.map((a, j) => j % 2 === i ? mjuk((s - a + 0.5) / 0.3) * (1 - k01((s - a + 0.12) / 0.12) ** 2) : 0)), n = Math.max(0, ...T.map(a => bump(a - 0.03, a + 0.28, s, 0.1))), [l, r] = [lyft(0), lyft(1)]; lag({ ...L.POSE0, armar: [34 + 26 * r, 34 + 26 * l], ben: [10 * l, 10 * r], benY: [-62 * l, -62 * r], luta: 5 * (l - r), boj: 3 * (l - r), strack: 0.02 * (l + r) - 0.07 * n, bred: 0.03 * n, upp: -0.6 }, mjuk((s - 19.3) / 0.3) * (1 - mjuk((s - 22.2) / 0.3))); }
  const h = HOJ(s); if (h) { const upp = Math.max(0, h), ner = Math.max(0, -h); p.strack += 0.075 * upp - 0.17 * ner; p.bred += 0.09 * ner - 0.02 * upp; p.sank += 6 * ner; if (ner > 0.02) p.ben = p.ben.map(b => b + 8 * ner); p.oron = [p.oron[0] - 8 * upp + 16 * ner, p.oron[1] - 8 * upp + 16 * ner]; p.upp += 0.35 * upp - 0.6 * ner; const b = mjuk(upp / 0.5), c = mjuk((upp - 0.5) / 0.5), w = 9 * D3.E * refr; p.armar = [100 * b - 14 * ner + w * b, 100 * c - 14 * ner - w * c]; }   // en arm upp på det andra "väx", båda på sista ordet, och de vajar i takten
  for (const a of D.under) { const k = ENG ? bump(enOrd(a) - 0.2, enOrd(a) + 2.3, ENt(), 0.3) : bump(a - 0.2, a + 3.8, s, 0.35); lag({ ...L.POSER.ner, boj: 3 * g }, k); }
  { const q = bump(48.5, 51.6, s, 0.45), k = bump(D.lyser - 0.1, 51.7, s, 0.4); p.upp = lerp(p.upp, 1, q); if (k) p.armar = [0, 104 * k]; p.oron = [p.oron[0] - 4 * q, p.oron[1] - 4 * q]; }
  p.upp = lerp(p.upp, 0.9, bump(51.6, 54.1, s, 0.4));
  { const q = sitter(s), z = bump(61.3, 62.9, s, 0.5) * q; if (q) { lag({ ...L.POSER.sitter, ...SITT }, q); p.strack -= 0.05 * bump(57.45, 57.8, s, 0.18) + 0.03 * bump(57.9, 58.3, s, 0.16); p.luta += 1.6 * gunga(s, 2) * q * (1 - z) + 3 * z; p.oron = [p.oron[0] + 10 * z, p.oron[1] + 10 * z]; p.upp = lerp(p.upp, -0.5, z); } }
  // greppet: båda tassarna om blasten, ryck på varje "dra", upp i famnen
  if (greppet(s)) { const u = mjuk((s - DRAUPP - UTE) / 0.35), k = mjuk((s - DRAR.a) / 0.3), y = ryck(s);
    lag({ ...L.POSE0, fram: [1, 1], armar: [-112, -112], klapp: lerp(150, 96, u), strack: lerp(-0.12 + 0.13 * y, 0, u), bred: lerp(0.05 - 0.05 * y, 0, u), sank: lerp(14, 0, u), upp: lerp(-0.8, 0, u), luta: lerp(2.5 * y * (D.dra.findLastIndex(a => s > a - 0.05) % 2 ? 1 : -1), 0, u) }, k);
    { const v = bump(D.titta - 0.2, KAST - 0.35, s, 0.3); if (v) { p.armY = (p.armY || 0) - 62 * v; p.strack += 0.05 * v; p.luta += 4 * vikt(takt(s)) * v; p.boj += 2 * vikt(takt(s)) * v; } }   // "titta nu": upp på tå, moroten högt i famnen, visar den åt båda håll
    if (u > 0.5) { p.luta += 2 * g; p.strack -= 0.02 * ned; p.oron = [-o, o]; }
    if (s >= ATER) { const tu = Math.max(0, ...TUGG.map(a => bump(a - 0.2, a + 0.1, s, 0.14))), sedan = TUGG.findLast(a => s > a + 0.1), tug = sedan ? (0.5 + 0.5 * Math.sin((s - sedan) * 17)) * bump(sedan + 0.1, sedan + 0.75, s, 0.08) : 0;
      const m = Math.max(bump(D.gott - 0.1, 131.3, s, 0.15), bump(D.mums[0], 140.7, s, 0.15)); if (m > 0) { p.strack -= 0.035 * Math.max(0, ...D.mums.map(a => bump(a - 0.08, a + 0.25, s, 0.12))); f = L.blanda(f, { ...L.param('mums'), armar: [8, 8] }, m); }
      f = { ...f, mun: [lerp(f.mun[0] + 5 * tug, 24, tu), lerp(f.mun[1] + 5 * tug, 26, tu), 0, 462], streck: m ? 0 : 1 - Math.max(tu, tug) }; p.luta -= 2 * tu; p.strack += 0.015 * tu; } }
  { const k = bump(SISTA - 0.55, SISTA + 0.35, s, 0.2); if (k) { p.armar = p.armar.map(a => lerp(a, 108, k)); p.upp = lerp(p.upp, 0.4, k); } } for (const [a, d] of VINK) [f, p] = vink(f, p, s - a, d, true);
  { const k = mjuk((s - KAST + 0.04) / 0.14) * (1 - mjuk((s - FANGA + 0.05) / 0.14)); p.strack -= 0.07 * bump(KAST - 0.4, KAST - 0.02, s, 0.16) + 0.07 * bump(FANGA - 0.02, FANGA + 0.3, s, 0.13); if (k) { p.fram = p.fram.map(v => lerp(v, 0, k)); p.klapp = lerp(p.klapp || 0, 0, k); p.armar = p.armar.map(v => lerp(v, 104, k)); p.upp = lerp(p.upp, 1, k); } }   // kastar moroten, tittar upp, fångar
  // skutten (rigg-motorns hoppa): huk före varje avstamp, sträckt vid avstamp och landning men inte i toppen, fötterna upp och armarna lite ut i luften, öronen släpar efter och fjädrar efter landningen
  const hs = ET(s); if (!greppet(s)) { const [k, at] = SKUTTEN.reduce((m, [T0, T1, at]) => { const k = bump(T0 - 0.4, T1 + 0.4, hs, 0.24); return at && k > m[0] ? [k, at] : m; }, [0, 0]); if (k) p.rikt = lerp(p.rikt || 0, 0.5 * at, k); }
  for (const [T0, T1, at] of SKUTTEN) { if (hs < T0 - 0.3 || hs > T1 + 0.45) continue;
    const l = k01((hs - T0) / (T1 - T0)), kant = mjuk(l / 0.15) * mjuk((1 - l) / 0.15), fart = Math.abs(1 - 2 * l) * kant, huk = bump(T0 - 0.21, T0 + 0.03, hs, 0.11), land = bump(T1 - 0.02, T1 + 0.24, hs, 0.11), ora = 16 * (2 * l - 1) * kant + 12 * bump(T1, T1 + 0.4, hs, 0.15);
    if (greppet(s)) p.strack -= 0.04 * huk; else { lag(L.POSER.huka, 0.6 * huk); p.armar = p.armar.map(v => v - 10 * huk + 30 * ryttla(l)); const slap = 15 * at * (1 - 2 * l) * kant; p.ben = [p.ben[0] + slap, p.ben[1] - slap]; p.luta += at * (5 * huk + lerp(9, -4, mjuk(l)) * kant + 3 * land); p.boj = (p.boj || 0) + at * (3 * huk + 4 * (1 - 1.6 * l) * kant); }
    p.strack += 0.08 * fart - 0.05 * land; p.bred = (p.bred || 0) - 0.05 * fart + 0.035 * land; p.benY = p.benY.map(v => v - 30 * kant); p.oron = [p.oron[0] + ora - 7 * at * (1 - 2 * l) * kant, p.oron[1] + ora + 7 * at * (1 - 2 * l) * kant]; }
  for (const [a, d] of SK) p.strack -= 0.05 * bump(a + d - 0.03, a + d + 0.2, hs, 0.1);
  // armarna (Sanna 2026-12-13: "polish rig and arms"): i vila hänger de och följer efter takten; lyfta pekar de snett utåt (80–115°) och skjuts in lite, så att roten sitter bakom kroppen utan glipa
  p.gom = p.armar.map((v, i) => p.fram[i] > 0.01 || p.bada ? p.gom?.[i] || 0 : Math.max(p.gom?.[i] || 0, 0.1 * mjuk((v - 20) / 60)));
  p.armar = p.armar.map((v, i) => p.fram[i] > 0.01 || p.bada ? v : Math.min(v, 80 + 0.65 * (v - 80)) + (1 - mjuk((Math.abs(v) - 4) / 20)) * (-16 + 5 * (i ? -1 : 1) * gunga(s, 2, -0.3)));
  return [renaOgon(BL, f, ENG ? EN_T : s + FORE), p];
}
// sitter på marken: ner på SITT[0], upp igen när kameran är på väg ner i jorden. Rumpan i gräset, benen framåt, ingen skugga under (Sanna 2026-12-13)
function sitter(s) { return mjuk((s - SITTER[0]) / 0.45) * (1 - mjuk((s - SITTER[1]) / 0.35)); }
const spad = s => Math.max(0, ...D.grop.map(a => bump(a - 0.75, a - 0.02, s, 0.28)), 0.8 * bump(D.grop[1] + 0.1, 9.75, s, 0.2));   // spaden lyfts och sticks ner på "grop"

// ---- riggens koordinater ↔ världen (068) ----
const CTM = el => DOMMatrix.fromMatrix(el.getCTM()), iK = el => CTM(KR0).inverse().multiply(CTM(el));
const synlig = n => [...KR0.querySelectorAll(':scope > .arm-' + n)].find(g => g.getAttribute('opacity') !== '0');
const tassK = n => { const q = iK(synlig(n) || synlig(n === 'l' ? 'r' : 'l')).transformPoint(new DOMPoint(...HAND[n])); return [q.x, q.y]; };
function iBild(W) { kanin.updateMatrixWorld(true); const z = kanin.position.z, c = cam.position, u = (z - c.z) / (W.z - c.z), l = kanin.worldToLocal(c.clone().add(W.clone().sub(c).multiplyScalar(u))), q = CTM(KR0).inverse().multiply(CTM(G)).transformPoint(new DOMPoint(512 + l.x / EN, FOT - l.y / EN)); return [q.x, q.y]; }
const varld = q => { const p = CTM(G).inverse().multiply(CTM(KR0)).transformPoint(new DOMPoint(...q)); kanin.updateMatrixWorld(true); return kanin.localToWorld(v3((p.x - 512) * EN, (FOT - p.y) * EN, 0.016)); };
const matris = (x, y, v, sk, px, py) => `translate(${x} ${y}) rotate(${v}) scale(${sk}) translate(${-px} ${-py})`;

const IM = G.querySelector('.morot'), FK = G.querySelector('.famnklipp');
function ritaKanin(s) {
  const q = plats(s); q.y -= SITT_NER * sitter(s); kanin.position.set(q.x, YTA + q.y, q.z); FIG.y = YTA + q.y; let [f, p] = kaninen(s); L.rita(G, f, p);
  IM.setAttribute('display', 'none'); FK.removeAttribute('clip-path');
  const drar = greppet(s) && s < DRAUPP + 0.6; kanin.material.depthTest = !drar; kanin.renderOrder = drar ? 5 : 0; kanin.material.transparent = drar; if (!greppet(s)) return;   // transparent: kortet ritas efter markskuggan (FLIK), annars låg skuggan som en linje över moroten i gropen (Sanna 2026-12-13: "a faint line overlap carrot")
  const u = mjuk((s - DRAUPP - UTE) / 0.35), k = mjuk((s - DRAR.a) / 0.3), kh = MC.height, C = MC.width / 2, sk = MB.h / kh / EN, gp = [C, kh * (1 - MB.kropp) * 0.5];
  const bot = v3(X, YTA - K + KRONA + LYFT(s), ZM), top = bot.clone().setY(bot.y + MB.h), gW = bot.clone().lerp(top, 1 - gp[1] / kh);
  IM.setAttribute('display', 'inline');
  if (u < 1) { const mal = iBild(gW), h = (tassK('l')[1] + tassK('r')[1]) / 2; p = { ...p, armY: (p.armY || 0) + Math.max(-40, Math.min(170, mal[1] - h)) * k * (1 - u) }; L.rita(G, f, p); }
  const A = iBild(bot), T = iBild(top), gA = iBild(gW), l = tassK('l'), r = tassK('r'), mitt = [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2], skA = Math.hypot(T[0] - A[0], T[1] - A[1]) / kh, vA = Math.atan2(T[0] - A[0], A[1] - T[1]) * 180 / Math.PI;
  const a = mjuk((s - ATER) / 0.35) * (1 - bump(131.4, 136.5, s, 0.45)),   // a: 1 = moroten vid munnen, 0 = i famnen (också på "Vilken fin morot vi fått")
    n = TUGG.filter(x => s >= x).length, spets = kh * (1 - 0.085 * n), bl = (x, y) => lerp(x, y, a), hP = { p: [C, bl(kh * (1 - MB.kropp * 0.62), spets - 10)], at: [bl(mitt[0] - 4, 500), bl(mitt[1] + 26, 490)], v: bl(74, 115) };
  const at = [lerp(gA[0], hP.at[0], u), lerp(gA[1], hP.at[1], u)], pv = [lerp(gp[0], hP.p[0], u), lerp(gp[1], hP.p[1], u)]; IM.setAttribute('transform', matris(at[0], at[1], lerp(vA, hP.v, u), lerp(skA, sk, u) * lerp(1, 0.85, a), pv[0], pv[1]));
  if (s < DRAUPP + UTE) { const c = iBild(v3(X, YTA, ZM)), h = iBild(v3(X + HR, YTA, ZM)), m = iBild(v3(X, YTA, ZM + 0.026)); $('jordrekt').setAttribute('height', 3000 + m[1]); for (const [a, b] of Object.entries({ cx: c[0], cy: c[1], rx: Math.abs(h[0] - c[0]), ry: m[1] - c[1] })) $('jordhal').setAttribute(a, b); FK.setAttribute('clip-path', 'url(#jordklipp)'); }   // bara det som kommit upp ur gropen syns
  if (s > KAST && s < FANGA) IM.setAttribute('display', 'none');
  if (n) { $('bett').innerHTML = '<rect width="3000" height="3000" fill="#fff"/>' + Array.from({ length: n }, (_, i) => { const y = kh * (1 - 0.085 * (i + 1)); return `<rect x="0" y="${y + 26}" width="${MC.width}" height="900"/><circle cx="${C - 34}" cy="${y + 34}" r="42"/><circle cx="${C + 34}" cy="${y + 26}" r="40"/>`; }).join(''); IM.setAttribute('mask', 'url(#bett)'); } else IM.removeAttribute('mask');
}
function ihanden(s) {   // spaden, fröet och kannan i höger tass
  const h = varld(tassK('r')), i = (o, d = 0.2) => bump(o[0], o[1], s, d);
  if (s < HALLER.spade[0]) { SPADE.visible = true; SPADE.position.set(0.245, YTA + 0.125, 0.0); SPADE.rotation.z = 0.06; }   // står i jorden
  else if (s < HALLER.spade[1]) { const k = mjuk((s - HALLER.spade[0]) / 0.3); SPADE.visible = true; SPADE.position.set(lerp(0.245, h.x, k), lerp(YTA + 0.125, h.y, k), lerp(0, h.z, k)); SPADE.rotation.z = lerp(0.06, 0.42 + 0.25 * spad(s), k); }
  else if (s < HALLER.spade[1] + 2.1) { SPADE.visible = true; const u = mjuk((s - HALLER.spade[1]) / 0.55); SPADE.position.set(lerp(h.x, 0.66, u), lerp(h.y, YTA + 0.125, u) + 0.05 * Math.sin(Math.PI * u), lerp(h.z, -0.15, u)); SPADE.rotation.z = lerp(0.45, -0.06, u); }
  else { SPADE.visible = true; SPADE.position.set(0.66, YTA + 0.125, -0.15); SPADE.rotation.z = -0.06; }
  if (s >= HALLER.kanna[0] && s < HALLER.kanna[1]) { const k = mjuk((s - KLIPP1 + 0.1) / 0.3) * (1 - mjuk((s - HALL[1]) / 0.3)); KANNA.visible = true; KANNA.position.copy(h); KANNA.rotation.z = -0.62 * k + 0.03 * Math.sin(s * 9) * k; }
  else if (s >= HALLER.kanna[1]) { const u = mjuk((s - HALLER.kanna[1]) / 0.6); KANNA.visible = true; KANNA.position.set(s > 45 ? -0.46 : lerp(h.x, -0.16, u), lerp(h.y, YTA + 0.128, mjuk(u * 1.5)), lerp(h.z, -0.13, mjuk(u * 2))); KANNA.rotation.z = 0; } else if (s < KLIPP1) { KANNA.visible = true; KANNA.position.set(-0.46, YTA + 0.128, -0.1); KANNA.rotation.z = 0; }
  const sl = SL; if (s >= HALLER.fro[0] && s < D.jorden) { const u = k01((s - sl) / (D.jorden - sl)), a = h.clone().add(v3(0.008, -0.03, 0.004)); if (s < sl) froPos = a; FRO.visible = true; FRO.position.set(lerp(froPos.x, X, mjuk(u * 1.4)), lerp(froPos.y, MARK + FRO_Y - 0.02, u * u), lerp(froPos.z, ZM, k01(u * 4))); FRO.scale.setScalar(lerp(0.62, 1, mjuk(u * 1.3)) * reser((s - HALLER.fro[0]) / 0.3)); FRO.rotation.z = 2 * Math.PI * mjuk(u); }
}
let froPos = v3(X, YTA + 0.1, 0);

// himlen: titeln och den snurrande moroten i introt, strålarna bakom solen, och moroten som kastas upp, snurrar i strålarna och fångas
const TAU = 2 * Math.PI, TOPP3 = v3(X, HIMMELSY - 0.15, 0.12), solP = v3();
function himlen(s, t) {
  const pu = slagpuls(s), intro = s < 5.2, flyg = s > KAST && s < FANGA; FLYG.G.visible = intro || flyg; TITEL.G.visible = intro;
  if (intro) { for (const { o, x, i } of TITEL.lista) { const e = reser((t - 0.12 - 0.06 * i) / 0.4), v = Math.sin(Math.PI * (takt(s) - 0.18 * i)); o.visible = e > 0.01; o.position.y = 0.016 * v; o.rotation.z = 0.05 * Math.sin(Math.PI * (slag(s) / 2 - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); }
    FLYG.G.position.set(0.1, HIMMELSY + 0.1 + 0.014 * Math.sin(Math.PI * takt(s)), 0.05); FLYG.G.scale.setScalar(KROPP[0] * 1.5 * reser(t / 0.5 + 0.25)); FLYG.G.rotation.set(0, 0, -0.42 + 0.06 * gunga(s)); FLYG.snurr.rotation.y = TAU * 0.17 * t; FLYG.blad.rotation.z = 0.06 * gunga(s, 2, -0.2);
    STRALAR.satt(v3(0.1, HIMMELSY + 0.1, 0.05), 4.2, 0.38, t, 0.5 * pu); return; }
  if (flyg) { const a = k01((s - KAST) / (UPPE - KAST)), c = k01((s - NER) / (FANGA - NER)), upp = Math.sin(Math.PI / 2 * a) ** 1.3, ner = mjuk(c), h = upp * (1 - ner), k = (s - KAST) / (FANGA - KAST);
    { const P = FLYG.G.position.copy(GREPP0).lerp(TOPP3, h); const d = cam.getWorldDirection(v3(0, 0, 0)), tak = cam.position.y + d.y * (P.z - cam.position.z) / d.z + 0.05, o = P.y - tak; P.y = tak + (o - Math.sqrt(o * o + 0.004)) / 2 + 0.03 * mjuk(h); P.x -= 0.26 * Math.sin(Math.PI * k01((P.y - GREPP0.y) / (TOPP3.y - GREPP0.y) / 0.55)); }   // aldrig före kameran: den stannar i bild hela vägen, och går i en båge bredvid ansiktet FLYG.G.position.y += 0.016 * Math.sin(Math.PI * slag(s)) * (c ? 1 - c : a); FLYG.G.scale.setScalar(KROPP[0] * (0.56 + 1.45 * mjuk(h) + 0.05 * pu * h));
    FLYG.G.rotation.set(0.5 * h, -0.35 * h, -74 * Math.PI / 180 - TAU * mjuk(k)); FLYG.snurr.rotation.y = TAU * mjuk(k); FLYG.blad.scale.set(1.3, 1.3 * (1 + 0.18 * (1 - a) - 0.12 * c), 1.3); }   // en lugn kullerbytta, topp över spets, med axeln lutad mot oss: runt sin egen axel syntes inte snurren. Ett varv på hela kastet (Sanna 2026-12-13: "spin slower")
  const st = mjuk((s - KAST - 0.35) / 0.6) * (1 - mjuk((s - NER - 0.1) / 0.6)), so = Math.max(bump(48.8, 51.8, s, 0.6), 0.7 * mjuk((s - 157.6) / 1.2));
  if (st > 0) STRALAR.satt(s < FANGA ? FLYG.G.position : TOPP3, 3.4, 0.8 * st, t, pu); else { SOLEN.getWorldPosition(solP); STRALAR.satt(solP, 1.7, 0.42 * so, t, pu); }
}
const GREPP0 = v3(X + 0.01, YTA + 0.1, -0.06);

// dygnet: solen och månen sitter mitt emot varandra på ett hjul med mitten bakom kullen. Solen går ner till höger medan månen kommer upp till vänster
const SOLX = SOLEN.position.x, SOLY = SOLEN.position.z, HJUL = [0.33, 0.44, 1.02, 0.7], HEMMA = Math.asin((SOLX - HJUL[0]) / HJUL[2]), HIMF = HIMLEN.material.color.clone(), NATTF = HIMF.clone().multiply(new THREE.Color('#5F78C8'));
const varv = s => { const [a, b, n] = DYGN, d = b - a, r = 0.6, x = k01((s - a) / d) * d, v = d - r; return 2 * Math.PI * n * (x < r ? x * x / (2 * r) : x > d - r ? v - (d - x) ** 2 / (2 * r) : x - r / 2) / v; };   // jämn fart, mjuk start och landning
const dygn = s => { const v = HEMMA + varv(s), w = bump(DYGN[0], DYGN[1], s, 0.8), p = a => [HJUL[0] + HJUL[2] * Math.sin(a), HJUL[1] + HJUL[3] * Math.cos(a)], [x, y] = p(v); return { w, sol: [lerp(SOLX, x, w), lerp(SOLY, y, w)], mane: p(v + Math.PI), natt: w * mjuk((0.3 - Math.cos(v)) / 0.9) }; };
const natt = s => dygn(s).natt;
const solC = { n: '' }; function ritaSol(s) { const r = v => Math.round(v * 12) / 12, g = r(0.8 * Math.max(bump(49.1, 51.7, s, 0.4), mjuk((s - 158) / 0.5))), b = r(0.6 * bump(0, 0.26, (s + 9) % 4.3, 0.11)), v = r(bump(51.0, 51.5, s, 0.15)), n = [g, b, v].join(); if (n === solC.n) return; solC.n = n; SOLEN.material.map.image = U.solMin({ glad: g, blink: [b, Math.max(b, v)] }); SOLEN.material.map.needsUpdate = true; }
const puffar = (lista, kulor, t0s, pos, s, b, h) => { const a = t0s.findLast(q => s > q && s < q + 0.6); kulor.forEach((d, i) => { d.visible = a != null; if (a == null) return; const w = (s - a) / 0.6, v = i / kulor.length * 2 * Math.PI, o = pos(); d.position.set(o.x + b * Math.cos(v) * (0.5 + slump(i)) * w, o.y + h * (0.6 + 0.6 * slump(i + 5)) * Math.sin(Math.PI * w * 0.85) - (h > 0.05 ? 0 : 0.06 * w * w), o.z + 0.02 * Math.sin(v)); d.scale.setScalar(1 - 0.6 * w); }); };

// backen öppnar sig först när kameran är nära, så att den dyker genom jorden, och sluter sig tidigt på vägen upp
const VYT = ENG ? VYER_EN : VYER;   // på engelska: kamerans egna tider (takt.mjs)
const under = v => /^rot/.test(v), ROTVYER = VYT.flatMap(([a, vy, hur, d], i) => { if (!under(vy) || under(VYT[i - 1][1])) return []; let j = i + 1; while (under(VYT[j][1])) j++; return [[hur === 'glid' ? a : a - 0.5, hur === 'glid' ? d : 0, VYT[j][0], VYT[j][3]]]; });   // rotN → rot är samma besök
const underjord = s0 => { const s = ET(s0), v = ROTVYER.find(([a, , b, u]) => s >= a && s < b + u); return !v ? 0 : s < v[2] ? v[1] ? mjuk((s - v[0] - 0.66 * v[1]) / (0.3 * v[1])) : 1 : 1 - mjuk((s - v[2] + 0.35) / (0.35 + 0.26 * v[3])); };   // öppnas när kameran nästan är framme, sluts innan den hunnit därifrån
// ---- de dansande morötterna: samma koreografi som kaninen i refrängen (liten, växer, sträcker sig), sedan skutt på varannat slag ----
// växer (Sanna 2026-12-13: "growing more dramatic"): från små skott till att fylla bilden, ett stort steg på varje ord, mitten störst. Först trycker de ihop sig, sedan skjuter de upp
const VAXER = [...V[4], ...V[5]], VX = ENG ? VAXER.map(enOrd) : VAXER, STORL = [[0.2, 0.36, 0.54, 0.7, 0.8, 0.92, 1.04], [0.2, 0.38, 0.57, 0.76, 0.89, 1.03, 1.2], [0.22, 0.42, 0.64, 0.86, 1.0, 1.17, 1.42]], skjut = k => { k = k01(k) - 1; return 1 + 2.7 * k ** 3 + 1.7 * k ** 2; };
// rosa bilden (Sanna 2026-12-13: "the 2d version growing and becoming a 3d version spinning around and then a transition with falling 3d carrots"): de platta morötterna växer, snurrar som kort,
// och när kortet står på kant tar 3D-moroten vid och fylls ut medan den snurrar klart två varv. Den i mitten först, sedan utåt. till3d(b, i) → [vinkeln, hur rund den är 0–1 (0 = platt), storleken]
const kant = x => Math.PI / 2 + Math.atan2(cam.position.x - x, cam.position.z) - 0.16;   // bytet sker strax innan kortet står på kant sett från kameran, annars försvinner det en bildruta
const VAXROSA = [150, 152];   // slag: de platta morötterna växer ett steg, sedan ett till
const till3d = (b, i, KANT) => { const a = Math.abs(i - 2), f = b - BLI3D - 0.6 * a, v = 4 * Math.PI * mjuk(f / 5), g = 0.58 + 0.1 * VAXROSA.reduce((m, q) => m + skjut((b - q - 0.12 * a) / 0.9), 0) + 0.14 * skjut((b - BLI3D + 1.3 - 0.12 * a) / 0.9); return [v, v < KANT ? 0 : 0.13 + 0.87 * mjuk((v - KANT) / 1.7), g + ([1.18, 1.06, 0.94][a] - 0.92) * mjuk(f / 3)]; };
// regnet av 3D-morötter: hänger framför kameran. Några glesa först, sedan ett tätt band som täcker hela bilden på slaget REGNA (där klipper vi till kaninen), sedan glest igen
const REGNET = new THREE.Group(), DROPPAR = []; REGNET.name = 'morotsregnet'; REGNET.scale.setScalar(0.45);   // nära kameran, så att inget går ner i backen
 scen.add(REGNET); {
  const ny = (x, y, z, h, i) => { const o = ny3d(h); REGNET.add(o.G); DROPPAR.push({ o, x, y, z, v: (slump(i + 5) - 0.5) * 1.6, sn: 1.5 + 2 * slump(i + 9), v0: (i % 2 ? Math.PI : 0) + (slump(i + 1) - 0.5) * 0.7, s0: 6 * slump(i + 3) }); };
  let i = 0; for (const [z, dx] of [[-0.86, 0], [-0.76, 0.05]]) for (let r = -2; r <= 2; r++) for (let c = -5; c <= 5; c++) ny((c + (r & 1) / 2) * 0.1 + dx, r * 0.155 + 0.03 * (slump(i) - 0.5), z, 0.235, i++);
  for (const [fram, xx] of [[-1, [0.3, -0.27, 0.1, -0.12, 0.36, -0.36, 0.2, -0.3]], [1, [0.3, 0.12, -0.33, 0.24, 0.35, -0.36]]]) xx.forEach((x, j) => ny(x, fram * (0.46 + 0.075 * j), -0.7 - 0.2 * slump(j + 40), 0.15 + 0.05 * slump(j + 60), i++));   // före (under) och efter (över) det täta bandet; de sista vid sidan av kaninen
}
function regnet(s) { const d = s - B(REGNA); REGNET.visible = Math.abs(d) < 2.6; if (!REGNET.visible) return; REGNET.position.copy(cam.position); REGNET.quaternion.copy(cam.quaternion);
  for (const { o, x, y, z, v, sn, v0, s0 } of DROPPAR) { const Y = y - 0.72 * d; o.G.visible = Math.abs(Y) < 0.5; o.G.position.set(x, Y, z); o.G.rotation.set(0.25 * Math.sin(s0 + d), 0, v0 + v * d); o.snurr.rotation.y = s0 + sn * d; } }
const ryttla = v => Math.max(0, Math.sin(Math.PI * v));
// blå bilden i mönster (Sanna 2026-12-15: "carrots in patterns"): raden får två rader till bakom sig, ett rutnät 3 × 5. Varje morot hoppar ett slag i taget:
// mittraden ligger som tegel mellan de andra (4 morötter). Vågen fram och tillbaka (bara främre raden), alla på 246, schackmönster 250–251, en diagonal våg från nedre vänstra hörnet 252–254, alla med ett varv på 255
const RAD = [[0, 0], [0.42, -0.22], [0.84, -0.44]], STORA = [246, 255];   // [höjd, djup] per rad; de stora hoppen
const HOPPA = (r, c) => [...(r ? [] : [240 + 0.5 * c, 243 + 0.5 * (4 - c), 246]), ...[250, 251].filter(n => (r + c + n) % 2 === 0), 252 + 0.3 * (c + r), STORA[1]];
const hoppen = (b0, lista, stora) => { let hopp = 0, land = 0; for (const a of lista) { const v = b0 - a; if (v > 0 && v < 1) hopp = Math.max(hopp, ryttla(v) * (stora.includes(a) ? 1.3 : 1)); land = Math.max(land, bump(0.95, 1.4, v, 0.2)); } return [hopp, 0.07 * land]; };
const blaHopp = (b0, r, c) => hoppen(b0, HOPPA(r, c), STORA);
// rosa bilden dansar till musiken (Sanna 2026-12-15, 1:37: "skip pattern carrots here and focus more on motion to music"): ingen båge och inga spegelhopp. Alla fem dansar ihop, samma gung som kaninen:
// från fot till fot med en landning på varje slag, tyngre på basens slag (BAS, mätta i sången). 157–161 en bred gung åt höger (158) och vänster (160),
// huk och ett stort hopp med ett varv som landar på basen 162,5, före regnet, sedan full dans tills regnet täcker bilden. Grannarna följer mitten med 0,05 slag, så att det är en rörelse
const BAS = [150, 154.5, 158, 162.5, 166.5], STORT = [161.6, 162.5];
function rosaDans(b) {
  const k = lerp(0.75, 1, mjuk((b - 157) / 1.5)) * (1 - 0.45 * bump(154, 157.5, b, 0.8)), v = (b - STORT[0]) / (STORT[1] - STORT[0]), luft = ryttla(k01(v)), sats = bump(160.9, STORT[0] + 0.05, b, 0.3);
  const gr = k * (1 - 0.85 * Math.max(luft, sats)), gar = 0.05 * Math.sin(Math.PI / 2 * (b - 157)) * bump(157, 161.2, b, 0.5);
  const ner = ((1 + Math.cos(2 * Math.PI * b)) / 2) ** 3, tung = Math.max(0, ...BAS.map(a => bump(a - 0.12, a + 0.5, b, 0.22) * (a === STORT[1] ? 1.6 : 1)));
  return { dx: 0.028 * gr * gung(b) + gar, y: 0.045 * gr * (1 - (2 * Math.abs(b - Math.floor(b) - 0.5)) ** 2) + 0.12 * luft, sv: 11 * gr * gung(b - 0.06) + 90 * gar, blad: 14 * gr * gung(b - 0.32) + 110 * gar, hj: -0.075 * ner * gr - 0.08 * tung - 0.15 * sats + 0.09 * luft, varv: 2 * Math.PI * mjuk(v) };
}
const popp = (b0, r, k) => skjut((b0 - MONSTER - 0.18 * Math.abs(k) - 0.45 * (r - 1)) / 0.8);   // k: kolumnen räknat från mitten; mitten först, rad 2 före rad 3
const RUTOR = [1, 2].flatMap(r => MOR.lista.slice(r === 1 ? 1 : 0).map(({ i, h, m }) => { const k = r === 1 ? i - 2.5 : i - 2, d3 = ny3d(0.61 * (r === 1 ? 0.39 : h)); MOR.G.add(d3.G); d3.G.visible = false; return { r, i: r === 1 ? i - 1 : i, k, x: 0.235 * k, z: m.position.z + RAD[r][1], h: r === 1 ? 0.39 : h, d3 }; }));
function morotterna(s) {
  const b0 = takt(s), ts = ET(s), show = s > 87, bla = s > 130; MOR.farg(s > 130 ? 2 : +show); MOR.STR.visible = !show; MOR.STR.rotation.z = 0.12 * s; MOR.STR.material.opacity = 0.15 * mjuk((s - V[4][1]) / 0.6) + 0.2 * mjuk((s - V[5][0]) / 0.6) + 0.3 * mjuk((s - V[5][2]) / 0.5); MOR.STR.scale.setScalar(0.8 + 0.3 * mjuk((s - V[4][0]) / 8)); const h = show ? 0 : HOJ(s);
  for (const { m, blad, s: sk, x, i, d3, h: h0 } of MOR.lista) {
    const av = Math.abs(i - 2) * 0.07, bort = Math.abs(i - 2) * 0.25, b = show ? b0 - bort : b0, rosa = show && !bla, [varvR, rund, gR] = rosa ? till3d(b0, i, kant(x)) : [0, 1, 1], RD = rosa ? rosaDans(b0 - 0.05 * Math.abs(i - 2)) : null;
    const ST = STORL[2 - Math.abs(i - 2)], g = show ? gR : VX.reduce((m, a, j) => m + (ST[j + 1] - ST[j]) * skjut((ts - a - av) / 0.55), ST[0]), sats = show ? 0 : Math.max(...VX.map(a => bump(a + av - 0.3, a + av + 0.06, ts, 0.16))), drag = show ? 0 : Math.max(...VX.map(a => bump(a + av, a + av + 0.42, ts, 0.16)));
    const bredd = show ? 0 : k01((g - ST[0]) / (ST[6] - ST[0])), xx = show ? x * (1 + 0.9 * (gR - 0.9) * +rosa) + (rosa ? RD.dx : 0) : Math.sign(i - 2) * (Math.abs(i - 2) === 1 ? lerp(0.15, 0.29, bredd) : lerp(0.29, 0.515, bredd));
    const [hopp, lB] = bla ? blaHopp(b0, 0, i) : [0, 0];
    const y = rosa ? RD.y * gR : 0.05 * hopp, land = rosa ? -RD.hj : show ? lB : 0.03 * Math.abs(Math.cos(Math.PI * b)) ** 3, hj = 0.04 * h - land - 0.08 * sats + 0.05 * drag;
    m.position.x = xx; m.position.y = y; m.scale.set(g * (1 - 0.55 * hj), g * (1 + hj), 1); const sv = rosa ? RD.sv : (show ? 8 : 6) * gunga(s, 2, show ? -bort / 2 : -0.03 * i); m.rotation.z = -sv * Math.PI / 180;
    blad.rotation.z = -((rosa ? RD.blad : (show ? 9 : 7) * gunga(s, 2, (show ? -bort / 2 : -0.03 * i) - 0.22)) - 0.35 * sv) * Math.PI / 180; blad.scale.set(1 + 0.4 * land, 1 - 0.8 * land + 0.06 * hopp - 0.08 * sats + 0.12 * drag, 1);
    m.rotation.y = rund ? 0 : varvR; { const l = rosa && !rund ? mjuk(varvR / kant(x)) : 0; m.children[0].material.color.setRGB(1 + 0.18 * l, 1 + 0.28 * l, 1); }   // orange blir ljusare på vägen, som 3D-moroten
     m.visible = !show || !rund; d3.G.visible = show && rund > 0; if (show) { const v = (b - 99 - 0.22 * i) / 8, varv = Math.floor(v) + mjuk((v - Math.floor(v)) / 0.5);   // ett lugnt varv på fyra slag, i en våg från vänster
      d3.G.position.set(xx, d3.fot * g + y, m.position.z); d3.G.scale.set(0.61 * h0 * g * rund, 0.61 * h0 * g, 0.61 * h0 * g); d3.G.rotation.z = m.rotation.z; d3.snurr.rotation.y = rosa ? varvR + RD.varv : 2 * Math.PI * (varv + (bla ? mjuk(b0 - STORA[1]) : 0)); d3.snurr.scale.set(1 + 0.5 * land, 1 - land, 1 + 0.5 * land); d3.blad.rotation.z = blad.rotation.z; d3.blad.rotation.x = 0.12 * gunga(s, 2, -0.3); }
    sk.position.x = xx; sk.scale.setScalar(g * (1 - 5 * y)); }
  for (const { r, i, k, x, z, h, d3 } of RUTOR) { const u = bla ? popp(b0, r, k) : 0; d3.G.visible = u > 0.01; if (!d3.G.visible) continue;
    const bort = Math.abs(k) * 0.25, b = b0 - bort, v = (b - 99 - 0.22 * (k + 2) - 0.5 * r) / 8, varv = Math.floor(v) + mjuk((v - Math.floor(v)) / 0.5), [hopp, land] = blaHopp(b0, r, i), sv = 8 * gunga(s, 2, -bort / 2 - 0.12 * r);
    d3.G.position.set(x, RAD[r][0] + d3.fot * u + 0.05 * hopp, z); d3.G.scale.setScalar(0.61 * h * u); d3.G.rotation.z = -sv * Math.PI / 180;
    d3.snurr.rotation.y = 2 * Math.PI * (varv + mjuk(b0 - STORA[1])); d3.snurr.scale.set(1 + 0.5 * land, 1 - land, 1 + 0.5 * land); d3.blad.rotation.z = -(9 * gunga(s, 2, -bort / 2 - 0.12 * r - 0.22) - 0.35 * sv) * Math.PI / 180; d3.blad.rotation.x = 0.12 * gunga(s, 2, -0.3); }
}
async function bildruta(t) {
  const s = t - FORE, e = ladE(t), oppet = e > 0.9; FALL.parm(t);
  const uppe = mjuk((t - OPPNA - 1.9) / 0.5) * (t < STANGT ? 1 : 0);
  ORDNING.forEach((k, i) => { stall(k, FALL.e(k, t)); if (k.lyft) k.m.position.y += k.lyft * Math.min(1, e); if (SKOG.includes(k) && !k.still) k.m.scale.y = 1 + (k.h > 0.3 ? 0.018 : 0.06) * slagpuls(s), k.m.rotation.z = uppe * (k.h > 0.3 ? 0.013 : 0.05) * gunga(s, 2, i * 0.13); });   // träden och blommorna gungar i takt
  for (const k of SAKER) k.visible = false;
  J.fall(e); const ner = underjord(s); MOR.G.visible = cam.position.y > MORY / 2; if (MOR.G.visible) morotterna(s); regnet(s); for (const k of SKOG) { if (k.slutt) k.m.visible = ner < 0.5; k.m.position.y += (k.mh ?? H) * Math.min(1, e) + Math.abs(Math.sin(k.m.rotation.z)) * k.w / 2; if (k.flik) k.flik.position.y = MARK + H * Math.min(1, e) + 0.001; }   // träden och blommorna står på markens ovansida; lyfts lite när de gungar, så att hörnet inte går ner i gräset
  const [ro, bl, kr] = vaxt(s), borta = s >= DRAR.a;
  { const gr = 0.5 * mjuk((s - D.grop[0]) / 0.18) + 0.5 * mjuk((s - D.grop[1]) / 0.18), tackt = 0.5 * mjuk((s - D.jord[0] + 0.05) / 0.2) + 0.5 * mjuk((s - D.jord[1] + 0.05) / 0.2), o = gr * (1 - tackt), upp = mjuk((s - DRAUPP) / 0.2), kl = Math.max(o, mjuk((kr - 0.5) / 0.4));
    J.klumpar.visible = kl > 0.02; J.klumpar.scale.y = Math.max(0.01, kl); J.grop(Math.max(o, upp), lerp(0.125, K + 0.005, upp), lerp(HR, 0.056, upp)); J.oppna(ner, cam, SC.W * SC.PR, SC.H * SC.PR); }
  himlen(s, ENG ? EN_T : t); ritaSol(s); SOLEN.scale.setScalar(1 + 0.05 * bump(49.0, 51.8, s, 0.3) * Math.abs(Math.cos(Math.PI * takt(s) / 1))); SOLEN.rotation.z = 0.05 * gunga(s); { const d = dygn(s); [SOLEN.position.x, SOLEN.position.z] = d.sol; MANEN.visible = d.w > 0; [MANEN.position.x, MANEN.position.z] = d.mane; MANEN.rotation.z = 0.05 * gunga(s); HIMLEN.material.color.copy(HIMF).lerp(NATTF, d.natt); hemi.intensity = HEMI * (1 - 0.28 * d.natt); }
  ljus.intensity = LJUS * (1 + 0.12 * bump(49.1, 51.6, s, 0.6) - 0.1 * bump(52.1, 54.2, s, 0.2) - 0.6 * natt(s));
  U.MOLNEN.forEach(o => o.m.position.x = o.x + 0.03 * Math.sin((ENG ? EN_T : t) * 0.1 + o.i * 2));
  // fröet i jorden, roten, moroten
  if (oppet && s >= D.jorden && !borta) {
    const pu = puls(s);
    if (kr < 0.3) { const v = 1 - mjuk(kr / 0.28); FRO.visible = v > 0.02; FRO.position.set(X, MARK + FRO_Y - 0.02, ZM); FRO.rotation.z = 0.1 * gunga(s, 1) * mjuk((s - 29.4) / 0.2); FRO.scale.set((1 + 0.14 * pu) * v, (1 - 0.1 * pu) * v, 1); }
    if (ro > 0.01 && kr < 0.72) { rot(ro, 7 * gunga(s)); ROT.material.map.needsUpdate = true; const q = 1 - 0.75 * mjuk((kr - 0.4) / 0.3); ROT.visible = true; ROT.scale.set(q, q, 1); ROT.position.set(X, lerp(MARK + FRO_Y - 0.012, YTA + KRONA - K * kr + 0.012, mjuk(kr / 0.36)) - ROT_H * q, ZM - 0.003); }
    if (bl > 0.01) { const b = bl ** 0.85; BLAST.visible = true; BLAST.scale.set(b * (1 + 0.05 * pu), b * (1 - 0.05 * pu), 1); BLAST.position.set(X, YTA + KRONA - (1 - mjuk(kr / 0.3)) * 0.012, ZM - 0.002); BLAST.rotation.z = 0.05 * gunga(s); }
    if (kr > 0.01) { KROPPEN.visible = true; KROPPEN.scale.set(kr ** 0.8 * (1 + 0.07 * pu), kr * (1 - 0.04 * pu), 1); KROPPEN.position.set(X, YTA + KRONA, ZM); }
  }
  // regnet och vattnet
  { if (s >= 51.1 && s < 55.6) MOLN.satt(X - 0.1 - 1.15 * (1 - mjuk((s - 51.2) / 0.95)) - 1.15 * mjuk((s - 54.25) / 1.1), 0.74 + 0.008 * Math.abs(gunga(s, 1)), -0.05, 0.02 * gunga(s)); const topp = MARK + 0.78; for (const o of REGN) { const u = (t / 0.8 + o.fas) % 1, fod = s - 0.8 * u; o.d.visible = fod > D.regnet - 0.2 && fod < 53.9; o.d.position.set(o.x, lerp(topp, YTA + 0.006, u), o.z); } }
  { const k = Math.max(0.9 * mjuk((s - 23.2) / 1.2) * (1 - mjuk((s - 32) / 4)), 0.9 * mjuk((s - 52.8) / 1) * (1 - mjuk((s - 58) / 4))); FLACK.visible = k > 0.01 && oppet; FLACK.scale.set(0.3 + 0.7 * k, 0.33 * (0.3 + 0.7 * k), 1); FLACK.material.opacity = 0.5 * k; }
  // kaninen
  ritaKanin(s); const syns = true; kanin.visible = syns;
  const q0 = plats(s), me = FALL.e(FIG, t, 1); if (t > STANGT) FIG.y = MARK + 0.004 + H * Math.min(1, e) + q0.y; vik(FIG, me);
  if (oppet || t < STANGT && e > 0.5) ihanden(s);
  const q = plats(s); FLIK.visible = t < STANGT && sitter(s) < 0.3; FLIK.position.set(q.x, YTA + 0.0016, q.z + 0.004); FLIK.scale.setScalar((1 - 4 * q.y) * (1 - sitter(s) / 0.3));
  { const on = s > HALL[0] && s < HALL[1] + 0.6; let S0; if (on) { KANNA.updateMatrixWorld(true); S0 = KANNA.localToWorld(STRIL.clone()); } for (const o of STRALE) { const u = ((s / 0.42) + o.fas) % 1, fod = s - u * 0.42; o.d.visible = on && fod > HALL[0] && fod < HALL[1]; if (!on) continue; o.d.position.set(S0.x + (0.03 + 0.03 * o.sid) * u, lerp(S0.y, YTA + 0.004, 0.3 * u + 0.7 * u * u), lerp(S0.z, ZM, u) + 0.01 * o.sid); } }
  puffar(0, PUFF, [...D.grop, DRAUPP], () => v3(X, YTA + 0.01, ZM), s, 0.1, 0.08); puffar(0, SMUL, TUGG, () => varld([506, 505]).add(v3(0, 0, 0.02)), s, 0.12, 0.03);
  if (t >= STANGT) for (const k of SAKER) if (k.visible) { const fe = 1 - mjuk((t - STANGT - 0.3) / 0.4); k.rotation.x = Math.PI / 2 * (1 - fe); k.position.y = MARK + 0.004 + (k.position.y - MARK) * fe; if (fe < 0.02) k.visible = false; } else; else for (const k of SAKER) k.rotation.x = 0;
  await FIG.textur(ENG ? EN_T : t); { const uppe = cam.position.y > MORY / 2, v = KAM.aktiv(ENG ? EN_T : t); DOF.fokus(uppe ? { mal: v3(0, MORY + 0.2, 0.05), blur: 0 } : v.mal.y > MORY / 2 ? { mal: kanin.position, blur: 0.002 } : v); }   // i irisen ritas två vyer: skärpan efter den som ritas scen.updateMatrixWorld(true);
  DOF.komp.render();
}

// ---- kameran: klippen ligger på sångens rader ----
satt(PARM[1]); scen.updateMatrixWorld(true);
const KAM = kamera(cam, VY, { fovGlid: true, kort: { grav: [-0.02, 1.15], fro: [0, 1.2], froN: [-0.01, 1.2], vatt: [0.03, 1.25] }, blur: n => /rot|mor/.test(n) ? 0 : /nara|fro|tugg/.test(n) ? 0.004 : /dans|hel|titel|luft|ut|regn|sol/.test(n) ? 0.0015 : 0.003 });
KAM.vy(0, 'titel');   // titeln i himlen, sedan ner till ängen
for (const [s, vy, hur, d] of VYT) if (hur === 'glid') KAM.glid(s + FORE, d, vy); else { KAM.vy(s + FORE, vy); if (hur === 'iris') KAM.VYER.at(-1).in = 'iris'; }
KAM.irisVid((ENG ? tillEn(IRIS) : IRIS) + FORE, v3(0.08, YTA + 0.19, -0.06));   // kritringen runt den vinkande kaninen, till svart (prenumerera-kortet öppnar sig ur svart)

// ---- ljudet: sången oförändrad (vol 2,5 × 0,4 = 1) och svaga effekter på handlingen ----
const E = (f, s, vol) => ({ t: s + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol });
const EXTRA = [
  { t: 0.05, fil: 'assets/ljud/effekter/swoosh/swoosh-1.m4a', vol: 0.5 }, E('swoosh/swoosh-2', KAST - 0.1, 0.8), E('swoosh/swoosh-1', 28.5, 0.35), E('landa-mjuk/landa-mjuk-1', FANGA - 0.05, 0.5), ...[...V[4], ...V[5]].map((a, i) => E('pop/pop-1', a, 0.25 + 0.04 * i)), E('landa-mjuk/landa-mjuk-1', D.sadar, 0.4), ...[...VAXROSA, BLI3D - 1].map(b => E('pop/pop-1', B(b), 0.3)), ...[0, 1, 2].map(i => E('pop/pop-1', B(BLI3D + 1.35 + 0.6 * i), 0.4 - 0.06 * i)), E('swoosh/swoosh-2', B(REGNA - 1.5), 0.6), ...[0, 1].map(r => E('pop/pop-1', B(MONSTER + 0.45 * r), 0.35)), E('swoosh/swoosh-1', B(254.8), 0.4), E('landa-mjuk/landa-mjuk-1', B(STORT[1]) - 0.03, 0.4), { ...E('fagelkvitter/fagelkvitter-1-stark', SISTA - 0.6, 2.5), langd: SLUT - SISTA + 0.6, fade: 0.9 },   // fåglarna tar över när sången klingat ut
  ...D.grop.map((a, i) => E(`sand/sand-${i + 1}`, a - 0.05, 2)), E('plopp/plopp-1', D.jorden, 0.8), ...D.jord.map((a, i) => E(`tass-klapp/tass-klapp-${i + 1}`, a, 0.4)), { ...E('regn-droppar/regn-droppar-1-stark', HALL[0], 0.6), langd: 3.6, fade: 0.3 }, { ...E('regn-droppar/regn-droppar-1-stark', 52.2, 0.7), langd: 2, fade: 0.4 },
  E('plupp/plupp-1', D.upp, 1), ...TUGG.map(a => E('knaper-morot/knaper-morot-1', a, 1.2)).map(c => ({ ...c, langd: 0.5, fade: 0.15 }))];
const LJUDA = { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [] };
if (!ENG) starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, KAM.plan(DURATION), bildruta, { ...LJUDA, extra: [{ t: FORE, fil: 'avsnitt/081-lilla-morot-i-boken/sang.m4a', vol: 2.5 }, ...EXTRA] });
// ---- engelska: kameran och ljuden i den engelska tiden, bilden i den svenska genom kartan (takt.mjs). Ljuden i det överhoppade faller bort, ljuden på refrängens ord flyttas till de engelska orden ----
else { const LANGD = EN_SANG + FORE, svt = t => t < FORE ? t : FORE + tillSv(t - FORE), ent = t => { if (t < FORE) return t; const e = enLjud(t - FORE); return e == null ? null : FORE + e; };
  const ex = EXTRA.flatMap(c => { const t = ent(c.t); return t == null || t >= LANGD ? [] : [{ ...c, t, ...(c.langd != null && { langd: Math.min(c.langd, LANGD - t) }) }]; });
  starta({ RAD: [{ id: 'sang', s: 0, d: LANGD }], ROST: [], DURATION: LANGD }, KAM.plan(LANGD), t => { EN_T = t; return bildruta(svt(t)); }, { ...LJUDA, extra: [{ t: FORE, fil: 'avsnitt/081-lilla-morot-i-boken/en/sang.m4a', vol: 2.5 }, ...ex, E('swoosh/swoosh-2', ENB(128) - 0.4, 0.6)] }); }
