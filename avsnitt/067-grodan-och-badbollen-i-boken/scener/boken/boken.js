// 067 Grodan och badbollen i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget i ../../storyboard/uppslaget.js
// (samma som storyboarden), raderna i ../../storyboard/rader.mjs. Scenens t = 0 är rad 01.
//   node avsnitt/067-…/scener/render.mjs avsnitt/067-…/scener/boken --snabb        (eller tider för stillbilder: 3 12 40)
import * as THREE from 'three';
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, kontur, vik, stall, PARM, SLUTET, fallning, figurKort, vink, renaOgon, kritan, ljuset, djupskarpa, kamera,
  starta } from '/produktion/three-rum/popupbok/uppslag.js';
import { HUVUDSAK, FH, BOLLPOS, DAMM, STRAPOS, PLANTA, byggUppslaget } from '../../storyboard/uppslaget.js';

const RM = await import('../../storyboard/rader.mjs'), { HEM, BORT, HAND, MUNV, ORD: O } = RM;   // O: ordtiderna (sv + en)
const RD = rader(RM), { RAD, S, MAL, SVAR, LN, DURATION, rad, GLES, MATTA, ROSTMAPP } = RD, Y = SIDA;
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen), { satt, insida, VY } = U;

// ---- grodan ----
window.HAND = { l: [180, 668], r: [838, 665], kant: 8, mun: [514, 392] };
const L = await v2rigg('grodan-gurra'), FOT = 926, G = L.figur(512, FOT, 1, $('figurer'));
// kinderna rundas när grodan blåser (kroppens gröna), de rosa kinderna ovanpå blir större
G.querySelector('.drag').insertAdjacentHTML('afterbegin', [300, 724].map(x => `<ellipse class="puff" cx="${x}" cy="388" rx="100" ry="82" fill="url(#puffg)"/>`).join('')
  + '<radialGradient id="puffg"><stop offset="0" stop-color="#8DBE65"/><stop offset=".6" stop-color="#86B75E"/><stop offset="1" stop-color="#80B058"/></radialGradient>');
G.querySelector('.kropp').insertAdjacentHTML('afterbegin', '<g class="puffkant">' + [300, 724].map(x => `<ellipse class="puff" cx="${x}" cy="388" rx="110" ry="92" fill="#fff"/>`).join('') + '</g>');   // kinden får samma vita kant
const munnen = () => { const e = G.querySelector('.mun'), b = e.getBBox(), q = G.querySelector('.le'), k = b.width > 1 ? [e, b] : [q, q.getBBox()], o = new DOMPoint(k[1].x + k[1].width / 2, k[1].y + k[1].height / 2).matrixTransform(G.getCTM().inverse().multiply(k[0].getCTM())); return FIG.fig2varld([o.x, o.y], groda.position); };
let MUN = v3(0, 0, 0);
const puffa = k => { G.querySelector('.puffkant').setAttribute('transform', G.querySelector('.drag').getAttribute('transform') || ''); G.querySelectorAll('.puff').forEach((e, i) => { const x = [300, 724][i % 2]; e.setAttribute('transform', `translate(${x + (i % 2 ? -60 : 60) * (1 - k)} 388) scale(${k.toFixed(3)}) translate(${-x} -388)`); e.setAttribute('opacity', k > 0.03 ? 1 : 0); });
  G.querySelectorAll('.kind').forEach(e => { e.setAttribute('rx', 34 + 14 * k); e.setAttribute('ry', 20 + 12 * k); }); };
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 168, hojd: FH }), { m: groda, BL, nick } = FIG;
// Tasspetsarna har ett eget främre kort när de griper rekvisita. Kroppen ligger
// bakom bollen, tassarna framför; samma riggtransformer används i båda lagren.
const handCanvas = document.createElement('canvas'); handCanvas.width = 1324; handCanvas.height = 1200;
const handTex = new THREE.CanvasTexture(handCanvas); handTex.colorSpace = THREE.SRGBColorSpace; handTex.premultiplyAlpha = true;
const handKort = new THREE.Mesh(groda.geometry, groda.material.clone()); handKort.material.map = handTex; handKort.material.emissiveMap = handTex;
handKort.castShadow = false; handKort.receiveShadow = false; Object.assign(handKort.material, { alphaTest: 0.01, transparent: true, premultipliedAlpha: true }); handKort.material.depthTest = false; handKort.material.depthWrite = false; handKort.renderOrder = 10; scen.add(handKort);
const handBild = new Image(), ARMBILD = [...G.querySelectorAll('.arm-l')].map(e => e.getAttribute('href')), GRIP = { k: 0, a: '' };
async function handTextur(t) {
  const stra = t >= STRA_TA[0] && t < STRA_NER[0] + 1.15;
  handKort.visible = groda.visible && (stra || GRIP.k > 0.01);
  if (!handKort.visible) return;
  const svg = $('kort').cloneNode(true), fig = svg.querySelector('.figuren');
  const val = new Set(stra ? ['arm-r'] : []);
  [...fig.children].forEach(e => { if (!val.has(e.getAttribute('class'))) e.remove(); });
  svg.querySelector('.skugga')?.remove();
  [...fig.children].forEach((e, i) => {
    const [x, y] = e.classList.contains('arm-r') ? window.HAND.r : window.HAND.l;
    svg.querySelector('defs').insertAdjacentHTML('beforeend', `<clipPath id="grepp-${i}"><circle cx="${x}" cy="${y}" r="65"/></clipPath>`);
    e.setAttribute('clip-path', `url(#grepp-${i})`);
  });
  if (GRIP.k > 0.01) {   // hela armen över bollen: roten tonas in i kroppen (som riggens -fram), vit kant bara längst ut mot tassen
    const [rx, ry] = L.RIGG['arm-l'], [hx, hy] = window.HAND.l, tona = (id, a, b) => `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="${rx}" y1="${ry}" x2="${hx}" y2="${hy}"><stop offset="${a}" stop-color="#000"/><stop offset="${b}" stop-color="#fff"/></linearGradient><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="url(#${id}g)"/></mask>`;
    svg.querySelector('defs').insertAdjacentHTML('beforeend', tona('gripA', 0, 0.28) + tona('gripB', 0.5, 0.85));
    svg.querySelector('#figurer').insertAdjacentHTML('beforeend', `<g class="grip" transform="${G.getAttribute('transform') || ''} ${fig.getAttribute('transform')} ${GRIP.a}"><image href="${ARMBILD[1]}" width="1024" height="1024" mask="url(#gripA)"/><image href="${ARMBILD[0]}" width="1024" height="1024" mask="url(#gripB)"/></g>`);
  }
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }));
  handBild.src = url; await handBild.decode(); URL.revokeObjectURL(url);
  const ctx = handCanvas.getContext('2d'); ctx.clearRect(0, 0, 1324, 1200); ctx.drawImage(handBild, 0, 0, 1324, 1200); handTex.needsUpdate = true;
  handKort.position.copy(groda.position);
}
ljuset(scen); const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;

// Slutet (Sanna 1/12 "polish closing book"): hela boken i bild, figurerna viks först, pärmen faller mjukare och hela medaljongen ryms i irisen.
// Bara 067; raden 38 i rader.mjs har samma längd och ljudtider.
Object.assign(SLUTET, { ut: 1.15, ner: [0.3, 0.5], parm: [1.05, 1.7], aka: [1.55, 2.95], avstand: 1.45, ring: 400, iris: [2.5, 3.05, 3.3, 3.55], langd: 3.65 });
VY.ankanara = () => [v3(0.02, 0.27, 1.06), v3(-0.015, 0.15, 0.6), 30];
VY['stra-nara'] = g => [g.clone().add(v3(0.11, 0.3, 0.8)), g.clone().add(v3(0.105, 0.18, 0)), 30];   // ankungen får plats med marginal när den skuttar
VY.ankhej = () => [v3(0.09, 0.27, 1.06), v3(0.05, 0.15, 0.6), 30];   // hej då, ankungen: grodan utanför bild
VY.slut = () => [v3(-0.15, 1.95, 3.15), v3(0, 0.22, -0.1), 32];

