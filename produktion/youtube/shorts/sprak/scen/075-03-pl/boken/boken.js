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
import { lad, $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, vik, PARM, SLUTET, fallning, figurKort, renaOgon, vink, kritan,
  ljuset, BONDGARD, djupskarpa, kamera, starta, mark, mat, lage, fran3, paZ, skjut, markUt } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, MW, MD, DJUR, DJURPOS, DPOS, BAKUTAN, LEOPOS, KARRPOS, GOMD, LEO1, KARR1, LAD, ALLA, LEO6, KARR6, KYCK, VAND6, VAND_Z, vagen, byggUppslaget } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

const RM = await import('/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/rader.mjs');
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
// fix 10 ("turning pages still look bad, make it more simple", "a bit too slow"): bladet fälls rakt bakåt kring bakkanten som en flik,
// utan snett hörn (LEDA 0) och bara en svag böj (KROK), utan ansats, och kameran står still (ingen utdragning)
const NS = 48, LEDA = 0, KROK = 0.35, BLAD_Y = SIDA + 0.003;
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
const BLAD = new THREE.Mesh(BLAD_G, mat(tex(mark('#7CCB4E', '#A2DE72', '#5DB040', vagen)), { side: THREE.FrontSide })); BLAD.receiveShadow = BLAD.castShadow = true;
// fix 9: baksidan är ett papper: himlen med papperskant runt, i ljuset (böjen blir ljus och mörk) och med skugga på nya uppslaget. Förut en platt,
// oupplyst himmel som inte syntes mot väggens himmel: bladet såg ut som en blå skiva som svepte in från sidan
const SKY = (() => { const i = U.HIMMELTEX.image, c = duk(i.width, i.height), x = c.getContext('2d'), k = Math.round(i.width * 0.018);
  x.drawImage(i, 0, 0); x.strokeStyle = '#F4ECDD'; x.lineWidth = 2 * k; x.strokeRect(0, 0, c.width, c.height);
  x.strokeStyle = 'rgba(120,96,70,0.22)'; x.lineWidth = Math.max(2, k / 6); x.strokeRect(k, k, c.width - 2 * k, c.height - 2 * k);
  const t = tex(c); t.repeat.y = -1; t.offset.y = 1; t.needsUpdate = true; return t; })();
const BLAD_B = new THREE.Mesh(BLAD_G, mat(SKY, { side: THREE.BackSide, transparent: true, emissive: 0xffffff, emissiveMap: SKY, emissiveIntensity: 0.37 }));   // fix 10: lyser lite själv, annars mörk i skuggan; fix 12: 0,37 mätt så att bladet har pärmens blå när det står (ingen blixt när det tonas)
for (const m of [BLAD, BLAD_B]) { m.userData.vila = BLAD_G.attributes.position.array.slice(); m.visible = false; scen.add(m); }
// fix 11 ("can the turned down content follow page along?"): det gamla uppslagets nedfällda kort trycks på bladets gräs (bilden på papper, som
// kortets tryckta baksida, foten bakåt och toppen framåt) och följer med när bladet lyfts. Förut böjbara kopior, som inte syntes från kameran
const TRYCKG = BLAD.material.map.image, TRYCKC = duk(TRYCKG.width, TRYCKG.height), TRYCKT = tex(TRYCKC); BLAD.material.map = TRYCKT;
let TRYCK = [], TRYCK_N = null;
function tryckBladet() {
  const n = TRYCK.map(([k]) => k.m.uuid).join(); if (n === TRYCK_N) return; TRYCK_N = n;
  const x = TRYCKC.getContext('2d'), W = TRYCKC.width, H = TRYCKC.height; x.clearRect(0, 0, W, H); x.drawImage(TRYCKG, 0, 0);
  const cx = v => (v / MW + 0.5) * W, cz = v => (v / MD + 0.5) * H;
  for (const [k, kx, kz] of TRYCK) {
    const g = k.m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox, sx = k.m.scale.x || 1, i = k.m.material.map?.image;
    if (!(i instanceof HTMLCanvasElement || i instanceof HTMLImageElement || i instanceof ImageBitmap || i instanceof OffscreenCanvas)) continue;   // t.ex. kort utan egen bild
    const X0 = cx(kx + Math.min(b.min.x * sx, b.max.x * sx)), X1 = cx(kx + Math.max(b.min.x * sx, b.max.x * sx));
    x.save();
    // platta kort (lerpölen, kornen) ligger med toppen bakåt; nedfällda kort med foten bakåt, och tryck() vänds tillbaka så att bilden står rätt sedd från kameran
    if (k.platt) { x.translate(sx < 0 ? X1 : X0, cz(kz - b.max.y)); x.scale(sx < 0 ? -1 : 1, 1); x.drawImage(i, 0, 0, X1 - X0, cz(kz - b.min.y) - cz(kz - b.max.y)); }
    else { const Z0 = cz(kz + b.min.y), Z1 = cz(kz + b.max.y); x.translate(sx < 0 ? X1 : X0, Z1); x.scale(sx < 0 ? -1 : 1, -1); x.drawImage(tryck(i), 0, 0, X1 - X0, Z1 - Z0); }
    x.restore();
  }
  TRYCKT.needsUpdate = true;
}
// kullarna står på varje uppslag: de riktiga hör till det nya uppslaget under vändningen, kopian (BAK2) till det gamla
const BAK2 = U.BAK.map(k => { const m = k.m.clone(); m.customDepthMaterial = k.m.customDepthMaterial; scen.add(m); return { ...k, m, flik: null }; });
// tryckt baksida (vand.js): ett nedfällt kort visar sin bild svagt, vänd så att den står rätt sedd från kameran
function tryck(src, ut = duk(src.width, src.height)) {
  const x = ut.getContext('2d'); x.save(); x.clearRect(0, 0, ut.width, ut.height); x.translate(0, ut.height); x.scale(1, -1);
  x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#F4ECDD'; x.fillRect(0, 0, ut.width, ut.height);
  x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.72; x.drawImage(src, 0, 0); x.restore(); return ut;   // fix 7: mer av bilden, förut ett vitt streck när kullarna fälldes (fix 11: return låg i kommentaren)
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
  // kontaktskuggan krymper när kortet fälls i stället för att slockna på en bildruta: ett dussin kort i rad blinkade i varje sidvändning (Sanna 2026-12-15, "a bit flickery")
  if (k.flik) { const fs = k01((e - 0.35) / 0.55) * (1 - k01((k.luft || 0) / 0.03)); k.flik.visible = fs > 0.01; k.flik.scale.set(fs, fs, 1); k.flik.position.set(x + (k.fdx || 0), SIDA + 0.0009, z + (k.fdz || 0)); }
}
// fix 8 ("faster page transitions, more like book turning pages"): som i en riktig popupbok. Ett gammalt kort viks ner precis innan
// bladet under det börjar lyftas (lyftT, vid kortets högra kant: bladet lyfts från höger), och ett nytt kort reser sig så fort bladet
// inte längre är i vägen för det (friT: inget av bladet inom kortets svep, framifrån först), medan bladet ännu vänds. Tider från vändningens start
function kolH(x, s, u) { const K = kolumn(x, u), j = Math.max(0, Math.min(NS - 1e-6, s / (MD / NS))), a = Math.floor(j), f = j - a; return K[a].map((v, i) => lerp(v, K[a + 1][i], f)); }
const matt = k => { const g = k.m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox; return [(b.max.x - b.min.x) * Math.abs(k.m.scale.x || 1), k.h || (b.max.y - b.min.y)]; };
const LYFT = new Map(), FRI = new Map();
// fix 9: bladets läge ur tiden in i vändningen: hörnet lyfts (ANSATS.a på ta s), stannar (th s), sedan vänds bladet med mjuk start och landning.
// tAv är omvändningen (tid från vändningens start), för lyftT och friT
const ANSATS = { a: 0, ta: 0, th: 0 };   // fix 10: ingen ansats (förut a 0,08, ta 0,3, th 0,12)
function uAv(x) { const { a, ta, th } = ANSATS, V = RM.VANDT.vand; if (x <= 0) return 0; if (x < ta) return a * mjuk(x / ta); if (x < ta + th) return a;
  const l = k01((x - ta - th) / (V - ta - th)), io = l < 0.5 ? 4 * l ** 3 : 1 - (-2 * l + 2) ** 3 / 2; return lerp(a, 1, 0.5 * l + 0.5 * io); }
function tAv(u) { let x = 0; while (x < RM.VANDT.vand && uAv(x) < u) x += 0.005; return RM.VANDT.ner + x; }
function lyftT(k, x, z) {
  const key = k.m.uuid + x.toFixed(3) + z.toFixed(3); if (LYFT.has(key)) return LYFT.get(key);
  const xr = Math.min(MW / 2, x + matt(k)[0] / 2), s = Math.max(0, z - VAND_Z); let u = 0;
  while (u < 1 && kolH(xr, s, u)[0] < 0.004) u += 0.01;
  const tt = tAv(u); LYFT.set(key, tt); return tt;
}
function friT(k, x, z) {
  const key = k.m.uuid + x.toFixed(3) + z.toFixed(3); if (FRI.has(key)) return FRI.get(key);
  const [w, h] = matt(k), xs = [x - w / 2, x, x + w / 2].map(v => Math.max(-MW / 2, Math.min(MW / 2, v)));
  const iVagen = u => xs.some(xx => kolumn(xx, u).some(([y, zz]) => { const zl = VAND_Z + zz; return zl > z - 0.02 && zl < z + h + 0.02 && y < h + 0.03; }));
  let u = 1; while (u > 0 && !iVagen(u - 0.01)) u -= 0.01;
  const tt = tAv(u); FRI.set(key, tt); return tt;
}
// var kortet hör: sida = uppslaget. Under vändningen fälls det gamla ner och åker med bladet som kopia, det nya ligger tryckt och fälls upp
function placera(k, sida, x = k.x, y = k.y, z = k.z, syns = true, e = 1) {
  if (!syns) return gom(k);
  if (k.folj) k.m.scale.setScalar(1);
  if (F.fas && sida === F.gammal) {
    const tL = lyftT(k, x, z); if (F.tl < tL) return sta(k, x, y, z, e * (1 - mjuk((F.tl - tL + 0.3) / 0.3)), SIDA + lagHojd(z));
    gom(k); if (F.fas === 'vand') TRYCK.push([k, x, z]); return;   // fix 11: tryckt på bladet (tryckBladet), inte en kopia
  }
  if (F.fas && sida === F.ny) {
    if (F.fas === 'ner') return gom(k);
    if (k.platt) return sta(k, x, y, z, e);
    if (k.folj) { const t0 = friT(k.folj, k.folj.x, k.folj.z) + 0.3; if (F.tl < t0) return gom(k); k.m.scale.setScalar(Math.max(0.01, reser((F.tl - t0) / 0.3))); return sta(k, x, y, z, e); }   // äpplena poppar upp när trädet står
    // fix 6 ("polish the page-turn transition"): de nya korten syns inte nedfällda (den tryckta baksidan sågs som ett grått spöke under bladet), de reser sig när det är deras tur
    const tF = friT(k, x, z); if (F.tl < tF) return gom(k);
    return sta(k, x, y, z, e * Math.max(0.12, reser((F.tl - tF) / 0.4)), golv(z));
  }
  if (F.fas) return gom(k);
  return sida === F.visad ? sta(k, x, y, z, e) : gom(k);
}

// ---- djurens riggar: delarna i lagerordning på en duk, varje bildruta ----
// fix 6 ("place cow mouth more in center and higher up"): mitt mellan näsborrarna (200, 586)/(332, 587), 50 px under dem
const MUNFIX = { ko: [268, 654, 50] };   // fix 15 ("lower mouth of cow a bit"): 18 px lägre
async function djurRigg(n, h, [x, z], flip = 1) {
  const rig = await (await fetch(`${RQ}${n}-fyra/${n}-rigg.json`)).json(), fil = d => `${RQ}${n}-fyra/${d === 'body' ? rig.kropp : rig.delar[d].fil}`;
  const IM = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(fil(d))])));
  const c0 = duk(rig.storlek, rig.storlek), q0 = c0.getContext('2d'); for (const d of rig.lager) q0.drawImage(IM[d], 0, 0);
  const R = ruta(c0), PX = n === 'hona' ? 300 : 70, PT = 90,   // fix 9 ("hens head get clipped on bending down to eat"): hacket för huvudet utanför dukens vänsterkant
    C = duk(R.w + 2 * PX, R.h + PT), q = C.getContext('2d'), T = tex(C);
  const hc = h * C.height / R.h, k = forbered(U.kort(T, hc, x, z, { y: SIDA - 0.012 * h }));
  const fx = R.ox + R.w / 2, fy = R.oy + R.h, s = hc / C.height, ox = PX - R.ox, oy = PT - R.oy, P = rig.delar, hona = n === 'hona';
  const ogon = Array.isArray(rig.oga[0]) ? rig.oga : [rig.oga], HV = P.huvud.vridpunkt;
  const MUN = MUNFIX[n] || rig.mun || [ogon[0][0] - 10, ogon[0][1] + 70, 30];
  const vrid = (p, g) => { q.translate(p[0], p[1]); q.rotate(g * GR); q.translate(-p[0], -p[1]); };
  function huvud(st) {
    q.save(); q.translate(0, st.ned); vrid(HV, st.hg);
    for (const d of rig.lager.filter(d => d.startsWith('ora'))) { q.save(); vrid(P[d].vridpunkt, st.oron[d === 'ora-1' ? 0 : 1]); q.drawImage(IM[d], 0, 0); q.restore(); }
    q.drawImage(IM.huvud, 0, 0);
    // kinder i kod (runda kon och grisen, 7/12): rig.kinder [[x, y, r]] i rig.kind_farg, följer huvudet
    for (const [kx, ky, r] of rig.kinder || []) { const g = q.createRadialGradient(kx, ky, 0, kx, ky, r); g.addColorStop(0, rig.kind_farg + 'AA'); g.addColorStop(0.6, rig.kind_farg + '66'); g.addColorStop(1, rig.kind_farg + '00'); q.fillStyle = g; q.beginPath(); q.ellipse(kx, ky, r, r * 0.78, 0, 0, 7); q.fill(); }
    if (st.nojd > 0.5) for (const [ex, ey, r] of ogon) { q.strokeStyle = '#2B2523'; q.lineWidth = r * 0.6; q.lineCap = 'round'; q.beginPath(); q.arc(ex, ey + r * 0.55, r * 1.05, PI * 1.12, PI * 1.88); q.stroke(); }   // fix 15: nöjda stängda ögon
    else for (const [ex, ey, r] of ogon) { q.fillStyle = '#2B2523'; q.beginPath(); q.ellipse(ex, ey, r, Math.max(1.5, r * 1.12 * st.bl), 0, 0, 7); q.fill();
      if (st.bl > 0.5) { q.fillStyle = 'rgba(255,255,255,0.85)'; q.beginPath(); q.arc(ex - r * 0.35, ey - r * 0.4, r * 0.32, 0, 7); q.fill(); } }
    if (rig.mun) { const [mx0, my, w0] = MUN, mx = mx0 + (st.tx || 0) * 9, o = st.tugg * 20 + st.mu * 26, le = 6 + st.gl * 10, w = w0 * (1 + 0.25 * st.mu);   // fix 6: större mun på ljudet; fix 16: tuggar i sidled (tx) och tydligare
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
    if (st.dorr) { const [cx, cy, rx, ry] = st.dorr; q.beginPath(); q.ellipse(cx, cy, rx, ry, 0, 0, 7); q.clip(); }   // fix 16: hönan tittar ut genom hönshusets dörr
    q.translate(fx, fy); q.rotate(st.luta * GR); q.scale(1 - st.sq * 0.6, 1 + st.sq + st.andas); q.translate(-fx, -fy);
    let klar = false;
    for (const d of rig.lager) {
      if (d.startsWith('ora') || d === 'huvud') { if (!klar) { huvud(st); klar = true; } continue; }
      q.save();
      if (d.startsWith('ben')) { const nr = +d.slice(4), par = hona ? nr % 2 : (nr === 1 || nr === 4) ? 1 : 0; q.translate(st.bx ? st.bx[par ? 0 : 1] : 0, -26 * (par ? st.ben[0] : st.ben[1])); }
      else if (d === 'svans' || d === 'vinge') vrid(P[d].vridpunkt, d === 'svans' ? st.svans : st.vinge);
      q.drawImage(IM[d], 0, 0); q.restore();
    }
    q.restore(); T.needsUpdate = true;
  }
  // riggens px (vila) → världen, från kortets fot
  const varld = ([px, py]) => v3(k.m.position.x + Math.sign(k.m.scale.x || 1) * (px - fx) * s, k.m.position.y + (fy - py) * s, k.m.position.z + 0.012);
  k.m.scale.x = flip;
  return { n, k, rita, varld, s, MUN, HV, flip, h, fx, fy, ogon, hx: (HV[0] - fx) * s, halv: R.w * s / 2 };
}
const DJ = Object.fromEntries(await Promise.all(Object.entries(DJUR).map(async ([n, { h }]) => [n, await djurRigg(n, h, DPOS(n))])));
const ALL = Object.fromEntries(await Promise.all(Object.entries(DJUR).map(async ([n, { h }]) => [n, await djurRigg(n, h, ALLA[n], VAND6.includes(n) ? -1 : 1)])));

// ---- leoparden: v2-riggen med kläderna ----
const L = await v2rigg('leoparden-lova'), FOT = L.FOTTER || 922, TOPP = 104, G = L.figur(512, FOT, 1, $('figurer'));
G.querySelector('.mage').insertAdjacentHTML('afterend', '<g class="klader"><image href="/assets/karaktarer/leoparden-lova/klader/lova-klader-lager.png" width="1024" height="1024"/></g>');
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: 0.335 }), { m: leo, BL, nick } = FIG;

// ---- ljuset, skärpan, kritan ----
ljuset(scen, BONDGARD);
const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;

// ---- boken: korten upp när pärmen slås upp (bara uppslag 1), ner när den stängs ----
const OPPNA = S('02'), STANG = S('44'), FALL = fallning(U.satt, OPPNA, STANG, { ner: RM.UT_T.korten, parm: RM.UT_T.parm, slag: true });   // fix 16: lugnare stängning (UT_T)
const LADUGARD = U.UPP[1][0], FORSTA = U.UPP[1].slice(1);
U.UPP[3].slice(1, 4).forEach(k => { k.folj = U.UPP[3][0]; });   // äpplena i äppelträdet följer trädet när sidan vänds
const ORDNING = FALL.upp([...U.BAK, ...FORSTA]);
FALL.ner([...U.BAK, ...U.UPP[6], ...Object.values(ALL).map(d => d.k), ...U.KYCK6, FIG, U.KARRA]);
// de nya uppslagens kort ligger tryckta under vändningen (vand.js): baksidan visar bilden svagt
for (const D of Object.values(ALL)) D.rita(stall0(0, 0));
[...[2, 3, 4, 5, 6].flatMap(n => U.UPP[n]), ...U.BAK, ...Object.values(ALL).map(d => d.k), ...U.KYCK6].forEach(tryckt);
// fix 9: också det första uppslagets kort och kullarnas kopia (BAK2), som viks ner på bladet: i hela boken syntes de som stora vita fläckar
[...U.UPP[1], ...BAK2].forEach(tryckt);
// slutet utanför boken (062 ?slut=ut, Sanna 7/12): leoparden på bordet framför den stängda boken, tre små hopp från höger in mot mitten
const UT_T = RM.UT_T, UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];
function utPos(t) {
  const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45);
  return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(Math.PI * u), UTZ];
}

