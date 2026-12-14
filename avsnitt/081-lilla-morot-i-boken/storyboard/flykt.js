// 081: moroten i 3D, ljusstrålarna bakom den och titeln i himlen (Sanna 2026-12-13: "carrot flies in the air in 3d spinning with beams of light behind it").
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { duk, kritYta, tex } from '/produktion/three-rum/popupbok/bok-parm.js';

const KRAM = '#FFFDF6', krit = (w, h, f, n = 0.5) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const MITT = 0.62;   // moroten snurrar kring rotens tyngdpunkt (andel av rotens höjd)

// moroten ur produktion/sculta/morot: krityta som 2D-bilden och samma krämvita kant (ett ut-och-invänt skal). ny(h) → { G, snurr, blad }, h = rotens höjd
export async function morot3d() {
  const rot = (await new GLTFLoader().loadAsync('/produktion/sculta/morot/morot.glb')).scene, del = []; rot.updateMatrixWorld(true);
  const c = krit(1024, 1024, ['#F08A2C', '#F9A24A', '#DD7420'], 0.6), x = c.getContext('2d'); x.lineCap = 'round';
  for (let i = 0; i < 22; i++) { const u = (i * 0.618) % 1 * 1024, v = 110 + (i * 0.377 % 1) * 780, l = 90 + 110 * ((i * 0.29) % 1); for (const d of [-1024, 0, 1024]) { x.strokeStyle = 'rgba(196,92,18,.75)'; x.lineWidth = 9; x.beginPath(); x.moveTo(u + d, v); x.quadraticCurveTo(u + d + l / 2, v + 14, u + d + l, v + 2); x.stroke(); } }   // rotens tvärstreck
  const YTA = { rot: tex(c), blad: ['#4F9A66', '#478E5D'].map(f => { const t = tex(krit(512, 512, [f, '#6DB683', '#37784B'], 0.7)); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }) };
  rot.traverse(o => { if (!o.isMesh) return; const g = o.geometry.clone().applyMatrix4(o.matrixWorld), ar = o.name.startsWith('rot'), nr = +o.name.slice(4) || 0;
    const sk = g.clone(); for (const n of Object.keys(sk.attributes)) if (n !== 'position') sk.deleteAttribute(n); const skal = mergeVertices(sk, 1e-4); skal.computeVertexNormals();
    { const p = skal.attributes.position, n = skal.attributes.normal, e = ar ? 0.019 : 0.012; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + e * n.getX(i), p.getY(i) + e * n.getY(i), p.getZ(i) + e * n.getZ(i)); }
    const y = g.index ? g.toNonIndexed() : g, p = y.attributes.position, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { uv[2 * i] = ar ? Math.atan2(p.getX(i), p.getZ(i)) / (2 * Math.PI) + 0.5 : 1.3 * (p.getX(i) + p.getZ(i)); uv[2 * i + 1] = ar ? p.getY(i) : 1.3 * p.getY(i); }
    if (ar) for (let i = 0; i < p.count; i += 3) { const u = [0, 1, 2].map(j => uv[2 * (i + j)]); if (Math.max(...u) - Math.min(...u) > 0.5) for (let j = 0; j < 3; j++) if (u[j] < 0.5) uv[2 * (i + j)] += 1; }   // skarven runt roten
    y.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); del.push({ ar, y, skal, t: ar ? YTA.rot : YTA.blad[nr % 2] }); });
  YTA.rot.wrapS = THREE.RepeatWrapping;
  const KANT = new THREE.MeshBasicMaterial({ color: KRAM, side: THREE.BackSide });
  return h => { const G = new THREE.Group(), snurr = new THREE.Group(), blad = new THREE.Group(); G.add(snurr); snurr.add(blad); G.scale.setScalar(h); blad.position.y = 0.97 - MITT; blad.scale.setScalar(1.3);
    for (const d of del) for (const [g, m] of [[d.y, new THREE.MeshLambertMaterial({ map: d.t, emissive: '#fff', emissiveMap: d.t, emissiveIntensity: d.ar ? 0.42 : 0.5 })], [d.skal, KANT]]) { const o = new THREE.Mesh(g, m); o.position.y = d.ar ? -MITT : -0.97; (d.ar ? snurr : blad).add(o); }
    return { G, snurr, blad, fot: h * MITT }; };
}

// ljusstrålar i himlens egen färg, bara ljusare (Sanna 2026-12-13: "tone down shine, more tonal"): två lager krita som vrids åt var sitt håll och ett varmt sken i mitten. satt(plats, storlek, styrka 0–1, t, puls 0–1)
// de ligger på himlen (alldeles framför den, bakom solen, molnen och kullarna); plats = punkten i rummet som strålarna ska synas bakom, sedd från kameran
export function stralar(himlen, cam) {
  const lager = (n, bred, farg) => { const N = 1536, m = N / 2, c = duk(N, N), x = c.getContext('2d');
    for (let i = 0; i < n; i++) { const a = (i + 0.18 * Math.sin(i * 5.1)) / n * 2 * Math.PI, b = bred * (1 + 0.25 * Math.sin(i * 2.7)) * Math.PI / n; x.fillStyle = farg; x.beginPath(); x.moveTo(m, m); for (let k = 0; k <= 24; k++) { const r = k / 24 * m; x.lineTo(m + r * Math.cos(a - b) + 3 * Math.sin(k * 2.1 + i), m + r * Math.sin(a - b)); } for (let k = 24; k >= 0; k--) { const r = k / 24 * m; x.lineTo(m + r * Math.cos(a + b) + 3 * Math.sin(k * 1.7 + i), m + r * Math.sin(a + b)); } x.fill(); }
    x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 500; i++) { const a = i * 2.39996, r = m * Math.sqrt((i + 1) / 500); x.strokeStyle = 'rgba(0,0,0,.16)'; x.lineWidth = 2 + i % 3; x.beginPath(); x.moveTo(m + r * Math.cos(a), m + r * Math.sin(a)); x.lineTo(m + (r + 70) * Math.cos(a), m + (r + 70) * Math.sin(a)); x.stroke(); }   // kritdrag längs strålen
    x.globalCompositeOperation = 'destination-in'; const g = x.createRadialGradient(m, m, 0, m, m, m); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.45, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, N, N);
    return new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false })); };
  const A = lager(11, 0.5, '#86D0EE'), B = lager(17, 0.28, '#A9DEF2'), gc = duk(512, 512), q = gc.getContext('2d'), g = q.createRadialGradient(256, 256, 0, 256, 256, 256); g.addColorStop(0, 'rgba(206,238,246,1)'); g.addColorStop(0.35, 'rgba(160,218,240,.6)'); g.addColorStop(1, 'rgba(130,205,238,0)'); q.fillStyle = g; q.fillRect(0, 0, 512, 512);
  const SKEN = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(gc), transparent: true, depthWrite: false })), G = new THREE.Group(); G.name = 'stralar'; B.position.z = 0.001; SKEN.position.z = 0.002; G.add(A, B, SKEN); himlen.parent.add(G); const q0 = new THREE.Vector3(), q1 = new THREE.Vector3(), Y = himlen.position.y - 0.002; G.rotation.x = Math.PI / 2;   // himlens kort ligger med framsidan mot -y i pärmens insida [A, B, SKEN].forEach((m, i) => m.renderOrder = 2 + i);
  return { G, sken: () => SKEN.material.map, satt(p, s, styrka, t, puls = 0) { G.visible = styrka > 0.005; if (!G.visible) return; himlen.parent.updateWorldMatrix(true, false); himlen.parent.worldToLocal(q0.copy(cam.position)); himlen.parent.worldToLocal(q1.copy(p)); G.position.copy(q0).lerp(q1, (Y - q0.y) / (q1.y - q0.y)); const k = 0.55 + 0.45 * styrka; A.rotation.z = 0.16 * t; B.rotation.z = -0.11 * t; A.scale.setScalar(s * k * (1 + 0.05 * puls)); B.scale.setScalar(s * k * (1 + 0.09 * puls)); SKEN.scale.setScalar(0.42 * s * k * (1 + 0.1 * puls));
    A.material.opacity = 0.62 * styrka; B.material.opacity = 0.42 * styrka; SKEN.material.opacity = 0.85 * styrka; } };
}

// titeln, en bokstav per kort: Fredoka i EN kritfärg med vit kant, bokstävernas mitt i x = 0 (Sanna 2026-12-13: "one color song title not multiple", "always center text")
// x0 räknas till och med bokstaven, så att parkerningen (Tå, Tr) hamnar på rätt bokstav och inte på nästa. luft = extra avstånd mellan bokstäverna (px vid 200 px text), så att de vita kanterna inte går ihop (083, Sanna 2026-12-14: "polish kerning")
export async function titeln(scen, text, hojd, farg, luft = 0) {
  await document.fonts.load('700 200px Fredoka', text); const G = new THREE.Group(); G.name = 'titel'; scen.add(G);
  const m = duk(8, 8).getContext('2d'); m.font = '700 200px Fredoka';
  const k = hojd / 145, M = m.measureText(text), MITT = (M.actualBoundingBoxRight - M.actualBoundingBoxLeft + luft * (text.length - 1)) / 2, lista = []; let n = 0;
  for (let i = 0; i < text.length; i++) { if (text[i] === ' ') continue; const w = Math.ceil(m.measureText(text[i]).width) + 60, x0 = m.measureText(text.slice(0, i + 1)).width - m.measureText(text[i]).width + luft * i, c = duk(2 * w, 600), x = c.getContext('2d'); x.scale(2, 2); x.font = m.font; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    x.strokeStyle = x.fillStyle = KRAM; x.lineWidth = 24; x.strokeText(text[i], 30, 215); x.fillText(text[i], 30, 215);
    const f = new THREE.Color(farg), y = duk(2 * w, 600), q = y.getContext('2d'), l = d => '#' + f.clone().offsetHSL(0, 0, d).getHexString(); q.drawImage(krit(2 * w, 600, [farg, l(0.08), l(-0.08)], 0.6), 0, 0); q.globalCompositeOperation = 'destination-in'; q.scale(2, 2); q.font = m.font; q.fillText(text[i], 30, 215); 
    const g = new THREE.PlaneGeometry(w * k, 300 * k); g.translate(0, (215 - 150) * k, 0); const pl = b => new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex(b), alphaTest: 0.5, alphaToCoverage: true })), o = pl(c), fyll = pl(y); fyll.position.z = 0.004; o.add(fyll);   // färgen ligger framför alla vita kanter, annars flimrar det där bokstäverna möts
    const sx = (x0 + (w - 60) / 2 - MITT) * k; o.position.x = sx; G.add(o); lista.push({ o, x: sx, i: n++ }); }
  return { G, lista };
}