// ---- tiderna (orden mätta i röstfilerna) ----
const OPPNA = S('02'), STANG = S('38'), FALL = fallning(satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const ORDNING = FALL.upp([...U.BAK, ...U.SKOG, ...U.VASSEN, U.NACK, U.PL_K]); FIG.z = 0.56; FIG.hog = 0.014; FIG.upp = 0;
const ANKK = { z: 0.6, hog: 0.02 }, BOLLK = { z: 0.5 }; for (const k of [ANKK, BOLLK]) k.upp = 0;
FALL.ner([...ORDNING, FIG, ANKK, BOLLK]);
// kortens baksidor får kortens egen bild när boken stängs (annars ligger vita pappersfläckar på sidan)
const BAKSIDOR = [...ORDNING, FIG].map(k => [k.m, k.m.children.find(c => c.isMesh)]).filter(([, c]) => c).map(([m, c]) => {
  const ny = new THREE.MeshLambertMaterial({ map: m.material.map, color: m.material.color, emissiveMap: m.material.map, emissive: new THREE.Color(0.14, 0.14, 0.14), alphaTest: 0.5, side: THREE.BackSide });
  return [c, c.material, ny]; });
const dubbel = [U.anka, ...U.boll.children.filter(m => m.isMesh)];
function stangsida(pa) { for (const [c, vit, ny] of BAKSIDOR) c.material = pa ? ny : vit;
  for (const m of dubbel) { const s = pa ? THREE.DoubleSide : THREE.FrontSide; if (m.material.side !== s) { m.material.side = s; m.material.needsUpdate = true; } } }
const PUH = [['11', 14, O.puh[0]], ['11b', 14, O.puh[0]], ['11c', 14, O.puh[0]], ['14', 21, O.puh[1]]].map(([r, n, o]) => ({ r, n, t: MAL(r, n) + o, a: MAL(r, n) + (n === 21 ? 0.6 : 0) }));
const KAST = ['18', '19', '20'].map(r => ({ r, a: MAL(r, 27) + O.kasta - 1.6, slapp: MAL(r, 27) + O.kasta }));   // ett 0,05 · två 0,57 · tre 1,0 · kasta 1,57
const LUFT = S('12') + 0.5, FLYG = [LUFT + 0.5, S('12b') + 0.35], PROPP_I = MAL('14b', 22) + O.propp;
const GA = [[S('04') + 0.05, S('04') + 1.9, [1.16, 0.52], HEM], [S('23') + 0.15, S('23') + 3.0, HEM, BORT],
  [S('25') - 0.8, S('25') + 0.3, BORT, [BORT[0] - 0.3, BORT[1]]],
  [S('26') - 0.85, S('26') + 0.25, [BORT[0] - 0.3, BORT[1]], BORT]];
const PLOCK = [0, 1, 2].map(i => MAL('25', 35) + LN(35) + 0.7 + 0.9 * i), RULL = S('26') + 0.5;
const STRA_KLAR = S('28') + 0.55, STRA_TA = O.stra.map(o => MAL('28', 38) + o);
const PLOPP = [['29', 40], ['29b', 41], ['29c', 42]].map(([r, n], i) => MAL(r, n) + O.plopp[i]);
const JUBEL = MAL('29c', 42) + RM.ROST[41][1] + 0.15;   // klippet till ankungens jubel efter tredje plopp (0,15 s efter repliken; sv 2,87 som förut)
// hej då (Sanna 2/12): varje sak på sitt ord (mätt i röstfilerna), grodan vinkar och lägger sig sedan på sidan och sover
const ORD = { anka: MAL('36', 50) + O.hejda[0], boll: MAL('36b', 51) + O.hejda[1], planta: MAL('36c', 52) + O.hejda[2] }, SVARET = MAL('34', 47) + LN(47) + 0.35;
const VINKA = MAL('37', 53) + 0.1, LAGG = MAL('37', 53) + LN(53) + 0.25, LAGGD = 3.6;
const NASA = S('30') + 0.7, TILLG = MAL('31', 44) + O.tillg, MUMS = MAL('31', 44) + O.mums, DIG = [S('32') + 0.5, MAL('32', 45) + O.dig];

// ---- kritan: bollen (rad 07) och strået (rad 27, ett enda streck) ----
{ const a = S('07'), b = S('08'), DRAG = await kontur(HUVUDSAK + '-kontur.json');
  KR.teckning('badboll', HUVUDSAK + '.png', DRAG, U.BOLL_R, U.BOLLKORT.m, { in: [a + 0.2, a + 0.7], rit: [a + 0.8, MAL('07', 9) - 0.2], vanta: [MAL('07', 9) - 0.1, b - 0.05], ut: [b + 0.1, b + 0.9] }, [b + 0.05, b + 0.6], [-330, -150]);
  const i = U.STRAT.image, c = S('27'), d = S('28');
  KR.teckning('stra', i.toDataURL(), [`M16 28C200 24 400 25 582 29`], { ox: 0, oy: 0, w: i.width, h: i.height, W: i.width, H: i.height }, U.STRA, { in: [c + 0.4, c + 0.9], rit: [c + 1.0, c + 2.8], vanta: [c + 2.9, d - 0.05], ut: [d + 0.1, d + 0.9] }, [d + 0.05, STRA_KLAR], [60, -150]); }

// ---- grodans plats, gången (stegfasen ur sträckan, 062/063) ----
const gaM = u => (u = k01(u), 0.15 * u + 0.85 * mjuk(u)), gaN = ([a, b, f, g]) => 2 * Math.max(1, Math.round(Math.min(Math.hypot(g[0] - f[0], g[1] - f[1]) / 0.24, (b - a) * 1.2)));
function plats(t) { let p = GA[0][2]; for (const [a, b, f, g] of GA) if (t >= a) { const m = gaM((t - a) / (b - a)); p = [lerp(f[0], g[0], m), lerp(f[1], g[1], m)]; } return p; }
function gang(f, p, t, w) {
  const [a, b, fr, ti] = w, d = b - a, tl = t - a, kant = Math.min(tl, d - tl), rs = Math.sign(ti[0] - fr[0]);
  const [, gp] = L.steg(gaN(w) * gaM(tl / d) / 2.4, mjuk((kant + 0.05) / 0.3), 0.8 * rs * mjuk((kant + 0.1) / 0.4));
  return [{ ...f, titt: [10 * rs * mjuk((kant + 0.2) / 0.3), 2] }, L.blandaPose(p, gp, mjuk((kant + 0.2) / 0.3))];
}
// andetaget och kinderna före varje "puh": 0–1
const puffK = t => { let k = 0; for (const { t: p, a } of PUH) if (t > a - 0.5 && t < p + 0.8) k = Math.max(k, (0.45 * mjuk((t - a + 0.45) / 0.5) + 0.3 * mjuk((t - a - 0.5) / 0.3) + 0.25 * mjuk((t - a - 1.05) / 0.35)) * (1 - mjuk((t - p - 0.05) / 0.5))); return k; };
// ansatsen före kastet: två gung på "ett, två", djup huk på "tre", armarna upp på "kasta"
const kastK = t => { let h = 0, arm = 0, strack = 0; for (const { r, a, slapp } of KAST) { const st = r === '20' ? 1.3 : 1;
  h = Math.max(h, st * (0.55 * bump(a - 0.02, a + 0.42, t, 0.18) + 0.65 * bump(a + 0.5, a + 0.95, t, 0.18) + 1.1 * bump(a + 0.98, slapp, t, 0.2)));
  arm = Math.max(arm, st * bump(slapp - 0.12, slapp + 0.9, t, 0.16)); strack = Math.max(strack, st * bump(slapp - 0.1, slapp + 0.5, t, 0.14)); } return { h, arm, strack }; };
const svar = (id, n, f, p, t) => nick(f, p, t - SVAR(id, n));
const skutt = (t, t0, n = 2, h = 46) => { const u = t - t0; return u < 0 || u > 0.5 * n ? 0 : -h * Math.abs(Math.sin(Math.PI * u / 0.5)); };
// reaktionen i radens slut
const REAKTION = { '05': 'jatteglad', '06': 'nyfiken', '08': 'kawaii', '09': 'forvanad', '10': 'stolt', '11': 'glad', '11b': 'fnissig', '11c': 'jatteglad', '12b': 'skrattar', '13': 'forvanad', '14': 'jatteglad', '14b': 'stolt',
  '16': 'kawaii', '17': 'jatteglad', '18': 'skrattar', '18b': 'kawaii', '19': 'skrattar', '20': 'forvanad', '22': 'jatteglad', '23': 'kawaii', '24': 'jatteglad', '26': 'forvanad', '28': 'kawaii', '29': 'glad', '29b': 'kawaii', '29c': 'stolt', '30': 'kawaii', '31': 'mums', '32': 'blinkar', '33': 'glad', '35': 'glad' };
const HALL = { '10': 1, '11': 1, '11b': 1, '11c': 1, '14': 1, '14b': 1, '15': 1, '16': 1, '17': 1 };
function rawPose(t) {
  const r = rad(t), tl = t - r.s, id = r.id, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  const hall = (a = 14, k = 1) => { p.rikt = -k; p.bada = k; p.armar = [a, 0]; };
  if (HALL[id]) hall();
  switch (id) {
    case '04': f = L.blanda(f, 'jatteglad', mjuk((tl - 2.0) / 0.3)); [f, p] = vink(f, p, t - MAL('04', 4) - 0.35, 2.2); break;
    case '05': { const s = MAL('05', 5) + LN(5) + 0.15; f = L.blanda(f, 'nyfiken', bump(0.3, s - r.s, tl)); p.lyft = skutt(t, s + 0.1); if (t > s) f = L.blanda(f, 'jatteglad', bump(s, s + 1.4, t)); break; }
    case '06': f = { ...B('nyfiken'), titt: [12 * (bump(0.2, 0.8, tl) * -1 + bump(0.85, 1.5, tl)), -2] }; p.rikt = 0.5 * (-bump(0.2, 0.8, tl) + bump(0.85, 1.5, tl)); p.armar = [26 * bump(1.3, 3.4, tl), 26 * bump(1.3, 3.4, tl)]; break;
    case '07': f = { ...B('nyfiken'), titt: [-13, 8] }; p.rikt = -0.5; break;
    case '08': f = L.blanda({ ...B('kawaii'), titt: [-8, 6] }, 'glad', mjuk((tl - 3.2) / 0.4)); p.rikt = -0.35; [f, p] = nick(f, p, t - MAL('08', 11) - 0.1); break;
    case '09': f = { ...L.blanda('glad', 'forvanad', mjuk((tl - 0.4) / 0.4)), titt: [-12, 9] }; p.rikt = -0.4; p.luta = -3 * mjuk((tl - 0.9) / 0.4); break;
    case '10': p.upp = -0.4 * (1 - mjuk((tl - 0.2) / 0.6)); [f, p] = svar('10', 13, f, p, t); break;
    case '11': case '11b': case '11c': case '14': { const k = puffK(t), P0 = PUH.find(x => x.r === id).t; p.strack = 0.035 * k; p.luta = 3 * bump(P0 - 1.9, P0 - 0.1, t, 0.4) - 3 * bump(P0, P0 + 0.6, t, 0.2); p.armY = -8 * k;
      const o = Math.max(mjuk(k / 0.25), bump(P0 - 0.05, P0 + 0.45, t, 0.12)); f = { ...L.blanda(f, 'neutral', o) }; if (o > 0.02) f = { ...f, mun: [5.5 * o, 10 * o, 0, 464], streck: 1 - o, kind: 1, bryn: 0.6 * o, brynY: [-4, -4], lock: [0, 0] }; break; }
    case '12': { const u = mjuk((t - LUFT) / 0.35), tb = boll(t).p; hall(14, 1 - u); p.armar = [lerp(14, 34, u), 34 * u];
      f = { ...B('forvanad'), titt: [Math.max(-13, Math.min(13, (tb[0] - HEM[0]) * 30)), -8] }; p.upp = 0.6 * u; if (t < LUFT) f = B('jatteglad'); break; }
    case '12b': { const k = mjuk((tl - 0.6) / 0.3) * (1 - mjuk((tl - 1.8) / 0.4)); f = { ...B('neutral'), mun: [5, 7, 0, 464], streck: 0 }; if (tl > 1.9) f = L.blanda('neutral', 'fnissig', mjuk((tl - 1.9) / 0.4)); p.upp = 0.5; p.strack = -0.07 * bump(0.33, 0.75, tl, 0.14); f.kors = k; break; }
    case '13': f = { ...B('nyfiken'), titt: [12, -10] }; p.upp = 0.5; p.luta = 2 * Math.sin(tl * 2); break;
    case '14b': { const q = bump(PROPP_I - 0.35, PROPP_I + 0.3, t, 0.25); p.armar = [14 + 22 * q, 0]; f = { ...f, titt: [-10 * bump(0.1, 2.0, tl), 4] }; break; }
    case '16': {
      f = { ...B('kawaii'), titt: [-12, 3] };
      // Hälsa på ankungen med den lediga handen; den andra bär bollen.
      const tl = t - (S('16') + 3.35), k = L.ARMROR.inUt(tl, 2.4);
      p.bada = 1 - k;
      [f, p] = L.ARMROR.vinka(f, p, tl, k, { hand: 1 });
      break; }
    case '17': f = { ...f, titt: [-11, 3] }; if (t > MAL('17', 25) + LN(25) + 0.9) p.lyft = skutt(t, MAL('17', 26) + 0.5, 2, 34); break;
    case '18': case '19': case '20': { const K = KAST.find(k => k.r === id), q = kastK(t), fri = mjuk((t - K.slapp - 0.5) / 0.4), tb = boll(t).p;
      const tillb = id === '19' ? mjuk((t - K.a - 6.3) / 0.4) : 0; hall(14 + 46 * q.arm, 1 - fri + tillb); p.armar = [lerp(14 + 46 * q.arm, 0, fri) + 14 * tillb, 0];
      p = L.blandaPose(p, 'huka', Math.min(1.2, q.h)); p.rikt = -(1 - 0.4 * fri); p.bada = 1 - fri + tillb; p.strack += 0.03 * q.strack; p.lyft = -26 * q.strack;
      f = { ...L.blanda('glad', 'jatteglad', q.arm), glad: [0, 0], titt: [-11, t > K.slapp ? Math.max(-9, -20 * (tb[1] - 0.25)) : 2] };
      if (id !== '20' && t > K.a + 3.2) { const l = bump(K.a + 3.2, K.a + 5.6, t); f = L.blanda(f, 'skrattar', l); p.lyft += -10 * l * Math.abs(Math.sin(t * 9)); }
      break; }
    case '18b': f = { ...B('glad'), titt: [-11, 5] }; p.rikt = -0.5; break;
    case '21': f = { ...B('tanker'), titt: [12 * Math.sin(tl * 1.4), -3] }; p.rikt = 0.35 * Math.sin(tl * 1.4); break;
    case '22': f = L.blanda('nyfiken', 'jatteglad', mjuk((tl - 0.8) / 0.3)); p.rikt = -0.4; break;
    case '23': f = { ...L.blanda('glad', 'kawaii', mjuk((tl - 3.2) / 0.3)), titt: [-12, 6] }; p.rikt = -0.5 * mjuk((tl - 2.9) / 0.4); break;
    case '24': f = { ...B('kawaii'), titt: [-12, 6] }; p.rikt = -0.5; break;
    case '25': {
      const reach = Math.max(...PLOCK.map(x => bump(x - 0.5, x + 0.45, t, 0.25)));
      f = { ...f, titt: [-12, 8] }; hall(14 + 44 * reach);
      p.luta = -4 * reach; p.strack -= 0.035 * reach;
      break; }
    case '26': { const u = mjuk((t - RULL + 0.15) / 0.3); hall(lerp(12, -18, u), 1); f = { ...L.blanda('glad', 'forvanad', u), titt: [-8, 9 * u] }; break; }
    case '27': f = { ...B('nyfiken'), titt: [12, 6] }; p.rikt = 0.4; break;
    case '28': f = { ...L.blanda('glad', 'jatteglad', mjuk((tl - 0.6) / 0.3)), titt: [8, 2] }; p.armar = [0, 30 * mjuk((t - STRA_TA[0]) / 0.6)]; [f, p] = nick(f, p, t - MAL('28', 39) - 0.2); break;
    case '29': case '29b': case '29c': p.armar = [0, 20]; f = { ...f, titt: [11, 2] }; break;
    case '30': { const u = bump(0.3, 2.2, tl, 0.5); p.luta = 4 * u; p.rikt = 0.5 * u; p.armar = [0, 20 - 6 * u]; f = { ...f, titt: [11, 5] }; break; }
    case '31': { p.armar = [0, 20 + 22 * bump(TILLG - 0.2, MUMS + 0.2, t, 0.3)]; p.luta = 3 * bump(TILLG, MUMS + 0.2, t); const g = bump(TILLG + 0.4, MUMS + 0.1, t, 0.25); if (g > 0.02) f = { ...f, streck: 1 - g, mun: [12 * g, 14 * g, 0.4, 460] };
      if (t > MUMS) { f = L.blanda(f, 'mums', mjuk((t - MUMS) / 0.25)); p.strack = 0.02 * Math.sin((t - MUMS) * 11) * bump(MUMS, MUMS + 1.3, t); } break; }
    case '32': f = L.blanda('glad', 'kawaii', mjuk((tl - 0.6) / 0.4)); p.armar = [0, 20 + 8 * mjuk((t - DIG[0]) / 0.8)]; p.luta = 2 * mjuk((t - DIG[0]) / 0.8); break;
    case '33': f = { ...B('glad'), titt: [10, -9] }; p.rikt = 0.3 * mjuk((tl - 0.3) / 0.6); break;
    case '34': f = { ...L.blanda('nyfiken', 'glad', mjuk((t - SVARET + 0.2) / 0.5)), titt: [6, 2] }; [f, p] = nick(f, p, t - SVARET); break;
    case '35': case '36': case '36b': case '36c': break;
    case '37': case '38': [f, p] = vink(B('jatteglad'), p, t - VINKA, LAGG - VINKA, true);
      if (t > LAGG) { const tl = t - LAGG; [, p] = L.laggaSig(f, { ...p, armar: [0, 0] }, tl, LAGGD); f = L.blanda(L.blanda('jatteglad', 'glad', mjuk(tl / 0.5)), 'sover', mjuk((tl * 4 / LAGGD - 1.7) / 0.5)); } break;   // rakt till sover, utan sömnig (den såg sur ut)
  }
  { const w = GA.find(([a, b]) => t > a - 0.2 && t < b + 0.2); if (w) [f, p] = gang(f, p, t, w); }
  const RE = REAKTION[id];
  if (RE) { const k = bump(r.d - GLES - 0.15, r.d + 0.1, tl, 0.3), kors = f.kors; f = L.blanda(f, RE, 0.9 * k); f.kors = kors; p.luta = (p.luta || 0) + (RAD.indexOf(r) % 2 ? 2.5 : -2.5) * k; }
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);
  return [f, p];
}
const lugn = f => ({ ...f, brynY: (f.brynY || [0, 0]).map(v => Math.max(v, -5)), lock: (f.lock || [0, 0]).map(v => v < 0.3 ? 0 : v) });   // brynen innanför den vita kanten, inga halva lock
function grodan(t) {
  const r = rad(t), u = mjuk((t - r.s) / 0.3), [f1r, p1] = rawPose(t), f1 = lugn(f1r); if (u >= 1 || r.s <= 0) return [renaOgon(BL, f1, t, true), p1, f1.kors || 0];
  const [f0r, p0] = rawPose(r.s - 0.001), f0 = lugn(f0r), P = { ...L.blandaPose(p0, p1, u), ligg: p1.ligg }; return [renaOgon(BL, L.blanda(f0, f1, u), t, true), P, f1.kors || 0];
}

