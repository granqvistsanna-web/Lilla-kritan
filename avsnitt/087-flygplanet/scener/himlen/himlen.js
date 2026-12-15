// 087 Flygplanet: Kritans musik (format/kritans-musik.md), sorten "vi åker", i luften. Planet står still i bild och världen rullar åt vänster,
// som landet i 082 och 083 (083:s spar.js är förlagan). Hela sången (Sanna 2026-12-15: "Yes, build on it"): ängen och starten, gården och byn,
// fågeln och havet, in i molnet (tittut), ovanför molnen, ner genom ett tunt moln och landningen hemma på ängen.
// Höjden: planet står kvar på PY och marken (MARKG) åker ner och upp, så att kameran aldrig behöver följa planet i höjdled.
// s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { FORE, SANG, ORD, SLAG, REFR } from '../../storyboard/takt.mjs';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE + 0.9;
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f));
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };

// ---- farten: FART [tid, enheter/s], vag(s) = hur långt planet flugit (som 083). Står på ängen, rullar på "rulla", stannar på "hem" ----
const FART = [[13.9, 0], [16.7, 0.9], [88.4, 0.9], [91.9, 0.45], [93.0, 0], [SANG + 2, 0]];
const STEG = 1 / 60, SUMMA = [0], fart = s => { const i = FART.findLastIndex(a => a[0] <= s); if (i < 0) return 0; const [a, f] = FART[i], [b, g] = FART[i + 1] ?? [a + 1, f]; return lerp(f, g, mjuk((s - a) / (b - a))); };
for (let i = 1; i <= (SANG + 2) / STEG; i++) SUMMA.push(SUMMA[i - 1] + fart((i - 0.5) * STEG) * STEG);
const vag = s => { const i = Math.max(0, Math.min(SUMMA.length - 2, s / STEG)), j = Math.floor(i); return lerp(SUMMA[j], SUMMA[j + 1], i - j); };
// propellern: varv per sekund, startar på "propellern", fortare på "mer och mer", stannar efter landningen
const VARV = [[11.7, 0], [13.2, 1.3], [13.9, 2.3], [93.0, 2.3], [95.6, 0]], FAS = [0];
for (let i = 1; i <= (SANG + 2) / STEG; i++) { const s = (i - 0.5) * STEG, j = VARV.findLastIndex(a => a[0] <= s), [a, f] = VARV[Math.max(0, j)], [b, g] = VARV[j + 1] ?? [a + 1, f]; FAS.push(FAS[i - 1] + (j < 0 ? 0 : lerp(f, g, k01((s - a) / (b - a)))) * STEG); }
const fas = s => FAS[Math.max(0, Math.min(FAS.length - 1, Math.round(s / STEG)))];
// höjden över marken: på hjulen (ALT0) till "lyfter", upp till flyghöjd, ner efter det tunna molnet och hjulen i gräset på "landar"
const HOJD = 1.5, PY = SIDA + 0.3, ALT0 = 0.305;   // planet står kvar lågt i scenen (kamerans glidningar går runt en punkt på y 0, som i 083); marken under det sänks HOJD
const ALT = s => s < 60 ? lerp(ALT0, HOJD, mjuk((s - 16.95) / 3.6)) : lerp(1.15, ALT0, mjuk((s - 90.0) / (ORD.landar - 90.0)));
const OVAN = s => s >= 56.3 && s < 90.0;   // ovanför molnen: bytet görs medan molnet täcker hela bilden

// ---- landet långt under: marken och kullarna är remsor som rullar (speglas i skarven), som 083 ----
const BRED = 64, remsor = [], MARKG = new THREE.Group(); MARKG.name = 'marken'; scen.add(MARKG);
const remsa = (c, rutaB, djupB, o = {}) => { const m = tex(c); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = BRED / rutaB; remsor.push({ m, rutaB, k: o.k ?? 1 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(BRED, djupB), o.kort ? urklipp(m) : new THREE.MeshLambertMaterial({ map: m })); scen.add(p); return p; };
{ const g = remsa(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040']), 3.2, 12); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA, -4); MARKG.attach(g); }
// (kullarna är nu de målade panoramorna längre ner: bergen långt bort och byn eller sjön i mitten)
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 888, ['#3FB0DE', '#62C2E8', '#2C9FD0'], 0.5)), emissive: '#3FB0DE', emissiveIntensity: 0.12 })); h.position.set(0, 6, -11); scen.add(h); }   // 083:s klarblå himmel

