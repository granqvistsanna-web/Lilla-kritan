// 090 rörelseprov: leoparden lastar gammalt hö med högaffeln i släpet, två gånger (rad 14, "Lyft, lyft … i släpet!").
// Stallet, höet och släpet ur ../../grind2/boken.js, leoparden är v2-riggen i bondgårdskläderna som i 080 (kopierat därifrån).
// Gaffeln hålls med båda tassarna framför kroppen (Sanna 2026-12-17: "hold gaffel 2 hands", "gafel in front of body"): den ligger i riggen
// mellan kroppen och framarmarna, så att tassarna ligger på skaftet. Högen står framför leoparden, så pinnarna går in bakom dess framkant.
//   node produktion/three-rum/render.mjs avsnitt/090-leoparden-stadar-stallet-i-boken/prov/gaffel [tider …]
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, bild, lad, scenen, stall, vik, ljuset, djupskarpa, BONDGARD, figurKort, renaOgon, urklipp, djup, skugga, paZ } from '/produktion/three-rum/popupbok/uppslag.js';
import { P, RQ, KORT as KORTMAPP, byggUppslaget, fotSank } from '/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/storyboard/uppslaget.js';

const PI = Math.PI, GR = PI / 180;
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen), { kort } = U;
U.satt(2);
const K = (m, h, x, z, o = {}) => { const k = kort(m, h, x, z, { y: SIDA - (o.sank ?? fotSank(m.image)) * h, ...o }); stall(k, 1); return k; };
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };
const flytta = (k, dx, dz = 0) => { k.m.position.x += dx; k.m.position.z += dz; if (k.flik) { k.flik.position.x += dx; k.flik.position.z += dz; } k.x += dx; };

// ---- stallet som i grind 2 (uppslag 4, halvdörrarna, djuren i dörrhålen) ----
for (const [n, ks] of Object.entries(U.UPP)) { for (const k of ks) +n === 4 ? stall(k, 1) : syns(k, 0); for (const m of ks.plattor || []) m.visible = false; }
for (const k of U.BAK) stall(k, 1);
syns(U.UPP[4][7], 0);
for (const k of [U.STALL_1, U.STALLKONT.kontur, U.STALLKONT.detalj, U.LAD_1, U.LAD_2, U.KOJA, ...Object.values(U.LUCKOR), U.STALL_4, U.STALLOPPEN1,
  ...Object.values(U.DORR1), U.ASNAHUVUD, ...Object.values(U.FIG), U.PINNE, U.PINNKONTUR, U.STANK]) syns(k, 0);
const DX = 0.17; stall(U.STALLOPPEN, 1); flytta(U.STALLOPPEN, DX); for (const k of Object.values(U.DORR)) { stall(k, 1); flytta(k, DX); }
syns(U.DORR.vo, 0); syns(U.DORR.ho, 0);
const SX = -0.62 + DX, SZ = -0.32, SH = 0.75, SB = SH * 1123 / 765;
const sx = px => SX - SB / 2 + px / 1123 * SB, sy = py => (765 - py) / 765 * SH;
const VDX = sx(325), HDX = sx(800), SKARV = sy(520);
async function huvud(n, bx, by) { const i = await bild(KORTMAPP + n + '.png'), c = duk(Math.round(i.width * bx), Math.round(i.height * by)); c.getContext('2d').drawImage(i, 0, 0); return tex(c); }
const HAST = K(await huvud('hast', 0.47, 0.6), 0.27, VDX + 0.01, SZ + 0.003, { y: SIDA + SKARV - 0.07, flik: false });
const ASNA = K(await huvud('asna', 0.52, 0.66), 0.28, HDX - 0.01, SZ + 0.003, { y: SIDA + SKARV - 0.08, flik: false });
const TRAG = await lad(P + 'trag.png'); for (const x of [VDX, HDX]) K(TRAG, 0.1, x, SZ + 0.09);

