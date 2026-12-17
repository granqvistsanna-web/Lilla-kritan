// 086 Stor och liten: Kritans musik (format/kritans-musik.md), sorten "saken växer". En plats, lekplatsen, och kameran rör sig.
// Elefanten är stor och kycklingen liten. På gungbrädan flyger kycklingen upp och landar på elefantens huvud: den minsta är högst av alla.
// s = sångens tid (FORE = 0, sången har eget intro). Allt ligger på orden och slagen i storyboard/takt.mjs.
// Världen och kameran som 089 (rena kullar i två rader, slät himmel, LUGN), figurerna som 085 (två v2-riggar, var sitt kort).
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, starta, VB, DAGSLJUS } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { FORE, SANG, ORD, SLAG, REF } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE, PI = Math.PI;
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(PI * (slag(s) / n + f)), vikt = x => Math.sin(PI / 2 * Math.cos(PI * x));   // lk-figur 3c: ±1 på slaget
const pa = (lista, s, fore, efter, r) => Math.max(0, ...lista.map(a => bump(a - fore, a + efter, s, r)));
const inom = (s, a, b) => s >= a && s < b, studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
const skutt = (s, a, d = 0.45) => Math.sin(PI * k01((s - a) / d));   // ett skutt som börjar på a
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const kort = (map, w, h, x, y, z, G = scen) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map)); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1, side: THREE.DoubleSide }); m.position.set(x, y, z); G.add(m); return m; };

// ---- lekplatsen: gräs, två rena rader kullar, slät himmel, solen och tre moln (089). Inga gula eller grå ytor bakom figurerna ----
const BRED = 12;
{ const t = tex(krit(2048, 1200, ['#7FCB57', '#91D56A', '#70BD49'], 0.55)); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / 4;
  const g = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 4), new THREE.MeshLambertMaterial({ map: t })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 0.2); g.name = 'gräset'; scen.add(g); }
for (const [farg, hojd, rutaB, z, [a, b, tk]] of [[['#A9DC9B', '#B4E2A6', '#9DD58F'], 0.55, 6.0, -1.9, [1, 2, 1]], [['#5DB852', '#69C25D', '#52AB47'], 0.3, 4.6, -1.7, [1, 3, -1]]]) {
  const W = 2048, H = Math.round(W * hojd / rutaB), c = duk(W, H), x = c.getContext('2d'), y = i => { const u = PI * i / W; return H * (0.32 - tk * 0.15 * Math.cos(2 * a * u) - 0.07 * Math.cos(2 * b * u)); };
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + 7 - e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(5); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(W, H, farg, 0.4), 0, 0); x.restore();
  const t = tex(c); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / rutaB; const m = new THREE.Mesh(new THREE.PlaneGeometry(BRED, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.015, z); m.name = 'kullarna'; scen.add(m); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#4DB2EE', '#5CBBF1', '#45ABEA'], 0.15)), emissive: '#4DB2EE', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); scen.add(h); }   // slät klarblå himmel (087)
const [MOLN1, MOLN2, SOL] = await Promise.all([P + 'moln-mellan.png', P + 'moln-liten.png', P + 'sol-bok.png'].map(lad));
const himlen = (m, h, x, y, z) => ({ o: kort(m, h * m.image.width / m.image.height, h, x, y, z), x });
const MOLNEN = [himlen(MOLN1, 0.24, -1.1, 1.08, -2.28), himlen(MOLN2, 0.16, 0.15, 1.22, -2.29), himlen(MOLN1, 0.2, 1.7, 1.04, -2.28), himlen(SOL, 0.3, 0.85, 1.15, -2.3)];
const INTROMOLN = [himlen(MOLN1, 0.26, 0.98, 1.96, -1.3), himlen(MOLN2, 0.2, -0.95, 1.95, -1.0)];
const { KSKUGGA } = kortmotor(scen, null, { kskugga: ['38,70,30', 0.34, 0.2], mjuk: true });
const markskugga = (w, d) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), KSKUGGA); f.rotation.x = -PI / 2; f.renderOrder = 1; scen.add(f); return f; };