// ---- gården under: saker som står på marken, i ett band som börjar om (L) ----
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true });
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
// marken (Sanna 2026-12-15: "make the ground scene more nice and stunning … now it looks a bit cluttered", med flygbilder över åkrar och en by):
// en målad karta som ligger på marken (bakgrunder/landskap-087), så att kameran ser den i perspektiv ända bort mot kullarna. Varannan ruta
// speglad, så att kanterna alltid möter varandra (Sanna: "make the bg seamless so plane can fly past them on a loop"). Bara några få saker står
// upp: ladan, hönshuset, korna och några träd vid ängen där planet startar och landar
// kullarna som i 082 Traktorn kör (Sanna 2026-12-15: "use similar bg as the traktor går song"): tre kritremsor i ljusare grönt längre bort, vit kant, skalade ×2 för 087:s längre avstånd
for (const [farg, k, z, hojd, rutaB, a, b] of [[['#A9CFA0', '#BBDCB2', '#98C18E'], 0.12, -9.0, 1.9, 6.8, 0.17, 0.05], [['#8FC07C', '#A3CF91', '#7DB16A'], 0.25, -7.8, 1.44, 5.2, -0.12, 0.06], [['#6FB556', '#85C76C', '#5CA245'], 0.45, -6.6, 0.84, 4.2, 0.07, -0.04]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.07 + Math.abs(a) + Math.abs(b) + a * Math.cos(Math.PI * i / W) + b * Math.cos(3 * Math.PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const m = remsa(q, rutaB, hojd, { k, kort: true }); m.position.set(0, SIDA + hojd / 2 - 0.02, z); MARKG.attach(m); }
const ANGEN = (x0) => [[LADA, 0.75, 1.7, -2.1], [HONSHUS, 0.4, -0.4, -1.5], [HONA, 0.15, 0.2, -1.0], [HOSTACK, 0.3, 2.6, -1.6], [KO, 0.34, 3.4, -1.3], [KO, 0.3, 4.3, -1.75],
  [T1, 0.7, -2.3, -2.7], [EK, 0.72, 3.0, -3.0], [T2, 0.78, 5.4, -2.8], [T3, 0.68, -1.4, -3.2]].map(([m, h, x, z]) => [m, h, x0 + x, z]);
const GARD = [...ANGEN(0), ...ANGEN(vag(SANG)), [KO, 0.3, 10.2, -1.6], [KO, 0.28, 11.0, -2.1], [KO, 0.3, 16.5, -1.4]];
const SAKER = GARD.map(([m, h, x, z]) => { const k = kort(m, h, x, z); MARKG.attach(k.m); if (k.flik) MARKG.attach(k.flik); return { ...k, x0: x, fdx: k.flik ? k.flik.position.x - x : 0 }; });
const runt = (x, l = L) => ((x % l) + l * 1.5) % l - l / 2;   // ett band som börjar om bakom kameran

// ---- gräsbanorna: en ljusare klippt remsa där planet står, rullar och landar ----
const BANOR = [[8, 26], [vag(92.5) - 4, 20]].map(([x, w]) => { const m = tex(krit(2048, 128, ['#C3E388', '#D2EC9E', '#B2D774'], 0.6)); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = w / 3;
  const b = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.62), new THREE.MeshLambertMaterial({ map: m })); b.rotation.x = -Math.PI / 2; b.position.set(0, SIDA + 0.0015, 0.02); b.receiveShadow = true; MARKG.add(b); return { b, x }; });
// ---- sjön fortsätter på marken fram mot kameran (refräng 2), med en sandremsa i varje ände ----
const SJOX = [vag(40.2) + 3, vag(66) + 2], SJOL = SJOX[1] - SJOX[0];
const VATTEN = (() => { const m = tex(krit(1024, 512, ['#5EC3D8', '#74CDE0', '#4BB4CC'], 0.6)); m.wrapS = m.wrapT = THREE.MirroredRepeatWrapping; m.repeat.set(SJOL / 3, 2);
  const v = new THREE.Mesh(new THREE.PlaneGeometry(SJOL, 9.4), new THREE.MeshLambertMaterial({ map: m, emissive: '#fff', emissiveMap: m, emissiveIntensity: 0.04 })); v.rotation.x = -Math.PI / 2; MARKG.add(v); return v; })();
const SAND = [0, 1].map(() => { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 9.4), new THREE.MeshLambertMaterial({ map: tex(krit(256, 1024, ['#EBD9A6', '#F3E5BC', '#E0CB8E'], 0.6)) })); s.rotation.x = -Math.PI / 2; MARKG.add(s); return s; });

