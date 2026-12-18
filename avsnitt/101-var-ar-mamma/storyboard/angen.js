// 101: Ormbunksängen till animatiken (grind 5). En nedbantad kopia av 099:s dinodal (../../099-dinon-och-agget-i-boken/scener/boken/dalen.js):
// himlen, solen och molnen, Vattenfallsberget långt borta (lila, vitt vattenfall, i en sänka mellan kullarna), två rader mjuka kullar,
// kottepalmer längst bak och ett fält av höga ormbunkar runt dinon, med en trampad stig och mammas fotspår mot berget.
// Scenen (grind 6) byggs i fframes; det här är bara stillbilderna.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { lad, bild, mat, djup } from '/produktion/three-rum/popupbok/uppslag.js';

const PI = Math.PI, P = '/produktion/three-rum/popupbok/bilder/', KRAM = '#FFFDF6';
const krit = (w, h, f, n = 0.6) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
function kanta(c, r) { const u = duk(c.width, c.height), x = u.getContext('2d'); for (let i = 0; i < 28; i++) x.drawImage(c, r * Math.cos(i / 28 * 2 * PI), r * Math.sin(i / 28 * 2 * PI));
  x.globalCompositeOperation = 'source-in'; x.fillStyle = KRAM; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'source-over'; x.drawImage(c, 0, 0); return u; }
function form(w, h, farg, rita, ovan, kant = 10) { const c = duk(w, h), x = c.getContext('2d'); rita(x); x.globalCompositeOperation = 'source-in'; x.drawImage(krit(w, h, farg), 0, 0);
  if (ovan) { x.globalCompositeOperation = 'source-atop'; ovan(x); } return kant ? kanta(c, kant) : c; }

// stigen: från dinon (STIG[0]) genom ormbunkarna mot berget. Ormbunkarna står inte på den
export const STIG = [[0.12, 0.22], [0.3, -0.25], [0.55, -0.75], [0.85, -1.3], [1.15, -1.9]];
export const BERG = { x: 1.25, z: -4.9 };
const narStig = (x, z, r) => { for (let i = 1; i < STIG.length; i++) { const [a, b] = STIG[i - 1], [c, d] = STIG[i], dx = c - a, dz = d - b, k = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz)));
  if (Math.hypot(x - a - k * dx, z - b - k * dz) < r) return true; } return false; };

export async function angen(scen, kort) {
  scen.background = new THREE.Color('#8FD6DE');
  const basic = (map, o = {}) => new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, ...o });
  const platta = (map, h, x, y, z, M = basic(map)) => { const g = new THREE.PlaneGeometry(h * map.image.width / map.image.height, h); g.translate(0, h / 2, 0); const m = new THREE.Mesh(g, M); m.customDepthMaterial = djup(map); m.position.set(x, SIDA + y, z); scen.add(m); return m; };

  // ---- himlen (som 099) ----
  const HIMMEL = new THREE.Mesh(new THREE.PlaneGeometry(40, 18), new THREE.ShaderMaterial({ depthWrite: false,
    vertexShader: 'varying vec2 p; void main() { vec4 w = modelMatrix * vec4(position, 1.0); p = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec2 p; vec3 c(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
      void main() { float y = p.y; vec3 k = mix(c(236., 246., 220.), c(214., 240., 232.), smoothstep(0.2, 1.1, y)); k = mix(k, c(158., 224., 222.), smoothstep(0.9, 2.1, y)); k = mix(k, c(52., 164., 208.), smoothstep(1.9, 4.6, y));
      k = mix(k, c(255., 246., 214.), 0.6 * exp(-1.1 * dot(p - vec2(-1.75, 2.1), p - vec2(-1.75, 2.1)))); gl_FragColor = vec4(k, 1.0); }` }));
  HIMMEL.position.set(0, 6, -5.4); scen.add(HIMMEL);
  const [SOLB, M1, M2, M3] = await Promise.all(['sol-bok', 'moln-stor', 'moln-mellan', 'moln-liten'].map(n => lad(P + n + '.png')));
  const MOLN = [[M1, 0.34, -2.9, 2.2], [M2, 0.26, 0.2, 2.45], [M3, 0.2, 2.9, 1.7]].map(([b, h, x, y], i) => platta(b, h, x, y, -5.1 - 0.004 * i));

  // ---- Vattenfallsberget: en lila, rund topp med ett vitt vattenfall, långt borta ----
  { const W = 1400, H = 1000, berg = x => { x.beginPath(); x.moveTo(20, H); x.bezierCurveTo(360, 900, 520, 330, 640, 140); x.quadraticCurveTo(700, 80, 760, 140); x.bezierCurveTo(880, 330, 1040, 900, W - 20, H); x.closePath(); x.fill(); };
    const c = form(W, H, ['#A58BD0', '#B59EDB', '#9478C4'], berg, x => {
      x.fillStyle = 'rgba(132,106,186,0.5)'; x.beginPath(); x.moveTo(760, 140); x.bezierCurveTo(880, 330, 1040, 900, W, H); x.lineTo(900, H); x.bezierCurveTo(840, 600, 760, 380, 730, 160); x.fill();
      x.strokeStyle = '#FFFFFF'; x.lineCap = 'round'; x.lineWidth = 46; x.beginPath(); x.moveTo(690, 190); x.bezierCurveTo(700, 420, 660, 640, 680, H); x.stroke();
      const g = x.createLinearGradient(0, 500, 0, H); g.addColorStop(0, 'rgba(236,246,220,0)'); g.addColorStop(1, 'rgba(236,246,220,0.6)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }, 11);
    platta(tex(c), 1.35, BERG.x, -0.05, BERG.z); }

  // ---- kullarna: två rader, sänkan där berget syns ----
  const kullar = (farg, h, z, sank, fas) => { const W = 2600, H = 420, c = form(W, H, farg, x => { x.beginPath(); x.moveTo(0, H);
      for (let u = 0; u <= W; u += 20) { const k = u / W, d = Math.exp(-(((k - sank) / 0.07) ** 2)); x.lineTo(u, 120 + 50 * Math.sin(k * 7 + fas) ** 2 + 230 * d); } x.lineTo(W, H); x.closePath(); x.fill(); }, null, 8);
    platta(tex(c), h, 0, -0.02, z); };
  kullar(['#9CCB86', '#AAD593', '#8DBE78'], 0.9, -4.1, 0.5 + BERG.x / 18 * 2.2, 0.6);
  kullar(['#6FB26A', '#7FBE78', '#62A45E'], 0.72, -3.5, 0.5 + BERG.x / 18 * 2.6, 2.0);

  // ---- marken: ormbunksgrön, ingen gräsmatta ----
  { const t = tex(krit(2048, 1600, ['#6DAE5E', '#7CBB6B', '#60A052'])); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(18 / 3.2, 11 / 2.5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(18, 11), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.2); g.receiveShadow = true; scen.add(g); }

  // ---- stigen: nedtrampad, ljusare, och mammas och syskonens fotspår (tre runda tår) ----
  { const kurva = new THREE.CatmullRomCurve3(STIG.map(([x, z]) => new THREE.Vector3(x, 0, z))), pts = kurva.getPoints(60);
    const M = new THREE.MeshLambertMaterial({ color: '#B9DB8E' }); for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = a.distanceTo(b);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.22, l * 1.4), M); m.rotation.set(-PI / 2, 0, -Math.atan2(b.x - a.x, -(b.z - a.z))); m.position.set((a.x + b.x) / 2, SIDA + 0.0004, (a.z + b.z) / 2); m.receiveShadow = true; scen.add(m); }
    const SPAR = await lad('/assets/rekvisita/fotspar-dino/cut/fotspar-dino.png'), SM = new THREE.MeshBasicMaterial({ map: SPAR, transparent: true, opacity: 0.85, depthWrite: false });
    var SPAREN = [];
    for (let i = 0; i < 13; i++) { const k = 0.06 + i / 13 * 0.94, p = kurva.getPointAt(k), q = kurva.getTangentAt(k), a = Math.atan2(q.x, -q.z), stor = i % 2 === 0, s = stor ? 0.1 : 0.06;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * SPAR.image.height / SPAR.image.width), SM); m.rotation.set(-PI / 2, 0, -a);
      m.position.set(p.x + (stor ? -0.035 : 0.04) * Math.cos(a), SIDA + 0.0008, p.z + (stor ? -0.035 : 0.04) * Math.sin(a)); m.renderOrder = 1; scen.add(m); SPAREN.push(m); } }

  // ---- växterna: kottepalmer längst bak, ormbunkar överallt utom på stigen ----
  const BLAD = await (async () => { const i = await bild('/assets/rekvisita/palmblad-abc/cut/palmblad-abc.png'), c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), a = d.data; for (let k = 0; k < a.length; k += 4) if (Math.min(a[k], a[k + 2]) > 165) a[k + 3] = 0; x.putImageData(d, 0, 0); return c; })();
  const KX = 519, KY = 612, SOLFJ = (() => { const c = duk(1040, 830), x = c.getContext('2d'); x.drawImage(BLAD, 0, 0); x.clearRect(490, 640, 60, 200); return c; })();
  // kottepalmen: kort, tjock, rutig stam och en krona av blad
  function kottepalm(ton) { const W = 1300, H = 1300, c = duk(W, H), x = c.getContext('2d'), tx = W / 2, ty = 620;
    for (let i = 0; i <= 7; i++) { const v = H - 30 - i * 80, r = 120 - 6 * i; x.fillStyle = i % 2 ? '#A9764B' : '#BB875A'; x.beginPath(); x.roundRect(tx - r, v - 70, 2 * r, 110, 40); x.fill(); }
    for (const [a, s, m] of [[-110, 0.6, 0.8], [110, 0.6, 0.8], [-62, 0.7, 0.88], [62, 0.7, 0.88], [-25, 0.74, 0.96], [25, 0.74, 0.96], [0, 0.7, 1.04]]) { x.save(); x.translate(tx, ty); x.rotate(a * PI / 180); x.filter = `${ton} brightness(${m})`; x.scale(s, s); x.drawImage(SOLFJ, -KX, -KY - 110); x.restore(); }
    return tex(kanta(c, 11)); }
  function ormbunke(farger, n = 7) { const W = 1300, H = 900, c = duk(W, H), x = c.getContext('2d'); x.lineCap = 'round';
    const ordn = [...Array(n).keys()].sort((p, q) => Math.abs(q - (n - 1) / 2) - Math.abs(p - (n - 1) / 2));
    for (const i of ordn) { const k = (i / (n - 1) - 0.5) * 2, f = farger[i % farger.length], X = t => W / 2 + k * 560 * t, Y = t => H - 12 - (820 - 250 * Math.abs(k)) * t + (90 + 420 * Math.abs(k)) * t * t * 0.95;
      x.strokeStyle = x.fillStyle = f; x.lineWidth = 15; x.beginPath(); for (let t = 0; t <= 1; t += 0.05) x.lineTo(X(t), Y(t)); x.stroke();
      for (let j = 3; j <= 17; j++) { const t = j / 17, a = Math.atan2(Y(t) - Y(t - 0.03), X(t) - X(t - 0.03)), l = 88 * Math.sin(PI * (0.16 + 0.8 * t)) + 14; for (const s of [-1, 1]) { x.save(); x.translate(X(t), Y(t)); x.rotate(a + s * 1.05); x.beginPath(); x.ellipse(l * 0.55, 0, l * 0.6, 17, 0, 0, 7); x.fill(); x.restore(); } }
      x.strokeStyle = 'rgba(255,255,255,0.28)'; x.lineWidth = 5; x.beginPath(); for (let t = 0.1; t <= 0.95; t += 0.05) x.lineTo(X(t), Y(t)); x.stroke(); }
    return tex(kanta(c, 10)); }
  const KP = [kottepalm('hue-rotate(0deg)'), kottepalm('hue-rotate(28deg) saturate(0.85)')];
  const O = [ormbunke(['#2E9E78', '#3DB187', '#278A68']), ormbunke(['#4FA84A', '#62B85A', '#43963F'], 8), ormbunke(['#3A9A5C', '#4BAD6C', '#2F8A50'], 6)];
  const VAXT = [];
  for (const [x, z, h, i] of [[-2.6, -2.7, 1.0, 0], [-1.6, -2.9, 0.85, 1], [-0.6, -3.0, 0.9, 0], [2.4, -2.6, 1.05, 1], [3.2, -2.9, 0.9, 0], [-3.2, -2.2, 0.95, 1]]) VAXT.push(kort(KP[i], h, x, z));
  // ormbunksfältet: rader bakifrån och fram, lite slump, högre än dinon (0,24). Inte på stigen och inte där figurerna står (FRI)
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const FRI = [[0.12, 0.32, 0.15], [0.48, 0.3, 0.17], [-0.3, 0.34, 0.17]];   // [x, z, radie]: dinon, triceratopsen, stenen (LAGE i rader.mjs)
  for (let z = -2.4; z <= 0.55; z += 0.16) for (let x = -3.2; x <= 3.4; x += 0.2) {
    const xx = x + (r() - 0.5) * 0.14, zz = z + (r() - 0.5) * 0.1;
    if (narStig(xx, zz, 0.25) || FRI.some(([a, b, q]) => Math.hypot(xx - a, zz - b) < q) || (zz > 0.42 && Math.abs(xx) < 1.4)) continue;
    VAXT.push(kort(O[Math.floor(r() * 3)], 0.33 + r() * 0.14, xx, zz, { flik: false }));
  }
  // gungar lite i stillbilderna (t ändras per bild)
  const x0 = new Map(MOLN.map(m => [m, m.position.x]));
  function lev(t) { MOLN.forEach((m, i) => m.position.x = x0.get(m) + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * i) + 2 * i)); VAXT.forEach((k, i) => k.m.rotation.z = 0.02 * Math.sin(t * 0.9 + i * 1.3)); }
  return { VAXT, SPAREN, lev };
}