// ---- saker: grenen och stenen (vers 1), gungbrädan (planka + röd triangel, rekvisita/gungbrada) ----
const KVIST = await lad(RQ + 'kvist/cut/kvist.png'), GREN = kort(KVIST, 0.3, 0.3 * 295 / 1168, -1.0, SIDA + 0.03, 0.16); GREN.rotation.set(-1.15, 0, 0.05); GREN.name = 'grenen';
const STENC = (() => { const c = duk(400, 260), x = c.getContext('2d'), form = e => { x.beginPath(); x.moveTo(30 - e, 250); x.bezierCurveTo(20 - e, 120, 110, 20 - e, 210, 22 - e); x.bezierCurveTo(320, 24 - e, 384 + e, 140, 372 + e, 250); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(12); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(400, 260, ['#B59A82', '#C7AE96', '#A48A72'], 0.8), 0, 0); x.restore(); return tex(c); })();   // varm brungrå sten, inte grå bakom elefanten
const STEN = kort(STENC, 0.11, 0.0715, -0.76, SIDA + 0.034, 0.2); STEN.name = 'stenen';
for (const [m, w] of [[GREN, 0.3], [STEN, 0.12]]) { const f = markskugga(w, 0.05); f.position.set(m.position.x, SIDA + 0.0015, m.position.z + 0.004); }
const [PLK, TRI] = await Promise.all(['gungbrada-sving', 'gungbrada'].map(async n => tex(await bild(`${RQ}gungbrada/cut/${n}.png`))));   // obeskurna (lad beskär), så att px-måtten gäller
const BX = 0.75, BZ = -0.25, BH = 0.13, PL = 1.1, PK = PL / 944, LUT = Math.asin((BH - 0.012) / (PL / 2));   // plankan 944 px lång i bilden; LUT: en ände nere i gräset
const BRADA = new THREE.Group(); BRADA.position.set(BX, SIDA + BH, BZ); BRADA.name = 'gungbrädan'; scen.add(BRADA);
{ const m = kort(PLK, 1024 * PK, 1024 * PK, 0, (505 - 512) * PK, 0, BRADA); m.name = 'plankan'; }   // vridpunkten: plankans underkant mitt över triangeln (px 512, 505)
{ const k = BH / 179, m = kort(TRI, 1024 * k, 1024 * k, BX, SIDA + (682 - 512) * k, BZ - 0.004); m.name = 'triangeln'; }   // triangeln px 503–682: foten i gräset, toppen under plankan
{ const f = markskugga(0.34, 0.09); f.position.set(BX, SIDA + 0.0015, BZ + 0.01); }
// lekplatsen bakom (Sanna 2026-12-17: "maybe they can be at more playground style scene"): rutschkanan till vänster, sandlådan med spaden i mitten, gungan till höger.
// Befintlig rekvisita, en färg per sak. Den gula rutschkanan står till vänster bakom elefanten, aldrig bakom kycklingen. Gungans sits gungar svagt i takt
const RQB = async n => tex(await bild(`${RQ}${n}.png`)), [RUT, SANDL, SPADE, GUNGA, SITS] = await Promise.all(['rutschkana-gul/cut/rutschkana-gul', 'sandlada/cut/sandlada', 'spade-rod/cut/spade-rod', 'gunga-bla/cut/gunga-bla', 'gunga-bla/cut/gunga-bla-sving'].map(RQB));
const sak = (map, hojd, [y0, y1], x, z, namn) => { const k = hojd / (y1 - y0), m = kort(map, 1024 * k, 1024 * k, x, SIDA + (y1 - 512) * k, z); m.name = namn; const f = markskugga(0.8 * hojd, 0.12 * hojd); f.position.set(x, SIDA + 0.0015, z + 0.01); return { m, k }; };   // [y0, y1]: sakens topp och fot i bildens px
sak(RUT, 0.62, [131, 894], -1.9, -0.88, 'rutschkanan'); sak(SANDL, 0.15, [329, 696], -0.25, -0.78, 'sandlådan'); { const { m } = sak(SPADE, 0.19, [42, 981], -0.5, -0.74, 'spaden'); m.position.y += 0.06; m.rotation.z = 0.25; }
const GU = sak(GUNGA, 0.62, [193, 831], 2.0, -0.88, 'gungan'), GUNGSITS = new THREE.Group(); GUNGSITS.position.set(2.0 + (513 - 512) * GU.k, SIDA + (831 - 242) * GU.k, -0.878); scen.add(GUNGSITS);   // sitsen hänger i ställningens överliggare (px 513, 242)
{ const m = kort(SITS, 1024 * GU.k, 1024 * GU.k, 0, (242 - 512) * GU.k, 0, GUNGSITS); m.name = 'gungsitsen'; }
const TOPP = 0.074;   // plankans ovansida över vridpunkten (px 505 → 437)
const vinkel = s => { const ner = -LUT, upp = LUT, u = k01((s - ORD.tippar + 0.05) / 0.5), d = s > ORD.tippar + 0.4 ? 0.04 * Math.exp(-3 * (s - ORD.tippar - 0.4)) * Math.sin(9 * (s - ORD.tippar - 0.4)) : 0;
  return s < 70 ? lerp(ner, upp, mjuk(u)) - d : 0.4 * LUT; };   // efter mellanspelet har elefanten gått av: plankan vilar lite snett
const plankPunkt = (u, s) => { const a = vinkel(s), r = u * PL / 2; return v3(BX + r * Math.cos(a) - TOPP * Math.sin(a), SIDA + BH + r * Math.sin(a) + TOPP * Math.cos(a), BZ + 0.02); };   // u −1 … 1 längs plankan, på ovansidan

// ---- titeln och Fia (089). "Stor" stort, "och liten" smått, en färg: gungbrädans röda triangel ----
const TITEL = [await titeln(scen, 'Stor', 0.2, '#EE4B3B', 20), await titeln(scen, 'och liten', 0.085, '#EE4B3B', 12)]; TITEL[0].G.position.set(0, 2.42, 0); TITEL[1].G.position.set(0, 2.24, 0);
function ritaTitel(s) { TITEL.forEach((T, j) => { T.G.visible = s < 8.5; if (T.G.visible) for (const { o, i } of T.lista) { const e = studs((s - 0.4 - 0.7 * j - 0.07 * i) / 0.4); o.visible = e > 0.01; o.position.y = (j ? 0.005 : 0.01) * Math.sin(PI * (slag(s) - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(PI * (slag(s) / 2 - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }); }
const FIAD = '/assets/karaktarer/fjarilen-fia/premium/cut-slat/', [FV, FH, FK] = await Promise.all(['fia-wing-l', 'fia-wing-r', 'fia-body-ljus'].map(n => bild(FIAD + n + '.png')));
const FIAC = duk(1024, 1024), fq = FIAC.getContext('2d'), FT = tex(FIAC), FIAH = 0.15;
const rand = i => { const c = duk(1024, 1024), x = c.getContext('2d'); for (let k = 0; k < 24; k++) x.drawImage(i, 14 * Math.cos(k * PI / 12), 14 * Math.sin(k * PI / 12)); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, 1024, 1024); x.globalCompositeOperation = 'source-over'; x.drawImage(i, 0, 0); return c; };
const FDEL = { v: rand(FV), h: rand(FH), k: rand(FK) };
{ const x = FDEL.k.getContext('2d'); x.lineCap = 'round';
  for (const sx of [-1, 1]) { x.fillStyle = 'rgba(240,130,150,.75)'; x.beginPath(); x.ellipse(512 + sx * 76, 452, 24, 17, 0, 0, 7); x.fill(); x.fillStyle = '#FFFDF6'; x.beginPath(); x.ellipse(512 + sx * 46, 405, 25, 29, 0, 0, 7); x.fill(); x.fillStyle = '#2B2523'; x.beginPath(); x.ellipse(512 + sx * 45, 409, 17, 21, 0, 0, 7); x.fill(); x.fillStyle = '#FFFDF6'; x.beginPath(); x.ellipse(512 + sx * 50, 401, 6, 7, 0, 0, 7); x.fill(); }
  x.strokeStyle = '#FFE9DC'; x.lineWidth = 8; x.beginPath(); x.moveTo(488, 455); x.quadraticCurveTo(512, 482, 536, 455); x.stroke(); }
const FIA = new THREE.Mesh(new THREE.PlaneGeometry(FIAH * 1.6, FIAH * 1.6), urklipp(FT)); FIA.name = 'fjärilen'; scen.add(FIA);
// flykten: över titeln från höger, ner utanför dess vänstra ände, till elefantens huvud (8,4–9,6) och ut till höger
const FLYKT = [[0.6, 0.85, 2.7], [1.6, 0.5, 2.72], [2.6, 0.1, 2.68], [3.6, -0.36, 2.66], [4.6, -0.68, 2.55], [5.6, -0.95, 1.8], [6.6, -1.1, 1.2], [7.6, -1.12, 0.9], [8.6, -1.1, 0.74], [9.6, -1.02, 0.72], [10.6, -0.6, 0.95], [11.6, 0.3, 1.3], [12.6, 1.4, 1.5]];
function fiaPlats(s) { const q = Math.max(0, Math.min(FLYKT.length - 1.001, (s - FLYKT[0][0]) / 1.0)), i = Math.floor(q), u = q - i, Pp = n => FLYKT[Math.max(0, Math.min(FLYKT.length - 1, i + n))];
  const c = k => { const [a, b, d, e] = [-1, 0, 1, 2].map(n => Pp(n)[k]); return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u * u * u); }; return { x: c(1), y: c(2) }; }
function ritaFia(s) {
  FIA.visible = s > FLYKT[0][0] && s < 12.4; INTROMOLN.forEach(({ o, x }, i) => { o.visible = s < 9; o.position.x = x + (i % 2 ? -0.018 : 0.022) * (s + 3); }); if (!FIA.visible) return;
  const p = fiaPlats(s), q = fiaPlats(s + 0.08), slagv = Math.sin(2 * PI * 3.1 * s), w = 0.66 + 0.34 * slagv;
  fq.setTransform(1, 0, 0, 1, 0, 0); fq.clearRect(0, 0, 1024, 1024);
  for (const [b, vx] of [['v', 440], ['h', 584]]) { fq.save(); fq.translate(vx, 0); fq.scale(w, 1); fq.translate(-vx, 0); fq.drawImage(FDEL[b], 0, 0); fq.restore(); } fq.drawImage(FDEL.k, 0, 0); FT.needsUpdate = true;
  FIA.position.set(p.x, p.y - 0.012 * slagv, lerp(0.05, 0.3, mjuk((s - 5.4) / 1.4))); FIA.rotation.z = -Math.max(-0.4, Math.min(0.4, (q.x - p.x) * 5)); }
const HORISONT = new THREE.Group(); scen.add(HORISONT); scen.children.filter(m => m.isMesh && m.position.z < -1.6).forEach(m => HORISONT.add(m));

// ---- mellanspelet: en stor och en liten boll dansar på ren botten i en färg (som 085:s ateljé), ihop på slaget. Raka klipp till och från ----
const DGY = 5, DANSG = new THREE.Group(); DANSG.position.y = DGY; scen.add(DANSG);
{ const g = new THREE.PlaneGeometry(8, 7.2, 1, 96), p = g.attributes.position, R = 0.5, Z0 = -0.45, L0 = 2.9, B = R * PI / 2;   // golv som rundar av upp i en vägg
  for (let i = 0; i < p.count; i++) { const l = 3.6 + p.getY(i), a = (l - L0) / R; if (l < L0) p.setXYZ(i, p.getX(i), 0, Z0 + L0 - l); else if (l < L0 + B) p.setXYZ(i, p.getX(i), R - R * Math.cos(a), Z0 - R * Math.sin(a)); else p.setXYZ(i, p.getX(i), R + l - L0 - B, Z0 - R); }
  g.computeVertexNormals(); const b = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(krit(2400, 2160, ['#9ED9EC', '#AEE0F0', '#8FD0E6'], 0.5)) })); b.receiveShadow = true; DANSG.add(b); }
