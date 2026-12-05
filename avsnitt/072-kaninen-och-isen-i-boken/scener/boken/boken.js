// 072 Kaninen och isen i boken, grind 6: hela avsnittet i pop-up-boken. Raderna och tiderna ur storyboard/rader.mjs, uppslaget ur storyboard/uppslaget.js.
// Kaninen är sin v2-rigg med 064:s pannband och skridskorna i benens lager; fågeln är 064:s lilla röda fågel (043:s fagel.js) med små skridskor i kod.
// Feedback 2026-12-05: fågeln i stället för ankungen (sitter i trädet från introt), granar, riktiga skär på skridskorna, dyket i drivan, hopp och fall på rad 34, fler närbilder.
// Glidturerna följer en ellips i isen, så att spåren blir ringen (rad 33). Kritan ritar två gånger genom verktyg/kritan-ritar.js.
import * as THREE from 'three';
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, v3, rader, scenen, kontur, ruta, bild, lad, vik, stall, PARM, SLUTET, fallning, figurKort, vink, kritan, ljuset, djupskarpa, kamera,
  starta, renaOgon, mjuk, bump, lerp, dataUrl, djup } from '/produktion/three-rum/popupbok/uppslag.js';
import { FH, SKRIDSKOR, SKRPOS, SKRH, ANKSKRPOS, ANKSKRH, DRIVA, byggUppslaget } from '../../storyboard/uppslaget.js';
import { sittplats } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';

const RD = rader(await import('../../storyboard/rader.mjs')), { RAD, S, LN, DURATION, rad, ROSTMAPP, MATTA, ORD } = RD;
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
const { satt, insida, kort, BAK, MOLNEN, TRAD, EK, STEN, GRANAR, SAKER, DRIVA_BAK, DRIVA_FRAM, DRIVA_LITEN, SKRKORT, ANKSKRKORT, ISEN, KSKUGGA } = U;
const VY = { ...U.VY };
const RR = id => RAD.find(r => r.id === id), s = S;
const m = id => { const r = RR(id); return r.s + (r.malin.length ? r.malin[0][1] : 0.25); };   // när Malin börjar (tysta rader: 0,25 s in)
const ln = id => { const r = RR(id); return r.malin.length ? LN(r.malin[0][0]) : 0; };
const sv = id => m(id) + ln(id) + 0.2;                                                            // svaret: 0,2 s efter repliken
const e5 = u => (u = Math.max(0, Math.min(1, u)), u * u * u * (u * (u * 6 - 15) + 10));
const e = (t, a, b) => e5((t - a) / (b - a)), gate = (t, a, b, k = 0.28) => bump(a, b, t, k);
const k01 = u => Math.max(0, Math.min(1, u));

// ---- ringen: spåren i isen ligger på en ellips (mitt, halvaxlar). θ 90° = främre kanten, 180° = vänstra änden, 270° = bortre ----
const RC = [-0.05, 0.12], RA = 0.70, RB = 0.30;
const pa = th => { const a = th * Math.PI / 180; return [RC[0] + RA * Math.cos(a), RC[1] + RB * Math.sin(a)]; };
const IS_Y = SIDA + 0.001;   // isens yta

// ---- kaninen: riggen, pannbandet, skridskorna i benen, snö på öronen ----
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER || 947, G = L.figur(512, FOT, 1, $('figurer'));
const A = L.ARMROR, E = FH / (FOT - 31), LYFT = 37 * E;   // skenan når 37 px under foten
G.querySelector('.mage').insertAdjacentHTML('afterend', '<image href="/avsnitt/039-kaninen-aker-pulka/klader-lager/pannband.png" width="1024" height="1024"/>');
const SNO_HUV = '<image class="sno-huvud" href="/assets/rekvisita/snotuss/cut/snotuss.png" width="1024" height="1024" transform="translate(438 132) scale(0.15)" display="none"/>';
G.querySelector('.mage').insertAdjacentHTML('afterend', SNO_HUV);
for (const img of [...G.querySelectorAll('image.leg-l,image.leg-r,image.ear-l,image.ear-r')]) {
  const cl = img.getAttribute('class'), g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', cl); img.setAttribute('class', 'del-bild'); img.replaceWith(g); g.appendChild(img);
  if (cl.startsWith('leg')) g.insertAdjacentHTML('beforeend', `<image class="skridsko" href="${SKRIDSKOR}${cl.slice(-1)}.png" width="1024" height="1024" display="none"/>`);
  else g.insertAdjacentHTML('beforeend', `<image class="sno-ora" href="/assets/rekvisita/snotuss/cut/snotuss.png" width="1024" height="1024" transform="translate(${cl === 'ear-l' ? 296 : 628} 14) scale(0.11)" display="none"/>`);
}
// de rosa vantarna från 066 på tassarna hela avsnittet (Sanna 2026-12-05: "två vantar"), som i 066
for (const img of [...G.querySelectorAll('image.arm-l,image.arm-l2,image.arm-r,image.arm-r2')]) {
  const cl = img.getAttribute('class'), n = cl.includes('arm-l') ? 'l' : 'r', g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', cl); img.setAttribute('class', 'vante-armbild'); img.replaceWith(g); g.appendChild(img);
  g.insertAdjacentHTML('beforeend', `<image class="vante-${n}" href="/assets/rekvisita/tumvantar-rosa/cut/tumvante-rosa-${n === 'r' ? 1 : 2}.png" width="448" height="685" transform="translate(${L.HAND[n][0]} ${L.HAND[n][1]}) rotate(${n === 'r' ? 135 : -135}) scale(.26) translate(-224 -500)"/>`);
}
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 31, hojd: FH }), { m: kanin, BL, nick } = FIG;
const fig2varld = ([x, y]) => { kanin.updateMatrixWorld(true); return kanin.localToWorld(v3((x - 512) * E, (FOT - y) * E, 0.01)); };
L.rita(G, L.NEUTRAL, L.POSE0);
ljuset(scen, { himmel: ['#F4F8FF', '#C8D2DC', 2.3], sol: ['#FFF6EA', 2.0], hojd: 4.4 });   // som 064/066
cam.near = 0.25; cam.updateProjectionMatrix();
const DOF = djupskarpa(SC), OPPNA = s('02'), STANG = S('slut');
const FALL = fallning(satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const FAST = FALL.upp([...BAK, ...GRANAR, ...SAKER, TRAD, EK, STEN, DRIVA_LITEN, DRIVA_BAK, DRIVA_FRAM]);

// ---- fågeln: 064:s lilla röda fågel (043:s fagel.js: kroppen är urklippet, vingen, näbben, benen och ögat i kod), i stället för
// ankungen (Sanna 2026-12-05: "duckling arent in snow in winter"). Fötterna i (400, 689) i kroppens ruta, näbben åt höger. Små skridskor i kod på fötterna.
const FB = { x: -150, y: -330, w: 1100, h: 1100 }, FPX = 660, BH = 0.11, BE = BH / 689, ALYFT = 59 * BE;   // skenan når 30 px under fötterna
const fc = duk(FPX, FPX), ftex = tex(fc), fgeo = new THREE.PlaneGeometry(FB.w * BE, FB.h * BE);
fgeo.translate((FB.x + FB.w / 2 - 400) * BE, (689 - (FB.y + FB.h / 2)) * BE, 0);   // origo i fötterna
const anka = new THREE.Mesh(fgeo, new THREE.MeshLambertMaterial({ map: ftex, emissiveMap: ftex, emissive: new THREE.Color(0.2, 0.2, 0.2), alphaTest: 0.5, side: THREE.DoubleSide }));
anka.castShadow = anka.receiveShadow = true; anka.customDepthMaterial = djup(ftex); scen.add(anka);
const ANK = { m: anka, x: 0, y: SIDA, z: 0, h: BH, hog: 0.002 };
const askugga = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.024), KSKUGGA); askugga.rotation.x = -Math.PI / 2; askugga.renderOrder = 1; scen.add(askugga);
const FURL = await dataUrl('/assets/rekvisita/smafaglar/cut/fagel-kropp-rod-kod.png');
// en liten skridsko på en fot (foten i (x, 678)): röd känga, vit ludd vid ankeln, skena med krull vid tån (åt höger)
const liten = x => `<g transform="translate(${x} 678) scale(1.7) translate(${-x} -678)"><path d="M${x - 30} 690 L${x - 30} 640 Q${x - 30} 626 ${x - 16} 626 L${x + 16} 626 Q${x + 30} 626 ${x + 30} 646 L${x + 38} 690 Z" fill="#D23A2E" stroke="#962420" stroke-width="6" stroke-linejoin="round"/>
  <rect x="${x - 36}" y="616" width="70" height="20" rx="10" fill="#F6F1E8"/>
  <path d="M${x - 14} 690 V710 M${x + 22} 690 V710" stroke="#8C98AA" stroke-width="8" stroke-linecap="round"/>
  <path d="M${x - 42} 714 H${x + 44} Q${x + 62} 714 ${x + 58} 698" fill="none" stroke="#7F8A9C" stroke-width="12" stroke-linecap="round"/></g>`;
