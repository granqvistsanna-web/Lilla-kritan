// 098: hela världen utan bok (Sanna 2026-12-17: "no book", "seamless scene no book", "polish scene make it more stunning").
// Samma papper och krita som Kritans bok, byggd som 093:s gård i dagsljus: en ren himmel med solens sken, två långa kullar, äppelträden
// till vänster (där vagnen kommer ifrån), vägen i en båge förbi hagen, lerpölen, det vita staketet och stallet längst till höger.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, urklipp, djup, mat, kortmotor, lerp, mjuk, bump, k01, reser, DAGSLJUS, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { POL, STALL } from './platser.mjs';
const PI = Math.PI, C3 = h => new THREE.Color(h), P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/';
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const INGET = new THREE.MeshDepthMaterial({ map: tex(duk(4, 4)), alphaTest: 0.5 });   // syns inte för skärpedjupet
const bredd = (m, h) => h * m.image.width / m.image.height;

export async function byggVarlden({ scen, cam, R }) {
  R.shadowMap.enabled = false;   // en mjuk kontaktskugga per sak, inga slagskuggor
  const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true }); KSKUGGA.opacity = 1.35;
  const hemi = new THREE.HemisphereLight(...DAGSLJUS.himmel), sol = new THREE.DirectionalLight(...DAGSLJUS.sol); sol.position.set(-2.2, 3, 3); scen.add(hemi, sol);

  // ---- himlen: djupblå uppe, ljus vid kullarna, ett svagt sken runt solen ----
  const SOLP = v3(1.75, 2.35, -3.95);
  const HM = new THREE.ShaderMaterial({ depthWrite: false, uniforms: { a: { value: C3('#1E93DE') }, b: { value: C3('#5DBEF2') }, c: { value: C3('#B4E3F8') }, sol: { value: SOLP }, sken: { value: C3('#FFF6D2') } },
    vertexShader: 'varying vec3 p; void main() { vec4 w = modelMatrix * vec4(position, 1.0); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 a, b, c, sol, sken; varying vec3 p; void main() { float h = (p.y - 0.75) / 3.4; vec3 f = mix(c, b, smoothstep(0.0, 0.38, h)); f = mix(f, a, smoothstep(0.28, 1.0, h));
      float d = length(p.xy - sol.xy); f = mix(f, sken, 0.5 * exp(-d * d * 1.5) + 0.14 * exp(-d * 0.8)); gl_FragColor = vec4(f, 1.0); }` });
  const HIM = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), HM); HIM.position.set(0, 4, -4.2); scen.add(HIM);
  const platta = (map, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(bredd(map, h), h), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true })); m.customDepthMaterial = djup(map); m.position.set(x, y, z); scen.add(m); return m; };
  const [SOLB, M1, M2, M3] = await Promise.all(['sol-bok', 'moln-stor', 'moln-mellan', 'moln-liten'].map(n => lad(P + n + '.png')));
  const SOL = platta(SOLB, 0.95, ...SOLP.toArray());
  const MOLN = [[M1, 0.52, -2.5, 2.1], [M2, 0.42, -0.55, 1.78], [M1, 0.5, 3.75, 2.2], [M2, 0.4, -2.35, 4.35], [M1, 0.5, 1.75, 4.3], [M3, 0.26, 2.75, 1.62]].map(([b, h, x, y], i) => ({ m: platta(b, h, x, y, -3.7 - 0.01 * i), x, f: i % 2 ? 1 : -1 }));

  // ---- marken och två långa kullar ----
  { const t = tex(krit(2048, 1600, ['#7FCB55', '#9FDC76', '#66B845'])); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(18 / 3.2, 8 / 2.5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.1); scen.add(g); }
  for (const [farg, z, hojd, rutaB, a, b, dx, dis] of [[['#9BD184', '#AFDE98', '#88C372'], -3.1, 1.34, 5.6, 0.28, 0.04, 0.2, 0.05], [['#5DB24B', '#76C563', '#4CA03C'], -2.2, 0.74, 4.6, -0.17, 0.03, 0.62, 0]]) {
    const W = 2048, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
    const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
    x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.018 * px); x.clip(); x.drawImage(krit(W, H, farg, 0.45), 0, 0); x.restore();
    const t = tex(q); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = 22 / rutaB; t.offset.x = dx; const m = new THREE.Mesh(new THREE.PlaneGeometry(22, hojd), urklipp(t)); m.customDepthMaterial = djup(t); m.position.set(0, SIDA + hojd / 2 - 0.02, z);
    m.material.emissive.set('#B4E3F8'); m.material.emissiveIntensity = dis; scen.add(m); }

  // ---- vägen: från äppelträden, rakt förbi hagen och i en båge upp till stallet ----
  { const W = 4096, H = 1024, k = W / 9, X0 = -4, Z0 = -0.95, c = duk(W, H), q = c.getContext('2d'); q.lineCap = 'round';
    const L = new THREE.SplineCurve([[-4.6, -0.35], [-2.9, -0.2], [-1.7, 0.1], [-0.9, 0.17], [0, 0.15], [0.9, 0.15], [1.8, 0.14], [2.5, 0.02], [2.85, -0.32], [2.98, -0.85]].map(([a, b]) => new THREE.Vector2((a - X0) * k, (b - Z0) * k))).getSpacedPoints(600);
    const drag = (x, w, f, dy = 0) => { x.strokeStyle = f; x.lineWidth = w * k; x.beginPath(); L.forEach(p => x.lineTo(p.x, p.y + dy * k)); x.stroke(); };
    drag(q, 0.385, '#FFFDF6'); const v = duk(W, H), x = v.getContext('2d'); x.lineCap = 'round'; drag(x, 0.36, '#000'); x.globalCompositeOperation = 'source-in'; x.drawImage(krit(W, H, ['#D9AE7B', '#E8C697', '#C69963'], 0.8), 0, 0);
    x.globalCompositeOperation = 'source-atop'; x.lineJoin = 'round'; for (const dy of [-0.075, 0.07]) drag(x, 0.045, 'rgba(160,112,66,.26)', dy);
    for (let i = 0; i < 70; i++) { const p = L[(i * 137) % 600], r = 4 + 5 * ((i * 0.381) % 1), y = p.y + (((i * 0.5698) % 1) - 0.5) * 0.28 * k; x.fillStyle = i % 2 ? 'rgba(150,108,68,.5)' : 'rgba(255,244,222,.85)'; x.beginPath(); x.ellipse(p.x, y, r * 1.5, r, 0, 0, 7); x.fill(); }
    q.drawImage(v, 0, 0); const m = new THREE.Mesh(new THREE.PlaneGeometry(9, H / k), mat(tex(c), { transparent: true, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(X0 + 4.5, SIDA + 0.0006, Z0 + H / k / 2); m.customDepthMaterial = INGET; scen.add(m); }
  // lerpölen: mjuk klump med våt, mörkare mitt och två blänk
  { const w = 1200, h = 480, c = duk(w, h), x = c.getContext('2d'), form = (s, e) => { x.beginPath(); for (let i = 0; i <= 120; i++) { const v = i / 60 * PI, k = 1 + 0.05 * Math.sin(3 * v + 1) + 0.04 * Math.sin(5 * v + 2) + 0.02 * Math.sin(8 * v); x.lineTo(w / 2 + (w * 0.45 * s - e) * k * Math.cos(v), h / 2 + (h * 0.42 * s - e) * k * Math.sin(v)); } x.closePath(); };
    const fyll = (s, e, f) => { x.save(); form(s, e); x.clip(); x.drawImage(krit(w, h, f, 0.8), 0, 0); x.restore(); };
    x.fillStyle = '#FFFDF6'; form(1, 0); x.fill(); fyll(1, 11, ['#A47A50', '#B58C62', '#8F6740']); fyll(0.8, 0, ['#7E5536', '#8F6542', '#6C472C']);
    x.strokeStyle = 'rgba(255,240,220,.55)'; x.lineWidth = 11; x.lineCap = 'round'; for (const [a, b, l] of [[300, 170, 120], [840, 300, 160], [770, 150, 70]]) { x.beginPath(); x.moveTo(a - l / 2, b); x.quadraticCurveTo(a, b - 16, a + l / 2, b); x.stroke(); }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(POL[2], POL[2] * h / w * 1.05), mat(tex(c), { transparent: true, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(POL[0], SIDA + 0.0011, POL[1]); m.customDepthMaterial = INGET; m.renderOrder = 1; scen.add(m); }

  // ---- sakerna ----
  const B = Object.fromEntries(await Promise.all(Object.entries({ t1: P + 'trad-var-1.png', t2: P + 'trad-var-2.png', t3: P + 'trad-var-3.png', staket: RQ + 'staket-v2/cut/staket-v2-vit.png', stall: RQ + 'stall/cut/stall.png', buske: RQ + 'blabarsbuske/cut/blabarsbuske.png',
    solros: P + 'solrosor.png', bal: P + 'halmbal.png', vit: '/assets/bakgrunder/vagen-saker/blomma-vit.png', rod: P + 'tulpan-rod.png', gul: P + 'tulpan-gul-hanger.png', apple: RQ + 'applet-rott/cut/applet-rott-v3-tunn.png' }).map(async ([n, f]) => [n, await lad(f)])));
  const SAKER = [
    ['t3', 1.25, -2.75, -0.95, 1], ['t2', 1.1, -1.75, -0.78, 1], ['t1', 1.3, -3.9, -1.2, 1], ['buske', 0.3, -2.28, -0.66, 1],
    ['t1', 1.0, 1.12, -1.3, 1], ['stall', 0.98, STALL[0], STALL[1]], ['bal', 0.24, 3.98, -0.45], ['solros', 0.46, 3.62, -0.6, 2], ['t2', 1.25, 4.15, -1.1, 1], ['buske', 0.28, 4.5, -0.7, 1],
    ...[-1.28, 0.49].map(x => ['staket', 0.113, x, -0.46]),
    // blommor i små grupper, få och tydliga: vid staketet bak och vid vägkanten fram, aldrig framför ekipaget
    ...[[-1.62, -0.3, 'rod', 0.12], [-1.53, -0.26, 'gul', 0.1], [0.98, -0.28, 'rod', 0.12], [1.07, -0.24, 'vit', 0.09], [1.16, -0.29, 'gul', 0.12], [-2.05, 0.42, 'vit', 0.11], [-1.93, 0.46, 'vit', 0.085], [1.1, 0.7, 'vit', 0.095], [1.2, 0.73, 'vit', 0.075], [2.3, 0.42, 'rod', 0.11], [2.4, 0.45, 'gul', 0.1], [-1.27, 0.4, 'vit', 0.08], [-1.2, 0.445, 'vit', 0.07], [-1.14, 0.38, 'vit', 0.09], [-1.07, 0.45, 'vit', 0.075], [-0.99, 0.41, 'vit', 0.085]]   /* de fem sista: en grupp likadana vita blommor där det röda äpplet trillar (rad 19b–19e, APP i rader.mjs; Sanna 2026-12-18: "more similar flowers") */.map(([x, z, n, h]) => [n, h, x, z, 3]),
    // bara ?short: glesa blommor i förgrunden, så att nedre delen av den stående bilden inte är tomt gräs (vita och gula, aldrig röda: äpplet ska hittas)
    ...(SHORT ? Array.from({ length: 11 }, (_, i) => [[0, 0, 'vit', 0.1], [0.11, 0.05, 'vit', 0.08], [0.03, 0.12, i % 2 ? 'gul' : 'vit', 0.1]].map(([dx, dz, n, h]) => [n, h, -2 + 0.47 * i + dx, [0.95, 1.4, 1.12][i % 3] + dz, 3])).flat() : []),
  ].map(([n, h, x, z, vaj], i) => ({ n, ...kort(B[n], h, x, z, { y: SIDA - 0.012 * h }), vajar: [0, 0.008, 0.03, 0.05][vaj ?? 0], fas: i * 1.7 }));
  // två små träd långt bort på den närmaste kullen: djup bakom ekipaget, aldrig skarpa
  for (const [m, h, x, y] of [[B.t3, 0.5, -0.92, 0.2], [B.t2, 0.4, -0.56, 0.17], [B.t3, 0.42, 2.0, 0.25]]) SAKER.push({ n: 'langt', ...kort(m, h, x, -2.12, { y: SIDA + y, flik: false }), vajar: 0.006, fas: x * 3 });
  // röda äpplen i de två äppelträden, barn till korten så att de vajar med
  for (const [k, lista] of [[SAKER[0], [[0.26, 0.2], [0.5, 0.12], [0.72, 0.22], [0.36, 0.36], [0.62, 0.4], [0.84, 0.36], [0.17, 0.38]]], [SAKER[1], [[0.3, 0.16], [0.6, 0.12], [0.2, 0.34], [0.46, 0.3], [0.74, 0.3], [0.6, 0.45]]]]) for (const [u, v] of lista) {
    const h = 0.1, a = new THREE.Mesh(new THREE.PlaneGeometry(bredd(B.apple, h), h), urklipp(B.apple)); a.customDepthMaterial = djup(B.apple); a.position.set((u - 0.5) * k.w, (1 - v) * k.h, 0.006); k.m.add(a); }

  // ---- titeln i himlen och Fia fjäril (082:s: kroppen med ansiktet, vingarna fladdrar; alltid cut-slat) ----
  const TITEL = await Promise.all((({ en: [['Tractor Pulls', 3.42], ['the Stuck Wagon', 2.88]], de: [['Der Traktor', 3.42], ['hilft dem Pferd', 2.88]], pl: [['Traktor pomaga', 3.42], ['konikowi', 2.88]] })[['en', 'de', 'pl'].find(l => new URLSearchParams(location.search).has(l))]   // de och pl: förslag, inte godkända titlar (24/12)
    ?? [['Traktorn drar', 3.42], ['loss vagnen', 2.88]]).map(async ([s, y]) => { const T = await titeln(scen, s, 0.4, '#EE4B3B', 3); T.G.position.set(-0.2, y, -3); return T; }));
  const FD = '/assets/karaktarer/fjarilen-fia/premium/cut-slat/', rand = i => { const c = duk(1024, 1024), x = c.getContext('2d'); for (let k = 0; k < 24; k++) x.drawImage(i, 12 * Math.cos(k * PI / 12), 12 * Math.sin(k * PI / 12)); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, 1024, 1024); x.globalCompositeOperation = 'source-over'; x.drawImage(i, 0, 0); return c; };
  const [FV, FH, FK] = (await Promise.all(['fia-wing-l', 'fia-wing-r', 'fia-body-ljus'].map(n => bild(FD + n + '.png')))).map(rand);
  { const x = FK.getContext('2d'); x.lineCap = 'round';
    for (const s of [-1, 1]) for (const [f, a, b, rx, ry] of [['rgba(240,130,150,.75)', s * 76, 452, 24, 17], ['#FFFDF6', s * 46, 405, 25, 29], ['#2B2523', s * 45, 409, 17, 21], ['#fff', s * 45 - 5, 400, 6, 6]]) { x.fillStyle = f; x.beginPath(); x.ellipse(512 + a, b, rx, ry, 0, 0, 7); x.fill(); }
    x.strokeStyle = '#FFE9DC'; x.lineWidth = 8; x.beginPath(); x.moveTo(488, 455); x.quadraticCurveTo(512, 482, 536, 455); x.stroke(); }
  const FC = duk(1024, 1024), fq = FC.getContext('2d'), FT = tex(FC), FIA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), urklipp(FT)); FIA.customDepthMaterial = djup(FT); FIA.material.emissive.set('#fff'); FIA.material.emissiveMap = FT; FIA.material.emissiveIntensity = 0.12; scen.add(FIA);
  function fia(t, p, q, s, sitter = 0) {   // p = platsen, q = platsen strax efter (lutningen), s = storleken, sitter 1 = långsamma vingslag
    FIA.visible = !!p; if (!p) return; const v = Math.sin(2 * PI * lerp(3.1, 0.5, sitter) * t), w = 0.78 + 0.22 * v; fq.setTransform(1, 0, 0, 1, 0, 0); fq.clearRect(0, 0, 1024, 1024);
    for (const [b, vx] of [[FV, 440], [FH, 584]]) { fq.save(); fq.translate(vx, 0); fq.scale(w, 1); fq.translate(-vx, 0); fq.drawImage(b, 0, 0); fq.restore(); } fq.drawImage(FK, 0, 0); FT.needsUpdate = true;
    FIA.position.copy(p); FIA.position.y += (1 - sitter) * 0.05 * s * v; FIA.rotation.z = -Math.max(-0.35, Math.min(0.35, (q.x - p.x) * 2.5 / s * 0.3)); FIA.scale.setScalar(s); }

  function liv(t) {   // det som alltid rör sig lite: molnen, träden, blommorna, titelns bokstäver
    for (const { m, x, f } of MOLN) m.position.x = x + f * 0.004 * t;
    SOL.rotation.z = 0.04 * Math.sin(2 * PI * t / 9);
    for (const k of SAKER) if (k.vajar) k.m.rotation.z = k.vajar * Math.sin(2 * PI * t / 4.6 + k.fas);
    TITEL.forEach(({ G, lista }, r) => { G.visible = t < 6; for (const { o, i } of lista) { const e = Math.min(reser((t - 0.25 - r * 0.6 - i * 0.05) / 0.4), 1 - mjuk((t - 3.3 - r * 0.2 - i * 0.035) / 0.45)); o.visible = e > 0.01; o.scale.setScalar(Math.max(0.01, e)); } }); }   // in bokstav för bokstav, ut samma väg innan kameran glider ner (Sanna 2026-12-18: "polish text fade out")

  // ---- kamerans vyer, g = mitten i x ----
  const VY = {
    titel: () => [v3(-0.2, 2.4, 2.4), v3(-0.2, 3.02, -3), 32],
    hel: () => [v3(0.3, 0.9, 4.05), v3(0.3, 0.83, -0.4), 32],
    vagn: g => [v3(g, 0.4, 1.55), v3(g, 0.315, 0.12), 29],
    nara: g => [v3(g, 0.3, 0.95), v3(g, 0.215, 0.15), 27],
    kulle: () => [v3(0.42, 0.52, 2.0), v3(0.5, 0.5, -0.3), 31],
    kanin: g => [v3(g, 0.42, 1.0), v3(g, 0.335, 0.13), 26],
    hastnara: g => [v3(g, 0.4, 1.0), v3(g, 0.32, 0), 27],
    alla: g => [v3(g, 0.48, 2.13), v3(g, 0.405, 0.1), 30],
    hem: g => [v3(g, 0.52, 2.35), v3(g, 0.46, 0), 31],
    dagen: g => [v3(g, 0.8, 3.4), v3(g, 0.72, -0.3), 32],
  };
  return { VY, KSKUGGA, fia, liv };
}