const BOLL = await lad(RQ + 'boll-rod/cut/boll-rod.png'), BOLLAR = [[0.36, -0.16], [0.12, 0.2]].map(([d, x]) => { const G = new THREE.Group(); G.position.set(x, 0, 0); DANSG.add(G);
  const m = kort(BOLL, d, d, 0, d / 2, 0, G); const f = new THREE.Mesh(new THREE.PlaneGeometry(d * 1.1, d * 0.3), KSKUGGA); f.rotation.x = -PI / 2; f.position.y = 0.002; G.add(f); return { G, m, f, d, x }; });
const BASS = SLAG.filter(a => a > 67.9 && a < 73.3);
function bollarna(s) { const x = slag(s), u = x - Math.floor(x), h = Math.sin(PI * u) ** 1.3, land = Math.max(0, Math.cos(PI * u)) ** 6;   // båda studsar på varje slag, landar på slaget
  BOLLAR.forEach(({ m, f, d, x: x0 }, i) => { const hh = (i ? 0.16 : 0.1) * h; m.position.y = d / 2 + hh; m.position.x = 0.015 * vikt(x / 2); m.scale.set(1 + 0.06 * land, 1 - 0.07 * land, 1); m.rotation.z = -0.2 * Math.sin(PI * x / 2) * (i ? 1.6 : 1); f.scale.setScalar(1 - 1.2 * hh); }); }

// ---- figurerna: elefanten och kycklingen, två v2-riggar, var sitt kort. Elefanten ca tre gånger så hög (manus: Sanna bestämmer) ----
VB.h = 1500;
const ny = async (mapp, topp, hojd, blink, namn) => { const L = await v2rigg(mapp), G = L.figur(512, L.FOTTER, 1, $('figurer')), F = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp, hojd, blink, kontakt: false });
  F.m.name = namn; L.rita(G, L.NEUTRAL, L.POSE0); G.remove(); return { L, G, F, m: F.m, BL: F.BL, E: hojd / (L.FOTTER - topp), sk: markskugga(0.6 * hojd, 0.2 * hojd), hojd }; };
const EH = 0.5, CH = 0.17;
const KYC = await ny('kycklingen-pip', 72, CH, 29, 'kycklingen'), ELE = await ny('elefanten-elsa', 125, EH, 41, 'elefanten');   // elefanten sist: skärpan följer den
const ans = (L, a, b, k, titt = [0, 0]) => ({ ...L.blanda(a, b ?? a, k ?? 0), armar: [0, 0], titt });
const vinka = (p, i, s, a, b, bas = 108, amp = 16) => { const k = bump(a, b, s, 0.35); if (!k) return 0; p.armar[i] = lerp(p.armar[i], bas + amp * Math.sin(2 * PI * 1.35 * (s - a)), k); p.luta += (i ? -2.5 : 2.5) * k; return k; };
const KRONA = 176;   // elefantens hjässa i riggens px (kroppens topp mellan öronen)