// ---- tiderna ----
const VT = RM.VANDT, V0 = v => RR[v].v0, VARV = RM.VARV;
const UT = { ko: '11', gris: '21', lamm: '26', hona: '31' }, MATA = { ko: '17', gris: '22', lamm: '27' }, NARA = { ko: '18', lamm: '28' };
const HOR = { 2: '09', 3: '19', 4: '24', 5: '29' }, SAK = { 2: 0, 3: 0, 4: 0, 5: 0 };   // gissraden och saken djuret gömmer sig bakom (index i UPP)
const VANDR = ['v1', 'v2', 'v3', 'v4', 'v5'], IN = v => S(v) + V0(v) + RM.VANDL + 0.1;   // bladet lyfts v0 s in i raden; leoparden kommer in efter vändningen
const LAD_KLAR = S('06') + 0.5, KARR_KLAR = S('15') + 0.5;
const LEOFRAM = [LEOPOS[0] + 0.17, LEOPOS[1] - 0.02];   // nära nog att tassen når djurets mun
// grisen står längre till höger i layouten (DPOS 0,33 mot 0,24), så leoparden går lika mycket längre fram (QA 7/12: grisen bet i äpplet på avstånd)
const FRAM = { ko: LEOFRAM, lamm: LEOFRAM, gris: [LEOFRAM[0] + DPOS('gris')[0] - DJURPOS[0] - 0.03, LEOFRAM[1]] };   // fix 16: 0,03 längre från grisen (äpplet kläms inte)
const nasta = id => RAD[RAD.findIndex(r => r.id === id) + 1].id;

// ---- leopardens väg: [start, slut, från, till, steg (bara leoparden, kärran står kvar), via] ----
// fix 7 ("position wheelbarrow in front of lepó", "improve animation leo and wheelbarrow"): leoparden skjuter kärran framför sig. Kärran
// är speglad (hjulet åt höger, handtagen åt vänster) och står PUSH till höger om henne medan hon skjuter. På varje uppslag går hon runt
// kärran framför den (RUNT) mellan handtagen och sin plats, så att hon aldrig går genom den.
const PUSH = 0.34, H = k => [k[0] - PUSH, k[1]], RUNT = k => [k[0], k[1] + 0.18], HP = H(KARRPOS), H1 = H(KARR1), H6 = H(KARR6);
const ENTRE = 4.0;   // fix 6 ("slower walk in"): förut 3,0 s
const VAG = [[S('07'), S('07') + ENTRE, [-1.55, LEO1[1]], LEO1]];   // lugn entré (7/12 "slower walk in entrance")
const UTR = {};   // när leoparden tar handtagen och börjar skjuta ut (per vändning)
VANDR.forEach((v, i) => {
  const till = i + 2, ut0 = S(v) + 0.3 + (v === 'v5' ? RM.V5.ut - 0.3 : 0), ut1 = S(v) + V0(v) - 0.05, [fore, hand, kv] = i === 0 ? [LEO1, H1, KARR1] : [LEOPOS, HP, KARRPOS];
  const runt = 0.9 + 0.55 * Math.hypot(fore[0] - hand[0], fore[1] - hand[1]); UTR[v] = ut0 + runt + 0.25;
  VAG.push([ut0, ut0 + runt, fore, hand, true, RUNT(kv)]);                    // runt kärran till handtagen
  VAG.push([UTR[v], ut1, hand, [1.3, hand[1] + 0.1], false, null, true]);   // fix 16 ("utgångarna är språng"): jämn fart hela vägen ut, ca 3 s som entrén   // QA 8/12: främre spåret (+0,1), förut körde kärran genom lammet                            // skjuter ut kärran åt höger
  const in0 = IN(v);
  if (till < 6) { VAG.push([in0, in0 + 1.9, [-2.1, HP[1]], HP]); VAG.push([in0 + 2.1, in0 + RM.ING, HP, LEOPOS, true, RUNT(KARRPOS)]); }   // in med kärran, runt den till sin plats
  else { VAG.push([in0, in0 + RM.ING - 0.4, [-2.1, H6[1]], H6]); VAG.push([in0 + RM.ING - 0.3, in0 + RM.ING + 0.4, H6, LEO6, true]); }   // uppslag 6: över gården till höger
});
// matningen i varv (RM.VARV): till kärrans sida (KS), därifrån till djuret, sist hem
const KS = [KARRPOS[0] + 0.21, KARRPOS[1] + 0.06];
for (const [d, m] of Object.entries(MATA)) {
  let fr = LEOPOS;
  for (const v of VARV[m]) { VAG.push([S(m) + v.till[0], S(m) + v.till[1], fr, KS, true]); VAG.push([S(m) + v.ga[0], S(m) + v.ga[1], KS, FRAM[d], true]); fr = FRAM[d]; }
  const sv = VARV[m].at(-1), hem = S(m) + (sv.slapp ? sv.slapp + 0.4 : sv.upp + 0.9); VAG.push([hem, hem + 0.9, FRAM[d], LEOPOS, true]);   // tillbaka, så att djuret har närbilden för sig själv
}
// fix 7: fröpåsen ur kärran (rad 32): till kärran, tillbaka och häller, till kärran igen, hem
{ const a = S('32'), K = RM.KT; VAG.push([a + K.till[0], a + K.till[1], LEOPOS, KS, true], [a + K.fram[0], a + K.fram[1], KS, LEOPOS, true],
  [a + K.bort[0], a + K.bort[1], LEOPOS, KS, true], [a + K.hem[0], a + K.hem[1], KS, LEOPOS, true]); }
// fix 5 (7/12 kväll): till äppelträdet i 23c och tillbaka i 23e, bakom grisen (via VIA, där hon går förbi grisens djup till vänster om den)
const AT = RM.AT, TRADPOS = [0.64, -0.1], VIA = [-0.12, -0.13];   // QA 8/12: VIA längre bak (förut −0,02), förut såg det ut som att hon gick genom grisen
VAG.push([S('23c') + AT['23c'].ga[0], S('23c') + AT['23c'].ga[1], LEOPOS, TRADPOS, true, VIA]);
VAG.push([S('23e') + AT['23e'].hem[0], S('23e') + AT['23e'].hem[1], TRADPOS, LEOPOS, true, VIA]);
VAG.sort((a, b) => a[0] - b[0]);
const gaJ = u => u < 0.12 ? u * u / 0.24 : (u - 0.06) / 0.94;   // fix 16: mjuk start, sedan jämn fart (utgångarna)
const gaM = u => 0.15 * u + 0.85 * mjuk(u), gaN = (f, t) => 2 * Math.max(2, Math.round(Math.hypot(t[0] - f[0], t[1] - f[1]) / 0.1));
function vag(t, medSteg = true) {   // [x, z, gång 0–1, riktning, stegfas]
  let cur = VAG[0][2];
  for (const [a, b, f, ti, steg, via, jamn] of VAG) {
    if (steg && !medSteg) continue;
    if (t < a) break;
    if (t <= b && via) {   // fix 5: via en punkt utan att stanna där (till äppelträdet bakom grisen, runt kärran)
      const u = k01((t - a) / (b - a)), e = gaM(u), l1 = Math.hypot(via[0] - f[0], via[1] - f[1]), l2 = Math.hypot(ti[0] - via[0], ti[1] - via[1]), d = e * (l1 + l2);
      const [p0, p1, w] = d < l1 ? [f, via, d / l1] : [via, ti, (d - l1) / l2];
      return [lerp(p0[0], p1[0], w), lerp(p0[1], p1[1], w), bump(a, b, t, 0.25), Math.sign(p1[0] - p0[0]) || 1, (gaN(f, via) + gaN(via, ti)) * e / 2.4];
    }
    if (t <= b) { const u = k01((t - a) / (b - a)), e = jamn ? gaJ(u) : gaM(u); return [lerp(f[0], ti[0], e), lerp(f[1], ti[1], e), bump(a, b, t, 0.25), Math.sign(ti[0] - f[0]) || 1, gaN(f, ti) * e / 2.4]; }
    cur = ti;
  }
  return [cur[0], cur[1], 0, 0, 0];
}
// kärran i förhållande till leoparden: på uppslag 1 där kritan ritade den tills hon börjar skjuta, sedan PUSH till höger om henne
for (const v of VANDR) if (Math.abs(UTR[v] - S(v) - (RM.UTR0[v] ?? RM.UTR0.v)) > 0.01) console.warn('UTR0 stämmer inte', v, UTR[v] - S(v));
const KOFF = t => t < UTR.v1 ? [KARR1[0] - LEO1[0], KARR1[1] - LEO1[1]] : [PUSH, 0];
// QA 26/12: medan hon skjuter står hon 1,4 cm framför kärran (samma djup gav flimrande ränder mellan handtaget och svansen) och 3 cm närmare, så att
// tassen ligger på handtaget. In 0,6–0,3 s före, ut 0,25–0,6 s efter
const grepp = t => VAG.reduce((m, [a, b, , , steg]) => steg || a < S('07') + 1 ? m : Math.max(m, mjuk((t - a + 0.6) / 0.3) * (1 - mjuk((t - b - 0.25) / 0.35))), 0);
const skjuter = t => VAG.some(([a, b, , , steg]) => !steg && a > S('07') + 1 && t > a - 0.35 && t < b + 0.35);   // hon håller handtagen

// ---- kritan: ladugården (rad 04–06) och skottkärran (rad 14–15) ----
// fix 7: kärran ritas speglad (hjulet åt höger), så att leoparden kan skjuta den framför sig åt höger (karra-spegel.png och -kontur.json här)
{ const lh = RQ + 'ladugard/cut/ladugard.png', kh = new URL('./karra-spegel.png', import.meta.url).pathname;
  const [li, ki] = await Promise.all([bild(lh), bild(kh)]);
  const a = S('04'), c = S('05'), e = S('06');
  KR.teckning('lad', lh, await kontur(RQ + 'ladugard/cut/ladugard-kontur.json'), ruta(li), LADUGARD.m,
    { in: [a + 0.1, a + 0.5], rit: [a + 0.6, M('05') + L_('05') + 0.1], vanta: [M('05') + L_('05') + 0.2, e - 0.05], ut: [e + 0.05, e + 0.8] }, [e, LAD_KLAR], [330, 60]);
  const a2 = S('14'), e2 = S('15');
  KR.teckning('karra', kh, await kontur(new URL('./karra-spegel-kontur.json', import.meta.url).pathname), ruta(ki), U.KARRA.m,
    { in: [a2 + 0.05, a2 + 0.45], rit: [a2 + 0.5, M('14') + L_('14') - 0.1], vanta: [M('14') + L_('14'), e2 - 0.05], ut: [e2 + 0.05, e2 + 0.8] }, [e2, KARR_KLAR], [260, 40], { gnista: 26 }); }   // fix 15 ("reduce sparkle"): mindre gnistor

// ---- maten i tassen, kornen, ägget ----
// fix 7: hjulet som eget kort över kärrans målade hjul (cut/skottkarra-hjul.png), rullar med kärran. Mitten i skottkarra.png (156,5; 286) av 970 × 445
// kärrans bild är beskuren (lad → trim): 941 × 410, hjulets mitt (138, 271) i den, radien 137 med kanten; hjulet beskärs likadant (278 × 277)
const HJULS = 0.17 / 410, HJULX = (138 - 941 / 2) * HJULS, HJULY = (410 - 271) * HJULS, HJULR = 132 * HJULS;
const HJUL = await (async () => { const T = await lad(RQ + 'skottkarra/cut/skottkarra-hjul.png'), h = T.image.height * HJULS, k = U.kort(T, h, 0, 0, { flik: false });
  k.m.geometry = k.m.geometry.clone().translate(0, -h / 2, 0); for (const c of k.m.children) if (c.geometry) c.geometry = k.m.geometry; k.m.castShadow = false; scen.add(k.m); k.m.visible = false; return k; })();
let KARRV = { syns: false, vz: 0, iKarran: () => [0, 0, 0] };   // kärrans läge i bildrutan (sätts i bildruta, används av påsen och leopardens grepp)
const IHAND = Object.fromEntries(Object.entries(U.MAT).map(([n, m]) => [n, U.kort(m, n === 'ho' ? 0.07 : n === 'apple' ? 0.062 : 0.05, 0, 0, { flik: false })]));   // fix 16: större äpple
// fix 6 (förbättring 3, "maybe a sack the leopard turns upside down"): leoparden tar fröpåsen ur kärran och vänder den upp och ner; kornen
// rinner ur påsen (i #ov) och läggs på marken efter hand, närmast där strålen landar först, så att högen sprids ut (KORNN korn)
const KORNN = 80, KORNC = duk(512, 256), KORNT = tex(KORNC), KORNL = (() => { let f = 7; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  const L = [...Array(KORNN)].map(() => { const a = r() * 7, d = Math.sqrt(r()); return { x: 256 + Math.cos(a) * d * 230, y: 128 + Math.sin(a) * d * 100, a, c: r() < 0.5 ? '#F2C23A' : '#E0A92A' }; });
  return L.sort((p, q) => Math.hypot(p.x - 200, p.y - 150) - Math.hypot(q.x - 200, q.y - 150)); })();
let KORN_N = -1;
const HK = [DJURPOS[0] - 0.13, DJURPOS[1] + 0.05];    // hönan vid kornen (äggen läggs där hon står)
let ATEN = [];   // fix 8: kornen hönan äter upp, per hack (sätts när hönan finns)
function kornen(n, bort = 0) {   // ritar de n första kornen utom de uppätna (QA 7/12: större korn med mörk kant, annars syns de inte på den gula vägen)
  const nyck = n + ':' + bort; if (nyck === KORN_N) return; KORN_N = nyck; const q = KORNC.getContext('2d'); q.clearRect(0, 0, 512, 256); q.strokeStyle = '#8a5a14'; q.lineWidth = 3;
  const ut = new Set(ATEN.slice(0, bort).flat());
  for (const g of KORNL.slice(0, n).filter((_, i) => !ut.has(i))) { q.fillStyle = g.c; q.beginPath(); q.ellipse(g.x, g.y, 11, 8, g.a, 0, 7); q.fill(); q.stroke(); }
  KORNT.needsUpdate = true;
}
kornen(KORNN);
{ const HD = DJ.hona, BX = 256 + (HK[0] + (HD.MUN[0] - HD.fx) * HD.s - 0.01 - (DJURPOS[0] - 0.22)) / 0.36 * 512, kvar = new Set(KORNL.map((_, i) => i));
  ATEN = RM.HACK.map((_, j) => { const px = BX + [0, 16, -14, 8, -6, 12][j % 6], py = 70 + [0, 8, -6, 10, 4, -4][j % 6];
    const nn = [...kvar].sort((a, b) => Math.hypot(KORNL[a].x - px, KORNL[a].y - py) - Math.hypot(KORNL[b].x - px, KORNL[b].y - py)).slice(0, 4); nn.forEach(i => kvar.delete(i)); return nn; }); }
const KORN = (() => { const m = U.platt(KORNT, 0.36, DJURPOS[0] - 0.22, DJURPOS[1] + 0.1, 0.17, SIDA + 0.0015); m.material.transparent = true; return plattKort(m); })();
const KT = RM.KT, PASEH = 0.11, PASE = await (async () => { const i = await bild(RQ + 'fropase/cut/fropase-tom.png'), c = duk(i.width, i.height); c.getContext('2d').drawImage(i, 0, 0);
  const k = U.kort(tex(c), PASEH, 0, 0, { flik: false }); k.m.castShadow = false; return k; })();
let PASEW = null;   // tassen som håller påsen (världen), sätts i leoparden()
const paseVinkel = t => { const a = S('32'); return PI * (mjuk((t - a - KT.vand[0]) / (KT.vand[1] - KT.vand[0])) - mjuk((t - a - KT.tillbaka[0]) / (KT.tillbaka[1] - KT.tillbaka[0])))
  + 0.22 * bump(a + KT.skak[0], a + KT.skak[1], t, 0.06) * Math.sin((t - a - KT.skak[0]) / (KT.skak[1] - KT.skak[0]) * 4 * PI); };
// fix 7 ("dont just appear and go away"): påsen ligger på sned i kärran från när kärran fylls (sist i fyllningen), lyfts upp ur den
// i tassen och läggs tillbaka. PASEK: platsen i kärran [dx, dy, dz] (kärrans egna mått, som ILADAN)
const PASEK = [-0.02, 0.12, -0.012], PASE_IN = KARR_KLAR + RM.FYLL * 8;
function pasen(t) {   // påsen hängs i tassen i sin övre kant och vrids kring den: upp och ner rinner kornen ur öppningen vid tassen
  const a = S('32'), lagd = a + KT.lagd, grip = a + KT.grip, s = 1.1 * reser((t - PASE_IN) / 0.35);
  if (!KARRV.syns && !PASEW || s <= 0.01 || t > STANG + 0.4) return gom(PASE);
  const [cx, cy, cz] = KARRV.iKarran(...PASEK), iK = { x: cx, y: cy, z: cz, v: KARRV.vz - 0.35 };   // i kärran: liggande lite på sned mot handtagen
  let x = iK.x, y = iK.y, z = iK.z, v = iK.v;
  if (PASEW) {   // i tassen: hänger från den övre kanten
    const vh = paseVinkel(t), hp = PASEH * 0.92, w = PASEW, iT = { x: w.x + hp * Math.sin(vh), y: w.y - hp * Math.cos(vh), z: w.z + 0.03, v: vh };
    const u = t < lagd - 0.5 ? mjuk((t - grip) / 0.3) : 1 - mjuk((t - lagd + 0.3) / 0.3);   // ur kärran till tassen och tillbaka
    x = lerp(iK.x, iT.x, u); y = lerp(iK.y, iT.y, u) + 0.02 * Math.sin(PI * u); z = lerp(iK.z, iT.z, u); v = lerp(iK.v, iT.v, u);
  }
  PASE.m.visible = true; PASE.m.rotation.set(0, 0, v); PASE.m.position.set(x, y, z); PASE.m.scale.setScalar(Math.min(1, s));
}
function kornStrale(t) {   // korn som faller ur påsen till marken, ett nytt var 0,03 s medan påsen är upp och ner
  const a = S('32'), t0 = a + KT.vand[1] - 0.15, t1 = a + KT.tillbaka[0] + 0.05, STRALE = PASEW; if (!STRALE || t < t0 || t > t1 + 0.6) return '';   // öppningen är vid tassen
  let h = '';
  for (let te = t0; te < Math.min(t, t1); te += 0.03) {
    let f = Math.floor(te * 1000) % 997 + 3; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
    const u = t - te, vx = 0.04 + r() * 0.14, y = STRALE.y - 0.5 * 2.2 * u * u; if (y < SIDA + 0.003) continue;
    const w = v3(STRALE.x + vx * u + (r() - 0.5) * 0.01, y, STRALE.z + 0.01), [x, sy] = skarm(w), sy2 = skarm(w.clone().add(v3(0, 0.005, 0)))[1], rad = Math.max(2.5, Math.abs(sy - sy2));
    h += `<ellipse cx="${x.toFixed(1)}" cy="${sy.toFixed(1)}" rx="${(rad * 1.2).toFixed(1)}" ry="${(rad * 0.9).toFixed(1)}" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(1)} ${sy.toFixed(1)})" fill="${r() < 0.5 ? '#F2C23A' : '#E0A92A'}" stroke="#8a5a14" stroke-width="1.5"/>`;
  }
  return h;
}

