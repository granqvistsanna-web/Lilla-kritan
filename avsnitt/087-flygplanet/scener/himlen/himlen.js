// 087 Flygplanet: Kritans musik (format/kritans-musik.md), sorten "vi åker", i luften. Planet står nästan still i bild och världen rullar åt vänster,
// som landet i 082 och 083 (083:s spar.js är förlagan). Körprovet (grind 1): refräng 1, lågt över gården.
// s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { FORE, SANG, ORD, SLAG, REFR } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE + 0.9;
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f));
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };

// ---- farten: hur långt planet flugit. ponytail: jämn fart hela sången, FART-listan ur 083 när starten och landningen byggs ----
const FARTEN = 0.9, vag = s => FARTEN * s;
const HOJD = 1.5, PY = SIDA + HOJD;   // planets mitt över marken: lågt över gården

// ---- landet långt under: marken och kullarna är remsor som rullar (speglas i skarven), som 083 ----
const BRED = 30, remsor = [];
const remsa = (c, rutaB, djupB, o = {}) => { const m = tex(c); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = BRED / rutaB; remsor.push({ m, rutaB, k: o.k ?? 1 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(BRED, djupB), o.kort ? urklipp(m) : new THREE.MeshLambertMaterial({ map: m })); scen.add(p); return p; };
{ const g = remsa(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040']), 3.2, 12); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA, -4); }
for (const [farg, k, z, hojd, rutaB, a, b] of [[['#93CB7E', '#A6D892', '#80BC6B'], 0.3, -8.5, 1.0, 5.4, 0.17, 0.05], [['#79BE5C', '#8ECC72', '#68AE4C'], 0.45, -7.0, 0.7, 4.2, -0.12, 0.06]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(Math.PI * i / W) + b * Math.cos(3 * Math.PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const m = remsa(q, rutaB, hojd, { k, kort: true }); m.position.set(0, SIDA + hojd / 2 - 0.02, z); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 888, ['#2FA3EC', '#4BB5F4', '#1E90DE'], 0.5)), emissive: '#2FA3EC', emissiveIntensity: 0.12 })); h.position.set(0, 6, -9); scen.add(h); }   // 083:s klarblå himmel

// ---- gården under: saker som står på marken, i ett band som börjar om (L) ----
const { kort } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true });
// kon ur ko-fyra-riggen (Sanna 2026-12-15: "use more new cow"), ihopritad på en duk som i 077: lagren, ögonen, munnen och kinderna i kod
async function koBild() {
  const rig = await fetch(`${RQ}ko-fyra/ko-rigg.json`).then(r => r.json());
  const lager = await Promise.all(rig.lager.map(d => bild(`${RQ}ko-fyra/${d === 'body' ? rig.kropp : rig.delar[d].fil}`)));
  const c = duk(rig.storlek, rig.storlek), q = c.getContext('2d'); for (const i of lager) q.drawImage(i, 0, 0);
  q.fillStyle = rig.kind_farg; q.globalAlpha = 0.55; for (const [x, y, r] of rig.kinder) { q.beginPath(); q.ellipse(x, y, r, r * 0.7, 0, 0, 7); q.fill(); } q.globalAlpha = 1;
  for (const [x, y, r] of rig.oga) { q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x, y, r, r * 1.15, 0, 0, 7); q.fill();
    q.fillStyle = '#fff'; q.beginPath(); q.arc(x - r * 0.35, y - r * 0.4, r * 0.35, 0, 7); q.fill(); }
  const [x, y, w] = rig.mun; q.strokeStyle = '#4A2A1E'; q.lineWidth = 6; q.lineCap = 'round';
  q.beginPath(); q.moveTo(x - w / 2, y); q.quadraticCurveTo(x, y + w * 0.35, x + w / 2, y); q.stroke();
  return tex(trim(c));
}
const [[T1, T2, T3, LADA, HONA, HOBAL, STAKET, MOLNS, MOLNM, MOLNL, SOL, HOSTACK, HONSHUS, GRIND, BLOMMOR, EK], KO] = await Promise.all([Promise.all([P + 'trad-var-1.png', P + 'trad-var-2.png', P + 'trad-var-3.png', RQ + 'ladugard/cut/ladugard.png', RQ + 'hona-brun/cut/hona-brun.png', P + 'halmbal.png', P + 'staket.png', P + 'moln-stor.png', P + 'moln-mellan.png', P + 'moln-liten.png', P + 'sol-bok.png', P + 'hostack.png', P + 'honshus.png', P + 'grind.png', P + 'blommor.png', P + 'ek-gron.png'].map(lad)), koBild()]);
// marken under (Sanna 2026-12-15: "consider what assets are good for ground"): 075:s gårdssaker från boken, så att det ser ut som samma land:
// ladan, hönshuset, höstacken och halmbalen, hagar med grind och staket, kor i hagarna, blomtuvor och träd längst bak
// byn (Sanna 2026-12-15: "more assets below on ground such as by"): byhusen ur Flow i fyra färger (rekvisita/byhus), en liten by efter gården
const BYHUS = await Promise.all(['1-gul', '3-bla', '1-rosa', '3-gul', '1-bla', '1-rod', '3-rosa'].map(n => lad(RQ + `byhus/cut/byhus-${n}.png`)));
const L = 21, GARD = [
  [LADA, 0.75, 1.2, -1.9], [HOSTACK, 0.3, 2.4, -1.5], [HOBAL, 0.18, 2.9, -1.1], [KO, 0.34, 4.1, -1.2], [KO, 0.3, 5.0, -1.45], [HONSHUS, 0.4, 0.0, -1.3], [HONA, 0.15, 0.5, -0.9],
  [GRIND, 0.22, 6.2, -1.0], [BLOMMOR, 0.14, 7.3, -0.8], [KO, 0.34, 8.4, -1.1], [HOSTACK, 0.28, 9.6, -1.7], [LADA, 0.75, 11.0, -2.4], [KO, 0.32, 12.3, -1.3], [KO, 0.28, 13.0, -1.6],
  [HONA, 0.15, 14.6, -0.95], [BLOMMOR, 0.14, 15.3, -0.85], [BLOMMOR, 0.12, 10.4, -0.9]];
