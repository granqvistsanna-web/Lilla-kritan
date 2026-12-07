// 075 Leoparden matar djuren i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget (korten, platserna,
// vyerna) i ../../storyboard/uppslaget.js och raderna i ../../storyboard/rader.mjs, samma som storyboarden. Scenens t = 0 är rad 01.
//   node avsnitt/075-leoparden-matar-djuren-i-boken/scener/render.mjs avsnitt/075-leoparden-matar-djuren-i-boken/scener/boken --snabb   (eller tider: 3 12 40)
// Leoparden: v2-riggen (leoparden-lova) med hängselbyxorna och halmhatten som ett lager i riggens ruta (klader/lova-klader-lager.png, ur
// klader/lova-klader.png), ritad i #kort varje bildruta. Djuren: de godkända trekvartsriggarna (<djur>-fyra/<djur>-rigg.json) ritade på en duk
// varje bildruta, med rörelserna ur rigg-prov/index.html (benen lyfts i diagonala par, huvudet sänks för att äta, litet glatt hopp).
// Korten fälls upp bara när boken öppnas (Sanna 2026-12-06). Sidvändningen: det gamla uppslaget ligger på ett blad som lyfts kring sidans
// bakkant, korten på det viks ihop medan det lyfts, och under står det nya uppslaget redan. Djuren gömmer sig bakom sin sak och kliver fram
// på svaret, leoparden går ut till höger med kärran före vändningen och kommer in från vänster efter. Kritan är den vanliga (kritan(cam)).
import * as THREE from 'three';
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, vik, PARM, SLUTET, fallning, figurKort, renaOgon, vink, kritan,
  ljuset, djupskarpa, kamera, starta, mark, mat, lage, fran3, paZ, skjut } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, MW, MD, DJUR, DJURPOS, DPOS, BAKUTAN, LEOPOS, KARRPOS, GOMD, LEO1, KARR1, LAD, ALLA, LEO6, KARR6, KYCK, VAND6, VAND_Z, vagen, byggUppslaget } from '../../storyboard/uppslaget.js';

const RM = await import('../../storyboard/rader.mjs');
const RD = rader(RM), { RAD, RR, S, MAL, LN, DURATION, rad, MATTA, ROSTMAPP } = RD, N = RM.N, L_ = RM.L;
const M = (id, rid = id) => MAL(id, N(rid)), SV = (id, rid = id) => M(id, rid) + LN(N(rid)) + 0.2, slut = id => S(id) + RR[id].d;
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
const PI = Math.PI, GR = PI / 180;

// ---- korten: förskjutningen till kontaktskuggan, så att skuggan följer med när ett kort flyttas ----
const alla = [...U.BAK, ...Object.values(U.UPP).flat(), ...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), ...U.KYCKLINGAR, ...U.KYCK6,
  U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.ILADAN.map(o => o.k)];
const forbered = k => { if (k.flik) { k.fdx = k.flik.position.x - k.x; k.fdz = k.flik.position.z - k.z; } return k; };
alla.forEach(forbered);
const gom = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
// storyboardens platta kort ersätts av riggarna här
for (const k of [...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), U.LEO, U.KARRKONTUR, U.LADKONTUR]) gom(k);
const plattKort = m => ({ m, platt: true, x: m.position.x, y: m.position.y, z: m.position.z });

// ---- sidvändningen (Sanna 2026-12-07, ur produktion/three-rum/popupbok/vand-prov/vand.js): det gamla uppslagets kort fälls ner platt,
// framifrån och bakåt (VT.ner); sedan lyfts bladet från främre högra hörnet och böjs medan det reser sig mot pärmen (VT.vand), med de
// nedfällda korten som böjbara kopior på bladet, så att inget sticker upp genom veckningen. Under ligger det nya uppslaget med korten
// nedfällda och tryckta (baksidan visar bilden svagt), och de fälls upp bakifrån och fram (VT.upp). Bladets baksida är himlen.
const NS = 48, LEDA = 0.5, KROK = 1.2, BLAD_Y = SIDA + 0.003;
function kolumn(x, u) {   // [höjd, z från bakkanten, vinkel] för s = 0 … MD i NS steg (vand.js)
  const ux = k01(u * (1 + LEDA) - LEDA * (MW / 2 - x) / MW), f0 = PI / 2 * mjuk(ux), c = KROK * Math.sin(PI * ux), ds = MD / NS, K = [[0, 0, f0]];
  let y = 0, z = 0;
  for (let j = 1; j <= NS; j++) { const fa = Math.min(f0 + c * (j - 0.5) * ds, PI / 2); y += Math.sin(fa) * ds; z += Math.cos(fa) * ds; K.push([y, z, Math.min(f0 + c * j * ds, PI / 2)]); }
  return K;
}
let KOL = new Map(), KOL_U = -1;
function vid(x, s, u) {
  if (u !== KOL_U) { KOL = new Map(); KOL_U = u; }
  const key = Math.round(x * 200); let K = KOL.get(key); if (!K) KOL.set(key, K = kolumn(key / 200, u));
  const j = Math.max(0, Math.min(NS - 1e-6, s / (MD / NS))), a = Math.floor(j), f = j - a;
  return K[a].map((v, i) => lerp(v, K[a + 1][i], f));
}
function bojbar(m) { m.updateMatrix(); m.geometry.applyMatrix4(m.matrix); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); m.updateMatrix();
  m.userData.vila = m.geometry.attributes.position.array.slice(); return m; }
