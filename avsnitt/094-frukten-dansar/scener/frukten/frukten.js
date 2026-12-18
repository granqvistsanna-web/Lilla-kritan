// 094 Frukten dansar: Kritans musik (format/kritans-musik.md) utan sång och utan berättare. Bädden tiny-curious-steps, oförändrad.
// Åtta frukter hoppar ur fruktkorgen på ängen, en per fras (8 takter, 16 s), och dansar på en botten i sin egen ton. Sedan fyra ihop,
// fyra till, alla åtta, och tillbaka i korgen. Ängen och tonbottnarna är 085:s, dansen följer 081/085: tyngden landar på slaget, tyngre på basen.
// s = bäddens tid = filmens tid (FORE 0). Allt ligger på slagen i storyboard/takt.mjs.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { k01, mjuk, v3, scenen, lad, urklipp, djup, skugga, kortmotor, ljuset, DAGSLJUS, djupskarpa, kamera, lage, starta } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { FORE, SANG, SLAG, BAS, FRAS, FRASSLAG, narmast } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE + 1, PI = Math.PI;
window.SCEN = scen;   // för fframes-exporten (produktion/fframes-bok/exportera-scen.mjs)
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const T = b => SLAG[Math.max(0, Math.min(SLAG.length - 1, Math.round(b)))];   // slag nr b i sekunder
const vikt = x => Math.sin(PI / 2 * Math.cos(PI * x)), inom = (s, a, b) => s >= a && s < b;
const studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const del = (map, w, h, x, y, z, G = scen) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1, side: THREE.DoubleSide }); m.customDepthMaterial = djup(map); m.castShadow = m.receiveShadow = false; m.position.set(x, y, z); G.add(m); return m; };