// ---- djuren: läge och riggens ställning vid t ----
const HUSKANT = 0.56;
const PROV = new URLSearchParams(location.search).get('prov') || '';   // QA 26/12: förslag som Sanna väljer (?prov=hona, ?prov=apple). hona: näbben når kornen; apple: äpplet studsar i en hög båge över grisens huvud
// fix 16: dörröppningen i hönshuset (honshus.png 964 × 1000: x 241–402, y 533–740), i världen [mitt x, mitt y, rx, ry] från kortets fot
const DORR = (() => { const K = U.UPP[5][0], e = K.h / 1000; return [K.x + (321.5 - 482) * e, K.y + (1000 - 636.5) * e, 80 * e, 100 * e]; })();   // hönshusets vänstra vägg (honshus.png 7 % in, h 0,6 vid x 0,8)
const STAM = 0.95;   // större äppelträd 7/12 (h 0,82 vid x 0,828), mätt i bild; förut 0,875: äppelträdets stam (trad-var-1, x 0,79), högra kanten sedd från kameran i grisens djup: 0,89 (gom) och 0,93 (djur)
const in2 = k => k01(k) ** 2, ut3 = k => 1 - (1 - k01(k)) ** 3, utBack = k => (k = k01(k), 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2);
const dampa = (t, f, d) => t < 0 ? 0 : Math.exp(-d * t) * Math.sin(2 * PI * f * t);
function glad(t, t0, hh) {   // litet glatt hopp vid t0: sats, luft, mjuk landning (rigg-prov)
  const sats = Math.sin(PI * k01((t - t0) / 0.25)), luft = Math.sin(PI * k01((t - t0 - 0.25) / 0.5)), landa = dampa(t - t0 - 0.75, 2.2, 5);
  return { y: 0.12 * hh * luft, sq: -0.05 * sats - 0.06 * landa + 0.035 * luft, gl: bump(t0 + 0.3, t0 + 2.2, t, 0.3), luft };
}
function stall0(t, fas) { return { ben: [0, 0], ned: 0, hg: 2 * Math.sin(t * 0.9 + fas), oron: [2 * Math.sin(t * 4.4 + fas), -2 * Math.sin(t * 4.1 + fas)], svans: 4 * Math.sin(t * 5 + fas),
  vinge: 0, bl: [0, 1.7].reduce((m, o) => Math.min(m, 1 - 0.9 * Math.sin(PI * k01(((t + fas + o) % 4.1) / 0.16))), 1), tugg: 0, mu: 0, gl: 0, sq: 0, luta: 0, nojd: 0, andas: 0.01 * Math.sin(t * 2 * PI / 3 + fas) }; }
