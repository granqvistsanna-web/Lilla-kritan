// 121 Tittut med fordonen i sandlådan. Utseendet sedan 2026-12-25 (Sanna valde prov C av fyra: "place the items closer and sand pile a bit closer to viewer
// for some dimension", "no edges left and right to sandlåda", "white bg", "aim for stunning visuals and clear game"): benvit bakgrund utan himmel och kullar,
// sanden som ett färgfält ut ur bild åt sidorna, bara bakkanten kvar av sandlådan, kameran uppifrån som en spelplan och solen snett bakifrån.
// Färgerna, ljuset och hinkens handtag är omgjorda 2026-12-26 (../plan.md): ljusblå himmel, rosa fyrkant, ljus framifrån, len hög.
// Gömställena: bakom klosstornet (bak till vänster), bakom sandhögen (främst i mitten), i hinken (bak till höger). Klossarna är 085:s kod. Den blå himlen, kullarna
// och sandlådans sidor (filmen 23/12) finns i git-historiken.
// window.SCEN, window.ready och window.seek(t) för produktion/fframes-bok/exportera-scen.mjs; ?vy=namn för stillbilderna.
import * as THREE from 'three';
import { duk, kritYta, tex, ton, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { k01, lerp, v3, scenen, lad, bild, skugga, urklipp, djup, kortmotor, ljuset } from '/produktion/three-rum/popupbok/uppslag.js';
const SC = scenen(), { scen, cam, R } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', PI = Math.PI;
const BRED = 9;
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const del = (map, w, h, x, y, z, G = scen) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1, side: THREE.DoubleSide }); m.customDepthMaterial = djup(map); m.castShadow = m.receiveShadow = false; m.position.set(x, y, z); G.add(m); return m; };
const V2 = (x, y) => new THREE.Vector2(x, y);
const VZ = 0.49;   // vägens mitt z 0,62 (lib.rs VAG), framför högen
// Alla färger på ett ställe. ?f=namn:RRGGBB,namn:RRGGBB provar andra. Fordonens delar heter som materialen i GLB:erna, som är delade med andra filmer och aldrig görs om:
// färgen byts bara här.
const F = { himmel: 'C3E4F8', sand: 'ECD8B0', vag: 'E0C594', hog: 'E2B374', planka: 'D3A06C', fyrkant: 'F09FAF', trekant: '62A6E4', cirkel: 'FBCB4C', hink: 'A686DA', handtag: 'FBCB4C',
  traktor: '52AC4B', gravskopa: '17A398', arm: '17A398', skopa: '4A4F59', lastbil: 'DE4B3E', flak: '5597DE', tra: 'FBDFB8', dack: '2F2B30', himmelsljus: 'FFFFFF', markljus: 'EFE6D8', sol: 'FFF4E2', fyll: 'FFFFFF' };
const L = { himmel: 2.0, sol: 2.3, fyll: 0.9 };   // ljusens styrka (?f=_sol:2.6). fyll: ett svagt ljus framifrån utan skugga, annars står allas framsidor i skugga och färgerna blir grumliga
for (const s of (new URLSearchParams(location.search).get('f') || '').split(',').filter(Boolean)) { const [n, v] = s.split(':'); if (n[0] === '_') L[n.slice(1)] = +v; else F[n] = v; }
for (const n in F) F[n] = '#' + F[n];
const tre = (n, u = 0.05) => [F[n], ton(F[n], u), ton(F[n], -u)];   // kritYta: färgen, ljusa och mörka streck
const LADA = { x0: -4.7, x1: 4.7, z: -0.78 };   // bara bakkanten syns: sidorna ligger utanför marken
const GOM = { torn: { x: -0.52, z: -0.3 }, hog: { x: 0.06, z: 0.14 }, hink: { x: 0.62, z: -0.26 } };   // tätt, i en triangel i djupled (lib.rs TORN, HOG, HINK)
function sanden() { const W = 4096, H = Math.round(W * 3.4 / BRED), c = krit(W, H, tre('sand'), 0.75)   /* ljusare sand (Sanna 2026-12-25: "maybe a bit lighter sand"), högen har kvar sin ton */, x = c.getContext('2d'), k = W / BRED; x.lineCap = 'round';
  for (let i = 0; i < 3600; i++) { const r = 1.2 + (i * 7) % 5 * 0.5, u = (i * 1597) % W, v = (i * 2741 + (i * i) % 977) % H;   // sandkorn: små ljusa och mörka prickar över hela ytan (Sanna 2026-12-18: "a bit more texture")
    x.fillStyle = i % 3 ? 'rgba(190,138,78,.3)' : 'rgba(255,248,230,.45)'; x.beginPath(); x.ellipse(u, v, r * 1.6, r, 0, 0, 2 * PI); x.fill(); }
  { const [hx, hy] = [(GOM.hog.x + 4.5) * k, (GOM.hog.z + 1.15) * k]; x.save(); x.translate(hx, hy); x.scale(1, 0.76); const g = x.createRadialGradient(0, 0, 0.3 * k, 0, 0, 0.52 * k); g.addColorStop(0, F.hog + 'cc'); g.addColorStop(0.4, F.hog + '55'); g.addColorStop(1, F.hog + '00'); x.fillStyle = g; x.fillRect(-0.6 * k, -0.6 * k, 1.2 * k, 1.2 * k); x.restore(); }   // sand som rasat runt högens fot: högen går mjukt över i marken
  // inga ljusa vågstreck i sanden (Sanna 2026-12-18 0:21: "i dont like the white lines, remove them")
  const P = new THREE.SplineCurve([[-4.6, -0.75], [-2.6, -0.55], [-1.6, -0.1], [-1.0, 0.12], [0.0, 0.14], [0.8, 0.12], [1.5, 0.35], [2.3, 1.0], [3.2, 2.4]].map(([a, b]) => V2((a + 4.5) * k, (b + VZ + 1.15) * k))).getSpacedPoints(300),
    nor = i => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = b.clone().sub(a).normalize(); return V2(-d.y, d.x); },
    sida = (e, d) => P.map((p, i) => p.clone().addScaledVector(nor(i), e * (0.2 * k + d * (6 * Math.sin(i * 0.9) + 4 * Math.sin(i * 2.7 + 1)))));   // ojämn kant
  const m = duk(W, H), q = m.getContext('2d'), linje = (e, b, f) => { q.strokeStyle = f; q.lineWidth = b; q.lineCap = 'butt'; q.setLineDash([0.011 * k, 0.009 * k]); q.beginPath(); sida(e, 0).forEach(p => q.lineTo(p.x, p.y)); q.stroke(); q.setLineDash([]); };
  q.filter = 'blur(5px)'; q.fillStyle = '#000'; q.beginPath(); [...sida(1, 1), ...sida(-1, 1).reverse()].forEach(p => q.lineTo(p.x, p.y)); q.fill(); q.filter = 'none';   // mjuk kant, ingen vit kant: vägen ligger platt
  q.globalCompositeOperation = 'source-atop'; q.drawImage(krit(W, H, tre('vag'), 0.8), 0, 0); q.lineCap = 'round';
  for (const e of [-0.45, 0.45]) linje(e, 0.04 * k, 'rgba(158,100,48,.24)');   // lastbilens hjulspår, med däckmönster
  for (let i = 0; i < 70; i++) { const p = P[(i * 37) % P.length], n = nor((i * 37) % P.length), r = 3 + (i % 3) * 2; q.fillStyle = i % 2 ? 'rgba(150,98,52,.55)' : 'rgba(246,222,182,.7)'; q.beginPath(); q.arc(p.x + n.x * ((i * 53) % 150 - 75), p.y + n.y * ((i * 53) % 150 - 75), r, 0, 7); q.fill(); }   // små stenar
  x.drawImage(m, 0, 0);
  const [a, o, v] = [(LADA.x0 + 4.5) * k, (LADA.x1 + 4.5) * k, (LADA.z + 1.15) * k];   // mjuk skugga i sanden innanför kanten, sedan gräset utanför
  x.save(); x.beginPath(); x.rect(a, v, o - a, H); x.clip(); x.filter = 'blur(14px)'; x.strokeStyle = 'rgba(120,70,24,.5)'; x.lineWidth = 0.09 * k; x.beginPath(); x.moveTo(a, H + 50); x.lineTo(a, v); x.lineTo(o, v); x.lineTo(o, H + 50); x.stroke(); x.restore();
  const cx = 4.55 * k, cy = 1.3 * k, g = x.createRadialGradient(cx, cy, 0.5 * k, cx, cy, 3.0 * k); g.addColorStop(0, 'rgba(176,104,40,0)'); g.addColorStop(1, 'rgba(176,104,40,.2)'); x.fillStyle = g; x.fillRect(0, 0, W, H);   // ljust mitt i leken, varmare och mörkare utåt
  return c; }   // inget gräs: sanden går ut ur bild åt sidorna
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 3.4), new THREE.MeshLambertMaterial({ map: tex(sanden()) })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 0.55); g.receiveShadow = true; g.name = 'sanden'; scen.add(g); }
// väggen strax bakom bakkanten, olyst, i krita som allt annat (Sanna 2026-12-26: "how can bg be nicer and look better?"): djupare blå uppåt och ett varmt dis mot kanten,
// så att himlen och sanden hör ihop. ?bgv=1 ljusblå (F.himmel) med toning, 2 + två mjuka kullar ton i ton, 3 kraftigare blå (byggd), 4 trädgård i oskärpa: sandladan/prov-2026-12-26/bakgrund.jpg
const BGV = +(new URLSearchParams(location.search).get('bgv') ?? 3), VAGG = { b: 9, h: 3, y: 1.3 };
function vaggen() { const W = 6144, H = Math.round(W * VAGG.h / VAGG.b), k = W / VAGG.b, PX = a => (a + VAGG.b / 2) * k, PY = y => H - (y - VAGG.y + VAGG.h / 2) * k;
  const bas = BGV === 3 ? '#A6D6F7' : F.himmel, kr = f => krit(W, H, [f, ton(f, 0.03), ton(f, -0.03)], 0.6), c = kr(bas), x = c.getContext('2d');
  const tona = (y0, y1, f0, f1) => { const g = x.createLinearGradient(0, PY(y0), 0, PY(y1)); g.addColorStop(0, f0); g.addColorStop(1, f1); x.fillStyle = g; x.fillRect(0, 0, W, H); };
  tona(0.4, 1.5, 'rgba(84,164,236,0)', `rgba(84,164,236,${BGV === 3 ? 0.75 : 0.5})`);
  const form = (rita, farg, sudd) => { const m = duk(W, H), q = m.getContext('2d'); q.filter = `blur(${sudd}px)`; q.fillStyle = '#000'; rita(q); q.filter = 'none'; q.globalCompositeOperation = 'source-in'; q.drawImage(kr(farg), 0, 0); x.drawImage(m, 0, 0); };
  const kulle = (cx, rx, ry) => q => { q.beginPath(); q.ellipse(PX(cx), PY(0), rx * k, ry * k, 0, 0, 7); q.fill(); };
  if (BGV === 2) { form(kulle(-1.5, 2.3, 0.58), '#BFE6DC', 4); form(kulle(1.75, 1.8, 0.4), '#A6DCCB', 4); }
  if (BGV === 4) { let r0 = 5; const R = () => (r0 = (r0 * 9301 + 49297) % 233280) / 233280; x.filter = 'blur(60px)';
    for (let i = 0; i < 46; i++) { x.fillStyle = ['#BFE6C6', '#A9DDB4', '#C9ECCB', '#9FD6B2'][i % 4]; x.beginPath(); x.arc(PX(-4.6 + 9.2 * R()), PY(0.02 + 0.2 * R()), (0.22 + 0.24 * R()) * k, 0, 7); x.fill(); }
    x.filter = 'blur(7px)'; for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(255,255,${225 + 30 * R() | 0},${0.1 + 0.2 * R()})`; x.beginPath(); x.arc(PX(-4.5 + 9 * R()), PY(0.12 + 1.5 * R() ** 1.5), (0.025 + 0.07 * R()) * k, 0, 7); x.fill(); } x.filter = 'none'; }
  tona(0.05, 0.5, 'rgba(255,247,226,.8)', 'rgba(255,247,226,0)');
  return c; }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(VAGG.b, VAGG.h), new THREE.MeshBasicMaterial({ map: tex(vaggen()) })); h.position.set(0, VAGG.y, LADA.z - 0.1); h.name = 'papperet'; scen.add(h); scen.background = new THREE.Color(F.himmel); }
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['96,54,18', 0.62, 0.34], mjuk: true });
const KRAM = '#FFFDF6', FARG = { fyrkant: tre('fyrkant'), trekant: tre('trekant'), cirkel: tre('cirkel') };   // träklossar i ljusa pastelltoner (Sanna 2026-12-15: "more wooden blocks in light pastel shades")
const HORN = 34, VITT = 1;   // hörnens radie och den vita kanten, px. Ingen vit kant: färgen går ut till kanten som på en målad träkloss (Sanna 2026-12-15: "can the shapes be a bit more like klossar")
function bana(x, sort, W, H, e) {   // e: hur långt innanför bildens kant
  x.beginPath(); if (sort === 'cirkel') { x.arc(W / 2, H / 2, W / 2 - e, 0, 7); return; }
  if (sort === 'fyrkant') x.rect(e, e, W - 2 * e, H - 2 * e); else { const r = H / 3, k = (r - e) / r, cy = H - r; for (const [a, b] of [[0, H], [W / 2, 0], [W, H]]) x.lineTo(W / 2 + (a - W / 2) * k, cy + (b - cy) * k); } x.closePath(); }
// träets ådring: långa vågiga ränder och några kvistar, svagt (Sanna 2026-12-15: "a bit more texture to the blocks")
function adra(q, W, H, a = 0.15) { q.save(); q.globalCompositeOperation = 'source-atop'; let r = 7 + W % 11; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let y = -20; y < H + 20; y += 9 + 14 * R()) { q.beginPath(); const f = 0.004 + 0.004 * R(), A = 3 + 7 * R(), p = 6 * R(); for (let u = 0; u <= W; u += 12) q.lineTo(u, y + A * Math.sin(f * u + p) + 2 * Math.sin(0.03 * u + p));
    q.lineWidth = 1.5 + 3 * R(); q.strokeStyle = R() < 0.5 ? `rgba(110,70,30,${a * (0.5 + R())})` : `rgba(255,250,235,${a * (0.6 + R())})`; q.stroke(); }
  for (let k = 0; k < 2; k++) { const cx = W * (0.2 + 0.6 * R()), cy = H * (0.25 + 0.5 * R()); for (let j = 1; j < 4; j++) { q.beginPath(); q.ellipse(cx, cy, 10 * j, 4 * j, 0, 0, 7); q.lineWidth = 2; q.strokeStyle = `rgba(110,70,30,${a * 0.8})`; q.stroke(); } }
  q.restore(); }
function formBild(sort, W, H = W) { const c = duk(W, H), x = c.getContext('2d'), rita = (q, r, f) => { bana(q, sort, W, H, HORN); q.lineJoin = 'round'; q.lineWidth = 2 * r; q.strokeStyle = q.fillStyle = f; q.fill(); q.stroke(); };
  rita(x, HORN - 1, KRAM); const m = duk(W, H), q = m.getContext('2d'); rita(q, HORN - VITT, '#000'); q.globalCompositeOperation = 'source-in'; q.drawImage(krit(W, H, FARG[sort], 0.75), 0, 0); adra(q, W, H); x.drawImage(m, 0, 0); return c; }
const MATT = { fyrkant: [800, 800], trekant: [900, 779], cirkel: [700, 700] }, BILD = Object.fromEntries(Object.entries(MATT).map(([n, [W, H]]) => [n, formBild(n, W, H)])), KARTA = Object.fromEntries(Object.entries(BILD).map(([n, c]) => [n, tex(c)]));
const TJ = 0.14, FAS = 0.014, SIDOR = { ...FARG, planka: tre('planka', 0.06) };   // som byggklossar i trä: tjocka, slipade kanter, samma färg runt om (ljuset skuggar sidorna)
function rundad(pts, r) { const S = new THREE.Shape(), n = pts.length;   // en månghörning (moturs) med runda hörn, som bildens kant. absarc drar själv linjen fram till bågen och ExtrudeGeometry sluter formen: en egen lineTo eller closePath gav dubbla punkter, och då en svart tagg i trekantens topp
  pts.forEach((p, i) => { const d1 = pts[(i + n - 1) % n].clone().sub(p).normalize(), d2 = pts[(i + 1) % n].clone().sub(p).normalize(), th = Math.acos(d1.dot(d2)) / 2, t = r / Math.tan(th),
    c = p.clone().addScaledVector(d1.clone().add(d2).normalize(), r / Math.sin(th)), t1 = p.clone().addScaledVector(d1, t), t2 = p.clone().addScaledVector(d2, t);
    if (!i) S.moveTo(t1.x, t1.y); S.absarc(c.x, c.y, r, Math.atan2(t1.y - c.y, t1.x - c.x), Math.atan2(t2.y - c.y, t2.x - c.x), false); }); return S; }
function kontur(sort, b) { const [W, H] = MATT[sort], q = b / W, h = b * H / W, r = (HORN - 1) * q, e = q;   // e: bilden slutar 1 px innanför rutan
  if (sort === 'cirkel') { const S = new THREE.Shape(); S.absarc(0, 0, b / 2 - e, 0, 2 * PI * 55 / 56, false); return S; }   // inte hela varvet: en dubbel slutpunkt gav ett hack i kanten
  if (sort === 'fyrkant') return rundad([V2(-b / 2 + e, -h / 2 + e), V2(b / 2 - e, -h / 2 + e), V2(b / 2 - e, h / 2 - e), V2(-b / 2 + e, h / 2 - e)], r);
  const ri = H / 3, k = (ri - 1) / ri, cy = H - ri; return rundad([[0, H], [W, H], [W / 2, 0]].map(([u, v]) => V2((W / 2 + (u - W / 2) * k - W / 2) * q, (H / 2 - (cy + (v - cy) * k)) * q)), r); }
function klossgeo(S, b, h, tj = TJ, fas = FAS) { const g = new THREE.ExtrudeGeometry(S, { depth: tj - 2 * fas, bevelEnabled: true, bevelThickness: fas, bevelSize: fas, bevelOffset: -fas, bevelSegments: 4, curveSegments: 28 }); g.translate(0, 0, fas - tj);
  const p = g.attributes.position, uv = g.attributes.uv, { start, count } = g.groups[0]; for (let i = start; i < start + count; i++) uv.setXY(i, p.getX(i) / b + 0.5, p.getY(i) / h + 0.5); return g; }   // fram- och baksidan får bilden, sidorna sin krita
// sidorna utan upprepning: exportera-scen bakar repeat i hela geometrins uv, och då upprepades framsidans bild också (svarta prickar i fframes)
const sidan = n => { const c = krit(1024, 1024, SIDOR[n], 0.8); adra(c.getContext('2d'), 1024, 1024, 0.14); return new THREE.MeshLambertMaterial({ map: tex(c) }); };
function klossen(geo, map, sort, G = scen) { const m = new THREE.Mesh(geo, [new THREE.MeshLambertMaterial({ map, emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1 }), sidan(sort)]); m.castShadow = true; G.add(m); return m; }
const kloss = (sort, b, G = scen) => { const [W, H] = MATT[sort], h = b * H / W, m = klossen(klossgeo(kontur(sort, b), b, h), KARTA[sort], sort, G); m.name = sort; m.b = b; m.h = h; return m; };
{ const PH = 0.068, planka = (l, x, z, ry) => [0, 1].forEach(i => { const c = krit(2048, 64, SIDOR.planka, 0.8); adra(c.getContext('2d'), 2048, 64, 0.2); const h = PH - 0.003, g = klossgeo(rundad([V2(-l / 2, -h / 2), V2(l / 2, -h / 2), V2(l / 2, h / 2), V2(-l / 2, h / 2)], 0.016), l, h, 0.07, 0.01), m = klossen(g, tex(c), 'planka'); m.position.set(x, SIDA + PH * (i + 0.5), z); m.rotation.y = ry; m.name = 'sandlådan'; });
  [-3.18, 0, 3.18].forEach(x => planka(3.19, x, LADA.z, 0)); }   // bara bakkanten, tre plankor i rad ut ur bild

// ---- gömställena, från vänster: klosstornet (bakom), sandhögen (under), hinken (i). Inget mer: få saker (Sanna 2026-12-14: "less assets"). Fordonen kör på grusvägen framför ----
// klosstornet: en stor blå fyrkant, en gul cirkel ovanpå och en röd trekant bredvid, som 085:s klossar. Fordonet ryms bakom fyrkanten (minst TJ bakom framsidan)
const TORN = new THREE.Group(); TORN.name = 'tornet'; TORN.position.set(GOM.torn.x, SIDA, GOM.torn.z); scen.add(TORN);
{ const f = kloss('fyrkant', 0.36, TORN), c = kloss('cirkel', 0.2, TORN), t = kloss('trekant', 0.2, TORN);
  f.position.set(0, f.h / 2, 0); c.position.set(0.03, f.h + c.h / 2 - 0.004, -0.02); c.rotation.z = 0.2; t.position.set(-0.27, t.h / 2, 0.06); t.rotation.y = 0.25; }
// sandhögen (Sanna 2026-12-18 1:36: "make sandhög a bit more real looking"): en riktig hög som när man öser sand, raka sidor som planar ut mot marken,
// en rund mjuk topp, lite knölig och ojämn runt om, sandkorn i stället för ljusa streck. Fuktigare och mörkare mot foten. Grävskopan gömmer sig bakom
const HOG = (() => { const N = 48, pr = [];   // bred nog att gömma grävskopan: mjuk rund topp, sidor som sluttar ut mot en utplanad fot
  for (let i = 0; i <= N; i++) { const r = i / N; pr.push(V2(r, (1 - r ** 2.0) ** 0.9 * (1 - 0.12 * Math.exp(-(((1 - r) / 0.12) ** 2))))); } pr.push(V2(1.04, -0.03)); pr.reverse();   // från foten upp, så att ytan vänds utåt
  const g = new THREE.LatheGeometry(pr, 96), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z);
    const ojamn = 1 + 0.045 * Math.sin(3 * a + 1) + 0.018 * Math.sin(7 * a + 2) + 0.005 * Math.sin(13 * a);   // ojämn fot
    const knol = (0.03 * Math.sin(5 * a + 4 * r) + 0.018 * Math.sin(11 * a - 6 * r)) * Math.sin(PI * r) * THREE.MathUtils.smoothstep(r, 0.3, 0.7);   // inga knölar i toppen: de blev veck, som i tyg   // små knölar på sidorna
    p.setXYZ(i, x * ojamn, Math.max(-0.03, y * (1 + 0.04 * Math.sin(2 * a + 0.5) * r) + knol), z * ojamn); }
  g.computeVertexNormals();
  const W = 1024, H = 512, t = krit(W, H, tre('hog', 0.04), 0.8), q = t.getContext('2d');
  const fot = q.createLinearGradient(0, H * 0.55, 0, H); fot.addColorStop(0, 'rgba(150,96,44,0)'); fot.addColorStop(1, 'rgba(150,96,44,.38)'); q.fillStyle = fot; q.fillRect(0, 0, W, H);   // bildens nederkant = foten
  let r0 = 11; const R = () => (r0 = (r0 * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 5200; i++) { const u = R() * W, v = R() * H, rr = 0.8 + 1.8 * R(); q.fillStyle = R() < 0.62 ? `rgba(150,98,48,${0.16 + 0.22 * R()})` : `rgba(255,240,208,${0.12 + 0.2 * R()})`; q.beginPath(); q.arc(u, v, rr, 0, 7); q.fill(); }   // sandkorn
  for (let i = 0; i < 40; i++) { const u = R() * W, v = H * (0.2 + 0.75 * R()); q.fillStyle = `rgba(140,90,42,${0.06 + 0.07 * R()})`; q.beginPath(); q.ellipse(u, v, 10 + 20 * R(), 3 + 5 * R(), 0, 0, 7); q.fill(); }   // små skuggor där sanden rasat
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(t) })); m.scale.set(0.36, 0.36, 0.26);   /* hög nog att gömma grävskopan för kameran uppifrån */ m.position.set(GOM.hog.x, SIDA - 0.01, GOM.hog.z); m.rotation.y = PI;   /* sömmen bakåt */ m.castShadow = m.receiveShadow = true; m.name = 'sandhögen'; scen.add(m); return m; })();   // högre än grävskopan, som gömmer sig bakom (Sanna 2026-12-18)
// småhögar utspridda i sanden (Sanna 2026-12-18: "piles scattered in sand"), utanför vägen och fordonens spår
[[-1.6, -0.5, 0.09], [1.65, -0.2, 0.08]].forEach(([x, z, r], i) => {
  const m = HOG.clone(); m.name = `liten hög ${i}`; m.scale.set(r, r * 0.4, r * 0.8); m.position.set(x, SIDA - 0.004, z); m.rotation.y = i * 1.7; scen.add(m); });
// hinken: en stor lila plasthink (Sanna 2026-12-18: "make the yellow bucket purple instead") som ligger på sidan med öppningen snett bort åt höger, så att man inte ser in. Tippbilen ryms i den
const HINK = new THREE.Group(); HINK.name = 'hinken'; HINK.position.set(GOM.hink.x, SIDA, GOM.hink.z); HINK.rotation.y = 0.25; scen.add(HINK);
{ const R1 = 0.17, R0 = 0.13, L = 0.34, plast = (f, side) => { const c = krit(512, 256, f, 0.5); return new THREE.MeshLambertMaterial({ map: tex(c), side }); },
    ut = plast(tre('hink'), THREE.FrontSide), inne = plast([ton(F.hink, -0.14), ton(F.hink, -0.1), ton(F.hink, -0.18)], THREE.BackSide), B = new THREE.Group();
  const g = new THREE.CylinderGeometry(R1, R0, L, 48, 1, true), mo = new THREE.Mesh(g, ut), mi = new THREE.Mesh(g, inne), botten = new THREE.Mesh(new THREE.CircleGeometry(R0, 48), plast([ton(F.hink, -0.04), F.hink, ton(F.hink, -0.08)], THREE.DoubleSide));
  botten.rotation.x = PI / 2; botten.position.y = -L / 2; const kant = new THREE.Mesh(new THREE.TorusGeometry(R1, 0.012, 12, 64), ut); kant.rotation.x = PI / 2; kant.position.y = L / 2;
  // handtaget är uppfällt över hinken, fäst i kantens sidor: förut stod det rakt ut ur öppningen, mitt i lastbilens väg, och stack genom plasten
  const handtag = new THREE.Mesh(new THREE.TorusGeometry(R1 + 0.01, 0.007, 10, 64, PI), plast(tre('handtag'), THREE.FrontSide)), lut = 25 * PI / 180, upp = v3(-Math.cos(lut), -Math.sin(lut), 0), sid = v3(0, 0, 1);
  handtag.position.y = L / 2; handtag.scale.y = 1.35; handtag.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(sid, upp, sid.clone().cross(upp)));
  for (const m of [mo, mi, botten, kant, handtag]) { m.castShadow = true; m.receiveShadow = true; B.add(m); }
  B.rotation.z = -PI / 2; B.position.set(0, (R1 + R0) / 2 + 0.004, 0); B.rotation.x = Math.atan((R1 - R0) / L); HINK.add(B); }

// mjuka fotskuggor under sakerna: de står i sanden, inte på den
{ const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(120,66,20,.5)'); g.addColorStop(1, 'rgba(120,66,20,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  const M = new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }), fot = (x, z, w, d, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M); m.rotation.x = -PI / 2; m.position.set(x, SIDA + 0.0005 + 0.0001 * i, z); m.name = `fotskugga ${i}`; scen.add(m); };
  fot(GOM.torn.x, GOM.torn.z - 0.05, 0.56, 0.34, 0); fot(GOM.torn.x - 0.27, GOM.torn.z + 0.02, 0.32, 0.3, 1); fot(GOM.hog.x, GOM.hog.z, 0.94, 0.7, 2); fot(GOM.hink.x, GOM.hink.z, 0.5, 0.42, 3); }

// ---- fordonen: trä-leksaker i 3D (Sculta, produktion/sculta/fordon-tra/, Sanna 2026-12-18: "make fordon in 3d too", "more simple") ----
// Origo i gruppen = mitt under fordonet på marken, fronten mot +x. Delarna fframes rör efter namn: "<namn> hjul N" (däck + nav, vrids runt navet),
// "gravskopa arm" och "gravskopa skopa" (vridpunkterna ur rigg.json), "sandklump" (sanden i skopan). "<namn> skugga" är en mjuk skugga på marken.
const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
const { mergeVertices } = await import('three/addons/utils/BufferGeometryUtils.js');
const TRA = '/produktion/sculta/fordon-tra/', RIGG = await (await fetch(TRA + 'rigg.json')).json();
const piv = ([x, y, z]) => new THREE.Vector3(x, z, -y);   // Sculta (Z upp) -> three
// målat trä som klossarna: färgen i krita med ådring (adra), uv från sidan (x, y) så att ådringen går längs fordonet. Däcken utan (gummi)
const TRAFARG = {}, tra = (farg, geo) => { const h = '#' + farg.getHexString(); if (!TRAFARG[h]) { const c = new THREE.Color(h), lj = c.clone().offsetHSL(0, -0.03, 0.06), mo = c.clone().offsetHSL(0, 0.02, -0.07);
    const k = krit(1024, 1024, ['#' + c.getHexString(), '#' + lj.getHexString(), '#' + mo.getHexString()], 0.45); adra(k.getContext('2d'), 1024, 1024, 0.07); TRAFARG[h] = tex(k); }   // svag ådring (Sanna: "a bit more subtle")
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[2 * i] = p.getX(i) / 0.34 + 0.5; uv[2 * i + 1] = p.getY(i) / 0.34 + 0.15 + 0.4 * p.getZ(i); }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return new THREE.MeshLambertMaterial({ map: TRAFARG[h] }); };
const VITA_KANTER = false;   // borttagna (Sanna 2026-12-18 kväll: "remove them too")
const FORDON = {};
for (const [namn, r] of Object.entries(RIGG)) {
  const rot = (await new GLTFLoader().loadAsync(`${TRA}${namn}.glb`)).scene, G = new THREE.Group(); G.name = namn; scen.add(G);
  rot.updateMatrixWorld(true); const del = {};
  rot.traverse(o => { if (!o.isMesh) return; o.geometry = o.geometry.clone().applyMatrix4(o.matrixWorld); o.position.set(0, 0, 0); o.quaternion.identity(); o.scale.set(1, 1, 1);
    o.material = o.name.startsWith('hjul_') ? new THREE.MeshLambertMaterial({ color: F.dack }) : tra(new THREE.Color(F[o.material.name]), o.geometry); o.castShadow = o.receiveShadow = true; del[o.name] = o; });
  const led = (nm, p, far, ...delar) => { const g = new THREE.Group(), w = piv(p); g.name = `${namn} ${nm}`; g.position.copy(w); far.add(g);   // G står i origo: vridpunkten är världsläget
    for (const d of delar) if (del[d]) { del[d].geometry.translate(-w.x, -w.y, -w.z); g.add(del[d]); delete del[d]; } return g; };
  r.hjul.forEach((h, i) => led(`hjul ${i}`, h.mitt, G, `hjul_${i}`, `nav_${i}`));
  if (r.arm) { const a = led("arm", r.arm, G, "arm", "led"), sko = led("skopa", r.skopa, G, "skopa");
    a.attach(sko);   // skopan sitter på armen
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.03, 24, 12, 0, 2 * PI, 0, PI / 2), new THREE.MeshLambertMaterial({ color: F.hog })); k.scale.set(0.9, 0.6, 0.85);
    k.name = 'sandklump'; k.position.set(0.018, 0.006, 0); k.castShadow = true; sko.add(k); }   // sanden ovanpå skopans kant
  for (const o of Object.values(del)) G.add(o);
  // vit kant runt fordonet (Sanna 2026-12-18: "add slight white rims to fordon"): ett vitt skal, lite uppblåst längs de utjämnade normalerna, bara baksidan,
  // som syns som en tunn vit kant runt silhuetten. Skalet sitter i samma grupp som delen, så det följer hjulen och armen
  const KANT = new THREE.MeshLambertMaterial({ color: '#FFFFFF', emissive: '#FFFFFF', emissiveIntensity: 0.85, side: THREE.BackSide });
  if (VITA_KANTER) G.traverse(o => { if (!o.isMesh || o.userData.kant) return; const g = mergeVertices(o.geometry.clone().deleteAttribute('normal').deleteAttribute('uv'), 1e-4); g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * 0.0035, p.getY(i) + n.getY(i) * 0.0035, p.getZ(i) + n.getZ(i) * 0.0035);
    const k = new THREE.Mesh(g, KANT); k.name = `${o.name} kant`; k.userData.kant = true; k.castShadow = k.receiveShadow = false; o.add(k); });
  const b = new THREE.Box3().setFromObject(G), sk = new THREE.Mesh(new THREE.PlaneGeometry((b.max.x - b.min.x) * 1.05, 0.13), KSKUGGA); sk.rotation.x = -PI / 2; sk.name = `${namn} skugga`; sk.renderOrder = 1; scen.add(sk);
  FORDON[namn] = { G, sk };
}
const stall = (n, x, z, o = {}) => { const { G, sk } = FORDON[n]; G.visible = sk.visible = true; G.position.set(x, o.y ?? SIDA, z); G.rotation.y = o.vand ? PI : 0; sk.position.set(x, SIDA + 0.0009, z + 0.006); sk.visible = !o.y;
  for (const [d, v] of Object.entries(o.vrid || {})) scen.getObjectByName(`${n} ${d}`).rotation.z = v * PI / 180; };

// ---- ljuset och kameran (085:s) ----
const { ljus } = ljuset(scen, { himmel: [F.himmelsljus, F.markljus, L.himmel], sol: [F.sol, L.sol] }); { const m = scen.getObjectByName('molnskugga'); if (m) m.visible = false; } ljus.position.set(-2.4, 3.2, -1.8); ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();
if (L.fyll) { const l = new THREE.DirectionalLight(F.fyll, L.fyll); l.position.set(0.8, 1.4, 3); scen.add(l); }   // solen snett bakifrån vänster: skuggorna faller mot oss
const V = (x, y, d, v, dy, z = 0, fov = 30) => { const a = v * PI / 180; return { pos: v3(x + d * Math.sin(a), y + dy, z + d * Math.cos(a)), mal: v3(x, y, z), fov }; };   // som vy() i lib.rs
// Stillbilderna: vy + vilka fordon som står var. Vyerna är lib.rs vyer (samma tal). ?vy=export: fordonen utanför bild (exportera-scen.mjs; fframes ställer dem)
const { torn: TO, hog: HO, hink: HI } = GOM, VAG = 0.13 + VZ, BAKOM = HO.z - 0.4;
const GOMDA = [['traktor', TO.x, TO.z - 0.24], ['gravskopa', HO.x + 0.045, BAKOM, { vand: true }], ['lastbil', HI.x + 0.02, HI.z - 0.03, { y: SIDA + 0.03, vand: true }]];   // alla tre gömda: inget får synas
const KAM = {
  hel:   V(0.05, 0.14, 2.45, -8, 0.9, 0, 24),                      // alla tre gömställena, som en spelplan
  vag:   V(0.0, 0.14, 1.3, 6, 0.4, VAG),                           // fordonet visar sig på vägen
  torn:  V(TO.x - 0.12, 0.24, 1.6, 6, 0.42, TO.z + 0.1),
  hog:   V(HO.x - 0.22, 0.17, 1.6, 5, 0.45, HO.z - 0.06),          // högen och luckan till vänster där grävskopan kommer fram
  hink:  V(HI.x + 0.12, 0.19, 1.45, -6, 0.42, HI.z + 0.1),
  retas: V(0.3, 0.16, 2.0, 6, 0.28, -0.1),                         // sandhögen och hinken, lågt och snett från höger: luckan mellan dem syns, och traktorn ryms bakom dem
  nara:  V(-0.1, 0.12, 0.9, 8, 0.2, VAG),
  rad:   V(0.0, 0.16, 1.6, 3, 0.45, VAG),
};
const VYER = { export: { vy: KAM.hel, f: [['traktor', -3, 1.5], ['gravskopa', -3.5, 1.5], ['lastbil', -4, 1.5]] },
  ...Object.fromEntries(Object.entries(KAM).flatMap(([n, vy]) => [[n, { vy }], [n + '-gomda', { vy, f: GOMDA }]])),
  rad: { vy: KAM.rad, f: [['traktor', -0.42, VAG], ['gravskopa', 0, VAG, { vrid: { arm: -8 } }], ['lastbil', 0.42, VAG]] },
  hej: { vy: KAM.vag, f: [['gravskopa', 0, VAG]] },
};
// ?stall=namn,x,z,vänd(0|1),arm°;… ställer fordon i en vy, för att prova gömställen och kikar
const STALL = (new URLSearchParams(location.search).get('stall') || '').split(';').filter(Boolean).map(s => { const [n, x, z, vand, arm] = s.split(','); return [n, +x, +z, { vand: vand === '1', vrid: arm ? { arm: +arm } : {} }]; });
const VALD = new URLSearchParams(location.search).get('vy') || 'export';
function visa(n) { const s = VYER[n] ?? VYER.hel; for (const { G, sk } of Object.values(FORDON)) G.visible = sk.visible = false; for (const [f, x, z, o] of [...(s.f || []), ...STALL]) stall(f, x, z, o);
  cam.position.copy(s.vy.pos); cam.fov = s.vy.fov; cam.updateProjectionMatrix(); cam.lookAt(s.vy.mal); R.render(scen, cam); }
// titeln i himlen som i Kritans musik (Sanna 2026-12-18: tittut-kortet arkiverat), en färg, mitt i bild, Rust poppar bokstäverna
{ const T = await titeln(scen, 'Tittut med fordonen', 0.068, '#EE4B3B', 6); T.G.position.set(0, 1.2, -0.55); T.lista.forEach(({ o, i }) => { o.name = `bokstav ${i}`; }); T.G.visible = VALD === 'export'; }
window.SCEN = scen; window.visa = visa; window.seek = () => visa(VALD); visa(VALD); window.ready = true;