// refrängens koreografi, samma för båda: växer på varje "stor" (och armarna upp på "sträck"), hukar på varje "liten", klappar marken på "klappa", hoppar på "hopp"
function koreografi(s) { const R = REF.find(r => s > r.stor1[0] - 0.6 && s < r.hopp + 1.0), K = { vaxt: 0, upp: 0, huk: 0, klapp: 0, hopp: 0 }; if (!R) return K;
  const rad = (st, li) => { const v = st.reduce((a, t, i) => a + 0.33 * mjuk((s - t + 0.08) / 0.22), 0), slut = mjuk((s - li[0] + 0.2) / 0.25); return v * (1 - slut); };
  K.vaxt = Math.max(rad(R.stor1, R.liten1), rad(R.stor2, R.liten2)); K.upp = Math.max(bump(R.strack1 - 0.1, R.liten1[0] - 0.15, s, 0.2), bump(R.strack2 - 0.1, R.liten2[0] - 0.15, s, 0.2));
  K.huk = Math.max(pa(R.liten1, s, 0.1, 0.4, 0.14), pa(R.liten2, s, 0.1, 0.4, 0.14), bump(R.klappa - 0.15, R.klappa + 0.55, s, 0.15)); K.klapp = bump(R.klappa - 0.1, R.klappa + 0.55, s, 0.12);
  K.hopp = skutt(s, R.hopp - 0.05, 0.5); return K; }
// dansen (lk-figur 3c, 089): fyra slag med armarna i tur och ordning, fyra slag med båda uppe och små skutt
const DANSER = [[31.5, 34.5], [73.3, 78.4], [99.7, 106.5]];
function dansen(s) { const D = DANSER.find(([a, b]) => s > a - 0.5 && s < b + 0.5); if (!D) return { k: 0 };
  const k = bump(D[0] - 0.2, D[1], s, 0.4), x = slag(s), n = x - Math.ceil(slag(D[0]) - 0.15), nr = (1 + Math.cos(2 * PI * x)) / 2, upp = mjuk(0.5 - 2.5 * Math.sin(PI * n / 4));
  return { k, S: vikt(x), E: vikt(x - 0.22), A: vikt(x - 0.12), ner: nr, upp, skutt: upp * Math.abs(Math.sin(PI * x)) ** 1.2 }; }
const HANG = { e: 12, c: 0 }, UPP = { e: 112, c: 34 };   // elefantens armar: uppe ovanför gömzonen (26–80°); kycklingens vingar har ingen gömzon, −22 … 30°
function kropp(X, s, o) {   // takten, koreografin och dansen. o: { nyckel 'e'/'c', fas, k: hur mycket den gungar }
  const { L } = X, x = slag(s + o.fas), S = vikt(x), E = vikt(x - 0.22), nr = (1 + Math.cos(2 * PI * x)) / 2, k = o.k ?? 0.6;
  let f = ans(L, 'glad'), p = { ...L.POSE0, armar: [HANG[o.n], HANG[o.n]], fram: [0, 0] }; [f, p] = L.vila(f, p, s + o.fas); p.fram = [0, 0]; p.armar = [HANG[o.n], HANG[o.n]]; for (const n in p) if (Array.isArray(p[n])) p[n] = [...p[n]];   // egna listor varje bildruta: gang() ändrar benY på plats, och POSE0:s listor fick annars benet att krypa uppåt i filmen
  Object.assign(p, { luta: 2.2 * S * k, boj: 1.5 * E * k, strack: (0.01 - 0.028 * nr) * k, bred: 0.014 * nr * k });
  const K = koreografi(s), D = dansen(s); let skala = 1 + 0.2 * K.vaxt - 0.12 * K.huk, dy = 0, dx = 0;
  p.armar = p.armar.map(a => lerp(a, UPP[o.n], Math.max(K.upp, 0.6 * K.vaxt))); p.strack += 0.04 * K.upp - 0.05 * K.huk + 0.04 * K.hopp; p.bred += 0.04 * K.huk;
  if (K.klapp) { p.armar = p.armar.map(a => lerp(a, o.n === 'e' ? 8 : -18, K.klapp)); p.fram = [0.6 * K.klapp, 0.6 * K.klapp]; p.upp = -0.5 * K.klapp; }
  dy += (o.n === 'e' ? 0.06 : 0.035) * K.hopp; if (K.vaxt > 0.2 || K.upp > 0.3) f = ans(L, 'glad', 'jatteglad', Math.max(K.vaxt, K.upp)); if (K.huk > 0.4) f = ans(L, 'glad', 'kawaii', K.huk); if (K.hopp > 0.2) f = ans(L, 'glad', 'skrattar', 1);
  if (D.k > 0) { const dn = D.k, q = (1 + D.A) / 2, w = 1 - q, U = UPP[o.n], H0 = HANG[o.n];
    p.armar = [w, q].map((v, i) => lerp(p.armar[i], lerp(lerp(H0, U - (o.n === 'e' ? 0 : 6), v), U + (i ? 8 : -8) * D.A - 10 * D.ner * (o.n === 'e' ? 1 : 0.4), D.upp), dn));
    p.luta = lerp(p.luta, 4.5 * D.S, dn); p.boj = lerp(p.boj, 3 * D.E, dn); p.strack = lerp(p.strack, -0.035 * D.ner + 0.035 * D.skutt, dn); p.rikt = lerp(p.rikt, 0.2 * D.E, dn);
    dx += 0.01 * D.S * dn; dy += (0.016 * D.skutt + 0.003 * (1 - D.ner)) * dn * (o.n === 'e' ? 1 : 0.8); f = ans(L, 'glad', D.upp > 0.5 ? 'skrattar' : 'jatteglad', dn); }
  return { f, p, K, D, skala, dx, dy }; }
// gång: ett steg per ord (elefanten) eller små tripp (kycklingen), benet lyfts och kroppen gungar
const gang = (p, s, steg, hojd = 30) => { let dy = 0; for (const [a, b] of steg) { const u = k01((s - a) / (b - a)); if (u > 0 && u < 1) { const i = steg.indexOf(steg.find(q => q[0] === a)) % 2, l = Math.sin(PI * u); p.benY[i] -= hojd * l; p.luta += (i ? -2 : 2) * l; dy = 0.012 * l; } } return dy; };
// gå mellan platser: [tid, x, z]; mjukt mellan punkterna
const bana = (lista, s) => { let i = lista.findLastIndex(q => q[0] <= s); if (i < 0) return lista[0].slice(1); if (i >= lista.length - 1) return lista.at(-1).slice(1); const [a, x0, z0] = lista[i], [b, x1, z1] = lista[i + 1], u = mjuk(k01((s - a) / (b - a))); return [lerp(x0, x1, u), lerp(z0, z1, u)]; };