function ga(st, u, steg = 4) {   // benen ur sträckan: fyra halvsteg, alla fötter i marken när den stannar
  // fix 7 ("polish cow walking rig"): benet som lyfts svänger också framåt (åt vänster i riggen) och det som står trycker bakåt, kroppen
  // gungar lite i takt och huvudet nickar med stegen
  const fas = PI * steg * u, fart = u > 0 && u < 1 ? Math.sin(PI * u) : 0, A = Math.max(0, Math.sin(fas)) ** 2, B = Math.max(0, -Math.sin(fas)) ** 2, sv = 13 * Math.cos(fas) * Math.min(1, 2.5 * fart);
  return { ...st, ben: [A, B], bx: [sv, -sv], luta: -2 * fart + 1.4 * Math.sin(2 * fas) * fart, hg: st.hg + 3.5 * Math.sin(2 * fas + 0.6) * fart, svans: st.svans + 6 * fart * Math.sin(fas),
    sq: st.sq - 0.012 * Math.abs(Math.cos(fas)) * fart, gupp: 6 * (A + B), andas: 0 };
}
// fix 6 ("animate moo on moo sound effect"): munnen följer ljudets styrka (munljud.json, 50 per s, ur verktyg-skriptet i manus.md) för
// varje gång djurets eget ljud spelas i raderna; hönan har ingen mun, hon nickar med huvudet på varje kluck
const MUNL = await (await fetch(new URL('./munljud.json', import.meta.url))).json();
const MUNRE = { ko: /^mu\//, gris: /^noff(-glad|-fniss)?\//, lamm: /^(ba|ba-gullig|lamm-ja|lamm-hihi)\//, hona: /^kluck\// };
const MUNT = Object.fromEntries(Object.entries(MUNRE).map(([n, re]) => [n, RAD.flatMap(r => (r.ljud || []).filter(([f]) => re.test(f) && MUNL.env[f]).map(([f, o]) => [r.s + o, MUNL.env[f]]))]));
function munLjud(n, t) {
  let m = 0;
  for (const [a, e] of MUNT[n]) { const i = (t - a) * MUNL.hz; if (i < -1 || i > e.length) continue;
    const j = Math.floor(i), v = k => e[Math.max(0, Math.min(e.length - 1, k))] ?? 0; m = Math.max(m, (v(j - 1) + 2 * v(j) + v(j + 1)) / 4 * (i < 0 || i >= e.length ? 0.5 : 1)); }
  return m;
}
function spelDjur(n, t) {   // djuret på sitt uppslag (2–5)
  const D = DJ[n], u = DJUR[n].upp, t0 = S(UT[n]), fas = u * 1.3, h = DJUR[n].h, hona = n === 'hona';
  const DP = DPOS(n);   // grisen står mitt i lerpölen (7/12)
  let st = stall0(t, fas), x = DP[0], z = DP[1], y = 0;
  // grisen bakom äppelträdet (7/12 "polish pig behind tree"): stammen är smalare än grisen, så allt till höger om stammens
  // högra kant (STAM, i grisens djup) ritas inte, och bara huvudet tittar fram vid stammens vänstra kant
  // hönan (7/12): hönshuset står på ben, så allt av hönan till höger om husets vänstra vägg (HUSKANT) ritas inte; hon kommer fram bakom huset
  const gris = n === 'gris', kant = gris ? STAM : hona ? HUSKANT : null, klipp = X => kant != null ? D.fx + (kant - X) / D.s : undefined;
  const titt = pk => gris ? lerp(STAM - 0.02, STAM - 0.17, pk) - D.hx : GOMD[0] + 0.04 - (n === 'lamm' ? 0.23 : 0.14) * pk;   // fix 16: lammet tittar fram längre (örat och ullen syns)
  // tittut (7/12, Sanna "polish how animals appear"): på varje gissljud tittar huvudet fram vid sakens kant och drar sig tillbaka
  if (t < t0) {
    const hr = HOR[u]; if (!hr) return { syns: false };
    const a = S(hr), pk = RR[hr].ljud.reduce((mx, [, o]) => Math.max(mx, bump(a + o - 0.15, a + o + 1.25, t, 0.3)), 0);
    if (pk < 0.01) return { syns: false };
    // fix 16 ("ingenting rör sig vid hönshuset i 11 s"): hönan tittar fram i dörröppningen på varje kluck, bara kammen och ögonen syns
    // (allt utanför dörrens ellips klipps bort; fötterna syntes förut under husets ben). Hönan är större än dörren, så hon kommer ut bakom huset som förut
    if (hona) { const [dx, dy, rx, ry] = DORR, ex = (D.ogon[0][0] - D.fx) * D.s, ey = (D.fy - D.ogon[0][1]) * D.s, kx = dx + 0.055 - 0.075 * pk - ex, ky = dy - 0.012 - ey;
      st.hg += 6 * pk * Math.sin((t - a) * 2.2); st.bl = Math.min(st.bl, 1); D.k.luft = 1;
      st.dorr = [D.fx + (dx - kx) / D.s, D.fy - (dy - ky) / D.s, rx / D.s, ry / D.s];
      return { syns: true, x: kx, z: U.UPP[5][0].z + 0.012, y: ky - D.k.y, st }; }
    st.hg += 7 * pk; st.oron = st.oron.map((o, i) => o + (i ? -1 : 1) * 7 * pk); D.k.luft = 0;
    st.klipp = klipp(titt(pk)); return { syns: true, x: titt(pk), z: GOMD[1] - 0.1, y: 0, st };
  }
  // kliver fram bakom sin sak åt vänster
  const w0 = t0 + 0.35, w1 = t0 + 2.1, wu = k01((t - w0) / (w1 - w0)), e = 0.5 - 0.5 * Math.cos(PI * wu);   // ansats: hukar först (7/12)
  { const an = bump(t0, t0 + 0.45, t, 0.18); st.sq -= 0.06 * an; st.hg -= 5 * an; }
  // kon och lammet går strax framför mjölkkannan/krattan (z −0,27/−0,31) men bakom höstacken/busken: förut skymde kannan kons ben (fix 6)
  const F0 = [titt(gris ? 1 : 0), GOMD[1] - (gris || hona ? 0.1 : 0.06)];
  x = lerp(F0[0], DP[0], e); z = lerp(F0[1], DP[1], k01((e - 0.35) / 0.65));
  // fix 6 ("polish the cow coming out from behind the hay"): kon gick framåt genom höstackens kant medan bakdelen ännu var bakom den.
  // Nu kliver djuret först ut åt vänster tills hela kroppen är fri från saken, och går sedan fram (kon och lammet; grisen klipps vid stammen)
  if (!gris && !hona) { const K = U.UPP[u][SAK[u]], vk = K.x - K.w / 2 - D.halv - 0.01, eF = k01((F0[0] - vk) / (F0[0] - DP[0]));
    z = lerp(F0[1], DP[1], mjuk((e - eF) / (1 - eF))); }
  if (wu > 0 && wu < 1) { st = ga(st, e); y += st.gupp * D.s; }
  // svaret: glad på sitt ljud
  const g1 = glad(t, t0 + 0.4 + L_(UT[n]) + 0.05, h);
  // hönan: till kornen (rad 33), pickar, sätter sig och värper (rad 34)
  if (hona) {
    const k0 = S('33') + 0.2, k1 = S('33') + 1.0, ku = k01((t - k0) / (k1 - k0)), ke = 0.5 - 0.5 * Math.cos(PI * ku);
    if (t > k0) { x = lerp(DJURPOS[0], HK[0], ke); z = lerp(DJURPOS[1], HK[1], ke); if (ku < 1) { st = ga(st, ke, 2); y += st.gupp * D.s; } }
    // fix 8 ("improve höna eating from ground animation"): riktiga hack. Ansats (huvudet upp och bakåt), snabbt ner med hela kroppen lutad
    // framåt och stjärten upp, näbben i marken en stund, upp igen med en liten sväljnick; ett litet steg mellan hacken
    if (t < S('34') + 0.2) for (const [j, h0] of RM.HACK.map((o, j) => [j, S('33') + o])) { const kk = t - h0; if (kk < -0.25 || kk > 0.75) continue;
      const an = kk < 0 ? Math.sin(PI * k01((kk + 0.25) / 0.25)) : 0, jab = kk < 0 ? 0 : kk < 0.12 ? in2(kk / 0.12) : kk < 0.24 ? 1 : 1 - ut3((kk - 0.24) / 0.35);
      st.ned += 150 * jab - 10 * an; st.hg += -24 * jab + 7 * an; st.luta -= 16 * jab; st.sq -= 0.04 * jab; st.svans += 12 * jab; st.vinge -= 5 * jab;
      if (/hona/.test(PROV)) { st.luta -= 12 * jab; st.ned += 12 * jab; }
      if (kk > 0.3 && kk < 0.65) st.hg -= 4 * Math.sin((kk - 0.3) / 0.35 * 2 * PI);
      if (j % 2 && kk > 0.4 && kk < 0.75) st = ga(st, k01((kk - 0.4) / 0.35), 1); }   // trampar lite på stället efter vartannat hack
    // tre ägg (fix 5, VARP): sätter sig, vickar på stjärten (andra och tredje gången, längst den tredje), krystar med stängda ögon,
    // plopp, reser sig och tar ett kliv åt höger (0,1), så att äggen ligger i rad; glad på Malins replik
    // fix 6 ("improve the anticipation and animation of the egg"): tittar bak mot stjärten, fluffar vingarna och vickar, sätter sig djupt,
    // krystar två gånger med stängda ögon, plopp: hoppar upp ur sittet, tittar ner på ägget och tar ett kliv åt höger (0,1), så att äggen ligger i rad
    RM.VARP.forEach(([r, p, lid, lt], i) => {
      const pt = S(r) + p, tittBak = bump(pt - 1.75, pt - 1.1, t, 0.2), sitt = bump(pt - 1.1, pt + 0.12, t, 0.3);
      // fix 7 ("more anticipation"): före första ägget tittar hönan sig omkring åt båda hållen och fluffar upp sig medan Malin säger "Oj, vad händer?"
      // fix 15 ("more shaking anticipation of hen"): hon skakar hela kroppen allt starkare, vingarna fladdrar och stjärten vippar, små hopp på stället
      if (i === 0) { const sk = bump(pt - 2.9, pt - 0.7, t, 0.35) * (0.45 + 0.55 * k01((t - pt + 2.9) / 2.0)), w = t - pt;
        st.luta += 7 * sk * Math.sin(w * 2 * PI * 5.5); st.vinge -= 18 * sk * Math.max(0, Math.sin(w * 2 * PI * 6)); st.svans += 20 * sk * Math.sin(w * 2 * PI * 7);
        st.sq += 0.035 * sk * Math.sin(w * 2 * PI * 11); y += 0.02 * h * sk * Math.abs(Math.sin(w * 2 * PI * 2.75)); x += 0.004 * sk * Math.sin(w * 2 * PI * 9); }
      if (i === 0) { const om = bump(pt - 3.2, pt - 1.8, t, 0.3), fl = bump(pt - 2.6, pt - 1.9, t, 0.15);
        st.hg += 9 * om * Math.sin((t - pt + 3.2) * 2 * PI * 0.75); st.vinge -= 14 * fl * Math.max(0, Math.sin((t - pt) * 2 * PI * 4)); st.sq += 0.04 * fl; st.svans += 10 * fl * Math.sin((t - pt) * 2 * PI * 4); }
      const vick = bump(pt - (i === 2 ? 1.6 : 1.1), pt - 0.65, t, 0.15), kryst = [pt - 0.55, pt - 0.25].reduce((m, k) => Math.max(m, bump(k - 0.12, k + 0.12, t, 0.08)), 0);
      st.hg += 7 * tittBak; st.sq += -0.13 * sitt - 0.05 * kryst; y -= 0.025 * h * sitt; st.bl = Math.min(st.bl, 1 - 0.85 * bump(pt - 0.65, pt - 0.05, t, 0.1));
      st.svans += 16 * vick * Math.sin((t - pt) * 2 * PI * 3); st.luta += 2.5 * vick * Math.sin((t - pt) * 2 * PI * 1.5); st.vinge -= 9 * bump(pt - 1.25, pt - 0.6, t, 0.2);
      const pp = glad(t, pt - 0.05, h * 0.6); y += pp.y; st.sq += pp.sq;
      const ner = bump(pt + 0.3, pt + 1.05, t, 0.2); st.ned += 16 * ner; st.hg += 8 * ner;
      const s0 = pt + 0.5, su = k01((t - s0) / (i === 2 ? 1.0 : 0.6));   // fix 16: efter tredje ägget går hon 0,28 åt höger, så att äggens bilder har plats och hon inte står halv i bild
      if (t > s0) { x += (i === 2 ? 0.28 : 0.1) * (0.5 - 0.5 * Math.cos(PI * su)); if (su < 1) { st = ga(st, su, i === 2 ? 4 : 2); y += st.gupp * D.s; } }
      const g2 = glad(t, S(r) + lt + L_(lid), h); y += g2.y; st.sq += g2.sq; st.gl = Math.max(st.gl, g2.gl);
    });
    { const g3 = glad(t, S('34i') + 0.1, h); y += g3.y; st.sq += g3.sq; st.gl = Math.max(st.gl, g3.gl); }   // kluckar när kycklingarna kommer
    st.vinge += -10 * g1.luft - 6 * g1.gl * Math.max(0, Math.sin(t * 2 * PI * 2.5)) ** 2;
  }
  // äter (rad mata, fix 7 i varv): förväntan, huvudet sänks, tuggar, upp med en liten översväng; glad efter sista bettet.
  // nej (lammet och höet): nosar på maten, drar huvudet tillbaka och skakar på det, munnen stängd
  const m = MATA[n];
  if (m) {
    const a = S(m), V = VARV[m];
    for (const v of V) {
      if (v.nej) { const nos = bump(a + v.nos - 0.1, a + v.skak[0] + 0.1, t, 0.2), sk = bump(a + v.skak[0], a + v.skak[1], t, 0.15);
        st.ned += 10 * nos; st.hg += 5 * nos - 4 * sk + 9 * sk * Math.sin((t - a - v.skak[0]) * 2 * PI * 2.6); st.luta += 2.5 * sk; st.bl = Math.min(st.bl, 1 - 0.7 * sk);
        st.oron = st.oron.map((o, i) => o + (i ? -1 : 1) * 10 * sk * Math.sin((t - a - v.skak[0]) * 2 * PI * 2.6 + 0.6));
        // fix 8: "Vad vill du ha då?" – lammet sträcker på sig och tittar mot moroten i kärran, öronen upp; glatt hopp när leoparden nickar
        const ti = bump(a + v.titta - 0.1, a + v.nick + 0.4, t, 0.3); st.ned -= 6 * ti; st.hg += 5 * ti; st.oron = st.oron.map((o, i) => o + (i ? 1 : -1) * 8 * ti);
        const gn = glad(t, a + v.nick + 0.2, h); y += gn.y; st.sq += gn.sq; st.gl = Math.max(st.gl, gn.gl); continue; }
      const ner = 0.5 - 0.5 * Math.cos(PI * k01((t - a - v.ner) / 0.4)), upp = utBack((t - a - v.upp) / 0.6), inne = t > a + v.ner - 0.5 && t < a + v.upp + 0.8;
      const vant = bump(a + v.ga[0] + 0.3, a + v.bett[0] + 0.05, t, 0.25); st.mu = Math.max(st.mu || 0, 0.7 * vant * (1 - ner)); st.hg += 3 * vant;
      if (!inne) continue;
      const tugg = v.bett.reduce((mm, b) => Math.max(mm, (t > b + a && t < b + a + 0.5) * Math.max(0, Math.sin((t - a - b) / 0.5 * 2 * PI)) ** 2), 0) * ner;
      const nr = Math.max(0, ner - upp * (ner > 0 ? 1 : 0));
      // fix 16 ("munnen rör sig knappt, bara höet krymper"): munnen öppnas stort på varje bett, och mellan betten tuggar mulen i sidled
      const gap = v.bett.reduce((mm, b) => Math.max(mm, bump(a + b - 0.28, a + b + 0.04, t, 0.1)), 0) * ner, ttid = bump(a + v.bett[0], a + v.bett.at(-1) + 0.6, t, 0.2) * ner;
      st.mu = Math.max(st.mu || 0, 0.9 * gap); st.tx = ttid * Math.sin((t - a) * 2 * PI * 2.6); st.hg += 2.2 * ttid * Math.sin((t - a) * 2 * PI * 2.6);
      st.ned += nr * 48 + tugg * 8; st.hg += nr * 4; st.tugg = Math.max(st.tugg, tugg, 0.45 * ttid * Math.abs(Math.sin((t - a) * 2 * PI * 2.6)));
    }
    const gm = glad(t, a + V.at(-1).upp + 0.25, h); y += gm.y; st.sq += gm.sq; st.gl = Math.max(st.gl, gm.gl);
    const nara = NARA[n];
    if (nara) { const an = S(nara), tn = k01((t - an - 0.05) / 0.9);   // tuggar klart i närbilden
      st.tugg = Math.max(st.tugg, (tn > 0 && tn < 1) * Math.max(0, Math.sin(tn * 2 * 2 * PI)) ** 2 * 0.7);
      const gt = an + 0.4 + L_(RR[nara].malin[0] ? RM.ROST[RR[nara].malin[0][0] - 1][0].slice(0, 2) : nara) + 0.15, gn = glad(t, gt, h * (n === 'lamm' ? 1.6 : 1)); y += gn.y; st.sq += gn.sq; st.gl = Math.max(st.gl, gn.gl);
      // fix 16 ("lammet ser dystert ut när det är mätt"): glada ögon (bågar, högst 1 s), öronen upp och ett litet skutt på lamm-hihi
      if (n === 'lamm') { const gb = bump(gt - 0.1, gt + 0.85, t, 0.08), uo = bump(an + 0.2, slut(nara) + 0.3, t, 0.3); st.nojd = Math.max(st.nojd, gb); st.gl = Math.max(st.gl, uo);
        st.oron = st.oron.map((o, i) => o + (i ? 1 : -1) * 9 * uo); st.hg -= 3 * uo; } }
  }
  // fix 5 (7/12 kväll): grisen vill ha fler äpplen. Skuttar på sina nöff, nickar på frågan, vänder sig mot trädet i toppen av ett
  // litet hopp (kortet speglas, ingen snurr), sänker huvudet och äter äpplena vid nosen, blir rundare, suckar nöjt i närbilden
  let flip = 1;
  if (gris && t > S('23b') - 0.3) {
    const noff = [S('23b') + 0.2, S('23d') + 0.2, S('23e') + 0.2, S('23d') + 1.1 + L_('66') + 0.1, S('23e') + 1.0 + L_('67') + 0.1];
    for (const a of noff) { const gh = glad(t, a - 0.2, h); y += gh.y; st.sq += gh.sq; st.gl = Math.max(st.gl, gh.gl); st.mu = Math.max(st.mu || 0, 0.7 * bump(a, a + 0.45, t, 0.1)); }
    const nk0 = S('23b') + 1.4 + L_('64') + 0.2, nk = bump(nk0 - 0.1, nk0 + 0.7, t, 0.2); st.ned += 14 * nk; st.hg += 6 * nk; st.gl = Math.max(st.gl, nk);
    const VT = S('23c') + AT['23c'].vand, gv = glad(t, VT - 0.5, h); y += gv.y; st.sq += gv.sq; if (t >= VT) flip = -1;
    // äter: huvudet ner inför varje bett och kvar nere mellan bett som ligger tätt, tuggar efter varje
    const GB = APPLEN.flatMap(a => a.bett), nr = GB.reduce((m, b) => Math.max(m, bump(b - 0.5, b + 0.3, t, 0.25)), 0);
    const tugg = GB.reduce((m, b) => Math.max(m, (t > b && t < b + 0.5) * Math.max(0, Math.sin((t - b) / 0.5 * 2 * PI)) ** 2), 0);
    st.ned += nr * 80 + tugg * 8; st.hg += nr * 8; st.luta -= 8 * nr; st.tugg = Math.max(st.tugg, tugg);   // lutar sig fram så att munnen når äpplet på marken
    const ry = APPLEN.find(a => a.rygg);   // äpplet som studsar på ryggen: grisen trycks ihop lite och blinkar
    if (ry) { const th = ry.ts + ry.H[1][0]; st.sq -= 0.09 * bump(th - 0.02, th + 0.25, t, 0.08); st.bl = Math.min(st.bl, 1 - 0.9 * bump(th, th + 0.3, t, 0.06)); }
    st.sq -= 0.012 * APPLEN.filter(a => a.rad === '23e').reduce((s, a) => s + mjuk((t - a.E) / 0.4), 0);   // rundare om magen
    const f0 = S('23f'), tn = k01((t - f0 - 0.05) / 1.0), sg = f0 + 0.4 + L_('69') + 0.05;
    st.tugg = Math.max(st.tugg, (tn > 0 && tn < 1) * Math.max(0, Math.sin(tn * 2 * 2 * PI)) ** 2 * 0.7);
    st.andas += 0.03 * bump(sg, sg + 1.0, t, 0.35); st.bl = Math.min(st.bl, 1 - 0.5 * bump(sg, sg + 1.1, t, 0.3));
    // fix 15 ("show more proppmätt face of pig"): rund och nöjd. Magen puffas ut, ögonen blir glada bågar, stort leende, lutar sig bakåt och andas djupt
    const pm = bump(f0 + 0.25, slut('23f') + 0.3, t, 0.45); st.nojd = pm; st.gl = Math.max(st.gl, pm); st.sq -= 0.07 * pm; st.luta += 4 * pm;
    st.andas += 0.025 * pm * Math.sin((t - f0) * 2 * PI / 1.7); st.oron = st.oron.map((o, i) => o + (i ? 1 : -1) * 6 * pm); st.svans += 10 * pm * Math.sin(t * 2 * PI * 1.6);
  }
  const ml = munLjud(n, t); if (hona) { st.ned += 14 * ml; st.hg -= 5 * ml; } else st.mu = Math.max(st.mu || 0, ml);   // fix 6: munnen på ljudet
  // "Är du också hungrig?" (7/12): djuret tittar upp, öppnar munnen på sitt ljud och gör ett litet glatt hopp
  const hr = { gris: ['21b', '52'], lamm: ['26b', '53'], hona: ['31b', '61'] }[n];
  if (hr) { const tl = S(hr[0]) + 0.4 + L_(hr[1]) + 0.2, gh = glad(t, tl, h); y += gh.y; st.sq += gh.sq; st.gl = Math.max(st.gl, gh.gl);
    st.mu = Math.max(st.mu || 0, 0.8 * bump(tl, tl + 0.7, t, 0.15)); st.hg += 4 * bump(S(hr[0]), tl + 1.2, t, 0.3); }
  y += g1.y; st.sq += g1.sq; st.gl = Math.max(st.gl, g1.gl);
  st.oron = st.oron.map((o, i) => o + (i ? -1 : 1) * 8 * dampa(t - t0 - 0.45 - L_(UT[n]), 3, 3) - st.hg * 0.5);
  st.svans += 10 * st.gl * Math.sin(t * 2 * PI * 2.2);
  D.k.luft = y; if (kant != null && flip > 0 && !(hona && t > w1)) st.klipp = klipp(x);   // fix 21 (4:52 "he is clipped here"): hönan klipps bara medan hon kliver fram bakom huset; efter tredje ägget går hon förbi husets kant
  return { syns: true, x, z, y, st, flip };
}
const RAKNA = RM.HOPP6.map(o => S('35') + o);   // fix 6: djurens hopp på uppslag 6, ingen räkning (ljudet 0,1 s in i hoppet)
const NICK6 = { ko: S('41') + 0.3 + RM.ORD.hej41, gris: S('41') + 0.3 + L_('41'), lamm: S('42') + 0.3 + 1.0, hona: S('42') + 0.3 + L_('42') };
function gardDjur(n, i, t) {   // uppslag 6: står, studsar på sitt tal, nickar på sitt hej då
  const h = DJUR[n].h, fas = 3 + i * 1.7; let st = stall0(t, fas), y = 0;
  const g = glad(t, RAKNA[i] - 0.2, h); y += g.y; st.sq += g.sq; st.gl = Math.max(st.gl, g.gl);
  const nk = bump(NICK6[n] - 0.1, NICK6[n] + 0.7, t, 0.2); st.ned += 14 * nk; st.hg += 6 * nk; st.gl = Math.max(st.gl, nk);
  const ml = munLjud(n, t); if (n === 'hona') { st.ned += 14 * ml; st.hg -= 5 * ml; } else st.mu = Math.max(st.mu || 0, ml);   // fix 6
  st.svans += 8 * st.gl * Math.sin(t * 2 * PI * 2);
  // fix 15 ("can animals move a bit not just stand still … hen pick ground, lamb walk around a bit, cow saying moo, breathing"): alla andas
  // tydligare; hönan pickar i gräset då och då, lammet tar några steg framåt och betar, kon lyfter huvudet på sitt mu, grisen skuttar på sitt nöff
  const D = ALL[n], liv = S('36') + 1.2; let dx = 0;
  st.andas += 0.014 * Math.sin(t * 2 * PI / 2.6 + fas);
  if (n === 'hona' && t > liv) for (let h0 = liv + 0.4; h0 < STANG - 0.5; h0 += 2.6) { const kk = t - h0;
    if (kk < -0.25 || kk > 0.75 || Math.abs(h0 - NICK6.hona) < 1.0) continue;
    const an = kk < 0 ? Math.sin(PI * k01((kk + 0.25) / 0.25)) : 0, jab = kk < 0 ? 0 : kk < 0.12 ? in2(kk / 0.12) : kk < 0.24 ? 1 : 1 - ut3((kk - 0.24) / 0.35);
    st.ned += 130 * jab - 10 * an; st.hg += -22 * jab + 7 * an; st.luta -= 14 * jab; st.sq -= 0.04 * jab; st.svans += 12 * jab; }
  if (n === 'lamm') { const dir = -Math.sign(D.k.m.scale.x || 1), w0 = liv + 0.2, wu = k01((t - w0) / 1.4), e = 0.5 - 0.5 * Math.cos(PI * wu);
    dx = 0.06 * dir * e; if (wu > 0 && wu < 1) { st = ga(st, e, 4); y += st.gupp * D.s; }
    const gb = bump(S('39') + 0.3, S('40') + 0.2, t, 0.4); st.ned += 44 * gb; st.hg += 6 * gb;   // betar i helbilden, tuggar
    st.tugg = Math.max(st.tugg, gb * Math.max(0, Math.sin((t - S('39')) * 2 * PI * 1.6)) ** 2 * 0.7); }
  if (n === 'ko') st.hg -= 6 * ml;
  if (n === 'gris') { const g2 = glad(t, S('39') + 0.4 + L_('39') + 1.6 - 0.15, h); y += g2.y; st.sq += g2.sq; st.gl = Math.max(st.gl, g2.gl); }
  ALL[n].k.luft = y;
  return { y, st, dx };
}

// ---- leoparden per rad ----
// vinkar: riggens egen vinkning (armen bakom kroppen, sänkt tills hela tassen syns: leopardens armar är korta)
const vinka = (f, p, tl, d) => tl < 0 || tl > d ? [f, p] : L.ARMROR.vinka(f, p, tl, L.ARMROR.inUt(tl, d), { hand: 0 });
const peka = (f, p, mal, k) => k > 0.001 ? L.ARMROR.peka(f, p, mal, k, { hand: 1 }) : [f, p];
const tillRigg = (w, pos) => [512 + (w.x - pos.x) / FIG.ENHET, FOT - (w.y - pos.y) / FIG.ENHET];   // världen → riggens px
function handPos(f, p) { const h = L.ARMROR.hojd('r', (f.armar?.[1] || 0) + (p.armar?.[1] || 0)); return FIG.fig2varld(L.ARMROR.tass('r', h)); }
// leopardens reaktioner (7/12, Sanna "more reactions"): jättegla och ett litet hopp när djuret har ätit, när kärran är full, när ägget kommer och på "fin dag"
const REAK = [...Object.values(MATA).map(m => S(m) + VARV[m].at(-1).upp + 0.4), KARR_KLAR + 0.25, S('34') + RM.VARP[0][3] + L_('34') + 0.3, S('36') + 0.5,
  S('23e') + 4.3 - 0.1, S('34g') + 3.95, S('v5') + RM.V5.glad];   // fix 18: jätteglad efter "Bra jobbat, leoparden!"   // fix 16: glad när kycklingen kläcks (reaktionsbild)   // fix 5: fnissar när äpplena regnar ner
const BAGAR = [...REAK.map(t0 => [t0 + 0.05, t0 + 0.95]), [M('07') + RM.ORD.hej07, M('07') + RM.ORD.hej07 + 0.9], [S('15') + 0.6, S('15') + 1.5], [S('32') + RM.KT.malin + 0.1, S('32') + RM.KT.malin + 1.0],
  [S('27') + VARV['27'][0].nick + 0.1, S('27') + VARV['27'][0].nick + 1.0]];
const leoHopp = t => REAK.reduce((y, t0) => y + glad(t, t0, 0.335).y, 0);
// [från, till, riktning]: 0:31 (rad 08, mot Malin), 0:44 (kritan ritar kärran till vänster), 1:26 (kon), 2:08 (grisen), 2:21 (grisen), 3:32 (lammet nosar på höet)
const LIV = [[31.2, 33.9, -1], [44.2, 47.7, 1], [86.4, 88.9, -1], [127.8, 131.0, -1], [141.2, 143.7, -1], [212.0, 215.9, -1]];   // luta > 0 är åt vänster
let MATMAL = null;   // var maten hålls (världen), sätts i leoparden() och används för maten i tassen
function leoparden(t, pos, g) {
  const r = rad(t), id = r.id, tl = t - r.s, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  MATMAL = null; PASEW = null;
  f = L.blanda(f, 'jatteglad', REAK.reduce((mx, t0) => Math.max(mx, bump(t0 - 0.1, t0 + 1.7, t, 0.3)), 0));
  const n = r.st.upp, djur = Object.keys(DJUR).find(d => DJUR[d].upp === n);
  if (n >= 2 && n <= 5 && djur && t > S(UT[djur]) + 0.6) blick(9, 2, 0.8);   // tittar på djuret
  // 3D-kontrollen (10/12, "stilla" 2 s): där hon stod helt still lutar hon sig lugnt mot det hon tittar på och tillbaka, en båge per fönster
  for (const [a, b, dir] of LIV) { const k = k01((t - a) / (b - a)); if (k > 0 && k < 1) p.luta = (p.luta || 0) + dir * 4 * Math.sin(PI * k) ** 2; }
  switch (id) {
    case '07': [f, p] = vinka(f, p, t - S('07') - ENTRE - 0.2, 2.0); f = L.blanda(f, 'jatteglad', bump(M('07') + 1.3, slut('07'), t, 0.3) * 0.7); break;   // fix 6: vinkar när hon har kommit fram
    case '08': { const k = mjuk(tl / 0.4) * (1 - mjuk((tl - 0.9) / 0.3)); blick(-10 + 22 * mjuk((tl - 0.1) / 0.8), -2, k); [f, p] = nick(f, p, t - SV('08', '44') - 0.1);
      const kn = bump(SV('08', '44') + 1.9, slut('08') + 0.4, t, 0.4); blick(-2, 7, kn); f = L.blanda(f, 'neutral', 0.8 * kn); f = { ...f, oron: (f.oron || [0, 0]).map(o => o + 12 * kn) }; p.armar = [p.armar[0] + 22 * kn, p.armar[1] + 22 * kn]; break; }   // fix 16: tittar ner på tassarna (ingen mat)
    case '13': { const k = bump(r.s + 0.3, slut('13') - 0.2, t, 0.35); f = L.blanda(f, 'forvanad', 0.35 * k); p.armar = [p.armar[0] + 30 * k, p.armar[1] + 30 * k];
      // fix 16 ("ingen mat" syns inte): tittar ner på de tomma tassarna, öronen hänger, sjunker ihop lite och suckar
      blick(-2, 7, k); f = L.blanda(f, 'neutral', 0.8 * k); f = { ...f, oron: (f.oron || [0, 0]).map(o => o + 14 * k) }; p.luta = (p.luta || 0) - 3 * k * (1 + 0.3 * Math.sin((t - r.s) * 2.4)); break; }
    case '14': blick(-11, 5, mjuk(tl / 0.4)); f = L.blanda(f, 'nyfiken', 0.5); break;
    case '15': blick(-10, 5); f = L.blanda(f, 'jatteglad', bump(S('15') + 0.55, slut('15'), t, 0.3)); break;
    case '16': [f, p] = nick(f, p, t - SV('16')); break;
    // fix 18 (5:33): efter "Nu har alla djuren fått mat!" tittar hon mot oss och nickar stolt, sedan "Bra jobbat, leoparden!"
    case 'v5': if (tl < RM.V5.ut) { blick(0, 1, bump(r.s + RM.V5.nick - 0.4, r.s + RM.V5.ut, t, 0.3)); [f, p] = nick(f, p, tl - RM.V5.nick); } break;
    case '12': case '21b': case '26b': blick(9, 2); break;   // fix 16: på "Här kommer leoparden med maten!" går hon till kärran (matblocket nedan)
    case '31b': blick(9, 3); break;
    // fix 5: grisens äpplen. 23b tittar på grisen; vid trädet: upp i kronan, knuffen, sedan ner på äpplena och grisen
    case '23b': blick(9, 1); f = L.blanda(f, 'jatteglad', bump(r.s + 0.3, r.s + 1.4, t, 0.3) * 0.5); break;
    case '23c': case '23d': case '23e': {
      const a = AT[id], kt = r.s + a.knuff, sl = r.s + a.slapp[0];
      if (id === '23c' && tl < 1.1) blick(7, -9, mjuk(tl / 0.4));
      else if (id !== '23c' && t < kt - 1.3) blick(-9, 3);
      else if (t < sl + 0.15) blick(5, -8);
      else blick(-9, 6);
      if (id === '23e') f = L.blanda(f, 'forvanad', bump(sl, r.s + 4.2, t, 0.25));
      const k = knuffen(t); if (k.bak + k.push > 0.001) { p.luta = (p.luta || 0) - (k.dj ? 7 : 4) * k.bak + 6 * k.push; [f, p] = peka(f, p, tillRigg(STAMV, pos), Math.max(k.push, 0.35 * k.bak)); }
      break; }
    case '34b': case '34c': { const pt = S(id) + RM.VARP.find(v => v[0] === id)[1]; f = L.blanda(f, 'forvanad', bump(pt + 0.05, pt + 1.2, t, 0.2)); blick(8, 7); break; }
    case '32': {   // fix 7: går till kärran, lutar sig in och lyfter upp fröpåsen, går tillbaka och häller framför hönan, lägger tillbaka påsen i kärran
      const a = r.s, K = KT, ta = bump(a + K.ta[0], a + K.ta[1], t, 0.2), ner = bump(a + K.ner[0], a + K.ner[1], t, 0.2), hall = bump(a + K.lyft[0] - 0.1, a + K.tillbaka[1] + 0.1, t, 0.25);
      p.luta = (p.luta || 0) - 7 * Math.max(ta, ner); blick(-12, 8, Math.max(ta, ner)); if (t > a + K.fram[0] && t < a + K.bort[0]) blick(9, 8, 0.9);
      const [px, py, pz] = KARRV.iKarran(...PASEK); [f, p] = peka(f, p, tillRigg(v3(px, py + 0.05, pz), pos), Math.max(ta, ner));
      [f, p] = peka(f, p, tillRigg(v3(pos.x + 0.16, SIDA + 0.21, pos.z), pos), hall);
      f = L.blanda(f, 'jatteglad', bump(a + K.malin, slut('32'), t, 0.3) * 0.8);
      if (t > a + K.grip - 0.05 && t < a + K.lagd + 0.05) PASEW = handPos(f, p); break; }
    case '33': blick(8, 6); break;
    case '34': { const pt = S('34') + RM.VARP[0][1]; f = L.blanda(f, 'forvanad', bump(pt + 0.05, pt + 2.5, t, 0.2)); blick(8, 7); break; }   // fix 16: förvånad tills reaktionsbilden (B12)
    case '35': f = L.blanda(f, 'jatteglad', 0.5); blick(-12, 2, 0.8); break;
    case '43': { [f, p] = vinka(f, p, t - M('43') - 0.15, 2.2); f = L.blanda(f, 'jatteglad', 0.5);   // fix 6 ("more fluid"): kroppen gungar med i vinkningen
      const w = bump(M('43') + 0.15, M('43') + 2.35, t, 0.4); p.luta = (p.luta || 0) + 3 * w * Math.sin((t - M('43') - 0.15) * 2 * PI * 0.9); break; }
  }
  // fix 7: matar djuret i varv (RM.VARV): går till kärrans sida, lutar sig in och tar maten, går till djuret och håller fram den mot munnen
  // medan det äter; vill djuret inte ha den (nej) blir hon förvånad, går tillbaka och byter i kärran
  const m = MATA[djur];
  if (m && t > S(m) + VARV[m][0].c - 0.1 && t < slut(m)) {
    const a = S(m), D = DJ[djur];
    for (const [j, v] of VARV[m].entries()) {
      const ta = bump(a + v.ta[0], a + v.ta[1], t, 0.2), slutH = v.nej ? a + v.skak[1] + 0.25 : v.skrutt ? a + v.upp + 0.1 : a + v.bett.at(-1) + 0.2, hall = bump(a + v.ga[0] - 0.15, slutH, t, 0.3);
      if (ta > 0.001) { p.luta = (p.luta || 0) - 7 * ta; blick(-12, 8, ta); const [ix, iy, iz] = KARRV.iKarran(U.ILADAN[v.i].dx, U.ILADAN[v.i].dy); [f, p] = peka(f, p, tillRigg(v3(ix, iy + 0.02, iz), pos), ta); }
      if (t > a + v.ga[0] - 0.2 && t < slutH + 0.3) blick(10, 3, 0.9);
      const mun = D.varld([D.MUN[0], D.MUN[1] + (v.nej ? 0 : 40 * mjuk((t - a - v.ner) / 0.4))]);
      // fix 16 ("tassen ligger över mulen"): tassen håller maten så att dess högra kant är vid munnen, inte tassen på munnen
      const HK0 = IHAND[v.mat], hallP = v3(mun.x - HK0.w * 0.5 - 0.004, mun.y + HK0.h * 0.42, mun.z);
      if (hall > 0.001) [f, p] = peka(f, p, tillRigg(hallP, pos), hall);
      if (v.nej) f = L.blanda(f, 'forvanad', bump(a + v.skak[0], a + v.m86 + L_('86') + 0.2, t, 0.25) * 0.9);
      const nastaGrip = VARV[m][j + 1] ? a + VARV[m][j + 1].grip : Infinity, borta = v.nej ? nastaGrip : v.skrutt ? a + v.slapp : a + v.bett.at(-1) + 0.05;
      // fix 8: skruttet. Hon håller upp det framför sig (SKRUTTP), tittar på det och fnissar, släpper det sedan
      if (v.skrutt) { const k = bump(a + v.upp - 0.05, a + v.slapp + 0.05, t, 0.3); if (k > 0.001) { [f, p] = peka(f, p, tillRigg(SKRUTTP, pos), k); blick(8, 4, k); } }
      // fix 8 (lammet): förvånad över att lammet inte vill ha höet tills Malin har frågat, tittar sedan mot moroten i kärran och nickar på "Har du en morot?"
      if (v.nej) { const ti = bump(a + v.titta - 0.1, a + v.m87 + L_('87'), t, 0.3); if (ti > 0.001) blick(-12, 6, ti); [f, p] = nick(f, p, t - a - v.nick);
        f = L.blanda(f, 'jatteglad', bump(a + v.nick, a + v.slut + 0.3, t, 0.3) * 0.6); }
      if (t > a + v.grip && t < borta) MATMAL = { typ: v.mat, w: handPos(f, p), mun, bett: (v.bett || []).map(b => a + b), a: a + v.grip, skrutt: v.skrutt };
    }
  }
  // fix 7: tassarna på handtagen när hon skjuter kärran, lutar sig fram och ser stolt ut
  if (g) { const [, ps] = L.steg(g.fas, 0.9 * g.k, g.dir * g.k); p = { ...p, ...ps, armar: p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, g.k)) }; blick(6 * g.dir, 2, g.k);
    if (g.drag) { p.luta = (p.luta || 0) + 5 * g.dir * g.drag; f = L.blanda(f, 'stolt', 0.3 * g.drag); } }   // fix 6 ("improve the animation of pulling the wheelbarrow"): lutar sig framåt i draget
  // QA 26/12: greppet efter steget, annars tog stegets armsving över och tassen släppte handtaget
  if (skjuter(t)) { const kh = bump(VAG.find(([a, b, , , st]) => !st && t > a - 0.35 && t < b + 0.35)[0] - 0.35, VAG.find(([a, b, , , st]) => !st && t > a - 0.35 && t < b + 0.35)[1] + 0.35, t, 0.3);
    const [hx, hy, hz] = KARRV.iKarran(0.17, 0.15, 0.01); [f, p] = peka(f, p, tillRigg(v3(hx, hy, hz), pos), kh); }
  // fix 15 ("why does shadow of eyes linger when leo close eyes?"): glad-bågen tonades halvvägs (t.ex. jatteglad × 0,6) och pupillerna
  // syntes som mörka skuggor under den. Nu är ögonen antingen öppna eller bågar, som sov i renaOgon
  // fix 16 ("leoparden blundar 3–5 s"): bågarna bara i korta fönster (BAGAR, under 1 s); annars glatt leende med öppna ögon
  const bage = BAGAR.some(([a, b]) => t > a && t < b), sk = v => +(v > 0.5 && bage); if (f.glad != null) f = { ...f, glad: Array.isArray(f.glad) ? f.glad.map(sk) : sk(f.glad) };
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
// fix 8: äppelskruttet (stående i tassen, liggande på marken när leoparden har släppt det)
IHAND.skrutt = U.kort(await lad(RQ + 'appelskrutt/cut/appelskrutt.png'), 0.062, 0, 0, { flik: false });
const SKRUTTM = U.kort(U.SKRUTTLIGG, 0.04, 0, 0, { flik: false }); SKRUTTM.m.castShadow = false;
for (const K of Object.values(IHAND)) { K.hel = K.m.material.map; K.m.castShadow = false; }
const SMUL = { ho: ['#E8C25A', '#D9A93E'], apple: ['#F6E6B4', '#D83A2E'], morot: ['#F08A2A', '#F9B868'] };
let SMULOR = [];   // [t0, världen, typ] för bildrutans smulor
function matenITassen(t) {
  for (const k of Object.values(IHAND)) gom(k);
  SMULOR = [];
  if (!MATMAL || !MATMAL.w) return;
  const K = IHAND[MATMAL.typ], a = MATMAL.a, bett = MATMAL.bett;   // a: när maten greps
  const n = bett.filter(b => t > b).length;
  const w = MATMAL.w, mun = MATMAL.mun || w;
  bett.forEach(b => { if (t > b && t < b + 0.9) SMULOR.push([b, mun, MATMAL.typ]); });
  if (bett.length && n >= bett.length) { if (!MATMAL.skrutt) return;   // fix 8: skruttet kvar i tassen
    const S2 = IHAND.skrutt, pp = 1 + 0.15 * bump(bett.at(-1) - 0.02, bett.at(-1) + 0.2, t, 0.06); S2.m.visible = true; S2.m.rotation.set(0, 0, 0.15 * Math.sin(t * 3));
    S2.m.position.set(w.x, w.y - S2.h * 0.5, w.z + 0.03); S2.m.scale.setScalar(pp); return; }
  K.m.material.map = n ? BETTB[MATMAL.typ][Math.min(n - 1, 2)] : K.hel; if (K.m.customDepthMaterial) K.m.customDepthMaterial.map = K.m.material.map;
  const sk = Math.max(0.6, 1 - 0.06 * n), pop = 1 + 0.12 * bump(a - 0.05, a + 0.25, t, 0.08) + 0.06 * bett.reduce((s, b) => s + bump(b - 0.02, b + 0.18, t, 0.06), 0);
  K.m.visible = true; K.m.rotation.x = 0; K.m.position.set(w.x, w.y - K.h * sk * 0.5, w.z + 0.03); K.m.scale.setScalar(sk * pop);
}
// fix 6 ("splash mud"): lerstänk på grisens steg i lerpölen (RM.PLASK) och ett större när den landar efter sitt glada hopp (i #ov)
let PLASKP = null;
function plask(t) {
  if (t < S('21') || t > S('21') + 6) return '';
  if (!PLASKP) PLASKP = [...RM.PLASK, 0.4 + L_('21') + 0.05 + 0.75].map((o, i) => { const ts = S('21') + o, l = spelDjur('gris', ts); return { ts, x: l.x, z: l.z, n: o > 2.5 ? 20 : 12, v: o > 2.5 ? 1.4 : 1.1 }; });
  let h = '';
  for (const p of PLASKP) { const u = t - p.ts; if (u < 0 || u > 0.9) continue;
    let f = Math.floor(p.ts * 997) % 991 + 5; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < p.n; i++) {
      const fot = (r() < 0.5 ? -1 : 1) * 0.05, vx = (r() - 0.5) * 0.3 * p.v, vy = (0.22 + r() * 0.2) * p.v, y = SIDA + 0.004 + vy * u - 1.1 * u * u;
      if (y < SIDA + 0.003 && u > 0.05) continue;
      const w = v3(p.x + fot + vx * u, y, p.z + 0.03), [x, sy] = skarm(w), sy2 = skarm(w.clone().add(v3(0, 0.005, 0)))[1];
      const rad = Math.max(3, 1.4 * Math.abs(sy - sy2)) * (0.7 + r() * 0.6), op = 1 - mjuk((u - 0.45) / 0.25), vi = Math.atan2(-(vy - 2.2 * u), vx) * 180 / PI;
      h += `<ellipse transform="rotate(${vi.toFixed(0)} ${x.toFixed(1)} ${sy.toFixed(1)})" cx="${x.toFixed(1)}" cy="${sy.toFixed(1)}" rx="${(rad * 1.5).toFixed(1)}" ry="${(rad * 0.75).toFixed(1)}" fill="${['#7A4E2A', '#8E5F36', '#5E3B1E'][i % 3]}" stroke="#4A2E16" stroke-width="1.2" opacity="${op.toFixed(2)}"/>`;
    } }
  return h;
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

