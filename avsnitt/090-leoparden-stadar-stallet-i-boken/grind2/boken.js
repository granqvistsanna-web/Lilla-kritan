// 090 grind 2: stillbilderna i Kritans bok (manus.md, prov P1–P3). Uppslaget är 076:s hage (uppslag 4) med stallet och dess
// halvdörrar: hästen och åsnan tittar ut genom de övre halvorna. Traktorn (traktor-gron-v2, bak/leoparden/fram) drar röda släpet.
// Det gamla höet är hostack.png gråad i kod, det nya är hostack.png och tragho.png. Djuren och leoparden är platta kort (076:s kort).
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, scenen, mat, stall, ljuset, djupskarpa, BONDGARD } from '/produktion/three-rum/popupbok/uppslag.js';
import { P, RQ, KORT as KORTMAPP, byggUppslaget, fotSank, teckning, LEOH } from '/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/storyboard/uppslaget.js';

const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen), { kort } = U;
U.satt(2);
const K = (m, h, x, z, o = {}) => { const k = kort(m, h, x, z, { y: SIDA - (o.sank ?? fotSank(m.image)) * h, ...o }); stall(k, 1); return k; };
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };
const flytta = (k, dx, dz = 0) => { k.m.position.x += dx; k.m.position.z += dz; if (k.flik) { k.flik.position.x += dx; k.flik.position.z += dz; } k.x += dx; };

// ---- bara hagen: uppslag 4 utan höstacken, stallet öppet med halvdörrarna ----
for (const [n, ks] of Object.entries(U.UPP)) { for (const k of ks) +n === 4 ? stall(k, 1) : syns(k, 0); for (const m of ks.plattor || []) m.visible = false; }
for (const k of U.BAK) stall(k, 1);
syns(U.UPP[4][7], 0);   // höstacken (den nya höet kommer först med höbalen)
for (const k of [U.STALL_1, U.STALLKONT.kontur, U.STALLKONT.detalj, U.LAD_1, U.LAD_2, U.KOJA, ...Object.values(U.LUCKOR), U.STALL_4, U.STALLOPPEN1,
  ...Object.values(U.DORR1), U.ASNAHUVUD, ...Object.values(U.FIG), U.PINNE, U.PINNKONTUR, U.STANK]) syns(k, 0);
const DX = 0.17; stall(U.STALLOPPEN, 1); flytta(U.STALLOPPEN, DX); for (const k of Object.values(U.DORR)) { stall(k, 1); flytta(k, DX); }
syns(U.DORR.vo, 0); syns(U.DORR.ho, 0);   // de övre halvdörrarna öppna
const SX = -0.62 + DX, SZ = -0.32, SH = 0.75, SB = SH * 1123 / 765;
const sx = px => SX - SB / 2 + px / 1123 * SB, sy = py => (765 - py) / 765 * SH;   // stallets px → världen
const VDX = sx(325), HDX = sx(800), SKARV = sy(520);

// ---- djurens huvuden i dörrhålen (ur 076:s kort: huvudet och halsen, resten bakom den nedre halvdörren) ----
async function huvud(n, bx, by) { const i = await bild(KORTMAPP + n + '.png'), c = duk(Math.round(i.width * bx), Math.round(i.height * by)); c.getContext('2d').drawImage(i, 0, 0); return tex(trim(c)); }
const HAST = K(await huvud('hast', 0.47, 0.6), 0.27, VDX + 0.01, SZ + 0.003, { y: SIDA + SKARV - 0.07, flik: false });
const ASNA = K(await huvud('asna', 0.52, 0.66), 0.28, HDX - 0.01, SZ + 0.003, { y: SIDA + SKARV - 0.08, flik: false });
const HASTY = HAST.m.position.y, ASNAY = ASNA.m.position.y;
const ASNASTRACK = K(ASNA.m.material.map, 0.28, HDX + 0.2, SZ + 0.2, { y: SIDA + SKARV - 0.1, flik: false });   // åsnan sträcker sig ut mot gaffeln

// ---- höet: gammalt (grått och platt) och nytt (guldgult) ----
async function ho(gammalt, platt = 1) { const i = await bild(P + 'hostack.png'), c = duk(i.width, Math.round(i.height * platt)), q = c.getContext('2d');
  if (gammalt) q.filter = 'saturate(0.22) brightness(0.86) sepia(0.12)'; q.drawImage(i, 0, 0, i.width, c.height); return tex(c); }
const GAMMALT = await ho(true, 0.55), NYTT = await ho(false, 0.8);
const HX = -0.2, HZ = -0.06;
const GHOG = K(GAMMALT, 0.13, HX, HZ, { sank: 0.02 });
const TRAG = await lad(P + 'trag.png'), TRAGHO = await lad(P + 'tragho.png');
const TRAGEN = [VDX, HDX].map(x => ({ tom: K(TRAG, 0.1, x, SZ + 0.09), full: K(TRAGHO, 0.13, x, SZ + 0.09) }));
const JMF = [K(GAMMALT, 0.13, -0.05, 0.25, { sank: 0.02 }), K(NYTT, 0.18, 0.17, 0.25, { sank: 0.02 })];   // P3: gammalt bredvid nytt

// ---- traktorn och släpet (leoparden mellan traktorns bak- och framlager) ----
const T = '/assets/rekvisita/traktor-gron-v2/cut/', TH = 0.5, TX = 0.66, TZ = 0.1;
const traktorKort = async f => { const k = kort(tex(await bild(T + f)), TH, TX, TZ, { y: SIDA - 0.08 * TH, flik: f === 'traktor-bak.png' }); stall(k, 1); return k; };
const TBAK = await traktorKort('traktor-bak.png'), TFRAM = await traktorKort('traktor-fram.png');
flytta(TFRAM, 0, 0.006);
const tY = py => SIDA - 0.08 * TH + (1024 - py) / 1024 * TH, tXp = px => TX - TH / 2 + px / 1024 * TH;
const SLAP = K(await lad(RQ + 'slap-rott/cut/slap.png'), 0.17, TX - 0.43, TZ - 0.004);
const SLAPHO = [1, 2, 3].map(n => K(GAMMALT, 0.05 + 0.03 * n, SLAP.x - 0.02, SLAP.z - 0.002, { y: SIDA + 0.115, flik: false }));   // lassen i släpet, större för varje

// ---- leoparden (076:s kort med ansiktet), högaffeln och höbalen ----
const LEO_B = U.FIG.leo.m.material.map;
const LEO = K(LEO_B, LEOH, 0, 0.1), LEOTR = K(LEO_B, LEOH * 0.78, tXp(545), TZ + 0.003, { y: tY(790), flik: false });
const GAFFEL = await lad(RQ + 'hogaffel/cut/hogaffel.png'), GF = K(GAFFEL, 0.3, 0, 0.13, { flik: false, sank: 0 });
const GHO = K(GAMMALT, 0.07, 0, 0.135, { flik: false, sank: 0 });   // ett lass på gaffeln
const HOBAL = K(await lad(P + 'halmbal.png'), 0.2, -0.42, 0.2);
const HOBALK = K(await teckning(P + 'halmbal'), 0.2, -0.42, 0.2, { flik: false, sank: 0.0 });
const GAFFELK = K(await teckning(RQ + 'hogaffel/cut/hogaffel'), 0.3, -0.05, 0.13, { flik: false, sank: 0 });

// kritan: samma markering som i 075/080
const kritan = new THREE.Group(); { const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 20), mat(null, { color: '#F2C23A' })), sp = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.035, 20), mat(null, { color: '#3a2a20' })); sp.position.y = -0.0975; sp.rotation.x = Math.PI; kritan.add(kr, sp); kritan.rotation.set(0.3, 0, -0.6); scen.add(kritan); }
ljuset(scen, BONDGARD); const DOF = djupskarpa(SC);

// ---- bilderna ----
const HEL = [v3(0.0, 0.52, 2.05), v3(0.0, 0.36, -0.1), 33];
const BILDER = {
  '1-stallet': { rad: '04–05', vy: [v3(-0.15, 0.46, 1.7), v3(-0.15, 0.3, -0.12), 32], hast: 1, asna: 1, hog: 1, trag: 'tom' },
  '2-traktorn': { rad: '06 (P1)', vy: [v3(0.35, 0.42, 1.45), v3(0.35, 0.3, -0.05), 31], hast: 1, asna: 1, hog: 1, trag: 'tom', traktor: 1, leotr: 1 },
  '3-gamla-hoet': { rad: '07–08 (P2)', vy: [v3(-0.2, 0.34, 1.05), v3(-0.2, 0.24, -0.15), 31], hast: 1, asna: 1, hog: 1, trag: 'tom' },
  '4-lyft': { rad: '14', vy: [v3(0.1, 0.4, 1.4), v3(0.1, 0.27, -0.05), 31], hast: 1, asna: 1, hog: 1, trag: 'tom', traktor: 1, leo: [0.06, 0.12], gaffel: [0.15, 0.16, -0.5], lass: 1 },
  '5-asnan-smaskar': { rad: '15–16x', vy: [v3(0.0, 0.38, 1.3), v3(0.0, 0.26, -0.05), 31], hast: 1, asnaUt: 1, hog: 1, trag: 'tom', traktor: 1, leo: [-0.16, 0.12], gaffel: [0.02, 0.2, -0.9], lass: 2 },
  '6-slapet-fullt': { rad: '20', vy: [v3(0.2, 0.44, 1.55), v3(0.2, 0.28, -0.05), 31], hast: 1, asna: 1, trag: 'tom', traktor: 1, leo: [-0.1, 0.12], lass: 3 },
  '7-kritan-hobal': { rad: '24', vy: [v3(-0.35, 0.36, 1.2), v3(-0.35, 0.24, -0.05), 31], hast: 1, asna: 1, trag: 'tom', leo: [-0.12, 0.13], hobal: 'kontur' },
  '8-nytt-ho': { rad: '27–28 (P3)', vy: [v3(-0.3, 0.4, 1.35), v3(-0.3, 0.26, -0.15), 31], hast: 1, asna: 1, ater: 1, trag: 'full', leo: [0.1, 0.13], hobal: 'ja' },
  '9-gammalt-nytt': { rad: 'P3', vy: [v3(0.06, 0.3, 0.85), v3(0.06, 0.2, 0.1), 30], hast: 1, asna: 1, trag: 'tom', jmf: 1 },
  '10-gaffel-kontur': { rad: '11', vy: [v3(-0.05, 0.36, 1.15), v3(-0.05, 0.25, -0.05), 31], hast: 1, asna: 1, hog: 1, trag: 'tom', traktor: 1, leo: [0.12, 0.12], gaffelK: 1 },
};
window.NAMN = Object.keys(BILDER);
window.visa = n => { const s = BILDER[n];
  syns(HAST, s.hast); syns(ASNA, s.asna); syns(ASNASTRACK, s.asnaUt); syns(GHOG, s.hog);
  for (const t of TRAGEN) { syns(t.tom, s.trag === 'tom'); syns(t.full, s.trag === 'full'); }
  for (const k of JMF) syns(k, s.jmf); for (const k of [TBAK, TFRAM, SLAP]) syns(k, s.traktor || s.lass); syns(LEOTR, s.leotr);
  SLAPHO.forEach((k, i) => syns(k, s.lass === i + 1));
  syns(LEO, s.leo); if (s.leo) { LEO.m.position.x = s.leo[0]; LEO.m.position.z = s.leo[1]; }
  syns(GF, s.gaffel); syns(GHO, s.gaffel && s.lass); if (s.gaffel) { const [x, y, r] = s.gaffel; GF.m.position.set(x, SIDA + y, LEO.m.position.z + 0.02); GF.m.rotation.z = r;
    GHO.m.position.set(x - 0.01, SIDA + y + 0.01, LEO.m.position.z + 0.022); GHO.m.rotation.z = 0; }
  for (const [k, y0] of [[HAST, HASTY], [ASNA, ASNAY]]) k.m.position.y = y0 - (s.ater ? 0.05 : 0);
  syns(HOBAL, s.hobal === 'ja'); syns(HOBALK, s.hobal === 'kontur'); syns(GAFFELK, s.gaffelK);
  kritan.visible = s.hobal === 'kontur' || !!s.gaffelK;
  if (s.hobal === 'kontur') kritan.position.set(-0.3, SIDA + 0.27, 0.26); if (s.gaffelK) kritan.position.set(0.03, SIDA + 0.33, 0.19);
  const [pos, mal, fov] = s.vy; cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render(); };
window.klar = true;