// elefanten: [tid, x, z]. Vers 1 kliver den in från vänster, över grenen på "gren" och stenen på "sten". Vers 2 till gungbrädans vänstra ände
const EZ = 0.1, ESTEG = [[10.75, 11.4], [12.1, 12.75], [13.25, 13.95], [14.22, 14.85], [14.95, 15.55]];
const EBANA = [[0, -1.3, EZ], [10.75, -1.3, EZ], [11.4, -1.24, EZ], [12.1, -1.24, EZ], [12.75, -1.18, EZ], [13.25, -1.18, EZ], [13.95, -1.1, EZ], [14.22, -1.1, EZ], [14.85, -0.92, EZ], [14.95, -0.92, EZ], [15.55, -0.72, EZ],
  [42.1, -0.72, EZ], [43.4, -0.08, -0.12]];   // går till gungbrädan med kycklingen bakom örat
const SITT = [ORD.bradan2 - 0.05, ORD.tippar], RES = [69.0, 71.0], EST2 = [0.15, 0.02];   // sätter sig på plankans ände på "tippar", reser sig i mellanspelet (utanför bild) och står framför gungbrädan
function elefanten(s) { const { L } = ELE, o = kropp(ELE, s, { n: 'e', fas: 0, k: s < 9.6 ? 0.45 : 0.7 }); let { f, p, dx, dy, skala } = o;
  dy += gang(p, s, ESTEG, 34) + 0.075 * Math.max(skutt(s, 14.22, 0.63), skutt(s, 14.95, 0.6));   // över grenen och stenen: ett högt kliv
  if (s < 10.4) { f.titt = [0, 0]; if (s > 7.2) f = ans(L, 'glad', 'jatteglad', bump(8.2, 10.2, s, 0.4), [0, -4 * bump(7.4, 9.8, s, 0.5)]); vinka(p, 0, s, 8.4, 10.0); }   // tittar på oss och på Fia
  if (inom(s, 10.4, 16.2)) { p.rikt += 0.35 * bump(10.5, 16.0, s, 0.4); f.titt = [6, 6]; }   // går åt höger och tittar ner på fötterna
  if (inom(s, 18.3, 20.8)) { const k = bump(ORD.titta - 0.2, 20.7, s, 0.35); p.rikt += 0.45 * k; p.luta -= 5 * k; p.upp = -0.6 * k; p.strack -= 0.04 * k; f = ans(L, 'glad', 'nyfiken', k, [12 * k, 6 * k]); if (s > ORD.gar - 0.1) f = ans(L, 'glad', 'jatteglad', bump(ORD.gar - 0.1, 21.0, s, 0.2), [10, 4]); }
  if (inom(s, 34.3, 41.2)) { const v = bump(34.4, 36.9, s, 0.4), h = bump(ORD.litenVan[0], ORD.litenVan[0] + 1.3, s, 0.3), g = bump(ORD.litenVan[1], ORD.bakom, s, 0.3); p.rikt += -0.45 * v - 0.45 * h + 0.45 * g; f = ans(L, 'glad', 'nyfiken', Math.max(v, h, g), [-12 * (v + h) + 12 * g, 0]); }   // letar: åt vänster, sedan åt höger
  const ora = bump(ORD.bakom + 0.1, ORD.bort - 0.2, s, 0.3); if (ora) { p.oron = [p.oron[0], p.oron[1] - 26 * ora]; f = ans(L, 'glad', s > ORD.hej - 0.1 ? 'jatteglad' : 'forvanad', ora, [12 * ora, -6 * ora]); p.rikt += 0.35 * ora; }   // örat lyfts: där är den!
  if (inom(s, 42.0, 47.0)) { p.rikt += 0.35 * bump(42.1, 43.5, s, 0.3); dy += gang(p, s, [[42.1, 42.75], [42.75, 43.4]], 28); if (s > 43.4) f = ans(L, 'glad', 'jatteglad', bump(43.5, 46.9, s, 0.3), [12, 0]); }
  // bryggan: stampar på "tung", vänder sig mot plankan och sätter sig på "tippar". Sitter kvar tills kycklingen landat
  const tung = bump(ORD.tung - 0.1, ORD.tung + 0.5, s, 0.12); if (tung) { p.benY = [p.benY[0] - 30 * tung, p.benY[1]]; p.strack -= 0.05 * bump(ORD.tung + 0.1, ORD.tung + 0.55, s, 0.1); p.luta -= 3 * tung; f = ans(L, 'glad', 'stolt', tung); }
  const sitt = s > 70 ? 0 : mjuk(k01((s - SITT[0]) / (SITT[1] - SITT[0]))); let pos;
  if (sitt > 0) { const A = v3(-0.08, SIDA, -0.12), B = plankPunkt(-0.86, s); B.z = BZ + 0.035; pos = A.lerp(B, sitt); pos.y += 0.05 * Math.sin(PI * sitt); p = { ...p, ...Object.fromEntries(Object.entries(L.blandaPose('neutral', 'sitter', sitt)).filter(([n]) => ['ben', 'benY', 'sank', 'bred'].includes(n))) };
    pos.y -= 0.06 * sitt; if (s > ORD.tippar) f = ans(L, 'glad', s > ORD.huvud - 0.3 ? 'jatteglad' : 'nyfiken', 1, s < ORD.huvud ? [8, -10] : [0, -12]); if (s > ORD.underbart - 0.2) f = ans(L, 'glad', 'skrattar', 1, [0, -10]); }
  else if (s > 70) { const [x, z] = EST2; pos = v3(x, SIDA, z); }
  else { const [x, z] = bana(EBANA, s); pos = v3(x, SIDA, z); }
  // slutet: hand, stor, stort, tack
  if (s > 89) { vinka(p, 0, s, ORD.hejDa[0] - 0.1, ORD.hejDa[1] - 0.2, 108, 14); vinka(p, 0, s, ORD.hejDa[2], ORD.hejDa[3], 112, 18); vinka(p, 0, s, ORD.vinka[0] - 0.1, ORD.vinka[1] - 0.1, 118, 22); vinka(p, 0, s, ORD.tack - 0.1, 99.6, 110, 16); vinka(p, 0, s, 106.8, 110.8, 110, 16);
    if (inom(s, 89, 99.6)) f = ans(L, 'glad', 'jatteglad', 0.6, inom(s, ORD.hejDa[3] - 0.1, ORD.vinka[0]) || inom(s, ORD.vinka[1], ORD.tack) ? [0, -12] : [0, 0]); }
  if (inom(s, 106.2, 107.4)) { const h = skutt(s, 106.4, 0.6); dy += 0.06 * h; p.strack += 0.04 * h; f = ans(L, 'glad', 'skrattar', 1); }
  ELE.m.position.set(pos.x + dx, pos.y + 0.004 + dy, pos.z); ELE.m.scale.setScalar(skala); ELE.sk.visible = sitt < 0.5; ELE.sk.position.set(pos.x, SIDA + 0.0016, pos.z + 0.004); ELE.sk.scale.setScalar(skala * (1 - 3 * dy));
  ELE.pose = p; return [renaOgon(ELE.BL, f, s), p]; }
