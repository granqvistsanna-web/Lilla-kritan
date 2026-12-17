// 100 Kulan rullar: världen utan bok (Sanna 2026-12-17 om 100: "not have a book here, just like a scene like kritans musik", om kedjeprovet:
// "remove edges of book and just have full seamless scene"). Som Kritans musik (format/kritans-musik.md) och 093:s gård: en ren blå himmel utan
// kritkorn, solen med ansikte, få moln, två rader långa kullar (inga korsande vita kanter, de blinkade i provet), en gräsmatta som går ut
// ur bild åt alla håll och två träd. Används av scenen (boken.js) och provet (produktion/three-rum/popupbok/kedja-prov/kedja.js).
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { lad, mat, urklipp } from '/produktion/three-rum/popupbok/uppslag.js';

const PI = Math.PI, P = '/produktion/three-rum/popupbok/bilder/';
export const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };

// kort: kortmotor(scen, null, …).kort. Ger { HIMMEL, SOL, MOLN, TRAD }
export async function landet(scen, kort) {
  scen.background = new THREE.Color('#8CC8EE');
  // himlen: blå uppåt, ljus vid horisonten, slät (Sanna om 087: "odd texture to blue sky")
  const HM = new THREE.ShaderMaterial({ depthWrite: false, uniforms: { a: { value: new THREE.Color('#5FAEE6') }, b: { value: new THREE.Color('#D4ECF8') } },
    vertexShader: 'varying float y; void main() { vec4 w = modelMatrix * vec4(position, 1.0); y = w.y; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'uniform vec3 a, b; varying float y; void main() { gl_FragColor = vec4(mix(b, a, smoothstep(0.55, 2.6, y)), 1.0); }' });
  const HIMMEL = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), HM); HIMMEL.position.set(0, 4.5, -4.4); scen.add(HIMMEL);
  const platta = (map, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(h * map.image.width / map.image.height, h), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true }));
    m.position.set(x, y, z); scen.add(m); return m; };
  const [SOLB, M1, M2, M3, T1, T2, T3] = await Promise.all(['sol-bok', 'moln-stor', 'moln-mellan', 'moln-liten', 'trad-var-1', 'trad-var-2', 'trad-var-3'].map(n => lad(P + n + '.png')));
  const SOL = platta(SOLB, 0.62, -1.25, 1.12, -4.0);
  const MOLN = [[M1, 0.34, 0.35, 1.18], [M2, 0.24, 1.75, 1.3], [M3, 0.18, -2.3, 1.05], [M1, 0.4, -2.2, 2.1], [M2, 0.3, 2.3, 2.9], [M3, 0.22, -1.7, 3.0]]
    .map(([b, h, x, y], i) => platta(b, h, x, y, -4.1 - 0.004 * i));
  // gräsmattan
  { const t = tex(krit(2048, 1600, ['#6CC04A', '#8ED46A', '#56A83A'])); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(18 / 3.2, 9 / 2.5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.2); g.receiveShadow = true; scen.add(g); }
  // två rader kullar, långa mjuka linjer (093)
  [[['#93CB7E', '#A6D892', '#80BC6B'], -3.2, 0.78, 6.4, 0.2, 0.05, 0.3], [['#7CC25E', '#91CF75', '#6AB24D'], -2.5, 0.5, 5.0, -0.12, 0.04, 0.1]].forEach(([farg, z, hojd, rutaB, a, b, dx]) => {
    const W = 2048, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
    const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
    x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.018 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
    const t = tex(q); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = 24 / rutaB; t.offset.x = dx;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(24, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.02, z); scen.add(m); });
  // träden: två bakom banan som förut, och två längre ut som fyller kanterna
  const TRAD = [[T1, 0.62, -1.1, -0.32], [T2, 0.56, 2.0, -0.45], [T3, 0.7, -2.35, -0.9], [T1, 0.66, 2.5, -1.0]].map(([b, h, x, z]) => kort(b, h, x, z));
  return { HIMMEL, SOL, MOLN, TRAD };
}
