// 093 God natt, bondgården, omtaget 2026-12-17 (Sanna: "remove the visable book and have full scene so each can have better space. improve sundown look
// and light start light on sundown. slight motion to animals so it looks more real", "a bit too boring with long pauses"). Hela gården utan bok,
// som Kritans musik (format/kritans-musik.md). Från vänster: traktorn vid trädet, lammets hage, kon i halmen, ladan, grisen vid tråget.
// Ljuset börjar ljust och gyllene med solen i bild och går sedan i sex steg till en blå natt som aldrig blir svart (HIMMEL, LJUS).
// Åtta stjärnor, en var till traktorn, kon, grisen, lammet, hönan och hennes tre kycklingar (Sanna 2026-12-17 kväll). Månen kommer upp när det mörknar,
// inte i solnedgången (Sanna: "no moon here" vid 0:16), och lyser upp när ladan släcks. Raderna i rader.mjs, djuren i djuren.js.
//   node avsnitt/093-god-natt-bondgarden-i-boken/scener/render.mjs avsnitt/093-god-natt-bondgarden-i-boken/scener/garden 3 12 40
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, lad, ruta, urklipp, djup, mat, kortmotor, kritan, djupskarpa, kamera, starta, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { djuret } from './djuren.js';

const RM = await import('./rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, RR, S, DURATION, ROSTMAPP } = RD, { TAL, MATTA, L: L_ } = RM, PI = Math.PI, C3 = h => new THREE.Color(h);
const RQ = '/assets/rekvisita/', PB = '/produktion/three-rum/popupbok/bilder/', G2 = new URL('../../grind2/', import.meta.url).pathname;
const SC = scenen(), { scen, cam, R } = SC; R.shadowMap.enabled = false;   // en mjuk kontaktskugga per sak, inga slagskuggor
const DOF = djupskarpa(SC), KR = kritan(cam), { skarm } = KR;
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['34,40,52', 0.36, 0.2], mjuk: true }); KSKUGGA.opacity = 1.2;

// ---- var allt står ----
const X = { trakt: -3.05, lamm: -1.62, ko: -0.3, lada: 1.12, gris: 2.75, hona: 3.72 }, LAMMLIGG = [-0.86, 0.14];   // lammet lägger sig nos mot nos med kon
const STJTID = [...['09', '13', '16', '20', '44'].map(id => S(id) + 0.2), ...[0.55, 0.85, 1.15].map(o => S('44') + o)], MANTID = S('23') + 0.1;   // de tre sista: kycklingarna