// ---- det gamla höet (hostack.png gråad, som ho() i grind 2) ----
async function ho(platt) { const i = await bild(P + 'hostack.png'), c = duk(i.width, Math.round(i.height * platt)), q = c.getContext('2d');
  q.filter = 'saturate(0.22) brightness(0.86) sepia(0.12)'; q.drawImage(i, 0, 0, i.width, c.height); return tex(c); }
const GAMMALT = await ho(0.55);
const HX = -0.145, HZ = 0.005, HOG = K(GAMMALT, 0.13, HX, HZ, { sank: 0.02 });

// ---- släpet och traktorn, till höger om leoparden på samma djup ----
const SLX = 0.37, SLZ = -0.03, SLH = 0.17;
const SLAP = K(await lad(RQ + 'slap-rott/cut/slap.png'), SLH, SLX, SLZ);
const T = '/assets/rekvisita/traktor-gron-v2/cut/', TH = 0.5, TX = SLX + 0.43, TZ = SLZ + 0.004;
for (const f of ['traktor-bak.png', 'traktor-fram.png']) { const k = kort(tex(await bild(T + f)), TH, TX, TZ + (f === 'traktor-fram.png' ? 0.006 : 0), { y: SIDA - 0.08 * TH, flik: f === 'traktor-bak.png' }); stall(k, 1); }
// lassen i släpet: nivå 1 efter första lasset, 2 efter andra (inne i släpet, bakom framkanten)
const SLAPHO = [0.08, 0.11].map((h, i) => K(GAMMALT, h, SLX - 0.02 + 0.015 * i, SLZ - 0.003, { y: SIDA + 0.132, flik: false }));

// ---- leoparden: v2-riggen i bondgårdskläderna (080) ----
const L = await v2rigg('leoparden-lova'), FOT = L.FOTTER || 922, G = L.figur(512, FOT, 1, $('figurer'));
{ const KL = '/assets/karaktarer/leoparden-lova/klader/lova-klader-lager.png', RO = { l: [380, 486], r: [555, 656] }, BX = 834;
  const hal = ['l', 'r'].map(n => `M${RO[n][0]} ${BX} H${RO[n][1]} V1024 H${RO[n][0]} Z`).join(' ');
  G.querySelector('.mage').insertAdjacentHTML('afterend', `<g class="klader"><clipPath id="kl-topp" clipPathUnits="userSpaceOnUse"><path clip-rule="evenodd" d="M0 0 H1024 V1024 H0 Z ${hal}"/></clipPath>
    <image href="${KL}" width="1024" height="1024" clip-path="url(#kl-topp)"/></g>`);
  G.querySelector('.kropp').insertAdjacentHTML('beforebegin', ['l', 'r'].map(n => `<g class="byxben-${n}"><clipPath id="bx-${n}" clipPathUnits="userSpaceOnUse">
    <rect x="${RO[n][0]}" y="790" width="${RO[n][1] - RO[n][0]}" height="234"/></clipPath><image href="${KL}" width="1024" height="1024" clip-path="url(#bx-${n})"/></g>`).join('')); }
// högaffeln i riggen, mellan kroppen och framarmarna: framför kroppen, under tassarna. Greppen i skaftets ändar: nedre (px 317, 1045, vid pinnarna) och övre (px 317, 300, vid knoppen), så att tassarna når från axlarna
const GAFU = RQ + 'hogaffel/cut/hogaffel.png', GFX = 317, GFY = 1045, GUPP = 300, GSK = 0.26 / (0.335 / (FOT - 104)) / 1868;   // gaffelns px → riggens px (0,26 hög i världen)
{ const inre = G.querySelector(':scope > g'), fa = [...inre.querySelectorAll(':scope > .arm-l, :scope > .arm-r')][2] || inre.querySelector(':scope > .kropp').nextElementSibling;
  fa.insertAdjacentHTML('beforebegin', `<g class="gaffel"><image href="${GAFU}" width="634" height="1868"/></g>`); }
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 104, hojd: 0.335 }), { m: leo, BL } = FIG;
const A = L.ARMROR, B = n => L.blanda('neutral', n, 1), POSE = () => ({ ...L.POSE0, armar: [0, 0], fram: [0, 0], oron: [0, 0] });
function ritaLeo(f, p) { L.rita(G, f, p); for (const n of ['l', 'r']) G.querySelector('.byxben-' + n).setAttribute('transform', G.querySelector('.leg-' + n).getAttribute('transform') || ''); }
const LX = 0.04, LZ = -0.025;
vik(FIG, 1);