function boj(m, u) {   // punkterna i vila (h över sidan) → på bladet, h längs bladets normal
  const p = m.geometry.attributes.position, r = m.userData.vila;
  for (let i = 0; i < p.count; i++) { const x = r[3 * i], h = r[3 * i + 1] - SIDA, [y, z, f] = vid(x, r[3 * i + 2] - VAND_Z, u);
    p.setXYZ(i, x, SIDA + y + h * Math.cos(f), VAND_Z + z - h * Math.sin(f)); }
  p.needsUpdate = true; m.geometry.computeVertexNormals(); m.geometry.computeBoundingSphere();
}
// bladet: gräset med vägen uppåt, himlen på baksidan (tonas bort när bladet står mot pärmen, där pärmens egen himmel finns)
const BLAD_G = new THREE.PlaneGeometry(MW, MD, 128, NS); BLAD_G.rotateX(-PI / 2); BLAD_G.translate(0, BLAD_Y, 0);
const BLAD = new THREE.Mesh(BLAD_G, mat(tex(mark('#7CCB4E', '#A2DE72', '#5DB040', vagen)), { side: THREE.FrontSide })); BLAD.receiveShadow = true;
const SKY = U.HIMMELTEX.clone(); SKY.repeat.y = -1; SKY.offset.y = 1; SKY.needsUpdate = true;
const BLAD_B = new THREE.Mesh(BLAD_G, new THREE.MeshBasicMaterial({ map: SKY, side: THREE.BackSide, transparent: true, color: '#e6e6e6' }));
for (const m of [BLAD, BLAD_B]) { m.userData.vila = BLAD_G.attributes.position.array.slice(); m.visible = false; scen.add(m); }
// kullarna står på varje uppslag: de riktiga hör till det nya uppslaget under vändningen, kopian (BAK2) till det gamla
const BAK2 = U.BAK.map(k => { const m = k.m.clone(); m.customDepthMaterial = k.m.customDepthMaterial; scen.add(m); return { ...k, m, flik: null }; });
// tryckt baksida (vand.js): ett nedfällt kort visar sin bild svagt, vänd så att den står rätt sedd från kameran
function tryck(src, ut = duk(src.width, src.height)) {
  const x = ut.getContext('2d'); x.save(); x.clearRect(0, 0, ut.width, ut.height); x.translate(0, ut.height); x.scale(1, -1);
  x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#F4ECDD'; x.fillRect(0, 0, ut.width, ut.height);
  x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.5; x.drawImage(src, 0, 0); x.restore(); return ut;
}
const tryckt = k => { const b = k.m.children.find(c => c.isMesh); if (b) b.material = mat(tex(tryck(k.m.material.map.image)), { alphaTest: 0.5, alphaToCoverage: true, side: THREE.BackSide }); return k; };
// nedfällda kort på bladet: böjbara kopior (vand.js kopia), byggda där kortet står och lagda strax ovanför bladet (bakre ovanpå)
const KOPIA = new Map();
// 1 cm över bladet: närmare än så slåss djupbufferten och kopiorna sticker igenom himlen som röda streck (7/12)
const lagHojd = z => 0.01 + 0.0006 * k01((0.7 - z) / 1.4);
function kopia(k, x, z) {
  const nyckel = `${x.toFixed(4)},${z.toFixed(4)}`; let c = KOPIA.get(k);
  if (c && c.nyckel === nyckel) return c;
  if (c) for (const m of c.ms) { scen.remove(m); m.geometry.dispose(); }
  let ms;
  // platta kort (kornen, lerpölen) får också tätt rutnät, annars skär de raka bitarna genom det böjda bladet (rött i himlen 7/12)
  if (k.platt) { const g0 = k.m.geometry; g0.computeBoundingBox(); const b = g0.boundingBox, w = b.max.x - b.min.x, h = b.max.y - b.min.y;
    const g = new THREE.PlaneGeometry(w, h, Math.max(2, Math.ceil(w / 0.02)), Math.max(2, Math.ceil(h / 0.01))).translate((b.max.x + b.min.x) / 2, (b.max.y + b.min.y) / 2, 0);
    const m = new THREE.Mesh(g, k.m.material); m.position.copy(k.m.position); m.position.y = SIDA + lagHojd(z); m.rotation.copy(k.m.rotation); m.scale.copy(k.m.scale); ms = [bojbar(m)]; scen.add(m); }
  else {
    const g0 = k.m.geometry; g0.computeBoundingBox(); const b = g0.boundingBox, w = b.max.x - b.min.x, h = b.max.y - b.min.y;
    const g = new THREE.PlaneGeometry(w, h, Math.max(2, Math.ceil(w / 0.02)), Math.max(14, Math.ceil(h / 0.01)));
    g.translate((b.max.x + b.min.x) / 2, (b.max.y + b.min.y) / 2, 0).applyMatrix4(new THREE.Matrix4().makeTranslation(x, SIDA + lagHojd(z), z)
      .multiply(new THREE.Matrix4().makeRotationX(PI / 2)).multiply(new THREE.Matrix4().makeScale(k.m.scale.x, 1, 1)));
    ms = [k.m, ...k.m.children.filter(o => o.isMesh)].map(o => { const m = new THREE.Mesh(g, o.material); scen.add(m); return m; });
    ms[0].userData.vila = g.attributes.position.array.slice();
  }
  c = { nyckel, ms }; KOPIA.set(k, c); return c;
}
let KOPIOR_NU = [];
// när bladets himmelsbaksida tonas bort (u > 0,8) ligger kopiorna redan bakom den: göm dem, annars syns gamla sidan igenom
function visaKopia(k, x, z, u) { if (u > 0.8) return; const c = kopia(k, x, z); boj(c.ms[0], u); for (const m of c.ms) m.visible = true; KOPIOR_NU.push(c); }

// bildrutans läge: vilket uppslag som syns, och sidvändningens fas (ner, vand, upp) och tid in i den
let F = { visad: 1, fas: null, tl: 0, u: 0, gammal: 0, ny: 1 };
const nerStart = z => 0.05 + 0.3 * k01((0.7 - z) / 1.4);   // framifrån
const uppStart = z => RM.VANDT.ner + RM.VANDT.vand + RM.VANDT.paus + RM.VANDT.upp * k01((z + 0.7) / 1.4);   // bakifrån
const golv = z => SIDA + 0.0012 + 0.0006 * k01((0.7 - z) / 1.4);   // nedfällt ligger kortet på sidan, inte under gräset
function sta(k, x, y, z, e = 1, gl) {
  if (k.m.parent !== scen) scen.add(k.m);
  k.m.visible = true;
  if (k.platt) { k.m.position.set(x, y, z); k.m.rotation.x = -PI / 2; return; }
  let yy = y + (k.hog || 0.002) * (1 - k01(e * 4)); if (gl != null) yy = lerp(yy, Math.max(yy, gl), k01(1 - e));
  k.m.rotation.x = PI / 2 * (1 - e); k.m.position.set(x, yy, z);
  if (k.flik) { k.flik.visible = e > 0.6 && (k.luft || 0) < 0.03; k.flik.position.set(x + (k.fdx || 0), SIDA + 0.0009, z + (k.fdz || 0)); }
}
// var kortet hör: sida = uppslaget. Under vändningen fälls det gamla ner och åker med bladet som kopia, det nya ligger tryckt och fälls upp
function placera(k, sida, x = k.x, y = k.y, z = k.z, syns = true, e = 1) {
  if (!syns) return gom(k);
  if (k.folj) k.m.scale.setScalar(1);
  if (F.fas && sida === F.gammal) {
    if (F.fas === 'ner') return sta(k, x, y, z, e * (1 - mjuk((F.tl - nerStart(z)) / 0.35)), golv(z));
    gom(k); if (F.fas === 'vand') visaKopia(k, x, z, F.u); return;
  }
  if (F.fas && sida === F.ny) {
    if (F.fas === 'ner') return gom(k);
    if (k.platt) return sta(k, x, y, z, e);
    if (k.folj) { const t0 = uppStart(k.folj.z) + 0.45; if (F.tl < t0) return gom(k); k.m.scale.setScalar(Math.max(0.01, reser((F.tl - t0) / 0.3))); return sta(k, x, y, z, e); }   // äpplena poppar upp när trädet står
    return sta(k, x, y, z, e * (F.fas === 'vand' ? 0 : reser((F.tl - uppStart(z)) / 0.45)), golv(z));
  }
  if (F.fas) return gom(k);
  return sida === F.visad ? sta(k, x, y, z, e) : gom(k);
}

