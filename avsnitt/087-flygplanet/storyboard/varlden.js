// 087: världen under, runt och ovanför flygplanet, allt i riktig 3D (Sanna 2026-12-15: "I dont like the background and scenes … more 3d movement").
// En liten rund jord som rullar under planet: X = längs färden (0–44, ett varv), Z = djupet (minus = bort från kameran). Sakerna står rakt upp
// ur jorden och vänder sig mot kameran, så att den kan åka runt planet. Molnen, röken, fallskärmen och regnbågen är också 3D.
import * as THREE from 'three';
import { duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { k01, lerp, mjuk, v3, urklipp, djup } from '/produktion/three-rum/popupbok/uppslag.js';

export const VARV = 44, R = VARV / (2 * Math.PI);
const fro = n => () => { n = (n + 0x6D2B79F5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const punkt = (X, Z, h = 0) => { const a = X / R, b = Z / R; return v3(Math.sin(a) * Math.cos(b), Math.cos(a) * Math.cos(b), Math.sin(b)).multiplyScalar(R + h); };

// ---- himlen: en ren, slät blå ton från mörkare uppe till ljusare vid jorden, ingen krita och inget korn (Sanna: "odd texture to blue sky", "the blue part is not clear") ----
export function himmel(scen, stopp) {
  const c = duk(4, 1024), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 1024); for (const [k, f] of stopp) g.addColorStop(k, f); x.fillStyle = g; x.fillRect(0, 0, 4, 1024);
  const m = new THREE.Mesh(new THREE.SphereGeometry(30, 48, 64), new THREE.MeshBasicMaterial({ map: tex(c), side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -10; m.name = 'himlen'; scen.add(m); return m;
}

// ---- jorden, målad uppifrån i världens mått ----
const Z0 = -8, Z1 = 6.4, SEKT = 4;
function mala(x) {
  const r = fro(87), streck = (n, X0, X1, za, zb, farger, l = [0.12, 0.34], b = [0.012, 0.034], a = 0.3) => { x.lineCap = 'round';
    for (let i = 0; i < n; i++) { const X = lerp(X0, X1, r()), Z = lerp(za, zb, r()), w = -0.5 + 0.5 * r(), L = lerp(...l, r()); x.globalAlpha = a * (0.6 + 0.4 * r()); x.strokeStyle = farger[Math.floor(r() * farger.length)]; x.lineWidth = lerp(...b, r());
      x.beginPath(); x.moveTo(X, Z); x.quadraticCurveTo(X + L * 0.5, Z + w * L * 0.4, X + L * Math.cos(w), Z + L * Math.sin(w)); x.stroke(); } x.globalAlpha = 1; };
  x.fillStyle = '#74C247'; x.fillRect(-1, Z0 - 1, VARV + 2, Z1 - Z0 + 2);
  streck(9000, 0, VARV, Z0, Z1, ['#8FD65F', '#62B03A', '#9CDD70'], [0.16, 0.42], [0.01, 0.026], 0.5);
  // åkrarna: ett lapptäcke med böjda kanter, kritränder och rader av buskar
  const FARG = [['#A9D957', '#97CB44', '#BDE574'], ['#62B84F', '#53A742', '#78C766'], ['#FFD65A', '#F5C53C', '#FFE48A'], ['#86CE4E', '#74BE3D', '#9DDB69']];
  const falt = (X0, X1, rader, m0) => { const n = Math.round((X1 - X0) / 2.3), P = rader.map((z, j) => Array.from({ length: n + 1 }, (_, i) => [lerp(X0, X1, i / n) + (i && i < n ? 0.5 * (r() - 0.5) : 0) + 0.28 * Math.sin(j * 2.1), z + 0.34 * (r() - 0.5)]));
    for (let j = 0; j < rader.length - 1; j++) for (let i = 0; i < n; i++) { const [a, b, c, d] = [P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i]], F = FARG[(i + j * 2 + m0) % FARG.length], v = r() * Math.PI;
      const sida = (p, q, s) => x.quadraticCurveTo((p[0] + q[0]) / 2 + (s ? 0.07 : 0), (p[1] + q[1]) / 2 + (s ? 0 : 0.1 * Math.sin(p[0] * 1.7)), q[0], q[1]);
      const form = () => { x.beginPath(); x.moveTo(...a); sida(a, b, 0); sida(b, c, 1); sida(c, d, 0); sida(d, a, 1); x.closePath(); };
      form(); x.fillStyle = F[0]; x.fill(); x.save(); form(); x.clip(); const mx = (a[0] + c[0]) / 2, mz = (a[1] + c[1]) / 2; x.translate(mx, mz); x.rotate(v);
      for (let k = -9; k <= 9; k++) { x.strokeStyle = F[k % 2 ? 1 : 2]; x.globalAlpha = 0.75; x.lineWidth = 0.06; x.beginPath(); x.moveTo(-2.4, k * 0.17 + 0.02 * Math.sin(k)); x.quadraticCurveTo(0, k * 0.17 + 0.09, 2.4, k * 0.17); x.stroke(); }
      x.restore(); form(); x.strokeStyle = '#FFF9E2'; x.lineWidth = 0.05; x.stroke(); }
    for (let j = 1; j < rader.length; j += 1) for (let i = 0; i < n; i++) if ((i * 7 + j * 3) % 5 < 1) { const a = P[j][i], b = P[j][i + 1]; for (let k = 0; k < 9; k++) { const u = k / 9, X = lerp(a[0], b[0], u), Z = lerp(a[1], b[1], u) + 0.05 * Math.sin(a[0] * 1.7), q = 0.085 + 0.035 * r();
      x.fillStyle = '#3C9447'; x.beginPath(); x.arc(X, Z, q, 0, 7); x.fill(); x.fillStyle = '#5BB558'; x.beginPath(); x.arc(X - 0.02, Z - 0.025, q * 0.62, 0, 7); x.fill(); } } };
  falt(13.2, 25.6, [-7.6, -5.6, -4.1, -2.9, -1.8, -0.7, 0.6, 2.0, 3.6, 5.6], 0);
  
  // grusvägen genom byn, med en liten avtagsväg till kyrkan
  const vag = [[0.4, -1.5], [2.6, -1.15], [5, -0.95], [7.4, -1.3], [9.6, -1.0], [12, -1.35], [14.2, -1.0]], linje = p => { x.beginPath(); x.moveTo(...p[0]); for (let i = 1; i < p.length - 1; i++) x.quadraticCurveTo(...p[i], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); x.lineTo(...p.at(-1)); };
  for (const [f, b] of [['#FFF9E2', 0.36], ['#F3DDA6', 0.28]]) { x.strokeStyle = f; x.lineWidth = b; linje(vag); x.stroke(); linje([[8.6, -1.2], [8.8, -1.7], [9.0, -2.0]]); x.stroke(); }
  // sjön: sand, vitt skum och tre tydliga blå toner, med vita kritvågor
  const sjo = (k, dz = 0) => { x.beginPath(); for (let i = 0; i <= 120; i++) { const t = i / 120 * 2 * Math.PI, q = k * (1 + 0.05 * Math.sin(3 * t) + 0.035 * Math.sin(5 * t + 1)); x.lineTo(31.6 + 5.9 * q * Math.cos(t), -0.9 + dz + 5.0 * q * Math.sin(t)); } x.closePath(); };
  for (const [k, f] of [[1.05, '#FFF9E2'], [1.035, '#F8DE9E'], [0.985, '#FFFFFF'], [0.965, '#8BE6EE'], [0.9, '#4FCDE8'], [0.8, '#22B0E4']]) { sjo(k); x.fillStyle = f; x.fill(); }
  x.save(); sjo(0.8); x.clip(); streck(1500, 26, 37.4, -5, 3.4, ['#3CBDEA', '#179FD6', '#56CBF0'], [0.2, 0.5], [0.012, 0.03], 0.5); x.restore(); x.save(); sjo(0.95); x.clip(); for (let i = 0; i < 120; i++) { const X = 25.5 + 12.2 * r(), Z = -6 + 10.4 * r(), L = 0.16 + 0.16 * r(); x.strokeStyle = i % 3 ? '#FFFFFF' : '#1795CC'; x.globalAlpha = i % 3 ? 0.9 : 0.55; x.lineWidth = 0.028; x.beginPath(); x.moveTo(X, Z); x.quadraticCurveTo(X + L / 2, Z - 0.09, X + L, Z); x.quadraticCurveTo(X + 1.5 * L, Z + 0.09, X + 2 * L, Z); x.stroke(); } x.restore(); x.globalAlpha = 1;
  for (const [k, f] of [[1.14, '#FFFFFF'], [1, '#F8DE9E'], [0.72, '#8AD256']]) { x.fillStyle = f; x.beginPath(); x.ellipse(33.6, -2.7, 0.95 * k, 0.6 * k, 0.1, 0, 7); x.fill(); }   // en liten ö
  // gräsbanan där planet startar och landar, med vita kritstreck i mitten
  for (const dx of [0, VARV]) { for (const [f, e] of [['#FFF9E2', 0.03], ['#C8EE86', 0]]) { x.fillStyle = f; x.beginPath(); x.roundRect(dx - 6.5 - e, -0.4 - e, 11.2 + 2 * e, 0.8 + 2 * e, 0.4); x.fill(); }
    for (let i = 0; i < 15; i++) { x.strokeStyle = '#FFFFFF'; x.lineWidth = 0.055; x.beginPath(); x.moveTo(dx - 6 + i * 0.72, 0.14); x.lineTo(dx - 5.68 + i * 0.72, 0.145); x.stroke(); } }
}
export function jorden(scen, SNABB) {
  const G = new THREE.Group(), px = SNABB ? 150 : 280, B = VARV / SEKT; G.name = 'jorden'; scen.add(G);
  const karna = new THREE.Mesh(new THREE.SphereGeometry(R - 0.03, 64, 48), new THREE.MeshLambertMaterial({ color: '#74C247' })); G.add(karna);
  for (let s = 0; s < SEKT; s++) { const c = duk(Math.round(B * px), Math.round((Z1 - Z0) * px)), x = c.getContext('2d'); x.scale(px, px); x.translate(-s * B, -Z0); mala(x);
    const nx = 40, nz = 60, p = [], n = [], uv = [], ix = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const q = punkt((s + i / nx) * B, lerp(Z0, Z1, j / nz)); p.push(q.x, q.y, q.z); q.normalize(); n.push(q.x, q.y, q.z); uv.push(i / nx, 1 - j / nz); }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; ix.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    G.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(c), emissive: '#fff', emissiveMap: tex(c), emissiveIntensity: 0.12 }))); }
  return G;
}

// ---- sakerna på jorden: rakt upp ur marken, vända mot kameran varje bildruta ----
export function saker(G, KSKUGGA, lista) {
  const mtrl = new Map(), yta = map => { if (!mtrl.has(map)) { const m = urklipp(map); Object.assign(m, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1 }); mtrl.set(map, [m, djup(map)]); } return mtrl.get(map); };
  const L = lista.map(([map, h, X, Z, o = {}]) => { const w = h * map.image.width / map.image.height, g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2 - (o.ned ?? 0.012), 0);
    const [m, d] = yta(map), k = new THREE.Group(), kort = new THREE.Mesh(g, m); kort.customDepthMaterial = d; k.add(kort);
    if (!o.vatten) { const s = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.95, Math.min(0.16, 0.05 + 0.16 * w)), KSKUGGA); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.006, 0.01); s.renderOrder = 1; k.add(s); }
    G.add(k); return { k, kort, X, Z, o, p: punkt(X, Z, o.h ?? 0), n: punkt(X, Z).normalize() }; });
  const M = new THREE.Matrix4(), f = v3(), b = v3(), c = v3();
  return (cam, s, vag, ar) => { c.copy(cam.position); G.worldToLocal(c);
    for (const e of L) { if (e.o.fart) { e.n = punkt(e.X + e.o.fart * s, e.Z).normalize(); e.p.copy(e.n).multiplyScalar(R); }
      const upp = b.copy(e.n).applyQuaternion(G.quaternion).y; e.k.visible = ar && upp > 0.55 && !(s > e.o.till);   if (!e.k.visible) continue;   // till: borta efter den tiden (kon i 087:s slut)
      f.copy(c).sub(e.p); f.addScaledVector(e.n, -f.dot(e.n)).normalize(); b.crossVectors(e.n, f); M.makeBasis(b.clone(), e.n, f); e.k.quaternion.setFromRotationMatrix(M); e.k.position.copy(e.p);
      if (e.o.gunga) { e.kort.rotation.z = e.o.gunga * Math.sin(1.9 * s + e.X * 3); e.kort.position.y = 0.012 * Math.sin(2.3 * s + e.X); }
      if (e.o.skutt) e.kort.position.y = e.o.skutt * Math.abs(Math.sin(Math.PI * (vag + e.X))); } };
}
// mjuka gröna kullar i 3D som rullar upp över horisonten
export function kullar(G) {
  const r = fro(5), F = [['#69BC4D', '#86D068', '#57A93D'], ['#8ACF5B', '#A6DF7C', '#76BE47']].map(f => { const c = duk(512, 256), x = c.getContext('2d'); x.fillStyle = f[0]; x.fillRect(0, 0, 512, 256); x.lineCap = 'round';
    for (let i = 0; i < 520; i++) { x.strokeStyle = f[1 + i % 2]; x.globalAlpha = 0.6; x.lineWidth = 1 + 2 * r(); const X = 512 * r(), Y = 256 * r(); x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 26, Y - 9); x.stroke(); } return new THREE.MeshLambertMaterial({ map: tex(c) }); }), g = new THREE.SphereGeometry(1, 40, 24);
  for (let i = 0; i < 13; i++) { const X = i * VARV / 13 + 0.7 * r(); for (const [z, b, h, dx] of [[-4.5, 1.5, 0.95, 0], [-3.9, 1.15, 0.62, 1.2]]) { if (z > -4.2 && X + dx > 25 && X + dx < 38) continue;
    const m = new THREE.Mesh(g, F[z < -4.2 ? 0 : 1]), n = punkt(X + dx, z - 0.4 * r()); m.position.copy(n); m.quaternion.setFromUnitVectors(v3(0, 1, 0), n.clone().normalize()); m.scale.set(b * (0.9 + 0.4 * r()), h * (0.8 + 0.5 * r()), 0.8); G.add(m); } }
}

// ---- molnen: runda vita bollar med blått i skuggorna. tussar(lista) = [x, y, z, r] i en InstancedMesh ----
const BOLL = new THREE.SphereGeometry(1, 28, 20);
// krita på bollarna: tunna sneda streck i en aning mörkare ton (Sanna: "a bit crayon texture")
const krita = (() => { let t; return () => { if (t) return t; const r = fro(77), c = duk(512, 256), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 256); x.lineCap = 'round';
  for (let i = 0; i < 420; i++) { const X = 512 * r(), Y = 256 * r(), L = 14 + 26 * r(); x.strokeStyle = i % 3 ? '#D5E2EF' : '#E6DFEA'; x.globalAlpha = 0.25 + 0.4 * r(); x.lineWidth = 0.8 + 1.6 * r(); x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + L / 2, Y - 5, X + L, Y - L * 0.45); x.stroke(); } return t = tex(c); }; })();
const vit = () => new THREE.MeshLambertMaterial({ color: '#FFFFFF', map: krita(), emissive: '#A9CDF2', emissiveIntensity: 0.3 });
export function tussar(lista, m = vit()) {
  const I = new THREE.InstancedMesh(BOLL, m, lista.length), M = new THREE.Matrix4(); I.frustumCulled = false; I.name = 'moln';
  lista.forEach(([x, y, z, r, ry = r], i) => { M.makeRotationY(i * 2.4).scale(v3(r, ry, r)); M.setPosition(x, y, z); I.setMatrixAt(i, M); }); I.instanceMatrix.needsUpdate = true; return I;
}
export const moln = (n, s = 1) => { const r = fro(n), L = [[0, 0.1, 0, 0.3], [-0.3, 0.02, 0.02, 0.22], [0.31, 0.03, 0.03, 0.23], [-0.13, 0.22, -0.04, 0.22], [0.17, 0.2, -0.05, 0.2], [-0.52, -0.04, 0, 0.14], [0.53, -0.04, 0.01, 0.14], [0.05, -0.02, 0.14, 0.22]]; return tussar(L.map(([x, y, z, q]) => [x * s * (0.9 + 0.2 * r()), y * s, z * s, q * s * (0.9 + 0.2 * r())])); };
// molnhavet: en rund värld av moln, som jorden men vit
export function molnhav(scen) {
  const G = new THREE.Group(), r = fro(42), L = []; G.name = 'molnhavet'; scen.add(G);
  G.add(new THREE.Mesh(new THREE.SphereGeometry(R - 0.02, 64, 48), new THREE.MeshLambertMaterial({ color: '#EAF4FF', emissive: '#B7D6F5', emissiveIntensity: 0.4 })));
  for (let X = 0; X < VARV; X += 0.52) for (let Z = -5.4; Z < 3.4; Z += 0.5) { const q = 0.3 + 0.34 * r() * r(), hog = r() > 0.93 ? 0.28 : 0, p = punkt(X + 0.4 * (r() - 0.5), Z + 0.4 * (r() - 0.5), -0.1 + hog); L.push([p.x, p.y, p.z, q + hog * 0.6]); }
  G.add(tussar(L)); return G;
}
// molnbanken som planet flyger in i: tät i mitten, rund i kanten. Den ligger framför planet och kan täcka hela bilden
export function molnbank(scen, { b = 3.5, h = 2.0, z = 0.62 } = {}) {
  const r = fro(9), L = []; for (let y = -h; y <= h; y += 0.2) for (let x = -b; x <= b; x += 0.23) { const e = Math.hypot(x / b, y / h) ** 4; if (e > 1.15) continue; L.push([x + 0.14 * (r() - 0.5), y + 0.12 * (r() - 0.5), z + 0.26 * r(), 0.17 + 0.13 * r()]); }
  const I = tussar(L); scen.add(I); I.visible = false; return I;
}

// ---- röken ur planet ritar på himlen: SPAR = { prickar: [[v3, född]], farg, slut (när den löses upp), r } ----
export function rok(scen, { prickar, farg, skugga, slut, r = 0.06 }) {
  const I = new THREE.InstancedMesh(BOLL, new THREE.MeshLambertMaterial({ color: new THREE.Color(farg).multiplyScalar(0.62), map: krita(), emissive: farg, emissiveIntensity: 0.42 }), prickar.length), M = new THREE.Matrix4(), q = fro(3), J = prickar.map(() => [q() - 0.5, q() - 0.5, q()]);
  I.frustumCulled = false; I.name = 'roken'; scen.add(I);
  return s => { I.visible = s > prickar[0][1] && s < slut + 1.4; if (!I.visible) return;
    prickar.forEach(([p, t], i) => { const [a, b, c] = J[i], k = k01((s - t) / 0.45), ut = 1 - mjuk((s - slut - 0.5 * c) / 0.8), e = Math.max(1e-4, (s < t ? 0 : 0.35 + 0.65 * (1 - (1 - k) ** 3)) * ut) * r * (0.94 + 0.14 * c);
      M.makeRotationY(i * 2.4).scale(v3(e, e, e)); M.setPosition(p.x + a * r * 0.22, p.y + b * r * 0.22 + 0.12 * (1 - ut), p.z + (c - 0.5) * r); I.setMatrixAt(i, M); }); I.instanceMatrix.needsUpdate = true; };
}

// ---- fallskärmen: en halv boll i gult och gräddvitt, linor ner till figuren. Origo där linorna möts (figurens mitt), oppna(k) 0–1 ----
export function fallskarm(scen) {
  const G = new THREE.Group(), K = new THREE.Group(), RK = 0.46, H = 0.78; G.name = 'fallskarmen'; scen.add(G); G.add(K); K.position.y = H;
  const F = ['#FFCF3A', '#FFF6E0'], c = duk(1024, 512), x = c.getContext('2d'), r = fro(11);
  for (let i = 0; i < 8; i++) { x.fillStyle = F[i % 2]; x.fillRect(i * 128, 0, 129, 512); x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 3; x.lineCap = 'round'; for (let k = 0; k < 26; k++) { const X = i * 128 + 12 + 96 * r(), Y = 20 + 460 * r(); x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 10, Y + 24); x.stroke(); } x.fillStyle = '#FFFDF6'; x.fillRect(i * 128 - 4, 0, 8, 512); }
  x.fillStyle = '#FFFDF6'; x.fillRect(0, 486, 1024, 26);
  const g = new THREE.SphereGeometry(RK, 64, 24, 0, 2 * Math.PI, 0, 1.35), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), ner = 1 - p.getY(i) / RK; p.setY(i, p.getY(i) * 0.82 + 0.05 * ner * ner * Math.abs(Math.sin(4 * a))); } g.computeVertexNormals();   // uddar i nederkanten
  const t = tex(c); K.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0.2 })), new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: t, color: '#C9C2D6', side: THREE.BackSide })));
  const LIN = new THREE.MeshBasicMaterial({ color: '#FFFDF6' }), linor = Array.from({ length: 8 }, (_, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 1, 6), LIN); G.add(m); return [m, (i + 0.5) / 8 * 2 * Math.PI]; }), UPP = v3(0, 1, 0);
  return { G, H, oppna(k, s) { G.visible = k > 0.01; const e = Math.max(0.02, k); K.scale.set(0.15 + 0.85 * e * (1 + 0.02 * Math.sin(5 * s)), 0.3 + 0.7 * e, 0.15 + 0.85 * e); K.rotation.y = 0.35; K.position.y = H * (0.45 + 0.55 * e);
    for (const [m, a] of linor) { const b = 0.44 * K.scale.x, q = v3(b * Math.cos(a), K.position.y + 0.1 * K.scale.y, b * Math.sin(a)), f = v3(0.07 * Math.sign(Math.cos(a)), 0.06, -0.03); m.position.copy(q).add(f).multiplyScalar(0.5); const d = q.sub(f); m.scale.y = d.length(); m.quaternion.setFromUnitVectors(UPP, d.normalize()); } } };
}

// ---- regnbågen som planet flyger genom: ett tjockt kritband, vit kant ----
export function regnbage(scen, inre = 1.2, yttre = 1.78) {
  const F = ['#F2665C', '#FFA63D', '#FFE04D', '#74D15A', '#3FB6EC', '#A07FE0'], N = 1024, c = duk(N, N), x = c.getContext('2d'), m = N / 2, k = m / (yttre + 0.04), r = fro(21);
  const ring = (a, b, f) => { x.fillStyle = f; x.beginPath(); x.arc(m, m, b * k, 0, 2 * Math.PI); x.arc(m, m, a * k, 2 * Math.PI, 0, true); x.fill(); }; ring(inre - 0.03, yttre + 0.03, '#FFFDF6');
  F.forEach((f, i) => { const d = (yttre - inre) / 6; ring(yttre - (i + 1) * d, yttre - i * d + 0.004, f); x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 2.5; x.lineCap = 'round'; for (let j = 0; j < 46; j++) { const a = r() * 7, q = (yttre - (i + 0.15 + 0.7 * r()) * d) * k; x.beginPath(); x.arc(m, m, q, a, a + 0.07); x.stroke(); } });
  const map = tex(c), G = new THREE.Group(), g = new THREE.PlaneGeometry(2 * (yttre + 0.04), 2 * (yttre + 0.04)), ma = new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide, emissive: '#fff', emissiveMap: map, emissiveIntensity: 0.3 }), d = djup(map);
  for (let i = 0; i < 7; i++) { const p = new THREE.Mesh(g, ma); p.customDepthMaterial = d; p.position.z = (i - 3) * 0.008; G.add(p); } G.name = 'regnbagen'; scen.add(G); return G;
}