// ---- gaffeln och tassarna: gaffelns läge (nedre greppet gx, gy i riggens px, pinnarnas riktning i grader, y upp) styr allt;
// vänster tass på nedre greppet, höger på övre. Armarna är riggens raka målade armar (framkopiorna), vridna från axeln mot greppet
// och flyttade så att tassen ligger på skaftet.
const INRE = G.querySelector(':scope > g'), GIMG = G.querySelector('.gaffel image');
function gaffelOchTassar(gx, gy, deg) {
  const th = deg * GR, d = [Math.cos(th), -Math.sin(th)], a = Math.atan2(d[1], d[0]) * 180 / PI - 90, k = (GFY - GUPP) * GSK;
  GIMG.setAttribute('transform', `translate(${gx} ${gy}) rotate(${a}) scale(${GSK}) translate(${-GFX} ${-GFY})`);
  for (const [n, T] of [['l', [gx, gy]], ['r', [gx - k * d[0], gy - k * d[1]]]]) {
    const g = A.geo(n), H = L.HAND[n], v = (Math.atan2(T[1] - g.py, T[0] - g.px) - Math.atan2(H[1] - g.py, H[0] - g.px)) * 180 / PI;
    const c = Math.cos(v * GR), s_ = Math.sin(v * GR), hx = g.px + c * (H[0] - g.px) - s_ * (H[1] - g.py), hy = g.py + s_ * (H[0] - g.px) + c * (H[1] - g.py);
    INRE.querySelectorAll(':scope > .arm-' + n).forEach(e => e.setAttribute('transform', `translate(${T[0] - hx} ${T[1] - hy}) rotate(${v} ${g.px} ${g.py})`)); }
}
const gaffelV = (x, y) => { const q = new DOMPoint(x, y).matrixTransform($('figurer').getScreenCTM().inverse().multiply(GIMG.getScreenCTM())); return FIG.fig2varld([q.x, q.y], leo.position); };
// lasset på gaffeln och i luften: samma grå hö, origo i mitten
const LASSH = 0.062, LASS = (() => { const w = LASSH * GAMMALT.image.width / GAMMALT.image.height, g = new THREE.PlaneGeometry(w, LASSH);
  const m = skugga(new THREE.Mesh(g, urklipp(GAMMALT))); m.customDepthMaterial = djup(GAMMALT); m.name = 'lasset'; scen.add(m); return m; })();