// ---- ängen (085 med ?ang): gräs, två rader höga kullar i långa linjer, blå himmel, få moln. Inga träd ----
const BRED = 9, HIM = 0.25;
// speglad upprepning som en dubbelt så bred bild (fframes har bara vanlig upprepning): samma bild som MirroredRepeatWrapping
const spegla = (c, r, o = 0) => { const d = duk(2 * c.width, c.height), x = d.getContext('2d'); x.drawImage(c, 0, 0); x.scale(-1, 1); x.drawImage(c, -2 * c.width, 0); const t = tex(d); t.wrapS = THREE.RepeatWrapping; t.repeat.x = r / 2; t.offset.x = o / 2; return t; };
{ const t = spegla(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040']), BRED / 3.2); const g = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 3.4), new THREE.MeshLambertMaterial({ map: t })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 0.55); g.name = 'gräs'; scen.add(g); }
for (const [farg, z, hojd, rutaB, a, b, dx] of [[['#93CB7E', '#A6D892', '#80BC6B'], -1.75, 1.05, 3.6, 0.17, 0.04, 0.3], [['#6FBA52', '#86C96A', '#5EAA42'], -1.3, 0.62, 2.8, -0.12, 0.04, 0]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const t = spegla(q, BRED / rutaB, dx); const m = new THREE.Mesh(new THREE.PlaneGeometry(BRED, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.02, z); m.name = `kulle ${z}`; scen.add(m); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#2FA3EC', '#4BB5F4', '#1E90DE'], 0.5)), emissive: '#2FA3EC', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); h.name = 'himmel'; scen.add(h); }   // ren, slät himmel
const { kort } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true });
const [MOLN1, MOLN2, ...BLOM] = await Promise.all([P + 'moln-mellan.png', P + 'moln-liten.png', RQ + 'blomgrupper/cut/lag-gul.png', RQ + 'blomgrupper/cut/hog-rosa.png'].map(lad));
const SAKER = [[BLOM[0], 0.13, -0.95, -0.5], [BLOM[1], 0.13, 1.05, -0.55]].map(([m, h, x, z]) => kort(m, h, x, z)); SAKER.forEach((k, i) => { k.m.castShadow = false; k.m.name = `blomma ${i}`; });
const MOLNEN = [[MOLN1, 0.22, -1.15, 1.05], [MOLN2, 0.16, 1.2, 1.25], [MOLN1, 0.26, -1.6, 2.75], [MOLN2, 0.19, 1.55, 2.05]].map(([m, h, x, y], i) => ({ o: Object.assign(del(m, h * m.image.width / m.image.height, h, x, y, -2.28 - 0.004 * i), { name: `moln ${i}` }), x }));

// ---- frukterna: urklippen ur assets/rekvisita, ansiktet ritas i kod (som formerna i 085). ans: ansiktets mitt (andel av bilden) och bredd (andel av bildens bredd) ----
const FRUKT = [
  { n: 'banan', fil: 'banan/cut/banan-v2.png', h: 0.6, ton: '#FCE29A', ans: [0.5, 0.6, 0.28, -0.55] },
  { n: 'applet', fil: 'applet-rott/cut/applet-rott-v3.png', h: 0.55, ton: '#F8C0B6', ans: [0.5, 0.6, 0.42, 0] },
  { n: 'apelsin', fil: 'apelsin-v2/cut/apelsin-v2.png', h: 0.5, ton: '#FBCB98', ans: [0.48, 0.56, 0.42, 0] },
  { n: 'druvor', fil: 'druvor/cut/druvor.png', h: 0.58, ton: '#DCCAF3', ans: [0.5, 0.5, 0.46, 0] },
  { n: 'vattenmelon', fil: 'vattenmelon/cut/vattenmelon.png', h: 0.5, ton: '#C2E9CF', ans: [0.55, 0.56, 0.36, 0] },
  { n: 'paron', fil: 'paron/cut/paron.png', h: 0.58, ton: '#E3F1B2', ans: [0.5, 0.68, 0.5, 0] },
  { n: 'ananas', fil: 'ananas/cut/ananas.png', h: 0.68, ton: '#F9D49C', ans: [0.5, 0.72, 0.58, 0] },
  { n: 'jordgubbe', fil: 'jordgubbe/cut/jordgubbe.png', h: 0.55, ton: '#F9C9DC', ans: [0.5, 0.62, 0.46, 0] },
];
const BILD = await Promise.all(FRUKT.map(f => lad(RQ + f.fil)));
function ansikte(img, [ax, ay, ab, vrid], blunda) {   // samma ansikte som 085: kinder, ögon med glans (eller glada blundögon), leende
  const c = duk(img.width, img.height), x = c.getContext('2d'); x.drawImage(img, 0, 0); x.translate(ax * img.width, ay * img.height); x.rotate(vrid); const k = ab * img.width / 426; x.scale(k, k); x.lineCap = 'round';
  x.fillStyle = 'rgba(255,140,150,.55)'; for (const d of [-1, 1]) { x.beginPath(); x.ellipse(d * 165, 45, 48, 32, 0, 0, 7); x.fill(); }
  const f = '#2A1A14'; for (const d of [-1, 1]) { const u = d * 100; x.fillStyle = x.strokeStyle = f; if (blunda) { x.lineWidth = 18; x.beginPath(); x.arc(u, -15, 34, 1.12 * PI, 1.88 * PI); x.stroke(); continue; } x.beginPath(); x.ellipse(u, -35, 29, 37, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(u + 9, -49, 11, 0, 7); x.fill(); }
  x.strokeStyle = f; x.lineWidth = 18; x.beginPath(); x.arc(0, 25, 80, 0.17 * PI, 0.83 * PI); x.stroke(); return tex(c); }

// ---- skålen på ängen i 3D (Sanna 2026-12-17: "3d bowl instead of basket"), som 077:s skal3d.js men hel runt om. Frukterna är kort som står
// inne i skålen, så framkanten döljer dem nedtill av sig själv (inget klipps). KORG.m är skålen, origo i bottnens mitt.
const KORG = (() => { const r = 0.19, rk = 0.36, h = 0.22, ri = 0.93 * rk, buk = (a, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [a + (rk - a) * (1 - (1 - t) ** 2.2), b + (h - b) * t]; }), b = 0.003, G = new THREE.Group(), lam = o => new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, ...o });
  const L = (p, mat, sk = true) => { const m = new THREE.Mesh(new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 96), mat); m.castShadow = sk; m.receiveShadow = true; G.add(m); return m; };
  const yta = tex(krit(2048, 192, ['#6FB3E8', '#86C2EE', '#5DA6DE'], 0.5));
  L([[0, 0], ...buk(r, 0)], lam({ map: yta }));   // rund buk                                                       // utsidan
  L([[rk, h], [(rk + ri) / 2, h + 0.004], [ri, h]], lam({ color: '#C4E3F8' }));                  // kanten
  L([...buk(r - 0.02, 0.06 * h).map(([x, y]) => [x * ri / rk, y]).reverse(), [0, 0.06 * h]], lam({ color: '#A3D0F2' }));                 // insidan
  L([[0, 0.0006], ...buk(r, 0).map(([x, y]) => [x + b, y + 0.0006]), [rk, h + b]], new THREE.MeshBasicMaterial({ color: '#FBF7EC', side: THREE.BackSide }), false);   // vita kanten: ett skal bakom
  G.name = 'skålen'; G.position.set(0, SIDA, 0.1); scen.add(G); return { m: G, w: 2 * rk, z: 0.1, h }; })(), KW = KORG.w;