// ---- fix 5: grisens äpplen (rad 23b–23f) ----
// Leoparden knuffar äppelträdet tre gånger; trädets kort vickar (dämpad rotation.z kring foten) och äpplena som hänger kvar följer med.
// Ett fallande äpple ligger på ett plan strax framför grisen (ZA) och börjar på kamerans stråle genom äpplet i trädet (samma
// storlek i bild, inget hopp), faller AT.FALL s, studsar två gånger och rullar till sin plats vid grisens nos (grisen är vänd åt höger).
// Platserna: en rad vid nosen och två ovanpå i 23e; när ett äpple är uppätet rullar de andra fram en plats. Bettet: två bett per
// äpple i 23c och 23d (bettmärke, sedan borta), ett i 23e; efter varje äpple landar ett liggande skrutt framför grisen.
const TRAD = U.UPP[3][0], TAPP = U.UPP[3].slice(1, 4), AH = TAPP[0].h, GP = DPOS('gris'), ZA = GP[1] + 0.05, CAMT = U.VY.trad()[0];
const GRD = DJ.gris, SNOS = GP[0] - (GRD.MUN[0] - GRD.fx) * GRD.s;   // grisens mun i världen när kortet är speglat (vänd åt höger)
// fix 6 ("more aggressive, longer wiggle of the tree"): större utslag och långsammare dämpning (förut 0,035/0,042/0,065 och 2,3)
const KNUFF = ['23c', '23d', '23e'].map(r => [S(r) + AT[r].knuff, { '23c': 0.06, '23d': 0.075, '23e': 0.11 }[r], r]);
const tradVick = t => KNUFF.reduce((s, [k, A]) => s - A * dampa(t - k - 0.05, 1.9, 1.35), 0);   // toppen åt höger först (knuffen kommer från vänster)
function iTradet(k, t, a = tradVick(t)) {   // ett äpple i trädet, vridet med trädet kring trädets fot: [x, y (kortets fot), rotation]
  const dx = k.x - TRAD.x, dy = k.y - TRAD.y; return [TRAD.x + dx * Math.cos(a) - dy * Math.sin(a), TRAD.y + dx * Math.sin(a) + dy * Math.cos(a), a];
}
// fix 7 ("appesl in tree flicker overlap"): förut låg nr 0 över ett av trädets egna äpplen (0,883; 0,588) på samma djup och flimrade.
// Nu en bit från trädets tre äpplen, och varje äpple på sitt eget djup framför dem
const KRONA = [[0.8, 0.7], [0.95, 0.74], [0.66, 0.62], [1.03, 0.62], [0.86, 0.5]];   // 23e: där äpplena hänger i kronan [x, y över sidan], i trädets plan; nr 2 studsar på ryggen
// fix 6 ("make sure the apples show from start"): 23e:s äpplen hänger i kronan från början och följer trädets vickning (som TAPP), tills de släpper
const HANG = KRONA.map(([x, y], i) => { const k = U.kort(U.MAT.apple, AH, x, TRAD.z + 0.016 + 0.003 * i, { y: SIDA + y - AH / 2, flik: false }); k.folj = TRAD; k.m.castShadow = false; return k; });
const LAGE = [[[0, 0]], [[0, 0], [1, 0]], [[0, 0], [1, 0], [2, 0]], [[0, 0], [1, 0], [2, 0], [0.5, 1]], [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1]]];
const APPLEN = [];
for (const r of ['23c', '23d', '23e']) {
  const a = AT[r], s0 = S(r), n = a.slapp.length, per = a.bett.length / n;
  a.slapp.forEach((sl, i) => {
    const ts = s0 + sl, z = ZA - 0.004 * i;
    let A;   // startpunkten i trädets plan (äpplets mitt)
    if (r === '23e') { const [x, y] = iTradet(HANG[i], ts); A = v3(x, y + AH / 2, HANG[i].z); }   // fix 6: från där det hänger i kronan
    else { const k = TAPP[r === '23c' ? 2 : 1 - i], [x, y] = iTradet(k, ts); A = v3(x, y + AH / 2, k.z); }
    const f = (z - CAMT.z) / (A.z - CAMT.z), P0 = CAMT.clone().add(A.clone().sub(CAMT).multiplyScalar(f)), sc = f, h = AH * sc, yG = SIDA + h * 0.47;
    const rygg = r === '23e' && i === 2, xL = rygg ? SNOS + 0.24 : P0.x - 0.05;
    const H = rygg ? [[0, P0.x, P0.y, 0], [AT.FALL * 1.2, GP[0] - 0.035, SIDA + 0.15, 0.03], [AT.FALL * 1.2 + 0.45, xL, yG, /apple/.test(PROV) ? 0.16 : 0.05], [AT.FALL * 1.2 + 0.65, xL + 0.02, yG, 0.012]]
      : [[0, P0.x, P0.y, 0], [AT.FALL, xL, yG, 0], [AT.FALL + 0.32, xL - 0.045, yG, 0.045], [AT.FALL + 0.5, xL - 0.07, yG, 0.012]];
    const bett = a.bett.slice(i * per, (i + 1) * per).map(b => s0 + b);
    APPLEN.push({ rad: r, i, n, ts, P0, h, yG, z, H, rygg, bett, E: bett.at(-1), trad: r !== '23e' ? TAPP[r === '23c' ? 2 : 1 - i] : null,
      k: (() => { const k = U.kort(U.MAT.apple, h, 0, 0, { flik: false }); k.m.geometry = k.m.geometry.clone().translate(0, -h / 2, 0); k.m.children[0].geometry = k.m.geometry;
        k.m.material = k.m.material.clone(); k.hel = k.m.material.map; k.m.castShadow = !rygg; return k; })() });   // ryggäpplet: ingen skugga på grisen
  });
}
const SLAPPT = new Map(APPLEN.filter(a => a.trad).map(a => [a.trad, a.ts]));   // trädets äpplen som har släppt (borta från trädet, också i sidvändningen)
const DA = AH * 0.86;   // platsernas avstånd
function platsen(a, t) {   // platsen vid nosen vid t: [x, y]; de andra rullar fram när ett äpple äts upp
  const rad = APPLEN.filter(b => b.rad === a.rad), p = (n, j) => [SNOS + 0.012 + a.h / 2 + LAGE[n - 1][j][0] * DA, a.yG + LAGE[n - 1][j][1] * a.h * 0.62];
  let [x, y] = p(a.n, a.i);
  rad.forEach((b, j) => { if (j >= a.i) return; const [x1, y1] = p(a.n - j - 1, a.i - j - 1), [x0, y0] = p(a.n - j, a.i - j), e = mjuk((t - b.E - 0.05) / 0.45); x += (x1 - x0) * e; y += (y1 - y0) * e; });
  return [x, y];
}
const KARNA = [[-0.19, 0.02, 0.2], [0.16, 0.05, -0.25], [-0.14, 0.1, 0.1], [0.2, 0.0, -0.15], [-0.24, 0.06, 0.3], [0.12, 0.11, -0.3], [-0.2, -0.03, 0.15], [0.23, 0.08, -0.1]];   // fix 16: åt sidorna, inte i en rad framför fötterna   // [dx, dz, vridning]: utspridda
const KARNOR = APPLEN.map((a, j) => { const k = U.kort(U.SKRUTTLIGG, 0.034, 0, 0, { flik: false }); k.m.castShadow = false;
  return { k, t: a.E + 0.05, x: GP[0] + KARNA[j][0], z: GP[1] + 0.05 + KARNA[j][1], v: KARNA[j][2] }; });
