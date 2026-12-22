// 105 Blunda, blunda – Kritans musik, vaggvisan (format/kritans-musik.md). Förhandsvisning 5, byggd efter "Bildplan 5" i manus.md (Sanna 2026-12-22:
// "a bit too slow and boring", "visual variation and story telling"). Ljusen släcks ett i taget och alla blundar: kaninen går hem över kullen med nallen,
// säger god natt, bäddar ner nallen, somnar och drömmer. Sist somnar månen.
// Bilden byts med raka klipp på slaget (PLAN); rörelsen är lugn. Bara tre glidningar: ner ur himlen, ut ur ladan, in till ansiktena.
// Allt som gungar gör det i takt med sången: takt(t) är slagens fas, V4(t) en våg över fyra slag (månen, andningen, lyktan, eldflugorna).
// Himlen, kullarna, marken och lammet är 093:s (God natt, bondgården). Tiderna i ../../storyboard/takt.mjs (sångens tid, FORE 0).
//   node avsnitt/105-blunda-blunda/scener/render.mjs avsnitt/105-blunda-blunda/scener/natten --snabb
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, scenen, bild, lad, urklipp, djup, mat, kortmotor, djupskarpa, kamera, starta, figurKort, vink, kritan, kontur, ruta, dataUrl, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { djuret } from '/avsnitt/093-god-natt-bondgarden-i-boken/scener/garden/djuren.js';
import { SANG, SLAG, ORD, REFR, MELLAN, narmast } from '../../storyboard/takt.mjs';

const PI = Math.PI, C3 = h => new THREE.Color(h), DURATION = SANG + 0.2;
const RQ = '/assets/rekvisita/', PB = '/produktion/three-rum/popupbok/bilder/';
const SC = scenen(), { scen, cam, R } = SC; R.shadowMap.enabled = false;   // en mjuk kontaktskugga per sak, inga slagskuggor
const DOF = djupskarpa(SC);
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['34,40,52', 0.36, 0.2], mjuk: true }); KSKUGGA.opacity = 1.2;
const fas = t => { const i = Math.max(0, SLAG.findLastIndex(b => b <= t)), a = SLAG[i], b = SLAG[i + 1] ?? a + 0.77; return i + (t - a) / (b - a); };   // var i takten: hela tal på slagen
const takt = t => (fas(t - 0.7) + fas(t - 0.35) + fas(t) + fas(t + 0.35) + fas(t + 0.7)) / 5;   // samma, men mjuk över slagen (de är olika långa): för allt som gungar
const V4 = (t, f = 0) => Math.sin(2 * PI * (takt(t) / 4 + f));   // en våg per fyra slag
const sl = i => SLAG[Math.max(0, Math.min(SLAG.length - 1, i))], slagNr = s => SLAG.findIndex(b => b >= s - 0.02);

// ---- var allt står ----
const LAX = 0.1, LAZ = -0.6, LADH = 1.96, BX = LAX - 0.27, SZ = LAZ + 0.13, KX = -0.72, KZ = 0.02, LX = LAX + 0.275, LZ = LAZ + 0.1, LYX = LAX + 0.505, MX = 1.3, MY = 2.75;   // ladan, sängen inne i den, kaninen vid vänstra dörren (kritan ritar aldrig över henne), lammet i höet, lyktan, månen
const FX = 0.106, FY = SIDA + 0.5, FR = 0.105;   // det runda fönstret på ladans bakvägg, mellan sängen och lammet