// ---- djurens riggar: delarna i lagerordning på en duk, varje bildruta ----
async function djurRigg(n, h, [x, z], flip = 1) {
  const rig = await (await fetch(`${RQ}${n}-fyra/${n}-rigg.json`)).json(), fil = d => `${RQ}${n}-fyra/${d === 'body' ? rig.kropp : rig.delar[d].fil}`;
  const IM = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(fil(d))])));
  const c0 = duk(rig.storlek, rig.storlek), q0 = c0.getContext('2d'); for (const d of rig.lager) q0.drawImage(IM[d], 0, 0);
  const R = ruta(c0), PX = 70, PT = 90, C = duk(R.w + 2 * PX, R.h + PT), q = C.getContext('2d'), T = tex(C);
  const hc = h * C.height / R.h, k = forbered(U.kort(T, hc, x, z, { y: SIDA - 0.012 * h }));
  const fx = R.ox + R.w / 2, fy = R.oy + R.h, s = hc / C.height, ox = PX - R.ox, oy = PT - R.oy, P = rig.delar, hona = n === 'hona';
  const ogon = Array.isArray(rig.oga[0]) ? rig.oga : [rig.oga], HV = P.huvud.vridpunkt;
  const MUN = rig.mun || [ogon[0][0] - 10, ogon[0][1] + 70, 30];
  const vrid = (p, g) => { q.translate(p[0], p[1]); q.rotate(g * GR); q.translate(-p[0], -p[1]); };
  function huvud(st) {
    q.save(); q.translate(0, st.ned); vrid(HV, st.hg);
    for (const d of rig.lager.filter(d => d.startsWith('ora'))) { q.save(); vrid(P[d].vridpunkt, st.oron[d === 'ora-1' ? 0 : 1]); q.drawImage(IM[d], 0, 0); q.restore(); }
    q.drawImage(IM.huvud, 0, 0);
    // kinder i kod (runda kon och grisen, 7/12): rig.kinder [[x, y, r]] i rig.kind_farg, följer huvudet
    for (const [kx, ky, r] of rig.kinder || []) { const g = q.createRadialGradient(kx, ky, 0, kx, ky, r); g.addColorStop(0, rig.kind_farg + 'AA'); g.addColorStop(0.6, rig.kind_farg + '66'); g.addColorStop(1, rig.kind_farg + '00'); q.fillStyle = g; q.beginPath(); q.ellipse(kx, ky, r, r * 0.78, 0, 0, 7); q.fill(); }
    for (const [ex, ey, r] of ogon) { q.fillStyle = '#2B2523'; q.beginPath(); q.ellipse(ex, ey, r, Math.max(1.5, r * 1.12 * st.bl), 0, 0, 7); q.fill();
      if (st.bl > 0.5) { q.fillStyle = 'rgba(255,255,255,0.85)'; q.beginPath(); q.arc(ex - r * 0.35, ey - r * 0.4, r * 0.32, 0, 7); q.fill(); } }
    if (rig.mun) { const [mx, my, w] = MUN, o = st.tugg * 12 + st.mu * 14, le = 6 + st.gl * 10;
      q.strokeStyle = q.fillStyle = '#5A2E14'; q.lineWidth = 5; q.lineCap = q.lineJoin = 'round'; q.beginPath();
      if (o > 1) { q.moveTo(mx - w / 2, my); q.quadraticCurveTo(mx, my + o * 1.6, mx + w / 2, my); q.closePath(); q.fill(); q.stroke(); }
      else { q.moveTo(mx - w / 2 * (1 + st.gl * 0.2), my - 3); q.quadraticCurveTo(mx, my + le, mx + w / 2 * (1 + st.gl * 0.2), my - 3); q.stroke(); } }
    q.restore();
  }
  let forra = '';
  function rita(st) {
    const nyckel = JSON.stringify(st); if (nyckel === forra) return; forra = nyckel;
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, C.width, C.height); q.setTransform(1, 0, 0, 1, ox, oy);
    q.save(); if (st.klipp != null) { q.beginPath(); q.rect(-1e4, -1e4, st.klipp + 1e4, 3e4); q.clip(); }   // grisen: inget till höger om stammen
    q.translate(fx, fy); q.rotate(st.luta * GR); q.scale(1 - st.sq * 0.6, 1 + st.sq + st.andas); q.translate(-fx, -fy);
    let klar = false;
    for (const d of rig.lager) {
      if (d.startsWith('ora') || d === 'huvud') { if (!klar) { huvud(st); klar = true; } continue; }
      q.save();
      if (d.startsWith('ben')) { const nr = +d.slice(4), par = hona ? nr % 2 : (nr === 1 || nr === 4) ? 1 : 0; q.translate(0, -26 * (par ? st.ben[0] : st.ben[1])); }
      else if (d === 'svans' || d === 'vinge') vrid(P[d].vridpunkt, d === 'svans' ? st.svans : st.vinge);
      q.drawImage(IM[d], 0, 0); q.restore();
    }
    q.restore(); T.needsUpdate = true;
  }
  // riggens px (vila) → världen, från kortets fot
  const varld = ([px, py]) => v3(k.m.position.x + flip * (px - fx) * s, k.m.position.y + (fy - py) * s, k.m.position.z + 0.012);
  k.m.scale.x = flip;
  return { n, k, rita, varld, s, MUN, HV, flip, h, fx, hx: (HV[0] - fx) * s };
}
const DJ = Object.fromEntries(await Promise.all(Object.entries(DJUR).map(async ([n, { h }]) => [n, await djurRigg(n, h, DPOS(n))])));
const ALL = Object.fromEntries(await Promise.all(Object.entries(DJUR).map(async ([n, { h }]) => [n, await djurRigg(n, h, ALLA[n], VAND6.includes(n) ? -1 : 1)])));

// ---- leoparden: v2-riggen med kläderna ----
const L = await v2rigg('leoparden-lova'), FOT = L.FOTTER || 922, TOPP = 104, G = L.figur(512, FOT, 1, $('figurer'));
G.querySelector('.mage').insertAdjacentHTML('afterend', '<g class="klader"><image href="/assets/karaktarer/leoparden-lova/klader/lova-klader-lager.png" width="1024" height="1024"/></g>');
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: 0.335 }), { m: leo, BL, nick } = FIG;

// ---- ljuset, skärpan, kritan ----
ljuset(scen);
const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;

// ---- boken: korten upp när pärmen slås upp (bara uppslag 1), ner när den stängs ----
const OPPNA = S('02'), STANG = S('44'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const LADUGARD = U.UPP[1][0], FORSTA = U.UPP[1].slice(1);
U.UPP[3].slice(1, 4).forEach(k => { k.folj = U.UPP[3][0]; });   // äpplena i äppelträdet följer trädet när sidan vänds
const ORDNING = FALL.upp([...U.BAK, ...FORSTA]);
FALL.ner([...U.BAK, ...U.UPP[6], ...Object.values(ALL).map(d => d.k), ...U.KYCK6, FIG, U.KARRA]);
// de nya uppslagens kort ligger tryckta under vändningen (vand.js): baksidan visar bilden svagt
for (const D of Object.values(ALL)) D.rita(stall0(0, 0));
[...[2, 3, 4, 5, 6].flatMap(n => U.UPP[n]), ...U.BAK, ...Object.values(ALL).map(d => d.k), ...U.KYCK6].forEach(tryckt);
// slutet utanför boken (062 ?slut=ut, Sanna 7/12): leoparden på bordet framför den stängda boken, tre små hopp från höger in mot mitten
const UT_T = RM.UT_T, UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];
function utPos(t) {
  const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45);
  return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(Math.PI * u), UTZ];
}

// ---- tiderna ----
const MT = RM.MT, VT = RM.VANDT, V0 = v => RR[v].v0;
const UT = { ko: '11', gris: '21', lamm: '26', hona: '31' }, MATA = { ko: '17', gris: '22', lamm: '27' }, NARA = { ko: '18', gris: '23', lamm: '28' };
const HOR = { 2: '09', 3: '19', 4: '24', 5: '29' }, SAK = { 2: 0, 3: 0, 4: 0, 5: 0 };   // gömstället är första kortet (uppslag-layout.json)   // gissraden och saken djuret gömmer sig bakom (index i UPP)
const VANDR = ['v1', 'v2', 'v3', 'v4', 'v5'], IN = v => S(v) + V0(v) + RM.VANDL + 0.1;   // bladet lyfts v0 s in i raden; leoparden kommer in efter vändningen
const LAD_KLAR = S('06') + 0.5, KARR_KLAR = S('15') + 0.5;
const LEOFRAM = [LEOPOS[0] + 0.17, LEOPOS[1] - 0.02];   // nära nog att tassen når djurets mun
const TA = { '17': [0], '22': [3], '27': [1, 2], '38': [4] };                // maten som tas ur kärran i raden
const nasta = id => RAD[RAD.findIndex(r => r.id === id) + 1].id;