// fix 8: skruttet faller ur tassen (från SKRUTTP), snurrar lite, landar och ligger kvar framför leoparden tills sidan vänds
const SV22 = VARV['22'][0], SKRUTTP = v3(FRAM.gris[0] + 0.11, SIDA + 0.19, FRAM.gris[1] + 0.03), SKRUTT_T = S('22') + SV22.slapp;
function skruttet(t) {
  const u = t - SKRUTT_T; if (u < 0) return gom(SKRUTTM);
  const fall = k01(u / 0.38), y = lerp(SKRUTTP.y - 0.02, SIDA - 0.002, fall * fall) + (u > 0.38 ? 0.012 * Math.sin(PI * k01((u - 0.38) / 0.22)) : 0);
  if (u < 0.38) { const S2 = IHAND.skrutt; S2.m.visible = true; S2.m.rotation.set(0, 0, 2.2 * fall); S2.m.position.set(SKRUTTP.x + 0.03 * fall, lerp(SKRUTTP.y, SIDA + 0.02, fall * fall) - S2.h * 0.5, SKRUTTP.z + 0.03); S2.m.scale.setScalar(1); return gom(SKRUTTM); }
  SKRUTTM.m.rotation.z = 0.25 * dampa(u - 0.38, 2.5, 5); placera(SKRUTTM, 3, SKRUTTP.x + 0.03, y, SKRUTTP.z + 0.05, true);
}
function applena(t) {
  for (const a of APPLEN) {
    const k = a.k, tl = t - a.ts, pop = 1, klar = a.bett.filter(b => t > b).length;
    if (tl < 0 || klar >= a.bett.length) { gom(k); continue; }
    let x, y; const H = a.H, sista = H.at(-1);
    if (tl <= 0) [x, y] = [H[0][1], H[0][2]];
    else if (tl < sista[0]) { const j = H.findIndex(q => q[0] > tl), [t0, x0, y0] = H[j - 1], [t1, x1, y1, hb] = H[j], u = (tl - t0) / (t1 - t0);
      x = lerp(x0, x1, u); y = j === 1 ? lerp(y0, y1, u * u) + 4 * hb * u * (1 - u) : lerp(y0, y1, u) + 4 * hb * u * (1 - u); }
    else { const [px, py] = platsen(a, t), e = ut3((tl - sista[0]) / 1.3); x = lerp(sista[1], px, e); y = lerp(sista[2], py, e); }
    // fix 15 ("improve animation rolling apple"): äpplet rullar på riktigt (vridningen = sträckan / radien, utan glidning), trycks ihop när
    // det slår i marken, och gungar lite fram och tillbaka när det stannar. Vridningen räknas från platsen där det äts, så att bettet hamnar mot grisen
    const slut = SNOS + 0.012 + a.h / 2, R = a.h * 0.46, landT = H.slice(1).map(q => q[0]);
    const tryckt = landT.reduce((m, lt, j) => Math.max(m, (j ? 0.6 : 1) * bump(lt - 0.02, lt + 0.14, tl, 0.06)), 0);
    k.m.material.map = klar ? BETTB.apple[0] : k.hel; k.m.scale.set(-Math.max(0.01, pop * (1 + 0.16 * tryckt)), Math.max(0.01, pop * (1 - 0.2 * tryckt)), 1);   // speglat: bettet mot nosen
    k.m.rotation.z = -(x - slut) / R + 0.14 * dampa(tl - sista[0] - 1.05, 1.8, 3.5);
    placera(k, 3, x, y - a.h * 0.1 * tryckt, a.z, true);   // hoptryckt kring mitten: sänks så att det ligger kvar mot marken
    for (const b of a.bett) if (t > b && t < b + 0.9) SMULOR.push([b, v3(SNOS + 0.01, SIDA + 0.04, ZA), 'apple']);
  }
  HANG.forEach((k, i) => { const ts = APPLEN.find(a => a.rad === '23e' && a.i === i).ts, [ax, ay, a] = iTradet(k, t); k.m.rotation.z = a; placera(k, 3, ax, ay, k.z, t < ts); });
  KARNOR.forEach(({ k, t: t0, x, z, v }) => {
    if (t < t0) return gom(k);
    const u = k01((t - t0) / 0.4), x0 = SNOS + 0.01;
    k.m.rotation.z = lerp(0.6, v, u); placera(k, 3, lerp(x0, x, u), lerp(SIDA + 0.03, SIDA - 0.003, u) + 0.05 * Math.sin(PI * u), lerp(ZA + 0.01, z, u), true);
  });
}
// leoparden vid trädet: ansats (lutar sig bakåt, i 23e djupt och hukar), sedan knuffen med tassen mot stammen
function knuffen(t) {
  for (const [k, , r] of KNUFF) { const dj = r === '23e', bak = bump(k - (dj ? 1.2 : 0.75), k - 0.06, t, 0.2), push = bump(k - 0.06, k + 0.4, t, 0.1);
    if (bak + push > 0.001) return { bak, push, dj }; }
  return { bak: 0, push: 0, dj: false };
}
const STAMV = v3(0.79, SIDA + 0.17, TRADPOS[1]);   // där tassen tar i stammen
// fix 6: några löv lossnar på varje knuff och singlar ner framför trädet (4, 6, 9 st), i #ov som smulorna
const LOV = KNUFF.flatMap(([k, , r], j) => { let f = 11 + j * 7; const rr = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  return [...Array([4, 6, 9][j])].map(() => { const A = v3(0.6 + rr() * 0.45, SIDA + 0.55 + rr() * 0.25, TRAD.z + 0.01), z = ZA + 0.06, q = (z - CAMT.z) / (A.z - CAMT.z);
    return { t0: k + 0.05 + rr() * 0.35, P: CAMT.clone().add(A.clone().sub(CAMT).multiplyScalar(q)), fas: rr() * 6, v: 0.11 + rr() * 0.06, farg: ['#5DA03A', '#7CB84A', '#4E8A2E'][Math.floor(rr() * 3)] }; }); });
function lov(t) {
  let h = '';
  for (const l of LOV) { const u = t - l.t0; if (u < 0 || u > 2.6) continue;
    const y = Math.max(SIDA + 0.004, l.P.y - l.v * u), w = v3(l.P.x + 0.035 * Math.sin(u * 2.6 + l.fas) + 0.02 * u, y, l.P.z), [x, sy] = skarm(w), sy2 = skarm(w.clone().add(v3(0, 0.012, 0)))[1];
    const rad = Math.max(3, Math.abs(sy - sy2)), op = mjuk(u / 0.15) * (1 - mjuk((u - 2.0) / 0.6)), vr = 40 * Math.sin(u * 2.6 + l.fas);
    h += `<ellipse cx="${x.toFixed(1)}" cy="${sy.toFixed(1)}" rx="${(rad * 1.25).toFixed(1)}" ry="${(rad * 0.6).toFixed(1)}" transform="rotate(${vr.toFixed(0)} ${x.toFixed(1)} ${sy.toFixed(1)})" fill="${l.farg}" stroke="#3E6E24" stroke-width="1.5" opacity="${op.toFixed(2)}"/>`; }
  return h;
}

// ---- fix 5: hönans tre ägg och kycklingarna (rad 34–34i) ----
// Äggen ligger där hönan satt (VARP), kläcks i ordningen KLACK.ordning: ägget vickar, spricker, toppen lyfts som en hatt på en kyckling
// som reser sig ur nedre halvan (kycklingen strax bakom skalet, hatten framför), blinkar och skuttar på sitt pip. I 34i hoppar de ur
// skalen (framåt bara när fötterna är över skalets kant) och trippar till hönan med hattarna på; skalen ligger kvar.
const EH = 0.095, EX = [0.08, 0.18, 0.28], EZ = 0.12,   // QA 8/12: 0,04 längre åt vänster (rullar 0,085 ut från stjärten), förut låg ägget över hönans bröst när hon klivit åt höger
      EY = SIDA - 0.044 * EH, SPR = EY + 0.512 * EH;   // SPR: sprickans höjd i världen. Ägget är bredare än kycklingen, så att den ryms helt bakom skalet
const ZIG = [...Array(11)].map((_, i) => [i * 20, 122 + (i % 2 ? -12 : 10)]);
function aggTex(del) {
  const c = duk(200, 250), q = c.getContext('2d'), agg = () => { q.fillStyle = '#fff'; q.beginPath(); q.ellipse(100, 133, 86, 106, 0, 0, 7); q.fill();
    q.fillStyle = '#F6EEDD'; q.beginPath(); q.ellipse(100, 133, 76, 96, 0, 0, 7); q.fill(); };
  const sick = () => { q.beginPath(); ZIG.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); };
  if (del === 'hel' || del === 'spricka') { agg(); if (del === 'spricka') { q.save(); q.beginPath(); q.ellipse(100, 133, 72, 92, 0, 0, 7); q.clip();
    q.strokeStyle = '#8E7A62'; q.lineWidth = 5; q.lineJoin = 'round'; q.beginPath(); ZIG.slice(2, 9).forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.stroke(); q.restore(); } }
  else { const ned = del === 'botten'; q.save(); sick(); q.lineTo(205, ned ? 260 : -10); q.lineTo(-5, ned ? 260 : -10); q.closePath(); q.clip(); agg(); q.restore();
    q.save(); q.beginPath(); q.ellipse(100, 133, 86, 106, 0, 0, 7); q.clip(); q.strokeStyle = '#fff'; q.lineWidth = 10; q.lineJoin = 'round'; sick(); q.stroke(); q.restore(); }
  return tex(c);
}
const AGGT = Object.fromEntries(['hel', 'spricka', 'botten', 'topp'].map(d => [d, aggTex(d)]));
const AGGEN = EX.map((x, e) => ({ k: forbered(U.kort(AGGT.hel, EH, x, EZ, { y: EY })), hatt: U.kort(AGGT.topp, EH, x, EZ + 0.003, { y: EY, flik: false }) }));
for (const { hatt } of AGGEN) hatt.m.castShadow = false;
for (const k of U.KYCKLINGAR) k.m.castShadow = false;   // inga grå fläckar på skalen när de hoppar
const KL = RM.KLACK, KN = KL.nar.map(([r, cr, up], i) => ({ e: KL.ordning[i], cr: S(r) + cr, up: S(r) + up }));
const VARPT = RM.VARP.map(([r, p]) => S(r) + p);
// vickningarna: varje vickning hör till det första ägget i kläckordningen som inte är kläckt än; pipen i 34e vickar det mellersta lite
const VICK = [...Object.entries(KL.vicka).flatMap(([r, vs]) => vs.map(v => [S(r) + v, 0.14])), ...RR['34e'].ljud.filter(([f]) => /pip/.test(f)).map(([, o]) => [S('34e') + o, 0.07])]
  .map(([v, A]) => [v, A, KN.find(c => c.up > v)?.e]);
const KPIP = ['34g', '34h'].flatMap(r => RR[r].ljud.filter(([f]) => /pip/.test(f)).map(([, o]) => S(r) + o));   // pipen: den senast kläckta skuttar till
const TILL = [[0.2, 0.34], [0.1, 0.35], [0.3, 0.33]];   // dit kycklingarna trippar (i kläckordning). Fix 16: på rad framför skalen, fria från hönan (förut framför henne, märkena hamnade på hennes kropp)
const SKAKA = [0, 1, 2].map(i => S('34i') + [0.5, 0.8, 1.1][i] - 0.25 + 1.7), HATTX = [0.042, -0.042, 0.042];   // fix 16: hatten av när kycklingen har kommit fram, före räkningen (förut efter)   // fix 6: när varje kyckling skakar av sig hatten, och var hatten hamnar
const UTHOPP = [0.5, 0.8, 1.1].map(o => S('34i') + o - 0.25), SLUTPIP = RR['34i'].ljud.filter(([f]) => /pip/.test(f)).slice(3).map(([, o]) => S('34i') + o);
function aggen(t) {
  AGGEN.forEach(({ k, hatt }, e) => {
    // fix 6: ägget ploppar ut vid hönans stjärt (0,045 till höger), faller den sista biten, trycks ihop när det landar och rullar på plats med en vickning
    const lagd = VARPT[e], c = KN.find(c => c.e === e), u = t - lagd, s = lerp(0.6, 1, ut3(u / 0.12)), fall = k01(u / 0.14), rull = mjuk((u - 0.12) / 0.5), tr = dampa(u - 0.14, 3, 6);
    k.m.material.map = k.m.customDepthMaterial.map = t >= c.up ? AGGT.botten : t >= c.cr ? AGGT.spricka : AGGT.hel;
    k.m.rotation.z = (t >= c.up ? 0 : VICK.reduce((a, [v, A, ve]) => a + (ve === e ? A * dampa(t - v, 2.6, 4.5) : 0), 0)) + 0.3 * dampa(u - 0.15, 1.6, 3.5);
    k.m.scale.set(Math.max(0.01, s * (1 + 0.14 * tr)), Math.max(0.01, s * (1 - 0.18 * tr)), 1); const hopp = 0.014 * Math.sin(PI * k01((t - RAKNA3[e] + 0.05) / 0.32));   // fix 7: skuttar till på sitt tal i omräkningen
    placera(k, 5, EX[e] + 0.085 * (1 - rull), EY + 0.03 * (1 - fall * fall) + hopp, EZ, t > lagd);
    if (t < c.up) gom(hatt);
  });
  U.KYCKLINGAR.forEach((k, i) => {
    const c = KN[i], e = c.e;
    if (t < c.up - 0.02) return gom(k);
    const ned = SIDA + 0.012, upp = SIDA + 0.036,   // fix 21 (5:20 "make them show more"): 0,008 högre (förut 0,028), mer av kycklingen ovanför skalet
      ru = ut3((t - c.up) / 0.4) + 0.08 * bump(c.up + 0.25, c.up + 0.6, t, 0.15);   // inne i ägget ovanför sidan, upp utan att lämna skalet
    let x = EX[e], y = lerp(ned, upp, ru), z = EZ - 0.006, flip = 1, iLuft = 1;
    const sen = KN.filter(d => d.up <= t).at(-1);
    for (const p of KPIP) if (KN.filter(d => d.up <= p).at(-1) === c) y += 0.006 * Math.sin(PI * k01((t - p) / 0.3));
    const uh = k01((t - UTHOPP[i]) / 0.5);
    if (uh > 0) { y = lerp(upp, k.y, uh) + 0.06 * Math.sin(PI * uh); z = lerp(EZ - 0.006, EZ + 0.04, mjuk((uh - 0.3) / 0.4)); if (uh >= 0.5) flip = -1; iLuft = uh < 1 ? 1 : 0; }
    const tu = k01((t - UTHOPP[i] - 0.5) / 1.1), te = 1 - (1 - tu) ** 2;
    if (tu > 0) { x = lerp(EX[e], TILL[i][0], te); z = lerp(EZ + 0.04, TILL[i][1], te); y = k.y + (tu < 1 ? 0.009 * Math.abs(Math.sin((t - UTHOPP[i]) * 12)) : 0); }
    for (const p of SLUTPIP) y += 0.008 * Math.sin(PI * k01((t - p - 0.05 * i) / 0.3));
    y += 0.014 * Math.sin(PI * k01((t - RM.RAKNAK[VANSTER.indexOf(i)] - S('34i') + 0.05) / 0.32));   // fix 15: skuttar till på sitt tal
    const sk = SKAKA[i]; y += 0.012 * Math.sin(PI * k01((t - sk) / 0.35)); k.m.rotation.z = 0.18 * dampa(t - sk, 3.2, 4.5);   // fix 6: ett litet hopp och en skakning
    const bl = [0.55, 1.7, 3.1, 4.6, 6.2].some(o => t > c.up + o && t < c.up + o + 0.13);
    k.m.material.map = bl ? U.KBLUND : U.KB; k.m.scale.x = flip; k.luft = iLuft;
    placera(k, 5, x, y, z, true);
    // hatten: toppen av skalet på huvudet, lite på sned, lyfts av kycklingen; kanten ovanför ögonen (0,016 under hjässan), så att ansiktet syns
    // fix 16 ("hattarna svävar"): hatten ligger på huvudet (0,016 under hjässan i stället för 0,006), var kyckling med sin lutning och sin vickning
    const H = AGGEN[e].hatt, topp = y + k.h, hy = Math.max(EY, topp - 0.013 - (SPR - EY)), sned = [0.12, -0.08, 0.17][i] + 0.035 * Math.sin((t - c.up) * [1.7, 2.3, 1.3][i] + i * 2.1) * mjuk((t - c.up - 0.4) / 0.5),
      rot = flip * (sned * mjuk((t - c.up) / 0.4)) + 0.05 * Math.sin(PI * k01((t - c.up) / 0.4));
    H.m.scale.x = flip;
    // fix 6 (förbättring 4): när kycklingen har kommit fram till hönan skakar den av sig hatten; den flyger upp och bakåt i en båge (bakom kycklingen
    // först när den är ovanför huvudet, så att den inte går genom den) och blir liggande på marken bredvid, kvar tills sidan vänds
    const hu = k01((t - sk - 0.08) / 0.55);
    if (hu <= 0) { H.m.rotation.z = rot; placera(H, 5, x - flip * 0.004, hy, z + 0.009, true); }
    else { const [gx, gz] = [TILL[i][0] + HATTX[i], TILL[i][1] - 0.016], gy = SIDA - (SPR - EY) + 0.004;
      H.m.rotation.z = lerp(rot, 0.15 * Math.sign(HATTX[i]), mjuk(hu)) + Math.sign(HATTX[i]) * 1.3 * Math.sin(PI * hu);
      placera(H, 5, lerp(x - flip * 0.004, gx, hu), lerp(hy, gy, in2(hu)) + 0.06 * Math.sin(PI * hu), lerp(z + 0.009, gz, mjuk((hu - 0.25) / 0.3)), true); }
  });
}

// ---- en bildruta ----
const SIFF = Object.keys(DJUR);
// fix 6 ("more counting with stickers"): siffran som klistermärke ovanför ägget/kycklingen på Malins ord, alla tre tillsammans på "Tre ägg!" och
// "Tre små kycklingar!"; slutet räknar inte längre djuren. [ordet, borta, siffra, var (världen)]
// i helbilden ligger märket på marken framför ägget/kycklingen (ovanför skymde det hönans ansikte), i äggens närbild ovanför
const AGGP = e => () => v3(EX[e], SIDA + 0.012, EZ + 0.065), KYCKP = (i, upp) => () => { const k = U.KYCKLINGAR[i]; return upp ? v3(k.m.position.x, k.m.position.y + k.h + 0.028, k.m.position.z + 0.02) : v3(k.m.position.x, SIDA + 0.012, k.m.position.z + 0.06); };
const VANSTER = [0, 1, 2].sort((a, b) => TILL[a][0] - TILL[b][0]);   // "Tre små kycklingar!": 1, 2, 3 från vänster
// fix 7 ("remove stickers and add them on a repeat count. 1 2 3 ägg ja"): bara när Malin räknar om äggen (rad 34c2), ett märke per ord,
// alla tre ligger kvar till raden slutar
const RAKNA3 = RM.RAKNA3.map(o => M('34c2', '83') + o);
const RAKNAK = RM.RAKNAK.map(o => S('34i') + o);   // fix 15 ("count again"): kycklingarna, 1, 2, 3 från vänster
// fix 18 (2:27 "count number of apples pig eat"): ett märke på varje äpple på Malins ord, borta när grisen tar första biten av det
const APPLEP = a => () => a.k.m.getWorldPosition(v3()).add(v3(0, a.h * 0.75, 0));
const MARKEN = [...Object.entries(RM.RAKNAA).filter(([rd]) => RM.MARKTA(rd)).flatMap(([rd, [n, o, ord]]) => APPLEN.filter(a => a.rad === rd).map((a, i) => [S(rd) + o + ord[i], RM.EN ? Math.min(a.bett[0] - 0.15, S(rd) + o + L_(n) + 0.15) : a.bett[0] - 0.15, i, APPLEP(a)]   /* EN: borta när räkneraden är slut */)),
  ...[0, 1, 2].map(i => [RAKNA3[i], slut('34c2') - 0.3, i, AGGP(i)]), ...[0, 1, 2].map(j => [RAKNAK[j], slut('34i') - 0.3, j, KYCKP(VANSTER[j], true)])];   // ovanför huvudet: framför dem hamnade märket under bildkanten
