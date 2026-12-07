// Prov (Sanna 2026-12-06): två saker ur en popup-boksång på YouTube, i vår bok (format/kritans-bok.md, "Från en annan popup-boksång").
// 1. Bladvändningen: korten fälls ner, markbladet vänds bakåt mot pärmen (baksidan är nästa uppslags himmel), det nya uppslaget
//    ligger under och fälls upp bakifrån och fram, kaninen skuttar in från kanten.
// 2. Vatten med djup: dammen speglar det som står bakom (three.js Reflector), vågor i sidled bryter spegelbilden, mörkare kant,
//    ljusare mitt och tunna glimtar som driver.
//   node produktion/three-rum/render.mjs produktion/three-rum/popupbok/vand-prov 1 3.8 4.9 5.6 6.4 7.2 9 11   (stillbilder)
//   node produktion/three-rum/render.mjs produktion/three-rum/popupbok/vand-prov --snabb
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { duk, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, lad, bredare, mark, kortmotor, vik, stall, PARM, figurKort, vink, mat,
  ljuset, djupskarpa, kamera, starta } from '/produktion/three-rum/popupbok/uppslag.js';

const RD = rader(await import('./rader.mjs')), { RAD, S, DURATION } = RD;
const SC = scenen(), { scen, cam } = SC;
const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/';
const BOK = 1.3, BR = 2.26 * BOK, DJ = 1.5 * BOK, ZB = -DJ / 2;   // markbladet: bredd, djup, bakkanten (där bladet vänds)

const [HIMMEL, KB, KF, KB_H, KF_H, MOLN1, MOLN2, MOLN3, SOL, TRAD1, TRAD2, TRAD_G, EK, VASS, DAMM, TULPAN, SVAMP] = await Promise.all([
  ...['himmel', 'kulle-bak', 'kulle-fram', 'kulle-bak-host', 'kulle-fram-host', 'moln-stor', 'moln-mellan', 'moln-liten', 'sol-bok',
    'trad-var-1', 'trad-var-2', 'trad-gult', 'ek-gron'].map(n => P + n + '.png'),
  B + 'dammen-saker/vass.png', B + 'dammen-saker/damm.png', P + 'tulpan-rod.png', P + 'svampklase.png'].map(lad));

skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
const { insida, satt } = await skapaBok(scen, { farg: '#3FA7A0', figur: await bild(P + 'sol-bok.png'), doodles: true, oppna: PARM, storlek: BOK });
satt(PARM[1]);   // boken är redan öppen i provet
const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.42, 0.16], paSkuggsida: true, mjuk: true });

// ---- himlen på pärmen (uppslag A) ----
pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
pa(SOL, 0.5, 0.55, 1.05);
[[MOLN1, 0.22, -0.66, 0.9], [MOLN2, 0.16, -0.2, 1.08], [MOLN3, 0.13, 0.95, 0.85]].forEach(([m, h, x, y], i) => pa(m, h, x, y, 0.016 + 0.006 * i));