const fimg = new Image(); let fnyckel = '';
async function ritaAnka(p) {   // ritar om bara när läget ändras
  const q = { t: p.flax > 0.01 ? +p.t.toFixed(3) : 0, flax: +p.flax.toFixed(2), oppen: +p.oppen.toFixed(2), blink: p.blink, ben: +p.ben.toFixed(2), skr: p.skr }, n = JSON.stringify(q);
  if (n === fnyckel) return; fnyckel = n;
  const sk = [412, 506].slice(0, q.skr).map(liten).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FB.x} ${FB.y} ${FB.w} ${FB.h}" width="${FPX}" height="${FPX}"><defs><filter id="k" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="10" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="v"/><feMerge><feMergeNode in="v"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${window.fagelSvg('rod', { ...q, href: FURL })}<g filter="url(#k)">${sk}</g></svg>`;
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); fimg.src = url; await fimg.decode(); URL.revokeObjectURL(url);
  const x = fc.getContext('2d'); x.clearRect(0, 0, FPX, FPX); x.drawImage(fimg, 0, 0, FPX, FPX); ftex.needsUpdate = true;
}
FALL.ner([...FAST, FIG, ANK]); FIG.upp = s('04') - 0.25;

// ---- kritans två teckningar: skridskoparet (konturerna l + r i riggens 1024-ruta) och samma par litet bredvid ankungen ----
const KR = kritan(cam);
const SKR_I = duk(1024, 1024); for (const n of ['l', 'r']) SKR_I.getContext('2d').drawImage(await bild(SKRIDSKOR + n + '.png'), 0, 0);
const SKR_R = ruta(SKR_I), SKR_HREF = SKR_I.toDataURL();
const [KL, KRR] = await Promise.all(['l', 'r'].map(n => kontur(SKRIDSKOR + n + '-kontur.json')));
const SKR_DRAG = [KL[0], KRR[0], ...KL.slice(1), ...KRR.slice(1)];   // konturerna först, sedan detaljstrecken
// de färdiga skridskorna som två kort (hela 1024-rutan, så att de ligger exakt på parets kort) som poppar av ett i taget
const SKRTEX = await Promise.all(['l', 'r'].map(async n => tex(await bild(SKRIDSKOR + n + '.png'))));   // hela 1024-rutan (lad beskär)
const halvor = (h, [x, z]) => { const H = h * 1024 / SKR_R.h, dx = (512 - (SKR_R.ox + SKR_R.w / 2)) * H / 1024, dy = (1024 - (SKR_R.oy + SKR_R.h)) * H / 1024;
  return SKRTEX.map(tx => { const k = kort(tx, H, x, z + 0.002, { dx, y: SIDA - dy, flik: false }); k.m.visible = false; return k; }); };
const SKR2 = halvor(SKRH, SKRPOS), ANKSKR2 = halvor(ANKSKRH, ANKSKRPOS);
SKRKORT.m.visible = ANKSKRKORT.m.visible = false; SKRKORT.flik.visible = ANKSKRKORT.flik.visible = false;
const TECK = {};
for (const [namn, a, b, K, vanta] of [['skr', '11', '13', SKRKORT, [-200, -60]], ['ankskr', '29b', '29c', ANKSKRKORT, [190, -70]]]) {
  const f0 = m(b) - 1.05, rit0 = s(a) + 0.55, rit1 = a === '11' ? m('12') + ln('12') - 0.2 : m(a) + ln(a) - 0.2;
  TECK[namn] = { fyll: [f0, f0 + 0.65], K };
  KR.teckning(namn, SKR_HREF, SKR_DRAG, SKR_R, K.m, { in: [s(a), s(a) + 0.4], rit: [rit0, rit1], vanta: [rit1 + 0.1, f0], ut: [f0 + 0.7, f0 + 1.4] }, TECK[namn].fyll, vanta);
}
// när skridskorna kommer på fötterna (rad 15: vänster, höger; rad 29c: ankungens)
const PA = { l: m('15b') + ORD.en15b - 0.05, r: m('15b') + ORD.tva15b - 0.05 }, APA = [m('29e') + ORD.en29e - 0.05, m('29e') + ORD.tva29e - 0.05];   // på "en" och "två"