// ---- molnen i tre lager: bakom planet, i höjd med det och några som far förbi framför ----
const molnet = (m, h, x, y, z, k) => { const w = h * m.image.width / m.image.height, o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(m)); o.customDepthMaterial = djup(m); o.position.set(x, y, z); scen.add(o); return { o, x, k, z }; };
const MOLNEN = [[MOLNS, 0.5, -3, PY + 1.60, -4, 0.4], [MOLNM, 0.4, 1.5, PY + 1.30, -4.2, 0.4], [MOLNS, 0.45, 5.5, PY + 1.80, -3.8, 0.4], [MOLNL, 0.3, 8, PY + 1.20, -4, 0.4],
  [MOLNM, 0.26, -1.4, PY + 1.07, -1.2, 0.85], [MOLNL, 0.2, 2.8, PY + 1.15, -1.3, 0.85], [MOLNS, 0.3, 6.5, PY + 1.00, -1.2, 0.85],
  [MOLNM, 0.22, 4, PY + 0.95, 0.55, 1.4], [MOLNM, 0.3, -1.1, PY + 2.2, -1.5, 0.3], [MOLNL, 0.22, 1.2, PY + 1.75, -1.4, 0.3]].map(a => molnet(...a));
// ---- ovanför molnen: ett mjukt molngolv under planet, med molntussar i rader på det ----
const GOLV = remsa(krit(2048, 1024, ['#FFFFFF', '#EEF4FB', '#DCE8F5'], 0.5), 3.6, 14); GOLV.rotation.x = -Math.PI / 2;
const GOLVM = Array.from({ length: 26 }, (_, i) => { const h = [0.55, 0.42, 0.7][i % 3], z = -0.6 - (i % 5) * 1.05 - 0.2 * (i % 2); return { ...molnet([MOLNS, MOLNM, MOLNL][i % 3], h, i * 0.62 + 0.3 * Math.sin(i), 0, z, 1), h, dy: 0.3 * h * (i % 2 ? 0.8 : 1) }; });
const golvY = s => PY - 0.75 + 0.4 * (1 - mjuk((s - 59.3) / 1.9)) * (s > 59 ? 1 : 0) + 0.85 * mjuk((s - 88.6) / 1.3);   // stiger ur molnen efter "tut", sjunker in i dem på "sakta, sakta"
// ---- molnet i bryggan och det tunna molnet i landningen: en stor mjuk molnvägg framför planet, vit med ljusblått i skuggorna (manus: "Vitt mot vitt") ----
const VAGG = (() => { const W = 2048, H = 1120, c = duk(W, H), q = c.getContext('2d'), P = [];
  for (let x = 170; x <= W - 170; x += 165) { P.push([x, 200 + 40 * Math.sin(x * 0.013), 150 + 25 * Math.sin(x * 0.03)]); P.push([x, H - 210 + 30 * Math.sin(x * 0.02), 140]); }
  for (let y = 300; y <= H - 300; y += 150) { P.push([180 + 25 * Math.sin(y), y, 150]); P.push([W - 180 - 25 * Math.cos(y), y, 150]); }
  const form = (e = 0) => { q.beginPath(); for (const [x, y, r] of P) { q.moveTo(x + r + e, y); q.arc(x, y, r + e, 0, 7); } q.rect(170, 200, W - 340, H - 400); };
  q.fillStyle = '#FFFDF6'; form(14); q.fill(); q.save(); form(); q.clip(); q.drawImage(krit(W, H, ['#FFFFFF', '#F4F8FC', '#E8F0F8'], 0.5), 0, 0);
  for (const [x, y, r] of P) { const g = q.createRadialGradient(x, y - r * 0.3, r * 0.4, x, y, r * 1.05); g.addColorStop(0, 'rgba(214,230,246,0)'); g.addColorStop(1, 'rgba(184,208,234,0.45)'); q.fillStyle = g; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); }
  q.restore(); return tex(c); })();
const vaggar = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 3.0), new THREE.MeshLambertMaterial({ map: VAGG, transparent: true, alphaTest: 0.5, emissive: '#fff', emissiveMap: VAGG, emissiveIntensity: 0.35 })); m.renderOrder = 3; scen.add(m); return m; });
const vagg1 = s => s < 54.2 || s > 59.95 ? null : s < 55.96 ? lerp(5.3, 0, mjuk((s - 54.2) / 1.76)) : s < 58.85 ? 0.05 * Math.sin(1.3 * s) : s < ORD.titt ? lerp(0, -2.45, mjuk((s - 58.85) / (ORD.titt - 58.85))) : s < 59.45 ? -2.45 : lerp(-2.45, -6, mjuk((s - 59.45) / 0.45));   // på "titt" sticker nosen ut, på "tut" hela planet
const vagg2 = s => s < 89.25 || s > 90.75 ? null : lerp(5.4, -5.4, (s - 89.25) / 1.5);
const STORA = molnet(MOLNS, 0.95, 0, PY + 0.3, -2.4, 0);   // "stora molnet väntar dig": ett stort moln långt fram kommer närmare
const SOLEN = molnet(SOL, 0.5, 1.6, PY + 1.45, -6, 0).o;

// ---- planet med öppen förarplats: Sannas egen bild (flygplan-oppet, original/flygplan-oppet-sanna.jpg, 2026-12-15: "use"), utan hjul, djup förarplats; kroppen och propellern för sig (navet i 2045, 925), vänt åt höger. Bildens mitt i origo ----
const PLAN = new THREE.Group(); PLAN.name = 'planet'; scen.add(PLAN);
const PW = 2272, PH = 1817, PS = 1.25 / 2088,   // planet större bredvid hunden (Sanna 2026-12-15: "make plane bigger")
      pxX = x => (x - PW / 2) * PS, pxY = y => (PH / 2 - y) * PS;
const del = (map, x0, y0, z) => { const g = new THREE.PlaneGeometry(PW * PS, PH * PS); g.translate(-pxX(x0), -pxY(y0), 0); const m = new THREE.Mesh(g, urklipp(map)); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(map); m.position.set(pxX(x0), pxY(y0), z); PLAN.add(m); return m; };
// propellern och hjulen ritas i kod i bildens egna px (Sanna 2026-12-15: "make the propel in code", "make plane wheels in code"), med samma vita
// klistermärkskant (16 px) och mörka linje som planet; navet sitter kvar på kroppen. Hjulen ligger bakom kroppen så att benen går in under den.
const KANT = 16, LIN = '#8D9298';   // tunnare kant, som planets egen (Sanna 2026-12-15: "less thick white rim for plane")
const ritaDel = rita => { const c = duk(PW, PH), q = c.getContext('2d'); q.lineCap = q.lineJoin = 'round';
  for (const steg of ['kant', 'fyll']) rita(q, steg); return tex(c); };
const blad = (q, y0, y1, w) => { q.beginPath(); q.ellipse(2045, (y0 + y1) / 2, w, Math.abs(y1 - y0) / 2, 0, 0, 7); };
const PROPK = ritaDel((q, steg) => { for (const [y0, y1] of [[560, 935], [915, 1290]]) {
  blad(q, y0, y1, 42); if (steg === 'kant') { q.strokeStyle = '#FFFDF6'; q.lineWidth = 2 * KANT + 10; q.stroke(); q.fillStyle = '#FFFDF6'; q.fill(); }
  else { q.fillStyle = '#BEC2C7'; q.fill(); q.strokeStyle = LIN; q.lineWidth = 9; q.stroke();
    q.fillStyle = 'rgba(255,255,255,0.35)'; blad(q, y0 + 40, y1 - 40, 12); q.fill(); } } });
const HJUL = [[1530, 1190, 1345, 84]];   // [x, benets topp (inne i kroppen), hjulets mitt, radie]: bara huvudhjulet framför vingen (Sanna 2026-12-15: "only keep 1 wheel")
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

// ---- hunden i planet: kortet bakom kroppen, så att planets ovankant döljer benen. Mindre och längre åt höger i förarplatsen, rör sig mindre
// (Sanna 2026-12-15: "try to fit dog a bit better, a bit smaller and more to the right and not moving overlapping as much") ----
VB.h = 1500;
// flygglasögonen (Sanna 2026-12-15: "generate a layer on to the dog"): klader/hugo-glasogon-lager.png ur Flow-tagning 2 på riggens egen bild, i kroppsgruppen över öronen och under ansiktet
const HUND = await (async () => { const L = await v2rigg('hunden-hugo'), G = L.figur(512, L.FOTTER, 1, $('figurer')), _g = G.querySelector('.drag').insertAdjacentHTML('beforebegin', '<image class="glasogon" href="/assets/karaktarer/hunden-hugo/klader/hugo-glasogon-lager.png" width="1024" height="1024"/>'), FIG = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp: 150, hojd: 0.36, blink: 23, kontakt: false });
  L.rita(G, L.NEUTRAL, L.POSE0); G.remove(); FIG.m.name = 'hunden'; return { L, G, FIG, m: FIG.m, BL: FIG.BL }; })();
const SITS = v3(pxX(1300), pxY(798) - 0.085, -0.02);   // fötterna: förarplatsens botten går vid hundens midja
const STAR = v3(-1.02, PY - ALT0 + 0.004, -0.1);       // i introt står hunden på ängen bakom stjärten, och hoppar in bakom planet (inget går genom det) på "kliv"
const KLIV = [ORD.kliv, ORD.kliv + 0.95], kliv = s => k01((s - KLIV[0]) / (KLIV[1] - KLIV[0]));

// ---- fågeln (fagel-orange-v2): kropp med öga och kind i kod, vingen för sig kring vridpunkten (514, 613), alltid nosen åt höger, aldrig framför hunden ----
const FAGEL = await (async () => { const D = RQ + 'fagel-gul/delar/', [kb, vb] = await Promise.all([bild(D + 'fagel-kropp.png'), bild(D + 'fagel-vinge.png')]), S = 0.3, G = new THREE.Group(); G.name = 'fageln'; scen.add(G);
  const yta = (map, px, py, z) => { const g = new THREE.PlaneGeometry(S, S); g.translate((512 - px) / 1024 * S, (py - 512) / 1024 * S, 0); const m = new THREE.Mesh(g, urklipp(map)); m.customDepthMaterial = djup(map); m.position.set((px - 512) / 1024 * S, (512 - py) / 1024 * S, z); G.add(m); return m; };
  const VINGE = yta(tex(vb), 528, 512, 0.002); yta(tex(kb), 512, 512, 0);
  // ögat ritat i kod (Sanna 2026-12-15: "make sure eyes can be animated in code"): ÖGA.scale.y blinkar, vridpunkt i ögats mitt (717, 370)
  const e = duk(1024, 1024), q = e.getContext('2d'); q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(717, 370, 23, 27, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(709, 359, 8, 0, 7); q.fill();
  const OGA = yta(tex(e), 717, 370, 0.001); return { G, VINGE, OGA }; })();
const blinka = s => { const t = (s + 0.7) % 3.1; return t < 0.14 ? Math.max(0.08, Math.abs(1 - t / 0.07)) : 1; };   // blinkar var 3,1 s
const KOMP = [-0.46, PY + 0.5, -0.25];   // bredvid och ovanför stjärten, bakom planet
function fageln(s) {   // [x, y, z, lutning, vingen (1 = uppe), synlig]
  const glid = 1 - 0.7 * Math.sin(Math.PI * Math.min(1, (slag(s) % 1) * 2.4)), flax = 0.65 + 0.35 * Math.cos(2 * Math.PI * 2.5 * s);   // flaxar på slaget och glider mellan slagen
  if (s < 6) { const u = k01((s - 0.8) / 4.2); return [lerp(-1.4, 1.5, u), PY + 2.2 + 0.06 * Math.sin(3 * u), -0.3, 0.06 * Math.cos(3 * u), flax, u > 0 && u < 1]; }   // introt: förbi ovanför titeln
  if (s < 33) return [0, 0, 0, 0, 1, false];
  if (s < ORD.fagel) { const a = mjuk((s - 33) / 1.4), b = mjuk((s - 35.9) / (ORD.fagel - 35.9));   // "vem är det?": en vinge i bildens kant, sedan glider den in
    return [lerp(lerp(-2.2, -0.8, a), KOMP[0], b), lerp(PY + 0.36, KOMP[1], b) + 0.02 * Math.sin(4 * s), KOMP[2], 0.05 * (1 - b), flax, true]; }
  let x = KOMP[0] + 0.04 * Math.sin(0.7 * s), y = KOMP[1] + 0.025 * gunga(s, 2, 0.3), r = 0.03 * gunga(s, 4), v = glid;
  if (s > 38.0 && s < 39.8) v = flax;   // "flaxa, flaxa"
  for (const [a, b] of [[65.6, 76.2]]) if (s > a && s < b) { const f = 2 * Math.PI * (s - a) / ((b - a) / 2), e = bump(a, b, s, 0.6);   // mellanspelet: bågar över planet, två varv
    x = lerp(x, KOMP[0] + 1.0 * (1 - Math.cos(f)) / 2, e); y = lerp(y, PY + 0.5 + 0.3 * Math.sin(f / 2), e); r = lerp(r, 0.18 * Math.cos(f / 2), e); v = flax; }
  if (s > 93.3 && s < 94.3 || s > 95.7 && s < 96.6) v = flax;   // vinkar med vingen
  const upp = mjuk((s - 96.6) / 2.6); if (upp > 0) { x += 1.1 * upp; y += 1.9 * upp; r += 0.25 * bump(96.6, 99.4, s, 0.6); v = flax; }
  return [x, y, KOMP[2], r, v, upp < 1];
}

// ---- titeln i himlen, en färg och mitt i bild (som 083) ----
const TY = PY + 1.95, TITEL = await titeln(scen, 'Flygplanet', 0.13, '#EE4B3B', 20), studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; TITEL.G.position.set(0, TY, 0);
function ritaTitel(s) { TITEL.G.visible = s < 6.6; if (TITEL.G.visible) for (const { o, i } of TITEL.lista) { const e = studs((s + FORE - 0.25 - 0.07 * i) / 0.4); o.visible = e > 0.01; o.position.y = 0.008 * Math.sin(Math.PI * (1.63 * s - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(Math.PI * (0.82 * s - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }

// ---- refrängens koreografi (manus.md): vingar ut, peka upp på skyn, titta ner på stan och byn, luta med planet, vinka på hej, hopp ----
const R = ORD, rad = (i, k) => REFR[i][k];
const REFRANGER = [0, 1, 2].map(i => ({ i, o: R['refr' + (i + 1)] }));
const max = (f) => Math.max(0, ...REFRANGER.map(f));
const vingar = s => max(({ i }) => bump(rad(i, 0) - 0.25, rad(i, 2) + 2.3, s, 0.35));   // rad 1–3: armarna ut som vingar
const pekaUpp = s => max(({ o }) => bump(o.skyn - 0.3, o.skyn + 0.55, s, 0.22));
const ner = s => max(({ o }) => bump(o.ner - 0.3, o.ner + 0.75, s, 0.3)), upp = s => max(({ o }) => bump(o.upp - 0.3, o.upp + 0.75, s, 0.3));
const titta = s => { for (const { o } of REFRANGER) { if (s > o.stan - 0.25 && s < o.byn - 0.3) return [-1, bump(o.stan - 0.25, o.byn - 0.3, s, 0.2)]; if (s > o.byn - 0.3 && s < o.byn + 0.9) return [1, bump(o.byn - 0.3, o.byn + 0.9, s, 0.2)]; } return [0, 0]; };
const iN = (L, s, k = 0.25) => Math.max(0, ...L.map(([a, b]) => bump(a, b, s, k)));
const VINK = [[6.9, 8.3], [37.3, 38.1], [93.3, 94.3], [95.7, 97.6]], GLAD = [[6.8, 8.6], [17.7, 19.2], [36.4, 38.4], [59.3, 64.8], [65.4, 76.3], [91.9, 98.2], [101.3, 111.2]], DANS = [[65.6, 76.2], [101.5, 110.2]];
const vinka = s => Math.max(iN(VINK, s), max(({ o }) => bump(o.hej[0] - 0.3, o.hej[1] + 0.55, s, 0.25))), hopp = s => max(({ o }) => bump(o.hopp - 0.15, o.hopp + 0.5, s, 0.2)), glad = s => Math.max(iN(GLAD, s, 0.3), max(({ o }) => bump(o.hopp - 0.4, o.hopp + 1.3, s, 0.3)));

function spela(s) {
  const { L, BL } = HUND, g = gunga(s), w = vingar(s), pu = pekaUpp(s), [tr, tk] = titta(s), vi = vinka(s), gl = glad(s), lut = upp(s) - ner(s);
  const dans = iN(DANS, s, 0.5), hoger = bump(11.6, 13.9, s, 0.3), vanster = bump(33.1, 36.3, s, 0.3), nerT = bump(62.6, 64.7, s, 0.3), peka = bump(41.1, 42.7, s, 0.25), armUpp = bump(17.7, 19.0, s, 0.25), klivA = bump(KLIV[0] - 0.1, KLIV[1] + 0.2, s, 0.2), oss = s < KLIV[0] ? 1 : 0;
  let f = { ...L.blanda('glad', gl > 0.3 ? 'skrattar' : 'ivrig', Math.max(gl, 0.6 * Math.max(w, vi))), armar: [0, 0], oron: [0, 0], titt: [(8 * (1 - Math.max(w, vi, pu, dans)) + 6 * tr * tk + 11 * hoger - 11 * vanster) * (1 - oss), 9 * tk + 9 * nerT] };   // mot oss medan armarna arbetar, så att båda syns
  let p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, s + FORE);
  // armarna räknas i bild (ARMROR i verktyg/rigg-motor.js): 0° rakt ut, 90° rakt upp. Hugo har korta armar, TOPP är det högsta där tassen syns
  const A = L.ARMROR, TOPP = A.vinkTal('r').reduce((h, sv) => h + sv), hoppA = hopp(s), a = 0.5 + 0.5 * Math.sin(Math.PI * slag(s));
  [f, p] = A.satt(f, p, 0, 16 - 18 * lut, w); [f, p] = A.satt(f, p, 1, 16 + 18 * lut, w);   // vingar ut (lite uppåt, så att tassarna går fria från kanten), och de lutar med planet
  [f, p] = A.satt(f, p, 1, TOPP, pu);   // pekar upp mot skyn
  [f, p] = A.satt(f, p, 1, 14, peka);   // "stora molnet": pekar framåt
  [f, p] = A.satt(f, p, 0, lerp(18, TOPP, a), dans); [f, p] = A.satt(f, p, 1, lerp(18, TOPP, 1 - a), dans);   // dansar i sätet
  [f, p] = A.satt(f, p, 0, 40, klivA); [f, p] = A.satt(f, p, 1, 40, klivA);
  [f, p] = A.vinka(f, p, s, vi);
  for (const k of [hoppA, armUpp]) { [f, p] = A.satt(f, p, 0, TOPP, k); [f, p] = A.satt(f, p, 1, TOPP, k); }
  p.luta = (p.luta || 0) + 0.8 * g * (1 + dans) - 3 * lut; p.boj = 0.8 * gunga(s, 2, -0.08) - 1.5 * lut; p.strack = 0.015 * hoppA - 0.01 * tk;
  p.oron = [-4 * g - 6 * hoppA, 4 * g + 6 * hoppA];
  return [renaOgon(BL, f, s + FORE, true), p, hoppA];
}

// ---- bildrutan ----
const { ljus } = ljuset(scen, { himmel: ['#FFFDF7', '#CFC6B8', 1.73], sol: ['#FFF1DD', 2.27] }), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();   // 083:s ljus
async function bildruta(t) {
  const s = t - FORE, o = vag(s), ovan = OVAN(s), alt = ALT(s), luft = mjuk((s - 17) / 3) * (1 - mjuk((s - 90.3) / 1.4));
  for (const r of remsor) r.m.offset.x = (o * r.k) / r.rutaB - BRED / 2 / r.rutaB % 2;
  // marken: på land och hav, åker ner när planet stiger. Ovanför molnen syns bara molngolvet
  MARKG.visible = !ovan; MARKG.position.y = PY - SIDA - alt;
  SAKER.forEach(k => { const x = k.x0 - o; k.m.position.x = x; k.m.visible = Math.abs(x) < 6; if (k.flik) { k.flik.position.x = x + k.fdx; k.flik.visible = k.m.visible; } });
  BANOR.forEach(({ b, x }) => b.position.x = x - o);
  VATTEN.position.set((SJOX[0] + SJOX[1]) / 2 - o, SIDA + 0.0012, -1.4); SAND.forEach((m, i) => m.position.set(SJOX[i] - o, SIDA + 0.0016, -1.4));
  GOLV.visible = ovan; GOLV.position.set(0, golvY(s), -4); GOLVM.forEach(m => { m.o.visible = ovan; m.o.position.set(runt(m.x - o, 16), golvY(s) + m.dy, m.z); });
  MOLNEN.forEach(m => { m.o.position.x = runt(m.x - o * m.k, 14); if (m.z > 0) m.o.visible = alt > 1.2; });   // molnet framför planet bara i luften
  STORA.o.visible = s > 37 && s < 56; STORA.o.position.x = 1.0 - 0.55 * (o - vag(ORD.molnet));
  SOLEN.rotation.z = 0.05 * gunga(s); SOLEN.scale.setScalar(1 + 0.22 * bump(ORD.ler - 0.3, ORD.ler + 1.2, s, 0.3));   // "solen ler"
  for (const [m, x] of [[vaggar[0], vagg1(s)], [vaggar[1], vagg2(s)]]) { m.visible = x !== null; if (m.visible) m.position.set(x, PY + 0.1, 0.35); }
  ritaTitel(s);
  // planet: på hjulen gupp på "fort", i luften gungar det mjukt på slaget och lutar på "vingen ner" och "vingen opp"
  const [f, p, hoppA] = spela(s), lut = upp(s) - ner(s), gupp = Math.max(0, ...ORD.fort.map(a => bump(a - 0.05, a + 0.3, s, 0.12))) + 0.6 * bump(ORD.landar, ORD.landar + 0.45, s, 0.15);
  PLAN.position.set(0.05 * Math.sin(s * 0.5) * luft, PY + (0.012 * gunga(s, 2, -0.15) + 0.025 * hoppA) * luft + 0.012 * gupp, 0);
  PLAN.rotation.z = (0.012 * gunga(s, 4) + 0.11 * lut) * luft + 0.08 * bump(16.95, 20.6, s, 1.1) - 0.05 * bump(88.6, ORD.landar, s, 0.8);   // nosen upp i starten, lite ner i landningen
  PROP.scale.y = 0.15 + 0.85 * Math.abs(Math.cos(2 * Math.PI * fas(s)));   // snurrar: bladen trycks ihop och sträcks ut kring navet
  PLAN.updateMatrixWorld(true);
  { const k = 1 - k01((alt - ALT0) / 0.5); PSKUGGA.visible = k > 0.02 && !ovan; PSKUGGA.position.set(PLAN.position.x + 0.05, PY - alt + 0.0012, 0.01); PSKUGGA.scale.setScalar(0.7 + 0.3 * k); }
  { const [x, y, z, r, v, syns] = fageln(s); FAGEL.G.visible = syns; FAGEL.G.position.set(x, y, z); FAGEL.G.rotation.z = r; FAGEL.VINGE.scale.y = v; FAGEL.OGA.scale.y = blinka(s); }
  // hunden: står på ängen i introt, hoppar in på "kliv", sitter sedan i förarplatsen
  const u = kliv(s), sits = PLAN.localToWorld(SITS.clone()), star = STAR;
  HUND.m.position.set(lerp(star.x, sits.x, mjuk(u)), lerp(star.y, sits.y, u) + 0.33 * Math.sin(Math.PI * u) + 0.015 * hopp(s), lerp(star.z, sits.z, u)); HUND.m.rotation.z = u > 0.9 ? PLAN.rotation.z : 0;
  $('figurer').append(HUND.G); HUND.L.rita(HUND.G, f, p); HUND.G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => u > 0.9 ? e.setAttribute('display', 'none') : e.removeAttribute('display'));
  scen.updateMatrixWorld(true); await HUND.FIG.textur(t); HUND.G.remove();
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: klipp på radens början (planet står kvar i bild), som 082 och 083. Bytena till och från ovanför molnen görs när molnet täcker bilden ----
const V = (x, y, d, o = {}) => () => [v3(x + (o.dx ?? 0.04), y + (o.dy ?? 0.14), d), v3(x, y, 0), 30];
const FX = pxX(1300) + 0.03;
const VY = { hel: V(0.05, PY - 0.05, 2.9, { dy: 0.12 }), gard: V(0.0, PY - 0.2, 3.1, { dy: 0.8 }), forare: V(FX, PY + 0.15, 1.45, { dy: 0.06 }), nara: V(0.08, PY + 0.08, 2.05, { dy: 0.06 }),
  himmel: V(0, TY + 0.05, 1.35, { dx: 0, dy: -0.05 }), mark: V(-0.3, PY - 0.1, 2.6, { dy: 0.1 }), prop: V(0.4, PY + 0.02, 1.15, { dy: 0.04 }), sida: V(-0.15, PY + 0.2, 3.0, { dy: 0.15 }),
  fagelN: V(-0.32, PY + 0.4, 1.5, { dy: 0.04 }), langt: V(0.6, PY + 0.15, 3.6, { dy: 0.2 }), ovan: V(0.2, PY + 0.1, 3.4, { dy: 0.35 }), sol: V(0.7, PY + 0.5, 3.0, { dy: 0.05 }), ner: V(0.0, PY - 0.15, 3.0, { dy: 0.9 }) };
const PSKUGGA = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.24), KSKUGGA); PSKUGGA.rotation.x = -Math.PI / 2; PSKUGGA.renderOrder = 1; scen.add(PSKUGGA);   // skuggan under planet på marken, tonas bort när det lyfter
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /forare|prop|fagelN/.test(n) ? 0.004 : 0.002 });
const r0 = (i, k) => rad(i, k) - 0.25, refr = (i, mitt) => [[r0(i, 0), 'hel'], [r0(i, 1), mitt], [r0(i, 2), 'forare'], [r0(i, 3), 'nara'], [R['refr' + (i + 1)].hopp - 0.1, 'hel', 1.4]];
for (const [t, n, d] of [[0, 'himmel'], [4.0, 'mark', 2.6], [11.55, 'prop'], [14.0, 'mark'], [16.4, 'hel', 2.0],
  ...refr(0, 'gard'), [30.2, 'gard', 2.0], [33.0, 'forare'], [35.9, 'sida', 0.9], [38.0, 'fagelN'], [40.0, 'hel', 1.0], [41.2, 'langt', 1.2],
  ...refr(1, 'gard'), [53.4, 'sida', 1.0], [55.9, 'hel'], [60.0, 'ovan', 1.4], [61.6, 'sol', 0.8], [62.7, 'ner', 1.2],
  [65.3, 'sida', 1.2], [68.7, 'forare'], [70.9, 'sida', 1.4], [73.8, 'nara'],
  ...refr(2, 'ner'), [88.4, 'sida', 1.0], [90.0, 'mark'], [92.9, 'sida', 1.0], [95.6, 'forare'], [97.4, 'sida', 1.0], [101.3, 'forare', 1.2], [104.5, 'mark', 1.6]]) d ? KAM.glid(t + FORE, d, n) : KAM.vy(t + FORE, n);
const SLUT = SANG - 1.5, RINGEN = v3(SITS.x, PY + SITS.y + 0.2, -0.02);   // kritringen runt hundens ansikte i förarplatsen
KAM.irisVid(SLUT + FORE, RINGEN, 300, { iris: [0, 1.1, 1.45, 2.2], len: true });
const PLANEN = KAM.plan(DURATION);
const LJUD = [['propeller/propeller-1', 11.7, 0.22], ['rull/rull-1', 14.2, 0.15], ['flygplan/flygplan-1', 16.8, 0.18], ['fladder/fladder-1', 36.3, 0.2], ['fagel-pip/fagel-pip-2', 37.4, 0.22],
  ['moln-puff/moln-puff-2', 55.5, 0.28], ['moln-puff/moln-puff-1', ORD.titt, 0.28], ['jippi/jippi-4', 63.3, 0.3], ['moln-puff/moln-puff-3', 89.7, 0.22], ['landa-mjuk/landa-mjuk-2', ORD.landar, 0.3]];
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, PLANEN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.03], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/087-flygplanet/sang.m4a', vol: 2.35 },
  ...LJUD.map(([f, t, vol]) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol }))] });