GARD.push([await lad(RQ + 'byhus/cut/kyrka.png'), 0.62, 18.15, -2.05]);   // den vita kyrkan mitt i byn, bakom husen
BYHUS.forEach((m, i) => GARD.push([m, [0.42, 0.38, 0.4, 0.36, 0.42, 0.38, 0.36][i], 16.3 + i * 0.62 + 0.08 * Math.sin(i * 1.7), -1.3 - 0.45 * (i % 2)]));
for (let i = 0; i < 18; i++) GARD.push([[T1, T2, EK, T3][i % 4], [0.62, 0.78, 0.72, 0.7][i % 4], i * 1.15 + 0.3 * Math.sin(i * 2.3), -2.6 - 0.5 * (i & 1)]);
for (const a of [3.6, 12.0]) for (let i = 0; i < 6; i++) GARD.push([STAKET, 0.2, a + i * 0.42, -1.0]);
const SAKER = GARD.map(([m, h, x, z]) => { const k = kort(m, h, x, z); return { ...k, x0: x, fdx: k.flik ? k.flik.position.x - x : 0 }; });
const runt = (x, l = L) => ((x % l) + l * 1.5) % l - l / 2;   // ett band som börjar om bakom kameran

// ---- molnen i tre lager: bakom planet, i höjd med det och några som far förbi framför ----
const molnet = (m, h, x, y, z, k) => { const w = h * m.image.width / m.image.height, o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(m)); o.customDepthMaterial = djup(m); o.position.set(x, y, z); scen.add(o); return { o, x, k, z }; };
const MOLNEN = [[MOLNS, 0.5, -3, PY + 0.9, -4, 0.4], [MOLNM, 0.4, 1.5, PY + 0.6, -4.2, 0.4], [MOLNS, 0.45, 5.5, PY + 1.1, -3.8, 0.4], [MOLNL, 0.3, 8, PY + 0.5, -4, 0.4],
  [MOLNM, 0.26, -1.4, PY + 0.32, -1.2, 0.85], [MOLNL, 0.2, 2.8, PY + 0.4, -1.3, 0.85], [MOLNS, 0.3, 6.5, PY + 0.25, -1.2, 0.85],
  [MOLNM, 0.22, 4, PY - 0.22, 0.55, 1.4]].map(a => molnet(...a));