// ---- leopardens väg: [start, slut, från, till, steg (bara leoparden, kärran står kvar)] ----
const VAG = [[S('07'), S('07') + 3.0, [-1.55, LEO1[1]], LEO1]];   // lugn entré (7/12 "slower walk in entrance")
VANDR.forEach((v, i) => {
  const till = i + 2, fore = VAG.at(-1)[3], n = nasta(v);
  VAG.push([S(v) + Math.max(-1.3, V0(v) - 2.2), S(v) + V0(v) - 0.05, fore, [1.75, fore[1]]]);
  VAG.push(till < 6 ? [IN(v), IN(v) + 2.4, [-1.75, LEOPOS[1]], LEOPOS] : [IN(v), IN(v) + 1.6, [1.75, LEO6[1]], LEO6]);
  const m = Object.entries(MATA).find(([d]) => DJUR[d].upp === till)?.[1];
  if (m) { VAG.push([S(m) + MT.ga[0], S(m) + MT.ga[1], LEOPOS, LEOFRAM, true]); VAG.push([S(m) + MT.mumsa + L_('17') + 1.3, S(m) + MT.mumsa + L_('17') + 2.2, LEOFRAM, LEOPOS, true]); }   // och tillbaka efter mumsandet, så att djuret har närbilden för sig själv
});
VAG.sort((a, b) => a[0] - b[0]);
const gaM = u => 0.15 * u + 0.85 * mjuk(u), gaN = (f, t) => 2 * Math.max(2, Math.round(Math.hypot(t[0] - f[0], t[1] - f[1]) / 0.1));
function vag(t, medSteg = true) {   // [x, z, gång 0–1, riktning, stegfas]
  let cur = VAG[0][2];
  for (const [a, b, fr, ti, steg] of VAG) {
    if (steg && !medSteg) continue;
    const f = !medSteg && fr === LEOFRAM ? LEOPOS : fr;   // kärran står kvar när leoparden går fram och matar
    if (t < a) break;
    if (t <= b) { const u = k01((t - a) / (b - a)), e = gaM(u); return [lerp(f[0], ti[0], e), lerp(f[1], ti[1], e), bump(a, b, t, 0.25), Math.sign(ti[0] - f[0]), gaN(f, ti) * e / 2.4]; }
    cur = ti;
  }
  return [cur[0], cur[1], 0, 0, 0];
}
const KOFF = t => t < S('v1') + V0('v1') + 0.5 ? [KARR1[0] - LEO1[0], KARR1[1] - LEO1[1]] : t < S('v5') + V0('v5') + 0.5 ? [KARRPOS[0] - LEOPOS[0], KARRPOS[1] - LEOPOS[1]] : [KARR6[0] - LEO6[0], KARR6[1] - LEO6[1]];

// ---- kritan: ladugården (rad 04–06) och skottkärran (rad 14–15) ----
{ const lh = RQ + 'ladugard/cut/ladugard.png', kh = RQ + 'skottkarra/cut/skottkarra.png';
  const [li, ki] = await Promise.all([bild(lh), bild(kh)]);
  const a = S('04'), c = S('05'), e = S('06');
  KR.teckning('lad', lh, await kontur(RQ + 'ladugard/cut/ladugard-kontur.json'), ruta(li), LADUGARD.m,
    { in: [a + 0.1, a + 0.5], rit: [a + 0.6, M('05') + L_('05') + 0.1], vanta: [M('05') + L_('05') + 0.2, e - 0.05], ut: [e + 0.05, e + 0.8] }, [e, LAD_KLAR], [330, 60]);
  const a2 = S('14'), e2 = S('15');
  KR.teckning('karra', kh, await kontur(RQ + 'skottkarra/cut/skottkarra-kontur.json'), ruta(ki), U.KARRA.m,
    { in: [a2 + 0.05, a2 + 0.45], rit: [a2 + 0.5, M('14') + L_('14') - 0.1], vanta: [M('14') + L_('14'), e2 - 0.05], ut: [e2 + 0.05, e2 + 0.8] }, [e2, KARR_KLAR], [260, 40]); }

// ---- maten i tassen, kornen, ägget ----
const IHAND = Object.fromEntries(Object.entries(U.MAT).map(([n, m]) => [n, U.kort(m, n === 'ho' ? 0.07 : 0.05, 0, 0, { flik: false })]));
const KORN = (() => { const c = duk(512, 256), q = c.getContext('2d'); let f = 7;
  const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) { const a = r() * 7, d = Math.sqrt(r()); q.fillStyle = r() < 0.5 ? '#F2C23A' : '#E0A92A';
    q.beginPath(); q.ellipse(256 + Math.cos(a) * d * 230, 128 + Math.sin(a) * d * 100, 7, 5, a, 0, 7); q.fill(); }
  const m = U.platt(tex(c), 0.34, DJURPOS[0] - 0.24, DJURPOS[1] + 0.1, 0.17, SIDA + 0.0015); m.material.transparent = true; return plattKort(m); })();
const AGG = (() => { const c = duk(160, 200), q = c.getContext('2d'); q.fillStyle = '#fff'; q.beginPath(); q.ellipse(80, 104, 62, 82, 0, 0, 7); q.fill();
  q.fillStyle = '#F6EEDD'; q.beginPath(); q.ellipse(80, 104, 52, 72, 0, 0, 7); q.fill();
  return forbered(U.kort(tex(c), 0.055, 0, 0)); })();

// ---- djuren: läge och riggens ställning vid t ----
const HK = [DJURPOS[0] - 0.13, DJURPOS[1] + 0.05];    // hönan vid kornen
const HUSKANT = 0.56;   // hönshusets vänstra vägg (honshus.png 7 % in, h 0,6 vid x 0,8)
const STAM = 0.95;   // större äppelträd 7/12 (h 0,82 vid x 0,828), mätt i bild; förut 0,875: äppelträdets stam (trad-var-1, x 0,79), högra kanten sedd från kameran i grisens djup: 0,89 (gom) och 0,93 (djur)
const in2 = k => k01(k) ** 2, ut3 = k => 1 - (1 - k01(k)) ** 3, utBack = k => (k = k01(k), 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2);
const dampa = (t, f, d) => t < 0 ? 0 : Math.exp(-d * t) * Math.sin(2 * PI * f * t);
function glad(t, t0, hh) {   // litet glatt hopp vid t0: sats, luft, mjuk landning (rigg-prov)
  const sats = Math.sin(PI * k01((t - t0) / 0.25)), luft = Math.sin(PI * k01((t - t0 - 0.25) / 0.5)), landa = dampa(t - t0 - 0.75, 2.2, 5);
  return { y: 0.12 * hh * luft, sq: -0.05 * sats - 0.06 * landa + 0.035 * luft, gl: bump(t0 + 0.3, t0 + 2.2, t, 0.3), luft };
}
function stall0(t, fas) { return { ben: [0, 0], ned: 0, hg: 2 * Math.sin(t * 0.9 + fas), oron: [2 * Math.sin(t * 4.4 + fas), -2 * Math.sin(t * 4.1 + fas)], svans: 4 * Math.sin(t * 5 + fas),
  vinge: 0, bl: [0, 1.7].reduce((m, o) => Math.min(m, 1 - 0.9 * Math.sin(PI * k01(((t + fas + o) % 4.1) / 0.16))), 1), tugg: 0, mu: 0, gl: 0, sq: 0, luta: 0, andas: 0.01 * Math.sin(t * 2 * PI / 3 + fas) }; }