// ---- natten: himlens steg över sången (0 solnedgång … 6 djup blå natt, som 093) ----
const STEG = [[0, 0], [13.1, 0.1], [20, 1.1], [26.6, 2.2], [36.5, 3.2], [64, 3.8], [87, 4.2], [109, 4.8], [125, 5.3], [137, 5.7], [172, 6]];
const steg = t => { const i = Math.max(0, STEG.findLastIndex(([a]) => a <= t)), [a, x] = STEG[i], [b, y] = STEG[i + 1] || STEG[i]; return b === a ? x : lerp(x, y, mjuk((t - a) / (b - a))); };
const HIMMEL = [['#7CC0EC', '#FFDDAE', '#FFB56C'], ['#86A6E4', '#F9BDC0', '#FFA07A'], ['#6888D6', '#DDA5D0', '#F99C90'], ['#4A66BB', '#9F85C4', '#D489A4'], ['#364D9B', '#6A68AC', '#A077A6'], ['#293D83', '#465397', '#70669B'], ['#213472', '#354785', '#525C92']].map(r => r.map(C3));
const LJUS = [['#FFF6EA', 2.25, '#FFE2B4', 2.1], ['#FFEFE8', 2.2, '#FFCFAA', 1.75], ['#F8E8F4', 2.1, '#F8C4C0', 1.4], ['#E4DFF6', 1.95, '#DCC2E0', 1.15], ['#CCD0F2', 1.8, '#C0C5EA', 0.95], ['#BCC4EE', 1.65, '#B4C2EE', 0.85], ['#B0BAEC', 1.55, '#B4C2EE', 0.8]].map(([a, i, b, j]) => [C3(a), i, C3(b), j]);
const mellan = (A, s, f) => { const i = Math.min(A.length - 2, Math.floor(s)); return f(A[i], A[i + 1], s - i); };
const HMAT = new THREE.ShaderMaterial({ depthWrite: false, uniforms: { a: { value: C3('#fff') }, b: { value: C3('#fff') }, c: { value: C3('#fff') }, sol: { value: new THREE.Vector3() }, sken: { value: C3('#FFE08A') }, korn: { value: tex(krit(2048, 1024, ['#808080', '#8C8C8C', '#747474'], 0.6)) } },
  vertexShader: 'varying vec3 p; varying vec2 u; void main() { u = uv; vec4 w = modelMatrix * vec4(position, 1.0); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `uniform vec3 a, b, c, sol, sken; uniform sampler2D korn; varying vec3 p; varying vec2 u;
    void main() { float h = (p.y - 0.75) / 3.6; vec3 f = mix(c, b, smoothstep(0.0, 0.34, h)); f = mix(f, a, smoothstep(0.26, 1.0, h));
      float d = length((p.xy - sol.xy) * vec2(0.62, 1.0)); f = mix(f, sken, sol.z * (0.75 * exp(-d * d * 0.9) + 0.25 * exp(-d * 0.9)));
      f *= 1.0 + (texture2D(korn, u * vec2(2.0, 1.0)).r - 0.216) * 0.35; gl_FragColor = vec4(f, 1.0); }` });
const HIM = new THREE.Mesh(new THREE.PlaneGeometry(26, 11), HMAT); HIM.position.set(0, 3.5, -4.2); scen.add(HIM);
const hemi = new THREE.HemisphereLight('#fff', '#fff', 2), sol = new THREE.DirectionalLight('#fff', 2); sol.position.set(-3, 2.2, 3.5); scen.add(hemi, sol);

// ---- skenen: additiva kort mot kameran ----
const INGET = new THREE.MeshDepthMaterial({ map: tex(duk(4, 4)), alphaTest: 0.5 }), SKEN = [];
function sken(r, rgb, a, kurva = [[0, 1], [0.3, 0.45], [0.65, 0.12], [1, 0]]) { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [p, v] of kurva) g.addColorStop(p, `rgba(${rgb},${a * v})`); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 2 * r), new THREE.MeshBasicMaterial({ map: tex(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); m.customDepthMaterial = INGET; m.renderOrder = 3; scen.add(m); SKEN.push(m); return m; }
const platta = (map, w, h, x, y, z, o = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, ...o })); m.position.set(x, y, z); scen.add(m); return m; };
const bredd = (map, h) => h * map.image.width / map.image.height;

// ---- solen, molnen ----
const [SOLB, MANB, M1, M2, M3] = await Promise.all([PB + 'sol-bok-skiva.png', RQ + 'manen/cut/manen.png', PB + 'moln-stor.png', PB + 'moln-mellan.png', PB + 'moln-liten.png'].map(lad));
const SOLX = -1.55, SOL = platta(SOLB, 1.15, 1.15, SOLX, 1.2, -3.95, { color: '#FFD9A0' });
const MOLN = [[M1, 0.42, -5.3, 1.95], [M2, 0.34, -1.15, 3.95], [M3, 0.24, 1.6, 3.4], [M3, 0.22, -4.6, 3.95]].map(([b, h, x, y], i) => ({ m: platta(b, bredd(b, h), h, x, y, -4.08 - 0.004 * i), x, f: i % 2 ? 1 : -1 }));

// ---- månen med ansikte: ögonen ritas på en egen duk ovanpå (öppna, blundande u-bågar, aldrig halva), munnen ler eller gäspar ----
const MR = 0.42, MANEN = new THREE.Group(); MANEN.position.set(MX, MY, -3.9); scen.add(MANEN);
const MANBILD = new THREE.Mesh(new THREE.PlaneGeometry(2 * MR, 2 * MR), new THREE.MeshBasicMaterial({ map: MANB, transparent: true, alphaTest: 0.02 })); MANEN.add(MANBILD);
const ANS = duk(512, 512), AQ = ANS.getContext('2d'), ANST = tex(ANS), ANSM = new THREE.Mesh(new THREE.PlaneGeometry(2 * MR, 2 * MR), new THREE.MeshBasicMaterial({ map: ANST, transparent: true, depthWrite: false })); ANSM.position.z = 0.002; MANEN.add(ANSM);
const MANSKEN = sken(1.15, '255,236,180', 0.55); MANSKEN.liggande = true;
let ansForra = '';
function manAnsikte(blund, le, gap = 0) {   // blund 0/1, le 0–1 (större leende på god natt), gap 0–1 (gäspningen)
  const nyckel = blund + ':' + le.toFixed(2) + ':' + gap.toFixed(2); if (nyckel === ansForra) return; ansForra = nyckel;
  AQ.clearRect(0, 0, 512, 512); AQ.strokeStyle = AQ.fillStyle = '#5A3A22'; AQ.lineCap = 'round';
  for (const x of [196, 300]) { if (blund) { AQ.lineWidth = 13; AQ.beginPath(); AQ.arc(x, 214, 24, 0.15 * PI, 0.85 * PI); AQ.stroke(); }
    else { AQ.beginPath(); AQ.ellipse(x, 222, 17, 21, 0, 0, 7); AQ.fill(); AQ.fillStyle = '#fff'; AQ.beginPath(); AQ.arc(x - 6, 213, 6.5, 0, 7); AQ.fill(); AQ.fillStyle = '#5A3A22'; } }
  AQ.fillStyle = 'rgba(240,140,130,0.45)'; for (const x of [166, 334]) { AQ.beginPath(); AQ.ellipse(x, 272, 26, 17, 0, 0, 7); AQ.fill(); }
  if (gap > 0.04) { AQ.fillStyle = '#7A3A2A'; AQ.lineWidth = 8; AQ.beginPath(); AQ.ellipse(250, 284 + 12 * gap, 14 + 14 * gap, 4 + 34 * gap, 0, 0, 7); AQ.fill(); AQ.stroke(); }
  else { AQ.lineWidth = 12; AQ.beginPath(); AQ.arc(250, 262, 30 + 12 * le, (0.2 - 0.06 * le) * PI, (0.8 + 0.06 * le) * PI); AQ.stroke(); } ANST.needsUpdate = true;
}

// ---- stjärnorna: fem på "fler och fler", fler i refräng 2, tre på en, två, tre i vers 3 ----
const STB = await Promise.all(['a', 'b', 'c'].map(n => lad(RQ + `stjarna-gul/cut/stjarna-v2-${n}.png`)));   // Flow 2026-12-22 (Sanna: "image flow stars"), tre lite olika
const STJ_T = [ORD.stjarnorna, ORD.fler[0], ORD.fler[1], sl(slagNr(ORD.fler[1]) + 1), sl(slagNr(ORD.fler[1]) + 2), ...[0, 2, 4].map(i => sl(slagNr(REFR[1].igen[0]) + 1 + i)), ORD.en, ORD.tva, ORD.tre];
const STJ_P = [[-1.6, 3.0], [-0.65, 3.55], [0.0, 3.1], [-2.3, 3.6], [2.2, 3.6], [-2.45, 2.85], [0.5, 3.9], [2.5, 2.95], [-1.7, 2.3, 1.6], [-0.9, 2.42, 1.6], [-0.1, 2.3, 1.6]];
const STJARNOR = STJ_P.map(([x, y, k = 1], i) => ({ m: platta(STB[i % 3], bredd(STB[i % 3], 0.3 * k), 0.3 * k, x, y, -3.85), s: sken(0.4 * k, '255,232,160', 0.55), x, y, k, t: STJ_T[i], b: STB[i % 3] }));
for (const s of STJARNOR) { s.s.position.set(s.x, s.y, -3.86); s.s.liggande = true; }
const SMA = []; for (let i = 0; SMA.length < 90 && i < 2000; i++) { const x = -6.2 + 12.4 * ((i * 0.6180339) % 1), y = 1.75 + 3.4 * ((i * 0.7548777 + 0.31) % 1);
  if (Math.hypot(x - MX, y - MY) < 0.6 || STJARNOR.some(s => Math.hypot(x - s.x, y - s.y) < 0.32) || SMA.some(s => Math.hypot(x - s.x, y - s.y) < 0.34)) continue;
  const m = sken(0.022 + 0.022 * ((i * 0.37) % 1), '238,242,255', 1, [[0, 1], [0.25, 0.75], [0.55, 0.15], [1, 0]]); m.position.set(x, y, -4.0); SMA.push({ m, a: 0.35 + 0.45 * ((i * 0.53) % 1), f: i * 2.3, w: 0.6 + 0.9 * ((i * 0.29) % 1), d: (i * 0.41) % 1 }); }

// ---- marken och kullarna (093): få, långa linjer ----
const NATT = C3('#6474B8'), TVATT = [];   // nattljuset: marken, kullarna, träden och ladans utsida blir mörkare och blå med STEG (natten())
{ const t = tex(krit(2048, 1600, ['#86C95A', '#A3DB78', '#6DB548'])); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(16 / 3.2, 8 / 2.5);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.1); scen.add(g); TVATT.push(g.material); }
const KULLAR = [[['#93CB7E', '#A6D892', '#80BC6B'], -3.1, 1.25, 5.2, 0.26, 0.05, 0.35, 0.34], [['#7CC25E', '#91CF75', '#6AB24D'], -2.4, 0.78, 4.2, -0.15, 0.04, 0.1, 0.18]].map(([farg, z, hojd, rutaB, a, b, dx, dis]) => {
  const W = 2048, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.018 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const t = tex(q); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = 22 / rutaB; t.offset.x = dx; const m = new THREE.Mesh(new THREE.PlaneGeometry(22, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.02, z); scen.add(m); TVATT.push(m.material); return { m, dis }; });
const B = Object.fromEntries(await Promise.all(Object.entries({ t1: PB + 'trad-var-1.png', t3: PB + 'trad-var-3.png', lada: RQ + 'ladan-oppen/cut/ladan-oppen-v2.png', ho: RQ + 'hotuss/cut/hotuss.png', lykta: '/avsnitt/093-god-natt-bondgarden-i-boken/grind2/kort/lampan.png', buske: RQ + 'blabarsbuske/cut/blabarsbuske.png', vit: RQ + 'blomgrupper/cut/lag-gul.png', tuva: RQ + 'grastuvor/cut/tuva-bred.png',
  sang: RQ + 'sangen/cut/sangen.png', tacke: RQ + 'tacket/cut/tacket.png', nalle: RQ + 'nalle/cut/nalle-v2-ljus-tunn.png' }).map(async ([n, f]) => [n, await lad(f)])));
const SAKER = [['t1', 1.45, -2.75, -0.95, 1], ['t3', 1.1, 3.1, -1.25, 1], ['buske', 0.3, -3.6, -0.6, 1], ['vit', 0.14, -1.25, -0.25, 2], ['tuva', 0.07, -2.0, -0.15, 2], ['tuva', 0.06, 0.9, 0.42, 2], ['tuva', 0.06, 2.4, 0.2, 2], ['vit', 0.13, -2.35, -0.3, 2]]
  .map(([n, h, x, z, vaj], i) => ({ ...kort(B[n], h, x, z, { y: SIDA - 0.012 * h }), vajar: vaj === 1 ? 0.008 : vaj ? 0.03 : 0, fas: i * 1.7 }));
for (const k of SAKER) TVATT.push(k.m.material);

// ---- den stora ladan med öppna dörrar (Flow 2026-12-22, v2 i samma stil som 075:s ladugård, utan brädor: Sanna "the barn looks too detailed", "more aligned with other videos barn"). Kortet sänks så att höet i dörröppningen ligger i marknivå ----
const LADW = bredd(B.lada, LADH), LADY = SIDA - 0.075 * LADH; TVATT.push(kort(B.lada, LADH, LAX, LAZ, { y: LADY }).m.material);
// ladans insida är samma bild men ett eget kort: den blir inte blå som utsidan, utan skymningsbrun med lyktans värme
const INNE = (() => { const [a, b, c, d] = [436 / 1745, 1311 / 1745, 766 / 1510, 1396 / 1510], w = (b - a) * LADW, h = (d - c) * LADH, G = new THREE.PlaneGeometry(w, h), u = G.attributes.uv;
  for (let i = 0; i < u.count; i++) u.setXY(i, lerp(a, b, u.getX(i)), 1 - lerp(d, c, u.getY(i)));
  const m = new THREE.Mesh(G, mat(B.lada)); m.position.set(LAX + ((a + b) / 2 - 0.5) * LADW, LADY + (1 - (c + d) / 2) * LADH, LAZ + 0.002); scen.add(m); return m; })();
// golvet: plankor från dörröppningen och framåt, under sängen och lammet
{ const w = 1.22, d = 0.46, c = duk(1600, 600), q = c.getContext('2d'); q.fillStyle = '#FFFDF6'; q.beginPath(); q.roundRect(0, 0, 1600, 600, 26); q.fill(); q.save(); q.beginPath(); q.roundRect(9, 0, 1582, 588, 20); q.clip(); q.drawImage(krit(1600, 600, ['#C08A54', '#CB9862', '#B07C48']), 0, 0);
  q.strokeStyle = '#8E5F36'; q.globalAlpha = 0.55; q.lineWidth = 7; for (const y of [150, 300, 450]) { q.beginPath(); q.moveTo(0, y); q.bezierCurveTo(500, y - 5, 1100, y + 6, 1600, y); q.stroke(); } q.restore();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(tex(c), { transparent: true, polygonOffset: true, polygonOffsetFactor: -1 })); m.rotation.x = -PI / 2; m.position.set(LAX + 0.006, SIDA + 0.0006, LAZ + 0.003 + d / 2); scen.add(m); INNE.golv = m; }
const FONSTER = (() => { const x = LAX + 0.005 * LADW, y = LADY + (1 - 0.304) * LADH, r = 0.053 * LADW, c = duk(128, 128), q = c.getContext('2d'), g = q.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, '#FFF0B8'); g.addColorStop(0.8, '#FFD47A'); g.addColorStop(1, '#F2B95C'); q.fillStyle = g; q.fillRect(0, 0, 128, 128);
  const m = platta(tex(c), 1, 1, x, y, LAZ + 0.004, { transparent: true, alphaTest: 0, alphaToCoverage: false }); m.geometry = new THREE.CircleGeometry(r, 40); m.scale.y = 1.04; const s = sken(0.5, '255,205,120', 0.6); s.position.set(x, y, LAZ + 0.01); s.material.depthTest = false;   // skenet vänds mot kameran och skars annars av ladans kort
 
  return { x, y, satt(e) { m.material.opacity = e; s.material.opacity = e; m.visible = s.visible = e > 0.01; } }; })();
// lyktan bredvid lammet: varmt sken och ett punktljus som värmer ladans insida; skruvas ner (inte av) på "ljus"
const LYH = 0.3, LYKTA = kort(B.lykta, LYH, LYX, LZ + 0.02, { y: SIDA - 0.004 }), LYW = bredd(B.lykta, LYH), LYG = v3(LYX + (655 / 854 - 0.5) * LYW, SIDA + (1 - 760 / 1455) * LYH, LZ + 0.03);
const LYS = sken(0.32, '255,196,110', 0.8), LYS2 = sken(0.75, '255,190,110', 0.35), LYP = new THREE.PointLight('#FFB872', 0, 1.15, 1.2); LYS.position.copy(LYG); LYS2.position.copy(LYG); LYP.position.set(LYG.x - 0.2, LYG.y + 0.15, LYG.z + 0.3); scen.add(LYP);
// höet under lammet: tussar nedsänkta i ladans golv, bara topparna syns (093)
{ const n = 7, b = 0.46; for (let i = 0; i <= n; i++) { const u = i / n - 0.5, kant = 1 - 0.5 * (2 * u) ** 4; for (const [dz, h] of [[-0.06, 0.14], [0.07, 0.11]]) kort(B.ho, h + 0.012 * ((i * 7) % 3), LX + u * b, LZ + dz + 0.0025 * ((i * 5) % 4), { y: SIDA - 0.05 - 0.04 * (1 - kant), flik: false }); } }
const LJUS_AV = ORD.ljus;
// det runda fönstret på bakväggen: samma himmel och samma måne (samma ansiktsbild) som ute, så att de blundar ihop
const RUTAN = (() => { const G = new THREE.Group(); G.position.set(FX, FY, LAZ + 0.005); scen.add(G);
  const ring = new THREE.Mesh(new THREE.CircleGeometry(FR + 0.017, 64), mat(tex(krit(256, 256, ['#F6EEDC', '#FFFAF0', '#E6DAC2'])))), glas = new THREE.Mesh(new THREE.CircleGeometry(FR, 64), new THREE.MeshBasicMaterial()); glas.position.z = 0.001; G.add(ring, glas);
  const mane = new THREE.Group(); mane.position.z = 0.002; G.add(mane); const r = 0.066, lager = [MANB, ANST].map((map, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 2 * r), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false })); m.position.z = 0.0005 * i; m.renderOrder = 4 + i; mane.add(m); return m; });
  const prick = [[-0.07, 0.045], [0.076, 0.03], [0.05, -0.068], [-0.055, -0.06], [0.01, 0.087]].map(([x, y]) => { const m = sken(0.007, '238,242,255', 0.9, [[0, 1], [0.25, 0.75], [0.55, 0.15], [1, 0]]); m.liggande = true; m.position.set(FX + x, FY + y, LAZ + 0.0065); return m; });
  return { ring, glas, mane, lager, prick }; })();
// månstrålen: från fönstret ner på sängen, med några få krit-gnistor som driver i den
const STRALE = (() => { const c = duk(512, 512), q = c.getContext('2d'); q.filter = 'blur(14px)'; const l = q.createLinearGradient(440, 60, 120, 480); l.addColorStop(0, 'rgba(205,220,255,0.95)'); l.addColorStop(0.7, 'rgba(195,212,255,0.55)'); l.addColorStop(1, 'rgba(190,208,255,0)');
  q.fillStyle = l; q.beginPath(); q.moveTo(392, 60); q.lineTo(476, 110); q.lineTo(330, 500); q.lineTo(20, 420); q.closePath(); q.fill();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.5), new THREE.MeshBasicMaterial({ map: tex(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); m.customDepthMaterial = INGET; m.renderOrder = 5; m.position.set(FX - 0.225, FY - 0.16, SZ + 0.05); scen.add(m);
  const korn = [0, 1, 2, 3, 4].map(() => { const k = sken(0.0065, '235,240,255', 1, [[0, 1], [0.3, 0.7], [0.6, 0.12], [1, 0]]); k.renderOrder = 6; return k; }); return { m, korn }; })();
// eldflugorna: fem ute i skymningen; en av dem (0) flyger in genom dörren i refräng 2 och stannar i ladan
const FLUGOR = [[-0.98, 0.5, 0.12], [1.62, 0.62, 0.1], [-1.95, 0.72, 0.1], [2.35, 0.95, -0.4], [-2.7, 0.5, -0.3]].map(p => ({ p, m: sken(0.05, '255,238,150', 1, [[0, 1], [0.1, 0.95], [0.2, 0.32], [0.5, 0.1], [1, 0]]) }));
// ett stjärnfall: en mjuk kritstrimma i himlen, ett i drömmen
const strimma = () => { const c = duk(256, 32), q = c.getContext('2d'), l = q.createLinearGradient(0, 0, 256, 0); l.addColorStop(0, 'rgba(255,240,190,0)'); l.addColorStop(0.9, 'rgba(255,244,205,0.9)'); l.addColorStop(1, 'rgba(255,255,255,0)'); q.filter = 'blur(2px)'; q.fillStyle = l; q.beginPath(); q.moveTo(4, 16); q.lineTo(238, 6); q.arc(238, 16, 10, -PI / 2, PI / 2); q.closePath(); q.fill();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.125), new THREE.MeshBasicMaterial({ map: tex(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); m.customDepthMaterial = INGET; m.renderOrder = 3; return m; };
const faller = (m, t, t0, d, [x0, y0], [x1, y1]) => { const u = (t - t0) / d; m.visible = u > 0 && u < 1; if (!m.visible) return; const e = mjuk(u); m.position.x = lerp(x0, x1, e); m.position.y = lerp(y0, y1, e); m.rotation.z = Math.atan2(y1 - y0, x1 - x0); m.material.opacity = Math.sin(PI * u); };
const FALL = strimma(); FALL.position.z = -3.84; scen.add(FALL);

// ---- sängen, nallen och täcket ----
const SH = 0.3, SW = bredd(B.sang, SH), MADR = SIDA + 0.57 * SH;
const SANGEN = kort(B.sang, SH, BX, SZ, { y: SIDA - 0.004 });
// sängens framkant som ett eget kort framför kaninen: hon sitter ner i madrassen och sticker aldrig ut över sänggaveln eller ribban
const FRAM = 0.48, SANGFRAM = (() => { const g = new THREE.PlaneGeometry(SW, SH * FRAM).translate(0, SH * FRAM / 2, 0), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, u.getY(i) * FRAM); const m = new THREE.Mesh(g, urklipp(B.sang)); m.position.set(BX, SIDA - 0.004, SZ + 0.02); scen.add(m); return m; })();
const lysa = (m, map) => { m.map = m.emissiveMap = map; m.emissive.setScalar(0.3); };   // samma ljushet som figurkortet, så att bytet till sovbilden inte syns i färgen
// kritan ritar sängen mellan refräng 1 och vers 2 (Sanna 2026-12-22: "maybe kritan ritar the bed"); täcket och nallen hoppar fram när den är klar
const SANGFIL = RQ + 'sangen/cut/sangen.png', KR = kritan(cam), RIT0 = narmast(REFR[0].igen[1] + 0.35), KLAR = RIT0 + 2.95;   // klippet till sängen; bilden är ifylld före vers 2
KR.teckning('sangen', SANGFIL, await kontur(RQ + 'sangen/cut/sangen-kontur.json'), ruta(await bild(SANGFIL)), SANGEN.m, { in: [RIT0, RIT0 + 0.35], rit: [RIT0 + 0.35, RIT0 + 2.55], vanta: [RIT0 + 2.6, RIT0 + 3.0], ut: [RIT0 + 3.0, RIT0 + 3.7] }, [RIT0 + 2.6, KLAR], [150, -230], { under: { farg: '#FFF3D2', k: 2.4, op: 0.75, blur: 0.3 }, bred: 1.15 });   // ljust underlag, så att linjen syns mot höet
// nallens ansikte i kod, som 026:s nalleBild (bilden är 848 × 856 och saknar ansikte)
const NALLEURL = await dataUrl(RQ + 'nalle/cut/nalle-v2-ljus-tunn.png');
const nalleMed = blund => lad(URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="848" height="856"><image href="${NALLEURL}" width="848" height="856"/><ellipse cx="425" cy="314" rx="70" ry="52" fill="#F1DFC1"/><ellipse cx="425" cy="300" rx="20" ry="14" fill="#3a1d12"/>`
  + `<path d="M425 312 V326 M403 332 Q414 344 425 334 Q436 344 447 332" fill="none" stroke="#3a2a22" stroke-width="6" stroke-linecap="round"/>` + [306, 544].map(x => `<ellipse cx="${x}" cy="304" rx="28" ry="17" fill="#ec8f96" opacity=".8"/>`).join('')
  + [352, 498].map(x => blund ? `<path d="M${x - 20} 246 Q${x} 264 ${x + 20} 246" fill="none" stroke="#140c08" stroke-width="9" stroke-linecap="round"/>` : `<ellipse cx="${x}" cy="246" rx="20" ry="27" fill="#140c08"/><circle cx="${x - 6}" cy="236" r="7.5" fill="#fff"/>`).join('') + '</svg>'], { type: 'image/svg+xml' })));