// elefantens hjässa i världen (kycklingen står där i refräng 3), med kroppens sträckning
const hjassa = p => ELE.m.localToWorld(v3(0, (ELE.L.FOTTER - KRONA - (p.sank || 0)) * ELE.E * (1 + (p.strack || 0)), -0.012));
// örat: där kycklingen gömmer sig (bakom högra örat, sett från oss)
const orat = () => ELE.m.localToWorld(v3((830 - 512) * ELE.E, (ELE.L.FOTTER - 470) * ELE.E, -0.03));

// kycklingen: trippar in från höger, gömmer sig bakom örat, går till gungbrädan, flyger och landar på huvudet
const CZ = 0.14, CSTEG = [15.72, 16.3, 16.62, 17.28, 17.62, 17.86].map(a => [a - 0.04, a + 0.24]);
const CBANA = [[0, 1.15, CZ], [15.7, 1.15, CZ], [18.1, 0.1, CZ]];   // stannar mellan elefanten och gungbrädan
const GOM = [34.7, 36.1], FRAM = [ORD.orat - 0.05, ORD.hej], NER = [43.0, ORD.klattra], UPPA = [ORD.klattra, ORD.pa], CU = 0.4, CMARK = 0.6;   // åker med bakom örat till gungbrädan, skuttar ner och upp på den låga änden
const FLYG = [ORD.upp[2] + 0.05, ORD.huvud];
function kycklingen(s, Ep) { const { L } = KYC, o = kropp(KYC, s, { n: 'c', fas: 0.35, k: 0.8 }); let { f, p, dx, dy, skala } = o, pos, rot = 0;
  dy += gang(p, s, CSTEG, 24);
  if (inom(s, 15.6, 18.3)) f = ans(L, 'glad', 'kawaii', 0.6, [-8, 6]);
  if (inom(s, ORD.titta, 21)) f = ans(L, 'glad', 'jatteglad', bump(ORD.titta, 21, s, 0.3), [-12, -10]);
  if (s < GOM[0]) { const [x, z] = bana(CBANA, s); pos = v3(x, SIDA, z); }
  else if (s < FRAM[0]) { const A = v3(0.1, SIDA, CZ), B = orat(), u = k01((s - GOM[0]) / (GOM[1] - GOM[0])); pos = A.lerp(B, mjuk(u)); pos.y += 0.22 * Math.sin(PI * u); f = ans(L, 'glad', 'fnissig', 1, [-10, 0]); }   // två skutt upp bakom örat, elefanten tittar åt andra hållet
  else if (s < NER[0]) { const B = orat(), ut = mjuk(k01((s - FRAM[0]) / 0.5)); pos = B.add(v3(0.075 * ut, 0.035 * ut, 0)); f = ans(L, 'glad', 'jatteglad', ut, [-12, 0]); p.rikt -= 0.3 * ut; vinka(p, 0, s, ORD.hej - 0.1, ORD.bort - 0.1, 30, 8); }   // tittar fram på "örat", vinkar på "hej"
  else if (s < UPPA[0]) { const A = orat().add(v3(0.075, 0.035, 0)), B = v3(CMARK, SIDA, CZ), u = k01((s - NER[0]) / (NER[1] - NER[0])); pos = A.lerp(B, mjuk(u)); pos.y += 0.1 * Math.sin(PI * u); p.rikt += 0.3; f = ans(L, 'glad', 'jatteglad', 1, [8, 0]); }
  else if (s < FLYG[0]) { const P0 = plankPunkt(CU, s), u = k01((s - UPPA[0]) / (UPPA[1] - UPPA[0])); pos = u < 1 ? v3(CMARK, SIDA, CZ).lerp(P0, mjuk(u)) : P0; if (u < 1) pos.y += 0.1 * Math.sin(PI * u); rot = u >= 1 ? vinkel(s) : 0;
    if (s > ORD.tippar + 0.2 && s < ORD.upp[0]) f = ans(L, 'glad', 'forvanad', bump(ORD.tippar + 0.2, ORD.upp[0], s, 0.25), [-6, 6]);
    const hu = Math.max(...ORD.upp.map((a, i) => (0.6 + 0.3 * i) * skutt(s, a - 0.04, 0.34))); dy += 0.06 * hu; if (s > ORD.upp[0] - 0.1) f = ans(L, 'glad', 'jatteglad', 1, [-6, 0]); }
  else if (s < FLYG[1] || s < 70) { const A = plankPunkt(CU, FLYG[0]), B = hjassa(Ep), u = k01((s - FLYG[0]) / (FLYG[1] - FLYG[0])), e = mjuk(u);   // en låg, mjuk båge och flaxar; landar mjukt på huvudet
    pos = u < 1 ? v3(lerp(A.x, B.x, e), lerp(A.y, B.y, e) + 0.18 * Math.sin(PI * u), lerp(A.z, B.z + 0.01, e)) : B.setZ(B.z + 0.01); f = ans(L, 'glad', u < 1 ? 'jatteglad' : 'skrattar', 1, [-4, 0]);
    if (u < 0.97) { const w = Math.sin(2 * PI * 4.5 * s); p.armar = [8 + 22 * w, 8 + 22 * w]; p.ben = [10, 10]; p.strack += 0.03; } rot = 0.25 * Math.sin(PI * u) * (u < 1 ? 1 : 0); }
  else pos = hjassa(Ep).setZ(ELE.m.position.z + 0.003);   // mellanspelet, refräng 3, slutet: på huvudet
  if (s > FLYG[1]) { skala = 1 + 0.12 * (skala - 1); f.titt = [0, 0]; }   // på huvudet växer den inte lika mycket
  // slutet: en liten fot på "tå", vinkar på "små", "smått" och "tack"
  if (s > 89) { const t = bump(ORD.ta - 0.15, ORD.ta + 0.9, s, 0.15); p.benY = [p.benY[0] - 40 * t, p.benY[1]]; p.ben = [p.ben[0] + 18 * t, p.ben[1]]; vinka(p, 1, s, ORD.smaB - 0.1, ORD.vinka[0], 30, 8); vinka(p, 1, s, ORD.vinka[1] - 0.1, ORD.tack, 26, 5); vinka(p, 1, s, ORD.tack - 0.1, 99.6, 30, 8); vinka(p, 1, s, 106.8, 110.8, 30, 8);
    if (inom(s, 89, 99.6)) f = ans(L, 'glad', 'jatteglad', 0.7); }
  KYC.m.position.set(pos.x + dx, pos.y + 0.003 + dy, pos.z); KYC.m.rotation.z = rot; KYC.m.scale.setScalar(skala); const mark = pos.y < SIDA + 0.02;
  KYC.sk.visible = mark; KYC.sk.position.set(pos.x, SIDA + 0.0016, pos.z + 0.004); KYC.sk.scale.setScalar(1 - 6 * dy);
  return [renaOgon(KYC.BL, f, s), p]; }