function ga(st, u, steg = 4) {   // benen ur sträckan: fyra halvsteg, alla fötter i marken när den stannar
  const fas = PI * steg * u, fart = u > 0 && u < 1 ? Math.sin(PI * u) : 0, A = Math.max(0, Math.sin(fas)) ** 2, B = Math.max(0, -Math.sin(fas)) ** 2;
  return { ...st, ben: [A, B], luta: -2 * fart, hg: st.hg + 2.5 * Math.sin(fas + 0.6) * fart, svans: st.svans + 6 * fart * Math.sin(fas), gupp: 6 * (A + B), andas: 0 };
}
function spelDjur(n, t) {   // djuret på sitt uppslag (2–5)
  const D = DJ[n], u = DJUR[n].upp, t0 = S(UT[n]), fas = u * 1.3, h = DJUR[n].h, hona = n === 'hona';
  const DP = DPOS(n);   // grisen står mitt i lerpölen (7/12)
  let st = stall0(t, fas), x = DP[0], z = DP[1], y = 0;
  // grisen bakom äppelträdet (7/12 "polish pig behind tree"): stammen är smalare än grisen, så allt till höger om stammens
  // högra kant (STAM, i grisens djup) ritas inte, och bara huvudet tittar fram vid stammens vänstra kant
  // hönan (7/12): hönshuset står på ben, så allt av hönan till höger om husets vänstra vägg (HUSKANT) ritas inte; hon kommer fram bakom huset
  const gris = n === 'gris', kant = gris ? STAM : hona ? HUSKANT : null, klipp = X => kant != null ? D.fx + (kant - X) / D.s : undefined;
  const titt = pk => gris ? lerp(STAM - 0.02, STAM - 0.17, pk) - D.hx : GOMD[0] + 0.04 - 0.14 * pk;
  // tittut (7/12, Sanna "polish how animals appear"): på varje gissljud tittar huvudet fram vid sakens kant och drar sig tillbaka
  if (t < t0) {
    const hr = HOR[u]; if (!hr || hona) return { syns: false };   // hönan tittar inte fram: fötterna syntes under hönshusets ben
    const a = S(hr), pk = RR[hr].ljud.reduce((mx, [, o]) => Math.max(mx, bump(a + o - 0.15, a + o + 1.25, t, 0.3)), 0);
    if (pk < 0.01) return { syns: false };
    st.hg += 7 * pk; st.oron = st.oron.map((o, i) => o + (i ? -1 : 1) * 7 * pk); D.k.luft = 0;
    st.klipp = klipp(titt(pk)); return { syns: true, x: titt(pk), z: GOMD[1] - 0.1, y: 0, st };
  }
  // kliver fram bakom sin sak åt vänster
  const w0 = t0 + 0.35, w1 = t0 + 2.1, wu = k01((t - w0) / (w1 - w0)), e = 0.5 - 0.5 * Math.cos(PI * wu);   // ansats: hukar först (7/12)
  { const an = bump(t0, t0 + 0.45, t, 0.18); st.sq -= 0.06 * an; st.hg -= 5 * an; }
  const F0 = [titt(gris ? 1 : 0), GOMD[1] - 0.1];
  x = lerp(F0[0], DP[0], e); z = lerp(F0[1], DP[1], k01((e - 0.35) / 0.65));
  if (wu > 0 && wu < 1) { st = ga(st, e); y += st.gupp * D.s; }
  // svaret: glad på sitt ljud
  const g1 = glad(t, t0 + 0.4 + L_(UT[n]) + 0.05, h);
  // hönan: till kornen (rad 33), pickar, sätter sig och värper (rad 34)
  if (hona) {
    const k0 = S('33') + 0.2, k1 = S('33') + 1.0, ku = k01((t - k0) / (k1 - k0)), ke = 0.5 - 0.5 * Math.cos(PI * ku);
    if (t > k0) { x = lerp(DJURPOS[0], HK[0], ke); z = lerp(DJURPOS[1], HK[1], ke); if (ku < 1) { st = ga(st, ke, 2); y += st.gupp * D.s; } }
    for (const p0 of [1.15, 1.75, 2.35, 2.95].map(o => S('33') + o)) { const kk = t - p0; if (t < S('34') + 0.2) st.ned += kk < 0 ? 0 : kk < 0.18 ? 62 * in2(kk / 0.18) : 62 * (1 - ut3((kk - 0.18) / 0.5)); }
    const sitt = bump(S('34') + 0.3, S('34') + 1.3, t, 0.25), p34 = S('34') + 1.2;
    st.sq += -0.12 * sitt; y -= 0.02 * h * sitt; st.bl = Math.min(st.bl, 1 - 0.85 * bump(S('34') + 0.5, S('34') + 1.1, t, 0.1));   // krystar lite, blundar
    const s0 = S('34') + 1.35, s1 = S('34') + 1.95, su = k01((t - s0) / (s1 - s0));
    if (t > s0) { x += 0.1 * (0.5 - 0.5 * Math.cos(PI * su)); if (su < 1) { st = ga(st, su, 2); y += st.gupp * D.s; } }
    const g2 = glad(t, p34 + 1.0 + L_('34'), h); y += g2.y; st.sq += g2.sq; st.gl = Math.max(st.gl, g2.gl);
    st.vinge = -10 * g1.luft - 6 * g1.gl * Math.max(0, Math.sin(t * 2 * PI * 2.5)) ** 2;
  }
  // äter (rad mata): förväntan, huvudet sänks, tuggar, upp med en liten översväng; glad på mumsa
  const m = MATA[n];
  if (m) {
    const a = S(m), ner = 0.5 - 0.5 * Math.cos(PI * k01((t - a - MT.ner) / 0.4)), upp = utBack((t - a - MT.upp) / 0.6);
    // förväntan: tittar på maten som kommer och öppnar munnen innan den sänker huvudet
    const vant = bump(a + MT.ga[0] + 0.3, a + MT.bett[0] + 0.05, t, 0.25); st.mu = Math.max(st.mu || 0, 0.7 * vant * (1 - ner)); st.hg += 3 * vant;
    const tugg = MT.bett.reduce((m, b) => Math.max(m, (t > b + a && t < b + a + 0.5) * Math.max(0, Math.sin((t - a - b) / 0.5 * 2 * PI)) ** 2), 0) * ner;
    const nr = Math.max(0, ner - upp * (ner > 0 ? 1 : 0));
    st.ned += nr * 48 + tugg * 8; st.hg += nr * 4; st.tugg = tugg;
    const gm = glad(t, a + MT.mumsa + L_('17') + 0.25, h); y += gm.y; st.sq += gm.sq; st.gl = Math.max(st.gl, gm.gl);
    const nara = NARA[n], an = S(nara), tn = k01((t - an - 0.05) / 0.9);   // tuggar klart i närbilden
    st.tugg = Math.max(st.tugg, (tn > 0 && tn < 1) * Math.max(0, Math.sin(tn * 2 * 2 * PI)) ** 2 * 0.7);
    const gn = glad(t, an + 0.4 + L_(nara) + 0.15, h); y += gn.y; st.sq += gn.sq; st.gl = Math.max(st.gl, gn.gl);
  }
  if (n === 'ko') st.mu = bump(S('12') + 0.2, S('12') + 1.0, t, 0.15);   // ett litet mu
  // "Är du också hungrig?" (7/12): djuret tittar upp, öppnar munnen på sitt ljud och gör ett litet glatt hopp
  const hr = { gris: ['21b', '52'], lamm: ['26b', '53'], hona: ['31b', '61'] }[n];
  if (hr) { const tl = S(hr[0]) + 0.4 + L_(hr[1]) + 0.2, gh = glad(t, tl, h); y += gh.y; st.sq += gh.sq; st.gl = Math.max(st.gl, gh.gl);
    st.mu = Math.max(st.mu || 0, 0.8 * bump(tl, tl + 0.7, t, 0.15)); st.hg += 4 * bump(S(hr[0]), tl + 1.2, t, 0.3); }
  y += g1.y; st.sq += g1.sq; st.gl = Math.max(st.gl, g1.gl);
  st.oron = st.oron.map((o, i) => o + (i ? -1 : 1) * 8 * dampa(t - t0 - 0.45 - L_(UT[n]), 3, 3) - st.hg * 0.5);
  st.svans += 10 * st.gl * Math.sin(t * 2 * PI * 2.2);
  D.k.luft = y; if (kant != null) st.klipp = klipp(x);
  return { syns: true, x, z, y, st };
}
const RAKNA = [1.65, 2.2, 2.75, 3.3].map(o => S('35') + 0.4 + o);
const NICK6 = { ko: S('41') + 0.3 + 1.0, gris: S('41') + 0.3 + L_('41'), lamm: S('42') + 0.3 + 1.0, hona: S('42') + 0.3 + L_('42') };
function gardDjur(n, i, t) {   // uppslag 6: står, studsar på sitt tal, nickar på sitt hej då
  const h = DJUR[n].h, fas = 3 + i * 1.7; let st = stall0(t, fas), y = 0;
  const g = glad(t, RAKNA[i] - 0.3, h); y += g.y; st.sq += g.sq; st.gl = Math.max(st.gl, g.gl);
  const nk = bump(NICK6[n] - 0.1, NICK6[n] + 0.7, t, 0.2); st.ned += 14 * nk; st.hg += 6 * nk; st.gl = Math.max(st.gl, nk);
  st.svans += 8 * st.gl * Math.sin(t * 2 * PI * 2);
  ALL[n].k.luft = y;
  return { y, st };
}