const NALLEB = [await nalleMed(false), await nalleMed(true)];
const NH = 0.15, NW = bredd(NALLEB[0], NH), NALLE = platta(NALLEB[0], NW, NH, 0, 0, 0); NALLE.geometry.translate(0, NH / 2, 0); NALLE.material = urklipp(NALLEB[0]); lysa(NALLE.material, NALLEB[0]);
const TH = 0.15, TW = bredd(B.tacke, TH), TACKE = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH).translate(0, TH / 2, 0), urklipp(B.tacke)); lysa(TACKE.material, B.tacke); scen.add(TACKE);   // origo mitt på underkanten
// sovbilden: kaninen under täcket med nallen i famnen, en enda Flow-bild (som zebrans i 026), fyra uttryck på samma bild (kod/uttryck.py), nallen blundar i alla
const SOVB = Object.fromEntries(await Promise.all(['sov', 'vaken', 'upp', 'glad'].map(async n => [n, await lad(`/assets/karaktarer/kaninen-kanel/tacke/kanin-tacke-nalle-${n}.png`)])));
const SOVW = 0.44, SOVH = SOVW * SOVB.sov.image.height / SOVB.sov.image.width, SOVX = BX + 0.004, SOVY = MADR - 0.055, SOVE = new THREE.Mesh(new THREE.PlaneGeometry(SOVW, SOVH, 28, 20).translate(0, SOVH / 2, 0), urklipp(SOVB.sov)); SOVE.position.set(SOVX, SOVY, SZ + 0.036); SOVE.renderOrder = 2; lysa(SOVE.material, SOVB.sov); scen.add(SOVE);
const sovpunkt = (x, y) => v3(SOVX + (x / 1853 - 0.5) * SOVW, SOVY + (1 - y / 1354) * SOVH, SZ + 0.036);   // sovbildens px → världen
// sovbilden lever genom att bilden böjs mjukt i ett rutnät: täcket andas, huvudet lutar, ett öra rycker till, och hon kramar nallen
const SOVG = SOVE.geometry.attributes.position, SOV_P = Array.from({ length: SOVG.count }, (_, i) => [(SOVG.getX(i) / SOVW + 0.5) * 1853, (1 - SOVG.getY(i) / SOVH) * 1354]);
const ryck = (t, tt) => tt.reduce((u, a) => u + (t > a && t < a + 0.8 ? Math.sin(PI * k01((t - a) / 0.8)) * Math.sin(3 * PI * (t - a) / 0.8) : 0), 0);   // örat rycker till: ut, in, ut
const gauss = (x, y, cx, cy, r) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * r * r));
function sovform(t, luta, kram, ora) {
  const a = (luta + 0.5 * V4(t, -0.1)) * PI / 180, andas = V4(t);
  SOV_P.forEach(([x, y], i) => { const w = (1 - mjuk((x - 650 - (1354 - y) * 0.45) / 300)) * a, dx = x - 420, dy = y - 1230, o = ora * gauss(x, y, 1010, 170, 190), k = kram * gauss(x, y, 900, 950, 200), h = kram * gauss(x, y, 420, 900, 300);
    const X = x - dy * w + 34 * o - 30 * k + 14 * h, Y = y + dx * w + 20 * o - 12 * k - 20 * andas * gauss(x, y, 1300, 420, 420) * k01((1300 - y) / 500);
    SOVG.setXY(i, (X / 1853 - 0.5) * SOVW, (1 - Y / 1354) * SOVH); }); SOVG.needsUpdate = true;
}

