// Tittut med fordonen i sandlådan: Kritans musik-uppställningen (085:s sandlåda, blå himmel, gröna kullar, pastellklossar i trä), utan bok.
// Ängen används aldrig mer (Sanna 2026-12-18: "never use this bg. use the set up of kritans musik rather. maybe sand låda such with toys such as shapes song").
// Gömställena: bakom klosstornet, under sandhögen, i hinken. Sandlådan, kullarna, himlen och klossarna är 085:s kod (avsnitt/085-…/scener/angen/angen.js).
// window.SCEN, window.ready och window.seek(t) för produktion/fframes-bok/exportera-scen.mjs; ?vy=namn för stillbilderna.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { k01, lerp, v3, scenen, lad, bild, skugga, urklipp, djup, kortmotor, ljuset } from '/produktion/three-rum/popupbok/uppslag.js';
const SC = scenen(), { scen, cam, R } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', PI = Math.PI;
const RUM = false, KULLE = false, SAND = true, STARK = false, BRED = 9;
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const del = (map, w, h, x, y, z, G = scen) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1, side: THREE.DoubleSide }); m.customDepthMaterial = djup(map); m.castShadow = m.receiveShadow = false; m.position.set(x, y, z); G.add(m); return m; };
const V2 = (x, y) => new THREE.Vector2(x, y);
// ---- prov 2026-12-25, ?var=a|b|c|d (Sanna: "place the items closer and sand pile a bit closer to viewer for some dimension", "no edges left and right to sandlåda",
// "white bg", "try some different compositions, light and such. aim for stunning visuals and clear game"). Utan var är scenen som i filmen 23/12.
// gom: gömställena, fran: solens plats, ljus: ljuset(), hel: kameran V(x, y, d, o), vag: vägens z (fordonen kör framför högen), spel: fordon i provbilden
const NARA = { torn: { x: -0.5, z: -0.24 }, hog: { x: 0.06, z: 0.14 }, hink: { x: 0.6, z: -0.2 } };
const PROV = {
  a: { gom: NARA, fran: [-3.6, 3.0, 1.2], ljus: { himmel: ['#FFFDF7', '#E4CFB0', 1.6], sol: ['#FFF1DD', 2.5] }, hel: [0.05, 0.18, 2.1, { v: 0, dy: 0.42, fov: 28 }] },                    // rak och ren, mjukt ljus snett framifrån
  b: { gom: NARA, fran: [-4.0, 1.9, 0.9], ljus: { himmel: ['#F2F6FF', '#E6C79E', 1.45], sol: ['#FFE0B4', 2.9] }, hel: [0.05, 0.2, 2.1, { v: 16, dy: 0.3, fov: 28 }] },                  // lågt varmt sidoljus, långa skuggor, kameran snett från höger
  c: { gom: NARA, fran: [-2.4, 3.2, -1.8], ljus: { himmel: ['#FFFDF7', '#EBD3AE', 2.0], sol: ['#FFF0D8', 2.6] }, hel: [0.05, 0.12, 2.3, { v: -8, dy: 1.0, fov: 24 }] },                // uppifrån som en spelplan, solen snett bakifrån
  d: { gom: { torn: { x: -0.62, z: -0.3 }, hog: { x: -0.04, z: -0.02 }, hink: { x: 0.6, z: 0.2 } }, fran: [3.0, 2.6, -0.8], ljus: { himmel: ['#FFFDF7', '#EBD3AE', 1.95], sol: ['#FFEBCB', 2.7] }, hel: [-0.1, 0.18, 2.3, { v: -24, dy: 0.45, fov: 28 }] },   // på rad i djupled, kameran snett från vänster, solen snett bakifrån höger
}, VAR = PROV[new URLSearchParams(location.search).get('var')] ?? null, VZ = VAR ? 0.47 : 0, VIT = '#FAF8F2';   // benvitt som papperet i 109
const LADA = VAR ? { x0: -4.7, x1: 4.7, z: -0.62 } : { x0: -1.55, x1: 1.5, z: -0.62 };
function sanden() { const W = 4096, H = Math.round(W * 3.4 / BRED), c = krit(W, H, ['#F1C680', '#F9DBA2', '#E2B168'], 0.75), x = c.getContext('2d'), k = W / BRED; x.lineCap = 'round';
  for (let i = 0; i < 2600; i++) { const r = 2 + (i * 7) % 5, u = (i * 1597) % W, v = (i * 2741 + (i * i) % 977) % H;   // sandkorn: små ljusa och mörka prickar över hela ytan (Sanna 2026-12-18: "a bit more texture")
    x.fillStyle = i % 3 ? 'rgba(196,138,70,.32)' : 'rgba(255,240,210,.35)'; x.beginPath(); x.ellipse(u, v, r * 1.6, r, 0, 0, 2 * PI); x.fill(); }
  // inga ljusa vågstreck i sanden (Sanna 2026-12-18 0:21: "i dont like the white lines, remove them")
  const P = new THREE.SplineCurve([[-4.6, -0.75], [-2.6, -0.55], [-1.6, -0.1], [-1.0, 0.12], [0.0, 0.14], [0.8, 0.12], [1.5, 0.35], [2.3, 1.0], [3.2, 2.4]].map(([a, b]) => V2((a + 4.5) * k, (b + VZ + 1.15) * k))).getSpacedPoints(300),
    nor = i => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = b.clone().sub(a).normalize(); return V2(-d.y, d.x); },
    sida = (e, d) => P.map((p, i) => p.clone().addScaledVector(nor(i), e * (0.2 * k + d * (6 * Math.sin(i * 0.9) + 4 * Math.sin(i * 2.7 + 1)))));   // ojämn kant
  const m = duk(W, H), q = m.getContext('2d'), linje = (e, b, f) => { q.strokeStyle = f; q.lineWidth = b; q.lineCap = 'butt'; q.setLineDash([0.011 * k, 0.009 * k]); q.beginPath(); sida(e, 0).forEach(p => q.lineTo(p.x, p.y)); q.stroke(); q.setLineDash([]); };
  q.filter = 'blur(5px)'; q.fillStyle = '#000'; q.beginPath(); [...sida(1, 1), ...sida(-1, 1).reverse()].forEach(p => q.lineTo(p.x, p.y)); q.fill(); q.filter = 'none';   // mjuk kant, ingen vit kant: vägen ligger platt
  q.globalCompositeOperation = 'source-atop'; q.drawImage(krit(W, H, VAR ? ['#E9BB78', '#F1C98B', '#DDAD68'] : ['#DBA868', '#E6B87C', '#CC9656'], 0.8), 0, 0); q.lineCap = 'round';
  for (const e of [-0.45, 0.45]) linje(e, 0.04 * k, VAR ? 'rgba(158,100,48,.24)' : 'rgba(158,100,48,.38)');   // lastbilens hjulspår, med däckmönster
  for (let i = 0; i < 70; i++) { const p = P[(i * 37) % P.length], n = nor((i * 37) % P.length), r = 3 + (i % 3) * 2; q.fillStyle = i % 2 ? 'rgba(150,98,52,.55)' : 'rgba(246,222,182,.7)'; q.beginPath(); q.arc(p.x + n.x * ((i * 53) % 150 - 75), p.y + n.y * ((i * 53) % 150 - 75), r, 0, 7); q.fill(); }   // små stenar
  x.drawImage(m, 0, 0);
  const [a, o, v] = [(LADA.x0 + 4.5) * k, (LADA.x1 + 4.5) * k, (LADA.z + 1.15) * k];   // mjuk skugga i sanden innanför kanten, sedan gräset utanför
  x.save(); x.beginPath(); x.rect(a, v, o - a, H); x.clip(); x.filter = 'blur(14px)'; x.strokeStyle = 'rgba(120,70,24,.5)'; x.lineWidth = 0.09 * k; x.beginPath(); x.moveTo(a, H + 50); x.lineTo(a, v); x.lineTo(o, v); x.lineTo(o, H + 50); x.stroke(); x.restore();
  if (VAR) { const cx = 4.55 * k, cy = 1.3 * k, g = x.createRadialGradient(cx, cy, 0.5 * k, cx, cy, 3.0 * k); g.addColorStop(0, 'rgba(176,104,40,0)'); g.addColorStop(1, 'rgba(176,104,40,.3)'); x.fillStyle = g; x.fillRect(0, 0, W, H);   // ljust mitt i leken, varmare och mörkare utåt
    return c; }   // inget gräs: sanden går ut ur bild åt sidorna
  x.beginPath(); x.rect(0, 0, W, H); x.rect(a, v, o - a, H); x.clip('evenodd'); x.drawImage(krit(W, H, ['#86CB58', '#A0DA74', '#6FBA44'], 0.7), 0, 0); return c; }
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 3.4), new THREE.MeshLambertMaterial({ map: tex(sanden()) })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 0.55); g.receiveShadow = true; g.name = 'sanden'; scen.add(g); }
const EN_KULLE = true;   // Sanna 2026-12-18: först "remove the green from bg", sedan "maybe add a green hill": en mjuk kulle bakom sandlådan
// 0:39: "a bit more teal green and add another darker layer": tealgrön kulle längst bak och en lägre, mörkare framför med toppen åt vänster
for (const [farg, z, hojd, rutaB, a, b, dx, en] of RUM || VAR ? [] : EN_KULLE ? [[['#8ED3A8', '#A2DDB9', '#7CC898'], -1.7, 0.74, 6.5, 0, 0, 0.5 - 0.5 * BRED / 6.5, true], [['#52B48A', '#64C09A', '#44A67C'], -1.35, 0.5, 5, 0, 0, -0.16, true]] : SAND ? [[['#A8DB92', '#B9E5A5', '#98CF80'], -1.75, 0.74, 3.4, 0.17, 0.05, 0.3], [['#8CCF6C', '#A0DB83', '#7BC15B'], -1.12, 0.6, 2.6, -0.1, 0.05, 0.1]] : KULLE ? [[['#79BE5C', '#8ECC72', '#68AE4C'], -1.1, 0.5, BRED, 0, 0, 0, true]] : [[['#93CB7E', '#A6D892', '#80BC6B'], -1.75, 0.95, 3.4, 0.17, 0.05, 0.3], [['#79BE5C', '#8ECC72', '#68AE4C'], -1.4, 0.72, 2.6, -0.12, 0.06, 0], [['#58AD3C', '#6FC052', '#479A2E'], -1.02, 0.42, 2.1, 0.07, -0.04, 0.6]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = en ? i => (0.03 + 0.3 * (1 - Math.sin(PI * i / W) ** 1.4)) * px : i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const rep = BRED / rutaB, BW = Math.min(16384, Math.round(W * rep)), bred = duk(BW, H), bx = bred.getContext('2d');   // speglad upprepning bakad i en bred bild (fframes har ingen MirroredRepeat)
  for (let X = 0; X < BW; X++) { const u = (X + 0.5) / BW * rep + dx, i = Math.floor(u), f = u - i, sx = Math.min(W - 1, Math.floor((i % 2 ? 1 - f : f) * W)); bx.drawImage(q, sx, 0, 1, H, X, 0, 1, H); }
  const t = tex(bred); const m = new THREE.Mesh(new THREE.PlaneGeometry(BRED, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.02, z); scen.add(m); }
if (VAR) { const h = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshBasicMaterial({ color: VIT })); h.position.set(0, 2.4, -0.72); h.name = 'papperet'; scen.add(h); scen.background = new THREE.Color(VIT); document.getElementById('vinjett')?.remove(); }   // vit bakgrund: ingen himmel, inga kullar
else { const c = krit(2048, 878, ['#45A6EE', '#5CB4F2', '#3398E6'], 0.5);   // mer mättad blå (Sanna 2026-12-22 0:22: "make the sky blue a bit more blue saturated"; 19/12 0:50 var den #74BDEB)
  if (SAND) { const x = c.getContext('2d'), g = x.createLinearGradient(0, 878 * (5.4 - 2.3) / 6, 0, 878 * (5.4 - 0.3) / 6); g.addColorStop(0, 'rgba(190,232,255,0)'); g.addColorStop(1, 'rgba(200,236,255,.45)'); x.fillStyle = g; x.fillRect(0, 0, 2048, 878); }   // lite ljusare ner mot kullarna, djup blå högst upp
  const h = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshLambertMaterial({ map: tex(c), emissive: '#8CCBF2', emissiveIntensity: 0.08 })); h.position.set(0, 2.4, -2.35); scen.add(h); }
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: [SAND ? '104,62,22' : '38,58,30', 0.34, 0.2], mjuk: true });
const [MOLN1, MOLN2] = await Promise.all(['moln-mellan', 'moln-liten'].map(n => lad(P + n + '.png')));
const UTAN_MOLN = true;   // Sanna 2026-12-18: "no clouds visable"
const MOLNEN = (KULLE || UTAN_MOLN ? [] : [[MOLN1, 0.24, -1.2, RUM ? 1.75 : 1.12], [MOLN2, 0.17, 0.0, RUM ? 1.62 : 1.5], [MOLN1, 0.22, 2.75, 1.0], [MOLN1, 0.3, -1.45, 2.8], [MOLN2, 0.2, 1.5, 1.95]]).map(([m, h, x, y], i) => ({ o: del(m, h * m.image.width / m.image.height, h, x, y, -2.28 - 0.004 * i), x }));
const KRAM = '#FFFDF6', FARG = STARK ? { fyrkant: ['#2F7FD6', '#4A94E2', '#226BBC'], trekant: ['#EE4B3B', '#F76A58', '#D93A2C'], cirkel: ['#FFC928', '#FFD84F', '#F7B80F'] }
  : { fyrkant: ['#86BCEA', '#9CC9F0', '#74AEE0'], trekant: ['#F39486', '#F7A99C', '#EA8273'], cirkel: ['#FFD666', '#FFE08A', '#F7C94C'] };   // träklossar i ljusa pastelltoner (Sanna 2026-12-15: "more wooden blocks in light pastel shades")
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
const TJ = 0.14, FAS = 0.014, SIDOR = { ...FARG, dorr: ['#A9662C', '#BC7A3C', '#955521'], planka: ['#C08A55', '#D09D68', '#AD7742'] };   // som byggklossar i trä: tjocka, slipade kanter, samma färg runt om (ljuset skuggar sidorna)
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
if (SAND) { const PH = 0.068, planka = (l, x, z, ry) => [0, 1].forEach(i => { const c = krit(2048, 64, SIDOR.planka, 0.8); adra(c.getContext('2d'), 2048, 64, 0.2); const h = PH - 0.003, g = klossgeo(rundad([V2(-l / 2, -h / 2), V2(l / 2, -h / 2), V2(l / 2, h / 2), V2(-l / 2, h / 2)], 0.016), l, h, 0.07, 0.01), m = klossen(g, tex(c), 'planka'); m.position.set(x, SIDA + PH * (i + 0.5), z); m.rotation.y = ry; m.name = 'sandlådan'; });
  const { x0, x1, z } = LADA, L = 2.9; if (VAR) [-3.18, 0, 3.18].forEach(x => planka(3.19, x, z, 0));   // bara bakkanten, tre plankor i rad ut ur bild
  else { planka(x1 - x0 + 0.14, (x0 + x1) / 2, z, 0); planka(L, x0, z + L / 2, PI / 2); planka(L, x1, z + L / 2, -PI / 2); }
}

// ---- gömställena, från vänster: klosstornet (bakom), sandhögen (under), hinken (i). Inget mer: få saker (Sanna 2026-12-14: "less assets"). Fordonen kör på grusvägen framför ----
const GOM = VAR?.gom ?? { torn: { x: -0.7, z: -0.06 }, hog: { x: 0.02, z: -0.02 }, hink: { x: 0.85, z: -0.06 } };   // luft mellan sakerna (Sanna 2026-12-18: "objects sit a bit tight together")
// klosstornet: en stor blå fyrkant, en gul cirkel ovanpå och en röd trekant bredvid, som 085:s klossar. Fordonet ryms bakom fyrkanten (minst TJ bakom framsidan)
const TORN = new THREE.Group(); TORN.name = 'tornet'; TORN.position.set(GOM.torn.x, SIDA, GOM.torn.z); scen.add(TORN);
{ const f = kloss('fyrkant', 0.36, TORN), c = kloss('cirkel', 0.2, TORN), t = kloss('trekant', 0.2, TORN);
  f.position.set(0, f.h / 2, 0); c.position.set(0.03, f.h + c.h / 2 - 0.004, -0.02); c.rotation.z = 0.2; t.position.set(-0.27, t.h / 2, 0.06); t.rotation.y = 0.25; }
// sandhögen (Sanna 2026-12-18 1:36: "make sandhög a bit more real looking"): en riktig hög som när man öser sand, raka sidor som planar ut mot marken,
// en rund mjuk topp, lite knölig och ojämn runt om, sandkorn i stället för ljusa streck. Fuktigare och mörkare mot foten. Grävskopan gömmer sig bakom
const HOG = (() => { const N = 48, pr = [];   // bred nog att gömma grävskopan: mjuk rund topp, sidor som sluttar ut mot en utplanad fot
  for (let i = 0; i <= N; i++) { const r = i / N; pr.push(V2(r, (1 - r ** 1.6) ** 0.9 * (1 - 0.12 * Math.exp(-(((1 - r) / 0.12) ** 2))))); } pr.push(V2(1.04, -0.03)); pr.reverse();   // från foten upp, så att ytan vänds utåt
  const g = new THREE.LatheGeometry(pr, 96), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z);
    const ojamn = 1 + 0.045 * Math.sin(3 * a + 1) + 0.025 * Math.sin(7 * a + 2) + 0.015 * Math.sin(13 * a);   // ojämn fot
    const knol = (0.03 * Math.sin(5 * a + 4 * r) + 0.018 * Math.sin(11 * a - 6 * r)) * Math.sin(PI * r) * Math.min(1, r * 2.5);   // inga knölar i toppen (veck)   // små knölar på sidorna
    p.setXYZ(i, x * ojamn, Math.max(-0.03, y * (1 + 0.04 * Math.sin(2 * a + 0.5) * r) + knol), z * ojamn); }
  g.computeVertexNormals();
  const W = 1024, H = 512, t = krit(W, H, ['#D9B077', '#E3BF89', '#CDA068'], 0.8), q = t.getContext('2d');
  const fot = q.createLinearGradient(0, H * 0.55, 0, H); fot.addColorStop(0, 'rgba(150,96,44,0)'); fot.addColorStop(1, 'rgba(150,96,44,.38)'); q.fillStyle = fot; q.fillRect(0, 0, W, H);   // bildens nederkant = foten
  let r0 = 11; const R = () => (r0 = (r0 * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 5200; i++) { const u = R() * W, v = R() * H, rr = 0.8 + 1.8 * R(); q.fillStyle = R() < 0.62 ? `rgba(150,98,48,${0.25 + 0.3 * R()})` : `rgba(250,232,196,${0.25 + 0.3 * R()})`; q.beginPath(); q.arc(u, v, rr, 0, 7); q.fill(); }   // sandkorn
  for (let i = 0; i < 40; i++) { const u = R() * W, v = H * (0.2 + 0.75 * R()); q.fillStyle = `rgba(140,90,42,${0.12 + 0.12 * R()})`; q.beginPath(); q.ellipse(u, v, 10 + 20 * R(), 3 + 5 * R(), 0, 0, 7); q.fill(); }   // små skuggor där sanden rasat
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(t) })); m.scale.set(0.33, 0.28, 0.24); m.position.set(GOM.hog.x, SIDA - 0.01, GOM.hog.z); m.rotation.y = PI;   /* sömmen bakåt */ m.castShadow = m.receiveShadow = true; m.name = 'sandhögen'; scen.add(m); return m; })();   // högre än grävskopan, som gömmer sig bakom (Sanna 2026-12-18)
// småhögar utspridda i sanden (Sanna 2026-12-18: "piles scattered in sand"), utanför vägen och fordonens spår
(VAR ? [[-1.3, 0.0, 0.09], [1.2, 0.1, 0.07], [1.0, 1.1, 0.08], [-0.85, 1.15, 0.065]] : [[-1.05, 0.62, 0.1], [0.55, 0.6, 0.08], [1.2, 0.68, 0.065], [-0.22, -0.5, 0.075], [1.3, -0.54, 0.09]]).forEach(([x, z, r], i) => {
  const m = HOG.clone(); m.name = `liten hög ${i}`; m.scale.set(r, r * 0.5, r * 0.8); m.position.set(x, SIDA - 0.004, z); m.rotation.y = i * 1.7; scen.add(m); });
// hinken: en stor lila plasthink (Sanna 2026-12-18: "make the yellow bucket purple instead") som ligger på sidan med öppningen snett bort åt höger, så att man inte ser in. Tippbilen ryms i den
const HINK = new THREE.Group(); HINK.name = 'hinken'; HINK.position.set(GOM.hink.x, SIDA, GOM.hink.z); HINK.rotation.y = 0.25; scen.add(HINK);
{ const R1 = 0.17, R0 = 0.13, L = 0.34, plast = (f, side) => { const c = krit(512, 256, f, 0.5); return new THREE.MeshLambertMaterial({ map: tex(c), side }); },
    ut = plast(['#B48CE0', '#C6A4EA', '#A27AD6'], THREE.FrontSide), inne = plast(['#8F66C4', '#9D76CE', '#8058B6'], THREE.BackSide), B = new THREE.Group();
  const g = new THREE.CylinderGeometry(R1, R0, L, 48, 1, true), mo = new THREE.Mesh(g, ut), mi = new THREE.Mesh(g, inne), botten = new THREE.Mesh(new THREE.CircleGeometry(R0, 48), plast(['#A27AD6', '#B48CE0', '#8F66C4'], THREE.DoubleSide));
  botten.rotation.x = PI / 2; botten.position.y = -L / 2; const kant = new THREE.Mesh(new THREE.TorusGeometry(R1, 0.012, 12, 64), ut); kant.rotation.x = PI / 2; kant.position.y = L / 2;
  const handtag = new THREE.Mesh(new THREE.TorusGeometry(R1 * 0.95, 0.006, 8, 48, PI), plast(['#F39486', '#F7A99C', '#EA8273'], THREE.FrontSide)); handtag.position.y = L * 0.38; handtag.rotation.y = 0.3;
  for (const m of [mo, mi, botten, kant, handtag]) { m.castShadow = true; m.receiveShadow = true; B.add(m); }
  B.rotation.z = -PI / 2; B.position.set(0, (R1 + R0) / 2 + 0.004, 0); B.rotation.x = Math.atan((R1 - R0) / L); HINK.add(B); }

// mjuka fotskuggor under sakerna (proven): sakerna står i sanden, inte på den
if (VAR) { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(120,66,20,.5)'); g.addColorStop(1, 'rgba(120,66,20,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  const M = new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }), fot = (x, z, w, d, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M); m.rotation.x = -PI / 2; m.position.set(x, SIDA + 0.0005 + 0.0001 * i, z); m.name = `fotskugga ${i}`; scen.add(m); };
  fot(GOM.torn.x, GOM.torn.z - 0.05, 0.56, 0.34, 0); fot(GOM.torn.x - 0.27, GOM.torn.z + 0.02, 0.32, 0.3, 1); fot(GOM.hog.x, GOM.hog.z, 0.86, 0.66, 2); fot(GOM.hink.x, GOM.hink.z, 0.5, 0.42, 3); }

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
    o.material = o.name.startsWith('hjul_') ? new THREE.MeshLambertMaterial({ color: o.material.color }) : tra(o.material.color, o.geometry); o.castShadow = o.receiveShadow = true; del[o.name] = o; });
  const led = (nm, p, far, ...delar) => { const g = new THREE.Group(), w = piv(p); g.name = `${namn} ${nm}`; g.position.copy(w); far.add(g);   // G står i origo: vridpunkten är världsläget
    for (const d of delar) if (del[d]) { del[d].geometry.translate(-w.x, -w.y, -w.z); g.add(del[d]); delete del[d]; } return g; };
  r.hjul.forEach((h, i) => led(`hjul ${i}`, h.mitt, G, `hjul_${i}`, `nav_${i}`));
  if (r.arm) { const a = led("arm", r.arm, G, "arm", "led"), sko = led("skopa", r.skopa, G, "skopa");
    a.attach(sko);   // skopan sitter på armen
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.03, 24, 12, 0, 2 * PI, 0, PI / 2), new THREE.MeshLambertMaterial({ color: '#D8AE74' })); k.scale.set(0.9, 0.6, 0.85);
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
const stall = (n, x, z, o = {}) => { const { G, sk } = FORDON[n]; G.visible = sk.visible = true; G.position.set(x, o.y ?? SIDA, z); G.rotation.y = o.vand ? PI : 0; sk.position.set(x, SIDA + 0.0009, z + 0.006); sk.visible = o.skugga ?? true;
  for (const [d, v] of Object.entries(o.vrid || {})) scen.getObjectByName(`${n} ${d}`).rotation.z = v * PI / 180; };

// ---- ljuset och kameran (085:s) ----
const { ljus } = ljuset(scen, VAR?.ljus ?? { himmel: ['#FFFDF7', '#CFC6B8', 1.73], sol: ['#FFF1DD', 2.27] }); { const m = scen.getObjectByName('molnskugga'); if (m) m.visible = false; } if (VAR) ljus.position.set(...VAR.fran); ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();
const V = (x, y, d, o = {}) => { const a = (o.v ?? 1.2) * PI / 180; return { pos: v3(x + d * Math.sin(a), y + (o.dy ?? 0.1), d * Math.cos(a)), mal: v3(x, y, 0), fov: o.fov ?? 30 }; };
// Stillbilderna: vy + vilka fordon som står var. ?vy=export: alla fordon synliga utanför sandlådan (exportera-scen.mjs; fframes ställer dem)
const VYER = {
  export: { vy: V(0.02, 0.27, 1.8, { v: -3, dy: -0.03 }), f: [['traktor', -3, 1.5], ['gravskopa', -3.5, 1.5], ['lastbil', -4, 1.5]] },
  rad:    { vy: V(0.0, 0.2, 1.4, { v: 3 }), f: [['lastbil', 0.42, 0.3], ['gravskopa', 0.0, 0.3, { vrid: { arm: -10 } }], ['traktor', -0.4, 0.3]] },
  hel:    { vy: V(0.05, 0.27, 2.3, { v: -3, dy: -0.02 }) },                                                                       // alla tre gömställena
  hej:    { vy: V(-0.22, 0.17, 0.95, { v: 5 }), f: [['traktor', -0.24, 0.26]] },                                          // ett fordon visar sig, mellan tornet och högen
  borta:  { vy: V(-0.2, 0.17, 0.95, { v: 5 }), f: [['traktor', 0.38, 0.26]] },                                           // kör ut ur bild, vi ser inte vart
  ledtrad:{ vy: V(0.02, 0.27, 1.8, { v: -3, dy: -0.03 }), f: [['traktor', -0.31, -0.3, { flik: false }]] },                        // hjulet sticker fram bakom tornet
  tittut: { vy: V(-0.36, 0.18, 1.05, { v: 6 }), f: [['traktor', -0.18, 0.2]] },                                        // fram bakom tornet
  under:  { vy: V(0.06, 0.17, 1.0, { v: -4 }), f: [['gravskopa', 0.02, 0.2, { y: SIDA - 0.1, flik: false }]] },              // grävskopan kommer upp ur sanden framför högen (sanden döljer det som är under)
  i:      { vy: V(0.42, 0.17, 1.05, { v: -6 }), f: [['lastbil', 0.77, -0.2, { flik: false, vand: true }]] },              // flaket sticker ut ur hinken
};
if (VAR) { const { torn, hog } = GOM, vy = V(...VAR.hel); VYER.hel = { vy };   // provbilderna: tomt, och mitt i leken (lastbilen på vägen, traktorn kikar fram bakom tornet, grävskopans arm över högen)
  VYER.spel = { vy, f: [['lastbil', -0.5, 0.13 + VZ], ['traktor', torn.x + 0.3, torn.z - 0.14], ['gravskopa', hog.x + 0.2, hog.z - 0.36, { vrid: { arm: -32 } }]] }; }
const VALD = new URLSearchParams(location.search).get('vy') || 'export';
function visa(n) { const s = VYER[n] ?? VYER.hel; for (const { G, sk } of Object.values(FORDON)) G.visible = sk.visible = false; for (const [f, x, z, o] of s.f || []) stall(f, x, z, { skugga: !(o?.flik === false), ...o });
  cam.position.copy(s.vy.pos); cam.fov = s.vy.fov; cam.updateProjectionMatrix(); cam.lookAt(s.vy.mal); R.render(scen, cam); }
// titeln i himlen som i Kritans musik (Sanna 2026-12-18: tittut-kortet arkiverat), en färg, mitt i bild, Rust poppar bokstäverna
{ const T = await titeln(scen, 'Tittut med fordonen', 0.068, '#EE4B3B', 6); T.G.position.set(0, 1.2, -0.55); T.lista.forEach(({ o, i }) => { o.name = `bokstav ${i}`; }); T.G.visible = VALD === 'himmel' || VALD === 'export'; }
window.SCEN = scen; window.visa = visa; window.seek = () => visa(VALD); visa(VALD); window.ready = true;
