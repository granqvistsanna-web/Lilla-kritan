// 101: Ormbunksängen till animatiken (grind 5). En nedbantad kopia av 099:s dinodal (../../099-dinon-och-agget-i-boken/scener/boken/dalen.js):
// himlen, solen och molnen, Vattenfallsberget långt borta (lila, vitt vattenfall, i en sänka mellan kullarna), två rader mjuka kullar,
// kottepalmer längst bak och ett fält av höga ormbunkar runt dinon, med en trampad stig och mammas fotspår mot berget.
// Scenen (grind 6) byggs i fframes; det här är bara stillbilderna.
import * as THREE from 'three';
import { duk, kritYta, tex, ton, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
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

export async function angen(scen, kort, { falt = 'ormbunke' } = {}) {
  const NY = falt !== 'ormbunke', LAGER = falt === 'lager', SALV = falt === 'salvia' || LAGER;   // lager: gräset ur Sannas långa Flow-band (19/12), i salvians färger   // salvia: Sannas referens 5 (19/12), salvia och teal på krämvitt papper
  scen.background = new THREE.Color('#8FD6DE');
  const basic = (map, o = {}) => new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, ...o });
  const platta = (map, h, x, y, z, M = basic(map)) => { const g = new THREE.PlaneGeometry(h * map.image.width / map.image.height, h); g.translate(0, h / 2, 0); const m = new THREE.Mesh(g, M); m.customDepthMaterial = djup(map); m.position.set(x, SIDA + y, z); scen.add(m); return m; };

  // stigen i gräset: en mjuk, nedtrampad gång i en enda bild, med liggande strån längs kanterna
  function STIGBILD() { const X0 = -0.25, Z0 = -2.3, BW = 1.75, BD = 2.9, PX = 600, c = duk(Math.round(BW * PX), Math.round(BD * PX)), x = c.getContext('2d');
    const pts = new THREE.CatmullRomCurve3(STIG.map(([a, b]) => new THREE.Vector3(a, 0, b))).getPoints(80).map(p => [(p.x - X0) * PX, (p.z - Z0) * PX]);
    const linje = (w, f, blur = 0) => { x.filter = blur ? `blur(${blur}px)` : 'none'; x.strokeStyle = f; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
    const [s1, s2, s3] = SALV ? ['rgba(90,140,110,0.45)', '#B9D3B4', '#D3E2C6'] : ['rgba(120,170,90,0.55)', '#C9DC92', '#DCE6A8']; linje(0.34 * PX, s1, 14); linje(0.26 * PX, s2, 8); linje(0.17 * PX, s3, 6); x.filter = 'none';
    let q = 5; const g = () => (q = (q * 16807) % 2147483647) / 2147483647;
    for (let i = 2; i < pts.length - 1; i++) for (const sd of [-1, 1]) { const [a, b] = pts[i], [c2, d] = pts[i + 1], an = Math.atan2(d - b, c2 - a), nx = -Math.sin(an) * sd, ny = Math.cos(an) * sd, o = 0.11 * PX + g() * 14;
      x.strokeStyle = SALV ? (g() < 0.5 ? '#7FAE8E' : '#93BC9F') : g() < 0.5 ? '#8DBE6C' : '#A2C978'; x.lineWidth = 7; x.beginPath(); x.moveTo(a + nx * o, b + ny * o); x.lineTo(a + nx * (o - 26) + Math.cos(an) * 40, b + ny * (o - 26) + Math.sin(an) * 40); x.stroke(); }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(BW, BD), new THREE.MeshLambertMaterial({ map: tex(c), transparent: true, depthWrite: false })); m.rotation.x = -PI / 2;
    m.position.set(X0 + BW / 2, SIDA + 0.0005, Z0 + BD / 2); m.receiveShadow = true; scen.add(m); }
  // ---- himlen (som 099) ----
  const HIMMEL = new THREE.Mesh(new THREE.PlaneGeometry(40, 18), new THREE.ShaderMaterial({ depthWrite: false, defines: SALV ? { KRAM: 1 } : NY ? { BLEK: 1 } : {},
    vertexShader: 'varying vec2 p; void main() { vec4 w = modelMatrix * vec4(position, 1.0); p = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec2 p; vec3 c(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
      void main() { float y = p.y; vec3 k = mix(c(236., 246., 220.), c(214., 240., 232.), smoothstep(0.2, 1.1, y)); k = mix(k, c(158., 224., 222.), smoothstep(0.9, 2.1, y)); k = mix(k, c(52., 164., 208.), smoothstep(1.9, 4.6, y));
      #ifdef BLEK
      k = mix(c(240., 246., 232.), c(214., 234., 244.), smoothstep(0.2, 1.4, y)); k = mix(k, c(170., 210., 236.), smoothstep(1.3, 4.6, y));
      #endif
      #ifdef KRAM
      k = mix(c(247., 241., 227.), c(242., 234., 216.), smoothstep(0.0, 4.0, y));
      #endif
      k = mix(k, c(255., 246., 214.), 0.6 * exp(-1.1 * dot(p - vec2(-1.75, 2.1), p - vec2(-1.75, 2.1)))); gl_FragColor = vec4(k, 1.0); }` }));
  HIMMEL.position.set(0, 6, -5.4); scen.add(HIMMEL);
  const [SOLB, M1, M2, M3] = await Promise.all(['sol-bok', 'moln-stor', 'moln-mellan', 'moln-liten'].map(n => lad(P + n + '.png')));
  if (SALV) { const c = duk(600, 600), x = c.getContext('2d'); x.fillStyle = '#F2C25A'; x.beginPath(); x.arc(300, 300, 270, 0, 7); x.fill(); platta(tex(c), 0.42, 2.2, 1.9, -5.2); }   // solen: en varm gul skiva
  else if (NY) platta(SOLB, 0.62, 2.3, 1.85, -5.2);   // den gula solen uppe till höger (referensen 19/12)
  const MOLN = [[M1, 0.34, -2.9, 2.2], [M2, 0.26, 0.2, 2.45], [M3, 0.2, 2.9, 1.7]].filter(() => !SALV).map(([b, h, x, y], i) => platta(b, h, x, y, -5.1 - 0.004 * i));

  // ---- Vattenfallsberget: en lila, rund topp med ett vitt vattenfall, långt borta ----
  { const W = 1400, H = 1000, berg = LAGER   // bandläget: ett lugnt, rundat berg som i referens 5
      ? x => { x.beginPath(); x.moveTo(0, H); x.bezierCurveTo(250, 760, 470, 300, 640, 210); x.quadraticCurveTo(700, 175, 760, 210); x.bezierCurveTo(930, 300, 1150, 760, W, H); x.closePath(); x.fill(); }
      : x => { x.beginPath(); x.moveTo(20, H); x.bezierCurveTo(360, 900, 520, 330, 640, 140); x.quadraticCurveTo(700, 80, 760, 140); x.bezierCurveTo(880, 330, 1040, 900, W - 20, H); x.closePath(); x.fill(); };
    const c = form(W, H, LAGER ? ['#6FA58C', '#79AD95', '#679D84'] : SALV ? ['#86B39B', '#90BBA4', '#7AA98F'] : ['#A58BD0', '#B59EDB', '#9478C4'], berg, x => {
      x.fillStyle = SALV ? 'rgba(70,125,100,0.4)' : 'rgba(132,106,186,0.5)'; x.beginPath(); x.moveTo(760, 140); x.bezierCurveTo(880, 330, 1040, 900, W, H); x.lineTo(900, H); x.bezierCurveTo(840, 600, 760, 380, 730, 160); x.fill();
      x.strokeStyle = SALV ? '#E4F4F4' : '#FFFFFF'; x.lineCap = 'round'; x.lineWidth = LAGER ? 60 : 46; x.beginPath(); x.moveTo(690, LAGER ? 260 : 190); x.bezierCurveTo(700, 420, 660, 640, 680, H); x.stroke();
      const g = x.createLinearGradient(0, 500, 0, H); g.addColorStop(0, 'rgba(236,246,220,0)'); g.addColorStop(1, 'rgba(236,246,220,0.6)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }, 11);
    platta(tex(c), 1.35, BERG.x, -0.05, BERG.z); }

  // ---- dammen under vattenfallet: blått vatten med vit kant och lite skum där fallet landar (bara i gräsängen) ----
  if (NY) { const W = 1600, H = 360, c = duk(W, H), x = c.getContext('2d'); x.fillStyle = SALV ? '#A9DCE6' : '#8FCFE6'; x.beginPath(); x.ellipse(W / 2, H * 0.62, W * 0.46, H * 0.3, 0, 0, 7); x.fill();
    x.fillStyle = '#B8E2F0'; x.beginPath(); x.ellipse(W / 2 - 120, H * 0.56, W * 0.22, H * 0.08, 0, 0, 7); x.fill();
    x.fillStyle = '#FFFFFF'; for (const [u, v, r0] of [[-40, 0.38, 46], [20, 0.36, 54], [70, 0.4, 40], [-90, 0.42, 34]]) { x.beginPath(); x.arc(W / 2 + u, H * v, r0, 0, 7); x.fill(); }
    platta(tex(kanta(c, 9)), LAGER ? 0.32 : 0.16, BERG.x - 0.02, -0.03, LAGER ? -3.3 : -3.85); }   // bandläget: framför den närmaste kullen, så att dammen syns
  // ---- kullarna: två rader, sänkan där berget syns ----
  const kullar = (farg, h, z, sank, fas) => { const N = LAGER ? 2 : 1, W = 2600 * N, H = 420; sank = 0.5 + (sank - 0.5) / N;   // bandläget: dubbelt så breda, ändarna syns aldrig
    const c = form(W, H, farg, x => { x.beginPath(); x.moveTo(0, H);
      for (let u = 0; u <= W; u += 20) { const k = u / W, d = Math.exp(-(((k - sank) / (0.07 / N)) ** 2)); x.lineTo(u, 120 + 50 * Math.sin(k * 7 * N + fas) ** 2 + 230 * d); } x.lineTo(W, H); x.closePath(); x.fill(); }, null, 8);
    platta(tex(c), h, 0, -0.02, z); };
  kullar(SALV ? ['#A9CCB1', '#B2D2B9', '#A0C4A8'] : ['#9CCB86', '#AAD593', '#8DBE78'], 0.9, -4.1, 0.5 + BERG.x / 18 * 2.2, 0.6);
  kullar(SALV ? ['#8DBA9C', '#97C2A5', '#82B092'] : ['#6FB26A', '#7FBE78', '#62A45E'], 0.72, -3.5, 0.5 + BERG.x / 18 * 2.6, 2.0);

  // ---- marken: ormbunksgrön, ingen gräsmatta ----
  { const t = tex(krit(2048, 1600, SALV ? ['#8FBC99', '#98C3A2', '#86B390'] : NY ? ['#A9CF68', '#B5D674', '#9DC65E'] : ['#6DAE5E', '#7CBB6B', '#60A052'])); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(18 / 3.2, 11 / 2.5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(18, 11), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.2); g.receiveShadow = true; scen.add(g); }

  // ---- stigen: nedtrampad, ljusare, och mammas och syskonens fotspår (tre runda tår) ----
  { const kurva = new THREE.CatmullRomCurve3(STIG.map(([x, z]) => new THREE.Vector3(x, 0, z))), pts = kurva.getPoints(60);
    const M = new THREE.MeshLambertMaterial({ color: '#B9DB8E' }); if (NY) STIGBILD(); else for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = a.distanceTo(b);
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
  // ---- gräsbanden: en rad i taget, en bit ur ett långt Flow-band (bilder/gras-lager-N.png), delad där stigen och figurerna står ----
  // Bandet är ett kort som står rakt mot kameran som allt annat, så inget går igenom en figur. Ändarna sänks mjukt, så att raden tunnas ut mot stigen.
  function blomma(x, bx, by, r, H) {   // vit blomma med gul mitt på en tunn stjälk
    x.strokeStyle = '#5E9F80'; x.lineWidth = r * 0.22; x.lineCap = 'round'; x.beginPath(); x.moveTo(bx + r * 0.3, H); x.quadraticCurveTo(bx - r * 0.4, (by + H) / 2, bx, by); x.stroke();
    x.fillStyle = KRAM; for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; x.beginPath(); x.ellipse(bx + Math.cos(a) * r * 0.62, by + Math.sin(a) * r * 0.62, r * 0.5, r * 0.36, a, 0, 7); x.fill(); }
    x.fillStyle = '#F2C25A'; x.beginPath(); x.arc(bx, by, r * 0.32, 0, 7); x.fill(); }
  async function band(FRI) {
    // Sannas två Flow-band (19/12, bilder/original/): breda blad nära och vid sidorna, kort gräs i mitten och långt bort. Lila bakgrund bortklippt
    const [BAND, KORT] = await Promise.all(['gras-breda', 'gras-kort'].map(n => bild(`/avsnitt/101-var-ar-mamma/storyboard/bilder/${n}.png`)));
    const B = ['saturate(1.75) hue-rotate(-6deg) brightness(0.93)', 'saturate(1.5) hue-rotate(-6deg) brightness(1)'].map(f => { const c = duk(BAND.width, BAND.height), x = c.getContext('2d'); x.filter = f; x.drawImage(BAND, 0, 0); return c; });
    const stigX = z => { let best = null, bd = 9; for (let i = 1; i < STIG.length; i++) { const [a, b] = STIG[i - 1], [c, d] = STIG[i]; if ((z - b) * (z - d) <= 0 && b !== d) { const x = a + (c - a) * (z - b) / (d - b); return x; } } return null; };
    let q = 3; const g = () => (q = (q * 16807) % 2147483647) / 2147483647;
    FRAMBAND = [0, 1, 2, 3].map(v => { const W = 300 + v * 50, H = BAND.height, c = duk(W, H), cx = c.getContext('2d'); cx.drawImage(B[0], -(120 + v * 300), 0);   // blad framför figurerna: bitar ur de breda bladen
      cx.globalCompositeOperation = 'destination-in'; cx.beginPath(); cx.moveTo(0, H); cx.quadraticCurveTo(W * 0.05, H * 0.2, W * 0.35, 0); cx.lineTo(W * 0.65, 0); cx.quadraticCurveTo(W * 0.95, H * 0.2, W, H); cx.closePath(); cx.fill(); return tex(kanta(c, 8)); });   // krämvit kant även där biten är klippt
    BLADEN = FRAMBAND;
    // referens 5: kort gräs i rader långt bort och i mitten, öppen glänta runt figurerna, breda blad som ramar in närmast kameran
    const RADER = [[-3.0, 'k'], [-2.6, 'k'], [-2.2, 'k'], [-1.8, 'k'], [-1.4, 'k'], [-1.0, 'b'], [-0.65, 'b'], [-0.3, 'b'], [0.05, 'b'], [0.3, 'b'], [0.55, 'b']];
    for (const [z, typ] of RADER) {
      const k = (z + 1.0) / 1.55, kort_ = typ === 'k', d = kort_ ? 2 : k > 0.5 ? 0 : 1, img = kort_ ? KORT : B[d], h = (kort_ ? 0.13 + (z + 3) * 0.03 : 0.38 + k * k * 0.5) * (0.9 + g() * 0.2), ppm = img.height / h;
      const ute = [], sx = stigX(z) ?? STIG[0][0], o = kort_ ? 0.12 : 0.32 + k * 0.4; ute.push([sx - o, sx + o]);   // stigen genom det korta gräset, gläntan växer mot kameran
      for (const [a, b, r0] of FRI) { if (Math.abs(z - b) < r0) { const w = Math.sqrt(r0 * r0 - (z - b) ** 2); ute.push([a - w, a + w]); } if (z > b && z < b + 0.8) ute.push([a - r0 - 0.06, a + r0 + 0.06]); }
      if (z > 0.42) ute.push([0.3 - 1.3, 0.3 + 1.3]);
      ute.sort((p, o) => p[0] - o[0]); let x = -3.3; const bitar = [];
      for (const [a, b] of [...ute, [3.5, 3.5]]) { if (a - x > 0.12) bitar.push([x, a]); x = Math.max(x, b); }
      for (const [x0, x1] of bitar) {
        const W = Math.round((x1 - x0) * ppm), c = duk(W, img.height), cx = c.getContext('2d'), start = Math.floor(g() * img.width);
        for (let u = -start, k = 0; u < W; u += img.width, k++) { cx.save(); if (k % 2) { cx.translate(u + img.width, 0); cx.scale(-1, 1); cx.drawImage(img, 0, 0); } else cx.drawImage(img, u, 0); cx.restore(); }   // speglad upprepning: inga skarvar
        cx.globalCompositeOperation = 'destination-in'; const E = Math.min(W * 0.3, 0.22 * ppm), H = img.height; cx.beginPath(); cx.moveTo(0, H);   // ändarna sänks mjukt
        cx.quadraticCurveTo(E * 0.3, H * 0.35, E, 0); cx.lineTo(W - E, 0); cx.quadraticCurveTo(W - E * 0.3, H * 0.35, W, H); cx.closePath(); cx.fill();
        cx.globalCompositeOperation = 'source-over';
        if (!kort_) for (let n = Math.floor(W / H * 0.5 * g()); n > 0; n--) blomma(cx, g() * W, H * (0.4 + g() * 0.25), H * 0.07, H);   // några små vita blommor (referens 5)
        VAXT.push(kort(tex(kort_ ? c : kanta(c, 8)), h, (x0 + x1) / 2, z, { flik: false }));
      }
    }
  }
  // ---- högt gräs: tuvor av mjuka, avsmalnande strån i några få toner, vit kant bara runt ytterkonturen ----
  // kritan i bladet: streck längs bladets riktning, ljusa och mörka, och en mörkare kritkant innanför kanten (Sanna 19/12: "slightly curved crayon")
  function kritBlad(x, form, f, M, w, g) { x.save(); x.clip(form);
    for (let j = 0; j < 90; j++) { const k = Math.floor(g() * (M.length - 3)), [a, b] = M[k], [c2, d] = M[k + 2], an = Math.atan2(d - b, c2 - a), o = (g() - 0.5) * w * 0.9, nx = -Math.sin(an) * o, ny = Math.cos(an) * o, l = 40 + g() * 70;
      x.strokeStyle = g() < 0.55 ? ton(f, 0.09) : ton(f, -0.08); x.globalAlpha = 0.25 + g() * 0.3; x.lineWidth = 4 + g() * 6; x.lineCap = 'round';
      x.beginPath(); x.moveTo(a + nx, b + ny); x.quadraticCurveTo(a + nx + Math.cos(an) * l * 0.5 + 6, b + ny + Math.sin(an) * l * 0.5, a + nx + Math.cos(an) * l, b + ny + Math.sin(an) * l); x.stroke(); }
    x.globalAlpha = 0.6; x.strokeStyle = ton(f, -0.13); x.lineWidth = 9; x.stroke(form); x.restore(); }
  function gras(farger, fro, vippor = false, blommor = false, lag = false, kant = true) { const W = 1100, H = 1100, c = duk(W, H), x = c.getContext('2d');
    let q = fro * 7919; const g = () => (q = (q * 16807) % 2147483647) / 2147483647;
    // breda band som växer ur en smal rot, böjer sig utåt och hänger med spetsen (Sannas referenser 2026-12-19)
    const n = lag ? 8 : 6, stran = [...Array(n)].map(() => { const sd = g() < 0.5 ? -1 : 1, u = g(); return { b: W / 2 + sd * u * (lag ? 260 : 120), sd, a: sd * (0.03 + u * 0.18), h: H * (lag ? 0.5 + g() * 0.45 : 0.6 + g() * 0.37), bo: sd * (0.14 + g() * 0.3), dr: g() < 0.45 ? 0.08 + g() * 0.16 : 0.02, w: lag ? 110 + g() * 50 : 150 + g() * 60 }; });
    stran.sort((p, o) => o.h - p.h);   // de längsta bakom
    const spets = [];
    stran.forEach((st, i) => { const f = farger[Math.min(farger.length - 1, Math.floor(i / n * farger.length))];
      const P = t => [st.b + Math.sin(st.a) * st.h * t + st.bo * st.h * 0.45 * t * t, H - 4 - st.h * t + st.dr * st.h * t ** 3];
      const L = [], R = [], M = []; for (let k = 0; k <= 30; k++) { const t = k / 30, [px, py] = P(t), [qx, qy] = P(Math.min(1, t + 0.02)), an = Math.atan2(qy - py, qx - px) + Math.PI / 2, w = st.w * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.85))) * Math.sqrt(Math.max(0, 1 - t ** 6)) * (1 - 0.3 * t) / 2;
        L.push([px + Math.cos(an) * w, py + Math.sin(an) * w]); R.push([px - Math.cos(an) * w, py - Math.sin(an) * w]); M.push([px, py]); }
      const form = new Path2D(); L.forEach(([a, b], k) => k ? form.lineTo(a, b) : form.moveTo(a, b)); R.reverse().forEach(([a, b]) => form.lineTo(a, b)); form.closePath();
      if (kant) { x.strokeStyle = KRAM; x.lineWidth = 18; x.lineJoin = 'round'; x.stroke(form); }   // vit klistermärkeskant runt varje blad
      x.fillStyle = f; x.fill(form); if (!SALV) kritBlad(x, form, f, M, st.w, g);   // salvia: platta blad, kornet ligger jämnt över bilden
      x.strokeStyle = 'rgba(255,255,210,0.22)'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); M.slice(4, 26).forEach(([a, b], k) => k ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke();   // ljus mittnerv
      spets.push(P(1)); });
    if (vippor) for (const k of [0]) { const [px, py] = spets[k], v = 0.25 * (g() - 0.5);   // vippor: mjuka, krämgula ax ovanpå de längsta stråna
      x.strokeStyle = '#A99A55'; x.lineWidth = 6; x.beginPath(); x.moveTo(px, py + 30); x.lineTo(px + v * 60, py - 50); x.stroke();
      for (let j = 0; j < 8; j++) { const t = j / 7, cx = px + v * 60 + v * 140 * t, cy = py - 50 - 150 * t, rr = 26 * Math.sin(Math.PI * (0.15 + 0.8 * t)) + 7;
        x.fillStyle = j % 2 ? '#F5E6B0' : '#EBCF84'; x.beginPath(); x.ellipse(cx, cy, rr * 0.75, rr, v, 0, 7); x.fill(); } }
    if (blommor) { const px = W / 2 + (g() - 0.5) * 380, py = H * (0.42 + g() * 0.2), lila = !SALV;   // rosa blomma med gul mitt (referensen 19/12)   // en blomma: lila stjärna med gul mitt, eller en liten vit
      x.strokeStyle = '#4C9A48'; x.lineWidth = 9; x.beginPath(); x.moveTo(px, H); x.quadraticCurveTo(px + 30, (H + py) / 2, px, py); x.stroke();
      const r0 = lila ? 64 : 30, fa = lila ? '#F29AA0' : '#FFFBF0';
      for (let k = 0; k < (lila ? 5 : 6); k++) { const a = k / (lila ? 5 : 6) * 2 * PI - PI / 2; x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = fa; x.beginPath(); x.ellipse(r0 * 0.55, 0, r0 * 0.55, r0 * (lila ? 0.4 : 0.3), 0, 0, 7); x.fill();
        if (lila) { x.fillStyle = 'rgba(214,92,110,0.35)'; x.beginPath(); x.ellipse(r0 * 0.45, 0, r0 * 0.3, r0 * 0.07, 0, 0, 7); x.fill(); } x.restore(); }
      x.fillStyle = '#F4C542'; x.beginPath(); x.arc(px, py, lila ? 15 : 11, 0, 7); x.fill(); }
    // mjukt djup: mörkare nere vid roten, solljus på topparna (inte platt, inget korn)
    x.globalCompositeOperation = 'source-atop'; const gr = x.createLinearGradient(0, H, 0, 0); gr.addColorStop(0, 'rgba(24,80,50,0.45)'); gr.addColorStop(0.4, 'rgba(24,80,50,0)'); gr.addColorStop(0.75, 'rgba(255,250,200,0)'); gr.addColorStop(1, 'rgba(255,250,200,0.22)'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'source-over'; return tex(kanta(c, 7)); }
  // ---- fräken: raka, ledade stjälkar med kransar av smala grenar och en liten kotte i toppen (en ormbunksväxt från dinosauriernas tid) ----
  function fraken(farger, fro) { const W = 800, H = 1100, c = duk(W, H), x = c.getContext('2d'); x.lineCap = 'round';
    let q = fro * 4271; const g = () => (q = (q * 16807) % 2147483647) / 2147483647;
    const n = 7, st = [...Array(n)].map(() => ({ b: W / 2 + (g() - 0.5) * 380, a: (g() - 0.5) * 0.22, h: H * (0.6 + g() * 0.36), kotte: g() < 0.45 })).sort((p, o) => o.h - p.h);
    st.forEach((s0, i) => { const f = farger[Math.min(farger.length - 1, Math.floor(i / n * farger.length))], P = t => [s0.b + Math.sin(s0.a) * s0.h * t, H - 6 - s0.h * t];
      const led = Math.round(s0.h / 95);
      for (let k = 1; k < led; k++) { const t = k / led, [px, py] = P(t), l = 120 * (1 - t) + 30;   // grenkransen
        x.strokeStyle = f; x.lineWidth = 7; for (const sd of [-1, 1]) for (const v of [0.55, 0.95]) { x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + sd * l * 0.6, py - l * v * 0.2, px + sd * l, py - l * v * 0.75); x.stroke(); } }
      const [x0, y0] = P(0), [x1, y1] = P(1), dx = (y1 - y0), dy = -(x1 - x0), dl = Math.hypot(dx, dy), ox = dx / dl * 13, oy = dy / dl * 13, form = new Path2D();
      form.moveTo(x0 + ox, y0 + oy); form.lineTo(x1 + ox * 0.7, y1 + oy * 0.7); form.arc(x1, y1, 9, 0, PI); form.lineTo(x0 - ox, y0 - oy); form.closePath();
      x.fillStyle = f; x.fill(form); kritBlad(x, form, f, [...Array(20)].map((_, k) => P(k / 19)), 26, g);
      for (let k = 1; k < led; k++) { const [px, py] = P(k / led); x.fillStyle = 'rgba(20,60,45,0.35)'; x.fillRect(px - 13, py - 3, 26, 6); x.fillStyle = 'rgba(255,255,230,0.35)'; x.fillRect(px - 10, py - 9, 20, 4); }
      if (s0.kotte) { const [px, py] = P(1); x.fillStyle = '#C9A66B'; x.beginPath(); x.ellipse(px, py - 22, 17, 36, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(120,80,40,0.35)'; for (let k = 0; k < 4; k++) x.fillRect(px - 14, py - 44 + k * 13, 28, 3); } });
    x.globalCompositeOperation = 'source-atop'; const gr = x.createLinearGradient(0, H, 0, 0); gr.addColorStop(0, 'rgba(18,70,58,0.4)'); gr.addColorStop(0.45, 'rgba(18,70,58,0)'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'source-over'; return tex(kanta(c, 9)); }
  // bandläget: palm som i referens 5, en lätt böjd stam och fem breda, platta blad med krämvit kant
  function palm(f, fro) { const W = 1300, H = 1500, c = duk(W, H), x = c.getContext('2d'); let q = fro; const g = () => (q = (q * 16807) % 2147483647) / 2147483647;
    const lut = (g() - 0.5) * 160, tx = W / 2 + lut, ty = 760;
    x.strokeStyle = '#8C7A5B'; x.lineWidth = 90; x.lineCap = 'round'; x.beginPath(); x.moveTo(W / 2, H - 10); x.quadraticCurveTo(W / 2 + lut * 0.2, (H + ty) / 2, tx, ty); x.stroke();
    for (const [a, l, k] of [[-150, 520, 0], [-30, 520, 0], [-115, 470, 1], [-65, 480, 1], [-90, 360, 2]]) { const r = a * PI / 180, ex = tx + Math.cos(r) * l, ey = ty + Math.sin(r) * l * 0.8 + (Math.abs(Math.cos(r)) * 200);
      const nx = -Math.sin(r), ny = Math.cos(r), w = 170; x.fillStyle = f[k]; x.beginPath(); x.moveTo(tx, ty);
      x.quadraticCurveTo((tx + ex) / 2 + nx * w * 1.4, (ty + ey) / 2 + ny * w * 1.4 - 60, ex, ey); x.quadraticCurveTo((tx + ex) / 2 - nx * w * 0.6, (ty + ey) / 2 - ny * w * 0.6 - 20, tx, ty); x.fill(); }
    return tex(kanta(c, 14)); }
  const KP = LAGER ? [palm(['#2E7A5E', '#3D8A68', '#4E9874'], 7), palm(['#3D8A68', '#4E9874', '#5E9F80'], 19)] : SALV ? [kottepalm('saturate(0.5) hue-rotate(28deg)'), kottepalm('saturate(0.45) hue-rotate(40deg) brightness(1.05)')] : [kottepalm('hue-rotate(0deg)'), kottepalm('hue-rotate(28deg) saturate(0.85)')];
  const O = [ormbunke(['#2E9E78', '#3DB187', '#278A68']), ormbunke(['#4FA84A', '#62B85A', '#43963F'], 8), ormbunke(['#3A9A5C', '#4BAD6C', '#2F8A50'], 6)];
  const VAXT = []; let BLADEN = null, FRAMBAND = null;
  for (const [x, z, h, i] of LAGER ? [[-2.5, -2.4, 1.5, 0], [2.7, -2.3, 1.6, 1], [-0.9, -3.0, 1.15, 1]] : [[-2.6, -2.7, 1.0, 0], [-1.6, -2.9, 0.85, 1], [-0.6, -3.0, 0.9, 0], [2.4, -2.6, 1.05, 1], [3.2, -2.9, 0.9, 0], [-3.2, -2.2, 0.95, 1]]) VAXT.push(kort(KP[i], h, x, z));
  // ormbunksfältet: rader bakifrån och fram, lite slump, högre än dinon (0,24). Inte på stigen och inte där figurerna står (FRI)
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const FRI = [[0.12, 0.32, 0.15], [0.48, 0.3, 0.17], [-0.3, 0.34, 0.17]];   // [x, z, radie]: dinon, triceratopsen, stenen (LAGE i rader.mjs)
  if (!NY) for (let z = -2.4; z <= 0.55; z += 0.16) for (let x = -3.2; x <= 3.4; x += 0.2) {
    const xx = x + (r() - 0.5) * 0.14, zz = z + (r() - 0.5) * 0.1;
    if (narStig(xx, zz, 0.25) || FRI.some(([a, b, q]) => Math.hypot(xx - a, zz - b) < q) || (zz > 0.42 && Math.abs(xx) < 1.4)) continue;
    VAXT.push(kort(O[Math.floor(r() * 3)], 0.33 + r() * 0.14, xx, zz, { flik: false }));
  }
  if (NY) {
    // tre djup: nära (mättat teal och grönt), mitten, långt bort (ljusare, gulare, mindre kontrast)
    const DJUP = falt === 'fraken'
      ? [[['#2C9A82', '#3FAE8E', '#5BB26A', '#7DBE5E'], ['#2A8A72', '#3C9E7E', '#55A868', '#8CC466'], ['#7CBF95', '#93C98C', '#A9D38A', '#BFDC96']]][0]
      : SALV ? [['#2E7A5E', '#3D8A68', '#4E9874', '#62A783'], ['#5E9F80', '#6DAB8B', '#7CB696', '#8BC0A0'], ['#93C2A4', '#9FC9AE', '#ABD0B7', '#B7D7C0']]
      : [['#4C9240', '#6BAD45', '#8EC250', '#AED364'], ['#5FA246', '#7DB94C', '#9CCB58', '#B9D96E'], ['#9CC96A', '#ADD274', '#BEDB7E', '#CCE28C']];
    const MED = falt === 'blommor' || SALV, T = [0, 1, 2].map(d => [0, 1, 2].map(v => falt === 'fraken' ? fraken(DJUP[d], 11 + 10 * d + v) : gras(DJUP[d], 31 + 10 * d + v, false, false, false, d === 0))), BL = gras(DJUP[0], 61, false, true), BL2 = gras(DJUP[0], 64, false, true);
    BLADEN = LAGER ? FRAMBAND : [...T[0], MED ? BL : T[0][0]];   // till blad framför figurerna (scen.js, s.gras)
    const LAG = [0, 1, 2].map(v => gras(DJUP[0].slice(1), 71 + v, false, false, true));
    const nara = (xx, zz) => FRI.some(([a, b, q]) => Math.hypot(xx - a, zz - b) < q || (Math.abs(xx - a) < q + 0.06 && zz > b && zz < b + 0.8));
    if (LAGER) await band(FRI);
    else for (let z = -2.4; z <= 0.55; z += 0.15) for (let x = -3.2; x <= 3.4; x += 0.2) {
      const xx = x + (r() - 0.5) * 0.12, zz = z + (r() - 0.5) * 0.08;
      if (narStig(xx, zz, 0.19) || nara(xx, zz) || (zz > 0.42 && Math.abs(xx - 0.3) < 1.3)) continue;
      const d = zz < -1.4 ? 2 : zz < -0.4 ? 1 : 0, h = 0.34 + r() * 0.13;
      // fräken: var femte en stor ormbunke, så att "stora, gröna ormbunkar" stämmer
      if (falt === 'fraken' && d < 2 && r() < 0.16) VAXT.push(kort(O[Math.floor(r() * 3)], h * 0.95, xx, zz, { flik: false }));
      else if (MED && d === 0 && r() < 0.09) VAXT.push(kort(r() < 0.5 ? BL : BL2, h, xx, zz, { flik: false }));   // några få blommor, bara nära
      else VAXT.push(kort(T[d][Math.floor(r() * 3)], h, xx, zz, { flik: false }));
    }
    // förgrunden: låga tuvor ute i kanterna, så att bilden får en ram men figurerna syns
    if (!LAGER) for (let z = 0.4; z <= 0.8; z += 0.13) for (let xx0 = -2.4; xx0 <= 2.8; xx0 += 0.3) { if (r() < 0.35) continue; const xx = xx0 + (r() - 0.5) * 0.1, zz = z + (r() - 0.5) * 0.05;   // lågt gräs i förgrunden (under dinons midja, så att figurerna syns)
      if (FRI.some(([a, b]) => Math.hypot(xx - a, zz - b) < 0.1)) continue; VAXT.push(kort(LAGER ? FRAMBAND[Math.floor(r() * 4)] : LAG[Math.floor(r() * 3)], (LAGER ? 0.09 : 0.06) + r() * 0.03, xx, zz, { flik: false })); }
    if (!LAGER) for (let i = 0; i < 26; i++) { const sid = i % 2 ? 1 : -1, xx = sid > 0 ? 1.55 + r() * 1.6 : -0.95 - r() * 1.8, zz = 0.62 + r() * 0.5;
      VAXT.push(kort(LAGER ? FRAMBAND[Math.floor(r() * 4)] : T[0][Math.floor(r() * 3)], LAGER ? 0.4 + r() * 0.25 : 0.2 + r() * 0.12, xx, zz, { flik: false })); }   // bandläget: stora mörka blad som ramar in (referens 5)
  }
  // gungar lite i stillbilderna (t ändras per bild)
  const x0 = new Map(MOLN.map(m => [m, m.position.x]));
  function lev(t) { MOLN.forEach((m, i) => m.position.x = x0.get(m) + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * i) + 2 * i)); VAXT.forEach((k, i) => k.m.rotation.z = 0.02 * Math.sin(t * 0.9 + i * 1.3)); }
  return { VAXT, SPAREN, lev, BLAD: NY ? BLADEN : null };
}