// ---- badbollen: [start, slut, u → läget]; den sista påbörjade gäller ----
const M1 = { v: 0.9, i: 1 }, W1 = [0.145, Y + 0.056, 0.15], W2 = [0.2, Y + 0.056, 0.17], LAND = [0.31, Y + 0.08, 0.44], GOM = [-0.65, Y + 0.095, 0.475], VILA = [-0.92, Y + 0.08, 0.42];
const famn = g => [g[0] - 0.205, Y + 0.175, g[1] - 0.006], mix3 = (a, b, u) => a.map((x, i) => lerp(x, b[i], u));
const riggP = (sel, pt) => {
  const e = G.querySelector(sel), q = new DOMPoint(...pt).matrixTransform(G.getCTM().inverse().multiply(e.getCTM()));
  return FIG.fig2varld([q.x, q.y], groda.position).toArray();
};
const huvudBoll = t => {
  const p = riggP('.drag', [525, 104]);
  p[1] -= 0.024 * bump(FLYG[1], FLYG[1] + 0.4, t, 0.14);
  return p;
};
const blasP = (d, sy = 1, dy = 0) => [MUN.x + 0.002 + (d < 0.1 ? 0.008 : 0.002) - Math.cos(MUNV) * (d * 0.47 + 0.035), MUN.y + 0.006 - Math.sin(MUNV) * (d * 0.47 * sy + 0.035) + dy, HEM[1] + 0.02];
const bage = (a, b, h, u) => { const p = mix3(a, b, u); p[1] += h * 4 * u * (1 - u); return p; };
const FLYGBANA = new THREE.CatmullRomCurve3([famn(HEM), [0.2, Y + 0.34, 0.4], [-0.1, Y + 0.5, 0.2], [-0.32, Y + 0.38, 0.14], [-0.16, Y + 0.27, 0.16], [0.04, Y + 0.4, 0.2], [0.2, Y + 0.56, 0.26], [0.4, Y + 0.5, 0.34], [0.52, Y + 0.46, 0.42], [HEM[0] + 0.012, Y + 0.35, HEM[1] + 0.004]].map(p => v3(...p)), false, 'centripetal');
const gunga = (t, p) => [p[0], p[1] + 0.004 * Math.sin(t * 2.6), p[2]];
function kastSeg({ a, slapp }, mal, h, tid) { return [
  [a - 0.1, slapp, (u, t) => { const q = kastK(t), p = famn(HEM); return { p: [p[0], p[1] - 0.026 * q.h + 0.05 * q.arm, p[2]], m: M1 }; }],
  [slapp, slapp + tid, u => ({ p: bage([famn(HEM)[0], famn(HEM)[1] + 0.05, famn(HEM)[2]], mal, h, u), v: 2.2 * u, m: { v: M1.v + 2.2 * u, i: 1 } })]]; }