const SOLEN = molnet(SOL, 0.5, 1.6, PY + 1.45, -6, 0).o;

// ---- planet med öppen förarplats: Sannas egen bild (flygplan-oppet, original/flygplan-oppet-sanna.jpg, 2026-12-15: "use"), utan hjul, djup förarplats; kroppen och propellern för sig (navet i 2045, 925), vänt åt höger. Bildens mitt i origo ----
const PLAN = new THREE.Group(); PLAN.name = 'planet'; scen.add(PLAN);
const PW = 2272, PH = 1817, PS = 1.25 / 2088,   // planet större bredvid hunden (Sanna 2026-12-15: "make plane bigger")
      pxX = x => (x - PW / 2) * PS, pxY = y => (PH / 2 - y) * PS;
const del = (map, x0, y0, z) => { const g = new THREE.PlaneGeometry(PW * PS, PH * PS); g.translate(-pxX(x0), -pxY(y0), 0); const m = new THREE.Mesh(g, urklipp(map)); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(map); m.position.set(pxX(x0), pxY(y0), z); PLAN.add(m); return m; };
// propellern och hjulen ritas i kod i bildens egna px (Sanna 2026-12-15: "make the propel in code", "make plane wheels in code"), med samma vita
// klistermärkskant (30 px) och mörka linje som planet; navet sitter kvar på kroppen. Hjulen ligger bakom kroppen så att benen går in under den.
const KANT = 30, LIN = '#8D9298';
const ritaDel = rita => { const c = duk(PW, PH), q = c.getContext('2d'); q.lineCap = q.lineJoin = 'round';
  for (const steg of ['kant', 'fyll']) rita(q, steg); return tex(c); };
const blad = (q, y0, y1, w) => { q.beginPath(); q.ellipse(2045, (y0 + y1) / 2, w, Math.abs(y1 - y0) / 2, 0, 0, 7); };
const PROPK = ritaDel((q, steg) => { for (const [y0, y1] of [[560, 935], [915, 1290]]) {
  blad(q, y0, y1, 42); if (steg === 'kant') { q.strokeStyle = '#FFFDF6'; q.lineWidth = 2 * KANT + 10; q.stroke(); q.fillStyle = '#FFFDF6'; q.fill(); }
  else { q.fillStyle = '#BEC2C7'; q.fill(); q.strokeStyle = LIN; q.lineWidth = 9; q.stroke();
    q.fillStyle = 'rgba(255,255,255,0.35)'; blad(q, y0 + 40, y1 - 40, 12); q.fill(); } } });
const HJUL = [[1530, 1190, 1345, 84], [560, 1060, 1135, 42]];   // [x, benets topp (inne i kroppen), hjulets mitt, radie]: huvudhjulet framför vingen och ett litet sporrhjul bak
const HJULK = ritaDel((q, steg) => { for (const [x, y0, y1, r] of HJUL) {
  if (steg === 'kant') { q.strokeStyle = q.fillStyle = '#FFFDF6'; q.lineWidth = 22 + 2 * KANT; q.beginPath(); q.moveTo(x, y0); q.lineTo(x, y1); q.stroke();
    q.beginPath(); q.arc(x, y1, r + KANT, 0, 7); q.fill(); continue; }
  q.strokeStyle = '#2B2523'; q.lineWidth = 22; q.beginPath(); q.moveTo(x, y0); q.lineTo(x, y1); q.stroke();
  q.fillStyle = '#2B2523'; q.beginPath(); q.arc(x, y1, r, 0, 7); q.fill();
  q.fillStyle = '#B9BEC4'; q.beginPath(); q.arc(x, y1, r * 0.42, 0, 7); q.fill(); } });
const NAVK = ritaDel((q, steg) => { q.beginPath(); q.ellipse(2050, 925, 62, 68, 0, 0, 7);   // navet framför bladen, trycks inte ihop när de snurrar
  if (steg === 'kant') { q.fillStyle = '#FFFDF6'; q.lineWidth = 2 * KANT; q.strokeStyle = '#FFFDF6'; q.stroke(); return; }
  q.fillStyle = '#A9AEB4'; q.fill(); q.strokeStyle = LIN; q.lineWidth = 9; q.stroke();
  q.fillStyle = 'rgba(255,255,255,0.5)'; q.beginPath(); q.ellipse(2040, 900, 24, 13, -0.3, 0, 7); q.fill(); });