// ---- bladet böjs (Sanna 2026-12-06 "bend from the front right corner first like in the reference, not a stiff page"):
// höger sida leder (LEDA), och framkanten kröks upp före gångjärnet (KROK, mest mitt i vändningen). Varje kolumn x är en båge:
// vinkeln växer med avståndet s från bakkanten, högst rakt upp, så bladet går aldrig bakom pärmen. Ytorna (marken, dammen,
// himlen på baksidan) böjs punkt för punkt; nedfällda kort och kaninen får böjbara kopior (kopia()).
const NS = 24, LEDA = 0.5, KROK = 1.2;
function kolumn(x, u) {   // [höjd, z från bakkanten, vinkel] för s = 0 … DJ i NS steg
  const ux = k01(u * (1 + LEDA) - LEDA * (BR / 2 - x) / BR), f0 = Math.PI / 2 * mjuk(ux), c = KROK * Math.sin(Math.PI * ux), ds = DJ / NS, K = [[0, 0, f0]];
  let y = 0, z = 0;
  for (let j = 1; j <= NS; j++) { const fa = Math.min(f0 + c * (j - 0.5) * ds, Math.PI / 2); y += Math.sin(fa) * ds; z += Math.cos(fa) * ds; K.push([y, z, Math.min(f0 + c * j * ds, Math.PI / 2)]); }
  return K;
}
let KOL = new Map(), KOL_U = -1;
function vid(x, s, u) {
  if (u !== KOL_U) { KOL = new Map(); KOL_U = u; }
  const key = Math.round(x * 200); let K = KOL.get(key); if (!K) KOL.set(key, K = kolumn(key / 200, u));
  const j = Math.max(0, Math.min(NS - 1e-6, s / (DJ / NS))), a = Math.floor(j), f = j - a;
  return K[a].map((v, i) => lerp(v, K[a + 1][i], f));
}
function bojbar(m) {   // en platt yta i världens koordinater, med vilolägets punkter sparade
  m.updateMatrix(); m.geometry.applyMatrix4(m.matrix); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.updateMatrix();
  m.userData.vila = m.geometry.attributes.position.array.slice(); return m;
}
function boj(m, u) {
  const p = m.geometry.attributes.position, r = m.userData.vila;
  for (let i = 0; i < p.count; i++) { const x = r[3 * i], h = r[3 * i + 1] - SIDA, [y, z, f] = vid(x, r[3 * i + 2] - ZB, u);
    p.setXYZ(i, x, SIDA + y + h * Math.cos(f), ZB + z - h * Math.sin(f)); }   // h längs bladets normal
  p.needsUpdate = true; m.geometry.computeVertexNormals(); m.geometry.computeBoundingSphere();
}
// Ett nedfällt kort på bladet böjs med det: en kopia med fler rader i nedfällt läge (framsidan och den vita baksidan delar ytan).
// Ett stelt kort stack ut genom himlen när bladet kröktes (stillbilderna 2026-12-06).
const KOPIOR = [];
function kopia(m, [x, y, z], g0) {
  g0.computeBoundingBox(); const b = g0.boundingBox, g = new THREE.PlaneGeometry(b.max.x - b.min.x, b.max.y - b.min.y, Math.max(2, Math.ceil((b.max.x - b.min.x) / 0.08)), 14);   // tätt i sidled också: kullarna är lika breda som bladet
  g.translate((b.max.x + b.min.x) / 2, (b.max.y + b.min.y) / 2, 0).applyMatrix4(new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)));
  const ms = [m, ...m.children.filter(c => c.isMesh)].map(o => { const k = new THREE.Mesh(g, o.material); k.visible = false; scen.add(k); return k; });
  ms[0].userData.vila = g.attributes.position.array.slice(); KOPIOR.push(ms); return ms;
}
// Tryckt baksida (Sanna 2026-12-07, ur förlagan): ett nedfällt kort visar sin bild svagt, som ett tryck på papperet, i stället för
// vitt papper. Vänd upp och ner, så att trycket står rätt sett från kameran när kortet ligger nedfällt framåt.
function tryck(src, ut = duk(src.width, src.height)) {
  const x = ut.getContext('2d'); x.save(); x.clearRect(0, 0, ut.width, ut.height);   // ingen vändning: kortet fälls framåt, bildens topp ligger mot oss och reser sig först (Sanna 2026-12-07)
  x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#F4ECDD'; x.fillRect(0, 0, ut.width, ut.height);
  x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.5; x.drawImage(src, 0, 0); x.restore(); return ut;
}
const tryckMat = map => mat(tex(tryck(map.image)), { alphaTest: 0.5, alphaToCoverage: true, side: THREE.BackSide });
const tryckt = k => { k.m.children.find(c => c.isMesh).material = tryckMat(k.m.material.map); return k; };
// Blad A ligger lite högre (1 mm i boken), så att B:s nedfällda, tryckta kort (högst ca 0,009) ligger under det tills bladet lyfter
const A_Y = 0.011, lyft = k => { k.y += A_Y; k.m.position.y += A_Y; return k; };
const iBladet = k => { tryckt(lyft(k)); kopia(k.m, [k.x, k.y + k.hog, k.z], k.m.geometry); return k; };