// näbben puttar: över vattnet, gungar över kanten (upp och över) och rullar till grodan
function puttSeg(t0, fran, v0) { const K = [0.25, Y + 0.056, 0.26], K2 = [0.3, Y + 0.1, 0.35]; return [
  [t0, t0 + 1.0, (u, t) => { const e = 1 - (1 - u) ** 1.6, p = mix3(fran, K, e); return { p: gunga(t, p), v: v0 - 1.4 * e, m: { v: M1.v + v0 - 1.4 * e, i: 1 } }; }],
  [t0 + 1.0, t0 + 1.8, u => ({ p: bage(K, LAND, 0.04, u), v: v0 - 1.4 - 1.2 * u, m: { v: M1.v + v0 - 1.4 - 1.2 * u, i: 1 } })]]; }
const lyftSeg = (t0, v) => [t0, t0 + 0.6, u => { const e = mjuk(u); return { p: mix3(LAND, famn(HEM), e), v: lerp(v, 0, e), m: { v: M1.v + lerp(v, 0, e), i: 1 } }; }];
const PUTT = [S('18b') + 1.25, KAST[1].a + 4.5];
const SEG = [
  [S('08') + 0.3, S('09') + 0.25, u => ({ p: [BOLLPOS[0], Y + 0.08, BOLLPOS[1]], m: { v: 0.6 * mjuk(u * 6) + 0 } })],
  [S('09') + 0.25, S('09') + 1.15, u => { const e = mjuk(u); return e < 0.97 ? { d: lerp(0.16, 0.2, e), sy: lerp(1, 0.4, e), p: [BOLLPOS[0], Y + lerp(0.08, 0.036, e), BOLLPOS[1]], m: { v: 0.6 } } : { typ: 'platt', d: 0.19, p: [BOLLPOS[0], Y + 0.034, BOLLPOS[1]], m: { v: 0.9 } }; }],
  [S('10'), S('10') + 1.0, u => { const e = mjuk(u); return { typ: 'platt', d: 0.14, p: blasP(0.14, 0.4, -0.1 * (1 - e)), m: { v: MUNV } }; }],
  ...PUH.slice(0, 3).map(({ r, t }, i) => [t, t + 0.6, u => { const e = 1 - (1 - u) ** 2.2, [a, b] = [[0.14, 0.075], [0.075, 0.115], [0.115, 0.16]][i], sy = i ? 1 + 0.05 * Math.sin(u * Math.PI * 3) * (1 - u) : lerp(0.4, 1, e), d = lerp(a, b, e); return { d, sy, v: -0.2, p: blasP(d, sy), m: { v: MUNV } }; }]),
  [LUFT - 0.45, LUFT, u => ({ p: mix3(blasP(0.16), famn(HEM), mjuk(u)), v: -0.2, m: { v: lerp(MUNV, 0.9, mjuk(u)) } })],
  [LUFT, FLYG[0], (u, t) => ({ p: famn(HEM).map((x, i) => x + (i < 2 ? 0.004 * Math.sin(t * (i ? 47 : 39)) : 0)), v: -0.2 + 0.05 * Math.sin(t * 40), m: { v: 0.9 } })],
  [FLYG[0], FLYG[1], u => { const e = 0.12 * u + 0.88 * (1 - (1 - u) ** 1.25) * 1, q = FLYGBANA.getPointAt(k01(e)), s = k01((u - 0.82) / 0.16), v = 2.4 * Math.sin(u * 5.2); return s < 1 ? { d: lerp(0.16, 0.12, mjuk(u)) + 0.06 * s, sy: (1 - 0.55 * s) * (1 + 0.05 * Math.sin(u * 60)), p: q.toArray(), v: v * (1 - s), m: { v: lerp(0.9 + v, -0.25, s) } } : { typ: 'platt', d: 0.2, p: q.toArray(), m: { v: -0.25 } }; }],
  [FLYG[1], S('14'), (u, t) => ({ typ: 'platt', d: 0.2, sy: 1 - 0.25 * Math.sin(Math.PI * k01((t - FLYG[1]) / 0.3)), p: mix3([HEM[0] + 0.012, Y + 0.35, HEM[1] + 0.004], huvudBoll(t), mjuk((t - FLYG[1]) / 0.2)), v: -0.04 * Math.sin(t * 2), m: { v: -0.25 } })],
  [S('14'), PUH[3].t, u => ({ typ: 'platt', d: 0.14, p: blasP(0.14, 0.4), m: { v: MUNV } })],
  [PUH[3].t, PUH[3].t + 1.1, u => { const e = 1 - (1 - u) ** 2, sy = lerp(0.4, 1, k01(e * 1.6)), d = lerp(0.14, 0.16, e); return { d, sy, v: -0.2, p: blasP(d, sy), m: { v: MUNV } }; }],
  [S('14b') + 0.05, S('14b') + 0.6, u => { const e = mjuk(u); return { p: mix3(blasP(0.16), famn(HEM), e), v: -0.2 * (1 - e), m: { v: lerp(MUNV, 0.9, e) } }; }],
  [PROPP_I - 0.4, PROPP_I, u => ({ p: famn(HEM), m: { v: 0.9, i: mjuk(u) } })],
  [PROPP_I, PROPP_I + 0.4, u => ({ p: famn(HEM), sy: 1 + 0.04 * Math.sin(u * 12) * (1 - u), m: M1 })],
  ...kastSeg(KAST[0], W1, 0.24, 0.95), [KAST[0].slapp + 0.95, PUTT[0], (u, t) => ({ p: gunga(t, [W1[0], W1[1] - 0.03 * bump(KAST[0].slapp + 0.95, KAST[0].slapp + 1.4, t, 0.2), W1[2]]), v: 2.2, m: { v: M1.v + 2.2, i: 1 } })],
  ...puttSeg(PUTT[0], W1, 2.2), lyftSeg(S('19') + 0.05, -0.4),
  ...kastSeg(KAST[1], W2, 0.26, 0.95), [KAST[1].slapp + 0.95, PUTT[1], (u, t) => ({ p: gunga(t, [W2[0], W2[1] - 0.03 * bump(KAST[1].slapp + 0.95, KAST[1].slapp + 1.4, t, 0.2), W2[2]]), v: 2.2, m: { v: M1.v + 2.2, i: 1 } })],
  ...puttSeg(PUTT[1], W2, 2.2), lyftSeg(PUTT[1] + 1.85, -0.4),
  ...kastSeg(KAST[2], GOM, 0.4, 1.7),
  [KAST[2].slapp + 1.7, KAST[2].slapp + 2.3, (u, t) => ({ p: [GOM[0], GOM[1] + 0.03 * Math.abs(Math.sin(u * 2 * Math.PI)) * (1 - u), GOM[2]], v: 2.2, m: { v: M1.v + 2.2, i: 1 } })],
  [MAL('22', 32), MAL('22', 32) + 1.2, u => ({ p: [GOM[0], GOM[1] + 0.06 * Math.abs(Math.sin(u * 2 * Math.PI)) * (1 - 0.5 * u), GOM[2]], v: 2.2, m: { v: M1.v + 2.2, i: 1 } })],
  [S('23') + 2.5, S('23') + 3.7, u => { const e = mjuk(u); return { p: mix3(GOM, VILA, e), v: 2.2 + 3.4 * e, m: { v: M1.v + 2.2 + 3.4 * e, i: 1 } }; }],
  [ORD.boll - 0.15, ORD.boll + 1.15, u => ({ p: [VILA[0], VILA[1] + 0.07 * Math.abs(Math.sin(u * 2 * Math.PI)) * (1 - 0.4 * u), VILA[2]], v: 5.6, m: { v: M1.v + 5.6, i: 1 } })],
].sort((p, q) => p[0] - q[0]);
function boll(t) { const i = SEG.findLastIndex(s => t >= s[0]); if (i < 0) return { p: [BOLLPOS[0], Y + 0.08, BOLLPOS[1]] }; const s = SEG[i]; return { d: 0.16, ...s[2](k01((t - s[0]) / (s[1] - s[0])), t) }; }