// ---- kaninens väg: skutt in, halkar, glidturer längs ellipsen, in i drivan ----
const P0 = [-1.32, 0.44], KANT = [-1.02, 0.38], ISV = pa(150), DRIVAN = [DRIVA.x - 0.01, DRIVA.z + 0.03], FRAMD = [0.84, 0.42], IN25 = pa(28);
const HOPP4 = [0, 1, 2].map(i => s('04') + 0.1 + 0.45 * i);
const RES = { gl: s('06') + 0.35, duns: s('06') + 1.05 };
const UPP = s('09') + 0.1;
// glidturer: [start, stopp, θ0, θ1]. Farten kommer ur skären (Sanna 2026-12-05 "improve skating animation"): varje skär knuffar på,
// isen bromsar lite, och glidningen stannar mjukt på "stopp". Den första skjuter på fem gånger och går sedan för fort (nedför) in i drivan.
const GL = [
  { a: s('16') + 1.3, b: s('18') + 0.25, t0: 150, t1: 18, drivan: true, fr: 0.05, lut: [s('17'), 0.5], push: [0, 0.85, 1.65, 2.35, 3.0] },
  { a: s('25') + 1.6, b: m('25') + ORD.stopp25, t0: 28, t1: 110 },
  { a: s('30') + 0.2, b: m('30') + ORD.stopp30, t0: 110, t1: 190 },
  { a: s('32') + 0.2, b: m('32') + ORD.stopp32, t0: 190, t1: 255 },
];
for (const g of GL) g.push = (g.push || [0, 0.55]).map(o => g.a + o);   // "glid, glid": två skär, sedan glider den till stoppet
function fartTabell(g) {
  const N = 300, dt = (g.b - g.a) / N, ut = [0]; let v = 0, s = 0;
  for (let i = 1; i <= N; i++) { const t = g.a + i * dt;
    for (const tp of g.push) { const u = (t - tp) / 0.32; if (u > 0 && u < 1) v += 2.6 * Math.sin(Math.PI * u) * dt; }
    v -= v * (g.fr ?? 0.6) * dt; if (g.lut && t > g.lut[0]) v += g.lut[1] * dt;
    s += v * (g.drivan ? 1 : 1 - e5((t - (g.b - 0.6)) / 0.6)) * dt; ut.push(s); }
  return ut.map(x => x / s);
}
for (const g of GL) g.tab = fartTabell(g);
const STOPP = GL.slice(1).map(g => g.b);
const glidU = (g, t) => { const T = g.tab, u = k01((t - g.a) / (g.b - g.a)) * (T.length - 1), i = Math.floor(u); return i >= T.length - 1 ? 1 : lerp(T[i], T[i + 1], u - i); };
const DRIVTID = [GL[0].b, s('18') + 0.45];   // från ringen rakt in i drivan
const UR = [s('19') + 0.25, s('19') + 0.75], UT = [s('19') + 0.8, s('19') + 1.5];   // reser sig ur drivan, kliver fram
const STEG25 = [s('25') + 0.1, s('25') + 0.95];
// rad 34: hoppar glatt, landar, fötterna glider och den dimper ner på rumpan, fnissar, reser sig (Sanna 2026-12-05 "maybe bunny do a hop and fall for some drama")
const H34 = s('34') + 0.35, LAND34 = H34 + 0.45, DUNS34 = s('34') + 1.4, UPP34 = [s('34') + 3.4, s('34') + 4.4];
const sitt34 = t => e(t, DUNS34 - 0.15, DUNS34) * (1 - e(t, UPP34[0], UPP34[0] + 0.7));
function kaninPos(t) {
  let x = P0[0], z = P0[1], y = 0;
  const hopp = (a, d, h) => { const u = (t - a) / d; if (u > 0 && u < 1) y += h * Math.sin(Math.PI * u); };
  // rad 4: tre skutt in till kanten
  if (t >= HOPP4[0]) { const i = Math.min(2, Math.floor((t - HOPP4[0]) / 0.45)), w = k01((t - HOPP4[i]) / 0.4), u = (i + e5(w)) / 3; x = lerp(P0[0], KANT[0], u); z = lerp(P0[1], KANT[1], u); hopp(HOPP4[i], 0.4, 0.05); }
  // rad 6: foten på isen, glider ut och halkar
  if (t >= RES.gl - 0.15) { const u = e(t, RES.gl - 0.15, RES.duns); x = lerp(KANT[0], ISV[0], u); z = lerp(KANT[1], ISV[1], u); hopp(RES.gl - 0.15, 0.3, 0.018); }   // över iskanten
  const glid = g => { if (t >= g.a) { const [px, pz] = pa(lerp(g.t0, g.t1, glidU(g, t))); x = px; z = pz; } };
  glid(GL[0]);
  if (t >= DRIVTID[0] && t < UT[1] + 0.01) { const st = pa(GL[0].t1), u = k01((t - DRIVTID[0]) / (DRIVTID[1] - DRIVTID[0])); x = lerp(st[0], DRIVAN[0], u); z = lerp(st[1], DRIVAN[1], u); hopp(DRIVTID[0] + 0.05, 0.15, 0.012); hopp(DRIVTID[1] - 0.24, 0.3, 0.03); }   // ett litet lyft över drivans kant, sedan dyket
  if (t >= UT[0] && t < STEG25[1] + 0.01) { const u = e(t, UT[0], UT[1]); x = lerp(DRIVAN[0], FRAMD[0], u); z = lerp(DRIVAN[1], FRAMD[1], u); hopp(UT[0], UT[1] - UT[0], 0.06); }
  if (t >= STEG25[0] && t < GL[1].a) { const u = e(t, ...STEG25); x = lerp(FRAMD[0], IN25[0], u); z = lerp(FRAMD[1], IN25[1], u); hopp(STEG25[0] + 0.3, 0.32, 0.02); }   // över iskanten
  GL.slice(1).forEach(glid);
  // rad 34: skuttet och halkningen framåt
  hopp(H34, 0.45, 0.06); if (t >= LAND34) x += 0.05 * e(t, LAND34, DUNS34 + 0.2);
  // i drivan: bakom drivans främre halva, bara öronspetsarna syns
  const ner = e(t, DRIVTID[1] - 0.05, DRIVTID[1] + 0.15) * (1 - e(t, ...UR));
  y -= FH * 0.64 * ner;
  const pa_ = skr(t);
  return v3(x, IS_Y + y + LYFT * (pa_.l || pa_.r ? 1 - sitt34(t) : 0), z);
}
// skridskorna: 0/1 per fot (rad 15)
function skr(t) { return { l: t >= PA.l, r: t >= PA.r }; }
// glidningens riktning i x (för riktningsposen) och fart
function glidInfo(t) {
  for (const g of GL) if (t > g.a - 0.05 && t < (g.drivan ? DRIVTID[1] : g.b) + 0.05) {
    const p0 = kaninPos(t - 0.05), p1 = kaninPos(t + 0.05); return { dir: Math.sign(p1.x - p0.x), fart: Math.hypot(p1.x - p0.x, p1.z - p0.z) / 0.1, g };
  }
  return null;
}

