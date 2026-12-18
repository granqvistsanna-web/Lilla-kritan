// 099: dinodalen, världen utan bok (Sanna 2026-12-17: "make more dino scene and not book", "style scene so its more visally stunning",
// "more dino themed"). Papper och krita som Kritans musik, allt ritat i kod utom palmbladet (palmblad-abc), solen och molnen.
// Bakifrån och fram: himlen (turkos till persika), vulkanen i dis, långhalsen långt borta, djungeln, klippan med vattenfallet, sjön som blir
// en å under bron, gräset med fotspår, palmer, ormbunkar, stora blad och fossilstenar. Används av storyboard/scen.js och (grind 6) boken.js.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { lad, bild, mat, urklipp, djup, skugga } from '/produktion/three-rum/popupbok/uppslag.js';

const PI = Math.PI, P = '/produktion/three-rum/popupbok/bilder/', KRAM = '#FFFDF6';
const krit = (w, h, f, n = 0.6) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const slump = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
// vit papperskant runt hela formen (r px)
function kanta(c, r) { const u = duk(c.width, c.height), x = u.getContext('2d'); for (let i = 0; i < 28; i++) x.drawImage(c, r * Math.cos(i / 28 * 2 * PI), r * Math.sin(i / 28 * 2 * PI));
  x.globalCompositeOperation = 'source-in'; x.fillStyle = KRAM; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'source-over'; x.drawImage(c, 0, 0); return u; }
// en form med krityta: rita(x) fyller formen, ovan(x) ritar detaljer inom den
function form(w, h, farg, rita, ovan, kant = 10) { const c = duk(w, h), x = c.getContext('2d'); rita(x); x.globalCompositeOperation = 'source-in'; x.drawImage(krit(w, h, farg), 0, 0);
  if (ovan) { x.globalCompositeOperation = 'source-atop'; ovan(x); } return kant ? kanta(c, kant) : c; }

// sjön: mitt och halv bredd längs z. Bred vid vattenfallet, smal vid bron (z 0,15), bredare igen mot kameran
const SJO = [[-2.62, 0.3, 0.62], [-2.2, 0.3, 1.25], [-1.6, 0.22, 1.3], [-1.0, 0.2, 0.92], [-0.5, 0.26, 0.42], [-0.1, 0.3, 0.23], [0.15, 0.3, 0.21], [0.45, 0.3, 0.23], [0.9, 0.22, 0.34], [1.6, 0.1, 0.55], [3.4, -0.1, 0.9]];
function sjoform(ut) { const k = s => new THREE.CatmullRomCurve3(SJO.map(([z, m, b]) => new THREE.Vector3(m + s * (b + ut), 0, z))).getPoints(90);
  return new THREE.Shape([...k(-1), ...k(1).reverse()].map(p => new THREE.Vector2(p.x, -p.z))); }

export async function dalen(scen, kort) {
  scen.background = new THREE.Color('#8FD6DE');
  const basic = (map, o = {}) => new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, ...o });
  const platta = (map, h, x, y, z, M = basic(map)) => { const g = new THREE.PlaneGeometry(h * map.image.width / map.image.height, h); g.translate(0, h / 2, 0); const m = new THREE.Mesh(g, M); m.customDepthMaterial = djup(map); m.position.set(x, SIDA + y, z); scen.add(m); return m; };

  // ---- himlen: turkos uppe, varm persika vid horisonten, ett mjukt sken runt solen ----
  const HIMMEL = new THREE.Mesh(new THREE.PlaneGeometry(40, 18), new THREE.ShaderMaterial({ depthWrite: false,
    vertexShader: 'varying vec2 p; void main() { vec4 w = modelMatrix * vec4(position, 1.0); p = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec2 p; vec3 c(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
      void main() { float y = p.y; vec3 k = mix(c(255., 214., 170.), c(255., 238., 205.), smoothstep(0.2, 1.1, y)); k = mix(k, c(158., 224., 222.), smoothstep(0.9, 2.1, y)); k = mix(k, c(52., 164., 208.), smoothstep(1.9, 4.6, y));
      k = mix(k, c(255., 246., 214.), 0.75 * exp(-1.1 * dot(p - vec2(-1.75, 2.1), p - vec2(-1.75, 2.1)))); gl_FragColor = vec4(k, 1.0); }` }));
  HIMMEL.position.set(0, 6, -5.4); HIMMEL.name = 'himlen'; scen.add(HIMMEL);
  const [SOLB, M1, M2, M3] = await Promise.all(['sol-bok', 'moln-stor', 'moln-mellan', 'moln-liten'].map(n => lad(P + n + '.png')));
  const SOL = platta(SOLB, 0.72, -1.75, 1.75, -5.2); SOL.name = 'solen';
  const MOLN = [[M1, 0.34, -2.9, 2.2], [M2, 0.26, 0.0, 2.35], [M3, 0.2, 2.9, 1.7], [M1, 0.4, 2.3, 3.2], [M2, 0.32, -2.2, 3.5]].map(([b, h, x, y], i) => platta(b, h, x, y, -5.1 - 0.004 * i));

  // ---- vulkanen: rund, snäll och i dis, glöd i toppen och en molnpuff ----
  { const W = 1800, H = 960, berg = x => { x.beginPath(); x.moveTo(20, H); x.bezierCurveTo(430, 880, 600, 520, 720, 150); x.quadraticCurveTo(900, 85, 1080, 150); x.bezierCurveTo(1200, 520, 1370, 880, W - 20, H); x.closePath(); x.fill(); };
    const c = form(W, H, ['#8E9BD8', '#A3AEE4', '#7C8ACB'], berg, x => {
      x.fillStyle = 'rgba(112,124,196,0.55)'; x.beginPath(); x.moveTo(1080, 120); x.bezierCurveTo(1200, 520, 1370, 880, W, H); x.lineTo(1180, H); x.bezierCurveTo(1120, 700, 1010, 480, 1000, 120); x.fill();
      x.fillStyle = '#FF9E6B'; x.beginPath(); x.moveTo(690, 60); x.lineTo(1110, 60); x.lineTo(1098, 215); x.quadraticCurveTo(1072, 330, 1040, 235); x.quadraticCurveTo(1005, 180, 985, 290); x.quadraticCurveTo(955, 470, 922, 300); x.quadraticCurveTo(895, 190, 860, 260); x.quadraticCurveTo(825, 390, 792, 255); x.quadraticCurveTo(760, 180, 700, 240); x.closePath(); x.fill();
      x.fillStyle = '#FFD08A'; x.beginPath(); x.ellipse(900, 142, 172, 34, 0, 0, 7); x.fill();
      const g = x.createLinearGradient(0, 420, 0, H); g.addColorStop(0, 'rgba(255,226,196,0)'); g.addColorStop(1, 'rgba(255,226,196,0.75)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }, 11);
    platta(tex(c), 2.0, 1.55, -0.05, -4.9); }
  const PUFF = [[M3, 0.18, 1.52, 1.92], [M2, 0.27, 1.68, 2.12]].map(([b, h, x, y], i) => platta(b, h, x, y, -4.86 + 0.01 * i));

  // ---- långhalsen: en stor snäll dinosaurie långt borta i diset. Ett mjukt böjt ark: halsen vajar, svansen gungar, han blinkar (Sanna 2026-12-17: "add subtle motion to big dino in the back") ----
  const LANG = (() => { const W = 1200, H = 1000;
    const rita = blund => form(W, H, ['#7CC7BC', '#93D5CB', '#69B5AB'], x => { x.beginPath(); x.moveTo(20, 800);
      x.bezierCurveTo(140, 790, 230, 640, 330, 560); x.bezierCurveTo(450, 470, 600, 470, 690, 540); x.bezierCurveTo(800, 560, 830, 380, 850, 210); x.bezierCurveTo(865, 70, 960, 40, 1040, 62); x.bezierCurveTo(1150, 92, 1165, 190, 1080, 208); x.bezierCurveTo(1020, 220, 985, 215, 968, 262);
      x.bezierCurveTo(945, 420, 930, 640, 830, 740); x.lineTo(830, H); x.lineTo(700, H); x.lineTo(690, 830); x.quadraticCurveTo(580, 860, 480, 835); x.lineTo(480, H); x.lineTo(350, H); x.lineTo(335, 760); x.bezierCurveTo(240, 800, 120, 850, 20, 800); x.closePath(); x.fill(); },
    x => { x.fillStyle = 'rgba(84,160,152,0.6)'; for (const [u, v, r] of [[430, 590, 34], [530, 555, 26], [610, 600, 30], [500, 660, 22], [860, 420, 18], [880, 330, 15]]) { x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); }
      x.strokeStyle = '#3F7F79'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); if (blund) { x.arc(1010, 104, 17, PI * 0.08, PI * 0.92); x.stroke(); } else { x.fillStyle = '#2F5F5B'; x.ellipse(1010, 112, 14, 19, 0, 0, 7); x.fill(); x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(1015, 105, 5, 0, 7); x.fill(); } x.beginPath(); x.arc(1078, 140, 34, PI * 0.25, PI * 0.75); x.stroke();
      x.fillStyle = 'rgba(244,150,140,0.5)'; x.beginPath(); x.arc(1015, 160, 19, 0, 7); x.fill(); }, 9);
    const T = [false, true].map(v => tex(rita(v))), h = 1.3, w = h * W / H, g = new THREE.PlaneGeometry(w, h, 36, 30); g.translate(0, h / 2, 0);
    const m = new THREE.Mesh(g, basic(T[0])); m.customDepthMaterial = djup(T[0]); m.position.set(-0.95, SIDA + 0.12, -3.5); m.name = 'långhalsen'; scen.add(m);
    const P0 = g.attributes.position.array.slice(), mj = k => (k = Math.min(1, Math.max(0, k)), k * k * (3 - 2 * k));
    const ror = t => { const a = g.attributes.position, hals = 0.05 * Math.sin(t * 0.7) + 0.02 * Math.sin(t * 0.31 + 1), nick = 0.018 * Math.sin(t * 1.4 + 0.6), sv = 0.035 * Math.sin(t * 0.9 + 2), and = 0.006 * Math.sin(t * 1.1);
      for (let i = 0; i < a.count; i++) { const x = P0[3 * i], y = P0[3 * i + 1], u = x / w + 0.5, v = y / h, k = mj((v - 0.42) / 0.6) * mj((u - 0.52) / 0.12), s = mj((0.3 - u) / 0.3), hu = mj((u - 0.74) / 0.16) * mj((v - 0.72) / 0.15);
        a.setXYZ(i, x + hals * k, y + nick * hu + sv * s + and * mj((v - 0.2) / 0.3) * (1 - k), 0); }
      a.needsUpdate = true; const bl = t % 4.7; m.material.map = T[+(bl > 4.5)]; };
    return Object.assign(m, { ror, blund: T[1] }); })();

  // ---- djungeln: två rader rundade trädkronor, den bortre i dis ----
  const krona = (farg, h, z, fas, dis) => { const W = 2048, H = 420, c = form(W, H, farg, x => { for (let i = -1; i < 17; i++) { const u = (i + 0.5) * W / 16, r = 95 + 45 * Math.sin(i * 2.4 + fas) ** 2; x.beginPath(); x.arc(u, 190 + 28 * Math.sin(i / 16 * 4 * PI + fas), r, 0, 7); x.fill(); } x.fillRect(0, 200, W, H); },
      x => { x.strokeStyle = 'rgba(255,255,255,0.16)'; x.lineWidth = 7; x.lineCap = 'round'; for (let i = 0; i < 26; i++) { const u = (i * 0.618 % 1) * W, v = 150 + (i * 0.37 % 1) * 170; x.beginPath(); x.arc(u, v, 34, PI * 1.15, PI * 1.8); x.stroke(); }
        if (dis) { const g = x.createLinearGradient(0, 120, 0, H); g.addColorStop(0, 'rgba(255,232,200,0)'); g.addColorStop(1, 'rgba(255,232,200,0.55)'); x.fillStyle = g; x.fillRect(0, 0, W, H); } }, 8);
    const t = tex(c); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = 18 / (h * W / H); const m = new THREE.Mesh(new THREE.PlaneGeometry(18, h), basic(t)); m.customDepthMaterial = djup(t); m.position.set(0, SIDA + h / 2 - 0.02, z); scen.add(m); return m; };
  krona(['#7CC5A2', '#8FD3B2', '#6BB793'], 0.72, -3.8, 0.4, true); krona(['#4BA67E', '#5DB88F', '#3C946D'], 0.62, -3.2, 2.1, false);

  // ---- klippan och vattenfallet ----
  const FX = 0.3, FB = 0.44, FH = 0.62;
  { const W = 2400, H = 560, pw = W / 5.2, mitt = W / 2 + (FX - 0.3) * pw, f = FB / 2 * pw;
    // ån uppe på kullen (Sanna 2026-12-17: "doesnt make sense that water fall from grass hill, should be water on top too"): smal vid krönet, bred vid fallets kant
    // mittlinjen slingrar sig från svackan i krönet (smal, långt bort) ner till fallets kant (bred, nära)
    const al = [...Array(41).keys()].map(i => { const k = i / 40; return [mitt + 22 * Math.sin(k * PI * 1.7) * (1 - k), 112 + k * 106, 8 + (f - 14) * k ** 1.5]; });
    const an = x => { x.beginPath(); al.forEach(([u, v, b]) => x.lineTo(u - b, v)); [...al].reverse().forEach(([u, v, b]) => x.lineTo(u + b, v)); x.closePath(); };
    const c = form(W, H, ['#3F9A6B', '#52AE7D', '#33875B'], x => { x.beginPath(); x.moveTo(12, H); x.bezierCurveTo(300, 500, 420, 420, 600, 380); x.bezierCurveTo(780, 330, 800, 172, 960, 158); x.bezierCurveTo(1060, 140, 1120, 92, 1172, 96); x.quadraticCurveTo(mitt, 108, 1228, 96); x.bezierCurveTo(1280, 92, 1340, 140, 1440, 158); x.bezierCurveTo(1600, 172, 1640, 340, 1820, 385); x.bezierCurveTo(1990, 425, 2110, 500, W - 12, H); x.closePath(); x.fill(); },
      x => { x.fillStyle = '#B58E74'; x.beginPath(); x.moveTo(mitt - f - 95, 250); x.quadraticCurveTo(mitt - f - 130, 400, mitt - f - 210, H); x.lineTo(mitt + f + 210, H); x.quadraticCurveTo(mitt + f + 130, 400, mitt + f + 95, 250); x.quadraticCurveTo(mitt, 205, mitt - f - 95, 250); x.fill();
        x.strokeStyle = 'rgba(134,94,72,0.6)'; x.lineWidth = 9; x.lineCap = 'round'; for (const s of [-1, 1]) for (const [u, v, l] of [[26, 310, 60], [45, 385, 70], [30, 455, 70], [110, 490, 70]]) { x.beginPath(); x.moveTo(mitt + s * (f + u), v); x.quadraticCurveTo(mitt + s * (f + u + l / 2), v + 18, mitt + s * (f + u + l), v - 4); x.stroke(); }
        x.lineJoin = 'round'; an(x); x.fillStyle = x.strokeStyle = '#F6DDA8'; x.lineWidth = 34; x.fill(); x.stroke(); x.fillStyle = x.strokeStyle = KRAM; x.lineWidth = 12; x.fill(); x.stroke(); }, 10);
    const t = tex(c), h = 5.2 * H / W; platta(t, h, FX, -0.06, -2.66, urklipp(t));
    // vattnet i ån: egen platta framför klippan, formen i alfa, vågorna glider fram mot fallet
    const ut = duk(W, H), ux = ut.getContext('2d'); ux.fillStyle = '#FFFFFF'; an(ux); ux.fill();
    const vc = krit(512, 512, ['#4CC0D6', '#66CEDF', '#3BB2CB'], 0.5), vx = vc.getContext('2d'); vx.lineCap = 'round'; vx.strokeStyle = 'rgba(255,255,255,0.7)'; vx.lineWidth = 7;
    for (let i = 0; i < 10; i++) { const u = (i * 0.618 % 1) * 440 + 36, v = (i * 0.41 % 1) * 470 + 20, l = 50 + 40 * (i * 0.29 % 1); vx.beginPath(); vx.moveTo(u - l / 2, v); vx.quadraticCurveTo(u, v - 12, u + l / 2, v); vx.stroke(); }
    const vt = tex(vc); vt.wrapS = vt.wrapT = THREE.RepeatWrapping; vt.repeat.set(5.2 / 0.16, h / 0.16);
    const am = new THREE.Mesh(new THREE.PlaneGeometry(5.2, h), new THREE.MeshBasicMaterial({ map: vt, alphaMap: new THREE.CanvasTexture(ut), alphaTest: 0.5 }));
    am.position.set(FX, SIDA - 0.06 + h / 2, -2.655); am.name = 'ån'; scen.add(am); var AN = vt; }
  // vattenfallet (Sanna 2026-12-17: "polish the waterfall"): en papperform med rundad kant där vattnet rullar över, sidorna svänger ut lite nedåt.
  // Grunden står still (krita, mörkare mot kanterna och foten), två lager strimmor faller i olika fart inuti formen, ljus kant överst.
  const FALL = (() => { const CW = 768, CH = 1024, fh = FH + 0.08, fw = fh * CW / CH, y0 = 0.03;
    const vag = x => { x.beginPath(); x.moveTo(70, 72); x.bezierCurveTo(230, 18, 538, 18, 698, 72); x.bezierCurveTo(714, 112, 708, 160, 700, 205);
      x.bezierCurveTo(712, 500, 732, 800, 750, CH); x.lineTo(18, CH); x.bezierCurveTo(36, 800, 56, 500, 68, 205); x.bezierCurveTo(60, 160, 54, 112, 70, 72); x.closePath(); };
    const grund = form(CW, CH, ['#A6E6F1', '#BEF0F7', '#8DD9E8'], x => { vag(x); x.fill(); }, x => {
      let g = x.createLinearGradient(0, 300, 0, CH); g.addColorStop(0, 'rgba(64,176,212,0)'); g.addColorStop(1, 'rgba(64,176,212,0.5)'); x.fillStyle = g; x.fillRect(0, 0, CW, CH);
      g = x.createLinearGradient(0, 0, CW, 0); for (const [k, a] of [[0, 0.42], [0.2, 0], [0.8, 0], [1, 0.42]]) g.addColorStop(k, `rgba(58,160,200,${a})`); x.fillStyle = g; x.fillRect(0, 0, CW, CH); }, 10);
    const ut = duk(CW, CH); { const x = ut.getContext('2d'); x.fillStyle = '#FFFFFF'; vag(x); x.fill(); }
    const ALFA = new THREE.CanvasTexture(ut);
    const strimmor = (n, farger, b0, b1, l0, l1, fro) => { const c = duk(CW, CH), x = c.getContext('2d'); let s = fro; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; x.lineCap = 'round';
      for (let i = 0; i < n; i++) { const u = 40 + r() * (CW - 80), v = r() * CH, l = l0 + r() * (l1 - l0), w = b0 + r() * (b1 - b0), bo = (r() - 0.5) * 14; x.strokeStyle = farger[i % farger.length];
        for (const d of [-CH, 0, CH]) { x.lineWidth = w; x.beginPath(); x.moveTo(u, v + d); x.quadraticCurveTo(u + bo, v + d + l / 2, u, v + d + l); x.stroke();
          x.lineWidth = w * 0.45; x.beginPath(); x.moveTo(u, v + d + l); x.lineTo(u + bo * 0.3, v + d + l * 1.45); x.stroke(); } }
      const t = tex(c); t.wrapT = THREE.RepeatWrapping; return t; };
    const kant = duk(CW, CH); { const x = kant.getContext('2d'); x.save(); vag(x); x.clip(); x.lineCap = 'round';
      x.fillStyle = 'rgba(255,255,255,0.92)'; x.beginPath(); x.moveTo(40, 80); x.bezierCurveTo(230, 22, 538, 22, 728, 80); x.lineTo(728, 118); x.bezierCurveTo(538, 72, 230, 72, 40, 118); x.fill();
      x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineWidth = 12; x.beginPath(); x.moveTo(90, 168); x.bezierCurveTo(260, 128, 508, 128, 678, 168); x.stroke();
      x.strokeStyle = 'rgba(70,170,206,0.35)'; x.lineWidth = 9; x.beginPath(); x.moveTo(110, 205); x.bezierCurveTo(270, 172, 498, 172, 658, 205); x.stroke(); x.restore(); }
    const plan = (map, z, M) => { const g = new THREE.PlaneGeometry(fw, fh); const m = new THREE.Mesh(g, M ?? new THREE.MeshBasicMaterial({ map, alphaMap: ALFA, transparent: true, depthWrite: false }));
      m.position.set(FX, SIDA + y0 + fh / 2, z); scen.add(m); return m; };
    plan(null, -2.606, basic(tex(grund))).name = 'fallet';
    const L = strimmor(34, ['rgba(70,172,210,0.55)', 'rgba(120,206,230,0.6)'], 14, 30, 180, 420, 11), S = strimmor(40, ['rgba(255,255,255,0.9)', 'rgba(232,250,253,0.85)', 'rgba(255,255,255,0.7)'], 10, 22, 120, 300, 29);
    Object.assign(plan(L, -2.602), { renderOrder: 1, name: 'fallet strimmor' }); Object.assign(plan(S, -2.599), { renderOrder: 2, name: 'fallet skum' });
    plan(null, -2.596, new THREE.MeshBasicMaterial({ map: tex(kant), transparent: true, depthWrite: false })).renderOrder = 3;
    return { L, S }; })();
  // skum och vattendimma vid foten
  const PRICK = (() => { const c = duk(256, 256), x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return tex(c); })();
  // skum vid foten: ett moln av vita bubblor i två rader som gungar var för sig
  const SKUM = [[-0.27, 0.03, 0.06], [-0.17, 0.05, 0.08], [-0.06, 0.035, 0.09], [0.05, 0.06, 0.095], [0.15, 0.035, 0.085], [0.26, 0.045, 0.065],
    [-0.22, 0.0, 0.07], [-0.08, 0.0, 0.075], [0.07, 0.0, 0.08], [0.21, 0.0, 0.07], [-0.12, 0.1, 0.055], [0.1, 0.11, 0.06]].map(([dx, y, r], i) => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 32), new THREE.MeshBasicMaterial({ color: ['#FFFFFF', '#E4F7FA', '#F3FCFD'][i % 3] }));
    m.position.set(FX + dx, SIDA + y, -2.585 + 0.0012 * (i < 6 ? 0 : 1) + 0.0004 * i); m.userData.y = m.position.y; scen.add(m); return m; });
  // stänk: små droppar som hoppar upp ur skummet och faller tillbaka
  const STANK = [...Array(10).keys()].map(i => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.011 + 0.006 * (i % 3), 16), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, depthWrite: false }));
    m.position.z = -2.578; m.renderOrder = 4; m.userData = { dx: (i / 9 - 0.5) * 0.5, vx: (i % 2 ? 1 : -1) * (0.05 + 0.03 * (i % 4)), vy: 0.32 + 0.08 * (i % 3), p: 1.1 + 0.13 * (i % 5), f: i * 0.37 }; scen.add(m); return m; });
  // ringar som glider ut över sjön från foten
  const RING = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.112, 64), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, depthWrite: false }));
    m.rotation.x = -PI / 2; m.position.set(FX, SIDA + 0.0026, -2.5); m.renderOrder = 2; scen.add(m); return m; });
  const DIMMA = [[-0.24, 0.12, 0.6], [0.24, 0.13, 0.65], [0, 0.18, 0.85]].map(([dx, y, s]) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: PRICK, transparent: true, depthWrite: false, opacity: 0.4 })); m.position.set(FX + dx, SIDA + y, -2.45); m.scale.set(s, s * 0.5, 1); scen.add(m); return m; });

  // ---- marken, stranden och vattnet (former i lager, skarpa i närbild) ----
  const upprep = (c, r) => { const t = tex(c); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(r, r); return t; };
  { const t = tex(krit(2048, 1600, ['#62BE55', '#7FD06C', '#4FAC48'])); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(18 / 3.2, 11 / 2.5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(18, 11), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.2); g.receiveShadow = true; scen.add(g); }
  const lager = (ut, y, M) => { const m = new THREE.Mesh(new THREE.ShapeGeometry(sjoform(ut)), M); m.rotation.x = -PI / 2; m.position.y = SIDA + y; m.receiveShadow = true; scen.add(m); return m; };
  lager(0.075, 0.0006, mat(upprep(krit(1024, 1024, ['#F6DDA8', '#FBE9C4', '#EBCB90']), 1)));
  lager(0.014, 0.001, new THREE.MeshLambertMaterial({ color: '#FFFDF6' }));
  lager(0, 0.0014, new THREE.MeshLambertMaterial({ color: '#8FE0DF' }));
  const VATTEN = (() => { const c = krit(1024, 1024, ['#3DB8CF', '#58C8DA', '#2FA8C2'], 0.5), x = c.getContext('2d'); x.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const u = (i * 0.618 % 1) * 900 + 60, v = (i * 0.41 % 1) * 940 + 40, l = 90 + 90 * (i * 0.29 % 1); x.strokeStyle = 'rgba(255,255,255,0.65)'; x.lineWidth = 8; x.beginPath(); x.moveTo(u - l / 2, v); x.quadraticCurveTo(u, v - 16, u + l / 2, v); x.stroke(); }
    const t = upprep(c, 1.1); lager(-0.035, 0.0018, mat(t)).name = 'sjön'; return t; })();

  // ---- fotspår: tre tår, två rader genom gräset ----
  { const c = duk(256, 256), x = c.getContext('2d'); x.fillStyle = '#3F9440'; x.beginPath(); x.ellipse(128, 165, 52, 46, 0, 0, 7); x.fill(); for (const [a, u] of [[-0.45, 70], [0, 128], [0.45, 186]]) { x.beginPath(); x.ellipse(u, a ? 88 : 66, 24, 44, a, 0, 7); x.fill(); }
    const M = new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, opacity: 0.5, depthWrite: false });
    const steg = (x0, z0, x1, z1, n, s) => { const a = Math.atan2(x1 - x0, -(z1 - z0)); for (let i = 0; i < n; i++) { const k = i / (n - 1), sd = i % 2 ? 1 : -1, m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), M);
      m.rotation.set(-PI / 2, 0, -a); m.position.set(x0 + (x1 - x0) * k + sd * s * 0.45 * Math.cos(a), SIDA + 0.0007, z0 + (z1 - z0) * k + sd * s * 0.45 * Math.sin(a)); m.renderOrder = 1; scen.add(m); } };
    steg(-1.7, 0.95, -0.75, -0.75, 9, 0.13); steg(0.95, 1.15, 1.9, 0.35, 6, 0.11); }

  // ---- växterna ----
  const BLAD = await (async () => { const i = await bild('/assets/rekvisita/palmblad-abc/cut/palmblad-abc.png'), c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);   // den vita kanten bort; hela växten får en egen
    const d = x.getImageData(0, 0, c.width, c.height), a = d.data; for (let k = 0; k < a.length; k += 4) if (Math.min(a[k], a[k + 2]) > 165) a[k + 3] = 0; x.putImageData(d, 0, 0); return c; })();
  const KX = 519, KY = 612;   // bladets nav
  const SOLFJ = (() => { const c = duk(1040, 830), x = c.getContext('2d'); x.drawImage(BLAD, 0, 0); x.clearRect(490, 640, 60, 200); return c; })();
  // palmen: böjd stam med ringar och sju solfjädersblad. b: stammens böjning i px
  function palm(b, ton) { const W = 1300, H = 1900, c = duk(W, H), x = c.getContext('2d'), tx = W / 2 + b, ty = 560;
    const st = duk(W, H), q = st.getContext('2d'), pt = k => [W / 2 - b * 0.4 + (tx - W / 2 + b * 0.4) * (k * k * 0.75 + k * 0.25), H - 20 + (ty - H + 20) * k];
    for (let i = 0; i <= 15; i++) { const [u, v] = pt(i / 15), r = 62 - 26 * i / 15; q.fillStyle = i % 2 ? '#A9764B' : '#BB875A'; q.beginPath(); q.roundRect(u - r, v - 62, 2 * r, 112, 26); q.fill(); q.strokeStyle = 'rgba(112,72,42,0.55)'; q.lineWidth = 7; q.beginPath(); q.moveTo(u - r + 8, v + 40); q.quadraticCurveTo(u, v + 56, u + r - 8, v + 40); q.stroke(); }
    q.clearRect(0, H - 16, W, 16); x.drawImage(st, 0, 0); x.fillStyle = '#2F8A4E'; x.beginPath(); x.ellipse(tx, ty + 30, 120, 130, 0, 0, 7); x.fill();
    for (const [a, s, m] of [[-118, 0.62, 0.8], [118, 0.62, 0.8], [-72, 0.72, 0.86], [72, 0.72, 0.86], [-34, 0.74, 0.94], [34, 0.74, 0.94], [0, 0.7, 1.04]]) { x.save(); x.translate(tx, ty); x.rotate(a * PI / 180); x.filter = `${ton} brightness(${m})`; x.scale(s, s); x.drawImage(SOLFJ, -KX, -KY - 110); x.restore(); }
    return tex(kanta(c, 11)); }
  // stora blad från marken
  function bladbuske(ton, v) { const W = 1500, H = 1150, c = duk(W, H), x = c.getContext('2d'); for (const [a, s, m] of v) { x.save(); x.translate(W / 2, H - 20); x.rotate(a * PI / 180); x.filter = `${ton} brightness(${m})`; x.scale(s, s); x.drawImage(BLAD, -KX, -1195); x.restore(); } return tex(kanta(c, 11)); }
  // ormbunken: bågar med små blad
  function ormbunke(farger, n = 7) { const W = 1300, H = 900, c = duk(W, H), x = c.getContext('2d'); x.lineCap = 'round';
    const ordn = [...Array(n).keys()].sort((p, q) => Math.abs(q - (n - 1) / 2) - Math.abs(p - (n - 1) / 2));
    for (const i of ordn) { const k = (i / (n - 1) - 0.5) * 2, f = farger[i % farger.length], X = t => W / 2 + k * 560 * t, Y = t => H - 12 - (820 - 250 * Math.abs(k)) * t + (90 + 420 * Math.abs(k)) * t * t * 0.95;
      x.strokeStyle = x.fillStyle = f; x.lineWidth = 15; x.beginPath(); for (let t = 0; t <= 1; t += 0.05) x.lineTo(X(t), Y(t)); x.stroke();
      for (let j = 3; j <= 17; j++) { const t = j / 17, a = Math.atan2(Y(t) - Y(t - 0.03), X(t) - X(t - 0.03)), l = 88 * Math.sin(PI * (0.16 + 0.8 * t)) + 14; for (const s of [-1, 1]) { x.save(); x.translate(X(t), Y(t)); x.rotate(a + s * 1.05); x.beginPath(); x.ellipse(l * 0.55, 0, l * 0.6, 17, 0, 0, 7); x.fill(); x.restore(); } }
      x.strokeStyle = 'rgba(255,255,255,0.28)'; x.lineWidth = 5; x.beginPath(); for (let t = 0.1; t <= 0.95; t += 0.05) x.lineTo(X(t), Y(t)); x.stroke(); }
    return tex(kanta(c, 10)); }
  // fossilstenen: en rund sten med en snäcka i
  const sten = (f, spiral) => tex(form(700, 480, f, x => { x.beginPath(); x.moveTo(20, 470); x.bezierCurveTo(0, 220, 150, 40, 360, 34); x.bezierCurveTo(580, 30, 700, 240, 682, 470); x.closePath(); x.fill(); },
    x => { x.fillStyle = 'rgba(255,255,255,0.22)'; x.beginPath(); x.ellipse(250, 120, 130, 46, -0.35, 0, 7); x.fill(); if (!spiral) return; x.strokeStyle = 'rgba(96,78,88,0.75)'; x.lineWidth = 17; x.lineCap = 'round'; x.beginPath(); for (let a = 0; a < 5.2 * PI; a += 0.1) { const r = 10 + 7.2 * a; x.lineTo(365 + r * Math.cos(a), 275 + r * Math.sin(a)); } x.stroke(); x.lineWidth = 9; for (let a = 3.3 * PI; a < 5.2 * PI; a += 0.36) { const r = 10 + 7.2 * a; x.beginPath(); x.moveTo(365 + (r - 38) * Math.cos(a), 275 + (r - 38) * Math.sin(a)); x.lineTo(365 + (r - 8) * Math.cos(a), 275 + (r - 8) * Math.sin(a)); x.stroke(); } }, 10));
  const T0 = 'hue-rotate(0deg)', T1 = 'hue-rotate(28deg) saturate(0.85)', T2 = 'hue-rotate(52deg) saturate(0.8)';
  const PV = palm(-150, T0), PH = palm(150, T1), PB = palm(90, T2), B1 = bladbuske(T1, [[-52, 0.66, 0.8], [50, 0.68, 0.82], [-18, 0.84, 0.95], [20, 0.78, 1.05]]), B2 = bladbuske(T2, [[-40, 0.7, 0.9], [38, 0.72, 0.86], [0, 0.86, 1]]);
  const O1 = ormbunke(['#2E9E78', '#3DB187', '#278A68']), O2 = ormbunke(['#8CC63F', '#A0D455', '#78B232'], 6), S1 = sten(['#B7A6B8', '#C8B9C9', '#A593A7'], true), S2 = sten(['#C7B2A4', '#D8C6BA', '#B49E90'], false);
  const VAXT = [   // [bild, höjd, x, z, gungar]
    [PB, 1.15, -2.35, -1.9, 1], [PV, 1.0, -1.65, -2.25, 1], [PH, 1.25, 2.35, -1.95, 1], [PB, 0.95, 1.9, -2.3, 1],
    [PH, 1.3, -1.5, -0.62, 1], [PV, 1.35, 1.95, -0.55, 1], [PB, 0.9, -1.02, -1.15, 1],
    [B2, 0.5, -1.15, -0.85, 1], [B1, 0.44, 1.55, -0.6, 1], [B1, 0.46, -1.75, -0.2, 1], [B2, 0.5, 2.2, -0.1, 1],
    [O1, 0.3, -0.9, -0.5, 1], [O2, 0.2, -1.3, -0.12, 1], [O1, 0.3, 1.72, -0.22, 1], [O2, 0.2, 0.86, -0.72, 1], [O1, 0.22, 1.3, -1.0, 1],
    [S1, 0.15, -0.68, -0.36, 0], [S2, 0.09, -0.52, -0.31, 0], [S1, 0.17, 1.5, -0.38, 0], 
  ].map(([b, h, x, z, g], i) => Object.assign(kort(b, h, x, z), { gung: g, i }));

  // ---- solstrimmor snett ner från solen, mycket svaga ----
  const STRIMMA = (() => { const c = duk(256, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(255,244,205,0)'); g.addColorStop(0.5, 'rgba(255,244,205,1)'); g.addColorStop(1, 'rgba(255,244,205,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 512);
    x.globalCompositeOperation = 'destination-in'; const v = x.createLinearGradient(0, 0, 0, 512); v.addColorStop(0, 'rgba(0,0,0,1)'); v.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = v; x.fillRect(0, 0, 256, 512); const t = tex(c);
    return [[-1.0, 0.5], [-0.35, 0.34], [0.5, 0.6]].map(([x0, b], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, 3.4), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending })); m.position.set(x0, SIDA + 1.6, -2.75 + 0.01 * i); m.rotation.z = 0.5; scen.add(m); return m; }); })();

  // allt som lever av sig självt: vattenfallet, sjön, molnen, puffen, långhalsen och växterna
  const x0 = new Map([...MOLN, ...PUFF].map(m => [m, m.position.x]));
  function lev(t) { AN.offset.y = t * 0.25; FALL.L.offset.y = t * 0.22; FALL.S.offset.y = t * 0.5; VATTEN.offset.y = t * 0.02;
    MOLN.forEach((m, i) => m.position.x = x0.get(m) + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * i) + 2 * i)); PUFF.forEach((m, i) => { m.position.x = x0.get(m) + 0.03 * Math.sin(t * 0.5 + i); m.scale.setScalar(1 + 0.05 * Math.sin(t * 0.7 + 2 * i)); });
    SKUM.forEach((m, i) => { m.scale.setScalar(1 + 0.1 * Math.sin(t * 2.6 + i * 1.7)); m.position.y = m.userData.y + 0.006 * Math.sin(t * 2.1 + i * 2.3); }); DIMMA.forEach((m, i) => m.material.opacity = 0.34 + 0.08 * Math.sin(t * 0.8 + 2 * i));
    STANK.forEach(m => { const d = m.userData, k = ((t + d.f) / d.p) % 1, u = k * d.p, y = 0.07 + d.vy * u - 0.45 * u * u; m.position.x = FX + d.dx + d.vx * k; m.position.y = SIDA + y; m.material.opacity = y > 0.06 ? 0.9 * Math.min(1, 4 * (1 - k)) : 0; });
    RING.forEach((m, i) => { const k = (t / 3.2 + i / 3) % 1; m.scale.setScalar(1 + 2.6 * k); m.material.opacity = 0.55 * Math.sin(PI * Math.min(1, k * 1.2)) * (1 - k); });
    LANG.ror(t); STRIMMA.forEach((m, i) => m.material.opacity = 0.17 + 0.06 * Math.sin(t * 0.35 + 2 * i));
    for (const k of VAXT) if (k.gung) k.m.rotation.z = 0.014 * Math.sin(t * 0.9 + k.i * 1.3); }
  // namnen: fframes (produktion/fframes-bok/exportera-scen.mjs) hittar delarna med dem och gör lev(t) i Rust
  for (const [n, l] of Object.entries({ moln: MOLN, puff: PUFF, skum: SKUM, stank: STANK, ring: RING, dimma: DIMMA, strimma: STRIMMA })) l.forEach((m, i) => { m.name = `${n} ${i}`; });
  VAXT.forEach((k, i) => { k.m.name = `växt ${i}${k.gung ? ' gungar' : ''}`; });
  return { HIMMEL, SOL, MOLN, LANG, VAXT, lev };
}