// ---- ankungen ----
const KL = (t, ...K) => { let x = K[0][1]; K.forEach(([a, v], i) => { if (i && t >= K[i - 1][0]) x = lerp(K[i - 1][1], v, mjuk((t - K[i - 1][0]) / (a - K[i - 1][0]))); }); return x; };
const UPPUR = S('23') + 2.6, HOPPA = [UPPUR, UPPUR + 0.7], TULTA = [[UPPUR + 0.7, UPPUR + 1.7], [S('27') + 0.5, S('27') + 1.9], [S('29') - 1.8, S('29') - 0.2]];
const VAND = [HOPPA[0] + 0.35, S('27') + 0.25, S('27') + 2.15];   // vänster, höger (tultar åt sidan), vänster
function anka(t) {
  const T = 2 * Math.PI, p = { blink: (t % 2.9) > 2.76 ? 1 : 0, huvud: 2 * Math.sin(T * 0.45 * t), vinge: 2 * Math.sin(T * 0.45 * t), nabb: 0, ben: [0, 0] }, kv = (a, d = 0.34) => { const o = bump(a, a + d, t, 0.12); p.nabb = Math.max(p.nabb, o); p.huvud -= 5 * o; };
  const glad = (a, b) => { const e = bump(a, b, t, 0.4); p.vinge += -e * (16 - 14 * Math.cos(T * 1.9 * (t - a))); p.nabb = Math.max(p.nabb, 0.55 * bump(a + 0.2, b - 0.2, t)); };
  let x = KL(t, [S('15') + 0.3, -0.52], [S('15') + 1.2, -0.425], [S('16') + 0.1, -0.425], [S('16') + 2.4, -0.28], [S('16') + 2.6, -0.28], [S('17') + 0.8, -0.12], [S('17') + 2.2, -0.02],
    [S('18b') + 0.4, -0.02], [S('18b') + 1.15, -0.02], [S('18b') + 2.4, -0.04], [KAST[1].a + 3.4, -0.04], [PUTT[1] - 0.1, W2[0] - 0.165], [PUTT[1] + 1.2, 0.0]), z = KL(t, [S('17'), 0.15], [S('17') + 2, 0.14], [KAST[1].a + 3.4, 0.14], [PUTT[1] - 0.1, 0.165]);
  let y = -U.SIMSANK + 0.003 * Math.sin(T * 0.45 * t), sim = t < HOPPA[0] + 0.25, rot = 2 * Math.sin(T * 0.4 * t), sy = 1;
  const hopp = (a, h) => { const u = (t - a) / 0.42; if (u > -0.3 && u < 1.4) { y += h * Math.sin(Math.PI * k01(u)); sy += 0.06 * bump(a + 0.02, a + 0.3, t, 0.1) - 0.09 * bump(a - 0.12, a + 0.03, t, 0.08) - 0.08 * bump(a + 0.39, a + 0.58, t, 0.08); } };
  const gladOga = (a, b) => { if (t > a && t < b) p.glad = 1; };
  const trampa = (a, b, k) => { const g = k * bump(a, b, t, 0.2), f = T * 1.9 * (t - a); p.ben = p.ben.map((v, i) => v + (i ? -18 : 18) * g * Math.sin(f)); rot += 4 * g * Math.sin(f); y += 0.005 * g * Math.abs(Math.sin(f)); };
  [S('15') + 1.0, S('16') + 0.5, S('16') + 0.9, MAL('17', 25) + LN(25) + 0.3, MAL('17', 25) + LN(25) + 0.8].forEach(a => kv(a)); glad(MAL('17', 26) + 0.3, MAL('17', 26) + 2.0);
  for (const { r, slapp } of KAST) { p.huvud -= 13 * bump(slapp + 0.1, slapp + (r === '20' ? 1.8 : 0.9), t, 0.3); if (r !== '20') glad(slapp + 1.7, slapp + 3.0); }
  for (const b of PUTT) { p.huvud += -12 * bump(b - 0.75, b - 0.05, t, 0.3) + 18 * bump(b - 0.12, b + 0.5, t, 0.16); glad(b + 1.2, b + 2.4); }
  if (t >= HOPPA[0]) { const u = k01((t - HOPPA[0]) / (HOPPA[1] - HOPPA[0])); z = lerp(0.165, 0.44, mjuk(u)); y = lerp(-U.SIMSANK, 0.003, mjuk(u)) + 0.1 * Math.sin(Math.PI * u); x = lerp(0, -0.02, u); rot = 0; p.vinge -= 26 * bump(HOPPA[0], HOPPA[1], t, 0.2); }
  for (const [i, [a, b]] of TULTA.entries()) if (t > a) { const u = mjuk((t - a) / (b - a)), g = bump(a, b, t, 0.2), f = T * 1.9 * (t - a); if (i === 2) x = lerp(0.3, 0.03, u), z = lerp(0.42, 0.6, u); else if (i) x = lerp(-0.02, 0.3, u), z = lerp(0.5, 0.42, u); else z = lerp(0.44, 0.5, u);
    p.ben = [24 * g * Math.sin(f), -24 * g * Math.sin(f)]; rot = 4 * g * Math.sin(f); y = 0.003 + 0.006 * g * Math.abs(Math.sin(f)); p.huvud += 3 * g * Math.sin(f - 0.7); }
  if (t >= S('29')) {
    p.huvud -= 16 * bump(NASA - 0.2, NASA + 0.75, t, 0.25); p.nabb = Math.max(p.nabb, 0.9 * bump(NASA + 0.35, NASA + 0.95, t, 0.18), 0.6 * bump(NASA + 1.0, NASA + 2.0, t, 0.1) * Math.abs(Math.sin((t - NASA) * 9))); if (t > NASA + 1.0 && t < NASA + 2.0) p.blink = 1; glad(NASA + 2.0, NASA + 3.4);
    hopp(ORD.anka - 0.05, 0.034); hopp(ORD.anka + 0.45, 0.024); glad(ORD.anka - 0.2, ORD.anka + 1.4); gladOga(ORD.anka - 0.1, ORD.anka + 1.5); kv(ORD.anka + 0.9);
    kv(S('35') + 2.85); glad(VINKA + 0.2, LAGG + 0.4); }
  // räkningen (Sanna 1/12 "more reaction and motion from duck"): blicken följer varje bär, ansats när det hänger över strået, större glädje för varje plopp
  PLOPP.forEach((P, i) => {
    const N = ['29', '29b', '29c'][i], a = S(N) + 0.35, f = t < P + 0.6 ? bump(a - 0.3, P + 0.3, t, 0.3) : 0;
    if (f > 0) { const q = bar(i, Math.min(Math.max(t, a), P)).p, el = Math.atan2(q[1] - Y - 0.105, 0.03 - q[0]) * 180 / Math.PI;
      p.huvud -= f * Math.max(-9, Math.min(22, 0.6 * el)); rot += f * Math.max(-2, Math.min(5, 0.12 * el)); }
    trampa(a, P - 0.5, 0.6);
    const an = bump(P - 0.5, P + 0.05, t, 0.2); sy -= 0.06 * an; p.vinge -= 16 * an; p.nabb = Math.max(p.nabb, 0.6 * an);
    [[0.06], [0.06, 0.52], [0.06, 0.52, 1.05, 1.55]][i].forEach(o => hopp(P + o, [0.026, 0.028, 0.03][i]));
    glad(P + 0.02, P + [0.95, 1.2, 2.15][i]); gladOga(P + 0.05, P + [0.8, 1.1, 2.15][i]);
    if (i === 2) p.vinge -= 8 * bump(P + 0.5, P + 2.1, t, 0.3) * (1 - Math.cos(T * 1.9 * (t - P - 0.02)));
    if (i < 2) trampa(P + [0.6, 1.05][i], P + 1.5, 0.8);
    kv(S(N) + [2.7, 2.8, 2.8][i]); if (i === 2) kv(S(N) + 3.15, 0.3);
  });
  if (t >= NASA - 0.5) {
    const nyfiken = bump(NASA - 0.5, NASA + 0.6, t, 0.3);
    p.huvud += 9 * nyfiken;
    p.vinge -= 7 * nyfiken;
    trampa(NASA - 1.0, NASA + 0.1, 1); trampa(MUMS + 1.1, S('32') + 0.2, 0.8);
    // tuggar med hela kroppen, sväljer (huvudet upp), skuttar glatt två gånger
    sy += 0.035 * bump(NASA + 1.1, NASA + 2.2, t, 0.15) * Math.sin(T * 2.6 * (t - NASA));
    p.huvud -= 13 * bump(NASA + 2.15, NASA + 2.7, t, 0.2); sy += 0.05 * bump(NASA + 2.15, NASA + 2.7, t, 0.2);
    hopp(NASA + 2.75, 0.03); hopp(NASA + 3.2, 0.024); gladOga(NASA + 2.1, NASA + 3.9);
    // rad 31: följer grodans bär upp med blicken, gapar med i munnen och jublar på "mums"
    const folj = bump(TILLG - 0.5, MUMS + 0.1, t, 0.4);
    p.huvud -= 15 * folj; rot += 3.5 * folj; p.vinge -= 8 * folj; sy += 0.03 * folj;
    p.nabb = Math.max(p.nabb, 0.75 * bump(TILLG + 0.45, MUMS + 0.1, t, 0.25));
    hopp(MUMS + 0.15, 0.032); hopp(MUMS + 0.6, 0.026); glad(MUMS + 0.1, MUMS + 1.3); gladOga(MUMS + 0.1, MUMS + 1.5);
    // rad 32: lägger huvudet på sned mot bäret till barnet, ett litet skutt när det kommer fram
    rot -= 3 * bump(DIG[0] + 0.1, DIG[1], t, 0.5); hopp(DIG[1] + 0.25, 0.022); gladOga(DIG[1] + 0.2, DIG[1] + 1.6);
    // Tugga, följ sedan sista bäret med blicken och svara på sitt hej då.
    [NASA + 1.15, NASA + 1.55, NASA + 1.95].forEach(a => kv(a, 0.3));
    p.huvud += 7 * bump(DIG[0], DIG[1] + 0.2, t, 0.5);
    glad(DIG[1] + 0.2, S('33') + 0.5);
    // rad 33: tittar upp mot solen med grodan; rad 37: tittar på grodan när den lägger sig
    p.huvud -= 10 * bump(S('33') + 0.4, S('34'), t, 0.5); p.huvud += 6 * bump(LAGG + 0.5, S('38'), t, 0.6);
  }
  // åt grodan (Sanna 30/11): höger i dammen, vänster i land. Hen vänder i ett litet skutt, högst upp i skuttet, aldrig ett snurr
  for (const v of VAND.slice(1)) y += 0.035 * Math.sin(Math.PI * k01((t - v + 0.2) / 0.4));
  const ri = VAND.filter(v => t >= v).length % 2 ? -1 : 1;
  return { x, y, z, sim, sy, rot: rot * ri, p, ri, syns: t > S('15') + 0.2 };
}