const PO = RQ + 'flygplan-oppet/cut/flygplan-oppet', HJULM = del(HJULK, PW / 2, PH / 2, -0.004), KROPP = del(tex(await bild(PO + '.png')), PW / 2, PH / 2, 0), PROP = del(PROPK, 2045, 925, 0.004), NAV = del(NAVK, 2045, 925, 0.006);

// ---- hunden i planet: kortet bakom kroppen, så att planets ovankant döljer benen. Förarplatsen ovanför vingen (x 585) ----
VB.h = 1500;
// flygglasögonen (Sanna 2026-12-15: "generate a layer on to the dog"): klader/hugo-glasogon-lager.png ur Flow-tagning 2 på riggens egen bild, i kroppsgruppen över öronen och under ansiktet
const HUND = await (async () => { const L = await v2rigg('hunden-hugo'), G = L.figur(512, L.FOTTER, 1, $('figurer')), _g = G.querySelector('.drag').insertAdjacentHTML('beforebegin', '<image class="glasogon" href="/assets/karaktarer/hunden-hugo/klader/hugo-glasogon-lager.png" width="1024" height="1024"/>'), FIG = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp: 150, hojd: 0.36, blink: 23, kontakt: false });
  L.rita(G, L.NEUTRAL, L.POSE0); G.remove(); FIG.m.name = 'hunden'; return { L, G, FIG, m: FIG.m, BL: FIG.BL }; })();
const SITS = v3(pxX(1250), pxY(798) - 0.1, -0.02);   // fötterna: förarplatsens botten (x 1250, y 798) går vid hundens midja

// ---- refrängens koreografi (manus.md): vingar ut, peka upp på skyn, titta ner på stan och byn, luta med planet, vinka på hej, hopp ----
const R = ORD, rad = (i, k) => REFR[i][k];
const REFRANGER = [0, 1, 2].map(i => ({ i, o: R['refr' + (i + 1)] }));
const max = (f) => Math.max(0, ...REFRANGER.map(f));
const vingar = s => max(({ i }) => bump(rad(i, 0) - 0.25, rad(i, 2) + 2.3, s, 0.35));   // rad 1–3: armarna ut som vingar
const pekaUpp = s => max(({ o }) => bump(o.skyn - 0.3, o.skyn + 0.55, s, 0.22));
const ner = s => max(({ o }) => bump(o.ner - 0.3, o.ner + 0.75, s, 0.3)), upp = s => max(({ o }) => bump(o.upp - 0.3, o.upp + 0.75, s, 0.3));
const titta = s => { for (const { o } of REFRANGER) { if (s > o.stan - 0.25 && s < o.byn - 0.3) return [-1, bump(o.stan - 0.25, o.byn - 0.3, s, 0.2)]; if (s > o.byn - 0.3 && s < o.byn + 0.9) return [1, bump(o.byn - 0.3, o.byn + 0.9, s, 0.2)]; } return [0, 0]; };
const vinka = s => max(({ o }) => bump(o.hej[0] - 0.3, o.hej[1] + 0.55, s, 0.25)), hopp = s => max(({ o }) => bump(o.hopp - 0.15, o.hopp + 0.5, s, 0.2)), glad = s => max(({ o }) => bump(o.hopp - 0.4, o.hopp + 1.3, s, 0.3));

function spela(s) {
  const { L, BL } = HUND, g = gunga(s), w = vingar(s), pu = pekaUpp(s), [tr, tk] = titta(s), vi = vinka(s), gl = glad(s), lut = upp(s) - ner(s);
  let f = { ...L.blanda('glad', gl > 0.3 ? 'skrattar' : 'ivrig', Math.max(gl, 0.6 * Math.max(w, vi))), armar: [0, 0], oron: [0, 0], titt: [8 * (1 - Math.max(w, vi, pu)) + 6 * tr * tk, 9 * tk] };   // mot oss medan armarna arbetar, så att båda syns
  let p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, s + FORE);
  // armarna räknas i bild (ARMROR i verktyg/rigg-motor.js): 0° rakt ut, 90° rakt upp. Hugo har korta armar, TOPP är det högsta där tassen syns
  const A = L.ARMROR, TOPP = A.vinkTal('r').reduce((h, sv) => h + sv), hoppA = hopp(s);
  [f, p] = A.satt(f, p, 0, 8 - 22 * lut, w); [f, p] = A.satt(f, p, 1, 8 + 22 * lut, w);   // vingar ut, och de lutar med planet
  [f, p] = A.satt(f, p, 1, TOPP, pu);   // pekar upp mot skyn
  [f, p] = A.vinka(f, p, s, vi);
  [f, p] = A.satt(f, p, 0, TOPP, hoppA); [f, p] = A.satt(f, p, 1, TOPP, hoppA);
  p.luta = (p.luta || 0) + 1.4 * g - 7 * lut; p.boj = 1.4 * gunga(s, 2, -0.08) - 3 * lut; p.strack = 0.03 * hoppA - 0.015 * tk;
  p.oron = [-4 * g - 6 * hoppA, 4 * g + 6 * hoppA];
  return [renaOgon(BL, f, s + FORE, true), p, hoppA];
}

// ---- bildrutan ----
const { ljus } = ljuset(scen, { himmel: ['#FFFDF7', '#CFC6B8', 1.73], sol: ['#FFF1DD', 2.27] }), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();   // 083:s ljus
async function bildruta(t) {
  const s = t - FORE, o = vag(s);
  for (const r of remsor) r.m.offset.x = (o * r.k) / r.rutaB - BRED / 2 / r.rutaB % 2;
  SAKER.forEach(k => { const x = runt(k.x0 - o); k.m.position.x = x; k.m.visible = Math.abs(x) < 6; if (k.flik) { k.flik.position.x = x + k.fdx; k.flik.visible = k.m.visible; } });
  MOLNEN.forEach(m => m.o.position.x = runt(m.x - o * m.k, 14));
  SOLEN.rotation.z = 0.05 * gunga(s);
  // planet: gungar mjukt på slaget, lutar på "vingen ner" och "vingen opp", studsar till på "hopp"
  const [f, p, hoppA] = spela(s), lut = upp(s) - ner(s);
  PLAN.position.set(0.05 * Math.sin(s * 0.5), PY + 0.012 * gunga(s, 2, -0.15) + 0.025 * hoppA, 0); PLAN.rotation.z = 0.012 * gunga(s, 4) + 0.11 * lut;
  PROP.scale.y = 0.15 + 0.85 * Math.abs(Math.cos(2 * Math.PI * 2.3 * s));   // snurrar: bladen trycks ihop och sträcks ut kring navet
  PLAN.updateMatrixWorld(true);
  // hunden
  HUND.m.position.copy(PLAN.localToWorld(SITS.clone())); HUND.m.position.y += 0.04 * hopp(s); HUND.m.rotation.z = PLAN.rotation.z;
  $('figurer').append(HUND.G); HUND.L.rita(HUND.G, f, p); HUND.G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => e.setAttribute('display', 'none'));
  scen.updateMatrixWorld(true); await HUND.FIG.textur(t); HUND.G.remove();
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: klipp på radens början (planet står kvar i bild), som 082 och 083 ----
const V = (x, y, d, o = {}) => () => [v3(x + (o.dx ?? 0.04), y + (o.dy ?? 0.14), d), v3(x, y, 0), 30];
const VY = { hel: V(0.05, PY - 0.05, 2.9, { dy: 0.12 }), gard: V(0.0, PY - 0.2, 3.1, { dy: 0.8 }), forare: V(0.1, PY + 0.17, 1.45, { dy: 0.06 }), nara: V(0.08, PY + 0.08, 2.05, { dy: 0.06 }) };
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => n === 'forare' ? 0.004 : 0.002 });
const r0 = (i, k) => rad(i, k) - 0.25;
for (const [t, n, d] of [[0, 'hel'], [r0(0, 0), 'hel'], [r0(0, 1), 'gard'], [r0(0, 2), 'forare'], [r0(0, 3), 'nara'], [R.refr1.hopp - 0.1, 'hel', 1.4]]) d ? KAM.glid(t + FORE, d, n) : KAM.vy(t + FORE, n);
const PLANEN = KAM.plan(DURATION);
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, PLANEN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.03], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/087-flygplanet/sang.m4a', vol: 2.35 }] });