function siffror(t) {
  let h = '';
  MARKEN.forEach(([t0, t1, i, pos]) => { if (t < t0 - 0.4 || t > t1 + 0.05) return;
    const p = pos(), [x, y] = skarm(p), y2 = skarm(p.clone().add(v3(0, 0.035, 0)))[1];
    h += klistermarke(t, { x, y, d: Math.min(150, Math.max(64, Math.abs(y - y2))), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3][i] }); });
  return h;
}
const MOROT_T = S('27') + VARV['27'][0].titta + 0.2;
const GLIMTAR = [[MOROT_T + 0.05, () => U.ILADAN[1].k.m.getWorldPosition(v3()).add(v3(0, U.ILADAN[1].k.h * 0.6, 0)), 55],[LAD_KLAR - 0.4, () => v3(LAD[0], SIDA + LAD[2] * 0.55, LAD[1] + 0.02), 120], [KARR_KLAR - 0.4, () => U.KARRA.m.getWorldPosition(v3()).add(v3(0, 0.1, 0)), 50, 3, 30],   // fix 15 ("reduce sparkle" 0:49): en liten glimt, ingen på varje sak i kärran
  [S('40') + 0.1, () => v3(LAD[0], SIDA + LAD[2] * 0.6, LAD[1] + 0.02), 120]];

async function bildruta(t) {
  FALL.parm(t);
  // uppslaget och sidvändningen
  const r = rad(t), vr = r.st.vand ? r : null, ny = r.st.upp;
  // sidvändningen (vand.js): ner → vand → upp, u = tid sedan bladets rad började vändas
  const u = vr ? t - vr.s - vr.v0 : -1, vfas = !vr || u < 0 || u >= RM.VANDL ? null : u < VT.ner ? 'ner' : u < VT.ner + VT.vand ? 'vand' : 'upp';
  const uu = uAv(u - VT.ner);   // bladets vändning 0–1 med ansatsen (fix 9; kolumn() mjukar själv)
  F = { visad: vr && u < 0 ? ny - 1 : ny, fas: vfas, tl: u, u: uu, gammal: vr ? ny - 1 : 0, ny };
  for (const c of KOPIOR_NU) for (const m of c.ms) m.visible = false; KOPIOR_NU = []; TRYCK = [];
  BLAD.visible = BLAD_B.visible = vfas === 'vand';
  // fix 9: bladet tonas de sista 0,35 s (inte på uu, som går långsamt sist): annars står det mot pärmen och skymmer solen och molnen, som sedan poppar fram
  // fix 11: toningen 0,3 s; solen och molnen är gömda då (nedan), och baksidan lyser inte längre, så himlen blinkar inte
  // fix 12: bladet kastar ingen skugga under toningen; skuggan på pärmen låg kvar och försvann sedan på en gång (blixten)
  if (vfas === 'vand') { boj(BLAD, uu); const ton = 1 - mjuk((u - VT.ner - VT.vand + 0.3) / 0.3); BLAD.castShadow = ton > 0.999; BLAD_B.material.opacity = ton; BLAD.material.transparent = true; BLAD.material.opacity = ton; }   // fix 6: kort toning, annars syns solen och molnet genom bladet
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
      // fix 5: äppelträdet vickar på knuffarna, äpplena som hänger kvar följer med; de som har släppt är borta (också i sidvändningen)
      if (k === TRAD) k.m.rotation.z += tradVick(t);
      if (sida === 3 && j >= 1 && j <= 3) { const [ax, ay, a] = iTradet(k, t); k.m.rotation.z = a; placera(k, 3, ax, ay, k.z, !(t >= SLAPPT.get(k)), e); return; }
      placera(k, sida, k.x, k.y, k.z, syns, e);
    });
    for (const m of ks.plattor || []) placera(m.__k ??= plattKort(m), sida);
  }
  // djuren på sina uppslag
  for (const [n, D] of Object.entries(DJ)) {
    const l = spelDjur(n, t);
    if (l.syns) { D.rita(l.st); D.k.m.scale.x = l.flip ?? 1; placera(D.k, DJUR[n].upp, l.x, D.k.y + l.y, l.z, true); }
    else gom(D.k);
  }
  // kycklingarna på uppslag 5 kläcks ur äggen (fix 5: följer inte längre hönan ut i rad 31)
  aggen(t);
  // kycklingarna på uppslag 6 kommer först efter räkningen (7/12 "counting to 4 feels off with the chickens in view"): de trippar in
  // från höger till hönan på "fin dag"
  U.KYCK6.forEach((k, i) => { const k0 = S('36') + 0.15 + 0.14 * i, ku = k01((t - k0) / 1.3), e = 1 - (1 - ku) ** 2;
    if (t < k0) return gom(k);
    k.m.rotation.z = ku < 1 ? 0 : -0.22 * Math.max(0, Math.sin(t * 1.3 + i * 2.1)) ** 8 * (k.m.scale.x < 0 ? -1 : 1);
    placera(k, 6, k.x + 0.55 * (1 - e), k.y + (ku > 0 && ku < 1 ? 0.01 * Math.abs(Math.sin((t - k0) * 13)) : 0), k.z, true, FALL.e(k, t, 1)); });
  // kornen och ägget
  const kn0 = S('32') + KT.vand[1] + 0.05, kn1 = S('32') + KT.tillbaka[0] + 0.3; kornen(Math.round(KORNN * k01((t - kn0) / (kn1 - kn0))), RM.HACK.filter(o => t > S('33') + o + 0.13).length); placera(KORN, 5, KORN.x, KORN.y, KORN.z, t > kn0);   // fix 6: kornen läggs efter hand
  // uppslag 6: alla fyra djuren
  SIFF.forEach((n, i) => { const D = ALL[n], g = gardDjur(n, i, t); D.rita(g.st); placera(D.k, 6, D.k.x + g.dx, D.k.y + g.y, D.k.z, true, FALL.e(D.k, t, 1)); });

  // leoparden och kärran
  const [lx, lz, gk, dir, fas] = vag(t), [bx, bz, bk, , bfas] = vag(t, false), off = KOFF(t), kn = knuffen(t);
  // fix 7: kärran skjuts framför leoparden (speglad, hjulet åt höger). Handtagen lyfts när hon skjuter och kärran lutar kring hjulets mitt,
  // hjulet (eget kort) rullar med sträckan och skumpar lite i takt med stegen; maten följer kärran
  const kx = bx + off[0], kz = bz + off[1], karrSyns = t >= KARR_KLAR - 0.05 && Math.abs(kx) < 1.55;
  const spegel = -1; U.KARRA.m.scale.x = spegel;
  const lyft = mjuk(VAG.reduce((m, [a, b, , , steg]) => !steg && a > S('07') + 1 ? Math.max(m, bump(a - 0.3, b + 0.25, t, 0.3)) : m, 0));
  const hjul = bk * Math.abs(Math.sin(PI * bfas * 1.2)), vz = spegel * -(0.1 * lyft + 0.012 * hjul), HO = [spegel * HJULX, HJULY];   // handtagen till vänster upp: medurs
  const W = [kx + HO[0], U.KARRA.y + HO[1] + 0.003 * hjul], fot = [W[0] - (HO[0] * Math.cos(vz) - HO[1] * Math.sin(vz)), W[1] - (HO[0] * Math.sin(vz) + HO[1] * Math.cos(vz))];
  U.KARRA.m.rotation.z = vz; U.KARRA.m.position.set(fot[0], fot[1], kz);   // kritan ritar på kärrans plats även innan den syns
  if (karrSyns) { sta(U.KARRA, fot[0], fot[1], kz, FALL.e(U.KARRA, t, 1)); U.KARRA.m.rotation.z = vz;
    HJUL.m.visible = U.KARRA.m.visible && U.KARRA.m.rotation.x < 0.05; HJUL.m.position.set(W[0], W[1], kz + 0.003); HJUL.m.rotation.z = -0.35 * kx / HJULR; }   // 35 % av rullningen: i full fart vred hjulet ca 28° per bildruta och ekrarna strobade (Sanna 2026-12-15: "flickering of leo pushing wheelbarrow")
  else { gom(U.KARRA); HJUL.m.visible = false; }
  const iKarran = (dx, dy, dz = -0.012) => { const rx = spegel * dx, ry = SIDA + dy - U.KARRA.y; return [fot[0] + rx * Math.cos(vz) - ry * Math.sin(vz), fot[1] + rx * Math.sin(vz) + ry * Math.cos(vz), kz + dz]; };
  KARRV = { syns: karrSyns, vz, iKarran };
  // maten i kärran: poppar upp när kärran fylls, tas en i taget när leoparden griper den (VARV), höet som lammet inte ville ha läggs tillbaka
  const lada = new Set(r.st.lada ?? U.ILADAN.map((_, i) => i));
  for (const [id, vs] of Object.entries(VARV)) vs.forEach((v, j) => { if (t > S(id) + v.grip) lada.delete(v.i); if (v.nej && vs[j + 1] && t > S(id) + vs[j + 1].grip) lada.add(v.i); });
  U.ILADAN.forEach(({ k, dx, dy, dz }, i) => {
    const s = 1.15 * reser((t - KARR_KLAR - RM.FYLL * i) / 0.35);   // fix 6: en i taget (RM.FYLL), lite större så att den syns över kanten
    if (!karrSyns || !lada.has(i) || s <= 0.01 || t > STANG + 0.4) return gom(k);
    // maten följer kärrans lutning, står bakom kärrans framkant (var sak på sitt djup, fix 7: annars flimrade de) och kastar ingen skugga
    const vi = i === 1 ? bump(MOROT_T, MOROT_T + 0.9, t, 0.15) : 0;   // fix 8: moroten vickar och växer lite när lammet tittar på den
    k.m.castShadow = false; k.m.rotation.z = vz + 0.25 * vi * Math.sin((t - MOROT_T) * 2 * PI * 2.5); k.m.scale.setScalar(s * (1 + 0.2 * vi));
    const [x, y, z] = iKarran(dx, dy, dz); sta(k, x, y, z, 1);
  });
  const ute = lx > 1.29 || lx < -1.55 || t < S('07');
  const utanfor = t >= STANG + UT_T.hopp[0] - 0.02;
  // fix 7 ("lower leo to the table"): vik() sätter kortets höjd till sidans, så höjden på bordet sätts efter den (förut stod hon i bokens höjd)
  if (utanfor) { const [x, y, z] = utPos(t); vik(FIG, 1); leo.position.set(x, 0.002 + y, z); leo.visible = true; }
  else { const gt = grepp(t); leo.position.set(lx - 0.015 * kn.bak + 0.025 * kn.push + 0.03 * gt, FIG.y - (kn.dj ? 0.006 * kn.bak : 0), lz + 0.014 * gt); vik(FIG, FALL.e(FIG, t, 1)); leo.position.y += leoHopp(t); leo.visible = !ute && !(t > STANG && FALL.e(FIG, t, 1) < 0.02); }   // QA 26/12: nerfälld låg hennes vita baksida kvar på sidan när boken stängdes
  if (!leo.visible) PASEW = null;
  if (leo.visible) { let [f, p] = leoparden(t, leo.position, !utanfor && gk > 0.01 ? { k: gk, dir, fas, drag: bk } : 0);
    if (utanfor) { MATMAL = null; [f, p] = vink(f, p, t - STANG - UT_T.vink, UT_T.vinkD, true);
      const w = bump(STANG + UT_T.vink, STANG + UT_T.vink + UT_T.vinkD, t, 0.4); p.luta = (p.luta || 0) + 3 * w * Math.sin((t - STANG - UT_T.vink) * 2 * PI * 0.9); }   // fix 6: gungar med
    L.rita(G, f, p); await FIG.textur(t); }
  else MATMAL = null;
  matenITassen(t);
  skruttet(t);
  pasen(t);
  applena(t);

  if (vfas === 'vand') tryckBladet();
  // fix 11 ("nicer animation for sun and clouds", "blue bg flash"): solen och molnen göms medan bladet står mot pärmen och poppar sedan in
  // en i taget med en liten studs, i stället för att skymta grå genom bladet som tonas
  U.SOLMOLN.forEach((m, i) => { const s = !vr || u < VT.ner ? 1 : u < VT.ner + VT.vand ? 1 - mjuk((uu - 0.5) / 0.3) : reser((u - VT.ner - VT.vand - 0.05 - 0.09 * i) / 0.4);
    m.scale.setScalar(Math.max(0.001, s)); m.visible = s > 0.01; });
  // kameran, kritan, siffrorna, glimtarna
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + siffror(t) + smulor(t) + plask(t) + lov(t) + kornStrale(t);
  for (const [t0, p, rr, n, st] of GLIMTAR) ov += glimt(t, t0, p(), rr, n, st);
  RAKNA.forEach((t0, i) => { const D = ALL[SIFF[i]]; ov += glimt(t, t0 + 0.1, v3(D.k.m.position.x, SIDA + D.h * 0.7, D.k.m.position.z), 60, 4, 30); });
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: radernas vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(PARM[1]); scen.updateMatrixWorld(true);
// fix 6: närmare bilder. karraNara: kärran när den fylls ("zoom in"). naraKo: kon lite längre bort och mitt i bild ("position better in frame, zoom out a bit").
// grisNara: grisen och äpplena vid nosen ("more close zooms" 2:44)
{ const KO = DPOS('ko'), GR2 = DPOS('gris');
  U.VY.karraNara = () => [v3(KARR1[0] + 0.03, 0.29, KARR1[1] + 0.68), v3(KARR1[0] + 0.03, 0.19, KARR1[1]), 30];
  U.VY.karraLeo = () => [v3(KARR1[0] - 0.12, 0.31, KARR1[1] + 0.85), v3(KARR1[0] - 0.12, 0.19, KARR1[1]), 30];   // fix 19: kärran och leoparden vid handtagen, när kameran följer henne i v1
  U.VY.naraKo = () => [v3(KO[0] + 0.09, 0.3, KO[1] + 0.84), v3(KO[0] + 0.09, 0.21, KO[1]), 28];   // fix 16: 0,06 åt höger, leopardens svans stack in från vänster
  U.VY.leo6nara = () => [v3(LEO6[0] + 0.135, 0.3, LEO6[1] + 0.74), v3(LEO6[0] + 0.135, 0.24, LEO6[1] - 0.07), 28];   // QA 26/12: tassen som vinkar hel;   // fix 16: leoparden och kärran hela, hönan och kycklingarna utanför
  // fix 9 ("add some more cool kameraåkningar where they fit"): långsamma åkningar där ingen går (Sanna 7/12: ingen kamerarörelse medan någon går).
  // gomNara: in mot gömstället under "Hör du?" och gisspausen. halv1B: sidled åt höger medan leoparden tittar ut över gården (korten
  // glider förbi varandra, bokens djup). aggNara: in mot äggen under väntan på pipet.
  // (Rad 36 fick ingen: leoparden går där, och en åkning i sidled tog henne ut ur bild.)
  // fix 21 (1:17 "move camera up a bit"): gömbilderna skar toppen av höstacken, trädet, busken och hönshusets tak; kameran 0,02 högre och åkningen 0,06
  { const GOM0 = U.VY.gom, H = v3(0, 0.02, 0); U.VY.gom = () => { const [p, m, f] = GOM0(); return [p.clone().add(H), m.clone().add(H), f]; }; }
  U.VY.gomNara = () => { const [p, m, f] = U.VY.gom(); return [p.clone().lerp(m, 0.28).add(v3(0.06, 0.04, 0)), m.clone().add(v3(0.06, 0.06, 0)), f]; };
  U.VY.halv1B = () => { const [p, m, f] = U.VY.halv1(); return [p.clone().add(v3(0.2, 0.02, -0.04)), m.clone().add(v3(0.1, 0, 0)), f]; };
  U.VY.aggNara = () => { const [p, m, f] = U.VY.agg(); return [p.clone().lerp(m, 0.2), m.clone().add(v3(0, 0.005, 0)), f]; };
  U.VY.vandUt = () => [v3(0, 2.7, 3.3), v3(0, 0.45, -0.3), 34];   // fix 11: hela boken uppifrån (fix 9: 0, 1,75, 4,1), bladets ovansida syns längre
  U.VY.vandB = () => { const [p, m, f] = U.VY.vand(); return [p.clone().add(v3(-0.14, 0.06, -0.16)), m.clone().add(v3(-0.08, -0.03, 0)), f]; };
  U.VY.grisNara = () => [v3(GR2[0] + 0.1, 0.25, GR2[1] + 0.72), v3(GR2[0] + 0.1, 0.16, GR2[1]), 28];
  // fix 15: hoNara, in på höet vid kons mun medan hon äter ("zoom in on hö"); grisMatt, nära på den proppmätta grisen
  U.VY.hoNara = () => { const D = DJ.ko, m = D.varld([D.MUN[0] - 40, D.MUN[1] + 30]); return [v3(m.x + 0.02, m.y + 0.04, m.z + 0.7), v3(m.x + 0.02, m.y - 0.005, m.z), 28]; };   // fix 21 (1:36 "zoom out a bit"): 0,7 bort (förut 0,5)
  U.VY.grisMatt = () => [v3(GR2[0] + 0.03, 0.27, GR2[1] + 0.6), v3(GR2[0] + 0.03, 0.17, GR2[1]), 28];   // fix 16: högre, öronen skars av upptill
  // fix 16: nya vyer. mata: lite vidare, leoparden hel vid kärrans sida. karra1: leoparden hel medan kärran ritas. appleNara: grisens äpple
  // som kons hö. leoReak: leopardens reaktionsbilder under äggen. honaAgg: hönan och där ägget landar. aggRad: hönan, äggen och märkena.
  // kyckUt: kycklingarna hoppar ur skalen och ställer sig på rad. kyckRakna: räkningen, bara kycklingarna med märkena ovanför
  U.VY.mata = () => [v3(-0.01, 0.3, 1.13), v3(-0.01, 0.2, 0.08), 30];
  U.VY.karra1 = () => [v3(-0.2, 0.31, 1.2), v3(-0.2, 0.16, KARR1[1]), 32];
  U.VY.appleNara = () => { const D = DJ.gris, m = D.varld([D.MUN[0] - 40, D.MUN[1] + 30]); return [v3(m.x + 0.0, m.y + 0.03, m.z + 0.55), v3(m.x + 0.0, m.y - 0.01, m.z), 28]; };
  U.VY.leoReak = () => [v3(LEOPOS[0] - 0.03, 0.335, LEOPOS[1] + 0.72), v3(LEOPOS[0] - 0.03, 0.3, LEOPOS[1]), 28];   // QA 26/12: hatten hel, också i hoppet, hönan utanför
  U.VY.honaAgg = () => [v3(0.2, 0.24, 0.12 + 0.55), v3(0.2, 0.165, 0.11), 28];
  U.VY.aggRad = () => [v3(0.35, 0.27, 0.12 + 0.8), v3(0.35, 0.16, 0.12), 28];
  // kycklingarna med tele (smal fov, långt bort): bakgrunden blir inte bredare än förgrunden, så leoparden och hönan bakom hamnar utanför
  U.VY.kyckUt = () => [v3(0.22, 0.27, 0.25 + 1.2), v3(0.22, 0.125, 0.25), 11];
  U.VY.grisAt = () => [v3(GR2[0] + 0.03, 0.3, GR2[1] + 0.8), v3(GR2[0] + 0.03, 0.215, GR2[1]), 28];   // grisen äter vid trädet. QA 26/12: grisen, äpplena och leoparden hela (förut skar kanten grisen, och hon gick förbi utan huvud)
  U.VY.leoKom = () => [v3(LEOPOS[0] - 0.29, 0.32, LEOPOS[1] + 1.05), v3(LEOPOS[0] - 0.29, 0.19, LEOPOS[1] + 0.03), 30];   // fix 21: leoparden och kärran när Malin säger att de går vidare (v2–v4)
  U.VY.naraLamm = () => { const [p, m, f] = U.VY.nara(), H = v3(0, 0.015, 0); return [p.clone().add(H).add(v3(0, 0, 0.06)), m.clone().add(H), f]; };   // QA 26/12: huvudet hela i glädjehoppet
  U.VY.uppslag6 = () => { const [p, m, f] = U.VY.uppslag(); return [p.clone().add(v3(0, 0.02, 0)), m.clone().add(v3(0, 0.06, 0)), f]; };   // QA 26/12: samma sak i rad 36 och 39
  { const A = U.VY.alla, H = v3(0, 0.03, 0); U.VY.alla = () => { const [p, m, f] = A(); return [p.clone().add(H), m.clone().add(v3(0, 0.11, 0)), f]; }; }   // QA 26/12: bokens framkant syntes som en vit rand
  U.VY.kyckRakna = () => [v3(0.22, 0.22, 0.34 + 1.3), v3(0.22, 0.13, 0.34), 8.5]; }