// ---- himlen: tre färger uppifrån och ner, kritkorn och solens varma sken. Steg 0 ljus solnedgång, 1 solen nere, 2–5 en per stjärna, 6 månen ----
const HIMMEL = [['#7CC0EC', '#FFDDAE', '#FFB56C'], ['#86A6E4', '#F9BDC0', '#FFA07A'], ['#6888D6', '#DDA5D0', '#F99C90'], ['#526FC4', '#AC90CF', '#E293AB'], ['#425CB0', '#807DC3', '#BC8BB8'], ['#364E9D', '#5E6DB5', '#8E82B9'], ['#2E458F', '#4A60A9', '#707BB6']].map(r => r.map(C3));
const LJUS = [['#FFF6EA', 2.25, '#FFE2B4', 2.1], ['#FFEFE8', 2.2, '#FFCFAA', 1.75], ['#F8E8F4', 2.1, '#F8C4C0', 1.4], ['#E4DFF6', 1.95, '#DCC2E0', 1.15], ['#CCD0F2', 1.75, '#C0C5EA', 0.95], ['#B6C0EE', 1.55, '#B4C2EE', 0.8], ['#A9B6EC', 1.45, '#B4C2EE', 0.75]].map(([a, i, b, j]) => [C3(a), i, C3(b), j]);
const SOLNED = S('02') + 1.6;   // solen börjar gå ner när Malin säger det (rad 02, Sanna 2026-12-17)
const steg = t => mjuk((t - SOLNED) / 4.5) + 0.8 * STJTID.slice(0, 5).reduce((s, a) => s + mjuk((t - a) / 2.2), 0) + mjuk((t - MANTID) / 2);   // fem god natt à 0,8 steg
const mellan = (A, s, f) => { const i = Math.min(A.length - 2, Math.floor(s)); return f(A[i], A[i + 1], s - i); };
const HMAT = new THREE.ShaderMaterial({ depthWrite: false, uniforms: { a: { value: C3('#fff') }, b: { value: C3('#fff') }, c: { value: C3('#fff') }, sol: { value: new THREE.Vector3() }, sken: { value: C3('#FFE08A') }, korn: { value: tex(krit(2048, 1024, ['#808080', '#8C8C8C', '#747474'], 0.6)) } },
  vertexShader: 'varying vec3 p; varying vec2 u; void main() { u = uv; vec4 w = modelMatrix * vec4(position, 1.0); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `uniform vec3 a, b, c, sol, sken; uniform sampler2D korn; varying vec3 p; varying vec2 u;
    void main() { float h = (p.y - 0.75) / 3.6; vec3 f = mix(c, b, smoothstep(0.0, 0.34, h)); f = mix(f, a, smoothstep(0.26, 1.0, h));
      float d = length((p.xy - sol.xy) * vec2(0.62, 1.0)); f = mix(f, sken, sol.z * (0.75 * exp(-d * d * 0.9) + 0.25 * exp(-d * 0.9)));
      f *= 1.0 + (texture2D(korn, u * vec2(2.0, 1.0)).r - 0.216) * 0.55; gl_FragColor = vec4(f, 1.0); }` });
const HIM = new THREE.Mesh(new THREE.PlaneGeometry(26, 11), HMAT); HIM.position.set(0, 3.5, -4.2); scen.add(HIM);
const hemi = new THREE.HemisphereLight('#fff', '#fff', 2), sol = new THREE.DirectionalLight('#fff', 2); sol.position.set(-3, 2.2, 3.5); scen.add(hemi, sol);

// ---- skenen: additiva kort mot kameran, utan djup (skärpedjupet ska inte se dem) ----
const INGET = new THREE.MeshDepthMaterial({ map: tex(duk(4, 4)), alphaTest: 0.5 }), SKEN = [];
function sken(r, rgb, a, kurva = [[0, 1], [0.3, 0.45], [0.65, 0.12], [1, 0]]) { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [p, v] of kurva) g.addColorStop(p, `rgba(${rgb},${a * v})`); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 2 * r), new THREE.MeshBasicMaterial({ map: tex(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); m.customDepthMaterial = INGET; m.renderOrder = 3; scen.add(m); SKEN.push(m); return m; }
const platta = (map, w, h, x, y, z, o = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, ...o })); m.position.set(x, y, z); scen.add(m); return m; };
const bredd = (map, h) => h * map.image.width / map.image.height;

// ---- solen, molnen, månen, stjärnorna ----
const [SOLB, MANB, M1, M2, M3] = await Promise.all([PB + 'sol-bok-skiva.png', RQ + 'manen/cut/manen.png', PB + 'moln-stor.png', PB + 'moln-mellan.png', PB + 'moln-liten.png'].map(lad));
const SOL = platta(SOLB, 1.15, 1.15, -1.5, 1.85, -3.95, { color: '#FFD9A0' });
const MX = 2.4, MY = 2.45, MANEN = platta(MANB, 0.72, 0.72, MX, MY, -3.9), MANSKEN = sken(1.25, '255,236,180', 0.55); MANSKEN.position.set(MX, MY, -3.91); MANSKEN.liggande = true;   // rakt fram: ett lutat sken skar månen itu
const MOLN = [[M1, 0.5, -3.6, 2.35], [M2, 0.36, 0.55, 2.15], [M1, 0.46, 3.7, 2.3], [M3, 0.26, -2.5, 3.6], [M2, 0.34, 2.9, 3.75], [M3, 0.22, -0.2, 1.62]].map(([b, h, x, y], i) => ({ m: platta(b, bredd(b, h), h, x, y, -4.08 - 0.004 * i), x, f: i % 2 ? 1 : -1 }));
const STB = (() => { const c = duk(160, 160), q = c.getContext('2d'), p = (a, b) => { q.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? b : a, v = -PI / 2 + i * PI / 5; q.lineTo(80 + r * Math.cos(v), 84 + r * Math.sin(v)); } q.closePath(); }; q.lineJoin = 'round'; p(72, 38); q.fillStyle = '#fff'; q.fill(); p(60, 29); q.fillStyle = '#F9D650'; q.fill(); return tex(c); })();
// en båge över gården i räkneordning: traktorn, kon, grisen, lammet, hönan och tre mindre för kycklingarna
const STJARNOR = [[-2.5, 2.55], [-1.85, 3.3], [-1.15, 2.75], [-0.45, 3.45], [0.3, 2.85], [0.85, 3.5, 0.7], [1.35, 2.9, 0.7], [1.85, 3.45, 0.7]].map(([x, y, k = 1]) => ({ m: platta(STB, 0.3 * k, 0.3 * k, x, y, -3.85), s: sken(0.42 * k, '255,232,160', 0.55), x, y, k }));
for (const s of STJARNOR) { s.s.position.set(s.x, s.y, -3.86); s.s.liggande = true; }
// svaga små stjärnor (Sanna 2026-12-17: "add more faint small stars"): tänds när det mörknar, blinkar lite, inte på månen eller de stora stjärnorna
const SMA = []; for (let i = 0; SMA.length < 90 && i < 2000; i++) { const x = -6.2 + 12.4 * ((i * 0.6180339) % 1), y = 1.75 + 3.4 * ((i * 0.7548777 + 0.31) % 1);
  if (Math.hypot(x - MX, y - MY) < 0.6 || STJARNOR.some(s => Math.hypot(x - s.x, y - s.y) < 0.32) || SMA.some(s => Math.hypot(x - s.x, y - s.y) < 0.34)) continue;
  const m = sken(0.022 + 0.022 * ((i * 0.37) % 1), '238,242,255', 1, [[0, 1], [0.25, 0.75], [0.55, 0.15], [1, 0]]); m.position.set(x, y, -4.0); SMA.push({ m, x, y, a: 0.35 + 0.45 * ((i * 0.53) % 1), f: i * 2.3, w: 0.6 + 0.9 * ((i * 0.29) % 1), d: (i * 0.41) % 1 }); }
const FALL = sken(0.16, '255,248,220', 1), SVANS = (() => { const c = duk(512, 32), q = c.getContext('2d'), g = q.createLinearGradient(0, 0, 512, 0); g.addColorStop(0, 'rgba(255,244,210,0)'); g.addColorStop(1, 'rgba(255,244,210,.85)'); q.fillStyle = g; q.beginPath(); q.moveTo(0, 16); q.lineTo(512, 4); q.lineTo(512, 28); q.fill();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.06).translate(-0.5, 0, 0), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.customDepthMaterial = INGET; scen.add(m); return m; })();

// ---- marken och kullarna: få, långa linjer ----
{ const t = tex(krit(2048, 1600, ['#86C95A', '#A3DB78', '#6DB548'])); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(16 / 3.2, 8 / 2.5);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.1); scen.add(g); }
const KULLAR = [[['#93CB7E', '#A6D892', '#80BC6B'], -3.1, 1.25, 5.2, 0.26, 0.05, 0.35, 0.34], [['#7CC25E', '#91CF75', '#6AB24D'], -2.4, 0.78, 4.2, -0.15, 0.04, 0.1, 0.18]].map(([farg, z, hojd, rutaB, a, b, dx, dis]) => {
  const W = 2048, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.018 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const t = tex(q); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = 22 / rutaB; t.offset.x = dx; const m = new THREE.Mesh(new THREE.PlaneGeometry(22, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.02, z); scen.add(m); return { m, dis }; });
// grusvägen: förbi alla, från traktorn till grisen. Delad i rutor 2026-12-26: som en enda 14 m lång yta ritades den fel i enstaka bildrutor (sv 2:02,37 och 2:26,20, också de och pl), troligen när den klipptes vid kameran. Kolla med qa-blixt.py
{ const W = 4096, H = 700, k = W / 14, c = duk(W, H), q = c.getContext('2d'); q.lineCap = 'round'; q.lineWidth = 0.34 * k; const P = new THREE.SplineCurve([[-7.2, 0.75], [-4.6, 0.5], [-2.6, 0.72], [-0.6, 0.86], [1.1, 0.6], [3, 0.82], [5, 0.62], [7.2, 0.9]].map(([a, b]) => new THREE.Vector2((a + 7) * k, b * k + 60))).getSpacedPoints(400);
  q.filter = 'blur(4px)'; q.beginPath(); P.forEach(p => q.lineTo(p.x, p.y)); q.stroke(); q.filter = 'none'; q.globalCompositeOperation = 'source-in'; q.drawImage(krit(W, H, ['#E0B67E', '#EBCB9C', '#CFA066']), 0, 0);
  q.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 120; i++) { const p = P[(i * 37) % 400]; q.fillStyle = i % 2 ? 'rgba(160,112,66,.5)' : 'rgba(250,230,196,.7)'; q.beginPath(); q.arc(p.x, p.y + ((i * 53) % 80) - 40, 2 + i % 4, 0, 7); q.fill(); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(14, H / k, 56, 8), mat(tex(c), { transparent: true, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(0, SIDA + 0.0006, 0.5); scen.add(m); }
const B = Object.fromEntries(await Promise.all(Object.entries({ t1: PB + 'trad-var-1.png', t2: PB + 'trad-var-2.png', t3: PB + 'trad-var-3.png', stack: PB + 'hostack.png', bal: PB + 'halmbal.png', staket: PB + 'staket.png', grind: PB + 'grind.png', trag: PB + 'trag-kant.png',
  solros: PB + 'solrosor.png', hons: PB + 'honshus.png', ho: RQ + 'hotuss/cut/hotuss.png', lada: RQ + 'ladugard/cut/ladugard.png', buske: RQ + 'blabarsbuske/cut/blabarsbuske.png', vit: RQ + 'blomgrupper/cut/lag-gul.png', rosa: RQ + 'blomgrupper/cut/hog-rosa.png', tuva: RQ + 'grastuvor/cut/tuva-bred.png' }).map(async ([n, f]) => [n, await lad(f)])));
const LADH = 1.65, LADZ = -1.15, SAKER = [
  ['t1', 1.5, -3.95, -0.85, 1], ['buske', 0.34, -5.1, -0.7, 1],   // höbalen vid traktorn borttagen (Sanna 2026-12-17)
 
  ['staket', 0.32, -1.98, -0.72], ['staket', 0.32, -1.42, -0.73], ['vit', 0.15, -1.12, -0.42, 2],
  ['stack', 0.62, -0.5, -0.8], ['lada', LADH, X.lada, LADZ], ['solros', 0.6, 2.08, -0.95, 2],
  ['trag', 0.17, 2.28, -0.22], ['staket', 0.32, 2.72, -0.74], ['staket', 0.32, 3.28, -0.75], ['hons', 0.7, 3.95, -0.85], ['t2', 1.3, 4.85, -1.0, 1], ['t3', 1.15, -6.0, -1.2, 1], ['t1', 1.2, 5.9, -1.1, 1],
  ['tuva', 0.07, -3.9, 0.62, 2], ['tuva', 0.06, -1.1, 0.5, 2], ['tuva', 0.07, 1.5, 0.35, 2], ['tuva', 0.06, 3.3, 0.5, 2],
  // bara ?short: glesa gula blommor och tuvor i förgrunden, så att nedre delen av den stående bilden inte är tomt gräs
  ...(SHORT ? Array.from({ length: 13 }, (_, i) => [i % 3 === 1 ? 'tuva' : 'vit', i % 3 === 1 ? 0.07 : 0.13, -1.7 + 0.52 * i, [0.85, 1.15, 1.45][i % 3], 2]) : []),
].map(([n, h, x, z, vaj], i) => ({ ...kort(B[n], h, x, z, { y: SIDA - 0.012 * h }), vajar: vaj === 1 ? 0.008 : vaj ? 0.03 : 0, fas: i * 1.7 }));
// halmen: tussar framför och bakom där kon, lammet och grisen lägger sig
// en sammanhängande bädd: tätt lagda tussar nedsänkta i gräset, så att bara topparna syns (lösa tussar såg ut som bollar)
for (const [x, z, b, bara] of [[X.ko + 0.02, 0, 0.62], [LAMMLIGG[0], LAMMLIGG[1], 0.42], [X.gris, 0, 0.56], [X.hona + 0.02, -0.02, 0.5, 1]]) { const n = Math.round(b / 0.075);   // hönans bo: bara bakre raden, så att hon och kycklingarna syns
  for (let i = 0; i <= n; i++) { const u = i / n - 0.5, kant = 1 - 0.5 * (2 * u) ** 4; for (const [dz, h, y] of [[-0.07, 0.15, 0.05], [0.075, 0.115, 0.05]].slice(0, bara ? 1 : 2)) kort(B.ho, h + 0.012 * ((i * 7) % 3), x + u * b, z + dz + 0.0025 * ((i * 5) % 4), { y: SIDA - y - 0.04 * (1 - kant), flik: false }); } }

// ---- lyktorna, fönstret och traktorns lampor ----
const LAMPBILD = await lad(G2 + 'kort/lampan.png');
const markljus = r => { const m = sken(r, '255,170,80', 0.5); m.rotation.x = -PI / 2; m.scale.y = 0.5; m.liggande = true; return m; };
function lampa(x, z, av) { const H = 0.34; kort(LAMPBILD, H, x, z); const w = bredd(LAMPBILD, H), gx = x + (632 / 805 - 0.5) * w, gy = SIDA + (1 - 760 / 1455) * H;
  const mork = platta(null, 1, 1, gx, gy, z + 0.002, { color: '#33407A', transparent: true, alphaTest: 0, alphaToCoverage: false }); mork.geometry = new THREE.CircleGeometry(0.034, 32); mork.scale.y = 1.18; mork.customDepthMaterial = INGET;
  const a = sken(0.3, '255,196,110', 0.75), b = markljus(0.55); a.position.set(gx, gy, z + 0.01); b.position.set(gx, SIDA + 0.003, z + 0.06); a.liggande = true;   // rakt fram som månens: ett lutat sken skars av stolpen
  // hönans lampa lyser upp mer (Sanna 2026-12-18 vid 2:07: "this part is a bit dark, the light should light up more"): ett varmt punktljus på hönan, höet och kycklingarna,
  // större sken och ljuspöl. Tonas in först efter lammets god natt, så att resten av filmen ser ut som förut
  const pl = new THREE.PointLight('#FFB872', 0, 1.9, 1.2); pl.position.set(gx - 0.12, gy + 0.35, z + 0.64); scen.add(pl);   // framför och ovanför kycklingarna: i höjd med dem fick de var sin färg
  const c = sken(0.62, '255,190,110', 0.42), g = markljus(1.05); c.liggande = true;
  c.position.set(gx, gy, z + 0.008); g.position.set(gx - 0.2, SIDA + 0.002, z + 0.12);
  return { gx, gy, z, av, satt(e, t, mer = 0) { const fl = 1 + 0.04 * Math.sin(t * 5.1 + x) + 0.03 * Math.sin(t * 8.3 + 2 * x); a.material.opacity = e * fl; b.material.opacity = 0.85 * e * fl; mork.material.opacity = 0.75 * (1 - Math.min(1, e * 3));
    pl.intensity = 1.7 * mer * e * fl; c.material.opacity = mer * e * fl; g.material.opacity = 0.8 * mer * e * fl; c.visible = g.visible = pl.visible = mer * e > 0.001; } }; }
const LAMPOR = { lamm: lampa(X.lamm - 0.46, -0.16, S('20b')), ko: lampa(X.ko + 0.4, -0.14, S('13b')), gris: lampa(X.gris + 0.42, -0.14, S('16b')), hona: lampa(X.hona + 0.5, -0.14, S('44b')) };
const FONSTER = (() => { const lw = bredd(B.lada, LADH), x = X.lada + (443 / 890 - 0.5) * lw, y = SIDA + (1 - 283 / 874) * LADH - 0.012 * LADH, r = 0.068 * LADH, c = duk(128, 128), q = c.getContext('2d'), g = q.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, '#FFF0B8'); g.addColorStop(0.8, '#FFD47A'); g.addColorStop(1, '#F2B95C'); q.fillStyle = g; q.fillRect(0, 0, 128, 128);
  const m = platta(tex(c), 1, 1, x, y, LADZ + 0.004, { transparent: true, alphaTest: 0, alphaToCoverage: false }); m.geometry = new THREE.CircleGeometry(r, 40); const s = sken(0.42, '255,205,120', 0.6); s.position.set(x, y, LADZ + 0.01); s.liggande = true;
  return { gx: x, gy: y, z: LADZ, av: S('22b'), satt(e) { m.material.opacity = e; s.material.opacity = e; } }; })();
const tand = (t, av) => 1 - mjuk((t - av) / 0.4), hnatt = t => mjuk((t - LAMPOR.hona.av + 0.6) / 1);   // hnatt: hönans extra ljus tonas ut på 1 s medan kritan färgar lyktan blå (0,4 s blev ett hopp i hela bilden)

// ---- traktorn: hjulen rullar, avgaserna puffar, kör in från vänster på rad 05–07 ----
const TR = await (async () => { const J = await (await fetch(RQ + 'traktor-gron-v2/cut/../traktor-gron-v2-rigg.json')).json(), [bak, fram, hb, hf] = await Promise.all([J.filer.bak, J.filer.fram, J.filer.hjulBak, J.filer.hjulFram].map(f => bild(RQ + 'traktor-gron-v2/cut/' + f)));
  const s = 0.8 / 746, c = duk(1024, 1024), q = c.getContext('2d'), T = tex(c), g = new THREE.PlaneGeometry(1024 * s, 1024 * s); g.translate(0, (884 - 512) * s, 0); const m = new THREE.Mesh(g, urklipp(T)); scen.add(m);
  const sk = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.2), KSKUGGA); sk.rotation.x = -PI / 2; sk.renderOrder = 1; scen.add(sk);
  const puffar = Array.from({ length: 4 }, () => { const p = platta(M3, bredd(M3, 0.13), 0.13, 0, 0, 0, { transparent: true, alphaTest: 0, alphaToCoverage: false, depthWrite: false }); p.customDepthMaterial = INGET; return p; });
  const strale = (() => { const c = duk(512, 256), q = c.getContext('2d'), g = q.createLinearGradient(0, 0, 512, 0); g.addColorStop(0, 'rgba(255,222,150,.5)'); g.addColorStop(1, 'rgba(255,222,150,0)'); q.filter = 'blur(10px)'; q.fillStyle = g; q.beginPath(); q.moveTo(12, 116); q.lineTo(500, 40); q.lineTo(500, 236); q.lineTo(12, 140); q.fill();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5).translate(0.49, 0, 0), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.customDepthMaterial = INGET; m.rotation.z = -0.08; m.renderOrder = 3; scen.add(m); return m; })(), lykta = sken(0.16, '255,226,150', 0.9);
  const K0 = S('06') - 0.2, K1 = S('07') + 0.9, X0 = -2.6, LX = (905 - 512) * s, LY = (884 - 590) * s;
  const dx = t => X0 * (1 - k01((t - K0) / (K1 - K0))) ** 1.9; let forr = NaN;
  return { z: -0.3, gx: X.trakt + LX, gy: SIDA + LY, satt(t) {
    const d = dx(t), kor = t > K0 && t < K1, v = d / (186.5 * s), x = X.trakt + d, y = (kor ? 0.005 * Math.abs(Math.sin(PI * 3.2 * t)) * Math.min(1, (K1 - t) / 1.2) : 0) + 0.012 * Math.sin(PI * k01((t - K1 + 0.05) / 0.35)) * (1 - k01((t - K1) / 0.5)) - 0.006 * mjuk((t - K1 - 0.2) / 0.7);
    if (v !== forr) { forr = v; q.clearRect(0, 0, 1024, 1024); q.drawImage(bak, 0, 0); q.drawImage(fram, 0, 0); for (const [b, h, f] of [[hb, J.hjulBak, 1], [hf, J.hjulFram, 186.5 / 119.1]]) { q.save(); q.translate(h.cx, h.cy); q.rotate(v * f); q.translate(-h.cx, -h.cy); q.drawImage(b, 0, 0); q.restore(); } T.needsUpdate = true; }
    m.position.set(x, SIDA + y, -0.3); m.visible = sk.visible = t > K0; sk.position.set(x, SIDA + 0.0012, -0.29);
    const e = tand(t, S('08b')) * (t > K0 ? 1 : 0); lykta.position.set(x + LX, SIDA + LY + y, -0.28); strale.position.copy(lykta.position); lykta.material.opacity = e; strale.material.opacity = e; strale.visible = e > 0;
    // avgaserna: en puff var 0,55 s i körningen, och en sista liten suck i vilan (09v)
    puffar.forEach((p, i) => { const per = 2.2, t0 = kor || t < K1 + per ? Math.floor((t - K0 - i * 0.55) / per) * per + K0 + i * 0.55 : -9, sist = i === 0 && t > S('09v') + 0.3, u = sist ? (t - S('09v') - 0.3) / 2.2 : t0 >= K0 && t0 < K1 ? (t - t0) / 1.6 : 2;
      p.visible = u > 0 && u < 1; if (!p.visible) return; const bx = X.trakt + (sist ? 0 : dx(t0)) + (752 - 512) * s; p.position.set(bx - 0.06 * u, SIDA + (884 - 300) * s + 0.32 * u, -0.31); p.scale.setScalar(0.35 + 0.9 * u); p.material.opacity = 0.95 * Math.sin(PI * Math.min(1, u + 0.15)) ** 0.7; p.material.color.set('#FFF6EC'); });
  } }; })();

// ---- djuren: står och lever (andas, vickar på öronen, svänger svansen, tuggar), gäspar, lägger sig, sover ----
const [KO, GRIS, LAMM, HONA] = await Promise.all([['ko', 0.5], ['gris', 0.38], ['lamm', 0.4], ['hona', 0.27]].map(([n, h]) => djuret(scen, n, h, KSKUGGA)));
const ryck = (t, tider, d = 0.32) => tider.reduce((s, a) => s + (t > a && t < a + d ? Math.sin(2 * PI * (t - a) / d) * Math.sin(PI * (t - a) / d) : 0), 0);   // ett öra som rycker till
const aterkom = (t, per, f, d = 0.32) => ryck(((t + f) % per + per) % per, [0.2, 0.2 + d * 1.1], d);
const kolla = (t, per, f) => { const u = (((t + f) / per) % 1 + 1) % 1; return bump(0.12, 0.55, u, 0.12) - 0.8 * bump(0.66, 0.92, u, 0.1); };   // huvudet vänder sig åt ett håll, vilar, tillbaka
const blink = (t, f) => ((t + f) % 3.7) < 0.13 || ((t + f) % 9.1) > 8.97;
const LAGG = { ko: [S('12') + 0.15, 1.7], gris: [S('15') + 0.15, 1.7], lamm: [S('19') + 3.0, 1.4], hona: [S('43') + 0.1, 1.2] };
const GASP = { ko: [S('11') + 0.1, 1.7], lamm: [S('18') + 0.1, 1.4] }, HEJ = { ko: S('10') + 3.5 + 1.0, gris: S('14') + 3.4 + 1.2, lamm: S('17') + 3.7 + 1.3, hona: S('41') + 3.0 + 1.0 }, GA = [S('19') + 0.1, S('19') + 2.95];
function djurLage(n, t, f) {   // f: egen fas per djur
  const [l0, ld] = LAGG[n], k = mjuk((t - l0) / ld), sov = t > l0 + ld * 0.8, g = GASP[n], gap = g ? bump(g[0] + 0.1, g[0] + g[1], t, 0.45) : 0, hej = HEJ[n], vaken = 1 - k;
  const a = sov ? 0.016 * Math.sin(2 * PI * (t + f) / 3.8) : 0.009 * Math.sin(2 * PI * (t + f) / 2.6);
  const oron = [0, 1].map(i => 16 * aterkom(t, sov ? 9.3 : 4.3 + i * 1.4, f + i * 2.1) + vaken * 2.5 * Math.sin(2 * PI * t / 3.1 + f + i) - 10 * bump(hej - 0.1, hej + 1.0, t, 0.25) + 8 * gap);
  const hejn = bump(hej - 0.05, hej + 0.85, t, 0.22);
  return { k, andas: a, blund: sov || gap > 0.35 || blink(t, f), gap, oron,
    huvud: vaken * (3.2 * kolla(t, 6.4, f) + 0.8 * Math.sin(2 * PI * t / 2.6 + f)) + 5 * gap + hejn * 4 * Math.sin(2 * PI * (t - hej) / 0.9) + (sov ? 1.1 * Math.sin(2 * PI * (t + f) / 3.8 - 0.6) : 0),
    svans: (sov ? 3 * bump(1.5, 3, (t + f) % 8, 0.5) : 1) * 9 * Math.sin(2 * PI * t / (n === 'gris' ? 1.1 : 1.9) + f) * (sov ? 0.5 : 0.55 + 0.45 * Math.sin(2 * PI * t / 7 + f)), luta: vaken * 0.7 * Math.sin(2 * PI * t / 5.2 + f) };
}
const NOSKO = S('13v');
function djuren(t) {
  const k = djurLage('ko', t, 0), g = djurLage('gris', t, 2.3), l = djurLage('lamm', t, 4.1);
  k.tugg = t < GASP.ko[0] - 0.3 ? 2 * PI * 1.1 * t * 1 : 0; if (k.tugg && (t % 5.5) > 3.6) k.tugg = 0;   // kon tuggar i omgångar
  { const n = bump(NOSKO + 2.1, NOSKO + 2.9, t, 0.15); k.huvud += 3.5 * n * Math.sin(2 * PI * (t - NOSKO) / 0.4); k.oron = k.oron.map(o => o + 16 * ryck(t, [NOSKO + 1.9, NOSKO + 2.3])); }   // eldflugan kittlar nosen
  KO.satt({ x: X.ko, z: 0, ...k });   // kon sover vidare när lammet kommer (Sanna 2026-12-18: hon har redan fått god natt)
  g.oron = g.oron.map(o => o + 14 * ryck(t, [S('16v') + 3.55])); if (t > S('16v') + 3.45 && t < S('16v') + 3.95) g.ett = true; GRIS.satt({ x: X.gris, z: 0, ...g, svans: g.svans * 1.3 });
  let x = X.lamm, z = 0, st = null, y = 0; const u = k01((t - GA[0]) / (GA[1] - GA[0]));
  if (u > 0) { const e = mjuk(u) * 0.35 + u * 0.65; x = lerp(X.lamm, LAMMLIGG[0], e); z = LAMMLIGG[1] * mjuk(u); if (u < 1) { st = e * 5; y = 0.006 * Math.abs(Math.sin(2 * PI * st)); l.huvud += 2.5 * Math.sin(2 * PI * st); l.svans += 10 * Math.sin(2 * PI * st); } }
  if (t > S('20v')) l.huvud += 3 * mjuk((t - S('20v') - 0.4) / 1.2);   // lammet lutar sig närmare kon
  LAMM.satt({ x, z, y, hoger: true, ...l, steg: st });
  honan(t);
}

// ---- hönan och kycklingarna: hönan pickar, kycklingarna piper och skuttar, hönan lägger sig och lyfter vingen, kycklingarna kryper in under den ----
// Kycklingen är Flow-bilden ur 084 med ögonen i kod. Ute är den ett eget kort; inne ritas den på hönans duk mellan kroppen och vingen (djuren.js under).
const KYB = await bild(RQ + 'kyckling-tre/cut/kyckling-tre.png'), KYC = [false, true].map(blunda => { const c = duk(KYB.width, KYB.height), q = c.getContext('2d'); q.drawImage(KYB, 0, 0);
  for (const [x, y] of [[116, 200], [200, 194]]) { q.fillStyle = q.strokeStyle = '#2a1d1a'; q.lineCap = 'round'; if (blunda) { q.lineWidth = 9; q.beginPath(); q.arc(x, y - 6, 15, 0.13 * PI, 0.87 * PI); q.stroke(); continue; } q.beginPath(); q.ellipse(x, y, 15, 18, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x - 5, y - 7, 5, 0, 7); q.fill(); }
  return c; }), KYT = KYC.map(c => tex(c)), KH = 0.1, KW = KH * KYB.width / KYB.height, KPX = KH / HONA.S;   // KPX: kycklingens höjd i hönans dukpixlar
// INNE: var kycklingen sitter under vingen (kroppens koordinater, fötterna), SJUNK: hur långt den sjunker ner i höet när vingen läggs över (Sanna 2026-12-18: under vingen, inte framför), START: var den står och väntar bredvid hönan
const INNE = [[495, 836], [620, 842], [745, 834]], SJUNK = 64, START = [[X.hona + 0.34, 0.16], [X.hona + 0.48, 0.1], [X.hona + 0.62, 0.18]], IN = [0.9, 1.25, 1.6].map(o => S('43') + o), INTID = 1.1;
const KYCK = START.map(() => { const g = new THREE.PlaneGeometry(KW, KH); g.translate(0, KH / 2 - 25 / KYB.height * KH, 0); const m = new THREE.Mesh(g, urklipp(KYT[0])); m.customDepthMaterial = djup(KYT[0]); scen.add(m);
  const sk = new THREE.Mesh(new THREE.PlaneGeometry(KW * 1.1, 0.04), KSKUGGA); sk.rotation.x = -PI / 2; sk.renderOrder = 1; scen.add(sk); return { m, sk }; });
const PIPS = [S('42') + 0.2, S('42') + 1.5 + 2.9, S('42') + 1.5 + 3.25];   // pip-ljudet och "Pip, pip!" (rad 42)
const KTITT = S('44v') + 0.9;   // vilan: den främsta kycklingen tittar ut under vingen och kryper in igen
function honan(t) {
  const h = djurLage('hona', t, 1.2), vaken = 1 - h.k, u = ((t + 1.2) % 5.3);
  h.huvud += -24 * vaken * Math.max(bump(0, 0.32, u, 0.08), bump(0.42, 0.74, u, 0.08)) * (t < S('41') + 3.0 || t > S('41') + 4.4 ? 1 : 0);   // pickar i marken, men inte när hon säger hej
  const lyft = bump(S('43') + 0.5, IN[2] + INTID + 0.3, t, 0.45), ner = mjuk((t - IN[2] - INTID - 0.2) / 0.8);
  const inne = IN.map(a => t >= a + INTID), sover = t > S('44') + 0.3;
  HONA.satt({ x: X.hona, z: 0, ...h, svans: h.svans * 0.5, oron: [0, 0], vinge: -24 * lyft + 6 * ner, vingeSkala: 1 + 0.3 * ner, under: q => INNE.forEach(([x, y], i) => { if (!inne[i]) return;
    const titt = i === 0 ? bump(KTITT, KTITT + 1.6, t, 0.35) : 0, w = KPX * KYB.width / KYB.height, and = 1 + 0.015 * Math.sin(2 * PI * (t + i) / 3.4);   // titt: halvvägs upp och åt sidan, så att fötterna stannar i höet
    q.drawImage(KYC[(sover && titt < 0.3) || ((t + i) % 3.3) < 0.13 ? 1 : 0], x - w / 2 - 52 * titt, y + SJUNK * ner * (1 - 0.5 * titt) - KPX * and, w, KPX * and); }) });
  HONA.m.material.color.setScalar(1 + 0.25 * hnatt(t));   // lite ljusare på hönan när lyktan är släckt, annars smälter hon ihop med kvällen
  KYCK.forEach(({ m, sk }, i) => {
    const [sx, sz] = START[i], pip = PIPS.reduce((a, p) => a + Math.sin(PI * k01((t - p - 0.05 * i) / 0.32)), 0), e = k01((t - IN[i]) / INTID), mal = HONA.kpunkt(INNE[i]); mal.y = Math.max(SIDA, mal.y - 0.02);
    m.visible = sk.visible = !inne[i]; if (!m.visible) return;
    const hopp = e > 0 && e < 1 ? Math.abs(Math.sin(PI * 3 * e)) : 0, x = lerp(sx, mal.x, mjuk(e)), z = lerp(sz, 0.012, mjuk(e)), y = lerp(SIDA, mal.y, mjuk(e)) + 0.035 * pip + 0.03 * hopp + 0.004 * Math.abs(Math.sin(2 * PI * (t / 1.7 + i / 3)));
    m.position.set(x, y, z); m.rotation.z = 0.06 * Math.sin(2 * PI * (t / 2.3 + i / 3)) * (1 - e) - 0.1 * hopp; m.scale.set(1 + 0.04 * pip, 1 - 0.05 * pip + 0.03 * hopp, 1);
    const b = ((t + i * 1.3) % 3.3) < 0.13 && pip < 0.2 ? 1 : 0; m.material.map = m.customDepthMaterial.map = KYT[b]; sk.position.set(x, SIDA + 0.0014, z + 0.004); sk.scale.setScalar(1 - 0.5 * (0.035 * pip + 0.03 * hopp) / 0.065); });
}

// ---- eldflugorna: kommer fram när lamporna släcks, två till per god natt. Nr 0 landar på kons nos i vilan. Platserna går fria från djurens ansikten i alla språk ----
const FLUGOR = Array.from({ length: 10 }, (_, i) => ({ m: sken(0.055, '240,255,150', 1, [[0, 1], [0.12, 0.9], [0.3, 0.3], [1, 0]]), x: [-0.85, -3.75, -2.75, -0.05, 2.12, 3.1, -1.5, 0.75, 1.6, -1.1][i], y: i ? 0.42 + 0.13 * (i % 4) : 0.5, z: 0.12 + 0.07 * (i % 3), fran: STJTID[Math.max(0, Math.floor((i - 1) / 2.4))] ?? STJTID[3] }));
FLUGOR[0].fran = STJTID[1]; FLUGOR[3].fran = STJTID[1];
function flugor(t) { FLUGOR.forEach(({ m, x, y, z, fran }, i) => { const p = v3(x + 0.16 * Math.sin(t * 0.55 + i * 2) + 0.05 * Math.sin(t * 1.3 + i), y + 0.07 * Math.sin(t * 0.8 + i * 1.3), z);
  if (i === 0) { const e = mjuk((t - NOSKO + 0.2) / 1.2) * (1 - mjuk((t - NOSKO - 2.35) / 0.9)); p.lerp(KO.punkt([292, 590]), e); }
  m.position.copy(p); const syn = mjuk((t - fran - 0.6) / 1.2); m.material.opacity = syn * (0.45 + 0.5 * Math.sin(t * 1.7 + i * 1.9) ** 2); }); }

// ---- grisens snarkbubbla (rad 16v): växer med snarkningen och går sönder när den är som störst ----
const BUBBLA = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(100, 90, 10, 128, 128, 120); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(0.5, 'rgba(190,220,255,.28)'); g.addColorStop(1, 'rgba(210,230,255,.6)'); q.fillStyle = g; q.beginPath(); q.arc(128, 128, 116, 0, 7); q.fill(); q.strokeStyle = 'rgba(255,255,255,.95)'; q.lineWidth = 8; q.stroke(); q.fillStyle = 'rgba(255,255,255,.9)'; q.beginPath(); q.ellipse(86, 80, 22, 13, -0.7, 0, 7); q.fill();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(-0.42, -0.3, 0), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false })); m.customDepthMaterial = INGET; m.renderOrder = 2; scen.add(m); return m; })();
function bubblan(t) { const u = t - S('16v') - 0.3; BUBBLA.visible = u > 0 && u < 3.32; if (!BUBBLA.visible) return; const p = k01((u - 3.2) / 0.12), r = (0.03 + 0.065 * mjuk(u / 3.2) + 0.022 * Math.sin(2 * PI * Math.min(u, 3.2) / 1.28 - PI / 2)) * (1 + 0.15 * p); BUBBLA.material.opacity = 1 - p; BUBBLA.scale.setScalar(Math.max(0.01, r * mjuk(u / 0.5))); BUBBLA.position.copy(GRIS.punkt([345, 615])); }

// ---- himlen vid t ----
const studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;   // Kritans musiks inkomst (087)
const TITEL = await Promise.all([[RM.TITLAR[0], 3.15], [RM.TITLAR[1], 2.6]].map(async ([s, y]) => { const T = await titeln(scen, s, 0.44, '#4B4BB0', 3); T.G.position.set(-0.2, y, -3); return T; }));
const BAS = C3('#fff');
function natten(t) { const s = steg(t);
  mellan(HIMMEL, s, (p, q, k) => ['a', 'b', 'c'].forEach((n, i) => HMAT.uniforms[n].value.copy(p[i]).lerp(q[i], k)));
  mellan(LJUS, s, (p, q, k) => { hemi.color.copy(p[0]).lerp(q[0], k); hemi.groundColor.copy(hemi.color).multiplyScalar(0.72); hemi.intensity = lerp(p[1], q[1], k); sol.color.copy(p[2]).lerp(q[2], k); sol.intensity = lerp(p[3], q[3], k); });
  const ned = mjuk((t - SOLNED) / 4.2); SOL.position.y = 1.95 - 2.2 * ned; SOL.material.color.set('#FFE2A8').lerp(C3('#FF9A5C'), ned); HMAT.uniforms.sol.value.set(-1.5, SOL.position.y, 1 - 0.6 * ned - 0.4 * k01(s - 1));
  for (const { m, dis } of KULLAR) { m.material.emissive.copy(HMAT.uniforms.c.value); m.material.emissiveIntensity = dis; }
  const mo = 1 - k01((s - 1.4) / 1.4);   // molnen tonas bort när det mörknar (Sanna 2026-12-17: "hide clouds")
  for (const { m, x, f } of MOLN) { m.visible = mo > 0.01; Object.assign(m.material, { transparent: true, alphaTest: 0.01, alphaToCoverage: false, opacity: mo }); m.position.x = x + f * 0.0035 * t; m.material.color.copy(BAS).lerp(HMAT.uniforms.c.value, 0.35 + 0.1 * s).multiplyScalar(1 - 0.055 * s); }
  const mu = mjuk((s - 2.4) / 1.2), upp = mjuk((t - MANTID) / 1.2), puls = bump(S('28') + 0.2, S('29') + 0.6, t, 0.8); MANEN.visible = mu > 0; MANEN.position.y = MY - 0.4 + 0.4 * mu;   // månen kommer upp när det mörknar, inte i solnedgången (Sanna 2026-12-17: "no moon here")
  MANEN.material.color.set('#B9B2CE').lerp(BAS, 0.35 * mu + 0.65 * upp); MANEN.material.transparent = true; MANEN.material.opacity = mu; MANEN.material.alphaTest = mu < 1 ? 0 : 0.5;
  MANSKEN.position.y = MANEN.position.y; MANSKEN.material.opacity = mu * (0.12 + 0.6 * upp + 0.28 * puls) * (1 + 0.04 * Math.sin(t * 1.05));
  STJARNOR.forEach(({ m, s: gl }, i) => { const e = reser((t - STJTID[i]) / 0.45), rakna = bump(S('25a') + 0.25 + TAL[i], S('25a') + 0.85 + TAL[i], t, 0.15), var_ = bump(S('26') + 1.0 + 0.25 * i, S('26') + 1.6 + 0.25 * i, t, 0.2);
    m.visible = e > 0.01; m.scale.setScalar(Math.max(0.01, e) * (1 + 0.35 * rakna + 0.25 * var_ + 0.2 * bump(STJTID[i] + 0.4, STJTID[i] + 1, t, 0.2) + 0.05 * Math.sin(t * 0.9 + i * 2))); m.rotation.z = 0.06 * Math.sin(t * 0.7 + i); gl.material.opacity = e * (0.45 + 0.5 * Math.max(rakna, var_) + 0.12 * Math.sin(t * 1.3 + i * 2)); });
  for (const { m, a, f, w, d } of SMA) { const e = k01((s - 2.2 - 2 * d) / 1.2); m.visible = e > 0.01; m.material.opacity = e * a * (0.65 + 0.35 * Math.sin(t * w + f)); }
  const fu = (t - S('28') - 0.3) / 1.1, fs = fu > 0 && fu < 1; FALL.visible = SVANS.visible = fs; if (fs) { FALL.position.set(lerp(0.85, 1.95, fu), lerp(2.6, 1.95, fu), -3.8); FALL.material.opacity = Math.sin(PI * fu); SVANS.position.copy(FALL.position); SVANS.rotation.z = Math.atan2(-0.65, 1.1); SVANS.scale.x = 1.1 * Math.sin(PI * fu); SVANS.material.opacity = Math.sin(PI * fu); }
  const UT = S('02') - 0.35;   // titeln som i Kritans musik (087): studsar in bokstav för bokstav, vaggar lugnt och krymper bort bokstav för bokstav när kameran börjar glida ner (Sanna 2026-12-19: "polish how text fade out")
  TITEL.forEach(({ G, lista }, r) => { G.visible = t < UT + 1; if (G.visible) for (const { o, i } of lista) { const e = studs((t - 0.25 - r * 0.5 - 0.07 * i) / 0.4) * (1 - mjuk((t - UT - r * 0.12 - 0.035 * i) / 0.22)); o.visible = e > 0.01; o.position.y = 0.025 * Math.sin(PI * (0.6 * t - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(PI * (0.3 * t - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } });
  for (const k of SAKER) if (k.vajar) k.m.rotation.z = k.vajar * Math.sin(2 * PI * t / 4.6 + k.fas);
}
// rad 26: skenet från stjärnan når den som sover, en i taget
const SOVSKEN = [[X.trakt, 0.35], [X.ko, 0.22], [X.gris, 0.2], [LAMMLIGG[0], 0.2], [X.hona - 0.08, 0.2], [X.hona - 0.06, 0.08], [X.hona + 0.02, 0.08], [X.hona + 0.1, 0.08]].map(([x, y]) => { const m = sken(0.6, '255,236,170', 0.5); m.position.set(x, SIDA + y, 0.2); return m; });

// ---- kritan färgar skenet nattblått (kritan-ritar.js), som förra versionen ----
const SKIVAIMG = await bild((() => { const c = duk(240, 240), q = c.getContext('2d'), g = q.createRadialGradient(120, 120, 0, 120, 120, 112); g.addColorStop(0, 'rgba(38,48,104,0.95)'); g.addColorStop(0.6, 'rgba(46,58,118,0.75)'); g.addColorStop(1, 'rgba(52,64,128,0)'); q.fillStyle = g; q.fillRect(0, 0, 240, 240);
  for (let i = 0; i < 260; i++) { const a = i * 2.39996, r = 100 * Math.sqrt((i * 0.618) % 1); q.fillStyle = `rgba(${i % 2 ? '70,84,150' : '30,38,90'},0.35)`; q.fillRect(120 + r * Math.cos(a), 120 + r * Math.sin(a), 3, 2); } return c.toDataURL(); })()), SKIVARUTA = ruta(SKIVAIMG), SKIVATEX = tex(SKIVAIMG);
const RING = ['M' + Array.from({ length: 33 }, (_, i) => { const a = -PI / 2 + i * 2 * PI / 32 * 1.04, r = 86 + 4 * Math.sin(i * 1.7); return `${(120 + r * Math.cos(a)).toFixed(1)} ${(120 + r * Math.sin(a)).toFixed(1)}`; }).join(' L')];
for (const [n, a, b, L, d] of [['t', '08', '08b', TR, 0.17], ['ko', '13a', '13b', LAMPOR.ko, 0.18], ['hona', '44a', '44b', LAMPOR.hona, 0.18], ['gris', '16a', '16b', LAMPOR.gris, 0.18], ['lamm', '20a', '20b', LAMPOR.lamm, 0.18], ['f', '22', '22b', FONSTER, 0.3]]) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(d, d).translate(0, d / 2, 0), new THREE.MeshBasicMaterial({ map: SKIVATEX, transparent: true, opacity: 0, depthWrite: false })); m.customDepthMaterial = INGET; m.position.set(L.gx, L.gy - d / 2, L.z + 0.03); scen.add(m); const ta = S(a), tb = S(b);
  KR.teckning('slack-' + n, SKIVAIMG.src, RING, SKIVARUTA, m, { in: [ta + 0.02, ta + 0.35], rit: [ta + 0.38, ta + 0.9], vanta: [ta + 0.95, ta + 1.05], ut: [tb + 0.4, tb + 1.2] }, [ta + 0.95, tb], [140, -90], { tona: 0.4, gnista: 26 }); }
const K04 = S('04') + 0.1, T04 = { in: [K04, K04 + 0.6], rit: [K04 + 0.6, K04 + 0.6], vanta: [K04 + 0.6, K04 + 0.8], ut: [S('04') + 0.9 + L_('04') - 0.1, S('04') + 0.9 + L_('04') + 0.6] };

// ---- overlay: zzz i närbilderna, siffrorna vid stjärnorna ----
const SOMNAT = { ko: S('13') + 0.6, gris: S('16') + 0.6, lamm: S('20') + 0.6, hona: S('44') + 0.6 };
function zzz(t, D, n, p) { if (t < SOMNAT[n]) return ''; const w = D.punkt(p), [x, y] = skarm(w), sk = 1.6 / cam.position.distanceTo(w); if (sk < 0.45 || x < -100 || x > 2020) return ''; const r = D.m.scale.x < 0 ? 1 : -1; let h = '';
  const tak = 25 + 53 * sk, y0 = Math.max(y, tak + 130 * sk), upp = Math.min(200 * sk, y0 - tak), x0 = x - r * 0.5 * (y0 - y);   // i närbilderna: z:na börjar bredvid huvudet och stannar under bildens överkant
  for (let j = 0; j < 3; j++) { const u = (((t - SOMNAT[n]) / 4.8 + j / 3) % 1 + 1) % 1; if (t - SOMNAT[n] < (1 - j / 3) * 4.8 && j && u > (t - SOMNAT[n]) / 4.8) continue; const op = Math.sin(PI * u) ** 0.7 * mjuk((sk - 0.45) / 0.2), s = (34 + 40 * u) * sk;
    h += `<text x="${(x0 + r * -(30 + 70 * u + 10 * Math.sin(u * 8)) * sk).toFixed(1)}" y="${(y0 - upp * (0.05 + 0.95 * u)).toFixed(1)}" font-family="Fredoka, sans-serif" font-weight="700" font-size="${s.toFixed(1)}" fill="#7F8FE0" stroke="#fff" stroke-width="${(s * 0.16).toFixed(1)}" paint-order="stroke" opacity="${op.toFixed(2)}">z</text>`; } return h; }
function siffror(t) { if (t < S('25a') || t > S('26') + 1) return ''; return STJARNOR.map(({ m }, i) => { const [x, y] = skarm(m.position); return klistermarke(t, { x, y: y + 112, d: 96, t0: S('25a') + 0.3 + TAL[i], t1: S('26') + 0.5, siffra: String(i + 1), tilt: [-5, 4, -3, 5, -4, 3, -5, 4][i] }); }).join(''); }

async function bildruta(t) {
  natten(t); TR.satt(t); djuren(t); flugor(t); bubblan(t);
  const tat = 0.6 + 0.4 * k01((steg(t) - 1) / 3); for (const L of Object.values(LAMPOR)) L.satt(tat * tand(t, L.av), t, L === LAMPOR.hona ? mjuk((t - S('20v')) / 2.5) * (1 - hnatt(t)) : 0); FONSTER.satt(k01((steg(t) - 1.1) / 1.2) * tand(t, FONSTER.av));   // ladans fönster släckt i solnedgången, tänds när det mörknar (Sanna 2026-12-17)   // lamporna är svaga i solnedgången och starkare när det mörknar
  SOVSKEN.forEach((m, i) => { m.material.opacity = bump(S('26') + 1.0 + 0.25 * i, S('26') + 2.0 + 0.25 * i, t, 0.3) * (i > 4 ? 0.6 : 1); m.visible = m.material.opacity > 0.01; });
  for (const m of SKEN) if (!m.liggande) m.quaternion.copy(cam.quaternion);
  scen.updateMatrixWorld(true);
  let ov = KR.rita(t); { const kr = kritaFas(t, T04, { start: [960, 400], spets: [960, 400], slut: [960, 400], vanta: [960, 400], s: KRITAN.SKALA_SCEN * 1.6 }); if (kr) ov += kritaBild(kr.x, kr.y, kr); }
  $('ov').innerHTML = ov + zzz(t, KO, 'ko', [300, 380]) + zzz(t, GRIS, 'gris', [330, 430]) + zzz(t, LAMM, 'lamm', [330, 250]) + zzz(t, HONA, 'hona', [330, 90]) + siffror(t);
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: lugna glidningar mellan platserna, och in till ansiktet när något händer ----
const halv = (x, d = 1.75, y = 0.3) => () => [v3(x, y + 0.2, d), v3(x, y, 0), 32], nara = (x, y, d = 1.0) => () => [v3(x + 0.05, y + 0.07, d), v3(x, y, 0), 30];
const VY = { titel: () => [v3(-0.2, 2.3, 2.4), v3(-0.2, 2.8, -3.9), 32], hel: () => [v3(-0.08, 1.2, 6.5), v3(-0.08, 1.32, -0.6), 34], alla: () => [v3(0.4, 1.2, 7.6), v3(0.4, 1.32, -0.6), 34], himlen: () => [v3(0, 2.35, 2.2), v3(0, 3.02, -3.9), 32],
  trakt: () => [v3(-2.95, 0.62, 2.1), v3(-2.95, 0.5, -0.3), 32], traktnara: () => [v3(-2.6, 0.5, 1.35), v3(-2.73, 0.42, -0.3), 32], ko: halv(X.ko, 1.75, 0.33), konara: nara(X.ko - 0.1, 0.4, 1.15), gris: halv(X.gris - 0.11, 1.65), grisnara: nara(X.gris - 0.02, 0.27, 1.1), lamm: halv(X.lamm + 0.06, 1.65), lammnara: nara(X.lamm + 0.06, 0.4, 1.05), hona: halv(X.hona + 0.12, 1.6, 0.26), honanara: nara(X.hona + 0.26, 0.24, 1.25), honasover: nara(X.hona - 0.02, 0.2, 0.95),
  par: halv(-0.58, 1.75, 0.3), lyktan: halv(-1.09, 2.5, 0.42), parnara: () => [v3(-0.6, 0.42, 1.3), v3(-0.6, 0.27, 0), 32], lada: () => [v3(0.94, 1.1, 4.3), v3(0.94, 1.28, LADZ), 34] };   // alla: som hel, men med hönan och kycklingarna (stjärnorna 5–8 är deras). lada: kon, lammet och grisen hela, stjärnorna i bild
// shortsen i helskärm (bara ?short): vad som står mitt i den stående bilden, se sikte i uppslag.js. Klippen: avsnitt/gor-shorts-ur-srt.py
const SIKTE = [[42.9,0.535,1.7,-0.06], [46.2,0.535,1.7,-0.06], [47.4,0.47,1.35,0.02], [51.55,0.47,1.35,0.02], [52.65,0.535,1.7,-0.06], [54.6,0.535,1.7,-0.06], [55.8,0.57,1.9,-0.06], [60.5,0.57,1.9,-0.06], [62.5,0.535,1.7,-0.06], [63.7,0.47,1.35,0.02], [66.84,0.47,1.35,0.02],
  [69.2,0.61,1.75,-0.06], [72.95,0.61,1.75,-0.06], [74.15,0.495,1.58,-0.04], [77.47,0.495,1.58,-0.04], [78.47,0.65,1.9,-0.06], [83,0.65,1.9,-0.06], [85.1,0.6,1.75,-0.06], [86.2,0.495,1.58,-0.04], [89.61,0.495,1.58,-0.04],
  [120.9,0.59,2.1,-0.1], [124.81,0.59,2.1,-0.1], [125.91,0.52,2.6,-0.1], [129.11,0.52,2.6,-0.1], [130.31,0.58,2.05,-0.1], [131.5,0.58,2.05,-0.1], [133.2,0.54,1.75,-0.06], [134.3,0.54,1.75,-0.06], [135.4,0.6,1.95,-0.08], [141,0.6,1.95,-0.08], [143.1,0.55,1.65,-0.04], [144.3,0.53,1.5,-0.02], [146.8,0.53,1.5,-0.02]];
const KAM = kamera(cam, VY, { fovGlid: true, sikte: SIKTE, blur: n => /nara/.test(n) ? 0.006 : /ko|gris|lamm|par/.test(n) ? 0.005 : 0.0025 });
KAM.vy(0, 'titel');
for (const [id, o, d, n] of [['02', -0.3, 2.6, 'hel'], ['05', 0, 2.4, 'trakt'], ['07', 0.9, 1.4, 'traktnara'], ['09', 0.1, 1.4, 'trakt'], ['10', 0, 2.4, 'ko'], ['11', -0.5, 1.2, 'konara'], ['12', -0.4, 1.1, 'ko'], ['13v', -0.1, 1.2, 'konara'],
  ['14', 0, 2.5, 'gris'], ['15', 0.1, 1.2, 'grisnara'], ['16a', -0.9, 1.0, 'gris'], ['16v', -0.1, 1.1, 'grisnara'], ['17', 0, 2.8, 'lamm'], ['18', -0.4, 1.0, 'lammnara'], ['19', -0.3, 2.9, 'par'], ['20a', -1.0, 1.2, 'lyktan'], ['20', 1.2, 1.5, 'parnara'], ['41', 0, 2.6, 'hona'], ['42', 0.1, 1.1, 'honanara'], ['43', 0.2, 1.2, 'hona'], ['44v', -0.1, 1.2, 'honasover'],
  ['21', 0, 2.4, 'lada'], ['24', 0, 2.2, 'himlen'], ['26', -0.4, 1.6, 'alla'], ['27', 0, 2.4, 'par'], ['28', -0.1, 1.5, 'himlen'], ['29', 0, 1.9, 'alla'], ['30', 0, 2.2, 'parnara']]) KAM.glid(S(id) + o, d, n);
KAM.irisVid(S('31') + 0.2, v3(X.ko - 0.13, SIDA + 0.3, 0.05), 420, { iris: [0, 1.1, 1.45, 2.2], len: true });

// ---- ljudet (som förra versionen) ----
const VOL = f => 0.7 * (NIV[f] ?? 1) / 0.4, BEA = { MOTORSTOPP: 'motorstopp', GASP_KO: 'gasp-ko', GASP_LAMM: 'gasp-lamm' }, AVS = 'avsnitt/093-god-natt-bondgarden-i-boken/';
const EXTRA = RAD.flatMap(r => (r.ljud || []).filter(l => l[3] || BEA[l[0]]).map(([f, o, v, x]) => ({ t: r.s + o, fil: BEA[f] ? `${AVS}ljud/bearbetade/${BEA[f]}.m4a` : `assets/ljud/effekter/${f}.m4a`, vol: VOL(f) * v / 0.7, ...x })));
EXTRA.push({ t: S('03'), fil: `assets/ljud/effekter/${MATTA[0]}.m4a`, vol: VOL(MATTA[0]) * MATTA[1] / 0.7, langd: DURATION - S('03'), loop: true, fadeIn: 3, fade: 2.5 });
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !l[3] && !BEA[l[0]]) })) }, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: [MATTA[0], 0], RIT: KR.RIT, extra: EXTRA });