// ---- lammet (093:s levande rigg): står i höet, nickar god natt till kaninen, gäspar, lägger sig på "lägger sig" och sover ----
const LAMM = await djuret(scen, 'lamm', 0.36, KSKUGGA);
const blink = (t, f) => ((t + f) % 3.7) < 0.13 || ((t + f) % 9.1) > 8.97;
const LAGG0 = ORD.lagger - 0.25, LAGGD = 1.5, LNICK = narmast(45.4), LGASP = 47.75, LORA = [67.2, 96.6, 100.4, 130.2, 142.2, 164.6];
function lammet(t) {
  const k = mjuk((t - LAGG0) / LAGGD), sov = t > LAGG0 + LAGGD * 0.8, vaken = 1 - k, g = bump(LGASP, LGASP + 1.55, t, 0.5), nick = Math.sin(PI * k01((t - LNICK + 0.2) / 1.5)), ora = ryck(t, LORA);
  const bet = vaken * bump(29.5, 33.6, t, 0.8), x = takt(t), s = Math.sin(PI / 2 * Math.cos(PI * x));   // betar en gång medan ljuset släcks
  LAMM.satt({ x: LX, z: LZ, k, andas: sov ? 0.02 * V4(t) : 0.01 * V4(t), blund: sov || g > 0.3 || nick > 0.55 || blink(t, 4.1), gap: g > 0.05 ? 1.7 * g : 0,
    huvud: -14 * bet - 9 * nick + 7 * g + vaken * 1.8 * Math.sin(PI / 2 * Math.cos(PI * (x - 0.22))) + (sov ? 1.2 * V4(t, -0.1) : 0), oron: [0, 1].map(i => vaken * 3 * Math.sin(2 * PI * x / 4 + i) + (i ? 0 : 16 * ora) - 5 * g),
    svans: 8 * Math.sin(PI * (x - 0.4)) * (sov ? 0.25 : 0.7), luta: vaken * 0.9 * s, hoger: false });
}