// ---- tidslinjen: två lass, a = när gaffeln börjar gå ner i högen ----
const LAST = [0.8, 4.7], DURATION = 9.3;
const SLAPP = 2.15, LANDA = 2.85;   // från a: lasset lämnar gaffeln (på "i släpet") och landar i släpet
// nyckelvärden per lass [tid från a, värde]; mellan lassen och före första står allt på första värdet
const NYCKLAR = {
  vinkel: [[0, -160], [0.55, -152], [0.75, -152], [1.15, -180], [1.3, -178], [1.65, -212], [2.0, -228], [2.25, -242], [2.8, -236], [3.6, -160]],   // pinnarnas riktning (grader, y upp)
  gx: [[0, 390], [0.55, 395], [0.75, 395], [1.15, 385], [1.3, 385], [1.65, 390], [2.0, 405], [2.25, 420], [2.8, 415], [3.6, 390]],   // nedre greppet i riggens px
  gy: [[0, 680], [0.55, 735], [0.75, 735], [1.15, 640], [1.3, 648], [1.65, 545], [2.0, 505], [2.25, 470], [2.8, 490], [3.6, 680]],
  rikt: [[0, -0.35], [0.5, -0.45], [1.3, -0.3], [1.65, -0.15], [2.0, -0.05], [2.35, 0.55], [2.95, 0.55], [3.5, -0.35]],
  sank: [[0, 0], [0.5, 8], [0.75, 8], [1.1, 0]],
  boj: [[0, 0], [0.5, -5], [0.8, -4], [1.25, 1], [2.1, 3], [2.4, 4], [3.3, 0]],
  tittX: [[0, -9], [0.5, -11], [1.2, -10], [1.7, -6], [2.1, 6], [2.4, 11], [3.0, 11], [3.4, -9]],
  tittY: [[0, 5], [0.45, 9], [0.8, 8], [1.3, -3], [1.7, -6], [2.1, -7], [2.5, -4], [2.85, 4], [3.4, 5]],
};
const SPAR = Object.fromEntries(Object.entries(NYCKLAR).map(([n, ks]) => [n, LAST.flatMap(a => ks.map(([d, v]) => [a + d, v]))]));
const spar = (n, t) => { const s = SPAR[n]; if (t <= s[0][0]) return s[0][1]; for (let i = 1; i < s.length; i++) if (t < s[i][0]) { const [t0, v0] = s[i - 1], [t1, v1] = s[i]; return lerp(v0, v1, mjuk((t - t0) / (t1 - t0))); } return s.at(-1)[1]; };
const lassNr = t => LAST.findLastIndex(a => t >= a);
const hoppY = t => LAST.reduce((y, a) => y + 0.018 * Math.sin(PI * k01((t - a - LANDA - 0.05) / 0.4)), 0);

function leoparden(t) {
  let f = B('glad'), p = POSE(); [f, p] = L.vila(f, p, t);
  p = { ...p, fram: [1, 1], hand: 0, oron: p.oron || [0, 0] };   // båda armarna framför kroppen (gaffelOchTassar sätter dem)
  const min = (n, k) => { f = L.blanda(f, n, /jatteglad|sover/.test(n) ? mjuk(k * 2 - 0.5) : k); };
  const lyft = LAST.reduce((m, a) => Math.max(m, bump(a + 0.95, a + 1.25, t, 0.12), bump(a + 1.4, a + 1.75, t, 0.12)), 0);   // "lyft, lyft": två tag
  p = { ...p, rikt: spar('rikt', t), sank: spar('sank', t), boj: spar('boj', t), strack: (p.strack || 0) + 0.04 * lyft, luta: (p.luta || 0) + 1.0 * Math.sin(t * 2 * PI / 2.6) };
  f = { ...f, titt: [spar('tittX', t), spar('tittY', t)] };
  for (const a of LAST) { min('nyfiken', 0.5 * bump(a - 0.2, a + 1.0, t, 0.3)); min('jatteglad', bump(a + LANDA, a + LANDA + 0.9, t, 0.15)); }
  const sk = v => +(v > 0.5); if (f.glad != null) f = { ...f, glad: Array.isArray(f.glad) ? f.glad.map(sk) : sk(f.glad) };
  return [renaOgon(BL, f, t), p];
}

// ---- kameran: en halvbild med högen, leoparden och släpet, svag push in ----
const VY0 = [v3(0.07, 0.37, 1.0), v3(0.07, 0.27, -0.04)], VY1 = [v3(0.07, 0.365, 0.95), v3(0.07, 0.27, -0.04)];
ljuset(scen, BONDGARD); const DOF = djupskarpa(SC);
window.FEL = [];