// ---- strået och bären ----
const STRA_NER = [DIG[1] + 0.25, S('33') + 0.9];
const STRA_MARK = [BORT[0] + 0.13, Y + 0.012, BORT[1] + 0.12];
const straL = t => { const s = [plats(t)[0] + 0.15, Y + 0.16, plats(t)[1] + 0.012], g = { p: s, r: Math.PI / 2 - 0.06, k: 1 }, q = { p: [STRAPOS[0], Y + 0.1 + 0.004 * Math.sin(t * 3), STRAPOS[1]], r: 0.1 + 0.03 * Math.sin(t * 2.2), k: 1 };
  if (t < STRA_TA[0]) return t < STRA_KLAR ? { p: [STRAPOS[0], Y + 0.06, STRAPOS[1]], r: 0, k: 1 } : { ...q, r: lerp(0, q.r, mjuk((t - STRA_KLAR) / 0.5)), p: [q.p[0], lerp(Y + 0.06, q.p[1], mjuk((t - STRA_KLAR) / 0.5)), q.p[2]] };
  const u = mjuk((t - STRA_TA[0]) / (STRA_TA[1] - STRA_TA[0])); if (u < 1) return { p: bage(q.p, g.p, 0.06, u), r: lerp(q.r, g.r, u), k: 1 };
  // Lägg stråets topp vid näbben innan ankungen tar bäret.
  const ge = bump(S('30') + 0.05, NASA + 2.0, t, 0.6);
  g.p = mix3(g.p, [-0.105, Y + 0.103, 0.604], ge);
  g.r = lerp(g.r, -0.06, ge);
  if (t >= S('32')) {
    const e = mjuk((t - DIG[0]) / (DIG[1] - DIG[0])), ner = mjuk((t - STRA_NER[0]) / (STRA_NER[1] - STRA_NER[0]));
    const fram = mix3(g.p, [BORT[0] + 0.158, Y + 0.185, BORT[1] + 0.07], e);
    return { p: bage(fram, STRA_MARK, 0.025, ner), r: lerp(lerp(g.r, Math.PI / 2 - 0.2, e) + 0.02 * Math.sin(t * 2.4) * e, 0.06, ner), k: lerp(1 + 0.35 * e, 1, ner) };
  }
  return g; };
const paStra = (st, d) => [st.p[0] + Math.cos(st.r) * d * st.k, st.p[1] + Math.sin(st.r) * d * st.k, st.p[2] + 0.003], SLOT = i => -0.005 + i * 0.042;
const HANDB = (i, t) => [plats(t)[0] - 0.145 - 0.018 * (i - 1), Y + 0.14 + 0.004 * (i === 1), BORT[1] + 0.002 + i * 0.002], GRAS = [[-0.52, 0.62], [-0.47, 0.68], [-0.4, 0.65]].map(([x, z]) => [x, Y + U.BH * 0.46, z]);
const VAGA = (a, b) => new THREE.CatmullRomCurve3([a, [b[0] - 0.014, b[1] + 0.012, b[2] + 0.003], [b[0] - 0.006, b[1] + 0.006, b[2] + 0.002], b].map(p => v3(...p)), false, 'centripetal');   // runt näbben, inte över ögat
const VAG = (a, b) => new THREE.CatmullRomCurve3([a, [-0.24, Y + 0.075, 0.72], [-0.14, Y + 0.12, 0.64], [b[0] + 0.02, b[1] + 0.04, b[2] + 0.02], b].map(p => v3(...p)), false, 'centripetal');   // framför fötterna och upp, aldrig över ansiktet
function nabbP(A) {
  const a = A.p.huvud * Math.PI / 180, dx = 770 - 598, dy = 350 + 10 * A.p.nabb - 458;
  const x = (598 + dx * Math.cos(a) - dy * Math.sin(a) - 512) * U.AE * A.ri;
  const y = (930 - 458 - dx * Math.sin(a) - dy * Math.cos(a)) * U.AE, r = A.rot * Math.PI / 180;
  return [A.x + x * Math.cos(r) - y * Math.sin(r), Y + A.y + x * Math.sin(r) + y * Math.cos(r), A.z + 0.004];
}
function bar(i, t) {   // { p, r, k }
  const pl = U.barPa(i), st = straL(t), P = PLOPP[i], N = ['29', '29b', '29c'][i], a = S(N) + 0.35;
  if (t < PLOCK[i]) return { p: pl, r: 0.03 * Math.sin(t * 2 + i), k: 1 + 0.22 * bump(MAL('24', 34) + O.bar[i], MAL('24', 34) + O.bar[i] + 0.5, t, 0.18) };
  if (t < RULL + 0.12 * i) return { p: bage(pl, HANDB(i, t), 0.07, mjuk((t - PLOCK[i]) / 0.55)), r: 0, k: 1 };
  if (t < a) { const u = k01((t - RULL - 0.12 * i) / 0.9), b = GRAS[i], p = bage(HANDB(i, t), b, 0.03, u); if (u > 0.75) p[1] = b[1] + 0.012 * Math.abs(Math.sin((u - 0.75) * 4 * Math.PI)); return { p, r: -(3 + i) * mjuk(u) + 0.2, k: 1 }; }
  const topp = paStra(st, 0.118); if (t < P - 0.42) { const u = mjuk((t - a) / (P - 0.42 - a)); return { p: VAG(GRAS[i], topp).getPointAt(u).toArray(), r: lerp(0.2 - 3 - i, 0, u) + (u < 1 ? 0 : 0), k: 1 }; }
  if (i === 2 && t >= NASA) { const A = anka(t), bk = nabbP(A), u = mjuk((t - NASA) / 0.8), at = mjuk((t - NASA - 1.0) / 0.5); return { p: VAGA(paStra(st, SLOT(2)), bk).getPointAt(u).toArray(), r: 0.4 * u, k: 1 - at }; }
  if (i === 1 && t >= TILLG) { const u = mjuk((t - TILLG) / (MUMS - 0.15 - TILLG)), mun = [MUN.x, MUN.y, groda.position.z + 0.02]; return { p: bage(paStra(st, SLOT(1)), mun, 0.04, u), r: -0.2 * u, k: 1 - mjuk((t - MUMS + 0.15) / 0.18) }; }
  if (i === 0 && t >= DIG[1]) {
    const start = paStra(straL(DIG[1]), SLOT(0) + 0.065), u = mjuk((t - DIG[1]) / 0.7);
    return { p: bage(start, [start[0] + 0.015, start[1] + 0.015, start[2] + 0.25], 0.025, u), r: 0, k: 1.35 * (1 - u) };
  }
  const d = lerp(0.118, SLOT(i), mjuk((t - P + 0.42) / 0.42)) + (i === 0 && t >= S('32') ? 0.065 * mjuk((t - S('32') - 0.2) / 0.8) : 0);
  return { p: paStra(st, d).map((x, k) => k === 2 ? x + 0.001 * i : x), r: st.r - Math.PI / 2, k: st.k * (1 + 0.1 * bump(P, P + 0.35, t, 0.12)) };
}