// ---- kaninen (Kanel, v2-riggen): går hem med nallen, vinkar, gäspar, gör som månen i refrängen, skuttar upp i sängen, bäddar ner nallen och sig själv ----
const L = await v2rigg('kaninen-kanel'), BEN = () => G.querySelectorAll('.leg-l, .leg-r'), FOT = L.FOTTER, TOPP = 31, KH = 0.39, G = L.figur(512, FOT, 1, $('figurer'));
Object.assign(VB, { x: -400, w: 1824, h: 1500 });   // #kort i index.html: 1500 högt (annars svävade hon) och brett nog för nallen i handen
// nallen i handen är samma bild som i sängen (halv storlek, den serialiseras varje bildruta)
const NAL = (() => { const i = NALLEB[0].image, c = duk(Math.round(i.width / 2), Math.round(i.height / 2)); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return { w: c.width, h: c.height, url: c.toDataURL('image/png') }; })();
const NGREPP = [[0.86, 0.66], [0.14, 0.66]], SAK = L.sakBild(NAL.url, NAL.w, NAL.h, { skala: NH / (KH / (FOT - TOPP)) / NAL.h, kant: 6, folj: 0.25, grepp: [NGREPP[0][0] * NAL.w, NGREPP[0][1] * NAL.h] }); L.sakIn(G, SAK);
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: KH, blink: 31, hog: 0.008, kontakt: false, kant: 1 }), { m: kanin } = FIG; kanin.name = 'kaninen';
const KSK = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.065), KSKUGGA); KSK.rotation.x = -PI / 2; KSK.renderOrder = 1; scen.add(KSK);
// gången hem: ett steg per slag, STEGL långt; stannar och vinkar till solen på "Solen", går vidare och är framme vid dörren på "hus"
const GAR = [[2.6, ORD.solen - 0.1], [16.9, ORD.hus - 0.6]], STEGL = 0.088, gang = t => Math.max(...GAR.map(([a, b]) => bump(a, b, t, 0.6)));
const VAG = [0]; for (let t = 0; t < 30; t += 0.05) VAG.push(VAG.at(-1) + gang(t + 0.025) * (takt(t + 0.05) - takt(t)));
const gick = t => { const i = Math.min(VAG.length - 1.001, Math.max(0, t / 0.05)), j = Math.floor(i); return KX - STEGL * (VAG.at(-1) - lerp(VAG[j], VAG[j + 1], i - j)); };
// skutt på slagen: fram längs sängen, fram, upp på madrassen; sitter med täcket över benen, bäddas ner på "tätt intill"
const H0 = narmast(ORD.kaninen - 0.4), hs = n => sl(slagNr(H0) + n), KBX = BX - 0.045, SITT = 0.05, SKUTT = [[hs(0), hs(1), KX, -0.47, KZ, KZ, 0, 0], [hs(1), hs(2), -0.47, KBX, KZ, KZ, 0, 0], [hs(2), hs(3), KBX, KBX, KZ, SZ + 0.012, 0, 1]];
const UPPE = hs(3), NARA = narmast(73.5), BADD0 = ORD.tatt - 0.1, BADDD = 0.75, SOV0 = BADD0 + 0.5, SOMNAR = ORD.still - 0.2, KRAM = [ORD.arm - 0.2, narmast(168.4)];
// refrängens koreografi (samma varje gång): blunda → blundar, blunda → blundar och lutar huvudet, god natt → månen ler och nickar, kaninen vinkar (står) eller ler (ligger)
const blundar = t => REFR.some(r => r.blunda.some(a => t > a - 0.05 && t < a + 0.85));
const lutar = t => Math.min(1, REFR.reduce((s, r) => s + [1, 3].reduce((u, j) => u + bump(r.blunda[j] - 0.35, r.blunda[j] + 1.55, t, 0.7), 0), 0));
const godnatt = t => Math.min(1, REFR.reduce((s, r) => s + r.godnatt.reduce((u, a) => u + bump(a - 0.2, a + 2.0, t, 0.5), 0), 0));
const baddad = t => mjuk((t - BADD0) / BADDD);
// det hon gör på väg hem och i refräng 1: [från, till, hur mycket]
const STUND = (lista, t, r = 0.4) => lista.reduce((s, [a, b, k]) => s + k * bump(a, b, t, r), 0);
const UPPAT = [[12.6, 15.0, 1], [22.4, 25.2, 1], [40.4, 43.4, 1], [54.0, 58.3, 1]], SIDAN = [[12.6, 15.0, 0.3], [34.4, 37.2, 0.4], [43.2, 47.4, 0.45], [54.0, 58.3, 0.35], [59.7, 62.4, 0.45], [ORD.nallen - 0.9, 80.4, 0.4]], VINKAR = [[ORD.solen, 1.75], [REFR[0].godnatt[0] - 0.05, 2.1], [REFR[0].godnatt[1] - 0.05, 2.0]];
const GASP0 = 28.55, KLAPP = [ORD.mjuk, ORD.varm], UTAN = /mane|himlen|solen|fonster|titel|drom|lammet/;
async function kaninen(t, vy) {
  kanin.visible = t < SOV0; if (!kanin.visible) { KSK.visible = false; return; }
  const ga = gang(t), still = 1 - ga, x = takt(t), s = Math.sin(PI / 2 * Math.cos(PI * x)), e = Math.sin(PI / 2 * Math.cos(PI * (x - 0.22))), ee = Math.sin(PI / 2 * Math.cos(PI * (x - 0.4))), ner = (1 + Math.cos(2 * PI * x)) / 2;
  let [f, p] = L.steg(fas(t) / 2.4, ga, ga, 0), upp = STUND(UPPAT, t), sid = STUND(SIDAN, t);
  if (ga < 0.01 && upp + sid < 0.01) { [f, p] = L.vila(f, p, t); p = { ...p, armar: [0, 0], fram: [0, 0] }; }
  // tyngden byter sida på slagen, huvudet och öronen följer efter (lk-figur 3c), så att hon aldrig står stel
  p.luta += still * 2.0 * s; p.boj = (p.boj || 0) + still * 1.4 * s; p.strack = (p.strack || 0) + still * (0.008 - 0.02 * ner) + 0.006 * V4(t); p.bred = (p.bred || 0) + still * 0.012 * ner;
  p.rikt += still * (0.06 * e) + sid * still; p.upp = (p.upp || 0) + upp; p.svans = (p.svans || 0) + 7 * ee; p.oron = [p.oron[0] - 4 * ee * still - 7 * upp, p.oron[1] + 4 * ee * still - 7 * upp];
  f = { ...f, titt: [f.titt[0] + 6 * sid * still + 3 * upp, f.titt[1] - 9 * upp] };
  f = L.blanda(f, 'somnig', 0.45 * Math.max(bump(GASP0 + 1.9, 38, t, 0.5), bump(53.4, 56.0, t, 0.4)));   // trött: ett ritat lock, aldrig ett halvt blundande
  { const tl = t - GASP0; if (tl > 0 && tl < 2.8) { const [f1, p1] = L.STUNDER.gaspar(tl, 2.8), o = Math.sin(PI * k01((tl - 0.5) / 1.8)); f = o > 0.35 ? { ...L.blanda(f, 'sover', 1), mun: f1.mun, streck: f1.streck } : o > 0 ? { ...f, mun: f1.mun, streck: f1.streck } : f; p.strack += p1.strack; p.upp += p1.upp; p.oron = p.oron.map(o => o - 5 * k01(p1.upp * 3)); } }
  const glad = Math.max(bump(KLAR - 0.1, KLAR + 1.4, t, 0.15), bump(ORD.nallen - 0.2, ORD.nallen + 0.9, t, 0.15)); if (glad > 0) f = L.blanda(f, 'glad', glad);
  const hand = t > 66 ? 1 : 0; if (t < NARA) [f, p] = L.ARMROR.bara(f, p, 1, { hand });   // nallen i vänster hand; i höger när vi kommer tillbaka från lammet (hon lägger den på högra sidan)
  SAK.grepp = [NGREPP[hand][0] * NAL.w, NGREPP[hand][1] * NAL.h];
  for (const [a, d] of VINKAR) if (t > a && t < a + d) { const [, q] = vink(f, { ...p, armar: [0, 0], luta: 0 }, t - a, d); f = L.blanda(f, 'glad', bump(a, a + d, t, 0.3)); p.armar = [p.armar[0], p.armar[1] + 0.88 * q.armar[0]]; p.luta -= q.luta; }   // höger arm, bakom kroppen men högt, så att tassen syns
  if (t > NARA) { const tryck = KLAPP.reduce((u, a) => u + Math.sin(PI * k01((t - a + 0.22) / 0.55)), 0), k = bump(ORD.mjuk - 0.65, ORD.varm + 1.1, t, 0.45); [f, p] = L.ARMROR.satt(f, p, 1, 16 - 17 * tryck, k); p.luta += 2.5 * k; const ner = bump(ORD.varm + 0.35, ORD.varm + 3, t, 0.45); if (ner) [f, p] = L.ARMROR.satt(f, p, 1, -38, ner); }   // klappar nallen på "mjuk" och "varm"
  if (blundar(t) || t > BADD0 + 0.2) f = L.blanda(f, 'sover', 1); p.luta += 7 * lutar(t);
  // var kortet står: på väg hem, på marken, i ett skutt, eller i sängen
  let X = gick(t), z = KZ, y = SIDA, luft = 0; const up = mjuk((t - SKUTT[2][0]) / (SKUTT[2][1] - SKUTT[2][0]));
  for (const [a, b, x0, x1, z0, z1, u0, u1] of SKUTT) { const huk = bump(a - 0.22, a + 0.1, t, 0.14) + bump(b - 0.12, b + 0.22, t, 0.14); p.strack -= 0.05 * huk; p.bred += 0.03 * huk;
    if (t >= a) { const e = k01((t - a) / (b - a) / 0.86), m = mjuk(e); luft = Math.sin(PI * e); X = lerp(x0, x1, m); z = lerp(z0, z1, mjuk((e - 0.35) / 0.5)); y = lerp(SIDA, MADR - SITT, u1 ? mjuk(e / 0.8) : 0) + (u1 ? 0.12 : 0.06) * luft; } }
  p.strack += 0.025 * luft; p.oron = p.oron.map(o => o + 7 * luft);
  const b = baddad(t); y -= 0.08 * b; kanin.scale.setScalar(1 - 0.24 * b); X = lerp(X, sovpunkt(345, 0).x, b); p.luta -= 7 * b; p.oron = p.oron.map(o => o + 14 * b);   // sjunker mjukt ner medan täcket dras upp (026)
  kanin.position.set(X, y, z); FIG.y = y; KSK.visible = up < 0.3; KSK.position.set(X, SIDA + 0.0014, z + 0.004); KSK.scale.setScalar(1 - 0.35 * luft);
  if (UTAN.test(vy)) return;   // hon syns inte i bilden: rita inte om kortet
  L.rita(G, f, p); if (t > UPPE - 0.12) for (const e of BEN()) e.setAttribute('opacity', 0);   // benen är under täcket
  if (t >= NARA) G.querySelectorAll('.sak-plats').forEach(e => e.setAttribute('display', 'none'));   // nu är nallen ett eget kort (nallen())
  await FIG.textur(t);
}
const VAKEN = [[86.0, 108.2], [122.1, 131.0]], UPPSER = [[122.6, 131.0]], GLADA = [[83.3, 86.0], [131.0, 132.4]];   // sovbildens ögon; annars blundar hon
const inom = (l, t) => l.some(([a, b]) => t >= a && t < b);
function sovbilden(t) {
  const M = SOVE.material; SOVE.visible = t >= SOV0; if (!SOVE.visible) return;   // rakt byte i farten, inga genomskinliga dubbletter (Sanna 2026-12-22: "polish transition, faster")
  M.map = M.emissiveMap = SOVB[inom(GLADA, t) ? 'glad' : !inom(VAKEN, t) || blundar(t) || blink(t, 1.7) ? 'sov' : godnatt(t) > 0.5 ? 'glad' : inom(UPPSER, t) ? 'upp' : 'vaken'];
  const u = t - SOV0, fj = Math.exp(-9 * u) * Math.cos(15 * u); SOVE.scale.set(1 + 0.04 * fj, 1 - 0.16 * fj, 1);   // fjädrar till när täcket landar
  sovform(t, t < SOMNAR ? 3.4 * lutar(t) : 0, KRAM.reduce((s, a) => s + bump(a, a + 1.5, t, 0.5), 0), ryck(t, [96.9, 108.9, 114.9, 144.6, 162.0]));
}
// nallen: i kaninens hand till vers 2; där lägger hon den bredvid sig på "Nallen", den blundar på "varm" och blir sovbildens nalle på "tätt intill"
const NVILA = v3(KBX + 0.2, MADR - 0.032, SZ + 0.008);
function nallen(t) {
  NALLE.visible = t >= NARA && t < SOV0; if (!NALLE.visible) return;
  const [hx, hy] = L.ARMROR.tass('r', L.ARMROR.hojd('r', L.NEUTRAL.armar[1] + 10)), H = FIG.fig2varld([hx, hy], v3(KBX, MADR - SITT, SZ)), fran = v3(H.x + (0.5 - NGREPP[1][0]) * NW, H.y - (1 - NGREPP[1][1]) * NH, NVILA.z);
  const e = mjuk((t - ORD.nallen + 0.35) / 0.95), b = baddad(t), mal = sovpunkt(920, 1300), tryck = KLAPP.reduce((u, a) => u + Math.sin(PI * k01((t - a + 0.18) / 0.6)), 0);
  NALLE.position.copy(fran).lerp(NVILA, e); NALLE.position.y += 0.016 * Math.sin(PI * e); NALLE.position.x = lerp(NALLE.position.x, mal.x, b); NALLE.position.y = lerp(NALLE.position.y, mal.y, b); NALLE.position.z = b > 0.08 ? SZ + 0.034 : NVILA.z;   // framför täcket när det dras upp
  NALLE.scale.set(lerp(1, 0.9, b) * (1 + 0.02 * tryck), lerp(1, 0.9, b) * (1 - 0.035 * tryck + 0.008 * V4(t)), 1); NALLE.rotation.z = 0.04 * Math.sin(PI * takt(t)) * (1 - e) - 0.05 * e * (1 - b) + 0.12 * b;
  NALLE.material.map = NALLE.material.emissiveMap = NALLEB[t > ORD.varm || blink(t, 2.2) ? 1 : 0];
}
// täcket: hoppar fram på madrassen, ligger över kaninens ben när hon sitter, och dras upp till hakan på "tätt intill" (där sovbildens täcke ligger)
function tacket(t) { const e = reser((t - KLAR) / 0.45), b = baddad(t), a = sovpunkt(1235, 1290); TACKE.visible = e > 0.01 && t < SOV0;
  TACKE.position.set(lerp(KBX, a.x, b), lerp(MADR - 0.05, a.y, b) + 0.02 * Math.sin(PI * b), SZ + 0.03); TACKE.scale.set(Math.max(0.01, e) * lerp(0.76, 0.75, b), Math.max(0.01, e) * lerp(0.66, 1.32, b) * (1 + 0.012 * V4(t)), 1); }

// ---- mellanspelet: drömmen. Sängen med kaninen och nallen svävar på ren nattblå botten och stjärnorna dansar runt den. Gruppen står långt bort, kameran klipper dit ----
const DX = 40, DY = 1, DANS = new THREE.Group(); DANS.position.set(DX, DY, 0); scen.add(DANS);
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(12, 7), new THREE.MeshBasicMaterial({ color: '#2B3D8A' })); m.position.z = -1.5; DANS.add(m); }
const D0 = narmast(MELLAN[0]), db = n => sl(slagNr(D0) + n), D1 = db(16), DNARA = db(5), DMANE = db(8), DHOPP = db(12), DNER = db(14);   // 16 slag: in nerifrån, ansiktet, förbi månen, det stora lugna hoppet, sjunker ner
const DSANG = new THREE.Group(), DSOV = SOVE.clone(), DBADD = SANGEN.m.clone(); DBADD.position.set(0, 0, 0); DSOV.position.set(SOVX - BX, SOVY - SIDA + 0.004, 0.036); DSANG.add(DBADD, DSOV); DANS.add(DSANG);   // samma bild, samma rutnät: andas och rycker till som i ladan
const DMAN = new THREE.Group(); DMAN.position.set(0.34, 0.5, -0.3); DANS.add(DMAN); [MANB, ANST].forEach((map, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.66), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false })); m.position.z = 0.001 * i; m.renderOrder = i - 2; DMAN.add(m); });
const DSTJ = [[-0.9, -0.02], [-0.66, 0.46], [0.02, 0.6], [0.66, 0.46], [0.9, -0.02]].map(([x, y], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(bredd(STB[i % 3], 0.21), 0.21), new THREE.MeshBasicMaterial({ map: STB[i % 3], alphaTest: 0.5, alphaToCoverage: true })); DANS.add(m); return { m, x, y, i }; });
const DMANP = [[-1.05, 0.52], [-0.66, 0.36], [-0.3, 0.66], [1.05, 0.62], [0.98, 0.1]];
const DFALL = strimma(); DFALL.position.z = -0.6; DFALL.renderOrder = -3; DANS.add(DFALL);
function drommen(t) {
  DANS.visible = t > D0 - 0.3 && t < D1 + 0.3; if (!DANS.visible) return;
  const x = takt(t), s = Math.sin(PI / 2 * Math.cos(PI * x)), luft = (1 - Math.cos(2 * PI * (x - 0.08))) / 2, hopp = Math.sin(PI * k01((t - DHOPP) / (DNER - DHOPP))) ** 2, nara = t >= DNARA && t < DMANE, mane = t >= DMANE;   // tyngden på slaget, stjärnorna lättar mellan slagen
  DSANG.rotation.z = 0.055 * s; DSANG.position.set(mane ? lerp(-0.66, 0.1, k01((t - DMANE) / (D1 - DMANE))) : 0.02 * s, (mane ? -0.58 : nara ? -0.2 : -0.42) + 0.03 * V4(t) + 0.014 * luft - 1.05 * (1 - mjuk((t - D0 + 0.1) / 2.3)) - 0.95 * mjuk((t - DNER) / (D1 - DNER)) ** 1.5, 0);
  DSANG.scale.setScalar(nara ? 1 : 1.5); DMAN.visible = mane; DMAN.rotation.z = 0.06 * V4(t, -0.1); DMAN.position.y = 0.5 + 0.02 * V4(t);
  for (const { m, x: x0, y: y0, i } of DSTJ) { let X = x0, Y = y0, z = 0.05, k = 1; m.visible = true;
    if (nara) { X = -0.62 + ((i * 0.31 - 0.075 * (t - DNARA) + 5) % 1.3); Y = 0.12 + 0.13 * ((i * 2) % 4); z = -0.35; k = 0.55; m.visible = i < 5; }   // glider förbi bakom hennes ansikte
    if (mane) { if (!DMANP[i]) { m.visible = false; continue; } [X, Y] = DMANP[i]; }
    m.position.set(X + 0.015 * s, Y + 0.05 * k * luft + 0.16 * hopp, z); m.rotation.z = -0.17 * s; m.scale.setScalar(k * (1 + 0.05 * luft)); }
  faller(DFALL, t, db(9), 2.2, [-1.15, 0.92], [0.15, 0.35]);
}

// ---- titeln: en färg, mitt i bild, bokstav för bokstav i himlen; klar efter ca 1,5 s, ut vid UT ----
const UT = 3.3, XG = gick(5.8) + 0.1;   // XG: kamerans plats i sidled när hon kommer i bild; himlen med titeln är rakt ovanför
const studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
const TITEL = await titeln(scen, 'Blunda, blunda', 0.46, '#4B4BB0', 3); TITEL.G.position.set(XG, 2.95, -3);
function titeln_(t) { TITEL.G.visible = t < UT + 1; if (TITEL.G.visible) for (const { o, i } of TITEL.lista) { const e = studs((t - 0.1 - 0.075 * i) / 0.4) * (1 - mjuk((t - UT + 0.1 - 0.02 * i) / 0.22)); o.visible = e > 0.01; o.position.y = 0.025 * Math.sin(PI * (0.6 * t - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(PI * (0.3 * t - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }

// ---- himlen, månen och stjärnorna vid t ----
const BAS = C3('#fff'), FOLJ = /^ga$|gaupp/;   // FOLJ: vyerna där kameran går med henne
const NICKAR = [REFR[0].godnatt[0], 58.15, REFR[1].godnatt[0], REFR[1].godnatt[1], REFR[2].godnatt[0], REFR[2].godnatt[1], REFR[2].godnatt[1] + 1.9].map(a => a - 0.15), SISTA = REFR[2].igen[1] - 0.6, MGASP = REFR[2].igen[0] - 0.45, FALLT = narmast(151.9);
// de tre räknade stjärnorna: ner ur himlen, in under taket på snören
const TRE1 = 128.9, TAK = SIDA + 0.815, LAMPOR = [[BX - 0.03, SIDA + 0.69], [FX, SIDA + 0.715], [LX + 0.1, SIDA + 0.69]], GLID0 = ORD.stjarnorB - 0.1, GLID1 = 128.75;
const SNOREN = LAMPOR.map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 1).translate(0, -0.5, 0), new THREE.MeshBasicMaterial({ color: '#D9CDB6' })); scen.add(m); return m; });
function natten(t, vy) { const s = steg(t);
  mellan(HIMMEL, s, (p, q, k) => ['a', 'b', 'c'].forEach((n, i) => HMAT.uniforms[n].value.copy(p[i]).lerp(q[i], k)));
  mellan(LJUS, s, (p, q, k) => { hemi.color.copy(p[0]).lerp(q[0], k); hemi.groundColor.copy(hemi.color).multiplyScalar(0.72); hemi.intensity = lerp(p[1], q[1], k); sol.color.copy(p[2]).lerp(q[2], k); sol.intensity = lerp(p[3], q[3], k); });
  const nk = k01((s - 0.8) / 5) ** 0.8; for (const m of TVATT) m.color.copy(BAS).lerp(NATT, nk);   // nattljuset över marken, träden och ladans utsida
  INNE.material.color.copy(BAS).lerp(C3('#7F75AB'), nk); INNE.golv.material.color.copy(BAS).lerp(C3('#877CAE'), nk); RUTAN.ring.material.color.copy(BAS).lerp(C3('#B9BCE6'), nk);
  // solen: låg och stor bakom henne på vägen hem (långt borta, så att den följer med), sjunker bakom kullen på "ner"
  const ned = mjuk((t - ORD.ner + 0.75) / 2.3), folj = FOLJ.test(vy) || vy === 'titel'; SOL.position.set(folj ? cam.position.x + 0.62 : vy === 'gahel' ? -1.05 : SOLX, (folj ? 1.12 : 1.3) - 1.75 * ned, -3.95); SOL.material.color.set('#FFE2A8').lerp(C3('#FF9A5C'), 0.25 + 0.75 * ned); HMAT.uniforms.sol.value.set(SOL.position.x, SOL.position.y, 1 - 0.6 * ned - 0.4 * k01(s - 1));
  for (const { m, dis } of KULLAR) { m.material.emissive.copy(HMAT.uniforms.c.value); m.material.emissiveIntensity = dis * (1 - 0.55 * nk); }
  const mo = 1 - k01((s - 1.4) / 1.4);
  for (const { m, x, f } of MOLN) { m.visible = mo > 0.01; Object.assign(m.material, { transparent: true, alphaTest: 0.01, alphaToCoverage: false, opacity: mo }); m.position.x = x + f * 0.003 * t; m.material.color.copy(BAS).lerp(HMAT.uniforms.c.value, 0.35 + 0.1 * s).multiplyScalar(1 - 0.055 * s); }
  // månen kommer upp bakom ladan på "Månen" och lyser upp på "lyser"
  const upp = mjuk((t - ORD.manen + 1.0) / 2.0), lys = mjuk((t - ORD.lyser) / 1.2); MANEN.visible = upp > 0.01;
  // månens dans: en enda mjuk våg över fyra slag, hela tiden; lutningen och nicken läggs på med långa ramper, nicken är en långsam dipp över två slag och vridningen följer efter
  const gn = godnatt(t), nick = NICKAR.reduce((u, a) => u + Math.sin(PI * k01((t - a) / 1.75)) ** 2, 0), nickE = NICKAR.reduce((u, a) => u + Math.sin(PI * k01((t - a - 0.18) / 1.75)) ** 2, 0), sist = t > SISTA, lugn = 1 - 0.6 * mjuk((t - SISTA) / 3), gap = bump(MGASP, MGASP + 2.0, t, 0.6);
  const vag = V4(t) * lugn, vrid = 0.075 * V4(t, -0.09) * lugn + 0.13 * lutar(t) - 0.09 * nickE;
  MANEN.position.set(MX + 0.055 * vag, MY - 1.1 * (1 - upp) + 0.022 * Math.sin(4 * PI * takt(t) / 4 - 0.5) * lugn - 0.075 * nick, -3.9); MANEN.rotation.z = vrid; MANEN.scale.setScalar(1 + 0.04 * gn);
  manAnsikte(blundar(t) || sist || gap > 0.3 || blink(t, 0.6) ? 1 : 0, gn, gap);
  MANBILD.material.opacity = ANSM.material.opacity = upp; MANBILD.material.color.set('#C9C0D6').lerp(BAS, 0.4 + 0.6 * lys);
  MANSKEN.position.set(MANEN.position.x, MANEN.position.y, -3.91); MANSKEN.material.opacity = upp * (0.15 + 0.6 * lys) * (1 + 0.08 * V4(t, 0.2)) * (1 - 0.3 * mjuk((t - SISTA) / 3));
  RUTAN.glas.material.color.copy(HMAT.uniforms.a.value).lerp(HMAT.uniforms.b.value, 0.35); RUTAN.mane.position.set(0.009 * vag, 0.004 * vag - 0.012 * nick, 0.002); RUTAN.mane.rotation.z = vrid; for (const m of RUTAN.lager) m.material.opacity = upp; for (const [i, m] of RUTAN.prick.entries()) m.material.opacity = k01((s - 2.6 - 0.2 * i) / 1) * (0.7 + 0.3 * V4(t, i * 0.2));
  // stjärnorna: tänds på orden; i refräng 3 blundar de, en grupp på varje "blunda"; de tre räknade glider ner och blir nattlampor i ladan
  STJARNOR.forEach(({ m, s: gl, t: t0, x, y, b }, i) => { const e = reser((t - t0) / 0.45), tre = i >= 8, i3 = tre ? bump(t0, t0 + 1.2, t, 0.2) : 0, bl = tre ? 0.35 * mjuk((t - SOMNAR) / 2) : mjuk((t - REFR[2].blunda[2 + i % 2]) / 0.7), ph = tre ? 0 : i * 0.09; m.visible = gl.visible = e > 0.01;
    let k = Math.max(0.01, e) * (1 + 0.22 * bump(t0 + 0.35, t0 + 0.9, t, 0.2) * !tre + 0.2 * i3 + 0.035 * V4(t, ph)) * (1 - 0.16 * bl * !tre), X = x, Y = y, Z = -3.85, v = 0.07 * V4(t, ph - 0.1);
    if (tre) { const [lx, ly] = LAMPOR[i - 8], g = mjuk((t - GLID0 - 0.1 * (i - 8)) / 1.75), g2 = mjuk((t - GLID1 - 0.1 * (i - 8)) / 1.35);
      X = lerp(lerp(x, lx, g), lx, g2) + 0.012 * V4(t, 0.1 * i) * g2; Y = lerp(lerp(y, 1.5, g), ly, g2); Z = lerp(lerp(-3.85, -0.3, g), LAZ + 0.09, g2); k *= lerp(lerp(1, 0.4, g), 0.2, g2); v = lerp(v, 0.06 * V4(t, 0.1 * i), g2);
      const sn = SNOREN[i - 8]; sn.visible = g2 > 0.98; sn.position.set(lx, TAK, LAZ + 0.088); sn.rotation.z = Math.atan2(X - lx, TAK - Y); sn.scale.y = Math.hypot(X - lx, TAK - Y - 0.03); }
    m.position.set(X, Y, Z); gl.position.set(X, Y, Z - 0.004); gl.scale.setScalar(k * (1 - 0.3 * bl)); m.scale.setScalar(k); m.rotation.z = v; m.material.color.copy(BAS).lerp(C3('#6E74A8'), 0.62 * bl); gl.material.opacity = e * (0.5 + 0.25 * i3 + 0.12 * V4(t, ph)) * (1 - 0.67 * bl); });
  faller(FALL, t, FALLT, 2.0, [-1.9, 4.25], [0.35, 3.05]);
  // månstrålen: svag i refräng 2, tydlig i refräng 3
  const st = 0.24 * mjuk((t - 87) / 4) + 0.27 * mjuk((t - 136) / 3); STRALE.m.visible = st > 0.01; STRALE.m.material.opacity = st * (0.62 + 0.06 * V4(t, 0.3));
  STRALE.korn.forEach((k, i) => { const u = (t / (9 + i) + i * 0.37) % 1; k.visible = st > 0.2; k.position.set(lerp(FX - 0.06, FX - 0.36, u) + 0.05 * Math.sin(i * 2.4 + u * 3), lerp(FY - 0.03, FY - 0.29, u) + 0.03 * Math.cos(i * 1.7), SZ + 0.06); k.material.opacity = Math.sin(PI * u) * (0.35 + st); });
  FLUGOR.forEach(({ p: [x, y, z], m }, i) => { const v = 0.11 * t + i * 1.9, in_ = i ? 0 : mjuk((t - 95.4) / 4.6), forbi = i ? 0 : bump(163.2, 170.2, t, 2.2), e = k01((t - 25.6 - 0.8 * i) / 1.5); m.visible = e > 0.01;
    m.position.set(lerp(x, FX + 0.13, in_) - 0.24 * forbi + (0.13 - 0.08 * in_) * Math.sin(2 * v), lerp(y, FY - 0.05, in_) - 0.1 * forbi + (0.07 - 0.04 * in_) * Math.sin(3 * v + 1) + 0.04 * Math.sin(PI * in_), lerp(z, SZ + 0.12, in_)); m.scale.setScalar(i ? 1 : lerp(0.8, 0.6, in_)); m.material.opacity = e * (0.5 + 0.45 * V4(t, i * 0.23)); });
  for (const { m, a, f, w, d } of SMA) { const e = k01((s - 2.4 - 2 * d) / 1.2); m.visible = e > 0.01; m.material.opacity = e * a * (0.65 + 0.35 * Math.sin(t * w + f)); }
  for (const k of SAKER) if (k.vajar) k.m.rotation.z = k.vajar * Math.sin(2 * PI * t / 4.6 + k.fas);
  // lyktan är den enda varma ljuspölen: andas en gång per fyra slag, skruvas ner på "ljus" och blir en liten glöd efter "still"
  const tand = Math.max(0.55 * k01(t / 2), k01((s - 0.8) / 1.0)), ner = 1 - 0.42 * mjuk((t - LJUS_AV) / 0.9) - 0.36 * mjuk((t - ORD.still) / 2.5), fl = 1 + 0.07 * V4(t, 0.1);
  FONSTER.satt(tand * (1 - mjuk((t - LJUS_AV) / 0.5))); LYS.material.opacity = 0.9 * tand * ner * fl; LYS2.material.opacity = 0.9 * tand * ner * fl; LYP.intensity = 1.15 * tand * tand * ner * fl;
}

// ---- overlay: siffrorna vid de tre nya stjärnorna och zzz över den som sover ----
const pxPer = (p, w) => 540 * w / (cam.position.distanceTo(p) * Math.tan(cam.fov * PI / 360));   // hur många px w är i bild vid p
function siffror(t) { if (t < ORD.en - 0.5 || t > TRE1) return ''; return STJARNOR.slice(8).map(({ m, k, t: t0 }, i) => { const p = m.position.clone().project(cam), x = (p.x + 1) * 960, y = (1 - p.y) * 540;
  return klistermarke(t, { x, y: y + pxPer(m.position, 0.15 * k * m.scale.y) + 62, d: 104, t0: t0 + 0.05, t1: TRE1, siffra: String(i + 1), tilt: [-5, 4, -3][i] }); }).join(''); }
function zzz(t, t0, w) { if (t < t0) return ''; const p = w.clone().project(cam), x = (p.x + 1) * 960, y = (1 - p.y) * 540, sk = 1.6 / cam.position.distanceTo(w); if (sk < 0.45 || x < -100 || x > 2020 || y < -100 || y > 1300) return ''; let h = '';
  for (let j = 0; j < 3; j++) { const u = (((t - t0) / 4.8 + j / 3) % 1 + 1) % 1; if (t - t0 < (1 - j / 3) * 4.8 && j && u > (t - t0) / 4.8) continue; const op = Math.sin(PI * u) ** 0.7 * mjuk((sk - 0.45) / 0.2), s = (34 + 40 * u) * sk;
    h += `<text x="${(x + (30 + 70 * u + 10 * Math.sin(u * 8)) * sk).toFixed(1)}" y="${(y - (10 + 190 * u) * sk).toFixed(1)}" font-family="Fredoka, sans-serif" font-weight="700" font-size="${s.toFixed(1)}" fill="#7F8FE0" stroke="#fff" stroke-width="${(s * 0.16).toFixed(1)}" paint-order="stroke" opacity="${op.toFixed(2)}">z</text>`; } return h; }

async function bildruta(t) {
  const [T0, , vy] = PLAN[Math.max(0, PLAN.findLastIndex(p => p[0] <= t))];
  if (FOLJ.test(vy)) { cam.position.x += (gick(t) - gick(5.8)) * (T0 < 5 ? mjuk((t - T0) / 2.5) : 1); cam.updateMatrixWorld(); }   // kameran går med henne
  natten(t, vy); titeln_(t); lammet(t); sovbilden(t); await kaninen(t, vy); nallen(t); tacket(t); drommen(t);
  for (const m of SKEN) if (!m.liggande) m.quaternion.copy(cam.quaternion);
  { const k = (cam.position.z - SZ - 0.02) / (cam.position.z - SZ); SANGFRAM.position.set(BX, SIDA - 0.004, SZ).sub(cam.position).multiplyScalar(k).add(cam.position); SANGFRAM.scale.setScalar(k); }   // skalad mot kameran: ingen skarv mot sängen bakom
  scen.updateMatrixWorld(true);
  SANGEN.m.visible = SANGEN.flik.visible = SANGFRAM.visible = t > KLAR;
  $('ov').innerHTML = /mane|himlen|fonster|drom|tre/.test(vy) ? KR.rita(t) + siffror(t) : KR.rita(t) + siffror(t) + zzz(t, ORD.angen + 0.4, LAMM.punkt([330, 250])) + zzz(t, SOMNAR + 0.8, sovpunkt(-110, 600));
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: raka klipp på slaget, alla vyer rakt framifrån (Sanna 2026-12-22: "less camera 3d angles") ----
// rakt(x, y, z, h): bilden är h hög i världen på djupet z, mitt i (x, y); kaninen är KH hög, så h 0,6 ger henne 65 %
const rakt = (x, y, z, h, fov = 30, upp = 0.02) => () => [v3(x, SIDA + y + upp, z + h / 2 / Math.tan(fov * PI / 360)), v3(x, SIDA + y, z), fov];
lammet(40); const LSTAR = LAMM.punkt([300, 330]); lammet(80); const LSOVER = LAMM.punkt([300, 330]);   // lammets ansikte, stående och liggande
const ANS3 = sovpunkt(560, 850), SA = sovpunkt(400, 800), SN = sovpunkt(890, 960), Y = v => v.y - SIDA;
const VY = {
  titel: () => [v3(XG, 2.72, 2.4), v3(XG, 2.72, -3.9), 30],
  ga: rakt(XG, 0.235, KZ, 0.63, 30, 0.05), gahel: rakt(gick(10.6) + 1.12, 0.7, KZ, 1.95), gaupp: rakt(XG + 0.02, 0.23, KZ, 0.54, 30, 0.02),
  solen: rakt(SOLX, 0.98, -3.95, 2.3), himlen: () => [v3(-0.3, 2.95, 2.4), v3(-0.3, 2.95, -3.9), 30], tre: () => [v3(-0.6, 2.42, 2.5), v3(-0.6, 2.42, -3.85), 26],
  hus: rakt(0.62, 1.5, -0.8, 2.6), husnara: rakt(LAX - 0.05, 0.7, LAZ, 1.78), kanin: rakt(KX + 0.02, 0.215, KZ, 0.62), ogon: rakt(KX, 0.222, KZ, 0.165, 30, 0.005), kanin2: rakt(KX + 0.05, 0.25, KZ, 0.53),
  mane: () => [v3(MX, MY, 0.8), v3(MX, MY, -3.9), 15],   // långt bort och smal vinkel
  par: rakt(-0.195, 0.3, KZ, 0.96), rita: rakt(-0.49, 0.255, KZ, 0.7), lamm: rakt(LX + 0.04, 0.2, LZ, 0.62), lammnara: () => rakt(LSTAR.x + 0.03, Y(LSTAR) + 0.02, LZ, 0.3)(), lammsov: () => rakt(LSOVER.x + 0.05, Y(LSOVER) + 0.05, LZ, 0.34)(),
  sang: rakt(-0.27, 0.28, SZ, 0.56), sangnara: rakt(-0.2, 0.31, SZ, 0.44), nallesov: rakt(NVILA.x, NVILA.y - SIDA + 0.09, SZ, 0.2),
  sangface: rakt(SA.x + 0.03, Y(SA) + 0.01, SZ, 0.29), sangarm: rakt(ANS3.x, Y(ANS3), SZ, 0.33), sangnalle: rakt(SN.x + 0.026, Y(SN) - 0.003, SZ, 0.14), sanghalv: rakt(-0.27, 0.265, SZ, 0.52), sangstill: rakt(SA.x + 0.06, Y(SA) + 0.03, SZ, 0.36),
  fonster: rakt(FX, 0.5, LAZ, 0.33, 30, 0), lykta: rakt(0.11, 0.285, SZ, 0.72), inne: rakt(LAX, 0.4, SZ, 0.9), natt: rakt(0.25, 1.12, LAZ, 2.95), natthimmel: rakt(0, 3.25, -3.85, 3.05, 30, 0), ansikte: rakt(ANS3.x, Y(ANS3), SZ, 0.34),
  drom: () => [v3(DX, DY + 0.13, 2.42), v3(DX, DY + 0.13, 0), 30], dromnara: () => [v3(DX + SA.x - BX + 0.05, DY - 0.2 + Y(SA) + 0.02, 0.72), v3(DX + SA.x - BX + 0.05, DY - 0.2 + Y(SA) + 0.02, 0), 30], drommane: () => [v3(DX, DY + 0.1, 2.8), v3(DX, DY + 0.1, 0), 30],
};
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /mane|drom|fonster|himlen|tre|solen|titel/.test(n) ? 0 : /ogon|ansikte|face|nalle|arm|lamm(nara|sov)/.test(n) ? 0.006 : /kanin|lamm|sang|^ga$|gaupp/.test(n) ? 0.004 : 0.0025 });
const PLAN = [[0, 0, 'titel'], [UT, 2.5, 'ga'], [9.33, 0, 'gahel'], [11.68, 0, 'ga'], [14.85, 0, 'solen'], [17.18, 0, 'ga'], [19.52, 0, 'himlen'], [22.6, 0, 'gaupp'], [24.9, 0, 'hus'], [28.0, 0, 'kanin'], [31.08, 0, 'husnara'], [34.99, 0, 'par'],
  // refräng 1, ute i skymningen
  [37.29, 0, 'ogon'], [40.4, 0, 'mane'], [43.46, 0, 'par'], [47.32, 0, 'lammnara'], [49.59, 0, 'mane'], [54.2, 0, 'kanin2'], [58.08, 0, 'hus'], [59.66, 0, 'rita'],
  // vers 2: lammet, sängen, nallen
  [63.52, 0, 'lamm'], [66.59, 0, 'lammsov'], [68.12, 0, 'rita'], [71.98, 0, 'sang'], [73.5, 0, 'sangnara'], [78.87, 0, 'nallesov'], [80.39, 0, 'sang'], [83.46, 0, 'sangarm'],
  // refräng 2, inne i ladan
  [86.61, 0, 'sangface'], [89.72, 0, 'sangnalle'], [92.76, 0, 'fonster'], [95.85, 0, 'lykta'], [98.91, 0, 'lammsov'], [103.51, 0, 'sanghalv'], [106.61, 0, 'inne'],
  // drömmen, de tre stjärnorna
  [D0, 0, 'drom'], [DNARA, 0, 'dromnara'], [DMANE, 0, 'drommane'], [D1, 0, 'sanghalv'], [123.7, 0, 'tre'], [129.13, 0, 'inne'], [132.23, 0, 'sangstill'],
  // refräng 3, hela gården, och utklangen
  [136.25, 0, 'mane'], [141.03, 0, 'inne'], [141.8, 4.2, 'natt'], [146.43, 0, 'mane'], [149.49, 0, 'natthimmel'], [153.48, 0, 'natt'], [156.6, 0, 'mane'], [160.42, 0, 'inne'], [163.53, 4.0, 'ansikte']].map(([t, d, n]) => [t && d === 0 ? narmast(t) : t, d, n]);
let forra = 0; for (const [t, d, n] of PLAN) { if (t < forra) console.warn('vyerna överlappar', t, n); forra = t + d; if (d) KAM.glid(t, d, n); else { KAM.vy(t, n); const v = KAM.VYER.at(-1); v.till[0] = v.fran[0]; } }
for (const v of KAM.VYER) if (v.rorelse !== 'glid') v.till[0] = v.fran[0];   // den svaga inkörningen går rakt fram, utan att vrida bilden
const IRIS0 = DURATION - 2.35; KAM.irisVid(IRIS0, ANS3.clone().setZ(SZ + 0.02), 300, { iris: [0, 1.1, 1.45, 2.2], len: true });

// ---- ljudet: sången oförändrad (vol 2,5 × 0,4 = 1) och få, svaga effekter på handlingen ----
const E = (f, t, vol, o = {}) => ({ t, fil: `assets/ljud/effekter/${f}.m4a`, vol, ...o });
const EXTRA = [{ t: 0, fil: 'avsnitt/105-blunda-blunda/sang.m4a', vol: 2.5 }, E('swoosh/swoosh-1', UT, 0.35),
  ...STJARNOR.map(({ t }, i) => E('glimt/glimt-1', t - 0.03, i >= 8 ? 0.35 : 0.2)), E('lampa-klick/lampa-klick-1', LJUS_AV - 0.05, 0.4), ...SKUTT.map(([, b]) => E('landa-mjuk/landa-mjuk-1', b - 0.13, 0.3)), E('glimt/glimt-1', KLAR, 0.3)];
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, KAM.plan(DURATION), bildruta, { rost: '', vol: () => 1, matta: ['syrsor-slinga/syrsor-slinga-1', 0.06], RIT: KR.RIT, extra: EXTRA });

// ---- till Rust-porten (../../fframes): kritytorna, bokstäverna och nallen som bilder, och kritans linjefärg. node avsnitt/105-blunda-blunda/scener/render.mjs avsnitt/105-blunda-blunda/scener/natten --facit --fran 60.6 --till 60.65 --ut <json>, sedan fframes/packa-upp.py <json> ----
window.FACIT_LAGE = () => { const url = i => { const c = duk(i.width, i.height); c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/png'); }, z = duk(256, 256), q = z.getContext('2d');
  q.font = '700 200px Fredoka'; q.lineJoin = 'round'; q.strokeStyle = '#fff'; q.lineWidth = 32; q.fillStyle = '#7F8FE0'; q.strokeText('z', 40, 180); q.fillText('z', 40, 180);
  const b = { mark: TVATT[0].map.image, kulle0: KULLAR[0].m.material.map.image, kulle1: KULLAR[1].m.material.map.image, golv: INNE.golv.material.map.image, ring: RUTAN.ring.material.map.image, korn: HMAT.uniforms.korn.value.image, strale: STRALE.m.material.map.image, strimma: FALL.material.map.image, 'nalle-oppen': NALLEB[0].image, 'nalle-blund': NALLEB[1].image, z };
  TITEL.lista.forEach(({ o }, i) => { b[`titel-${i}-vit`] = o.material.map.image; b[`titel-${i}-farg`] = o.children[0].material.map.image; });
  return { bilder: Object.fromEntries(Object.entries(b).map(([n, i]) => [n, url(i)])), titel: TITEL.lista.map(({ x, o }) => ({ x, w: o.geometry.parameters.width, h: o.geometry.parameters.height, y: o.geometry.attributes.position.getY(0) - o.geometry.parameters.height / 2 })), linje: KR.RIT[0].farg, ruta: KR.RIT[0].r }; };