async function bildruta(t) {
  const u = mjuk(t / DURATION); cam.position.lerpVectors(VY0[0], VY1[0], u); cam.fov = 31; cam.updateProjectionMatrix(); const mal = VY0[1].clone(); cam.lookAt(mal);
  leo.position.set(LX, FIG.y + hoppY(t), LZ);
  const rita = tt => { const [f, p] = leoparden(tt); ritaLeo(f, p); gaffelOchTassar(spar('gx', tt), spar('gy', tt), spar('vinkel', tt)); };
  const n = lassNr(t), a = n < 0 ? -9 : LAST[n], tl = t - a;
  // lasset sitter på pinnarna (gaffelns px 317, 1480), lite ovanför; släppläget räknas ur riggen ritad vid släpptiden
  const paPinnar = () => gaffelV(317, 1480).add(v3(0, 0.015, 0)).setZ(LZ + 0.012);
  let p0 = null; if (n >= 0 && tl >= SLAPP && tl < LANDA) { rita(a + SLAPP - 1e-3); p0 = paPinnar(); }
  rita(t);
  const spets = gaffelV(317, 1840); if (spets.y < SIDA + 0.004) console.error(`${t.toFixed(2)}: pinnarna under marken (${(spets.y - SIDA).toFixed(3)})`);
  // högen krymper när lasset tas
  HOG.m.scale.y = 1 - LAST.reduce((s, a2) => s + 0.17 * mjuk((t - a2 - 0.6) / 0.35), 0);
  // lasset: växer upp ur högen på gaffeln, sitter på pinnarna, lämnar gaffeln på "i släpet" och landar i släpet
  const paGaffel = n >= 0 && tl > 0.55 && tl < SLAPP, flyger = n >= 0 && tl >= SLAPP && tl < LANDA;
  LASS.visible = paGaffel || flyger;
  const lassRot = deg => (deg + 180) * 0.22 * GR;
  if (paGaffel) { LASS.position.copy(paPinnar()); LASS.rotation.z = lassRot(spar('vinkel', t)); LASS.scale.setScalar(lerp(0.45, 1, mjuk((tl - 0.55) / 0.45))); }
  if (flyger) { const ts = a + SLAPP - 1e-3, v0 = spar('vinkel', ts), lv = SLAPHO[n], p1 = v3(lv.m.position.x, SIDA + 0.132 + lv.h * 0.45, SLZ - 0.002);
    const w = k01((tl - SLAPP) / (LANDA - SLAPP)), e = w * (2 - w) * 0.35 + w * 0.65;   // fart ut från gaffeln, sedan jämnt ner
    LASS.position.lerpVectors(p0, p1, e); LASS.position.y += 0.1 * Math.sin(PI * e); LASS.position.z = lerp(p0.z, p1.z, mjuk(w));
    LASS.rotation.z = lerp(lassRot(v0), 0, mjuk(w)) - 0.25 * Math.sin(PI * w); LASS.scale.setScalar(lerp(1, lv.h / LASSH * 0.95, mjuk(w))); }
  // lassen i släpet: nivån för senast landade lasset, med en liten sättning när det landar
  SLAPHO.forEach((k, i) => { const land = LAST[i] + LANDA, s = t >= land && (i === SLAPHO.length - 1 || t < LAST[i + 1] + LANDA); syns(k, s);
    const q = Math.exp(-6 * (t - land)) * Math.sin(PI * k01((t - land) / 0.5)); k.m.scale.set(1 + 0.08 * q, 1 - 0.18 * q, 1); });
  await FIG.textur(t);
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
}

// ---- ljudet: prassel när gaffeln tar höet, duns när lasset landar ----
const EF = 'assets/ljud/effekter/';
window.LJUD = LAST.flatMap(a => [{ t: a + 0.5, fil: EF + 'prassel-gras/prassel-gras-1.m4a', vol: 0.8 }, { t: a + LANDA - 0.05, fil: EF + 'duns/duns-2.m4a', vol: 0.7 }]);
window.DURATION = DURATION;
window.seek = t => bildruta(t);
window.ready = window.seek(+(new URLSearchParams(location.search).get('t') || 0)).then(() => true);