// ---- spåren: vita kritstreck i isen bakom skenorna, ritade så långt glidningen har kommit. Tillsammans med ankungens blir de ringen ----
const SPARMAT = new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
function band(th0, th1, n = 96, w = 0.011) {
  const pos = [], idx = [];
  for (let i = 0; i < n; i++) { const th = lerp(th0, th1, i / (n - 1)), a = th * Math.PI / 180, [x, z] = pa(th);
    const nx = Math.cos(a) / RA, nz = Math.sin(a) / RB, l = Math.hypot(nx, nz), d = w / 2 * (1 + 0.15 * Math.sin(i * 1.7));
    pos.push(x + nx / l * d, 0, z + nz / l * d, x - nx / l * d, 0, z - nz / l * d); if (i) { const j = 2 * i; idx.push(j - 2, j - 1, j, j - 1, j + 1, j); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const me = new THREE.Mesh(g, SPARMAT); me.position.y = SIDA + 0.0016; me.renderOrder = 2; scen.add(me); me.n = n; return me;
}
const visaBand = (me, u) => { me.visible = u > 0.004; me.geometry.setDrawRange(0, Math.round(u * (me.n - 1)) * 6); };
const SPAR = GL.map(g => band(g.t0, g.t1));
const RING = band(0, 360, 256), RINGMAT = SPARMAT.clone(); RING.material = RINGMAT;
const RINGIN = [s('33') + 0.2, s('33') + 1.1];

// ---- fågelns väg: flyger in och sätter sig i trädet (rad 02, Sanna 2026-12-05 "maybe a little bird sitting in tree and flying in intro"),
// piper där (rad 26), lyfter i gisspausen, flyger en båge över dammen, landar på isen och halkar (rad 27), sedan längs bortre kanten åt höger ----
const AIS = [-0.80, -0.04], ALAND = [-0.88, -0.07];
const AGL = [
  { a: s('30') + 0.4, b: m('30') + ORD.stopp30 + 0.3, t0: 215, t1: 250, in: true },
  { a: s('31') + 0.1, b: s('31') + 1.2, t0: 250, t1: 290 },
  { a: s('32') + 0.3, b: m('32') + ORD.stopp32 + 0.15, t0: 290, t1: 340 },
];
const ASPAR = AGL.map(g => band(g.t0, g.t1, 64, 0.008));
const SP = sittplats(1, 1), TS = 0.74 / 1000, PERCH = v3(1.30 + (SP.x - 400) * TS, SIDA + (1000 - SP.y) * TS, -0.26 + 0.006);   // trädets gren (trädkortet otrimmat, 800 × 1000)
const INFLYG = [s('02') + 2.2, s('02') + 4.7], UTFLYG = [s('26') + 3.9, s('27') + 0.7], LAND = UTFLYG[1];
const C3 = pts => new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => v3(x, SIDA + y, z)));
const BANA_IN = C3([[-1.75, 0.80, -0.40], [-0.60, 0.74, -0.36], [0.55, 0.66, -0.32], [PERCH.x, PERCH.y - SIDA, PERCH.z]]);
const BANA_UT = C3([[PERCH.x, PERCH.y - SIDA, PERCH.z], [0.55, 0.42, -0.22], [-0.45, 0.40, -0.24], [-1.05, 0.22, -0.16], [ALAND[0], 0, ALAND[1]]]);
const AUPP = [s('29') + 0.3, s('29') + 1.4];
// fågeln vänder sig med ett litet skutt mot kaninen i helbilden över ringen (rad 33), som ankungen (Sanna 2026-12-04: "duck must be able to turn")
const AVAND = [s('33') + 0.8];
function ankLage(t) {
  const T = 2 * Math.PI, p = { t, flax: 0, oppen: 0, blink: ((t + 0.7) % 3.1) < 0.12 ? 1 : 0, ben: 0, skr: t >= APA[1] ? 2 : t >= APA[0] ? 1 : 0 };
  const pip = a => { p.oppen = Math.max(p.oppen, bump(a, a + 0.3, t, 0.08)); };
  const fl = (a, d, k) => { p.flax = Math.max(p.flax, k * bump(a, a + d, t, 0.12)); };
  let x, y, z, rot = 0, sx = 1, sy = 1, mark = false;
  const flyg = (C, [a, b]) => { const u = e5((t - a) / (b - a)), q = C.getPointAt(u), dx = C.getPointAt(Math.min(1, u + 0.005)).x - C.getPointAt(Math.max(0, u - 0.005)).x;
    x = q.x; z = q.z; y = q.y + 0.008 * Math.sin(t * 8) * Math.sin(Math.PI * u); sx = Math.tanh(dx * 220);
    p.flax = 1 - 0.6 * e(t, b - 0.35, b); p.ben = 1 - e(t, b - 0.4, b - 0.05); rot = -6 * Math.sin(Math.PI * u); };
  if (t < INFLYG[0]) return { x: 0, y: SIDA, z: 0, rot: 0, sx: 1, sy: 1, p, syns: false, mark };
  if (t < INFLYG[1]) flyg(BANA_IN, INFLYG);
  else if (t < UTFLYG[0]) {   // i trädet: sitter, blinkar, piper ibland och rättar till vingen
    x = PERCH.x; y = PERCH.y; z = PERCH.z; fl(INFLYG[1] - 0.05, 0.4, 0.5);
    for (const a of [INFLYG[1] + 0.1, s('26') + 0.2, s('26') + 0.55, s('26') + 3.5]) pip(a);
    for (const a of [s('26') + 0.2, s('26') + 3.5]) { const u = (t - a) / 0.3; if (u > 0 && u < 1) y += 0.01 * Math.sin(Math.PI * u); }
    fl(UTFLYG[0] - 0.3, 0.4, 0.6);
  } else if (t < LAND) flyg(BANA_UT, UTFLYG);
  else {   // på isen
    mark = true; const u = e(t, LAND, LAND + 0.45); x = lerp(ALAND[0], AIS[0], u); z = lerp(ALAND[1], AIS[1], u); y = SIDA;
    // halkar: fötterna glider fram, fågeln sätter sig på stjärten och flaxar för balansen (rad 27); reser sig på rad 29
    const sitt = e(t, LAND + 0.25, LAND + 0.45) * (1 - e(t, AUPP[1] - 0.3, AUPP[1]));
    rot += 24 * sitt; y -= 0.004 * sitt; fl(LAND - 0.05, 0.65, 0.8);
    { const g = gate(t, ...AUPP, 0.2), f = T * 2.6 * (t - AUPP[0]); if (g > 0) { rot += 9 * g * Math.sin(f * 1.3); x += 0.008 * g * Math.sin(f); p.flax = Math.max(p.flax, 0.7 * g); } }
    // skakar på sig (rad 28)
    { const a = sv('28') + 0.8, g = gate(t, a, a + 0.6, 0.12); rot += 7 * g * Math.sin((t - a) * 30); }
    // skridskorna poppar på, sedan två glada skutt med vingarna (29d)
    for (const h of APA) { const u = (t - h) / 0.3; if (u > 0 && u < 1) y += 0.012 * Math.sin(Math.PI * u); }
    { const a = s('29d') + 0.2; for (const h of [a, a + 0.55]) { const u = (t - h) / 0.42; if (u > 0 && u < 1) { y += 0.025 * Math.sin(Math.PI * u); sy += 0.06 * Math.sin(Math.PI * u); } } fl(a - 0.05, 1.2, 0.8); }
    // glider längs bortre kanten: lutar fram, vingarna halvt ute för balansen, ett litet skär i taget
    for (const g of AGL) if (t >= g.a) { const v = 1 - (1 - k01((t - g.a) / (g.b - g.a))) ** 2.2, st = g.in ? AIS : pa(g.t0), q = pa(lerp(g.t0, g.t1, v)), w = g.in ? e(t, g.a, g.a + 0.4) : 1;
      x = lerp(st[0], q[0], w); z = lerp(st[1], q[1], w); }
    for (const g of AGL) { const k = gate(t, g.a, g.b + 0.2, 0.25); if (k > 0) { rot -= 6 * k; p.flax = Math.max(p.flax, 0.3 * k); y += 0.004 * k * Math.abs(Math.sin(T * 1.6 * (t - g.a))); } }
    for (const [a, d] of [[sv('31'), 1.0], [sv('39'), 1.2], [APA[1] + 0.3, 1.0]]) { fl(a, d, 0.9); const u = (t - a - 0.1) / 0.4; if (u > 0 && u < 1) y += 0.02 * Math.sin(Math.PI * u); }
    for (const a of [LAND - 0.3, sv('28') + 0.8, sv('29'), sv('29c') + 1.1, sv('31'), sv('39')]) pip(a);
    if (t > s('29b') && t < s('29d')) rot -= 5 * gate(t, s('29b'), s('29d'));   // tittar på kritan
    for (const v of AVAND) { const u = k01((t - v + 0.2) / 0.4); y += 0.03 * Math.sin(Math.PI * u); sy += 0.05 * Math.sin(Math.PI * u); }
    sx = AVAND.filter(v => t >= v).length % 2 ? -1 : 1;
    if (p.skr) y += ALYFT;
  }
  return { x, y, z, rot: rot * Math.sign(sx || 1), sx, sy, p, syns: true, mark };
}