const KORGPLATS = [[0.09, 1], [-0.26, 0], [-0.1, 0], [-0.21, 1], [0.07, 0], [-0.06, 1], [0.25, 1], [0.25, 0]];   // två rader: bakre (ananas, päron, druvor, banan) lite högre
const IKORG = FRUKT.map((f, i) => { const img = BILD[i].image, h = f.h * 0.38, w = h * img.width / img.height, g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0);
  const m = new THREE.Mesh(g, urklipp(BILD[i])); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: BILD[i], emissiveIntensity: 0.1 });
  const [px, bak] = KORGPLATS[i], x0 = 0.9 * px * KW, y0 = SIDA + (bak ? 0.15 : 0.06); m.position.set(x0, y0, KORG.z + (bak ? -0.1 : 0.05) + 0.002 * i); m.rotation.z = 0.12 * Math.sin(i * 2.1); m.name = `i skålen ${i}`; scen.add(m); return { m, x0, y0, h }; });

// ---- tonbottnarna (085): en ateljé högt upp, golv som rundar av upp i en vägg, färgen i fruktens egen ton ----
const DGY = 5, DANSG = new THREE.Group(); DANSG.name = 'dansgrupp'; DANSG.position.y = DGY; scen.add(DANSG);
const BOTTEN = (() => { const g = new THREE.PlaneGeometry(8, 7.2, 1, 96), p = g.attributes.position, R = 0.5, Z0 = -0.45, L0 = 2.9, B = R * PI / 2;
  for (let i = 0; i < p.count; i++) { const l = 3.6 + p.getY(i), a = (l - L0) / R; if (l < L0) p.setXYZ(i, p.getX(i), 0, Z0 + L0 - l); else if (l < L0 + B) p.setXYZ(i, p.getX(i), R - R * Math.cos(a), Z0 - R * Math.sin(a)); else p.setXYZ(i, p.getX(i), R + l - L0 - B, Z0 - R); }
  g.computeVertexNormals(); const b = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(krit(2400, 2160, ['#FFFFFF', '#F6F6F6', '#ECECEC'], 0.6)) })); b.receiveShadow = true; b.name = 'botten'; DANSG.add(b); return b; })();
const TON = FRUKT.map(f => new THREE.Color(f.ton)), TONB = BOTTEN.material;
const DANS = FRUKT.map((f, i) => { const img = BILD[i].image, w = f.h * img.width / img.height, g = new THREE.PlaneGeometry(w, f.h); g.translate(0, f.h / 2, 0);
  const min = [ansikte(img, f.ans, false), ansikte(img, f.ans, true)], m = skugga(new THREE.Mesh(g, urklipp(min[0]))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: min[0], emissiveIntensity: 0.1 });
  m.customDepthMaterial = djup(min[0]); m.castShadow = true; m.receiveShadow = false; m.name = `dans ${i}`; DANSG.add(m); return { m, min, i, w }; });
window.FF_BILDER = Object.fromEntries(DANS.map(o => [`dans ${o.i} blund`, o.min[1]]));
const minen = (o, glad) => { const M = o.m.material, k = o.min[+glad]; if (M.map !== k) { M.map = M.emissiveMap = k; o.m.customDepthMaterial.map = k; M.needsUpdate = true; } };

// ---- filmens fraser: 0 intro, 1–4 en frukt i taget, 5 de fyra ihop, 6–9 en i taget, 10 de fyra nya ihop, 11–12 alla åtta, 13 tillbaka i korgen, 14 slutet ----
const SOLO = [1, 2, 3, 4, 6, 7, 8, 9];   // frukt i har sin fras SOLO[i]
const GRUPP = { 5: [0, 1, 2, 3], 10: [4, 5, 6, 7] }, ALLA = [11, 12], HEM = 13;
const fras = s => Math.max(0, Math.floor((slag(s) - FRASSLAG(0)) / 32));
// en frukt i korgen: borta mellan sitt hopp ur korgen och sin landning i korgen i fras 13
const ute = (i, s) => s >= T(FRASSLAG(SOLO[i]) + 1) && s < T(FRASSLAG(HEM) + 4 * i + 4);

// ---- dansen: från fot till fot över två slag, landningen på varje slag, tyngre på basen, ett stort hopp på fasens bas (slag 28) ----
function dansa(o, s, { x = 0, k = 1, fas = 0, hopp = [], skutt = [] }) {
  const xb = slag(s) - fas, u = ((xb % 1) + 1) % 1, i = Math.floor(xb), bas = BAS.has(i) ? 1 : 0.45, h = o.m.geometry.parameters.height;
  let y = 0.035 * h * Math.sin(PI * u) ** 1.6, land = Math.exp(-7 * u) * bas, huk = 0, stor = 0;
  for (const b of [...hopp, ...skutt]) { const e = hopp.includes(b) ? 0.42 : 0.16, a = T(b - 1), z = T(b), q = (s - a) / (z - a); if (q > -0.7 && q < 0) huk = Math.max(huk, Math.sin(PI * (q + 0.7) / 0.7) * (e > 0.2 ? 1 : 0.5)); if (q >= 0 && q < 1) { y = e * h * Math.sin(PI * q); stor = Math.max(stor, e > 0.2 ? 1 : 0.5); land = 0; } if (q >= 1 && q < 1.6) land = Math.max(land, 1.4 * Math.exp(-6 * (q - 1))); }
  const S = vikt(xb / 1) * (1 - stor);
  o.m.position.set(x + 0.022 * h * S, y, 0); o.m.rotation.set(0, 0, -0.07 * S);
  o.m.scale.set(k * (1 + 0.05 * land + 0.06 * huk), k * (1 - 0.06 * land - 0.09 * huk + 0.04 * stor), k);
  minen(o, stor > 0.3 || (s + 1.7 * o.i) % 3.9 < 0.13); }   // blinkar ibland, blundar glatt i hoppen

function tonen(s, lista, steg) {   // tonen byts till den som skuttar, mjukt 0,35 s. steg: slag per byte
  const b0 = FRASSLAG(fras(s)), n = Math.floor((slag(s) - b0) / steg), a = lista[((n % lista.length) + lista.length) % lista.length], f = lista[(((n - 1) % lista.length) + lista.length) % lista.length], t0 = T(b0 + n * steg);
  TONB.color.copy(TON[n > 0 ? f : a]).lerp(TON[a], mjuk((s - t0) / 0.35)); return { vem: a, slagNr: b0 + n * steg }; }

function frukterna(s) {
  const k = fras(s), b0 = FRASSLAG(k), xb = slag(s) - b0;
  DANS.forEach(o => { o.m.visible = false; });
  IKORG.forEach((o, i) => { o.m.visible = !ute(i, s); o.m.position.set(o.x0, o.y0 + 0.006 * Math.sin(PI * (slag(s) / 2 + i * 0.4)), o.m.position.z); });
  const iSolo = SOLO.indexOf(k);
  if (iSolo >= 0) { const o = IKORG[iSolo];   // hoppet ur korgen, slag 1–4: upp ur korgen och ut ur bild uppåt
    if (inom(s, T(b0 + 1), T(b0 + 4))) { const q = (s - T(b0 + 1)) / (T(b0 + 4) - T(b0 + 1)); o.m.visible = true; o.m.position.y = o.y0 + 0.9 * q ** 1.4 + 0.08 * Math.sin(PI * Math.min(1, q * 3)); }
    const d = DANS[iSolo], F = FRUKT[iSolo]; TONB.color.copy(TON[iSolo]);
    if (s >= T(b0 + 4)) { d.m.visible = true; dansa(d, s, { hopp: [b0 + 28], skutt: [b0 + 12, b0 + 20] });
      if (s < T(b0 + 5)) { const q = (s - T(b0 + 4)) / (T(b0 + 5) - T(b0 + 4)); d.m.position.y = 0.7 * (1 - q * q); d.m.scale.set(1, 1, 1); } }   // faller in uppifrån och landar på slag 5
  }
  if (GRUPP[k]) { const L = GRUPP[k], { vem, slagNr } = tonen(s, L, 8);
    L.forEach((i, j) => { const d = DANS[i]; d.m.visible = true; dansa(d, s, { x: -0.72 + 0.48 * j, k: 0.68, hopp: [b0 + 28], skutt: slagNr > b0 && vem === i ? [slagNr] : [] }); }); }
  if (ALLA.includes(k)) { const b1 = FRASSLAG(ALLA[0]), { vem, slagNr } = tonen(s, [0, 1, 2, 3, 4, 5, 6, 7], 4);
    DANS.forEach((d, j) => { d.m.visible = true; dansa(d, s, { x: -1.19 + 0.34 * j, k: 0.46, hopp: [b1 + 28, b1 + 60], skutt: vem === j ? [slagNr] : [] }); }); }
  if (k >= HEM) IKORG.forEach((o, i) => { const a = T(FRASSLAG(HEM) + 4 * i + 2), z = T(FRASSLAG(HEM) + 4 * i + 4), q = (s - a) / (z - a);   // faller ner i korgen under två slag och landar på sitt slag
    if (q > 0 && q < 1) { o.m.visible = true; o.m.position.y = o.y0 + 0.8 * (1 - q * q); } });
  KORG.m.rotation.z = 0.012 * vikt(slag(s) / 2); KORG.m.scale.y = 1 - 0.015 * Math.exp(-6 * (((slag(s) % 1) + 1) % 1));   // korgen gungar lite på slaget
}

// ---- titeln: Frukten dansar, ett ord i taget på slaget, i bananens gul ----
const TITEL = await titeln(scen, 'Frukten dansar', 0.13, '#FFC928', 10); TITEL.G.position.set(0, 2.05 + HIM, 0); TITEL.lista.forEach(({ o, i }) => { o.name = `bokstav ${i}`; });
function ritaTitel(s) { TITEL.G.visible = s < 10; if (!TITEL.G.visible) return; for (const { o, i } of TITEL.lista) { const e = studs((s - (i < 7 ? SLAG[1] : SLAG[3]) + 0.1 - 0.05 * (i % 7)) / 0.4); o.visible = e > 0.01; o.position.y = 0.007 * Math.sin(PI * (slag(s) - 0.18 * i)); o.rotation.z = 0.03 * Math.sin(PI * (slag(s) / 2 - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }

const { ljus } = ljuset(scen, DAGSLJUS), DOF = djupskarpa(SC); ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();
let HDX = 0;
async function bildruta(t) { const s = t - FORE;
  SAKER.forEach((k, i) => { k.m.rotation.z = 0.035 * Math.sin(PI * (slag(s) / 2 + i * 0.13)); });
  { const d = cam.getWorldDirection(v3()); HDX = cam.position.y > 4 ? 0 : 0.85 * (cam.position.x + d.x * (-2.28 - cam.position.z) / d.z); } MOLNEN.forEach(({ o, x }) => { o.position.x = x + HDX; });   // molnen står nästan still i bild (085)
  DANSG.visible = cam.position.y > 4; { const y = DANSG.visible ? DGY : 0; ljus.position.set(-2.2, 4 + y, 3); ljus.target.position.set(0, y, 0); ljus.target.updateMatrixWorld(); }
  ritaTitel(s); frukterna(s); scen.updateMatrixWorld(true); DOF.fokus(KAM.aktiv(t)); DOF.komp.render(); }

// ---- kameran: raka klipp på slaget mellan ängen och tonbottnarna, en lugn åkning i varje bild (högst ca 10°), kritringen bara i slutet ----
const V = (x, y, d, o = {}) => () => { const a = (o.v ?? 1.2) * PI / 180; return [v3(x + d * Math.sin(a), y + (o.dy ?? 0.1), d * Math.cos(a)), v3(x, y, 0), 30]; };
const VY = { himmel: V(0, 2.0 + HIM, 1.75, { v: 0, dy: -0.05 }), korg: V(0, 0.2, 1.55, { v: -3, dy: 0.25 }), korgN: V(0, 0.2, 1.05, { v: 3, dy: 0.2 }),
  solo: V(0, DGY + 0.3, 1.8, { v: -6, dy: 0.17 }), solo2: V(0, DGY + 0.3, 1.8, { v: 6, dy: 0.17 }), grupp: V(0, DGY + 0.24, 2.35, { v: -5, dy: 0.18 }),
  rad: V(0, DGY + 0.18, 3.15, { v: 4, dy: 0.2 }), radN: V(-0.35, DGY + 0.18, 2.0, { v: -6, dy: 0.15 }) };
const KAM = kamera(cam, VY, { fovGlid: true, blur: () => 0.0015 });
const KAMERA = [[0, 'himmel'], [T(20) - 3.4, 'korg', 3.4, { v: 6, in: 0.85 }]];
for (let k = 1; k <= 12; k++) { const b0 = FRASSLAG(k);
  if (SOLO.includes(k) || GRUPP[k]) { if (k > 1) KAMERA.push([T(b0), 'korgN', 'klipp', { v: -6, in: 0.95 }]); KAMERA.push([T(b0 + 4), GRUPP[k] ? 'grupp' : k % 2 ? 'solo' : 'solo2', 'klipp', { v: k % 2 ? 10 : -10, in: 0.9 }]); }
  if (k === 11) KAMERA.push([T(b0), 'rad', 'klipp', { v: -6, in: 0.93 }]);
  if (k === 12) KAMERA.push([T(b0), 'radN', 'klipp', { v: 8, x: 0.45, in: 1 }]); }
KAMERA.push([T(FRASSLAG(HEM)), 'korg', 'klipp', { v: 5, in: 0.9 }], [T(FRASSLAG(14)) + 2, 'korgN', 3]);
for (const [t, n, d, r] of KAMERA) { if (typeof d === 'number') KAM.glid(narmast(t + d) - d + FORE, d, n); else KAM.vy(t + FORE, n);
  if (r) { const h = KAM.VYER.at(-1), [v, a, hj, tx, ty] = h.fran, k = r.in ?? 0.965; h.till = r.till ? lage(...VY[r.till]().slice(0, 2), KAM.platser[h.mot]) : [v + (r.v ?? 1.2), a * k, ty + (r.y ?? 0) + (hj - ty) * k, tx + (r.x ?? 0), ty + (r.y ?? 0)]; } }
KAM.irisVid(SANG - 1.2 + FORE, v3(0, SIDA + 0.16, KORG.z), 420, { iris: [0, 1.0, 1.5, 2.2], len: true });
const PLAN = KAM.plan(DURATION);
window.FRASER = Array.from({ length: 15 }, (_, k) => FRAS(k));   // för stills.sh
starta({ RAD: [{ id: 'badd', s: 0, d: DURATION }], ROST: [], DURATION }, PLAN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.04], RIT: [],
  extra: [{ t: FORE, fil: 'assets/ljud/musik/tiny-curious-steps.m4a', vol: 1.0, langd: SANG, fade: 4 },
    ...SOLO.map(k => ({ t: T(FRASSLAG(k) + 1) + FORE, fil: 'assets/ljud/effekter/pop/pop-1.m4a', vol: 0.2 })),   // plopp när frukten hoppar ur korgen
    ...FRUKT.map((_, i) => ({ t: T(FRASSLAG(HEM) + 4 * i + 4) + FORE, fil: 'assets/ljud/effekter/pop/pop-2.m4a', vol: 0.18 }))] });