// ---- kameran (som 089): SK = [tid, glidning dit (0 = klipp på raden), s → [mål, varv°, höjd°, avstånd], oskärpa]. Högst tre bilder per refräng, LUGN ----
const u = (s, a, b) => k01((s - a) / (b - a)), m3 = (x, y, z = 0) => v3(x, SIDA + y, z), G2 = PI / 180, LUGN = 0.65;
const EX = s => bana(EBANA, s)[0], CX = s => bana(CBANA, s)[0];
const refr = (R, mal, sp) => { const [a, b, c] = [R.stor1[0], R.liten1[0], R.stor2[0]].map(t => t - 0.3), slut = R.hopp + 0.9; return [
  [a, 0, s => [mal.hel, lerp(-12, 8, u(s, a, b)) * sp, lerp(6, 8, u(s, a, b)), lerp(2.35, 2.15, u(s, a, b))]],   // "stor … sträck din hand": båda, helbild
  [b, 0, s => [mal.nara, lerp(8, -6, u(s, b, c)) * sp, 6, lerp(1.0, 0.92, u(s, b, c))], 0.003],   // "liten, liten, klappa sand": nära den lilla
  [c, 0, s => [mal.hel, lerp(10, -8, u(s, c, slut)) * sp, lerp(9, 6, u(s, c, slut)), lerp(2.05, 1.85, u(s, c, slut))]]]; };   // "stor … sedan hopp"
const SK = [
  [0, 0, s => [v3(0, 2.33, 0), 0, -1.5, lerp(1.78, 1.62, u(s, 0, 4))]],   // titeln i himlen
  [4.4, 2.9, s => [m3(-0.85, 0.3), lerp(14, 4, u(s, 4.4, 8)), 9, lerp(2.6, 2.3, u(s, 5, 8))]],   // ner till lekplatsen med Fia
  [7.6, 1.3, s => [m3(-1.25, 0.3, EZ), lerp(-6, 6, u(s, 7.6, 10.4)), 5, lerp(1.45, 1.3, u(s, 8, 10.4))], 0.003],   // elefanten tittar på oss
  [10.4, 0, s => [m3(EX(s) + 0.05, 0.09, EZ), lerp(-10, 4, u(s, 10.4, 13.0)), 6, 0.85], 0.003],   // "Stora ben": fötterna
  [13.0, 0, s => [m3(-0.95, 0.22, EZ), lerp(-6, 6, u(s, 13, 15.6)), 10, 1.95]],   // "över gren och sten": helbild
  [15.6, 0, s => [m3(CX(s), 0.05, CZ), lerp(10, -2, u(s, 15.6, 18.3)), 3, 0.62], 0.004],   // "små, små tår": nere vid marken
  [18.3, 1.4, s => [m3(-0.3, 0.25, 0.12), lerp(-4, 6, u(s, 18.3, 20.8)), 7, 2.25]],   // "titta, vem": upp, och där är kycklingen
  ...refr(ORD.refr1, { hel: m3(-0.3, 0.27, 0.12), nara: m3(0.1, 0.09, CZ) }, 1),
  [31.4, 0.9, s => [m3(-0.3, 0.27, 0.12), lerp(8, -6, u(s, 31.4, 34.4)), 7, lerp(2.1, 1.95, u(s, 31.4, 34.4))]],   // dansen i musiken
  [34.3, 1.1, s => [m3(-0.55, 0.3, EZ), lerp(-6, 4, u(s, 34.3, 36.6)), 6, 1.6]],   // kycklingen skuttar bakom örat
  [36.6, 0, s => [m3(-0.72, 0.3, EZ), lerp(-8, 6, u(s, 36.6, 39.4)), 5, lerp(1.25, 1.15, u(s, 36.6, 39.4))], 0.003],   // "Liten vän": elefanten letar
  [39.4, 1.0, s => [m3(-0.6, 0.36, EZ), lerp(6, 0, u(s, 39.4, 42)), 5, 0.95], 0.003],   // "bakom örat, hej igen"
  [42.0, 0, s => [m3(0.2, 0.22, -0.05), lerp(-8, 4, u(s, 42, 44.7)), 12, 2.6]],   // "Bort till brädan, klättra på"
  [44.7, 1.3, s => [m3(0.45, 0.25, -0.12), lerp(6, -2, u(s, 44.7, 47)), 8, 2.25]],   // "plats för båda två": helbild
  ...refr(ORD.refr2, { hel: m3(0.45, 0.27, -0.12), nara: m3(0.96, 0.2, BZ) }, -1),
  [57.6, 0, s => [m3(-0.08, 0.3, -0.12), lerp(-6, 2, u(s, 57.6, 59.4)), 6, 1.3], 0.003],   // "En är tung"
  [59.4, 0.4, s => [m3(0.96, 0.22, BZ), lerp(4, -2, u(s, 59.4, 60.5)), 6, 0.95], 0.003],   // "en är lätt"
  [60.5, 0, s => [m3(0.5, 0.26, -0.18), lerp(-8, 4, u(s, 60.5, 63.2)), 8, 2.3]],   // "brädan tippar"
  [63.2, 0, s => [m3(0.65, 0.42, -0.2), lerp(4, -6, u(s, 63.2, 66.2)), 5, 2.4]],   // "Upp, upp, upp, vilken fart": flygturen
  [66.0, 0.7, s => [m3(0.28, 0.52, -0.2), lerp(-4, 6, u(s, 66, 68)), 5, 1.4], 0.003],   // "på ett huvud, underbart"
  [SLAG.find(a => a > 67.9), 0, s => [v3(0, DGY + 0.16, 0), lerp(-8, 8, u(s, 68, 73.3)), 8, 1.35]],   // bollarna på ren botten
  [SLAG.find(a => a > 73.2), 0, s => [m3(EST2[0], 0.36, EST2[1]), lerp(8, -6, u(s, 73.3, 78.5)), 6, lerp(1.6, 1.45, u(s, 73.3, 78.5))]],   // de två dansar
  ...refr(ORD.refr3, { hel: m3(EST2[0], 0.36, EST2[1]), nara: m3(EST2[0], 0.6, EST2[1]) }, 1).map(([a, g, fn, o], n) => [a, g, s => { const [m, v, e, d] = fn(s); return [m, v, e, d * [0.8, 1.0, 0.85][n]]; }, o]),
  [89.1, 0, s => [m3(EST2[0] - 0.17, 0.32, EST2[1]), lerp(-6, 2, u(s, 89.1, 90.8)), 4, 0.8], 0.003],   // "Hej då hand"
  [90.8, 0, s => [m3(EST2[0], 0.55, EST2[1]), lerp(2, -4, u(s, 90.8, 91.9)), 4, 0.7], 0.004],   // "hej då tå": kycklingens fot
  [91.9, 0.9, s => [m3(EST2[0], 0.4, EST2[1]), lerp(-6, 6, u(s, 91.9, 94.8)), 6, 1.45]],   // "hej då stor och hej då små"
  [94.8, 0, s => [m3(EST2[0] + 0.15, 0.35, EST2[1]), lerp(8, -4, u(s, 94.8, 97.3)), 9, 2.0]],   // "Vinka stort, vinka smått"
  [97.3, 1.1, s => [m3(EST2[0], 0.4, EST2[1]), lerp(-4, 4, u(s, 97.3, 99.7)), 5, 1.35]],   // "tack för allt det kul vi fått"
  [99.7, 1.2, s => [m3(EST2[0] + 0.1, 0.35, EST2[1]), lerp(10, -8, u(s, 99.7, 106.5)), 7, 1.9]],   // dansen
  [106.4, 1.4, s => [m3(EST2[0], 0.5, EST2[1]), lerp(-4, 3, u(s, 106.4, 110.8)), 4, 1.15], 0.003]];   // sista skuttet, vinka, kritringen