// uppslag A: dammen, vassen, två träd, kullarna. Allt ligger på bladet
const MARK_A = bojbar(platt(tex(mark('#6CC04A', '#8ED46A', '#56A83A')), BR, 0, 0, DJ, SIDA + A_Y));
const DAMM_W = 1.1, DAMM_D = 0.5, DAMM_Z = 0.24;
const DAMM_A = bojbar(platt(DAMM, DAMM_W, 0, DAMM_Z, DAMM_D, SIDA + A_Y + 0.0004));
const A = [kort(bredare(KB, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KF, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47),
  kort(TRAD1, 0.62, -1.05, -0.3), kort(TRAD2, 0.56, 1.0, -0.25), kort(VASS, 0.2, -0.5, 0.08), kort(VASS, 0.17, 0.52, 0.12)];
// Varje nedfällt kort på sin egen höjd: lika höga kort som ligger över varandra flimrade (Sanna 2026-12-07 "flickery and odd").
// Det främsta fälls först och ligger underst, kortet längst bak ligger överst (som FALL.upp i uppslag.js)
[...A].sort((p, q) => q.z - p.z).forEach((k, i) => k.hog = 0.002 + 0.0012 * i);
A.forEach(iBladet);

// vattnet: en spegel i dammens form. Vågor i sidled bryter spegelbilden, kanten mörkare, mitten ljusare, glimtar som driver
const VATTEN = new Reflector(new THREE.PlaneGeometry(DAMM_W, DAMM_D), { textureWidth: 1024, textureHeight: 512, clipBias: 0.002, shader: {
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, mask: { value: DAMM }, tid: { value: 0 } },
  vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec2 vUv2;
    void main() { vUv = textureMatrix * vec4(position, 1.0); vUv2 = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform sampler2D mask; uniform float tid; varying vec4 vUv; varying vec2 vUv2;
    void main() {
      vec4 m = texture2D(mask, vUv2); if (m.a < 0.5) discard;
      vec4 p = vUv; p.x += (0.006 * sin(vUv2.y * 70.0 + tid * 1.5) + 0.003 * sin(vUv2.y * 23.0 - tid * 0.9)) * p.w;   // vågor i sidled
      vec3 spegel = texture2DProj(tDiffuse, p).rgb * vec3(0.82, 0.93, 1.02);
      float r = length((vUv2 - 0.5) * vec2(2.0, 2.0));
      vec3 c = mix(m.rgb, spegel, 0.55 * (1.0 - smoothstep(0.6, 0.95, r)));   // spegelbilden svagare mot kanten
      c *= mix(1.06, 0.84, smoothstep(0.35, 0.98, r));                         // ljusare mitt, mörkare kant
      float g = sin(vUv2.x * 48.0 + tid * 0.5 + 3.0 * sin(vUv2.y * 9.0)) * sin(vUv2.y * 30.0 - tid * 0.35);
      c = mix(c, vec3(1.0), 0.75 * smoothstep(0.93, 0.99, g) * (1.0 - smoothstep(0.55, 0.85, r)));   // glimtar
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }` } });
VATTEN.rotation.x = -Math.PI / 2; VATTEN.position.set(0, SIDA + A_Y + 0.0008, DAMM_Z); scen.add(VATTEN);   // släcks när bladet börjar vändas

// bladets baksida: nästa uppslags himmel med molnen målade i (vänd nedåt när bladet ligger, mot kameran när det står)
const HIMMEL_B = (() => { const W = 1024, H = Math.round(W * DJ / BR), c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.drawImage(HIMMEL.image, 0, 0, W, H);
  for (const [m, h, cx, cy] of [[MOLN1, 0.22, 0.55, -0.05], [MOLN2, 0.16, -0.7, 0.05], [MOLN3, 0.13, -0.05, 0.12]]) {   // som förut: mitt, x och höjd i världen
    const hp = h / DJ * H, wp = hp * m.image.width / m.image.height; x.drawImage(m.image, (cx / BR + 0.5) * W - wp / 2, (0.5 - cy / DJ) * H - hp / 2, wp, hp); }
  const g = new THREE.PlaneGeometry(BR, DJ, 32, NS); g.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex(c), color: '#F2EDE4' })); m.position.set(0, SIDA - 0.0008, ZB + DJ / 2); scen.add(m); return bojbar(m); })();

// uppslag B: ligger under bladet, en gulare äng i skogen med höstkullar, träd, tulpaner och svampar
platt(tex(mark('#9CC650', '#B8D873', '#7FA83C')), BR, 0, 0, DJ, SIDA + 0.0004);
const BU = [kort(bredare(KB_H, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KF_H, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47),
  kort(TRAD_G, 0.6, -0.95, -0.3), kort(EK, 0.66, 1.02, -0.32), kort(TULPAN, 0.16, -0.42, 0.3), kort(TULPAN, 0.13, -0.28, 0.38), kort(SVAMP, 0.13, 0.62, 0.34)].map(tryckt);
[...BU].sort((p, q) => q.z - p.z).forEach((k, i) => k.hog = 0.002 + 0.0012 * i);   // samma på B: längst bak överst

// ---- kaninen ----
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER || 947, G = L.figur(512, FOT, 1, $('figurer'));
const FK = await figurKort(scen, cam, L, G, { fot: FOT, topp: 31, hojd: 0.34 }), { m: figur, BL } = FK;
L.rita(G, L.NEUTRAL, L.POSE0);
ljuset(scen);
const DOF = djupskarpa(SC);

// ---- tiderna ----
const T3 = S('03'), T4 = S('04');
const NER = [T3, 0.3], VAND = [T3 + 0.8, T3 + 1.95], UPP_B = [T3 + 2.2, 0.6];   // alla kort ligger platt innan bladet lyfter   // korten ner (start, spann), bladet, B upp (start, spann)
const A_FRAM = [...A].sort((p, q) => q.z - p.z), B_BAK = [...BU].sort((p, q) => p.z - q.z);
A_FRAM.forEach((k, i) => k.ner = NER[0] + 0.1 + i * NER[1] / (A.length - 1));
B_BAK.forEach((k, i) => k.upp = UPP_B[0] + i * UPP_B[1] / (BU.length - 1));
// kaninen går in från kanten med riggens steg (som 064): fasen ur vägen, jämnt antal steg, mjuk start och stopp (Sanna 2026-12-07)
const GA = [T4 + 0.5, T4 + 2.8], GX = [0.5, 0], FIG_A = [0.05, -0.12], FIG_B_Z = 0.12;
const VINK = [T4 + 3.1, 2.0], FIG_UPP = UPP_B[0] + UPP_B[1];   // kaninen fälls upp på B sist, som korten, och går sedan inom bild
const gaM = t => { const u = k01((t - GA[0]) / (GA[1] - GA[0])); return 0.15 * u + 0.85 * mjuk(u); };
const GA_N = 2 * Math.max(2, Math.round(Math.abs(GX[1] - GX[0]) / 0.16));
const FIG_TRYCK = duk(figur.material.map.image.width, figur.material.map.image.height), FIG_TRYCK_T = tex(FIG_TRYCK);
figur.children.find(c => c.isMesh).material = mat(FIG_TRYCK_T, { alphaTest: 0.5, alphaToCoverage: true, side: THREE.BackSide });
const FY_B = FK.y; FK.y += A_Y; FK.hog = 0.0015;   // kaninen fälls först och ligger under korten, över dammen
kopia(figur, [FIG_A[0], FK.y + FK.hog, FIG_A[1]], figur.geometry);   // kaninen nedfälld på blad A

function figurPos(t) {
  if (t < VAND[0]) return [...FIG_A, 1 - mjuk((t - NER[0]) / 0.35)];   // står vid dammen, fälls ner först
  return [lerp(GX[0], GX[1], gaM(t)), FIG_B_Z, reser((t - FIG_UPP) / 0.45)];
}
function figuren(t) {
  const B_ = n => L.blanda('neutral', n, 1);
  let f = B_('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  if (t > GA[0] - 0.3 && t < GA[1] + 0.3) {   // gången som 064:s gang(): steg och riktning tonas in och ut, blicken 0,2 s före
    const kant = Math.min(t - GA[0], GA[1] - t), rs = Math.sign(GX[1] - GX[0]);
    const [, gp] = L.steg(GA_N * gaM(t) / 2.4, mjuk((kant - 0.2) / 0.3), 0.8 * rs * mjuk((kant - 0.1) / 0.5));
    f = { ...f, titt: [9 * rs * mjuk((kant + 0.2) / 0.3), 2] }; p = L.blandaPose(p, gp, mjuk((kant + 0.2) / 0.3));
    p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  }
  { const tl = t - VINK[0];   // vinkar lågt (86–96°; 106° visade roten): armen börjar bakom kroppen, roten syns aldrig (Sanna 2026-12-07)
    if (tl > 0 && tl < VINK[1]) { const upp = mjuk(Math.min(tl / 0.4, (VINK[1] - tl) / 0.4)), sv = Math.sin(2 * Math.PI * 1.3 * tl);
      p = { ...p, armar: [p.armar[0] + upp * (91 + 5 * sv), p.armar[1]], fram: [0, p.fram?.[1] || 0], gom: [(p.gom?.[0] || 0) + 0.18 * upp, p.gom?.[1] || 0], luta: (p.luta || 0) + upp * (1.5 + 1.2 * sv) }; } }   // gom: axeln 36 px in bakom kroppen, armens runda rotände syns inte
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);   // andas
  return [BL(f, t), p];
}

// ---- en bildruta ----
async function bildruta(t) {
  for (const k of A) stall(k, 1 - mjuk((t - k.ner) / 0.35));
  const v = k01((t - VAND[0]) / (VAND[1] - VAND[0]));   // kolumn() mjukar själv
  for (const m of [MARK_A, DAMM_A, HIMMEL_B]) boj(m, v);
  const vands = t >= VAND[0] && v < 1;   // under vändningen syns de böjda kopiorna i stället för korten
  for (const ms of KOPIOR) { if (vands) boj(ms[0], v); for (const k of ms) k.visible = vands; }
  for (const k of A) k.m.visible = t < VAND[0];
  for (const m of [MARK_A, DAMM_A]) m.visible = v < 1;   // när bladet står mot pärmen är det nästa himmel
  HIMMEL_B.visible = v > 0;
  VATTEN.visible = t < VAND[0]; VATTEN.material.uniforms.tid.value = t;
  for (const k of BU) stall(k, reser((t - k.upp) / 0.45));   // ligger tryckta under blad A tills bladet lyfter, fälls sedan upp
  const [x, z, e] = figurPos(t);
  FK.y = t < VAND[0] ? FY_B + A_Y : FY_B; figur.position.set(x, FK.y, z); vik(FK, e);   // på B ligger hon tryckt under blad A tills det lyfter
  L.rita(G, ...figuren(t)); await FK.textur(t);
  if (t < VAND[1] && (t < NER[0] + 0.45 || !FIG_TRYCK.klar)) { tryck(figur.material.map.image, FIG_TRYCK); FIG_TRYCK.klar = t >= NER[0] + 0.45; FIG_TRYCK_T.needsUpdate = true; }   // trycket fryses när kaninen ligger (riggens boil flimrade i det)
  DOF.fokus(KAM.aktiv(t));
  scen.updateMatrixWorld(true);
  $('ov').innerHTML = '';
  DOF.komp.render();
}

// ---- kameran: dammen nära, ut till hela uppslaget (bordet syns i kanten, som i förlagan), in till kaninen på B ----
const VY = {
  damm: () => [v3(0.05, 0.42, DAMM_Z + 1.15), v3(0, 0.1, DAMM_Z - 0.12), 30],
  helhet: () => [v3(0, 1.35, 2.75), v3(0, 0.32, -0.25), 32],
  halv: g => [g.clone().add(v3(0.06, 0.32, 0.9)), g.clone().add(v3(0, 0.17, 0)), 30],
};
const KAM = kamera(cam, VY, { blur: n => n === 'helhet' ? 0.003 : 0.006 }), { vy, glid } = KAM;
vy(0, 'damm');
glid(S('02'), 1.0, 'helhet');
glid(UPP_B[0] - 0.1, 2.9, 'halv', v3((GX[0] + GX[1]) / 2, SIDA, FIG_B_Z));
glid(GA[1] - 0.9, 1.4, 'halv', v3(GX[1], SIDA, FIG_B_Z));   // följer med henne in till mitten när hon stannar   // kameran glider in medan korten fälls upp (Sanna 2026-12-07)

const VOL = f => /prassel/.test(f) ? 0.9 : /(pop|hopp-mjuk|landa-mjuk)/.test(f) ? 0.7 : 1.0;
starta(RD, KAM.plan(DURATION), bildruta, { rost: 'ingen', vol: VOL, matta: ['skogsljud/skogsljud-1', 0.3], RIT: [] });