// ---- plask: droppar och ringar ----
const PLASKT = KAST.slice(0, 2).map((k, i) => [k.slapp + 0.95, [W1, W2][i]]);
function plask(t) { let h = ''; for (const [t0, p] of PLASKT) { const u = t - t0; if (u < 0 || u > 0.9) continue; const [cx, cy] = skarm(v3(p[0], Y + 0.01, p[2] + 0.03)), [ex] = skarm(v3(p[0] + 0.1, Y + 0.01, p[2] + 0.03)), e = ex - cx;
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 8), vv = e * (2.0 + 0.5 * Math.sin(i * 5.3)), x = cx + Math.cos(a) * (0.6 * e + vv * u * 0.55), y = cy + Math.sin(a) * vv * u * 1.5 + 3.6 * e * u * u, r = e * (0.1 + 0.05 * Math.sin(i * 2.1)) * (1 - mjuk((u - 0.5) / 0.4)); if (y < cy + 0.25 * e && r > 0.3) h += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#BFE3F7" stroke="#fff" stroke-width="${(e * 0.035).toFixed(1)}"/>`; } } return h; }
// luften ur bollen: små puffar efter munstycket i flykten
function luft(t) { if (t < FLYG[0] || t > FLYG[1] + 0.3) return ''; let h = ''; for (let i = 0; i < 7; i++) { const s = FLYG[0] + i * 0.4 * (FLYG[1] - FLYG[0]) / 3, u = (t - s) / 0.8; if (u < 0 || u > 1 || s > FLYG[1] - 0.5) continue; const b = boll(s); const [x, y] = skarm(v3(...b.p)); h += `<circle cx="${x.toFixed(1)}" cy="${(y - 24 * u).toFixed(1)}" r="${(10 + 20 * mjuk(u)).toFixed(1)}" fill="#fff" opacity="${(0.5 * (1 - u)).toFixed(2)}"/>`; } return h; }
function siffror(t) { let h = ''; ['29', '29b', '29c'].forEach((r, i) => { const t0 = MAL(r, 40 + i) + 0.15, t1 = i === 2 ? JUBEL - 0.02 : S(['29b', '29c'][i]) - 0.05; if (t < t0 - 0.4 || t > t1) return; const q = v3(BORT[0] + 0.3, Y + 0.235, BORT[1]), [x, y] = skarm(q), [, y2] = skarm(q.clone().add(v3(0, 0.085, 0))); h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3][i] }); }); return h; }

// Kontakter: flytta riggens raka arm som en del, mätt från tassens mitt.
// Alla lägen beräknas på nytt efter L.rita, också vid baklängessökning.
function handTill(n, punkt, k = 1) {
  if (k <= 0) return;
  const els = [...G.querySelectorAll('.' + n)], e = els[0], hand = n.startsWith('arm-r') ? window.HAND.r : window.HAND.l;
  // Projektera kontakten till figurens plan, så att djupskillnaden inte ger glapp i närbild.
  const z = punkt[2] ?? groda.position.z + 0.02, u = (groda.position.z - cam.position.z) / (z - cam.position.z);
  const x = lerp(cam.position.x, punkt[0], u), y = lerp(cam.position.y, punkt[1], u);
  const parent = e.parentNode.getCTM(), gp = new DOMPoint(512 + (x - groda.position.x) / FIG.ENHET, FOT - (y - groda.position.y) / FIG.ENHET);
  const mal = gp.matrixTransform(parent.inverse().multiply(G.getCTM()));
  const nu = new DOMPoint(...hand).matrixTransform(e.transform.baseVal.consolidate().matrix);
  els.forEach(a => a.setAttribute('transform', `translate(${(mal.x - nu.x) * k} ${(mal.y - nu.y) * k}) ${a.getAttribute('transform')}`));
}
// Greppet om bollen (Sanna 1/12 "polish hands so they dont fly around in the air"): den främre armen ligger hel från kroppen ut över
// bollens undersida, den bakre stöder bakifrån och bara tassen sticker fram vid kanten. Båda vrids hela, inga lösa tassar.
const HALLT = [[S('10'), LUFT - 0.45, 0.01], [S('14'), S('14b') + 0.05, 0.01]];   // i famnen räcker riggens egna armar: bollen ligger bakom dem
const G1 = Math.PI / 180;
// en punkt i världen → figurens px, sedd från kameran (så att djupskillnaden inte ger glapp i närbild)
function figPunkt(p, z) {
  const u = (groda.position.z - cam.position.z) / (z - cam.position.z), x = lerp(cam.position.x, p[0], u), y = lerp(cam.position.y, p[1], u);
  return new DOMPoint(512 + (x - groda.position.x) / FIG.ENHET, FOT - (y - groda.position.y) / FIG.ENHET).matrixTransform(G.querySelector('.arm-l').parentNode.getCTM().inverse().multiply(G.getCTM()));
}
// armen e vriden i ett stycke så att tassen ligger i H och armen pekar åt dir (grader, från tassen mot roten); k 0–1 från posens läge
function armT(e, H, dir, k) {
  const [rx, ry] = L.RIGG['arm-l'], [hx, hy] = window.HAND.l, M = e.transform.baseVal.consolidate().matrix, nh = new DOMPoint(hx, hy).matrixTransform(M), nr = new DOMPoint(rx, ry).matrixTransform(M);
  const n0 = Math.atan2(nr.y - nh.y, nr.x - nh.x); let d = dir * G1 - n0; d = Math.atan2(Math.sin(d), Math.cos(d));
  return `translate(${lerp(nh.x, H.x, k).toFixed(2)} ${lerp(nh.y, H.y, k).toFixed(2)}) rotate(${((n0 + d * k - Math.atan2(ry - hy, rx - hx)) / G1).toFixed(2)}) translate(${-hx} ${-hy})`;
}
function gripArm(H, dir, k) { const A = G.querySelector('.arm-l'); GRIP.k = k; GRIP.a = armT(A, H, dir, k); if (k > 0.01) A.setAttribute('opacity', 0); }
function grepp(t) {
  const h = HALLT.find(([a, b]) => t >= a && t < b + 0.4); GRIP.k = 0; if (!h) return;
  const k = mjuk((t - h[0]) / h[2]) * (1 - mjuk((t - h[1]) / 0.4)), b = boll(t), sy = b.typ === 'platt' ? 0.37 : b.sy ?? 1, r = b.d * 0.5;
  const pa = (v, m) => figPunkt([b.p[0] + r * m * Math.cos(v * G1), b.p[1] + r * m * sy * Math.sin(v * G1)], b.p[2]);
  const cx = figPunkt(b.p, b.p[2]).x, dir = cx > 190 ? lerp(70, 130, k01((cx - 190) / 90)) : lerp(12, 70, k01((cx - 40) / 150));
  gripArm(pa(lerp(-40, -66, k01((cx - 40) / 150)), 0.74), dir, k);
  const B = G.querySelector('.arm-l2'); B.setAttribute('transform', armT(B, pa(236, 1.1), -35, k)); if (k > 0.5) B.setAttribute('opacity', 1);
}
function kontakter(t, b, st) {
  grepp(t);
  // Tassen når varje bär innan det lämnar plantan, följer det in till famnen och håller under bären tills de rullar ut: hela armen
  // framför kroppen, som greppet om bollen, i en enda väg. Aldrig in på magen (bäret längst till höger sitter bakom kroppen).
  const pk = mjuk((t - PLOCK[0] + 0.45) / 0.35) * (1 - mjuk((t - RULL - 0.1) / 0.35));
  if (pk > 0) {
    const vila = HANDB(1, t), under = [vila[0] + 0.004, vila[1] - 0.016, vila[2]]; let q = t < PLOCK[0] ? U.barPa(0) : under;
    PLOCK.forEach((a, i) => { if (t >= a) { const u = mjuk((t - a) / 0.55); q = mix3(bar(i, t).p, under, u); const n = PLOCK[i + 1]; if (n && t > n - 0.35) q = mix3(q, U.barPa(i + 1), mjuk((t - n + 0.35) / 0.35)); } });
    const H = figPunkt([q[0] + 0.012, q[1] - 0.008], q[2]); H.x = Math.min(H.x, 205); gripArm(H, Math.atan2(560 - H.y, 330 - H.x) / G1, pk);
  }
  const hall = mjuk((t - STRA_TA[0]) / 0.45) * (1 - mjuk((t - STRA_NER[0] - 0.55) / 0.6));
  if (hall > 0) handTill('arm-r', paStra(st, -0.065), hall);
}

// ---- grodan ligger (Sannas regel: sover = blundar och ligger på sidan) ----
function ligg(f, p) {
  const a = p.ligg || 0; if (!a) return;
  const [cx, cy, rx, ry] = L.kroppTal('lagga').kropp, sx = 1 + (p.bred || 0), sy = f.strack + p.strack, r = a * Math.PI / 180, e = G.querySelector('.figuren');
  const my = cy - (sy - 1) * (L.FOTTER - cy) + (p.sank || 0), dy = ry * sy - Math.hypot(rx * sx * Math.sin(r), ry * sy * Math.cos(r)) + LIGG_NER * Math.abs(Math.sin(r));
  e.setAttribute('transform', `translate(0 ${dy.toFixed(2)}) rotate(${a.toFixed(2)} ${cx + (p.x || 0)} ${(my + (p.lyft || 0)).toFixed(2)}) ${e.getAttribute('transform') || ''}`);
}
const LIGG_NER = 0;