// fix 14 (Sanna 8/12 "förbättra kameravinklar och overall flow, ungefär som kritans bok sommar eller höst"): kameran lite högre i
// figurernas bilder och tittar ner på marken som en scen (062:s lyft), mindre himmel och mer gräs runt djuren
const KLYFT = /^(nara|naraKo|grisNara|karra1|karraNara|karraLeo|leoKom|hej-|gom)/, KLYFT2 = /^(halv$|mata$|djur$)/;
// shortsen i helskärm (bara ?short): vad som står mitt i den stående bilden, se sikte i uppslag.js. Klippen: avsnitt/gor-shorts-ur-srt.py
markUt(scen, MW, MD, ['#7CCB4E', '#A2DE72', '#5DB040']);   // gräset över bokens kant, bara i ?short
const SIKTE = [[6.79, 0.5, 1.45], [23.8, 0.5, 1.45], [24.86, 0.54, 1.25], [26.02, 0.54, 1.25], [27.74, 0.55, 1.22, 0.05], [31.58, 0.55, 1.2, 0.05], [72.28, 0.745, 1.85], [83.46, 0.75, 2], [84.53, 0.68, 1.8], [85.25, 0.52, 1.6], [85.96, 0.352, 2.2], [87.19, 0.352, 2.2], [88.01, 0.37, 2.2], [89.08, 0.56, 2.35], [89.37, 0.56, 2.35], [89.38, 0.76, 1.25], [91.36, 0.76, 1.25], [93.27, 0.36, 1.65], [93.75, 0.36, 1.65], [95.15, 0.615, 2.05], [118.02, 0.74, 1.45], [129.72, 0.78, 1.5], [130.35, 0.84, 1.5], [130.95, 0.79, 1.55], [131.46, 0.66, 1.55], [132.06, 0.52, 1.55], [133.87, 0.5, 1.55], [134.84, 0.56, 2.4], [135.23, 0.6, 2.4], [135.24, 0.82, 1.15], [136.48, 0.82, 1.15], [138.23, 0.36, 1.65], [139.32, 0.37, 1.65], [140.57, 0.69, 1.95]];
const KAM = kamera(cam, U.VY, { fovGlid: true, sikte: SIKTE, lyft: n => KLYFT2.test(n) ? 0.11 : KLYFT.test(n) ? 0.06 : 0, blur: n => /nara|agg/.test(n) ? 0.008 : /halv|djur|mata|gom|leo6|hej|karra/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
const GLID = { '11': [0, 0.9], '21': [0, 0.9], '26': [0, 0.9], '31': [0, 0.9], '23b': [0.1, 1.0], '23c': [0, 1.2], '03': [0, 1.6], '12': [0.1, 1.0], '21b': [0.1, 1.0], '26b': [0.1, 1.0], '31b': [0.1, 1.0], '33': [0, 0.8], '36': [0, 1.2], '39': [0, 1.0], '16': [0, 0.8] };
let forra = '';
const G0 = v3(0, SIDA, 0);
for (const r of RAD) {
  const namn = r.id === '36' || r.id === '39' ? 'uppslag6' : r.st.vy, key = namn + ':' + r.st.upp;
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'in'); forra = 'in:1'; continue; }
  if (r.id === '02') continue;
  if (r.id === '44') {   // 062 ?slut=ut: pärmen slår igen, kameran sänks till bordet framför boken, leoparden skuttar in och vinkar
    KAM.stangning(r.s); const V = KAM.VYER, f = V.at(-1), P = [0, 0, UTZ], mal = v3(0, 0.19, UTZ), L1 = lage(v3(0, 0.5, UTZ + 1.15), mal, P), [p0, m0] = fran3(f.till, KAM.platser[f.mot]);
    V.push({ ...f, t: r.s + UT_T.ut, fran: f.till, till: skjut(f.till), rorelse: 'push' }); KAM.platser.pUt = P;   // fix 16: ut till hela boken på 1,2 s, sedan en långsam push medan den stängs (hold över 3 s blir fryst bild)
    V.push({ t: r.s + UT_T.ner, mot: 'pUt', fran: lage(p0, paZ(p0, m0, UTZ), P), till: L1, fov: f.fov, mal, blur: 0.006, rorelse: 'glid' });
    V.push({ t: r.s + UT_T.landa, mot: 'pUt', fran: L1, till: skjut(L1), fov: f.fov, mal, blur: 0.006, rorelse: 'push' });
    KAM.irisVid(r.s + UT_T.iris, mal); continue; }
  // fix 6: kärran fylls i närbild; kon i närbild lite längre bort; grisens äpplen med närbilder på grisen när den äter
  if (r.id === '40') continue;   // fix 16: glimten på ladugården i helbilden (närbilden på ladan skar kon och leoparden vid kanterna)
  if (r.id === '43') { vy(r.s, 'leo6nara', G0); forra = 'leo6nara:6'; continue; }   // fix 6 ("make the leopard bigger")
  // fix 8: lammet tittar mot moroten i kärran: kameran glider ut så att kärran syns, och tillbaka när leoparden nickar
  if (r.id === '27') { const v = VARV['27'][0], v2 = VARV['27'][1]; vy(r.s + v.ga[1] + 0.05, 'mata', G0); glid(r.s + v.titta - 0.3, 0.9, 'halv', G0); vy(r.s + v2.ga[1] + 0.05, 'mata', G0); forra = 'mata:4'; continue; }   // fix 16: klipp när hon står still
  if (r.id === '15') { glid(r.s + 0.15, 0.9, 'karraNara', G0); forra = 'karraNara:1'; continue; }
  // fix 16 (ingen kamerarörelse medan någon går): halvbilden står kvar medan hon hämtar maten, klipp in när hon står vid djuret
  if (r.id === '17') { vy(r.s + VARV['17'][0].ga[1] + 0.05, 'hoNara', G0); forra = 'hoNara:2'; continue; }   // fix 15
  if (r.id === '22') { const v = VARV['22'][0]; vy(r.s + v.ga[1] + 0.05, 'appleNara', G0); vy(r.s + Math.max(v.upp, 1.65 + L_('23') + 0.07), 'mata', G0); forra = 'mata:3'; continue; }   // klippet efter "Grisen äter ett äpple."
  if (r.id === '34') { vy(r.s, 'honaAgg', G0); vy(r.s + 5.7, 'leoReak', G0); forra = 'leoReak:5'; continue; }   // B12: stora ögon, sedan glad
  if (r.id === '34b') { vy(r.s, 'aggRad', G0); forra = 'aggRad:5'; continue; }
  if (r.id === '34c' || r.id === '34c2') continue;
  if (r.id === '34g') { vy(r.s + 3.85, 'leoReak', G0); forra = 'leoReak:5'; continue; }   // B12: glad när kycklingen kläcks
  if (r.id === '34h') { vy(r.s, 'agg', G0); forra = 'agg:5'; continue; }
  if (r.id === '34i') { vy(r.s, 'kyckUt', G0); vy(r.s + RM.KR88 - 0.25, 'kyckRakna', G0); forra = 'kyckRakna:5'; continue; }
  if (r.id === '23f') { glid(r.s + 0.1, 1.3, 'grisMatt', G0); forra = 'grisMatt:3'; continue; }   // fix 15 ("zoom in" på den proppmätta grisen)
  if (namn === 'nara' && r.st.upp === 4) { if (forra !== 'naraLamm:4') vy(r.s, 'naraLamm', G0); forra = 'naraLamm:4'; continue; }
  if (namn === 'nara' && r.st.upp === 2) { if (forra !== 'naraKo:2') vy(r.s, 'naraKo', G0); forra = 'naraKo:2'; continue; }
  // fix 7 ("reduce closeups stills here", 2:56): en närbild på grisen bara i 23c, sedan står kameran kvar på trädet till sidvändningen
  if (/^23[cde]$/.test(r.id)) { const a = AT[r.id];
    // fix 18: närbilden på grisen när äpplena har landat, så att märkena syns när Malin räknar (RM.RAKNAA)
    if (r.id === '23c') { glid(r.s, 1.2, 'trad', G0); vy(r.s + RM.RAKNAA['23c'][1] - 0.15, 'grisAt', G0); forra = 'grisAt:3'; }   // QA 26/12: grisAt i 23c och 23d (förut grisNara, där leopardens hatt var kapad)
    else if (r.id === '23d') { const [, o] = RM.RAKNAA['23d']; vy(r.s, 'trad', G0); vy(r.s + o - 0.2, 'grisAt', G0); forra = 'grisAt:3'; }
    else { vy(r.s, 'trad', G0); vy(r.s + a.bett[0] - 0.45, 'grisAt', G0); forra = 'grisAt:3'; }   // fix 16: in på grisen när den äter (förut 16 s i samma helbild)
    continue; }
  // fix 7 ("polish turning pages"): under vändningen glider kameran lite närmare och följer bladet åt vänster
  // fix 9 ("Dra ut och vänd"): kameran glider ut till hela boken med bordet runt, bladet vänds, och kameran glider in medan korten fälls upp
  // fix 11 ("more camera zooms not just cuts"): kameran glider ut och upp till hela boken medan korten fälls (0,7 s), och in igen när bladet
  // har lagt sig (0,8 s). Högre än i fix 9, så att bladets gräs med de tryckta korten syns längre när det lyfts
  if (namn === 'vand') { const v = r.s + r.v0; if (r.id === 'v5') vy(r.s + RM.V5.nick - 0.35, 'leoReak', G0);   // fix 18: närbild på leoparden när hon nickar
    // fix 19 (Sanna 10/12 "camera must follow leo", 0:58): i v1 följer kameran henne från ladan till kärran och glider ut när hon skjuter iväg (förut stod närbilden på ladan tom ca 1 s)
    if (r.id === 'v1') { glid(r.s + 0.3, 1.45, 'karraLeo', G0); glid(r.s + RM.UTR0.v1 + 0.05, 1.1, 'vand', G0); }
    // fix 21 (1:44 "on line Kom, vi går till nästa djur show leo"): i v2–v4 klipp till leoparden och kärran på Malins första replik (förut stod närbilden på djuret kvar)
    else { vy(r.s + (r.id === 'v5' ? RM.V5.ut - 0.1 : 0), 'leoKom', G0);   // QA 26/12: v5 också, när hon börjar gå (förut gick hon ur närbilden och den stod tom)
      vy(r.s + Math.max(RM.UTR0[r.id] ?? RM.UTR0.v, r.malin[0][1] + RM.ROST[r.malin[0][0] - 1][1] + 0.15), 'vand', G0); }   // QA: v2–v5 efter Malins första replik
    glid(v - 0.02, 0.7, 'vandUt', G0); glid(v + VT.ner + VT.vand + 0.05, 0.8, 'vand', G0); forra = key; continue; }
  // fix 9: åkningarna (se gomNara ovan). Varje åkning är en enda glidning till nästa klipp, aldrig två i rad
  if (['09', '19', '24', '29'].includes(r.id)) { vy(r.s, 'gom', G0); const nasta = RAD[RAD.indexOf(r) + 2]; glid(r.s + 0.6, nasta.s - r.s - 0.9, 'gomNara', G0); forra = key; continue; }
  if (r.id === '08') { vy(r.s, 'halv1', G0); forra = key; continue; }   // fix 17 ("skip this glide of camera", 0:34): halvbilden står still i 08 och 13
  if (r.id === '34d') { vy(r.s, 'agg', G0); glid(r.s + 0.3, S('34g') - r.s - 0.5, 'aggNara', G0); forra = key; continue; }
  // slutet (fix 6): in mot kon och grisen, glider åt höger med hoppen till lammet och hönan, ut efter hönan
  if (r.id === '35') { vy(r.s, 'alla', G0); glid(r.s + 0.3, 1.5, 'raknaV', G0); glid(RAKNA[0] - 0.2, RAKNA[3] - RAKNA[0] + 0.6, 'raknaH', G0); glid(RAKNA[3] + 0.9, 1.3, 'alla', G0); forra = key; continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, G0); else vy(r.s, namn, G0);
}
// fix 14: lugna zoomar på nyckelögonblicken (062 tryck(), 28/11 alla bokavsnitten): kameran skjuter mjukt in mitt i en vy (k × avståndet
// mot målet, d s, aldrig ett ryck) och står sedan nästan still till nästa vy
{ const LAGE_E = { glid: k => 0.5 - 0.5 * Math.cos(PI * k), push: k => k, settle: k => 1 - (1 - k) ** 3, hold: () => 0 };
  const tryck = (t, d, k) => {
    const V = KAM.VYER; V.sort((a, b) => a.t - b.t);
    const i = V.findLastIndex(v => v.t <= t), v = V[i], nx = V[i + 1], slut = nx ? nx.t : DURATION; d = Math.min(d, slut - t - 0.4); if (d < 0.6) return;
    const b = v.till ?? v.fran, e = LAGE_E[v.rorelse ?? 'glid'](k01((t - v.t) / (slut - v.t))), A = v.fran.map((a, j) => lerp(a, b[j], e));
    const C = [A[0], A[1] * k, A[4] + (A[2] - A[4]) * k, A[3], A[4]], D = [C[0] + 0.4, C[1] * 0.99, C[4] + (C[2] - C[4]) * 0.99, C[3], C[4]];
    v.till = A; const { in: _i, ut: _u, ...w } = v;
    V.splice(i + 1, 0, { ...w, t, fran: A, till: C, rorelse: 'glid' }, { ...w, t: t + d, fran: C, till: D, rorelse: 'glid' });
    if (nx?.rorelse === 'glid') { const [p0, m0] = fran3(D, KAM.platser[v.mot]), P = KAM.platser[nx.mot]; nx.fran = lage(p0, paZ(p0, m0, P[2]), P); } };
  tryck(S('07') + 1.6, 1.8, 0.88);   // "Hej, leoparden!" när hon vinkar
  for (const id of ['11', '21', '26', '31']) tryck(S(id) + 1.0, 1.6, 0.88);   // fix 17: efter glidningen in (förut klipp + tryck 0,4 s in, "jagged cut" 1:21)   // "En ko! Hej, kon!" (och grisen, lammet, hönan)
  tryck(S('18') + 0.2, 1.6, 0.9);    // kon: mums
  tryck(S('28') + 0.3, 1.4, 0.9);    // lammet är mätt
}   // (23f och 43 provade: zoomen skar leoparden vid kanten respektive hatten)

// ---- ljudet ----
// 3D-kontrollen (render.mjs --kontroll, verktyg/qa-3d.js) säger vem: namn på figurerna och korten med ritad bild (de andra heter som sin bildfil)
leo.name = 'leoparden'; for (const [n, D] of Object.entries(DJ)) D.k.m.name = n; for (const [n, D] of Object.entries(ALL)) D.k.m.name = n + '-6';
U.KYCKLINGAR.forEach((k, i) => k.m.name = 'kyckling-' + (i + 1)); HJUL.m.name = 'hjulet'; for (const [n, k] of Object.entries(IHAND)) k.m.name = n + '-i-tassen';
APPLEN.forEach(a => a.k.m.name = `applet-${a.rad}-${a.i + 1}`); KARNOR.forEach((c, i) => c.k.m.name = 'skrutt-' + (i + 1)); U.KYCK6.forEach((k, i) => k.m.name = 'kyckling6-' + (i + 1));
scen.traverse(o => { if (!o.isMesh || o.name || o.material?.map?.image?.src) return; const g = o.geometry.parameters || {};
  o.name = o.material?.map?.name || `utan-namn ${(g.width ?? 0).toFixed(2)}×${(g.height ?? 0).toFixed(2)}`; });
const VOL = f => /(glitter|glimt)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /(pop|swoosh|landa-mjuk)/.test(f) ? 0.7 : /spinn/.test(f) ? 1.1 : 1.0;
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT });
// fix 16 ("tuggljuden på 0,85 över Malin"): knaper och nom sänks när de hörs samtidigt som en replik (knaper 0,85 → 0,5, nom 0,5 → 0,3)
{ const MAL_I = RAD.flatMap(r => (r.malin || []).map(([n, o]) => [r.s + o - 0.1, r.s + o + RM.ROST[n - 1][1] + 0.1]));
  for (const c of window.LJUD) { const knap = /knaper-morot\//.test(c.fil), nom = /nom\/nom-2/.test(c.fil); if (!knap && !nom) continue;
    const d = knap ? 0.4 : 1.0; if (MAL_I.some(([a, b]) => c.t < b && c.t + d > a)) c.vol *= knap ? 0.5 / 0.85 : 0.6; } }