// ---- leoparden per rad ----
// vinkar: riggens egen vinkning (armen bakom kroppen, sänkt tills hela tassen syns: leopardens armar är korta)
const vinka = (f, p, tl, d) => tl < 0 || tl > d ? [f, p] : L.ARMROR.vinka(f, p, tl, L.ARMROR.inUt(tl, d), { hand: 0 });
const peka = (f, p, mal, k) => k > 0.001 ? L.ARMROR.peka(f, p, mal, k, { hand: 1 }) : [f, p];
const tillRigg = (w, pos) => [512 + (w.x - pos.x) / FIG.ENHET, FOT - (w.y - pos.y) / FIG.ENHET];   // världen → riggens px
function handPos(f, p) { const h = L.ARMROR.hojd('r', (f.armar?.[1] || 0) + (p.armar?.[1] || 0)); return FIG.fig2varld(L.ARMROR.tass('r', h)); }
// leopardens reaktioner (7/12, Sanna "more reactions"): jättegla och ett litet hopp när djuret har ätit, när kärran är full, när ägget kommer och på "fin dag"
const REAK = [...Object.values(MATA).map(m => S(m) + MT.mumsa + L_('17') + 0.35), KARR_KLAR + 0.25, S('34') + 1.2 + 1.0 + L_('34') + 0.3, S('36') + 0.5];
const leoHopp = t => REAK.reduce((y, t0) => y + glad(t, t0, 0.335).y, 0);
let MATMAL = null;   // var maten hålls (världen), sätts i leoparden() och används för maten i tassen
function leoparden(t, pos, g) {
  const r = rad(t), id = r.id, tl = t - r.s, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  MATMAL = null;
  f = L.blanda(f, 'jatteglad', REAK.reduce((mx, t0) => Math.max(mx, bump(t0 - 0.1, t0 + 1.7, t, 0.3)), 0));
  const n = r.st.upp, djur = Object.keys(DJUR).find(d => DJUR[d].upp === n);
  if (n >= 2 && n <= 5 && djur && t > S(UT[djur]) + 0.6) blick(9, 2, 0.8);   // tittar på djuret
  switch (id) {
    case '07': [f, p] = vinka(f, p, t - M('07') - 1.9, 2.0); f = L.blanda(f, 'jatteglad', bump(M('07') + 1.3, slut('07'), t, 0.3) * 0.7); break;
    case '08': { const k = mjuk(tl / 0.4) * (1 - mjuk((tl - 0.9) / 0.3)); blick(-10 + 22 * mjuk((tl - 0.1) / 0.8), -2, k); [f, p] = nick(f, p, t - SV('08', '44') - 0.1); break; }
    case '13': { const k = bump(r.s + 0.3, slut('13') - 0.2, t, 0.35); f = L.blanda(f, 'forvanad', 0.6 * k); p.armar = [p.armar[0] + 30 * k, p.armar[1] + 30 * k]; blick(0, 8, k); break; }
    case '14': blick(-11, 5, mjuk(tl / 0.4)); f = L.blanda(f, 'nyfiken', 0.5); break;
    case '15': blick(-10, 5); f = L.blanda(f, 'jatteglad', bump(S('15') + 0.55, slut('15'), t, 0.3)); break;
    case '16': [f, p] = nick(f, p, t - SV('16')); break;
    case '12': case '21b': case '26b': blick(9, 2); [f, p] = nick(f, p, t - SV(id, '51')); f = L.blanda(f, 'jatteglad', bump(M(id, '51'), slut(id), t, 0.3) * 0.6); break;
    case '31b': blick(9, 3); break;
    case '32': { blick(-11, 8, mjuk(tl / 0.4) * (1 - mjuk((tl - 2.0) / 0.3))); f = L.blanda(f, 'jatteglad', bump(S('32') + 1.7, slut('32'), t, 0.3) * 0.8); break; }
    case '33': blick(8, 6); break;
    case '34': f = L.blanda(f, 'forvanad', bump(S('34') + 1.25, S('34') + 2.4, t, 0.2)); blick(8, 7); break;
    case '35': f = L.blanda(f, 'jatteglad', 0.5); blick(-12, 2, 0.8); break;
    case '37': blick(-11, 7, mjuk(tl / 0.4)); [f, p] = nick(f, p, t - SV('37') - 0.1); break;
    case '38': { const k = bump(S('38') + 0.15, S('38') + 1.55, t, 0.2); f = L.blanda(f, 'mums', k);
      const mal = [560, 500]; [f, p] = peka(f, p, mal, k); MATMAL = { typ: 'apple', w: FIG.fig2varld([548, 505]), k }; break; }
    case '43': [f, p] = vinka(f, p, t - M('43') - 0.15, 2.2); f = L.blanda(f, 'jatteglad', 0.5); break;
  }
  // matar djuret (rad 17, 22, 27): lutar sig mot kärran och tar maten, går fram och håller fram den mot djurets mun
  const m = MATA[djur];
  if (m && t > S(m) - 0.1 && t < slut(m)) {
    // ansats (7/12): tittar ner i kärran, lutar sig lite bakåt, sedan fram och tar maten
    const a = S(m), D = DJ[djur], ta = bump(a + MT.ta[0], a + MT.ta[1], t, 0.25), bak = bump(a, a + MT.ta[0] + 0.25, t, 0.12), hall = bump(a + MT.ta[1] - 0.15, a + MT.upp + 0.1, t, 0.3);
    p.luta = (p.luta || 0) - 5 * ta + 2.5 * bak; blick(-12, 8, Math.max(ta, bak));
    if (t > a + MT.ga[1] - 0.2) blick(10, 3, 0.9);   // tittar på djuret när det äter
    const mun = D.varld([D.MUN[0], D.MUN[1] + 40 * mjuk((t - a - MT.ner) / 0.4)]);
    [f, p] = peka(f, p, tillRigg(mun, pos), hall);
    const typ = { ko: 'ho', gris: 'apple', lamm: 'morot' }[djur];
    if (t > a + MT.ta[1] - 0.15) MATMAL = { typ, w: hall > 0.05 ? handPos(f, p) : null, mun, k: hall, a };
  }
  if (g) { const [, ps] = L.steg(g.fas, 0.9 * g.k, g.dir * g.k); p = { ...p, ...ps, armar: p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, g.k)) }; blick(6 * g.dir, 2, g.k); }
  return [renaOgon(BL, f, t), p];
}
// maten i tassen (7/12 "apple gets bits"): syns från greppet; på varje bett försvinner en bit ur sidan mot djuret (bettmärken i
// bilden, äpplet och moroten med ljust fruktkött i kanten) och smulor faller; borta efter sista bettet
const BETTB = Object.fromEntries(Object.entries(IHAND).map(([typ, K]) => {
  const i = K.m.material.map.image, W = i.width, H = i.height, r = 0.27 * Math.min(W, H), kott = { apple: '#F6E6B4', morot: '#F9B868' }[typ];
  const B = [[1.02, 0.42], [0.8, 0.62], [0.6, 0.38]];   // bettens mitt (andel av bilden), från höger
  return [typ, [0, 1, 2].map(n => { const c = duk(W, H), q = c.getContext('2d'); q.drawImage(i, 0, 0);
    for (const [bx, by] of B.slice(0, n + 1)) for (const [dx, dy, rr] of [[0, 0, 1], [-0.32, -0.55, 0.55], [-0.32, 0.55, 0.55]]) {
      const x = W * bx + dx * r, y = H * by + dy * r;
      if (kott) { q.globalCompositeOperation = 'source-atop'; q.fillStyle = kott; q.beginPath(); q.arc(x, y, r * rr * 1.18, 0, 7); q.fill(); }
      q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(x, y, r * rr, 0, 7); q.fill(); }
    return tex(c); })];
}));
for (const K of Object.values(IHAND)) { K.hel = K.m.material.map; K.m.castShadow = false; }
const SMUL = { ho: ['#E8C25A', '#D9A93E'], apple: ['#F6E6B4', '#D83A2E'], morot: ['#F08A2A', '#F9B868'] };
let SMULOR = [];   // [t0, världen, typ] för bildrutans smulor
function matenITassen(t) {
  for (const k of Object.values(IHAND)) gom(k);
  SMULOR = [];
  if (!MATMAL || !MATMAL.w) return;
  const K = IHAND[MATMAL.typ], a = MATMAL.a ?? S('38');
  const bett = MATMAL.a != null ? MT.bett.map(b => a + b) : [S('38') + 0.45, S('38') + 1.05, S('38') + 1.35];
  const n = bett.filter(b => t > b).length;
  const w = MATMAL.w, mun = MATMAL.mun || w;
  bett.forEach(b => { if (t > b && t < b + 0.9) SMULOR.push([b, mun, MATMAL.typ]); });
  if (n >= 3) return;
  K.m.material.map = n ? BETTB[MATMAL.typ][n - 1] : K.hel; if (K.m.customDepthMaterial) K.m.customDepthMaterial.map = K.m.material.map;
  const sk = [1, 0.94, 0.88][n], pop = 1 + 0.12 * bump(a + MT.ta[1] - 0.15, a + MT.ta[1] + 0.15, t, 0.08) + 0.06 * bett.reduce((s, b) => s + bump(b - 0.02, b + 0.18, t, 0.06), 0);
  K.m.visible = true; K.m.rotation.x = 0; K.m.position.set(w.x, w.y - K.h * sk * 0.5, w.z + 0.03); K.m.scale.setScalar(sk * pop);
}
function smulor(t) {   // 6 smulor per bett: ut från munnen, faller mot marken och tonas bort (i #ov)
  let h = '';
  for (const [b, p, typ] of SMULOR) {
    let f = Math.floor(b * 1000) % 997 + 3; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 6; i++) {
      const u = t - b, vx = (r() - 0.35) * 0.09, vy = 0.03 + r() * 0.05, y = Math.max(SIDA + 0.004, p.y - 0.01 + vy * u - 0.45 * u * u);
      const w = v3(p.x + 0.01 + vx * u, y, p.z + 0.02), [x, sy] = skarm(w), sy2 = skarm(w.clone().add(v3(0, 0.006, 0)))[1];
      const rad = Math.max(2.5, Math.abs(sy - sy2)) * (0.7 + r() * 0.6), op = 1 - mjuk((u - 0.5) / 0.4);
      h += `<ellipse cx="${x.toFixed(1)}" cy="${sy.toFixed(1)}" rx="${rad.toFixed(1)}" ry="${(rad * 0.8).toFixed(1)}" fill="${SMUL[typ][i % 2]}" opacity="${op.toFixed(2)}"/>`;
    }
  }
  return h;
}