// ---- glansen på isen: ett ljust snett band som glider över isen (rad 3, 35, 41) ----
const GW = 512, GH = Math.round(GW * 0.42 / 0.90), glc = duk(GW, GH), gltex = tex(glc);
const GLANS = new THREE.Mesh(new THREE.PlaneGeometry(1.80 * 0.955, 0.84 * 0.9), new THREE.MeshBasicMaterial({ map: gltex, transparent: true, depthWrite: false }));
GLANS.rotation.x = -Math.PI / 2; GLANS.position.set(-0.05, SIDA + 0.0019, 0.10); GLANS.renderOrder = 3; scen.add(GLANS);
const GLANSTID = [[s('03') + 0.3, 1.4], [s('35') + 0.3, 1.8], [m('41') + 0.3, 1.2]];
function glans(t) {
  const g = GLANSTID.find(([a, d]) => t > a && t < a + d); GLANS.visible = !!g; if (!g) return;
  const u = (t - g[0]) / g[1], x = glc.getContext('2d'); x.clearRect(0, 0, GW, GH);
  x.save(); x.beginPath(); x.ellipse(GW / 2, GH / 2, GW / 2, GH / 2, 0, 0, 7); x.clip();
  const c = lerp(-0.3, 1.3, e5(u)) * GW, gr = x.createLinearGradient(c - 70, 0, c + 70, GH * 0.3);
  gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, `rgba(255,255,255,${0.55 * Math.sin(Math.PI * u)})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr; x.fillRect(0, 0, GW, GH); x.restore(); gltex.needsUpdate = true;
}

// ---- snö: glesa flingor, puffen i drivan, snön på huvudet som skakas av ----
// lätt snöfall (Sanna 2026-12-05 "light snow"): 90 flingor i olika storlek som singlar ner över hela uppslaget, sakta och i sidled
const snowGeo = new THREE.SphereGeometry(0.005, 8, 6), snowMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.85, depthWrite: false });
const FLAKES = Array.from({ length: 90 }, (_, i) => { const f = new THREE.Mesh(snowGeo, snowMat.clone()); f.renderOrder = 4; f.scale.setScalar(0.6 + 0.8 * ((i * 0.618) % 1)); scen.add(f);
  return { f, x: -1.6 + (i * 0.7317) % 3.2, z: -0.55 + (i * 0.4179) % 1.45, fas: (i * 0.931) % 14, fart: 11 + 5 * ((i * 0.377) % 1) }; });
const BITAR = Array.from({ length: 48 }, () => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.0048, 8, 6), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true })); f.visible = false; scen.add(f); return f; });
function yr(t, t0, o, n, r, upp, fall = 0.9, off = 0) { if (t < t0 || t > t0 + 0.9) return; const u = t - t0; for (let i = 0; i < n; i++) { const f = BITAR[off + i], a = i * 2.4 + 0.6, q = 1 - Math.exp(-3.2 * u), d = r * (0.55 + 0.45 * ((i * 0.37) % 1));
  f.visible = true; f.position.set(o.x + Math.cos(a) * d * q, o.y + upp * (0.5 + 0.5 * Math.sin(a)) * q - fall * 0.5 * u * u, o.z + 0.012); f.scale.setScalar(0.6 + 0.5 * ((i * 0.61) % 1)); f.material.opacity = 1 - u / 0.9; } }
const PUFF = s('18') + 0.42, SNOSKAK = sv('19') - 0.15, SNOAV = SNOSKAK + 0.45;

// ---- kaninens skådespel ----
const FACE_CUES = [
  [s('04'), 'glad'], [m('04b') + ORD.en04b, 'kawaii'], [m('05'), 'nyfiken'], [sv('05'), 'kawaii'], [RES.gl, 'forvanad'], [RES.duns + 0.4, 'tanker'], [m('08'), 'nyfiken'], [sv('10') - 0.1, 'ledsen'],
  [s('11') + 0.3, 'nyfiken'], [TECK.skr.fyll[1] - 0.1, 'kawaii'], [s('15'), 'nyfiken'], [PA.r + 0.3, 'glad'], [GL[0].a - 0.8, 'ivrig'], [s('17'), 'forvanad'],
  [s('18'), 'forvanad'], [UR[1], 'tanker'], [sv('19') - 0.3, 'fnissig'], [SNOAV + 0.4, 'glad'], [GL[1].a - 0.4, 'ivrig'], [STOPP[0], 'glad'],
  [m('26'), 'nyfiken'], [sv('27'), 'fnissig'], [m('28'), 'glad'], [s('29'), 'nyfiken'], [TECK.ankskr.fyll[1], 'kawaii'], [GL[2].a, 'ivrig'], [STOPP[1], 'glad'],
  [GL[3].a, 'ivrig'], [STOPP[2], 'kawaii'], [s('33'), 'glad'], [s('34'), 'glad'], [H34, 'ivrig'], [LAND34 + 0.05, 'forvanad'], [s('34') + 2.3, 'fnissig'], [UPP34[0] + 0.3, 'glad'], [s('35'), 'glad'], [s('36'), 'somnig'], [m('36') + 1.6, 'glad'], [m('42'), 'kawaii'],
].sort((a, b) => a[0] - b[0]);
function faceAt(t) {
  const i = Math.max(0, FACE_CUES.findLastIndex(c => c[0] <= t)), [a, name] = FACE_CUES[i], prev = FACE_CUES[Math.max(0, i - 1)][1];
  const open = n => { const f = L.blanda('neutral', n, 1); if (n !== 'somnig') f.glad = [0, 0]; if (n === 'ledsen') { f.oron = [14, 14]; f.le = -0.2; f.lock = [0.03, 0.03]; } return f; };
  let f = L.blanda(open(prev), open(name), e(t, a, a + 0.28));
  if (name === 'fnissig') { f.mun = [14, 12, 1, 456]; f.glad = [0, 0]; }
  return f;
}
const titta = (f, x, y, k) => ({ ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] });
const JIPPI = ['13', '32'], jippi = (t, id) => { const u = (t - sv(id) - 0.1) / 0.46; return u <= 0 || u >= 2 ? 0 : Math.sin(Math.PI * (u % 1)) * (u < 1 ? 1 : 0.7); };
function rawPose(t) {
  const id = rad(t).id; let f = faceAt(t), p = { ...L.POSE0, armar: [-25, -25], fram: [0, 0] };
  const lagg = (k, o) => { for (const [n, v] of Object.entries(o)) p[n] = Array.isArray(v) ? v.map((x, i) => (p[n]?.[i] || 0) + x * k) : (p[n] || 0) + v * k; };
  // skutten in (rad 4)
  for (const h of HOPP4) { const u = (t - h) / 0.4, luft = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0, ned = gate(t, h + 0.36, h + 0.5, 0.06);
    if (luft + ned > 0) { lagg(1, { strack: 0.05 * luft - 0.05 * ned, bred: 0.03 * ned, oron: [12 * luft - 8 * ned, 12 * luft - 8 * ned] }); for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 10 + 24 * luft, luft); } }
  if (id === '04') [f, p] = vink(f, p, t - m('04'), ln('04') + 0.7);
  // rad 04b: visar vantarna, ena tassen upp på "En vante", den andra på "två vantar", högt så att tassarna syns utanför kroppen
  if (id === '04b') { const t1 = m('04b') + ORD.en04b - 0.25, t2 = m('04b') + ORD.tva04b - 0.25, slut = s('05') - 0.1;
    const a0 = gate(t, t1, slut, 0.3), a1 = gate(t, t2, slut, 0.3);
    p.armar = [p.armar[0] + 125 * a0 + 6 * a0 * Math.sin((t - t1) * 5), p.armar[1] + 125 * a1 + 6 * a1 * Math.sin((t - t2) * 5)];
    f = titta(f, 0, 6, Math.max(a0, a1)); }
  if (id === '05') f = titta(f, 16, 12, gate(t, m('05'), m('05') + 1.4));
  if (id === '05') [f, p] = nick(f, p, t - sv('05') - 0.2);
  // halkar (rad 6) och sitter på isen till rad 9
  const sitt = e(t, RES.duns - 0.15, RES.duns) * (1 - e(t, UPP, UPP + 0.7));
  if (sitt > 0) p = L.blandaPose(p, { ...p, ...L.POSER.sitter }, sitt);
  { const g = gate(t, RES.gl, RES.duns, 0.15); if (g > 0) { for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 40 + 12 * Math.sin((t - RES.gl) * 18), g); lagg(g, { luta: -4 * Math.sin((t - RES.gl) * 9), oron: [10, 10] }); p.ben = [p.ben[0] - 18 * g, p.ben[1]]; } }
  { const u = t - RES.duns; if (u > 0 && u < 0.5) lagg(Math.exp(-6 * u), { strack: -0.08, bred: 0.05, oron: [18, 18] }); }
  if (id === '07') f = titta(f, 0, 14, gate(t, s('07'), s('08')));
  // knackar på isen (rad 8): lutar sig fram, tassen ner två gånger
  if (id === '08') { const k = gate(t, s('08') + 0.05, s('08') + 1.2, 0.2); f = titta(f, 6, 16, k); lagg(k, { luta: 4 });
    const kn = Math.max(gate(t, s('08') + 0.18, s('08') + 0.36, 0.08), gate(t, s('08') + 0.53, s('08') + 0.71, 0.08));
    [f, p] = A.satt(f, p, 1, -40 - 22 * kn, k); }
  // reser sig (rad 9), en fot glider
  { const g = gate(t, UPP, UPP + 0.9, 0.2); if (g > 0) { for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 30, g); p.ben = [p.ben[0] + 16 * g * Math.sin((t - UPP) * 7), p.ben[1]]; lagg(g, { luta: 3 * Math.sin((t - UPP) * 7) }); } }
  if (id === '10') { f = titta(f, 4, 14, gate(t, s('10'), m('10') + 1.2)); const k = gate(t, sv('10'), s('11') + 0.2); lagg(k, { sank: 10, luta: -2 }); }
  // tittar på kritan när den ritar och på teckningen
  for (const [a, b, x, y] of [['11', '13', -18, 4], ['29b', '29c', -16, 0]]) { const k = gate(t, s(a) + 0.3, m(b) - 0.1); if (k > 0) { f = titta(f, x + 3 * Math.sin(t * 2.1), y + 3 * Math.sin(t * 1.7), k); p.rikt = lerp(p.rikt || 0, -0.25, k); p.oron = [-5 * k, -5 * k + 2 * k * Math.sin(t * 2.6)]; } }
  { const k = gate(t, m('12') + ln('12'), TECK.skr.fyll[0]); if (k > 0) p.luta = (p.luta || 0) + 6 * k; }   // huvudet på sned i gisspausen
  if (id === '14') [f, p] = nick(f, p, t - sv('14'));
  // tar på skridskorna: lyfter en fot i taget och tittar ner
  if (id === '15' || id === '15b') { f = titta(f, 0, 16, gate(t, s('15'), s('16'))); for (const [n, a] of [[0, PA.l], [1, PA.r]]) { const g = gate(t, a - 0.25, a + 0.12, 0.08); p.benY = p.benY.map((v, i) => i === n ? v - 34 * g : v); } }
  if (t >= PA.l && t < PA.r) p.benY = [p.benY[0], p.benY[1] + 37];   // höger fot når isen medan bara vänster har skridsko
  // ansatsen: hukar och gungar, sedan i väg (rad 16 och 25)
  for (const g of [GL[0], GL[1], GL[2], GL[3]]) { const huk = gate(t, g.a - 0.9, g.a + 0.1, 0.2), gung = g.a - 0.6;
    if (huk > 0) { lagg(huk, { sank: 14, strack: -0.04, bred: 0.025, oron: [6, 6] }); const u = (t - gung) / 0.5; if (u > 0 && u < 1) p.luta = (p.luta || 0) + 4 * Math.sin(2 * Math.PI * u); } }
  // glider: armarna ut för balansen, lutar framåt i färdriktningen, öronen bakåt; vickar när det går fort (rad 17)
  const gi = glidInfo(t);
  if (gi) { const k = Math.min(1, gi.fart * 3), d = gi.dir || 1, g = gi.g;
    for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 28 + 4 * Math.sin(t * 3 + a), Math.min(1, k * 1.5));   // armarna ut för balansen
    lagg(1, { rikt: 0.35 * d * Math.min(1, k * 2), luta: 3 * d * k, oron: [-10 * k, -10 * k] }); f = titta(f, 14 * d, 2, Math.min(1, k * 2));
    // skären: varannan fot trycker ifrån snett ut och lyfts tillbaka, kroppen lutar över glidfoten och sjunker lite i trycket, armen mitt emot svingar
    g.push.forEach((tp, j) => { const i = j % 2, u = (t - tp) / 0.32, w = (t - tp - 0.32) / 0.3;
      const pu = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0, re = w > 0 && w < 1 ? Math.sin(Math.PI * w) : 0; if (pu + re <= 0) return;
      p.ben = p.ben.map((v, n) => n === i ? v + 34 * pu + 14 * re : v - 5 * pu);
      p.benY = p.benY.map((v, n) => n === i ? v - 28 * re : v);
      lagg(1, { luta: (i ? -1 : 1) * 7 * pu, sank: 12 * pu, strack: -0.025 * pu, oron: [-4 * pu, -4 * pu] });
      [f, p] = A.satt(f, p, 1 - i, 30 + 26 * pu, 1); });
    // efter sista skäret glider den på en fot, den andra lite uppe bakom, tills stoppet
    if (!g.drivan) { const sista = g.push.at(-1) + 0.62, i = (g.push.length - 1) % 2, h = gate(t, sista - 0.1, g.b - 0.3, 0.15);
      p.benY = p.benY.map((v, n) => n === i ? v - 12 * h : v); p.ben = p.ben.map((v, n) => n === i ? v + 8 * h : v); } }
  { const k = gate(t, s('17'), DRIVTID[1]); if (k > 0) { p.luta = (p.luta || 0) + 4 * k * Math.sin(t * 19); for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 34 + 14 * Math.sin(t * 13 + a * 2), k); } }
  // rad 18: försöker bromsa (fötterna isär, lutar bakåt, armarna snurrar), sedan dyket med öronen före (Sanna 2026-12-05 "improve falling in snow")
  { const k = gate(t, s('18') - 0.1, DRIVTID[1] - 0.15, 0.15); if (k > 0) { lagg(k, { ben: [14, 14], luta: -6, oron: [-16, -16], sank: 6 });
      for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 70 + 45 * Math.sin(t * 15 + a * Math.PI), k); f = { ...f, titt: [10, 4] }; }
    const dk = bump(DRIVTID[1] - 0.25, DRIVTID[1] + 0.25, t, 0.12); if (dk > 0) { lagg(dk, { oron: [-26, -26], strack: 0.05 }); for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 120, dk); }
    const ov = gate(t, PUFF + 0.9, PUFF + 1.5, 0.1); if (ov > 0) p.oron = [(p.oron?.[0] || 0) + 12 * ov * Math.sin((t - PUFF) * 22), (p.oron?.[1] || 0) - 12 * ov * Math.sin((t - PUFF) * 22 + 1)]; }   // öronen vickar i drivan
  // stannar på "stopp": lutar bakåt lite, studsar till
  for (const b of STOPP) { const g = gate(t, b - 0.15, b + 0.5, 0.12); if (g > 0) lagg(g * Math.sin(Math.PI * k01((t - b + 0.15) / 0.65)), { luta: -4, strack: -0.03, ben: [10, 10], sank: 8 }); }   // plogar lite med skenorna
  // i drivan och ur den: snön skakas av efter repliken
  { const g = gate(t, SNOSKAK, SNOAV + 0.5, 0.12); if (g > 0) { const v = Math.sin((t - SNOSKAK) * 17); lagg(g, { luta: 5.5 * v }); p.skak = [(p.skak?.[0] || 0) + 0.7 * g * v, (p.skak?.[1] || 0) + 0.5 * g * v]; p.oron = [14 * g * Math.sin((t - SNOSKAK) * 17 - 0.9), -14 * g * Math.sin((t - SNOSKAK) * 17 - 0.9)]; f = { ...f, lock: [0.75 * g, 0.75 * g], titt: [0, 0] }; } }
  if (t > UR[1] && t < SNOSKAK) f = titta(f, 0, -16, gate(t, UR[1], SNOSKAK));   // tittar upp på snön på öronen
  // ankungen: kaninen tittar bakåt mot lilla drivan och följer den
  if (id === '26') { const k = gate(t, m('26') - 0.4, s('27')) * (1 - e(t, UTFLYG[0] + 0.6, UTFLYG[0] + 1.8)); f = titta(f, 16, -14, k); p.rikt = lerp(p.rikt || 0, 0.3, k);
    const o = gate(t, s('26') + 0.1, UTFLYG[0] + 0.4, 0.25); p.oron = [(p.oron?.[0] || 0) - 12 * o, (p.oron?.[1] || 0) - 4 * o]; }   // lyssnar mot trädet
  if (['26', '27', '28', '29'].includes(id)) { const k = e(t, UTFLYG[0] + 0.6, UTFLYG[1]) * (1 - e(t, s('29b') - 0.28, s('29b'))); f = titta(f, -16, -6, k); p.rikt = lerp(p.rikt || 0, -0.3, k); }
  if (id === '28') [f, p] = vink(f, p, t - m('28') - 0.1, ln('28') + 0.4);
  if (id === '29d') [f, p] = nick(f, p, t - sv('29d'));
  if (id === '33') f = titta(f, 0, 14, gate(t, s('33'), s('34')));
  // rad 34: hoppar glatt med armarna upp, landar, fötterna glider, armarna snurrar, dimper ner på rumpan, sitter och fnissar, reser sig försiktigt
  if (id === '34') {
    { const u = (t - H34) / 0.45, luft = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0, huk = gate(t, H34 - 0.3, H34 + 0.05, 0.1);
      lagg(1, { strack: 0.06 * luft - 0.05 * huk, sank: 10 * huk, oron: [-10 * luft, -10 * luft] }); for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 30 + 50 * luft, Math.max(luft, huk)); }
    { const g = gate(t, LAND34, DUNS34, 0.1); if (g > 0) { for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 45 + 30 * Math.sin((t - LAND34) * 16 + a * Math.PI), g);
      lagg(g, { luta: -6 * Math.sin((t - LAND34) * 10), oron: [12, 12] }); p.ben = [p.ben[0] - 20 * g, p.ben[1] + 6 * g]; } }
    { const u = t - DUNS34; if (u > 0 && u < 0.5) lagg(Math.exp(-6 * u), { strack: -0.08, bred: 0.05, oron: [18, 18] }); }
    { const g = gate(t, UPP34[0], UPP34[1], 0.2); if (g > 0) { for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 30, g); p.ben = [p.ben[0] + 14 * g * Math.sin((t - UPP34[0]) * 7), p.ben[1]]; lagg(g, { luta: 3 * Math.sin((t - UPP34[0]) * 7) }); } }
  }
  { const k = sitt34(t); if (k > 0) p = L.blandaPose(p, { ...p, ...L.POSER.sitter }, k); }
  // gäspar (rad 36), nickar i pausen
  if (id === '36') { const g = gate(t, s('36') + 0.1, s('36') + 1.4, 0.35); if (g > 0) f = { ...f, mun: [18 * g, 22 * g, 1, 462], lock: [0.6 * g, 0.6 * g], glad: [0, 0] }; [f, p] = nick(f, p, t - sv('36') - 0.2); }
  if (id === '37') [f, p] = nick(f, p, t - sv('37') + 0.4);
  if (id === '42') [f, p] = vink(f, p, t - m('42'), ln('42') + 0.9, true);
  for (const id2 of JIPPI) { const k = gate(t, sv(id2) - 0.05, sv(id2) + 1.25); if (k > 0) { for (const a of [0, 1]) [f, p] = A.satt(f, p, a, 30, k); const h = jippi(t, id2); p.strack = (p.strack || 0) + 0.05 * h - 0.03 * k * (1 - h); p.oron = [-8 * h, -8 * h]; } }
  // liv: andas, ett öra rycker; vilan när kaninen står still
  const stilla = !gi && !(sitt > 0) && !(sitt34(t) > 0) && id !== '34';
  if (stilla) { const live = L.vila(f, p, t); f = live[0]; p = live[1]; }
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);
  { const ora = gate(t % 3.7, 0.4, 1.0), i = Math.floor(t / 3.7) % 2, o = [...(p.oron || [0, 0])]; o[i] += 7 * ora * Math.sin((t % 3.7 - 0.4) * 10); p.oron = o; }
  return [f, p];
}
function pose(t) { const r = rad(t), u = e(t, r.s, r.s + 0.25), now = rawPose(t); if (r.s > 0 && u < 1) { const old = rawPose(r.s - 0.001); return [renaOgon(BL, L.blanda(old[0], now[0], u), t), L.blandaPose(old[1], now[1], u)]; } return [renaOgon(BL, now[0], t), now[1]]; }

// ---- tvåan (Sanna 2026-12-05 "make counting more clear, theme 2"): klistermärkena 1 och 2 på "en" och "två", vid det som räknas.
// Två vantar (04b), två skridskor (15b), två små skridskor (29e), två som åker skridskor (31b). 1-2-3 på stoppen är borta.
const slutRad = id => s(id) + RR(id).d - 0.2;
const RAKNA = [
  ...['04b'].flatMap(id => [[m(id) + ORD.en04b, -1], [m(id) + ORD.tva04b, 1]].map(([t0, sid], i) => ({ t0, t1: slutRad(id), i, d: 0.065, q: () => kaninPos(t0).add(v3(0.115 * sid, FH * 0.80, 0.02)) }))),
  ...[[PA.l, -1], [PA.r, 1]].map(([t0, sid], i) => ({ t0: t0 + 0.05, t1: slutRad('15b'), i, d: 0.055, q: () => kaninPos(t0).add(v3(0.10 * sid, 0.05, 0.03)) })),
  ...APA.map((t0, i) => ({ t0: t0 + 0.05, t1: slutRad('29e'), i, d: 0.04, q: () => { const a = ankLage(t0 + 0.4); return v3(a.x + 0.035 * (i ? 1 : -1), SIDA + BH + 0.05, a.z + 0.01); } })),
  { t0: m('31b') + ORD.kan31b, t1: slutRad('31b'), i: 0, d: 0.09, q: () => kaninPos(m('31b')).add(v3(0, FH + 0.08, 0)) },
  { t0: m('31b') + ORD.fag31b, t1: slutRad('31b'), i: 1, d: 0.09, q: () => { const a = ankLage(m('31b')); return v3(a.x, SIDA + BH + 0.09, a.z); } },
];
function siffror(t) {
  let h = ''; for (const r of RAKNA) { if (t < r.t0 - 0.4 || t > r.t1 + 0.4) continue;
    const q = r.q(), [x, y] = KR.skarm(q), [, y2] = KR.skarm(q.clone().add(v3(0, r.d, 0)));
    h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0: r.t0, t1: r.t1, siffra: String(r.i + 1), tilt: r.i ? 4 : -5, ritFran: -0.12 }); } return h;
}

async function bildruta(t) {
  FALL.parm(t); for (const k of FAST) stall(k, FALL.e(k, t));
  MOLNEN.forEach(o => { o.m.position.x = o.x + 0.025 * Math.sin(t * 0.06 + o.i * 2); });
  // drivan gungar till när kaninen åker in
  { const g = gate(t, PUFF - 0.05, PUFF + 0.8, 0.1), v = Math.sin((t - PUFF) * 18) * Math.exp(-2.5 * Math.max(0, t - PUFF));
    DRIVA_FRAM.m.scale.set(1 + 0.08 * g, 1 - 0.12 * g * v, 1); DRIVA_BAK.m.scale.set(1 + 0.04 * g, 1 - 0.06 * g * v, 1); }
  // kritans saker: paret står kvar efter fyllningen tills det poppar på fötterna
  for (const [namn, halv, pop] of [['skr', SKR2, [PA.l, PA.r]], ['ankskr', ANKSKR2, APA]]) {
    const T = TECK[namn]; T.K.m.visible = t >= T.fyll[1] - 0.05 && t < T.fyll[1] + 0.25; if (T.K.flik) T.K.flik.visible = t >= T.fyll[1] && t < pop[1];
    halv.forEach((k, i) => { const p = pop[i], sk = t < p - 0.12 ? 1 : 1 - e(t, p - 0.12, p); k.m.visible = t >= T.fyll[1] + 0.2 && sk > 0.01; k.m.scale.setScalar(Math.max(0.01, sk * (1 + 0.15 * gate(t, p - 0.3, p - 0.1, 0.08)))); k.m.rotation.x = 0; });
  }
  // kaninen
  const kp = kaninPos(t); for (const id of JIPPI) kp.y += 0.026 * jippi(t, id);
  kanin.position.copy(kp); FIG.y = kp.y; vik(FIG, FALL.e(FIG, t)); kanin.visible = t >= FIG.upp;
  kanin.rotation.z = -(0.4 * bump(DRIVTID[1] - 0.3, DRIVTID[1] + 0.3, t, 0.14) + 0.12 * gate(t, DRIVTID[1], UR[0] + 0.1, 0.2));   // dyker framåt in i drivan
  const ps = skr(t);
  G.querySelectorAll('.leg-l .skridsko').forEach(el => el.setAttribute('display', ps.l ? 'inline' : 'none'));
  G.querySelectorAll('.leg-r .skridsko').forEach(el => el.setAttribute('display', ps.r ? 'inline' : 'none'));
  G.querySelectorAll('.leg-l .del-bild').forEach(el => el.setAttribute('display', ps.l ? 'none' : 'inline'));
  G.querySelectorAll('.leg-r .del-bild').forEach(el => el.setAttribute('display', ps.r ? 'none' : 'inline'));
  const snoPa = t >= UR[0] && t < SNOAV; G.querySelectorAll('.sno-ora,.sno-huvud').forEach(el => el.setAttribute('display', snoPa ? 'inline' : 'none'));
  const [f, p] = pose(t); L.rita(G, f, p);
  // spåren och ringen
  GL.forEach((g, i) => visaBand(SPAR[i], t < g.a ? 0 : glidU(g, t)));
  AGL.forEach((g, i) => visaBand(ASPAR[i], t < g.a ? 0 : 1 - (1 - k01((t - g.a) / (g.b - g.a))) ** 2.2));
  { const u = e(t, ...RINGIN); RING.visible = u > 0.01 && t < STANG + 0.8; visaBand(RING, 1); RINGMAT.opacity = 0.85 * u; }
  // ankungen
  const AL = ankLage(t); anka.visible = AL.syns; ANK.y = AL.y; ANK.x = AL.x; ANK.z = AL.z;
  anka.position.set(AL.x, ANK.y, AL.z); vik(ANK, FALL.e(ANK, t, 1)); anka.rotation.z = AL.rot * Math.PI / 180; anka.scale.set(AL.sx, AL.sy, 1);
  anka.traverse(o => { if (o.isMesh) o.castShadow = AL.mark; });   // ingen hård skugga när den flyger
  askugga.visible = AL.syns && AL.mark && t < STANG + 0.3; askugga.position.set(AL.x + 0.004 * Math.sign(AL.sx), SIDA + 0.0021, AL.z + 0.004);
  if (anka.visible) await ritaAnka(AL.p);
  // snön
  BITAR.forEach(b => { b.visible = false; });
  yr(t, PUFF, v3(DRIVA.x - 0.02, SIDA + 0.12, DRIVA.z + 0.1), 22, 0.2, 0.17, 0.9);              // puffen: större, högre
  yr(t, PUFF + 0.35, v3(DRIVA.x - 0.03, SIDA + 0.30, DRIVA.z + 0.11), 8, 0.07, 0.02, 1.4, 22);    // klumpar som faller tillbaka
  { const huv = fig2varld([512, 120]); yr(t, SNOSKAK + 0.1, huv, 12, 0.10, 0.05); }
  // isflisor vid skenorna när kaninen bromsar (rad 18) och plogar vid stoppen
  for (const a of [s('18') + 0.05, ...STOPP.map(b => b - 0.12), DUNS34 - 0.5]) yr(t, a, fig2varld([512, 945]), 9, 0.06, 0.035, 0.6, 30);
  FLAKES.forEach(({ f: fl, x, z, fas, fart }) => { const u = ((t + fas) % fart) / fart, in_ = e(t, OPPNA + 1.0, OPPNA + 3.0) * (1 - e(t, STANG - 0.6, STANG)); fl.visible = in_ > 0.01; fl.position.set(x + 0.04 * Math.sin(t * 0.45 + fas * 2.1), SIDA + (1 - u) * 1.15, z + 0.015 * Math.cos(t * 0.37 + fas)); fl.material.opacity = 0.85 * in_ * Math.min(1, u * 10, (1 - u) * 14); });
  glans(t);
  await FIG.textur(t);
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + siffror(t);
  // gnistor när skridskorna kommer på fötterna, och ett varv runt ringen på "ring"
  for (const [a, n] of [[PA.l, 'l'], [PA.r, 'r']]) ov += KR.glimt(t, a, fig2varld([n === 'l' ? 390 : 630, 930]), 55, 3);
  for (const a of APA) ov += KR.glimt(t, a, v3(AL.x, SIDA + 0.02, AL.z + 0.01), 40, 3);
  { const t0 = m('33') + ORD.ring; for (let i = 0; i < 8; i++) { const [x, z] = pa(90 + i * 45); ov += KR.glimt(t, t0 + i * 0.13, v3(x, SIDA + 0.01, z), 45, 3); } }
  $('ov').innerHTML = ov; DOF.komp.render();
  window.KONTAKT = { t, rad: rad(t).id, kanin: kp.toArray(), anka: [AL.x, AL.y, AL.z], skr: ps };
}

// ---- kameran ----
satt(PARM[1]); scen.updateMatrixWorld(true);
const fot = t => { const q = kaninPos(t); return v3(q.x, SIDA, q.z); };
const fpos = t => { const a = ankLage(t); return v3(a.x, SIDA, a.z); };
// närbilder (Sanna 2026-12-05 "more closecrops and camera zooms overall"): fågeln, fågeln som glider, kaninen och fågeln tillsammans, drivan nära
VY.fagel = () => { const g = v3((AIS[0] + ANKSKRPOS[0]) / 2 + 0.02, SIDA, (AIS[1] + ANKSKRPOS[1]) / 2); return [g.clone().add(v3(0.0, 0.19, 0.64)), g.clone().add(v3(0, 0.07, 0)), 30]; };
VY.fagelvid = () => { const g = v3(AIS[0] + 0.04, SIDA, AIS[1]); return [g.clone().add(v3(0.03, 0.30, 1.0)), g.clone().add(v3(0, 0.09, 0)), 30]; };   // landningen, kaninen utanför bild
VY.fglid = g => [g.clone().add(v3(-0.02, 0.14, 0.50)), g.clone().add(v3(0, 0.07, 0)), 30];
VY.fhej = () => { const [x, z] = pa(AGL[2].t1), g = v3(x - 0.05, SIDA, z); return [g.clone().add(v3(-0.03, 0.15, 0.52)), g.clone().add(v3(0, 0.07, 0)), 30]; };
VY.naraLag = g => [g.clone().add(v3(0.04, 0.22, 0.66)), g.clone().add(v3(0, 0.12, 0)), 30];   // närbild på en kanin som sitter (skenorna i bild)
VY.tva = () => { const k = kaninPos(s('28')), g = v3((k.x + AIS[0]) / 2, SIDA, (k.z + AIS[1]) / 2); return [g.clone().add(v3(0.04, 0.30, 1.10)), g.clone().add(v3(0, 0.11, 0)), 30]; };
VY.drivnara = () => [v3(0.90, 0.36, 0.95), v3(0.95, 0.14, 0.17), 30];
VY.is2 = () => [v3(-0.10, 0.90, 2.00), v3(-0.10, 0.06, 0.04), 32];   // dammen när kaninen står vid bortre kanten
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /nara|fagel$|fglid|fhej/.test(n) ? 0.005 : /halv|hejda|tva|skr/.test(n) ? 0.004 : 0.002 }), { vy, glid } = KAM;
KAM.oppning(s('01'), s('02') + 0.9, 'in');
for (const [t, namn, g, d] of [
  [s('03'), 'damm', null, 1.3], [s('04'), 'halv', fot(s('05')).add(v3(0.30, 0.03, 0))], [s('04b'), 'halv', fot(s('04b')).add(v3(0.04, 0.02, 0)), 0.8], [s('06'), 'halv', v3((KANT[0] + ISV[0]) / 2, SIDA, (KANT[1] + ISV[1]) / 2)],
  [RES.duns - 0.05, 'nara', fot(RES.duns), 0.7],                                                        // trycker in på dunsen
  [s('07'), 'nara', fot(s('07'))], [s('08'), 'halv', fot(s('08'))], [s('10'), 'nara', fot(s('10'))], [s('11'), 'skr'], [s('14'), 'nara', fot(s('14'))], [s('15'), 'halv', fot(s('15') + 0.1)],
  [s('16'), 'halv', fot(s('16'))], [GL[0].a + 0.3, 'is', null, 1.8],                                    // ansatsen nära, ut när det går
  [s('17'), 'halv', fot(s('17'))], [s('17') + 0.05, 'halv', fot(s('18') - 0.2), s('18') - s('17') - 0.25],   // följer med: det går fort
  [s('18'), 'drivan'], [PUFF - 0.3, 'drivnara', null, 0.7], [UT[0], 'nara', fot(UT[1]), 0.9],             // in i drivan, snön på öronen
  [s('25'), 'halv', fot(STEG25[1])], [GL[1].a + 0.1, 'halv', fot(GL[1].b), GL[1].b - GL[1].a],          // följer glidningen till stoppet
  [s('26'), 'nara', fot(s('26'))], [UTFLYG[0] - 0.2, 'is', null, 1.2], [LAND - 0.6, 'fagelvid'], [LAND + 0.5, 'fagel', null, 1.0], // lyssnar, fågeln flyger, kameran följer ner till landningen
  [s('28'), 'tva'], [s('29'), 'fagel'], [s('29d'), 'tva'], [s('30'), 'is2'],
  [s('31'), 'fglid', fpos(AGL[1].a)], [AGL[1].a + 0.05, 'fglid', fpos(AGL[1].b), AGL[1].b - AGL[1].a],
  [s('31b'), 'is2'], [s('32'), 'is2', null, 0.6], [STOPP[2] - 0.5, 'halv', fot(STOPP[2]), 0.8], [s('33'), 'ring', null, 1.2],
  [s('34'), 'halv', fot(s('34') + 1.5)], [DUNS34 - 0.25, 'naraLag', fot(DUNS34 + 0.3), 0.7],
  [s('35'), 'uppslag'], [s('36'), 'halv', fot(s('36'))], [s('38'), 'is2', null, 1.2], [s('39'), 'fhej'], [s('41'), 'damm'],
  [s('42'), 'hejda', fot(s('42'))]]) d ? glid(t, d, namn, g) : vy(t, namn, g);
KAM.slutet(S('slut'), insida);

const VOL = f => /kanin/.test(f) ? 1.2 : /fagel-pip/.test(f) ? 0.8 : /vingflax/.test(f) ? 0.6 : /glitter/.test(f) ? 0.55 : /is-glid|knack-is/.test(f) ? 0.8 : 0.7;
window.PROV = { glid: GL.map(g => [g.a, g.b]), ankglid: AGL.map(g => [g.a, g.b]), skridskor: PA, ankskr: APA, puff: PUFF, ring: RINGIN, stopp: STOPP };
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT });
