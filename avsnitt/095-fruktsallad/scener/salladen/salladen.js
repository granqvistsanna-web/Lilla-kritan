// 095 Fruktsallad: Kritans musik (format/kritans-musik.md) med Malin som räknar. Bädden playtime-groove, oförändrad, ingen sång.
// Kaninen gör fruktsallad: tio frukter skuttar på sin tonbotten (094:s ateljé) och hoppar sedan ner i skålen på bordet, en i taget, 1–10.
// Sedan rör kaninen om, musen och grodan kommer, alla tre äter (var sin liten skål, högst två vid samma skål) och dansar. Hej då.
// Bordet och skålarna är 3D i kod (Sanna 2026-12-17), frukterna urklipp utan ansikte (de äts upp). s = bäddens tid = filmens tid (FORE 0).
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, urklipp, djup, skugga, kortmotor, figurKort, renaOgon, ljuset, DAGSLJUS, djupskarpa, kamera, kritan, lage, vink, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { FORE, SANG, SLAG, BAS, B, TAL, KLIPP, LAND, narmast } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE + 1, PI = Math.PI;
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const T = b => SLAG[Math.max(0, Math.min(SLAG.length - 1, Math.round(b)))];   // slag nr b i sekunder
const vikt = x => Math.sin(PI / 2 * Math.cos(PI * x)), inom = (s, a, b) => s >= a && s < b;
const studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const del = (map, w, h, x, y, z, G = scen) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1, side: THREE.DoubleSide }); m.customDepthMaterial = djup(map); m.castShadow = m.receiveShadow = false; m.position.set(x, y, z); G.add(m); return m; };
const krittex = (f, w = 1024, h = 1024, n = 0.6) => tex(krit(w, h, f, n));

// ---- ängen (094/085): gräs, två rader höga kullar i långa linjer, blå himmel, få moln ----
const BRED = 9, HIM = 0.25;
{ const t = tex(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040'])); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / 3.2; const g = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 3.4), new THREE.MeshLambertMaterial({ map: t })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 0.55); g.receiveShadow = true; scen.add(g); }
for (const [farg, z, hojd, rutaB, a, b, dx] of [[['#93CB7E', '#A6D892', '#80BC6B'], -1.75, 1.05, 3.6, 0.17, 0.04, 0.3], [['#6FBA52', '#86C96A', '#5EAA42'], -1.3, 0.62, 2.8, -0.12, 0.04, 0]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const t = tex(q); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / rutaB; t.offset.x = dx; const m = new THREE.Mesh(new THREE.PlaneGeometry(BRED, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.02, z); scen.add(m); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#2FA3EC', '#4BB5F4', '#1E90DE'], 0.5)), emissive: '#2FA3EC', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); scen.add(h); }
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true });
const markskugga = (w, d) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), KSKUGGA); f.rotation.x = -PI / 2; f.renderOrder = 1; scen.add(f); return f; };
const [MOLN1, MOLN2, ...BLOM] = await Promise.all([P + 'moln-mellan.png', P + 'moln-liten.png', RQ + 'blomgrupper/cut/lag-gul.png', RQ + 'blomgrupper/cut/hog-rosa.png'].map(lad));
const SAKER = [[BLOM[0], 0.13, -0.95, -0.5], [BLOM[1], 0.13, 1.15, -0.55]].map(([m, h, x, z]) => kort(m, h, x, z)); for (const k of SAKER) k.m.castShadow = false;
const MOLNEN = [[MOLN1, 0.22, -1.15, 1.05], [MOLN2, 0.16, 1.2, 1.25], [MOLN1, 0.26, -1.6, 2.75], [MOLN2, 0.19, 1.55, 2.05]].map(([m, h, x, y], i) => ({ o: del(m, h * m.image.width / m.image.height, h, x, y, -2.28 - 0.004 * i), x }));

// ---- bordet: enkelt trä i en färg, i 3D ----
const BX = 0.12, BB = 0.62, BD = 0.36, BH = 0.15, TOP = SIDA + BH, TRA = new THREE.MeshLambertMaterial({ map: krittex(['#E7AE6C', '#EFBE82', '#D99B58']) });
{ const s = m => { m.castShadow = m.receiveShadow = true; scen.add(m); return m; };
  s(new THREE.Mesh(new THREE.BoxGeometry(BB, 0.026, BD), TRA)).position.set(BX, TOP - 0.013, 0);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s(new THREE.Mesh(new THREE.BoxGeometry(0.032, BH - 0.026, 0.032), TRA)).position.set(BX + dx * (BB / 2 - 0.04), SIDA + (BH - 0.026) / 2, dz * (BD / 2 - 0.04)); }

// ---- skålarna: låg rund skål i en färg (himmelsblå utsida, ljusare insida, vit kant), i 3D ----
function skal(r, farg, ljus) {
  const G = new THREE.Group(), p = [[0, 0], [0.56, 0], [0.62, 0.02], [0.8, 0.2], [0.93, 0.45], [1, 0.72]].map(([x, y]) => new THREE.Vector2(x * r, y * r));
  const geo = new THREE.LatheGeometry(p, 48), ut = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: krittex(farg), side: THREE.FrontSide })), inn = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: krittex(ljus), side: THREE.BackSide }));
  const kant = new THREE.Mesh(new THREE.TorusGeometry(r, 0.055 * r, 10, 48), new THREE.MeshLambertMaterial({ color: '#FFFDF6' })); kant.rotation.x = PI / 2; kant.position.y = 0.72 * r;
  for (const m of [ut, inn, kant]) { m.castShadow = true; m.receiveShadow = true; G.add(m); } scen.add(G); G.H = 0.72 * r; return G; }
const SR = 0.16, SKAL = skal(SR, ['#6FB4E6', '#86C3EC', '#5AA4DA'], ['#D3ECFA', '#E2F3FC', '#C4E3F6']); SKAL.position.set(BX, TOP, -0.01);
const SMA = [0, 1, 2].map(() => skal(0.075, ['#6FB4E6', '#86C3EC', '#5AA4DA'], ['#D3ECFA', '#E2F3FC', '#C4E3F6']));
// skeden: ett skaft och en rund grop, ljust trä
const SKED = new THREE.Group(); { const m = new THREE.MeshLambertMaterial({ color: '#F1C58C' }), sk = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.007, 0.2, 10), m), g = new THREE.Mesh(new THREE.SphereGeometry(0.024, 14, 10), m); sk.position.y = 0.1; g.scale.set(1, 0.45, 1.3); SKED.add(sk, g); for (const o of [sk, g]) o.castShadow = true; scen.add(SKED); SKED.visible = false; }

// ---- frukterna, i räkneordning. ton: tonbottnens färg. h: höjd på tonbottnen. i skålen: [x, y, z] runt skålens mitt och höjden där ----
const FRUKT = [
  { n: 'banan', fil: 'banan/cut/banan-v2.png', h: 0.6, ton: '#FCE29A', p: [-0.06, 0.018, -0.05], k: 0.105 },
  { n: 'applet', fil: 'applet-rott/cut/applet-rott-v3.png', h: 0.55, ton: '#F8C0B6', p: [0.055, 0.02, -0.06], k: 0.095 },
  { n: 'apelsin', fil: 'apelsin-v2/cut/apelsin-v2.png', h: 0.5, ton: '#FBCB98', p: [0.0, 0.02, 0.02], k: 0.09 },
  { n: 'jordgubbe', fil: 'jordgubbe/cut/jordgubbe.png', h: 0.55, ton: '#FAC6B4', p: [-0.085, 0.04, 0.03], k: 0.08 },
  { n: 'druvor', fil: 'druvor/cut/druvor.png', h: 0.58, ton: '#DCCAF3', p: [0.085, 0.04, 0.01], k: 0.095 },
  { n: 'blabar', fil: 'blabar-klunga/cut/blabar-klunga.png', h: 0.45, ton: '#C4DFF6', p: [-0.03, 0.055, 0.06], k: 0.065 },
  { n: 'citron', fil: 'citron/cut/citron.png', h: 0.5, ton: '#F7EFA6', p: [0.045, 0.055, 0.065], k: 0.075 },
  { n: 'paron', fil: 'paron/cut/paron.png', h: 0.58, ton: '#E3F1B2', p: [-0.1, 0.065, -0.03], k: 0.1 },
  { n: 'ananas', fil: 'ananas/cut/ananas.png', h: 0.68, ton: '#F9D49C', p: [0.1, 0.065, -0.035], k: 0.13 },
  { n: 'vattenmelon', fil: 'vattenmelon/cut/vattenmelon.png', h: 0.62, ton: '#F9C9DC', p: [0.0, 0.075, -0.075], k: 0.135 },
];
const BILD = await Promise.all(FRUKT.map(f => lad(RQ + f.fil)));
const IS = FRUKT.map((f, i) => { const img = BILD[i].image, h = 1.35 * f.k, w = h * img.width / img.height, g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(BILD[i]))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: BILD[i], emissiveIntensity: 0.1 }); m.customDepthMaterial = djup(BILD[i]); m.castShadow = true;
  const [x, y0, z] = f.p, y = y0 + 0.035; m.rotation.z = 0.14 * Math.sin(i * 2.3); scen.add(m); return { m, x, y, z, h }; });
// var sin bit sallad i de små skålarna: tre små frukter i varje
const SMABIT = SMA.map((S, j) => [0, 1, 2].map(q => { const i = [[0, 3, 6], [1, 5, 9], [2, 4, 8]][j][q], img = BILD[i].image, h = 0.045, g = new THREE.PlaneGeometry(h * img.width / img.height, h); g.translate(0, h / 2, 0);
  const m = new THREE.Mesh(g, urklipp(BILD[i])); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: BILD[i], emissiveIntensity: 0.1 }); m.position.set((q - 1) * 0.035, 0.02 + 0.006 * (q % 2), -0.01 + 0.012 * q); m.rotation.z = 0.2 * (q - 1); S.add(m); return m; }));

// ---- tonbottnarna (094/085): ateljén högt upp, golv som rundar upp i en vägg, i fruktens ton ----
const DGY = 5, DANSG = new THREE.Group(); DANSG.position.y = DGY; scen.add(DANSG);
const BOTTEN = (() => { const g = new THREE.PlaneGeometry(8, 7.2, 1, 96), p = g.attributes.position, R = 0.5, Z0 = -0.45, L0 = 2.9, Bq = R * PI / 2;
  for (let i = 0; i < p.count; i++) { const l = 3.6 + p.getY(i), a = (l - L0) / R; if (l < L0) p.setXYZ(i, p.getX(i), 0, Z0 + L0 - l); else if (l < L0 + Bq) p.setXYZ(i, p.getX(i), R - R * Math.cos(a), Z0 - R * Math.sin(a)); else p.setXYZ(i, p.getX(i), R + l - L0 - Bq, Z0 - R); }
  g.computeVertexNormals(); const b = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(krit(2400, 2160, ['#FFFFFF', '#F6F6F6', '#ECECEC'], 0.6)) })); b.receiveShadow = true; DANSG.add(b); return b; })();
const TON = FRUKT.map(f => new THREE.Color(f.ton)), TONB = BOTTEN.material;
const DANS = FRUKT.map((f, i) => { const img = BILD[i].image, w = f.h * img.width / img.height, g = new THREE.PlaneGeometry(w, f.h); g.translate(0, f.h / 2, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(BILD[i]))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: BILD[i], emissiveIntensity: 0.1 });
  m.customDepthMaterial = djup(BILD[i]); m.castShadow = true; m.receiveShadow = false; DANSG.add(m); return { m, i }; });

// frukten n skuttar på sin botten: faller in på slag 0–1, studsar på varje slag (tyngre på basen), två små skutt, och hoppar ut uppåt på slag 5–6
function dansaSolo(n, s) { const o = DANS[n], b0 = TAL(n), xb = slag(s) - b0, u = ((xb % 1) + 1) % 1, h = FRUKT[n].h, bas = BAS.has(Math.floor(slag(s))) ? 1 : 0.5;
  TONB.color.copy(TON[n]); o.m.visible = true; let y = 0.035 * h * Math.sin(PI * u) ** 1.6, land = Math.exp(-7 * u) * bas, huk = 0;
  if (xb < 1) { const q = k01(xb); y = 0.8 * (1 - q * q); land = 0; }
  for (const b of [2, 4]) { const q = xb - b; if (q > -0.45 && q < 0) huk = Math.max(huk, 0.5 * Math.sin(PI * (q + 0.45) / 0.45)); if (q >= 0 && q < 1) { y = 0.16 * h * Math.sin(PI * q); land = 0; } }
  if (xb > 4.6 && xb < 5) huk = Math.sin(PI * (xb - 4.6) / 0.4);
  if (xb >= 5) { const q = xb - 5; y = 1.2 * q ** 1.3; land = 0; huk = 0; }   // det stora hoppet ut ur bild, mot skålen
  const S = vikt(slag(s)) * (xb > 1 && xb < 5 ? 1 : 0); o.m.position.set(0.022 * h * S, y, 0); o.m.rotation.set(0, 0, -0.07 * S);
  o.m.scale.set(1 + 0.05 * land + 0.06 * huk, 1 - 0.06 * land - 0.09 * huk, 1); }

// frukterna i skålen: faller in uppifrån från klippet och landar på taktettan, en liten studs, sedan ligger de still (gungar lite på slaget)
function frukterna(s) {
  DANS.forEach(o => { o.m.visible = false; });
  for (let n = 0; n < 10; n++) if (inom(s, T(TAL(n)), T(KLIPP(n)) + 0.02)) dansaSolo(n, s);
  const ute = s >= T(B.kompis);   // salladen är serverad i de små skålarna
  IS.forEach((o, n) => { const a = T(KLIPP(n)), z = T(LAND(n)), q = (s - a) / (z - a), Y = SKAL.position.y + 0.012 + o.y;
    o.m.visible = s >= a && !ute; if (!o.m.visible) return;
    const efter = s - z, studsa = efter > 0 && efter < 0.45 ? Math.exp(-7 * efter) * Math.sin(PI * efter / 0.45) : 0;
    o.m.position.set(SKAL.position.x + o.x, q < 1 ? Y + 0.62 * (1 - q * q) : Y + 0.02 * studsa + 0.002 * Math.sin(PI * (slag(s) / 2 + n * 0.4)), SKAL.position.z + o.z);
    o.m.scale.set(1 + (q >= 1 ? 0.08 * Math.exp(-9 * efter) : 0), 1 - (q >= 1 ? 0.12 * Math.exp(-9 * efter) : 0), 1); });
  SKAL.visible = !ute; SMA.forEach(S => { S.visible = ute && s < T(B.dans); });
  SKAL.scale.y = 1 - 0.03 * Math.max(0, ...IS.map((_, n) => { const e = s - T(LAND(n)); return e > 0 && e < 0.4 ? Math.exp(-9 * e) : 0; }));   // skålen tar emot frukten
}

// ---- figurerna: kaninen, musen och grodan, var sin v2-rigg i #kort. Bara den som ritas är synlig i #kort när kortets textur görs ----
VB.h = 1500;   // alla djur lika stora (format/bildutsnitt.md): kroppen lika stor, kaninens öron räknas inte
async function figur(mapp, topp, blink, FH) { const L = await v2rigg(mapp), G = L.figur(512, L.FOTTER, 1, $('figurer')), F = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp, hojd: FH, blink, kontakt: false }), SK = markskugga(0.24, 0.07); F.m.name = mapp; return { L, G, F, m: F.m, SK }; }
const KAN = await figur('kaninen-kanel', 31, 31, 0.44), MUS = await figur('musen-mille', 103, 31, 0.35), GRO = await figur('grodan-gurra', 150, 37, 0.33), FIGURER = [KAN, MUS, GRO];
const ATZ = 0.42, BAKOM = 0.02;   // bredvid bordet, till vänster
// var figurerna står: [från slag, till slag, x0, x1, z] med skutt på varje slag när x ändras. Efter klippet till dansen står de på gräset framför bordet
const VAG = { kan: [[B.in, B.in + 3, -1.1, -0.36, BAKOM]], mus: [[B.kompis, B.kompis + 3, -1.2, -0.34, ATZ]], gro: [[B.kompis + 1, B.kompis + 4, 1.3, 0.34, ATZ]] };
const DANSX = { kan: 0, mus: -0.34, gro: 0.34 }, DANSZ = 0.42;
const ATPLATS = { kan: 0, mus: -0.34, gro: 0.34 };   // bakom var sin liten skål på gräset framför bordet
function var_(k, s) { const b = slag(s);
  if (s >= T(B.dans)) return [DANSX[k], 0, DANSZ, 0];
  const [a, z, x0, x1, zz] = VAG[k][0]; if (b < a) return [x0, 0, zz, 0];
  if (b < z) { const q = (b - a) / (z - a), hopp = Math.abs(Math.sin(PI * (b - a))); return [lerp(x0, x1, q), 0.07 * hopp, zz, Math.sign(x1 - x0)]; }
  return s >= T(B.kompis) ? [ATPLATS[k], 0, ATZ, 0] : [x1, 0, zz, 0]; }

// dansen, samma för alla tre på samma slag: gung från fot till fot, tyngden på slaget, armarna upp på taktens etta och tvåa, ett skutt på basen varannan takt
function dansen(s) { const x = slag(s), S = vikt(x), ner = (1 + Math.cos(2 * PI * x)) / 2, takt = Math.floor((x - 1) / 4), iTakt = ((x - 1) % 4 + 4) % 4, skutt = takt % 2 === 1 && iTakt > 3 ? Math.sin(PI * (iTakt - 3)) : 0;
  return { S, ner, skutt, upp: mjuk(1 - Math.abs(iTakt - 1) / 1.2) }; }

function ritaFigur(k, F, s) { const { L } = F, [x, y, z, rikt] = var_(k, s), syns = k === 'kan' ? slag(s) >= B.in - 0.5 : slag(s) >= B.kompis - 0.5;
  F.m.visible = syns; F.SK.visible = syns; if (!syns) return;
  let f = L.blanda('glad', 'glad', 1), p = { ...L.POSE0, fram: [0, 0] }; [f, p] = L.vila(f, p, s + FORE); p.fram = [0, 0]; p.armar = [0, 0];
  const g = Math.sin(PI * slag(s) / 2); p.luta = 1.6 * g; p.oron = [-4 * g, 4 * g];
  const lag = (q, k2) => { if (k2 > 0) p = { ...p, ...L.blandaPose(p, { ...L.POSE0, ...q }, k2) }; };
  if (rikt) p.rikt = 0.5 * rikt;
  const D = dansen(s), dans = bump(T(B.dans), T(B.hejda), s, 0.4);
  if (dans) { p.luta += 3.5 * D.S * dans; p.strack = (p.strack || 0) + (-0.03 * D.ner + 0.05 * D.skutt) * dans; p.armar = [1, -1].map(i => dans * lerp(40 + 18 * i * D.S, 100 + 14 * i * D.S, D.upp)); p.benY = [-26 * Math.max(0, D.S) * dans, -26 * Math.max(0, -D.S) * dans]; f = L.blanda(f, D.skutt > 0.3 ? 'jatteglad' : 'glad', 1); }
  // äter: en tugga per slag från "mums", var och en ur sin lilla skål
  const ata = bump(T(B.mums), T(B.dans) - 0.2, s, 0.3); if (ata) { const tug = Math.abs(Math.sin(PI * slag(s))); lag({ ...L.POSER.haller, armar: [0, 30] }, ata); if (tug > 0.5) f = L.blanda(f, 'mums', ata); p.strack = (p.strack || 0) - 0.03 * tug * ata; }
  if (k === 'kan') {
    f = { ...f, titt: s > T(B.skal) && s < T(B.full) ? [11, 7] : f.titt };   // tittar ner i skålen medan vi räknar
    for (const [a, d] of [[T(B.in + 3), 2.6], [T(B.hejda) + 0.2, 3.2]]) [f, p] = vink(f, p, s - a, d, true);
    lag(L.POSER.pekar, bump(T(B.raknar), T(B.tal) - 0.3, s, 0.35));
    for (let n = 0; n < 10; n++) { const e = s - T(LAND(n)); if (e > 0 && e < 2.6) { const r = bump(0.1, 2.4, e, 0.3); p.oron = [p.oron[0] - 9 * r, p.oron[1] - 9 * r]; p.strack = (p.strack || 0) + 0.04 * Math.sin(PI * k01((e - 0.6) / 0.5)); f = L.blanda(f, n === 6 ? (e < 1.5 ? 'usch' : 'fnissig') : 'jatteglad', r); } }
    const ror = bump(T(B.ror), T(B.hor), s, 0.3); if (ror) lag({ ...L.POSER.haller, rikt: 0.6, armar: [0, 40 + 8 * Math.sin(2 * PI * slag(s) / 2)] }, ror);
    const hor = bump(T(B.hor), T(B.kompis + 2), s, 0.3); if (hor) { lag(L.POSER.lyssnar || {}, hor); p.oron = [p.oron[0] - 14 * hor, p.oron[1] - 14 * hor]; f = L.blanda(f, 'nyfiken', hor); }
  } else { for (const [a, d] of [[T(B.kompis + 4) + (k === 'gro' ? 0.4 : 0), 2.6], [T(B.hejda) + 0.2, 3.2]]) [f, p] = vink(f, p, s - a, d, true); }
  F.m.position.set(x, SIDA + 0.004 + y + (dans ? 0.05 * D.skutt * dans : 0), z); F.SK.position.set(x, SIDA + 0.0016, z + 0.004);
  L.rita(F.G, renaOgon(F.F.BL, f, s + FORE, true), p); }

async function figurerna(s, t) { const k = ['kan', 'mus', 'gro']; FIGURER.forEach((F, i) => ritaFigur(k[i], F, s)); scen.updateMatrixWorld(true);
  for (const F of FIGURER) { if (!F.m.visible) continue; FIGURER.forEach(o => o.G.setAttribute('display', o === F ? 'inline' : 'none')); await F.F.textur(t); } }

// skeden rör om i den stora skålen, en vridning per två slag
function skeden(s) { const k = bump(T(B.ror), T(B.hor), s, 0.3); SKED.visible = k > 0.05; if (!SKED.visible) return; const a = PI * slag(s) / 2;
  SKED.position.set(SKAL.position.x + 0.06 * Math.cos(a), SKAL.position.y + 0.03, SKAL.position.z + 0.04 * Math.sin(a)); SKED.rotation.set(0.2 * Math.sin(a), 0, 0.5 + 0.15 * Math.cos(a)); }

// ---- titeln: Fruktsallad, bokstav för bokstav på slagen, jordgubbsröd ----
const TITEL = await titeln(scen, 'Fruktsallad', 0.13, '#EE4B3B', 10); TITEL.G.position.set(0, 2.05 + HIM, 0);
function ritaTitel(s) { TITEL.G.visible = s < 12; if (!TITEL.G.visible) return; for (const { o, i } of TITEL.lista) { const e = studs((s - SLAG[1] - 0.15 * i) / 0.4); o.visible = e > 0.01; o.position.y = 0.007 * Math.sin(PI * (slag(s) - 0.18 * i)); o.rotation.z = 0.03 * Math.sin(PI * (slag(s) / 2 - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }

// ---- siffrorna: ett klistermärke ovanför skålen när frukten landar, sedan i en rad i överkant tills salladen är klar ----
const KR = kritan(cam); let NU = 0;
function siffror() { const s = NU; if (s > T(B.ror) + 0.3) return ''; let h = '';
  for (let n = 0; n < 10; n++) { const t0 = T(LAND(n)), sv = n + 1;
    if (s > t0 - 0.3 && s < t0 + 2.4 && cam.position.y < 4) { const [x, y0] = KR.skarm(v3(SKAL.position.x + 0.27, SKAL.position.y + 0.12, SKAL.position.z)), x2 = Math.min(x, 1740), y = Math.max(y0, 300); h += klistermarke(s, { x: x2, y, d: 190, t0, t1: t0 + 2.4, siffra: String(sv), tilt: [-5, 4, -3, 5][n % 4], ritFran: -0.1 }); }
    if (s > t0 + 2.1) h += klistermarke(s, { x: 960 + (n - 4.5) * 132, y: 92, d: 112, t0: t0 + 2.4, t1: T(B.ror) + 0.3, siffra: String(sv), tilt: [-4, 3, -2, 4][n % 4], gnistor: false }); }
  return h; }

const { ljus } = ljuset(scen, DAGSLJUS), DOF = djupskarpa(SC); ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();
async function bildruta(t) { const s = NU = t - FORE;
  SAKER.forEach((k, i) => { k.m.rotation.z = 0.035 * Math.sin(PI * (slag(s) / 2 + i * 0.13)); });
  { const d = cam.getWorldDirection(v3()), hdx = cam.position.y > 4 ? 0 : 0.85 * (cam.position.x + d.x * (-2.28 - cam.position.z) / d.z); MOLNEN.forEach(({ o, x }) => { o.position.x = x + hdx; }); }   // molnen står nästan still i bild (085)
  DANSG.visible = cam.position.y > 4; { const y = DANSG.visible ? DGY : 0; ljus.position.set(-2.2, 4 + y, 3); ljus.target.position.set(0, y, 0); ljus.target.updateMatrixWorld(); }
  ritaTitel(s); frukterna(s); skeden(s); SMA.forEach((S, j) => S.position.set(ATPLATS[['kan', 'mus', 'gro'][j]], SIDA, ATZ + 0.13));
  await figurerna(s, t); DOF.fokus(KAM.aktiv(t)); DOF.komp.render(); $('ov').innerHTML = siffror(); }

// ---- kameran: raka klipp på slaget mellan bordet och tonbottnarna, en lugn åkning i varje bild, kritringen bara i slutet ----
const V = (x, y, d, o = {}) => () => { const a = (o.v ?? 1.2) * PI / 180; return [v3(x + d * Math.sin(a), y + (o.dy ?? 0.1), d * Math.cos(a)), v3(x, y, 0), 30]; };
const SX = BX, VY = { himmel: V(0, 2.0 + HIM, 1.75, { v: 0, dy: -0.05 }), bord: V(-0.05, 0.28, 1.75, { v: -3 }), bordN: V(-0.1, 0.27, 1.25, { v: 3, dy: 0.08 }),
  skalN: V(-0.1, 0.27, 1.05, { v: -4, dy: 0.1 }), skalNN: V(SX - 0.12, TOP + 0.1, 0.8, { v: 3, dy: 0.1 }), solo: V(0, DGY + 0.3, 1.8, { v: -6, dy: 0.17 }), solo2: V(0, DGY + 0.3, 1.8, { v: 6, dy: 0.17 }),
  hor: V(-0.25, 0.3, 1.35, { v: 6 }), alla: V(0, 0.28, 1.6, { v: -4 }), allaN: V(0, 0.21, 1.35, { v: 4, dy: 0.08 }), dans: V(0, 0.3, 1.75, { v: -8, dy: 0.12 }), dansN: V(0, 0.28, 1.3, { v: 8, dy: 0.1 }), hejda: V(0, 0.3, 1.45, { v: 0, dy: 0.1 }) };
const KAM = kamera(cam, VY, { fovGlid: true, blur: () => 0.0015 });
const KAMERA = [[0, 'himmel'], [T(15) - 3.4, 'bord', 3.4, { v: 5, in: 0.9 }], [T(B.skal), 'bordN', 'klipp', { v: -5, in: 0.93 }], [T(B.raknar), 'skalN', 'klipp', { v: 5, in: 0.95 }]];
for (let n = 0; n < 10; n++) KAMERA.push([T(TAL(n)), n % 2 ? 'solo2' : 'solo', 'klipp', { v: n % 2 ? -10 : 10, in: 0.9 }], [T(KLIPP(n)), 'skalN', 'klipp', { v: n % 2 ? 4 : -4, in: n === 9 ? 0.85 : 0.94 }]);
KAMERA.push([T(B.full), 'skalNN', 'klipp', { v: -4, in: 0.92 }], [T(B.hor), 'hor', 2.4], [T(B.kompis), 'alla', 'klipp', { v: 4, in: 0.95 }], [T(B.mums), 'allaN', 'klipp', { v: -5, in: 0.94 }],
  [T(B.dans), 'dans', 'klipp', { v: 10, in: 0.88 }], [T(B.dans + 32), 'dansN', 'klipp', { v: -10, in: 0.92 }], [T(B.dans + 64), 'dans', 'klipp', { v: -10, in: 0.85 }], [T(B.hejda), 'hejda', 'klipp', { v: 3, in: 0.9 }]);
for (const [t, n, d, r] of KAMERA) { if (typeof d === 'number') KAM.glid(narmast(t + d) - d + FORE, d, n); else KAM.vy(t + FORE, n);
  if (r) { const h = KAM.VYER.at(-1), [v, a, hj, tx, ty] = h.fran, k = r.in ?? 0.965; h.till = [v + (r.v ?? 1.2), a * k, ty + (r.y ?? 0) + (hj - ty) * k, tx + (r.x ?? 0), ty + (r.y ?? 0)]; } }
KAM.irisVid(226.5 + FORE, v3(DANSX.kan, SIDA + 0.3, DANSZ), 420, { iris: [0, 1.0, 1.5, 2.2], len: true });
const PLAN = KAM.plan(DURATION);
window.FRASER = [3.2, 13, T(B.skal + 4), T(B.raknar + 4), ...Array.from({ length: 10 }, (_, n) => [T(TAL(n) + 3), T(LAND(n)) + 1.2]).flat(), T(B.full + 6), T(B.ror + 6), T(B.hor + 8), T(B.kompis + 6), T(B.mums + 6), T(B.dans + 8), T(B.dans + 40), T(B.hejda + 3)];   // för stills.sh

// ---- ljudet: bädden hel, Malin efter handlingen, plopp på varje landning ----
const MAL = [[1, T(B.in + 3) + 0.45], [2, T(B.skal) + 0.6], [3, T(B.raknar) + 0.45], ...Array.from({ length: 10 }, (_, n) => [4 + n, T(LAND(n)) + 0.55]), [14, T(B.full) + 0.5], [15, T(B.ror) + 0.45], [16, T(B.hor) + 0.7], [17, T(B.kompis + 4) + 0.5], [18, T(B.mums) + 0.6], [19, T(B.hejda) + 0.6]];
const RF = ['01-hej-kaninen', '02-stor-skal', '03-vi-raknar', '04-ett-banan', '05-tva-apple', '06-tre-apelsin', '07-fyra-jordgubbe', '08-fem-druvor', '09-sex-blabar', '10-sju-citron', '11-atta-paron', '12-nio-ananas', '13-tio-vattenmelon', '14-tio-frukter', '15-ror-ror', '16-vem-kommer', '17-musen-och-grodan', '18-mums', '19-hej-da'];
const E = (f, t, vol) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol });
starta({ RAD: [{ id: 'badd', s: 0, d: DURATION }], ROST: [], DURATION }, PLAN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.04], RIT: [],
  extra: [{ t: FORE, fil: 'assets/ljud/musik/playtime-groove.m4a', vol: 0.8, langd: SANG, fade: 2 },
    ...MAL.map(([n, t]) => ({ t: t + FORE, fil: `assets/ljud/roster/fruktsallad/${RF[n - 1]}.m4a`, vol: 2.5 })),
    ...Array.from({ length: 10 }, (_, n) => E(n === 9 ? 'pop/pop-2' : 'plopp/plopp-1', T(LAND(n)), n === 9 ? 0.6 : 0.3)),
    E('fniss/fniss-3', T(LAND(6)) + 1.6, 0.5), ...[0, 2, 4, 6].map(b => E('glas-klirr/glas-klirr-1', T(B.ror + b), 0.15)),
    ...[0, 1, 2].map(i => E(`hopp-mjuk/hopp-mjuk-${i + 1}`, T(B.in + i + 1), 0.4)), ...[0, 1, 2].map(i => E(`hopp-mjuk/hopp-mjuk-${i + 4}`, T(B.kompis + i + 1), 0.4)),
    ...[1, 2, 3, 4, 5, 6].map(b => E(`knaper-morot/knaper-morot-${b % 3 + 1}`, T(B.mums + b), 0.25))] });