// ---- en bildruta ----
const SIFF = Object.keys(DJUR);
function siffror(t) {
  let h = ''; const t1 = slut('35') - 0.2;
  SIFF.forEach((n, i) => { const t0 = RAKNA[i]; if (t < t0 - 0.4 || t > t1 + 0.4) return;
    const D = ALL[n], p = v3(D.k.m.position.x, SIDA + D.h + 0.09, D.k.m.position.z), [x, y] = skarm(p),
      y2 = skarm(p.clone().add(v3(0, 0.07, 0)))[1];
    h += klistermarke(t, { x, y, d: Math.max(80, Math.abs(y - y2)), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3, 5][i] }); });
  return h;
}
const GLIMTAR = [[LAD_KLAR - 0.4, () => v3(LAD[0], SIDA + LAD[2] * 0.55, LAD[1] + 0.02), 120], [KARR_KLAR - 0.4, () => U.KARRA.m.getWorldPosition(v3()).add(v3(0, 0.1, 0)), 80],
  [S('40') + 0.1, () => v3(LAD[0], SIDA + LAD[2] * 0.6, LAD[1] + 0.02), 120]];

async function bildruta(t) {
  FALL.parm(t);
  // uppslaget och sidvändningen
  const r = rad(t), vr = r.st.vand ? r : null, ny = r.st.upp;
  // sidvändningen (vand.js): ner → vand → upp, u = tid sedan bladets rad började vändas
  const u = vr ? t - vr.s - vr.v0 : -1, vfas = !vr || u < 0 || u >= RM.VANDL ? null : u < VT.ner ? 'ner' : u < VT.ner + VT.vand ? 'vand' : 'upp';
  const uu = k01((u - VT.ner) / VT.vand);   // bladets vändning 0–1 (kolumn() mjukar själv)
  F = { visad: vr && u < 0 ? ny - 1 : ny, fas: vfas, tl: u, u: uu, gammal: vr ? ny - 1 : 0, ny };
  for (const c of KOPIOR_NU) for (const m of c.ms) m.visible = false; KOPIOR_NU = [];
  BLAD.visible = BLAD_B.visible = vfas === 'vand';
  if (vfas === 'vand') { boj(BLAD, uu); BLAD_B.material.opacity = 1 - mjuk((uu - 0.8) / 0.2); BLAD.material.transparent = true; BLAD.material.opacity = 1 - mjuk((uu - 0.85) / 0.15); }
  // kullarna (gemensamma): de riktiga hör till det nya uppslaget, kopian till det gamla
  // uppslag 1 och 6 har bara det långa fältbandet (BAKUTAN), inga gröna kullar
  U.BAK.forEach((k, i) => { const e = FALL.e(k, t), s = vfas ? F.ny : F.visad; placera(k, s, k.x, k.y, k.z, !BAKUTAN.includes(s), e);
    if (vfas) placera(BAK2[i], F.gammal, k.x, k.y, k.z, !BAKUTAN.includes(F.gammal), 1); else gom(BAK2[i]); });
  // korten på uppslagen
  for (const [u, ks] of Object.entries(U.UPP)) {
    const sida = +u;
    ks.forEach((k, j) => {
      let e = sida === 1 ? (k === LADUGARD ? 1 : FALL.e(k, t)) : sida === 6 ? FALL.e(k, t, 1) : 1, syns = true;
      if (k === LADUGARD) syns = t >= LAD_KLAR - 0.05;
      // gissningen: saken djuret gömmer sig bakom vickar på varje ljud
      if (HOR[sida] && j === SAK[sida]) { const a = S(HOR[sida]), ts = RR[HOR[sida]].ljud.map(([, o]) => a + o); k.m.rotation.z = ts.reduce((s, b) => s + 0.045 * bump(b, b + 1.1, t, 0.15) * Math.sin((t - b) * 9), 0); }   // lugn vickning (22 rad/s flimrade)
      placera(k, sida, k.x, k.y, k.z, syns, e);
    });
    for (const m of ks.plattor || []) placera(m.__k ??= plattKort(m), sida);
  }
  // djuren på sina uppslag
  for (const [n, D] of Object.entries(DJ)) {
    const l = spelDjur(n, t);
    if (l.syns) { D.rita(l.st); placera(D.k, DJUR[n].upp, l.x, D.k.y + l.y, l.z, true); }
    else gom(D.k);
  }
  // kycklingarna: följer hönan ut, pickar när hon pickar; på uppslag 6 runt hönan
  const hl = t => spelDjur('hona', t);
  U.KYCKLINGAR.forEach((k, i) => {
    const t0 = S('31') + 0.7 + 0.13 * i, l = hl(t - 0.35 - 0.12 * i);
    if (t < t0 || !l.syns) return gom(k);
    if (l.x + KYCK[i][0] > HUSKANT - 0.03 && l.z + KYCK[i][1] < -0.2) return gom(k);   // bakom hönshuset: syns inte mellan benen (7/12)
    const lp = hl(t - 0.38 - 0.12 * i), mv = l.syns && lp.syns ? Math.hypot(l.x - lp.x, l.z - lp.z) > 0.0004 : false;
    const y = mv ? 0.009 * Math.abs(Math.sin((t + i) * 12)) : 0;
    k.m.rotation.z = (t > S('33') + 1.0 && t < S('34')) ? -0.25 * Math.max(0, Math.sin((t - S('33')) * 5 + i * 1.3)) ** 6 * (k.m.scale.x < 0 ? -1 : 1) : 0;
    placera(k, 5, l.x + KYCK[i][0], k.y + y, l.z + KYCK[i][1], true);
  });
  // kycklingarna på uppslag 6 kommer först efter räkningen (7/12 "counting to 4 feels off with the chickens in view"): de trippar in
  // från höger till hönan på "fin dag"
  U.KYCK6.forEach((k, i) => { const k0 = S('36') + 0.15 + 0.14 * i, ku = k01((t - k0) / 1.3), e = 1 - (1 - ku) ** 2;
    if (t < k0) return gom(k);
    k.m.rotation.z = ku < 1 ? 0 : -0.22 * Math.max(0, Math.sin(t * 1.3 + i * 2.1)) ** 8 * (k.m.scale.x < 0 ? -1 : 1);
    placera(k, 6, k.x + 0.55 * (1 - e), k.y + (ku > 0 && ku < 1 ? 0.01 * Math.abs(Math.sin((t - k0) * 13)) : 0), k.z, true, FALL.e(k, t, 1)); });
  // kornen och ägget
  const ks = mjuk((t - S('32') - 1.35) / 0.5); KORN.m.scale.set(0.3 + 0.7 * ks, 0.3 + 0.7 * ks, 1); placera(KORN, 5, KORN.x, KORN.y, KORN.z, t > S('32') + 1.35);
  { const p34 = S('34') + 1.2, s = t > p34 ? reser((t - p34) / 0.35) : 0; AGG.m.scale.setScalar(Math.max(0.01, s)); placera(AGG, 5, HK[0] + 0.01, AGG.y ?? SIDA, HK[1] + 0.01, t > p34); }
  // uppslag 6: alla fyra djuren
  SIFF.forEach((n, i) => { const D = ALL[n], g = gardDjur(n, i, t); D.rita(g.st); placera(D.k, 6, D.k.x, D.k.y + g.y, D.k.z, true, FALL.e(D.k, t, 1)); });

  // leoparden och kärran
  const [lx, lz, gk, dir, fas] = vag(t), [bx, bz] = vag(t, false), off = KOFF(t);
  const ute = Math.abs(lx) > 1.55 || t < S('07');
  const utanfor = t >= STANG + UT_T.hopp[0] - 0.02;
  if (utanfor) { const [x, y, z] = utPos(t); leo.position.set(x, 0.002 + y, z); vik(FIG, 1); leo.visible = true; }
  else { leo.position.set(lx, FIG.y, lz); vik(FIG, FALL.e(FIG, t, 1)); leo.position.y += leoHopp(t); leo.visible = !ute; }
  if (leo.visible) { let [f, p] = leoparden(t, leo.position, !utanfor && gk > 0.01 ? { k: gk, dir, fas } : 0);
    if (utanfor) { MATMAL = null; [f, p] = vink(f, p, t - STANG - UT_T.vink, UT_T.vinkD, true); }
    L.rita(G, f, p); await FIG.textur(t); }
  else MATMAL = null;
  const kx = bx + off[0], kz = bz + off[1], karrSyns = t >= KARR_KLAR - 0.05 && Math.abs(kx) < 1.55;
  const skak = bump(S('32') + 0.95, S('32') + 1.9, t, 0.2) * Math.sin((t - S('32')) * 8);   // lugn gungning, 20 rad/s flimrade (Sanna "skottkärra flickering")
  const spegel = t > S('v5') + 1 ? -1 : 1; U.KARRA.m.scale.x = spegel;   // uppslag 6: kärran till höger om leoparden, handtagen mot henne
  U.KARRA.m.rotation.z = 0.08 * skak; U.KARRA.m.position.set(kx, U.KARRA.y, kz);   // kritan ritar på kärrans plats även innan den syns
  if (karrSyns) sta(U.KARRA, kx, U.KARRA.y, kz, FALL.e(U.KARRA, t, 1)); else gom(U.KARRA);
  // maten i kärran: poppar upp när kärran fylls, tas en i taget
  const lada = new Set(r.st.lada ?? [0, 1, 2, 3, 4]);
  for (const [id, ix] of Object.entries(TA)) if (r.id === id && t > S(id) + (id === '38' ? 0.2 : 0.35)) ix.forEach(i => lada.delete(i));
  U.ILADAN.forEach(({ k, dx, dy }, i) => {
    const s = reser((t - KARR_KLAR - 0.02 * i) / 0.35);
    if (!karrSyns || !lada.has(i) || s <= 0.01 || t > STANG + 0.4) return gom(k);
    // maten följer kärrans gungning (vrids kring kärrans fot), står 12 mm bakom och kastar ingen skugga på kärran (flimret 7/12)
    const vz = U.KARRA.m.rotation.z, ry = SIDA + dy - U.KARRA.y, rx = spegel * dx;
    k.m.castShadow = false; k.m.rotation.z = vz; k.m.scale.setScalar(s);
    sta(k, kx + rx * Math.cos(vz) - ry * Math.sin(vz), U.KARRA.y + rx * Math.sin(vz) + ry * Math.cos(vz), kz - 0.012, 1);
  });
  matenITassen(t);

  // kameran, kritan, siffrorna, glimtarna
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + siffror(t) + smulor(t);
  for (const [t0, p, rr] of GLIMTAR) ov += glimt(t, t0, p(), rr);
  RAKNA.forEach((t0, i) => { const D = ALL[SIFF[i]]; ov += glimt(t, t0, v3(D.k.m.position.x, SIDA + D.h * 0.7, D.k.m.position.z), 70, 4, 30); });
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: radernas vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(PARM[1]); scen.updateMatrixWorld(true);
const KAM = kamera(cam, U.VY, { fovGlid: true, blur: n => /nara/.test(n) ? 0.008 : /halv|djur|mata|gom|leo6|hej|karra/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
const GLID = { '03': [0, 1.6], '12': [0.1, 1.0], '21b': [0.1, 1.0], '26b': [0.1, 1.0], '31b': [0.1, 1.0], '17': [0, 0.8], '22': [0, 0.8], '27': [0, 0.8], '33': [0, 0.8], '36': [0, 1.2], '39': [0, 1.0], '16': [0, 0.8] };
let forra = '';
const G0 = v3(0, SIDA, 0);
for (const r of RAD) {
  const namn = r.st.vy, key = namn + ':' + r.st.upp;
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'in'); forra = 'in:1'; continue; }
  if (r.id === '02') continue;
  if (r.id === '44') {   // 062 ?slut=ut: pärmen slår igen, kameran sänks till bordet framför boken, leoparden skuttar in och vinkar
    KAM.stangning(r.s); const V = KAM.VYER, f = V.at(-1), P = [0, 0, UTZ], mal = v3(0, 0.17, UTZ), L1 = lage(v3(0, 0.24, UTZ + 1.15), mal, P), [p0, m0] = fran3(f.till, KAM.platser[f.mot]);
    V.push({ ...f, t: r.s + SLUTET.ut, fran: f.till, till: f.till, rorelse: 'hold' }); KAM.platser.pUt = P;
    V.push({ t: r.s + UT_T.ner, mot: 'pUt', fran: lage(p0, paZ(p0, m0, UTZ), P), till: L1, fov: f.fov, mal, blur: 0.006, rorelse: 'glid' });
    V.push({ t: r.s + UT_T.landa, mot: 'pUt', fran: L1, till: skjut(L1), fov: f.fov, mal, blur: 0.006, rorelse: 'push' });
    KAM.irisVid(r.s + UT_T.iris, mal); continue; }
  // räkningen (7/12 "more camera movement"): in mot kon och grisen, glider åt höger med talen till lammet och hönan, ut på "Fyra djur!"
  if (r.id === '35') { vy(r.s, 'alla', G0); glid(r.s + 0.3, 1.5, 'raknaV', G0); glid(RAKNA[0] - 0.2, RAKNA[3] - RAKNA[0] + 0.6, 'raknaH', G0); glid(RAKNA[3] + 0.9, 1.3, 'alla', G0); forra = key; continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, G0); else vy(r.s, namn, G0);
}

// ---- ljudet ----
const VOL = f => /(glitter|glimt)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /(pop|swoosh|landa-mjuk)/.test(f) ? 0.7 : /spinn/.test(f) ? 1.1 : 1.0;
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT });
