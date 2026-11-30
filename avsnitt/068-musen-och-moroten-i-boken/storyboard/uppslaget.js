// 068 Musen och moroten: uppslaget, byggt en gång. Storyboarden (scen.js) och scenen läser samma kort, mått och vyer här.
// Basen är 065:s luftiga våruppslag (Sanna 2026-11-30: "look at spring scene in the first video and use that base"): kullarna, himlen,
// solen, molnen, trad-var 1–3 och stenarna på samma platser. Jordlandet (lådan, luckan, hålen) är lucka A ur prov/lucka.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, bredare, mark, kortmotor, urklipp, djup, skugga, PARM } from '/produktion/three-rum/popupbok/uppslag.js';

export const P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', BOK = 1.3;
// jordlandet: lådan x X0–X1, framsida ZF, baksida ZB, höjd H; ZM planet där frön, morötter och mullvad står; luckan L0–L1
export const X0 = -0.62, X1 = 0.78, ZF = 0.12, ZB = -0.24, H = 0.19, ZM = 0.018, L0 = -0.06, L1 = 0.72, LY0 = 0.014, LY1 = 0.172, MARK = SIDA + 0.002, ZV = ZM - 0.05;   // ZV: jordväggen bakom fröna (hålen mitt i jorden, Sanna 30/11)
export const HAL = [[0.06, 0.03], [0.33, 0.038], [0.6, 0.052]], KROPP = [0.05, 0.07, 0.1], MBILD = [1, 3, 2], MH = 0.28, PASE_H = 0.13, MULL_H = 0.085, FRO_H = 0.04;
export const PASEPOS = [-0.53, -0.08], MOLNPOS = [0.2, 0.8, -0.05], PASEPOS2 = [0.6, -0.07], MUSZ = -0.08;

const yta = (g, m) => skugga(new THREE.Mesh(g, m));
const jord = (w, h, f = ['#8A5A38', '#A06C45', '#70472B']) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, 0.8); return c; };
const ytM = (c, o = {}) => { const t = tex(c); return new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0.12, ...o }); };
const uv = (g, x0, w, y0, h) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) - x0) / w, (p.getY(i) - y0) / h); return g; };
const form = (x0, y0, x1, y1, r, rb = r) => { const s = new THREE.Shape(); s.moveTo(x0 + rb, y0); s.lineTo(x1 - rb, y0); s.quadraticCurveTo(x1, y0, x1, y0 + rb); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + rb); s.quadraticCurveTo(x0, y0, x0 + rb, y0); return s; };
const vag = s => new THREE.Path().setFromPoints(s.getPoints(8));
function underjord() {
  const c = jord(1400, 190, ['#6E4529', '#835535', '#573520']), x = c.getContext('2d'); x.fillStyle = 'rgba(60,34,18,.45)'; x.beginPath(); x.moveTo(0, 190); x.lineTo(0, 118);
  for (let i = 0; i <= 14; i++) x.lineTo(i * 100, 112 + 9 * Math.sin(i * 1.7)); x.lineTo(1400, 190); x.fill();
  for (const [hx, hr] of HAL) { const px = (hx - X0) / (X1 - X0) * 1400, g = x.createLinearGradient(0, 0, 0, 110); g.addColorStop(0, 'rgba(58,32,18,.75)'); g.addColorStop(0.7, 'rgba(58,32,18,.5)'); g.addColorStop(1, 'rgba(58,32,18,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(px - hr * 800, 0); x.quadraticCurveTo(px - 22, 40, px - 26, 110); x.lineTo(px + 26, 110); x.quadraticCurveTo(px + 22, 40, px + hr * 800, 0); x.fill(); }   // gången från hålet ner till fröet
  for (const [a, b, r] of [[600, 150, 13], [860, 60, 9], [1050, 130, 11], [1290, 90, 12], [730, 95, 8]]) { x.fillStyle = '#B7A48E'; x.beginPath(); x.ellipse(a, b, r * 1.4, r, 0.2, 0, 7); x.fill(); }
  return c;
}

// jordlandet. fall(e) 1 = står, 0 = platt (parallellogram: ovansidan alltid vågrät). lucka(v) 0 = stängd, 1 = öppen på gräset.
// lock[i]: jorden som täcker hål i innan musen gräver och efter "Klapp, klapp".
// odlingslådan av plankor (Sanna 2026-11-30: "A", prov/odling/)
const TRAF = [['#D6A264', '#E6BC82', '#BD8749'], ['#CC9557', '#DEB075', '#B27D42'], ['#DDAC70', '#ECC78F', '#C49051']];
function plankor(w, h, n) { const c = duk(w, h), x = c.getContext('2d'); for (let i = 0; i < n; i++) { const b = jord(w, Math.ceil(h / n), TRAF[i % 3]); x.drawImage(b, 0, i * h / n); }
  x.lineCap = 'round'; x.strokeStyle = 'rgba(120,76,32,.28)'; x.lineWidth = 2; for (let i = 0; i < w * h / 9000; i++) { const X = (i * 337.7) % w, Y = (i * 91.3) % h, l = 60 + (i * 53) % 160; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + l / 2, Y + 3 * Math.sin(i), X + l, Y); x.stroke(); }
  x.strokeStyle = '#8F5F2E'; x.lineWidth = 4; for (let i = 1; i < n; i++) { x.beginPath(); for (let X = 0; X <= w; X += 40) x.lineTo(X, i * h / n + 1.2 * Math.sin(X * 0.02 + i)); x.stroke(); } return c; }
export function jordlandet(scen) {
  const G = new THREE.Group(); G.matrixAutoUpdate = false; scen.add(G);
  const VIT = new THREE.MeshLambertMaterial({ color: '#FFFDF6', side: THREE.DoubleSide }), JM = ytM(plankor(1400, 190, 3)), TM = ytM(jord(1400, 360, ['#7E5233', '#936442', '#684226']));
  const fram = form(X0, 0, X1, H, 0.03, 0); fram.holes.push(vag(form(L0, LY0, L1, LY1, 0.015))); const fm = yta(uv(new THREE.ShapeGeometry(fram, 12), X0, X1 - X0, 0, H), JM); fm.position.z = ZF;
  const kant = form(X0 - 0.007, 0, X1 + 0.007, H + 0.007, 0.035, 0); kant.holes.push(vag(form(L0, LY0, L1, LY1, 0.015))); const km = yta(new THREE.ShapeGeometry(kant, 12), VIT); km.position.z = ZF - 0.001; G.add(fm, km);
  for (const [z, m] of [[ZV, ytM(underjord(), { emissiveIntensity: 0.4 })], [ZB, JM]]) { const b = yta(uv(new THREE.ShapeGeometry(form(X0, 0, X1, H, 0.03, 0)), X0, X1 - X0, 0, H), m); b.position.z = z; G.add(b); }
  const ov = form(X0, -ZF, X1, -ZB, 0.04); for (const [x, r] of HAL) { const p = new THREE.Path(); p.absellipse(x, -ZM, r, 0.026, 0, Math.PI * 2); ov.holes.push(p); }
  const om = yta(uv(new THREE.ShapeGeometry(ov, 24), X0, X1 - X0, -ZF, ZF - ZB), TM); om.rotation.x = -Math.PI / 2; om.position.y = H; G.add(om);
  { // den platta plankkanten runt jorden, hörnstolparna och skruvarna
    const ring = (a, b, m, y) => { const f = form(...a); f.holes.push(vag(form(...b))); const r = yta(uv(new THREE.ShapeGeometry(f, 16), X0, X1 - X0, -ZF, ZF - ZB), m); r.rotation.x = -Math.PI / 2; r.position.y = y; G.add(r); };
    const a = [X0, -ZF, X1, -ZB, 0.04], b = [X0 + 0.034, -0.092, X1 - 0.034, 0.208, 0.02];
    ring([a[0] - 0.005, a[1] - 0.005, a[2] + 0.005, a[3] + 0.005, a[4]], b, VIT, H + 0.002); ring(a, b, ytM(plankor(1400, 360, 8)), H + 0.0026); ring([b[0] - 0.003, b[1] - 0.003, b[2] + 0.003, b[3] + 0.003, 0.02], b, new THREE.MeshLambertMaterial({ color: '#8F5F2E', side: THREE.DoubleSide }), H + 0.003);
    for (const x of [X0 + 0.002, X1 - 0.05]) { const p = yta(uv(new THREE.ShapeGeometry(form(x, 0, x + 0.048, H + 0.004, 0.012, 0)), x, 0.048, 0, H), ytM(jord(96, 380, ['#C08A4C', '#D3A163', '#A87538']))); p.position.z = ZF + 0.003; G.add(p); const k = yta(new THREE.ShapeGeometry(form(x - 0.004, 0, x + 0.052, H + 0.009, 0.015, 0)), VIT); k.position.z = ZF + 0.002; G.add(k);
      for (const y of [0.04, 0.095, 0.15]) { const n = yta(new THREE.CircleGeometry(0.0055, 20), new THREE.MeshLambertMaterial({ color: '#7A4F24' })); n.position.set(x + 0.024, y, ZF + 0.0036); G.add(n); } } }
  for (const x of [X0 + 0.004, X1 - 0.004]) { const s = yta(new THREE.PlaneGeometry(ZF - ZB, H), JM); s.rotation.y = Math.PI / 2; s.position.set(x, H / 2, (ZF + ZB) / 2); G.add(s); }
  const golv = yta(new THREE.PlaneGeometry(X1 - X0, ZF - ZV), ytM(jord(1400, 120, ['#5E3B23', '#6E4529', '#4A2D1A']))); golv.rotation.x = -Math.PI / 2; golv.position.set((X0 + X1) / 2, 0.003, (ZF + ZV) / 2); G.add(golv);
  const KL = ['#8A5A38', '#70472B'].map(color => new THREE.MeshLambertMaterial({ color }));
  const klumpar = [], lock = [];   // klumparna runt hålet syns när hålet är grävt: bara på sidorna och bakom, så att mullvaden och moroten syns
  for (const [x, r] of HAL) { const g = new THREE.Group(); for (let i = 0; i < 8; i++) { const a = Math.PI * (0.92 + 1.16 * i / 7), k = yta(new THREE.SphereGeometry(0.009 + 0.004 * (i % 3) / 2, 12, 8), KL[i % 2]);
      k.scale.y = 0.6; k.position.set(x + (r + 0.013) * Math.cos(a), H + 0.003, ZM + 0.04 * Math.sin(a)); g.add(k); } G.add(g); klumpar.push(g);
    const l = yta(new THREE.CircleGeometry(1, 40), TM); l.rotation.x = -Math.PI / 2; l.scale.set(r + 0.006, 0.031, 1); l.position.set(x, H + 0.0012, ZM); uv(l.geometry, -1, 8, -1, 3); G.add(l); lock.push(l); }
  const LUCKA = new THREE.Group(), g = form(L0, 0, L1, LY1 - LY0, 0.015);
  const lm = yta(uv(new THREE.ShapeGeometry(g), L0, L1 - L0, 0, LY1 - LY0), ytM(plankor(780, 158, 3)));
  const ram = form(L0 - 0.006, -0.006, L1 + 0.006, LY1 - LY0 + 0.006, 0.02); ram.holes.push(vag(g)); const lk = yta(new THREE.ShapeGeometry(ram), VIT); lk.position.z = -0.0015;
  LUCKA.add(lm, lk); LUCKA.position.set(0, LY0, ZF + 0.004); G.add(LUCKA);
  return { G, klumpar, lock, lucka: v => LUCKA.rotation.x = Math.PI / 2 * v,
    fall: e => { const a = Math.PI / 2 * e, s = Math.max(0.004, Math.sin(a)); G.visible = e > 0.001; G.matrix.set(1, 0, 0, 0, 0, s, 0, MARK, 0, Math.cos(a), 1, 0, 0, 0, 0, 1); G.matrixWorldNeedsUpdate = true; } };
}

// ett urklippt kort med foten i origo; satt(x, y, z, lut) i lådans mått (y 0 = sidan)
export function saken(scen, map, h) {
  const w = h * map.image.width / map.image.height, g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0); const m = skugga(new THREE.Mesh(g, urklipp(map)));
  m.material.side = THREE.DoubleSide; m.material.emissive = new THREE.Color('#fff'); m.material.emissiveMap = map; m.material.emissiveIntensity = 0.15; m.customDepthMaterial = djup(map); m.userData = { w, h }; scen.add(m);
  return Object.assign(m, { satt(x, y, z = ZM, lut = 0) { m.visible = true; m.position.set(x, MARK + y, z); m.rotation.z = lut; } });
}

// morotens bild med längre blast (BLAST × i höjdled, kroppen orörd), så att musens korta armar når den. kropp = kroppens andel av bildens höjd
const KFR0 = [0.63, 0.607, 0.607], BLAST = [1.9, 1.75, 1.6];
export const morotbilder = () => Promise.all(MBILD.map(async (n, i) => { const a = (await lad(`${RQ}morot/cut/morot-staende-${n}.png`)).image, y = Math.round(a.height * (1 - KFR0[i])), yb = Math.round(y * BLAST[i]), c = duk(a.width, a.height - y + yb), x = c.getContext('2d');
  x.drawImage(a, 0, 0, a.width, y, 0, 0, a.width, yb); x.drawImage(a, 0, y, a.width, a.height - y, 0, yb, a.width, a.height - y); return { map: tex(c), c, kropp: (a.height - y) / c.height, h: KROPP[i] * c.height / (a.height - y) }; }));

// morotens två bitar (rad 38b): [blasthalvan, spetsen]. DELAD: var på bilden den knäcks
export const DELAD = b => Math.round(b.c.height * (1 - b.kropp * 0.42));
export function bitar(b) { const y = DELAD(b), w = b.c.width, h = b.c.height, hel = (a, n) => { const c = duk(w, n ? h - y : h), x = c.getContext('2d'); x.save(); x.beginPath(); for (let X = 0; X <= w; X += w / 14) x.lineTo(X, (n ? 0 : y) + (n ? 10 : -6) + 5 * ((X / (w / 14)) % 2 ? 1 : -1)); if (n) { x.lineTo(w, h); x.lineTo(0, h); } else { x.lineTo(w, 0); x.lineTo(0, 0); } x.clip(); x.drawImage(b.c, 0, n ? -y : 0); x.restore(); return c; };
  return [hel(b, 0), hel(b, 1)]; }

// mullvaden: en rigg i en duk med fast storlek (annars ändrar kortet form när armarna rörs). Bilderna 842 × 913, foten y 897, nosen (421, 273).
// rita(s, c): s.arm [vänster, höger] grader: 0 = tassarna uppåt utåt som i bilden, 38 = trycker uppåt, −75 = vilar vid sidan, −192 = håller framför magen.
// s.titt [x, y] blicken, s.nos [x, y] nosen och kinderna (vänder huvudet), s.blund 0–1, s.mun 0–1 (gapar), s.tryck (hoptryckt 0–0,1), s.bit (duk) + s.tuggor
// Armen ligger framför kroppen; axelns vita kant målas över med pälsen, så att den sitter ihop. Samma arm bakom kroppen ger kanten utåt.
export const MULLD = [1042, 1000], MULL_K = MULLD[1] / 881;
export async function mullvadsbild() {
  const [K, AL, AR] = await Promise.all(['kropp', 'arm-l', 'arm-r'].map(n => bild(`${RQ}mullvad/cut/mullvad-${n}.png`)));
  const A = [[AL, 248, 458, 1], [AR, 593, 458, -1]].map(([i, px, py, d]) => { const c = duk(842, 913), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; x.beginPath(); x.arc(px, py, 100, 0, 7); x.clip(); x.drawImage(K, px - 421, py - 620); return { i, c, px, py, d }; });
  return (s = {}, c = duk(...MULLD)) => { const x = c.getContext('2d'), { arm = [-75, -75], titt = [0, 0], nos = [0, 0], blund = 0, mun = 0, tryck = 0, bit, tuggor = 0 } = s; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, ...MULLD);
    x.translate(521, 1000); x.scale(1 + 0.6 * tryck, 1 - tryck); x.translate(-421, -897);
    const armar = n => A.forEach((a, k) => { x.save(); x.translate(a.px, a.py); x.rotate(a.d * arm[k] * Math.PI / 180); x.drawImage(a[n], -a.px, -a.py); x.restore(); });
    armar('i'); x.drawImage(K, 0, 0);
    x.save(); x.beginPath(); x.ellipse(421 + nos[0], 296 + nos[1], 124, 104, 0, 0, 7); x.clip(); x.drawImage(K, nos[0], nos[1]); x.restore();
    for (const kx of [308, 534]) { const g = x.createRadialGradient(kx + nos[0], 288 + nos[1], 4, kx + nos[0], 288 + nos[1], 38); g.addColorStop(0, 'rgba(232,130,140,.55)'); g.addColorStop(1, 'rgba(232,130,140,0)'); x.fillStyle = g; x.fillRect(250 + nos[0], 230 + nos[1], 340, 120); }
    x.lineCap = 'round'; x.lineWidth = 10; x.strokeStyle = '#1E1510';
    for (const ox of [346, 496]) { const ex = ox + 0.6 * nos[0], ey = 196 + 0.6 * nos[1]; if (blund > 0.6) { x.beginPath(); x.arc(ex, ey + 10, 24, Math.PI + 0.35, -0.35); x.stroke(); continue; }
      x.fillStyle = '#FFFDF6'; x.beginPath(); x.ellipse(ex, ey, 31, 36 * (1 - blund), 0, 0, 7); x.fill(); x.fillStyle = '#1E1510'; x.beginPath(); x.ellipse(ex + 0.45 * titt[0], ey + 0.45 * titt[1], 26, 31 * (1 - blund), 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(ex + 0.45 * titt[0] + 8, ey + 0.45 * titt[1] - 11, 7, 0, 7); x.fill(); }
    const mx = 421 + nos[0], my = 318 + nos[1]; x.beginPath(); if (mun > 0.05) { x.fillStyle = '#4A1F22'; x.ellipse(mx, my + 10, 24, 6 + 22 * mun, 0, 0, 7); x.fill(); x.beginPath(); x.fillStyle = '#E8828C'; x.ellipse(mx, my + 12 + 14 * mun, 14, 4 + 7 * mun, 0, 0, 7); x.fill(); } else { x.arc(mx, my - 6, 28, 0.3, Math.PI - 0.3); x.stroke(); }
    if (bit) { const b = duk(bit.width, bit.height), y = b.getContext('2d'), k = 881 / 0.085 * s.bitH / bit.height; y.drawImage(bit, 0, 0); y.globalCompositeOperation = 'destination-out'; for (let n = 0; n < tuggor; n++) { y.beginPath(); y.arc(bit.width * (n % 2 ? 0.68 : 0.36), bit.height * 0.1 * n, bit.width * 0.3, 0, 7); y.fill(); } x.drawImage(b, 421 - k * bit.width / 2, 372, k * bit.width, k * bit.height); }
    armar('c'); return c; };
}

// en grästuva vid odlingslådans fot: strån med vit kant i samma krityta som resten (Sanna 2026-11-30)
function grastuva(fro) {
  const c = duk(240, 200), x = c.getContext('2d'), n = 5, stra = k => { x.beginPath(); for (let i = 0; i < n; i++) { const a = (i - 2) / 2, r = Math.sin(fro * 7 + i * 2.3), bx = 120 + a * 48, tx = 120 + a * 84 + 9 * r, ty = 30 + 62 * a * a + 16 * r;
    x.moveTo(bx - 19, 214); x.quadraticCurveTo(bx - 13 + a * 10, 130, tx, ty); x.quadraticCurveTo(bx + 22 + a * 8, 130, bx + 19, 214); x.closePath(); } };
  x.lineJoin = 'round'; stra(); x.strokeStyle = x.fillStyle = '#FFFDF6'; x.lineWidth = 17; x.stroke(); x.fill();
  const g = duk(240, 200), y = g.getContext('2d'); y.drawImage(jord(240, 200, [['#3F9A3F', '#55B04C', '#2F8236'], ['#4CA83F', '#66BE52', '#3A9036']][fro % 2]), 0, 0); 
  x.save(); stra(); x.clip(); x.drawImage(g, 0, 0); x.restore(); stra(); x.strokeStyle = 'rgba(30,92,40,.35)'; x.lineWidth = 3; x.stroke(); return tex(c);
}
// två grupper vid odlingslådans hörn: vita blommor i klunga till vänster, sten + vita blommor till höger (Sanna 30/11 "intentional", "white flower cluster")
const FOTEN = [[-0.555, 0.152, 0.13, 'vit'], [-0.64, 0.158, 0.09, 'vit'], [-0.6, 0.168, 0.045, 1], [-0.485, 0.162, 0.05, 2],
  [0.9, 0.085, 0.12, 's'], [0.812, 0.152, 0.12, 'vit'], [0.885, 0.162, 0.08, 'vit'], [0.765, 0.16, 0.04, 3], [0.99, 0.1, 0.06, 2]];   // [x, z, höjd, tuva | 'vit' | 's' = stenen]. Luckans plats (x −0,06 … 0,72) är fri

export async function byggUppslaget(scen) {
  const [STEN, HIMMEL, KULLE_BAK, KULLE_FRAM, MOLN2, MOLN3, TV1, TV2H, TV3] = await Promise.all(['/assets/bakgrunder/skogen-saker/sten.png',
    ...['himmel', 'kulle-bak', 'kulle-fram', 'moln-mellan', 'moln-liten', 'trad-var-1', 'trad-var-2', 'trad-var-3'].map(n => P + n + '.png')].map(lad));
  const PARMBILD = await bild(RQ + 'morot/cut/morot-staende-2.png');
  skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
  const { insida, satt } = await skapaBok(scen, { farg: '#4FA845', figur: PARMBILD, doodles: true, oppna: PARM, storlek: BOK });
  const { kort, platt, pa, KSKUGGA } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.55, 0.26], paSkuggsida: true, mjuk: true });
  const BAK = [kort(bredare(KULLE_BAK, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KULLE_FRAM, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47)]; for (const k of BAK) k.m.receiveShadow = false;
  const HIMLEN = pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
  const SOLBILD = await bild(P + 'sol-bok.png'), solMin = o => trim(solAnsikte(SOLBILD, 512, 512, 1.37, o)), SOLEN = pa(tex(solMin()), 0.5, 1.0, 1.08);   // till höger: mitten är fri för kritans moln
  const MOLNEN = [[MOLN2, 0.15, -1.05, 1.15], [MOLN3, 0.12, -0.78, 1.32]].map(([m, h, x, y], i) => ({ m: pa(m, h, x, y, 0.016 + 0.006 * i), x, i }));
  const TV2 = tex(kortStam(TV2H.image, 620, 260));
  const BLOM = { vit: tex(trim((await lad('/assets/bakgrunder/vagen-saker/blomma-vit.png')).image)) };
  const TUVA = [0, 1, 2, 3].map(grastuva);
  const SKOG = [[-1.3, -0.42, 0.6, TV1], [0.96, -0.42, 0.72, TV2], [1.3, -0.34, 0.5, TV3], [-0.82, -0.42, 0.66, TV3], ...FOTEN.map(([x, z, h, s]) => [x, z, h, s === 's' ? STEN : BLOM[s] ?? TUVA[s]])].map(([x, z, h, m]) => kort(m, h, x, z));
  platt(tex(mark('#7CCB4E', '#A2DE72', '#5DB040')), 2.26 * BOK, 0, 0, 1.5 * BOK, SIDA + 0.0004);
  const hal = (i, dx = 0) => () => [v3(HAL[i][0] + dx, 0.64, 1.04), v3(HAL[i][0] + dx, 0.335, 0), 30];
  const VY = {   // [kamerans plats, målet, fov]; g = musens fötter
    bred: () => [v3(0, 0.85, 2.0), v3(0, 0.45, -0.2), 34],
    land: () => [v3(0.065, 0.8, 1.5), v3(0.065, 0.335, -0.05), 33.5],
    pase: () => [v3(-0.42, 0.48, 0.72), v3(-0.45, 0.28, -0.08), 28],
    mus: g => [g.clone().add(v3(0.1, 0.36, 0.86)), g.clone().add(v3(0.06, 0.13, 0)), 30],
    nara: g => [g.clone().add(v3(0.04, 0.24, 0.6)), g.clone().add(v3(0.02, 0.16, 0)), 30],
    hal1: hal(0), hal2: hal(1), hal3: hal(2, -0.04),
    moln: () => [v3(0.1, 0.7, 1.12), v3(0.1, 0.88, -0.05), 32],
    molnmus: () => [v3(0.04, 0.6, 1.45), v3(0.04, 0.658, -0.05), 32.5],
    under: () => [v3(0.33, 0.66, 1.2), v3(0.33, 0.3, 0), 30],
    froer: () => [v3(0.33, 0.56, 1.0), v3(0.33, 0.27, 0.02), 30],
    fron: () => [v3(0.33, 0.29, 0.72), v3(0.33, 0.175, 0.02), 19],
    jord: () => [v3(0.06, 0.72, 1.2), v3(0.06, 0.32, -0.05), 32],
    tre: () => [v3(0.24, 0.66, 1.2), v3(0.24, 0.31, 0), 30],
    hejda: () => [v3(0.34, 0.64, 1.25), v3(0.34, 0.29, 0), 30],
    mull: () => [v3(0.48, 0.62, 1.1), v3(0.48, 0.316, 0), 30],
    mullnara: () => [v3(0.5, 0.55, 0.95), v3(0.5, 0.31, 0.02), 34],
    delar: () => [v3(0.48, 0.52, 0.84), v3(0.48, 0.335, 0), 32],
    bit: () => [v3(0.63, 0.36, 0.56), v3(0.625, 0.268, 0.03), 18],
    himmel: () => [v3(0.06, 0.7, 1.35), v3(0.06, 0.95, -0.3), 30.5],
  };
  return { insida, satt, kort, platt, pa, BAK, HIMLEN, SOLEN, MOLNEN, SKOG, KSKUGGA, solMin, VY };
}

// solens ansikte (062 scener/boken/boken.js SOL_C, skivans r ca 250 px; k skalar till en annan skiva): ögon med glans, rosiga kinder, leende.
// sol-orange.png: skivan i (511, 512), r ca 340 px (k 1,36)
// o (Sanna 28/11 0:47 "add more expression/personality, happy face or wink eye"): glad 0–1 (kinderna upp och rödare, större leende), gap 0–1
// (öppen mun), blink [v, h] 0–1 (1 = ögat stängt i en glad båge)
function solAnsikte(i, cx, cy, k, { glad = 0, gap = 0, blink = [0, 0], titt = [0, 0] } = {}) {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.translate(cx, cy); x.scale(k, k); x.translate(-433, -434); cx = 433; cy = 434;
  x.lineCap = x.lineJoin = 'round';
  x.fillStyle = `rgba(236,92,96,${0.5 + 0.2 * glad})`; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50 - 8 * glad, 42 + 6 * glad, 28 + 4 * glad, 0, 0, 7); x.fill(); }
  [-1, 1].forEach((s, j) => { const b = blink[j], ex = cx + s * 78 + titt[0], ey = cy - 30 + titt[1];
    if (b > 0.5) { const w = 27 + 3 * b, k = 44 * (b - 0.5); x.strokeStyle = '#3A2414'; x.lineWidth = 15; x.beginPath(); x.moveTo(ex - w, ey + 8 + k * 0.4); x.quadraticCurveTo(ex, ey + 8 - k * 1.8, ex + w, ey + 8 + k * 0.4); x.stroke(); return; }   // från ett streck till en glad båge (Sanna 30/11)
    x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(ex, ey + 16 * b, 24 + 3 * glad, (32 + 3 * glad) * (1 - 1.5 * b), 0, 0, 7); x.fill();
    x.fillStyle = '#FFF'; if (b < 0.3) { x.beginPath(); x.arc(ex + 8, ey - 12, 9 + 2 * glad, 0, 7); x.fill(); } });
  // munnen: leendet växer, gap öppnar den nedåt (halvmåne med tunga)
  const mr = 62 + 16 * glad, v0 = 0.22 - 0.07 * glad;
  if (gap > 0.03) { const mx = mr * Math.cos(v0 * Math.PI), my = cy + 22 + mr * Math.sin(v0 * Math.PI) - 8 * gap, dj = 30 + 46 * gap, m = new Path2D(`M${cx - mx} ${my}Q${cx} ${my + 14} ${cx + mx} ${my}Q${cx + mx * 0.85} ${my + dj} ${cx} ${my + dj}Q${cx - mx * 0.85} ${my + dj} ${cx - mx} ${my}Z`); x.save();
    x.fillStyle = '#7A2A1C'; x.fill(m); x.clip(m); x.fillStyle = '#F0807A'; x.beginPath(); x.ellipse(cx, my + dj + 6, mx * 0.62, dj * 0.5, 0, 0, 7); x.fill(); x.restore();
    x.strokeStyle = '#3A2414'; x.lineWidth = 12; x.stroke(m); }
  else { x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, mr, v0 * Math.PI, (1 - v0) * Math.PI); x.stroke(); }
  return c;
}

// ett träd med kortare stam: allt under rad y0 trycks ihop n rader (ingen skarv)
function kortStam(i, y0, n) {
  const c = duk(i.width, i.height - n), x = c.getContext('2d');
  x.drawImage(i, 0, 0, i.width, y0, 0, 0, i.width, y0); x.drawImage(i, 0, y0, i.width, i.height - y0, 0, y0, i.width, i.height - y0 - n);
  return c;
}