const vyn = (i, s) => { const [m, a, e, d] = SK[i][2](s); return [m.x, m.y, m.z, a * LUGN, e, Math.log(d), SK[i][3] ?? 0.0018]; };
function kameran(s) {
  const i = Math.max(0, SK.findLastIndex(a => a[0] <= s + 1e-6)), d = SK[i][1], k = d ? mjuk((s - SK[i][0]) / d) : 1, B = vyn(i, s), A = k < 1 ? vyn(i - 1, s) : B;
  const [x, y, z, a, e, ld, blur] = B.map((b, j) => lerp(A[j], b, k)), r = Math.exp(ld), M = v3(x, y, z);
  cam.fov = 30; cam.position.set(x + r * Math.sin(a * G2) * Math.cos(e * G2), y + r * Math.sin(e * G2), z + r * Math.cos(a * G2) * Math.cos(e * G2));
  HORISONT.rotation.y = a * G2; cam.lookAt(M); cam.rotation.z += 0.004 * Math.sin(0.45 * s); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return { mal: M, blur, ap: blur > 0.0025 ? 0.011 : 0.002 };
}

// ---- bildrutan ----
const { ljus } = ljuset(scen, DAGSLJUS); scen.children.at(-1).visible = false; const DOF = djupskarpa(SC);
const RINGEN = v3();
async function figur(X, t, f, p) { $('figurer').append(X.G); X.L.rita(X.G, f, p); scen.updateMatrixWorld(true); await X.F.textur(t); X.G.remove(); }
async function bildruta(t) { const s = t - FORE, FOK = kameran(s);
  ritaTitel(s); ritaFia(s); MOLNEN.forEach(({ o, x }) => { o.position.x = x - 0.003 * s; });
  DANSG.visible = cam.position.y > 4; { const y = DANSG.visible ? DGY : 0; ljus.position.set(-2.2, 4 + y, 3); ljus.target.position.set(0, y, 0); ljus.target.updateMatrixWorld(); }
  if (DANSG.visible) bollarna(s);
  BRADA.rotation.z = vinkel(s); BRADA.updateMatrixWorld(true); GUNGSITS.rotation.z = 0.1 * gunga(s, 4);   // gungar lugnt, ett varv på fyra slag
  const [ef, ep] = elefanten(s); ELE.m.updateMatrixWorld(true); const [cf, cp] = kycklingen(s, ep);
  RINGEN.copy(ELE.m.position); RINGEN.y += 0.42;
  await figur(KYC, t, cf, cp); await figur(ELE, t, ef, ep);
  DOF.fokus(FOK); DOF.komp.render(); }
const KAMERA = kamera(cam, { x: () => [v3(0, 1, 3), v3(0, 1, 0), 30] }, { blur: () => 0.002 }); KAMERA.vy(0, 'x');   // bara för kritringen i slutet
KAMERA.irisVid(SANG - 1.6 + FORE, RINGEN, 420, { iris: [0, 1.1, 1.45, 2.2], len: true });
const PLAN = KAMERA.plan(DURATION);
const E_ = 'assets/ljud/effekter/', ljud = [['fladder/fladder-1', 1.2, 0.15], ...ESTEG.map(([a], i) => [`steg/steg-${i % 3 + 1}`, a + 0.45, 0.3]), ...CSTEG.map(([a], i) => [`smasteg/smasteg-${i % 2 + 1}`, a + 0.1, 0.2]),
  ['duns/duns-1', ORD.tung + 0.15, 0.3], ['hopp-mjuk/hopp-mjuk-1', ORD.latt, 0.2], ['gung-knarr/gung-knarr-1', ORD.tippar - 0.05, 0.3], ['duns/duns-2', ORD.tippar + 0.05, 0.25],
  ['swoosh/swoosh-1', FLYG[0], 0.22], ['fladder/fladder-1', FLYG[0] + 0.3, 0.18], ['landa-mjuk/landa-mjuk-1', ORD.huvud - 0.05, 0.3], ['jippi/jippi-4', ORD.underbart + 0.4, 0.3]];
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, PLAN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/086-stor-och-liten/sang.m4a', vol: 2.2 },
  ...ljud.map(([f, t, vol]) => ({ t: t + FORE, fil: `${E_}${f}.m4a`, vol }))] });