// ---- en bildruta ----
async function bildruta(t) {
  FALL.parm(t); for (const k of ORDNING) stall(k, FALL.e(k, t));
  for (const k of U.MOLNEN) k.m.position.x = k.x + 0.05 * Math.sin(t * 0.25 + k.i * 2);
  U.SOLEN.rotation.z = 0.03 * Math.sin(t * 0.9);
  // vassen vajar (mer när något rör sig i den), bladen efter bollen, näckrosen
  U.VASSEN.forEach((k, i) => k.m.rotation.z = 0.015 * Math.sin(t * 1.3 + i) + 0.05 * bump(S('15') + 0.2, S('15') + 2.6, t, 0.4) * Math.sin(t * 7 + i));
  const PR = bump(KAST[2].slapp + 1.6, KAST[2].slapp + 2.6, t, 0.2) + 0.7 * bump(S('23') + 2.5, S('23') + 3.5, t, 0.3) + 1.2 * bump(ORD.planta - 0.2, ORD.planta + 1.2, t, 0.25); U.PL_K.m.rotation.z = 0.012 * Math.sin(t * 1.7) + 0.05 * PR * Math.sin(t * 9);
  // grodan
  const g = plats(t), [f, p, kors] = grodan(t), vis = t >= S('04') - 0.05;
  groda.position.set(g[0], FIG.y, g[1]); vik(FIG, FALL.e(FIG, t, 1)); groda.visible = vis; stangsida(t >= STANG);
  L.rita(G, f, p); puffa(puffK(t)); ligg(f, p);
  if (kors > 0.02) [...G.querySelectorAll('.oga')].forEach((o, i) => o.setAttribute('transform', o.getAttribute('transform').replace(/translate\(([-\d.]+) ([-\d.]+)\)/, (_, x, y) => `translate(${+x + kors * (i ? -11 : 11)} ${+y - 13 * kors})`)));
  MUN = munnen();
  const b = boll(t), st = straL(t);
  kontakter(t, b, st);
  if (vis) await FIG.textur(t);
  await handTextur(t);
  // bollen
  U.stallBoll(t >= S('08') + 0.58 ? b : {});
  const be = FALL.e(BOLLK, t, 1), br = b.d * 0.47; U.boll.rotation.x = Math.PI / 2 * (1 - be);   // viks framåt som ett kort, kring foten
  if (be < 1) { const a = U.boll.rotation.x; U.boll.position.y = Y + 0.006 * (1 - be) + br * Math.cos(a); U.boll.position.z = b.p[2] + br * Math.sin(a); }
  const iv = Math.hypot((b.p[0] - DAMM.x) / DAMM.rx, (b.p[2] - DAMM.z) / DAMM.rz), hh = b.p[1] - Y - b.d * 0.47 * (b.typ === 'platt' ? 0.37 : b.sy ?? 1), vat = U.boll.visible && iv < 0.95 && b.p[1] < Y + b.d * 0.5;
  U.ring(0, b.p[0], b.p[2], vat ? b.d * 0.95 * (1 + 0.05 * Math.sin(t * 3)) : 0);
  U.bollSkugga.visible = U.boll.visible && iv > 1 && hh < 0.12 && be > 0.9; U.bollSkugga.position.set(b.p[0], Y + 0.001, b.p[2] + 0.004); U.bollSkugga.scale.setScalar(b.d * 0.95 * (1 - 3 * Math.max(0, hh)));
  // ankungen
  const A = anka(t); U.anka.visible = A.syns; const ae = FALL.e(ANKK, t, 1);
  U.anka.position.set(A.x, Y + lerp(ANKK.hog, A.y, ae), A.z); U.anka.rotation.set(Math.PI / 2 * (1 - ae), 0, A.rot * Math.PI / 180 * ae); U.anka.scale.set(A.ri, A.sy, 1);
  if (U.anka.visible) await U.ritaAnka({ ...A.p, vatten: A.sim }); U.ring(1, A.x - 0.012 * A.ri, A.z, U.anka.visible && A.sim ? 0.115 * (1 + 0.05 * Math.sin(t * 3 + 1)) : 0);
  // strået, bären
  U.STRA.visible = t >= STRA_KLAR - 0.05; U.STRA.position.set(...st.p); U.STRA.rotation.z = st.r; U.STRA.scale.setScalar(st.k);
  const barUpp = reser((t - OPPNA - 1.5) / 0.4); U.BAREN.forEach((m, i) => { const q = bar(i, t), k = q.k * (t < OPPNA + 2.2 ? Math.max(0, barUpp) : 1); m.visible = k > 0.02 && t > OPPNA + 1.5 && t < S('33'); m.position.set(...q.p); m.rotation.z = q.r; m.scale.setScalar(k); });
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = plask(t) + luft(t) + KR.rita(t) + siffror(t);
  U.BAREN.forEach((m, i) => ov += glimt(t, MAL('24', 34) + O.bar[i], v3(...U.barPa(i)).add(v3(0, 0.02, 0.02)), 70));
  PLOPP.forEach((P, i) => ov += glimt(t, P, v3(...paStra(st, SLOT(i))), 60));
  ov += glimt(t, MAL('22', 32) + 0.3, v3(...GOM).add(v3(0, 0.06, 0.02)), 110) + glimt(t, ORD.boll + 0.15, v3(...VILA).add(v3(0, 0.04, 0.02)), 120) + glimt(t, ORD.planta + 0.1, v3(PLANTA[0], Y + 0.14, PLANTA[1]), 120) + glimt(t, MAL('33', 46) + O.dag, v3(DAMM.x + 0.1, Y + 0.02, DAMM.z), 150) + glimt(t, DIG[1], v3(...paStra(st, 0.06)), 100);
  $('ov').innerHTML = ov; DOF.komp.render();
}

// ---- kameran ----
satt(PARM[1]); scen.updateMatrixWorld(true);
// bara i ?short (stående): [filmtid, x (andel av 16:9-bredden i mitten), bak, upp]
const SIKTE = [[55.8, 0.585, 1.4], [68.99, 0.585, 1.4], [69.05, 0.525, 1.35], [75.8, 0.525, 1.35], [75.85, 0.587, 1.75, -0.08], [77.2, 0.587, 1.75, -0.08], [78.2, 0.5, 2.1, -0.1], [79.4, 0.5, 2.1, -0.1], [80.5, 0.587, 1.75, -0.08], [81.87, 0.587, 1.75, -0.08], [81.92, 0.51, 1.3], [88.3, 0.51, 1.3],
  [101, 0.38, 1.4], [106.3, 0.38, 1.4], [108, 0.46, 1.4], [109.7, 0.46, 1.4], [109.75, 0.545, 2.25, -0.13], [114, 0.545, 2.25, -0.13], [117, 0.62, 1.85, -0.06], [125.7, 0.62, 1.85, -0.06],
  [196, 0.5, 2.2, -0.16], [198, 0.54, 2.3, -0.1], [206.57, 0.552, 2.3, -0.1], [206.62, 0.55, 1.4], [208.04, 0.55, 1.4], [208.1, 0.54, 2.1, -0.09], [209.74, 0.54, 2.1, -0.09], [209.8, 0.47, 1.9], [212.77, 0.47, 1.9], [212.83, 0.54, 2.1, -0.09], [217.27, 0.54, 2.1, -0.09], [217.33, 0.59, 2.2, -0.09], [223, 0.59, 2.2, -0.09]];
const KAM = kamera(cam, VY, { fovGlid: true, sikte: SIKTE, blur: n => /nara|planta|vass|dig/.test(n) ? 0.005 : /halv|boll|anka|stra|ge|hejda/.test(n) ? 0.004 : 0.002 }), { vy, glid } = KAM;
// glidningar [start i raden, längd]; resten är klipp
const GLID = { '03': [0.1, 1.8], '05': [0, 1.2], '11': [0, 1.0], '13': [0, 1.0], '14b': [0.1, 1.0], '20': [0, 1.0], '23': [0.1, 2.9], '24': [0.1, 1.0], '29': [0.1, 1.0], '33': [0, 1.6] };
let forra = '';
for (const r of RAD) {
  const namn = r.st.vy, pl = r.st.fig?.p ?? HEM, g = v3(pl[0], SIDA, pl[1]), key = namn + (VY[namn]?.length ? pl : '');
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.9, 'in'); forra = 'in'; continue; }
  if (r.id === '02') continue;
  if (r.id === '18b') { vy(r.s, 'anka', g); glid(PUTT[0] + 0.75, 1.1, 'lek', g); forra = 'lek'; continue; }
  if (r.id === '16') { vy(r.s, 'vass', g); vy(r.s + 3.25, 'lek', g); forra = 'lek'; continue; }
  if (r.id === '30') { vy(r.s, 'ge', g); vy(NASA + 1.0, 'ankanara', g); vy(S('31'), 'ge', g); forra = 'ge' + pl; continue; }
  if (r.id === '29c') { vy(JUBEL, 'ankanara', g); continue; }
  if (r.id === '31') continue;
  if (r.id === '38') { KAM.slutet(r.s, insida); continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g);
}

// ---- ljudet ----
// EN: grodans engelska tagningar (groda-*-en, gjorda för 062) är starkare än de svenska; skalas till samma LUFS (mätt 4/12: hej +5,0 dB, hejda +3,7, förtjust +4,1, nyfiken +1,5)
const VOL_EN = { 'groda-hej-en': 0.56, 'groda-hejda-en': 0.65, 'groda-fortjust-en': 0.62, 'groda-nyfiken-en': 0.84 , 'groda-hej-de': 0.22, 'groda-hejda-de': 0.3 };   // de: tyska Hallo!/Tschüss! (DE_FIL), samma LUFS som de svenska (2026-12-15: +13,1 och +10,4 dB)
const VOL = f => /groda-/.test(f) ? 2.6 * (VOL_EN[f.split('/')[0]] ?? 1) : /kvack|fniss/.test(f) ? 1.4 : /(glitter|tindra|glimt)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /(pop|swoosh|landa-mjuk|plupp|plopp)/.test(f) ? 0.7 : /plask/.test(f) ? 0.55 : 1.0;
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => l[0]) })) }, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT });
