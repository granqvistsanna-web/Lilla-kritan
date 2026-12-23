// 100 Kulan rullar: världen utan bok (Sanna 2026-12-17 om 100: "not have a book here, just like a scene like kritans musik", om kedjeprovet:
// "remove edges of book and just have full seamless scene"). Sedan samma kväll en dal med djup (Sanna om 1:39: "a bit more visually stunning, some
// curves to water disappearing in the horizon"): bäcken slingrar sig mellan kullar som går in från var sin sida och försvinner i diset vid
// horisonten. Kullarna är former i lager (inga urklippsbilder), så kanterna är rena och blinkar inte, och dimman gör allt ljusare längre bort.
// Används av scenen (boken.js, med bäck) och provet (produktion/three-rum/popupbok/kedja-prov/kedja.js, utan).
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { lad, mat } from '/produktion/three-rum/popupbok/uppslag.js';

const PI = Math.PI, P = '/produktion/three-rum/popupbok/bilder/', KRAM = '#FFFDF6', PAPPER = '#FAF6EC', BOTTEN = ['#E6E2DB', '#EBE7E0', '#E0DBD2'];
export const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const upprep = c => { const t = tex(c); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; return t; };

// bäcken: [z, mitt, halv bredd]. Vid bron (z 0,15) exakt x = −0,72 och 0,2 bred (bana.mjs XB, kulans stopp)
const BACK = [[4.2, -0.75, 0.42], [2.6, -1.15, 0.32], [1.5, -1.12, 0.2], [0.8, -0.86, 0.13], [0.35, -0.73, 0.1], [0.15, -0.72, 0.1], [-0.1, -0.7, 0.1], [-0.5, -0.52, 0.12], [-1.05, -0.2, 0.17], [-1.7, -0.22, 0.2],
  [-2.4, -0.5, 0.21], [-3.0, -0.2, 0.22], [-3.7, 0.42, 0.24], [-4.4, 0.62, 0.24], [-5.1, 0.2, 0.24], [-5.8, -0.35, 0.23], [-6.5, -0.2, 0.2], [-7.3, 0.12, 0.12]];
function band(ut) {   // ett band längs bäcken, uv: u tvärs över (0–1), v längs (m)
  const n = 420, K = new THREE.CatmullRomCurve3(BACK.map(([z, x, b]) => new THREE.Vector3(x, b, z)), false, 'centripetal').getPoints(n), pos = [], uv = [], ix = []; let s = 0;
  K.forEach((p, i) => { const a = K[Math.max(0, i - 1)], c = K[Math.min(n, i + 1)], dx = c.x - a.x, dz = c.z - a.z, l = Math.hypot(dx, dz), b = Math.max(0.002, p.y + ut); if (i) s += Math.hypot(p.x - K[i - 1].x, p.z - K[i - 1].z);
    for (const q of [-1, 1]) { pos.push(p.x - q * b * dz / l, 0, p.z + q * b * dx / l); uv.push((q + 1) / 2, s); } if (i) ix.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => +(i % 3 === 1)), 3)); g.setIndex(ix); return g;
}

// kort: kortmotor(scen, null, …).kort. Ger { HIMMEL, SOL, MOLN, TRAD, lev(t) }
// neutral (Sanna 2026-12-23 om 100: "no green nature bg, just a plain off white bg, something very neutral like beige horisont"): bara en beige
// botten som tonar bort i en benvit himmel, och bäcken utan vit kant. Inga kullar, träd, blommor, sol eller moln
export async function landet(scen, kort, { back = false, neutral = false } = {}) {
  let HIMMEL, SOL, MOLN = [], TRAD = [], BLOM = [];
  if (neutral) { scen.background = new THREE.Color(PAPPER); scen.fog = new THREE.Fog(PAPPER, 4.5, 10.5);
    const t = upprep(krit(2048, 1600, BOTTEN, 0.2)); t.repeat.set(40 / 3.2, 30 / 2.5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, -8); g.receiveShadow = true; scen.add(g);
    // en svag, lång beige kulle vid horisonten, för djupet (Sanna 2026-12-23: "a slight horisont hill beige element for some slight depth"):
    // ingen kant, krönet beige och foten i disets färg, så att kullen stiger ur diset utan linje mot marken. [z, krönets färg, höjden vid x]
    for (const [z, farg, h] of [[-10.5, '#E8DDC9', x => 0.62 * Math.exp(-(((x - 5.5) / 6.5) ** 2)) + 0.4 * Math.exp(-(((x + 7.5) / 5) ** 2))]]) {
      const k = new THREE.PlaneGeometry(44, 1, 176, 1), p = k.attributes.position, c = new Float32Array(p.count * 3), F = [new THREE.Color(PAPPER), new THREE.Color(farg)];
      for (let i = 0; i < p.count; i++) { const uppe = p.getY(i) > 0; p.setY(i, uppe ? h(p.getX(i)) : 0); F[+uppe].toArray(c, 3 * i); }
      k.setAttribute('color', new THREE.BufferAttribute(c, 3));
      const m = new THREE.Mesh(k, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); m.position.set(0, SIDA, z); scen.add(m); }
  } else {
  scen.background = new THREE.Color('#8CC8EE');
  scen.fog = new THREE.Fog('#CDEBEF', 5.2, 15);
  // himlen: mättat blå uppåt, ljus och lite varm vid horisonten där bäcken försvinner, slät (Sanna om 087: "odd texture to blue sky")
  HIMMEL = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.ShaderMaterial({ depthWrite: false,
    vertexShader: 'varying vec2 p; void main() { vec4 w = modelMatrix * vec4(position, 1.0); p = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec2 p; vec3 c(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
      void main() { vec3 k = mix(c(226., 244., 244.), c(140., 208., 242.), smoothstep(0.5, 1.7, p.y)); k = mix(k, c(66., 160., 228.), smoothstep(1.4, 4.2, p.y));
      vec2 d = (p - vec2(0.1, 0.75)) * vec2(0.42, 1.0); k = mix(k, c(255., 244., 206.), 0.8 * exp(-2.4 * dot(d, d))); gl_FragColor = vec4(k, 1.0); }` }));
  HIMMEL.position.set(0, 8, -8.6); scen.add(HIMMEL);
  const platta = (map, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(h * map.image.width / map.image.height, h), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, fog: false }));
    m.position.set(x, y, z); scen.add(m); return m; };
  const [SOLB, M1, M2, M3, T1, T2, T3, ROD, LILA] = await Promise.all(['sol-bok', 'moln-stor', 'moln-mellan', 'moln-liten', 'trad-var-1', 'trad-var-2', 'trad-var-3', 'tulpan-rod', 'tulpan-lila'].map(n => lad(P + n + '.png')));
  SOL = platta(SOLB, 0.78, -2.3, 1.5, -8.2);
  MOLN = [[M1, 0.42, 1.0, 1.62], [M2, 0.3, 3.6, 1.72], [M3, 0.24, -4.2, 1.62], [M1, 0.55, -4.5, 3.3], [M2, 0.45, 3.6, 4.4], [M3, 0.34, -2.9, 4.7]].map(([b, h, x, y], i) => platta(b, h, x, y, -8.1 - 0.004 * i));

  // gräsmattan, ända bort till horisonten
  { const t = upprep(krit(2048, 1600, ['#6CC04A', '#8ED46A', '#56A83A'])); t.repeat.set(26 / 3.2, 14 / 2.5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(26, 14), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, -0.9); g.receiveShadow = true; scen.add(g); }

  // kullarna: från var sin sida, bakom varandra, så att bäcken går runt deras fötter. [z, fotens x, sida, höjd, längd, färg]
  const KULLAR = [[-2.05, -0.64, -1, 0.36, 2.4, ['#7CC95A', '#92D871', '#68B548']], [-3.35, 0.16, 1, 0.5, 3.0, ['#66BC5E', '#7CCB73', '#54A84D']],
    [-4.75, 0.2, -1, 0.6, 3.4, ['#7FCB72', '#95D988', '#6CB960']], [-6.15, -0.02, 1, 0.8, 4.0, ['#6DC08A', '#83CE9C', '#5BAE78']]];
  const topp = ([, xf, s, H, L], x) => { const d = s * (x - xf); return d < 0 ? -0.3 : H * Math.sin(PI / 2 * Math.min(1, d / L)) ** 0.9 + 0.05 * H * Math.sin(d * 1.3) * Math.min(1, d / L); };
  // kullens färg går över i gräsets vid foten, och ljuset faller som på gräset (normalen rakt upp), så att ingen rak linje syns där kullen står på marken
  const kullTex = farg => { const c = krit(1024, 1024, farg, 0.5), x = c.getContext('2d'), g = x.createLinearGradient(0, 1024, 0, 1024 - 0.42 * 512); g.addColorStop(0, 'rgba(108,192,74,1)'); g.addColorStop(1, 'rgba(108,192,74,0)'); x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
    const t = upprep(c); t.repeat.set(0.4, 0.5); return t; };
  const form = (y, z, farg, kant) => { for (const [ner, dz, M] of [[0, 0, new THREE.MeshBasicMaterial({ color: KRAM })], [kant, 0.004, new THREE.MeshLambertMaterial({ map: kullTex(farg) })]]) {
      const f = new THREE.Shape(); f.moveTo(-13, -0.4); for (let i = 0; i <= 520; i++) { const x = -13 + i * 0.05; const h = y(x); f.lineTo(x, h - ner * Math.min(1, Math.max(0.15, h / 0.1))); } f.lineTo(13, -0.4); f.closePath();
      const g = new THREE.ShapeGeometry(f), n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); const m = new THREE.Mesh(g, M); m.position.set(0, SIDA, z + dz); scen.add(m); } };
  form(x => 0.62 + 0.2 * Math.cos(x * 0.75 + 2.6) + 0.08 * Math.cos(x * 1.7 + 1), -7.5, ['#86C6B4', '#99D2C2', '#74B7A4'], 0.026);   // den bortersta åsen, blågrön
  for (const K of KULLAR) form(x => topp(K, x), K[0], K[5], 0.012 + 0.0017 * (3.4 - K[0]));

  // träden: två bakom banan som förut, två som fyller kanterna, och små som följer bäcken bort över kullarna
  TRAD = [[T1, 0.62, -1.1, -0.32], [T2, 0.56, 2.0, -0.45], [T3, 0.7, -2.35, -0.9], [T1, 0.66, 2.5, -1.0], [T3, 0.5, 0.62, -1.75], [T2, 0.46, 1.05, -2.1]].map(([b, h, x, z]) => kort(b, h, x, z));
  for (const [b, h, x, n] of [[T2, 0.44, -1.75, 0], [T1, 0.4, -2.3, 0], [T1, 0.46, 1.5, 1], [T3, 0.42, 2.1, 1], [T1, 0.46, -1.2, 2], [T3, 0.5, 1.3, 3]])
    TRAD.push(kort(b, h, x, KULLAR[n][0] - 0.02, { y: SIDA + topp(KULLAR[n], x) - 0.05, flik: false }));
  // tulpaner i små klungor vid stranden
  BLOM = [[ROD, 0.15, -0.74, -0.78], [ROD, 0.12, -0.82, -0.72], [LILA, 0.14, 0.16, -0.9], [LILA, 0.11, 0.24, -0.96], [ROD, 0.15, 1.0, -0.95], [ROD, 0.12, 1.08, -1.02]]
    .map(([b, h, x, z]) => kort(b, h, x, z));
  }

  // bäcken: vit kant, ljus strand, blått vatten med långa vågstreck som flyter med strömmen
  let STROM = null, SPEGEL = [];
  if (back) { const lager = (ut, y, M) => { const m = new THREE.Mesh(band(ut), M); m.position.y = SIDA + y; m.receiveShadow = true; scen.add(m); };
    if (!neutral) lager(0.022, 0.0008, new THREE.MeshLambertMaterial({ color: KRAM })); lager(0, 0.0014, new THREE.MeshLambertMaterial({ color: '#A5E1F2' }));
    const c = krit(512, 2048, ['#4FB0E6', '#68C0EE', '#3F9FD8'], 0.4), x = c.getContext('2d'); x.lineCap = 'round';
    for (const [u, v, l, b] of [[130, 120, 300, 46], [360, 420, 340, -50], [190, 830, 280, 40], [390, 1130, 300, -44], [140, 1480, 320, 48], [340, 1790, 200, -36]]) for (const [q, w, a] of [[0, 13, 0.85], [34, 7, 0.45]]) {
      x.strokeStyle = `rgba(255,255,255,${a})`; x.lineWidth = w; x.beginPath(); x.moveTo(u + q, v + q); x.bezierCurveTo(u + q + b, v + l / 3, u + q - b, v + 2 * l / 3, u + q, v + l - q); x.stroke(); }
    STROM = tex(c); STROM.wrapT = THREE.RepeatWrapping; STROM.repeat.y = 1 / 1.3; lager(-0.016, 0.002, mat(STROM));
    // vattnet blankt (Sanna 2026-12-17 om 0:35: "can water be a bit more liquid like reflections"): himlens ljus speglas i mjuka fläckar
    // tvärs över strömmen, i två lager som glider i olika fart, så att ljuset skimrar där de möts. Mitten ljusast, mörkare mot stränderna
    const spegel = (fro, n, ljus) => { const c = duk(256, 1024), x = c.getContext('2d');
      for (let i = 0; i < n; i++) { const u = 40 + ((i * 137.5 + fro * 53) % 176), v = (i * 1024 / n + fro * 41) % 1024, w = 34 + (i * 29 + fro * 7) % 60, h = 5 + (i * 13) % 9;
        for (const dv of [-1024, 0, 1024]) { const g = x.createRadialGradient(u, v + dv, 0, u, v + dv, w); g.addColorStop(0, `rgba(${ljus},0.9)`); g.addColorStop(0.5, `rgba(${ljus},0.35)`); g.addColorStop(1, `rgba(${ljus},0)`);
          x.save(); x.translate(u, v + dv); x.scale(1, h / w); x.translate(-u, -v - dv); x.fillStyle = g; x.beginPath(); x.arc(u, v + dv, w, 0, 7); x.fill(); x.restore(); } }
      const k = x.createLinearGradient(0, 0, 256, 0); k.addColorStop(0, 'rgba(0,0,0,1)'); k.addColorStop(0.22, 'rgba(0,0,0,0)'); k.addColorStop(0.78, 'rgba(0,0,0,0)'); k.addColorStop(1, 'rgba(0,0,0,1)');
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = k; x.fillRect(0, 0, 256, 1024);
      const t = tex(c); t.wrapT = THREE.RepeatWrapping; t.repeat.y = 1 / 1.6; return t; };
    SPEGEL = [spegel(0, 26, '255,255,255'), spegel(1, 18, '214,242,255')];
    SPEGEL.forEach((t, i) => lager(-0.03, 0.0026 + i * 0.0004, new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: [0.55, 0.45][i], depthWrite: false }))); }

  const x0 = MOLN.map(m => m.position.x);
  function lev(t) { if (STROM) STROM.offset.y = t * 0.05; SPEGEL.forEach((s, i) => { s.offset.y = t * [0.07, 0.03][i]; s.offset.x = 0.03 * Math.sin(t * [0.5, 0.37][i] + i); }); MOLN.forEach((m, i) => m.position.x = x0[i] + 0.05 * Math.sin(t * 0.05 * (1 + 0.3 * i) + 2 * i)); BLOM.forEach((k, i) => k.m.rotation.z = 0.03 * Math.sin(t * 0.9 + i * 1.3)); }
  return { HIMMEL, SOL, MOLN, TRAD, lev };
}
