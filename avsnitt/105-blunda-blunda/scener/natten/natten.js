// 105 Blunda, blunda – Kritans musik, vaggvisan (format/kritans-musik.md). Sorten "saken växer": allt händer på samma kulle, och det som växer är natten.
// Solen går ner, stjärnorna tänds, månen kommer upp över den stora ladan och lyktan i ladan skruvas ner. Ladans dörrar står öppna, och inne i ladan
// lägger sig lammet i höet bredvid lyktan, kaninen kryper ner i sängen med nallen, och täcket dras upp (Sanna 2026-12-22: "use the big lada", "open doors and show bed inside",
// "sheep sleep in hay", "add little lykta next to lamb", "remove yellow house"; förlagan provbild/ladan-natt-1.jpeg). Månen har ett ansikte och gör refrängens koreografi (blundar, blundar, säger god natt), kaninen gör som månen.
// Mellanspelet: fem stjärnor dansar på ren nattblå botten. Vers 3: tre nya stjärnor på en, två, tre. Slutet: kritringen runt kaninens sovande ansikte.
// Himlen, kullarna, marken och lammet är 093:s (God natt, bondgården). Tiderna i ../../storyboard/takt.mjs (sångens tid, FORE 0).
//   node avsnitt/105-blunda-blunda/scener/render.mjs avsnitt/105-blunda-blunda/scener/natten --snabb
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, scenen, bild, lad, urklipp, djup, mat, kortmotor, djupskarpa, kamera, starta, figurKort, vink } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { djuret } from '/avsnitt/093-god-natt-bondgarden-i-boken/scener/garden/djuren.js';
import { SANG, SLAG, ORD, REFR, MELLAN, narmast } from '../../storyboard/takt.mjs';

const PI = Math.PI, C3 = h => new THREE.Color(h), DURATION = SANG + 0.2;
const RQ = '/assets/rekvisita/', PB = '/produktion/three-rum/popupbok/bilder/';
const SC = scenen(), { scen, cam, R } = SC; R.shadowMap.enabled = false;   // en mjuk kontaktskugga per sak, inga slagskuggor
const DOF = djupskarpa(SC);
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['34,40,52', 0.36, 0.2], mjuk: true }); KSKUGGA.opacity = 1.2;
const sl = i => SLAG[Math.max(0, Math.min(SLAG.length - 1, i))], slagNr = s => SLAG.findIndex(b => b >= s - 0.02);

// ---- var allt står ----
const LAX = 0.1, LAZ = -0.6, LADH = 1.9, BX = LAX - 0.27, SZ = LAZ + 0.13, KX = BX - 0.12, KZ = 0.02, LX = LAX + 0.27, LZ = LAZ + 0.1, LYX = LAX + 0.5, MX = 1.3, MY = 2.75;   // ladan, sängen inne i den, kaninen i dörröppningen, lammet i höet, lyktan

// ---- natten: himlens steg över sången (0 solnedgång … 6 djup blå natt, som 093) ----
const STEG = [[0, 0], [10.06, 0], [15.5, 1], [20, 2.1], [26, 2.9], [48, 3.6], [67, 4.2], [86, 4.8], [104, 5.3], [117, 5.7], [146, 6]];
const steg = t => { const i = Math.max(0, STEG.findLastIndex(([a]) => a <= t)), [a, x] = STEG[i], [b, y] = STEG[i + 1] || STEG[i]; return b === a ? x : lerp(x, y, mjuk((t - a) / (b - a))); };
const HIMMEL = [['#7CC0EC', '#FFDDAE', '#FFB56C'], ['#86A6E4', '#F9BDC0', '#FFA07A'], ['#6888D6', '#DDA5D0', '#F99C90'], ['#526FC4', '#AC90CF', '#E293AB'], ['#425CB0', '#807DC3', '#BC8BB8'], ['#364E9D', '#5E6DB5', '#8E82B9'], ['#2E458F', '#4A60A9', '#707BB6']].map(r => r.map(C3));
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
const SOL = platta(SOLB, 1.0, 1.0, -1.7, 1.8, -3.95, { color: '#FFD9A0' });
const MOLN = [[M1, 0.46, -3.4, 2.45], [M2, 0.34, -0.4, 3.55], [M3, 0.24, 2.9, 3.4], [M3, 0.22, -2.2, 3.7]].map(([b, h, x, y], i) => ({ m: platta(b, bredd(b, h), h, x, y, -4.08 - 0.004 * i), x, f: i % 2 ? 1 : -1 }));

// ---- månen med ansikte: ögonen ritas på en egen duk ovanpå (öppna, blundande u-bågar, aldrig halva), munnen ler ----
const MR = 0.42, MANEN = new THREE.Group(); MANEN.position.set(MX, MY, -3.9); scen.add(MANEN);
const MANBILD = new THREE.Mesh(new THREE.PlaneGeometry(2 * MR, 2 * MR), new THREE.MeshBasicMaterial({ map: MANB, transparent: true, alphaTest: 0.02 })); MANEN.add(MANBILD);
const ANS = duk(512, 512), AQ = ANS.getContext('2d'), ANST = tex(ANS), ANSM = new THREE.Mesh(new THREE.PlaneGeometry(2 * MR, 2 * MR), new THREE.MeshBasicMaterial({ map: ANST, transparent: true, depthWrite: false })); ANSM.position.z = 0.002; MANEN.add(ANSM);
const MANSKEN = sken(1.15, '255,236,180', 0.55); MANSKEN.liggande = true;
let ansForra = '';
function manAnsikte(blund, le) {   // blund 0/1, le 0–1 (större leende på god natt)
  const nyckel = blund + ':' + le.toFixed(2); if (nyckel === ansForra) return; ansForra = nyckel;
  AQ.clearRect(0, 0, 512, 512); AQ.strokeStyle = AQ.fillStyle = '#5A3A22'; AQ.lineCap = 'round';
  for (const x of [196, 300]) { if (blund) { AQ.lineWidth = 13; AQ.beginPath(); AQ.arc(x, 214, 24, 0.15 * PI, 0.85 * PI); AQ.stroke(); }
    else { AQ.beginPath(); AQ.ellipse(x, 222, 17, 21, 0, 0, 7); AQ.fill(); AQ.fillStyle = '#fff'; AQ.beginPath(); AQ.arc(x - 6, 213, 6.5, 0, 7); AQ.fill(); AQ.fillStyle = '#5A3A22'; } }
  AQ.fillStyle = 'rgba(240,140,130,0.45)'; for (const x of [166, 334]) { AQ.beginPath(); AQ.ellipse(x, 272, 26, 17, 0, 0, 7); AQ.fill(); }
  AQ.lineWidth = 12; AQ.beginPath(); AQ.arc(250, 262, 30 + 12 * le, (0.2 - 0.06 * le) * PI, (0.8 + 0.06 * le) * PI); AQ.stroke(); ANST.needsUpdate = true;
}

// ---- stjärnorna: fem på "fler och fler", fler i refräng 2, tre på en, två, tre i vers 3 ----
const STB = (() => { const c = duk(160, 160), q = c.getContext('2d'), p = (a, b) => { q.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? b : a, v = -PI / 2 + i * PI / 5; q.lineTo(80 + r * Math.cos(v), 84 + r * Math.sin(v)); } q.closePath(); }; q.lineJoin = 'round'; p(72, 38); q.fillStyle = '#fff'; q.fill(); p(60, 29); q.fillStyle = '#F9D650'; q.fill(); return tex(c); })();
const STJ_T = [ORD.stjarnorna, ORD.fler[0], ORD.fler[1], sl(slagNr(ORD.fler[1]) + 1), sl(slagNr(ORD.fler[1]) + 2), ...[0, 2, 4].map(i => sl(slagNr(REFR[1].igen[0]) + 1 + i)), ORD.en, ORD.tva, ORD.tre];
const STJ_P = [[-1.6, 3.0], [-0.65, 3.55], [0.25, 3.1], [-2.4, 3.6], [2.3, 3.5], [-3.1, 2.9], [0.0, 3.95], [3.0, 2.95], [-1.9, 2.4, 1.25], [-1.05, 2.65, 1.25], [-0.2, 2.35, 1.25]];
const STJARNOR = STJ_P.map(([x, y, k = 1], i) => ({ m: platta(STB, 0.28 * k, 0.28 * k, x, y, -3.85), s: sken(0.4 * k, '255,232,160', 0.55), x, y, k, t: STJ_T[i] }));
for (const s of STJARNOR) { s.s.position.set(s.x, s.y, -3.86); s.s.liggande = true; }
const SMA = []; for (let i = 0; SMA.length < 90 && i < 2000; i++) { const x = -6.2 + 12.4 * ((i * 0.6180339) % 1), y = 1.75 + 3.4 * ((i * 0.7548777 + 0.31) % 1);
  if (Math.hypot(x - MX, y - MY) < 0.6 || STJARNOR.some(s => Math.hypot(x - s.x, y - s.y) < 0.32) || SMA.some(s => Math.hypot(x - s.x, y - s.y) < 0.34)) continue;
  const m = sken(0.022 + 0.022 * ((i * 0.37) % 1), '238,242,255', 1, [[0, 1], [0.25, 0.75], [0.55, 0.15], [1, 0]]); m.position.set(x, y, -4.0); SMA.push({ m, a: 0.35 + 0.45 * ((i * 0.53) % 1), f: i * 2.3, w: 0.6 + 0.9 * ((i * 0.29) % 1), d: (i * 0.41) % 1 }); }

// ---- marken och kullarna (093): få, långa linjer ----
{ const t = tex(krit(2048, 1600, ['#86C95A', '#A3DB78', '#6DB548'])); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(16 / 3.2, 8 / 2.5);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.1); scen.add(g); }
const KULLAR = [[['#93CB7E', '#A6D892', '#80BC6B'], -3.1, 1.25, 5.2, 0.26, 0.05, 0.35, 0.34], [['#7CC25E', '#91CF75', '#6AB24D'], -2.4, 0.78, 4.2, -0.15, 0.04, 0.1, 0.18]].map(([farg, z, hojd, rutaB, a, b, dx, dis]) => {
  const W = 2048, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.018 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const t = tex(q); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = 22 / rutaB; t.offset.x = dx; const m = new THREE.Mesh(new THREE.PlaneGeometry(22, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.02, z); scen.add(m); return { m, dis }; });
const B = Object.fromEntries(await Promise.all(Object.entries({ t1: PB + 'trad-var-1.png', t3: PB + 'trad-var-3.png', lada: RQ + 'ladan-oppen/cut/ladan-oppen.png', ho: RQ + 'hotuss/cut/hotuss.png', lykta: '/avsnitt/093-god-natt-bondgarden-i-boken/grind2/kort/lampan.png', buske: RQ + 'blabarsbuske/cut/blabarsbuske.png', vit: RQ + 'blomgrupper/cut/lag-gul.png', tuva: RQ + 'grastuvor/cut/tuva-bred.png',
  sang: RQ + 'sangen/cut/sangen.png', tacke: RQ + 'tacket/cut/tacket.png', nalle: RQ + 'nalle/cut/nalle-v2-ljus-tunn.png' }).map(async ([n, f]) => [n, await lad(f)])));
const SAKER = [['t1', 1.45, -2.75, -0.95, 1], ['t3', 1.1, 3.1, -1.25, 1], ['buske', 0.3, -3.6, -0.6, 1], ['vit', 0.14, -1.25, -0.25, 2], ['tuva', 0.07, -2.0, 0.45, 2], ['tuva', 0.06, 0.9, 0.42, 2], ['tuva', 0.06, 2.4, 0.2, 2]]
  .map(([n, h, x, z, vaj], i) => ({ ...kort(B[n], h, x, z, { y: SIDA - 0.012 * h }), vajar: vaj === 1 ? 0.008 : vaj ? 0.03 : 0, fas: i * 1.7 }));

// ---- den stora ladan med öppna dörrar (Flow 2026-12-22). Kortet sänks så att höet i dörröppningen ligger i marknivå ----
const LADW = bredd(B.lada, LADH), LADY = SIDA - 0.075 * LADH; kort(B.lada, LADH, LAX, LAZ, { y: LADY });
const FONSTER = (() => { const x = LAX, y = LADY + (1 - 0.279) * LADH, r = 0.05 * LADW, c = duk(128, 128), q = c.getContext('2d'), g = q.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, '#FFF0B8'); g.addColorStop(0.8, '#FFD47A'); g.addColorStop(1, '#F2B95C'); q.fillStyle = g; q.fillRect(0, 0, 128, 128);
  const m = platta(tex(c), 1, 1, x, y, LAZ + 0.004, { transparent: true, alphaTest: 0, alphaToCoverage: false }); m.geometry = new THREE.CircleGeometry(r, 40); m.scale.y = 1.12; const s = sken(0.5, '255,205,120', 0.6); s.position.set(x, y, LAZ + 0.01);
  return { x, y, satt(e) { m.material.opacity = e; s.material.opacity = e; m.visible = s.visible = e > 0.01; } }; })();
// lyktan bredvid lammet: varmt sken och ett punktljus som värmer ladans insida; skruvas ner (inte av) på "ljus"
const LYH = 0.3, LYKTA = kort(B.lykta, LYH, LYX, LZ + 0.02, { y: SIDA - 0.004 }), LYW = bredd(B.lykta, LYH), LYG = v3(LYX + (655 / 854 - 0.5) * LYW, SIDA + (1 - 760 / 1455) * LYH, LZ + 0.03);
const LYS = sken(0.32, '255,196,110', 0.8), LYS2 = sken(0.75, '255,190,110', 0.35), LYP = new THREE.PointLight('#FFB872', 0, 1.6, 1.2); LYS.position.copy(LYG); LYS2.position.copy(LYG); LYP.position.set(LYG.x - 0.2, LYG.y + 0.15, LYG.z + 0.3); scen.add(LYP);
// höet under lammet: tussar nedsänkta i ladans golv, bara topparna syns (093)
{ const n = 7, b = 0.46; for (let i = 0; i <= n; i++) { const u = i / n - 0.5, kant = 1 - 0.5 * (2 * u) ** 4; for (const [dz, h] of [[-0.06, 0.14], [0.07, 0.11]]) kort(B.ho, h + 0.012 * ((i * 7) % 3), LX + u * b, LZ + dz + 0.0025 * ((i * 5) % 4), { y: SIDA - 0.05 - 0.04 * (1 - kant), flik: false }); } }
const LJUS_AV = ORD.ljus;

// ---- sängen, nallen och täcket ----
const SH = 0.3, SW = bredd(B.sang, SH), MADR = SIDA + 0.57 * SH;
const SANGEN = kort(B.sang, SH, BX, SZ, { y: SIDA - 0.004 });
const NH = 0.13, NALLE = platta(B.nalle, bredd(B.nalle, NH), NH, 0, 0, 0, { side: THREE.DoubleSide }); NALLE.geometry.translate(0, NH / 2, 0); NALLE.material = urklipp(B.nalle); NALLE.material.side = THREE.DoubleSide;
const TH = 0.15, TW = bredd(B.tacke, TH), TACKE = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH).translate(-TW / 2, 0, 0), urklipp(B.tacke)); scen.add(TACKE);   // origo i fotändan (höger): täcket dras upp åt vänster

// ---- lammet (093:s levande rigg): står i höet i ladan och tittar sig omkring, lägger sig i höet på "lägger sig", sover ----
const LAMM = await djuret(scen, 'lamm', 0.36, KSKUGGA);
const blink = (t, f) => ((t + f) % 3.7) < 0.13 || ((t + f) % 9.1) > 8.97;
const LAGG0 = ORD.lagger - 0.2, LAGGD = 1.6;
function lammet(t) {
  const k = mjuk((t - LAGG0) / LAGGD), sov = t > LAGG0 + LAGGD * 0.8, vaken = 1 - k, u = ((t + 1.3) % 6.2);
  const bet = vaken * Math.max(bump(0.4, 2.2, u, 0.4), 0) * (t < LAGG0 - 0.8 ? 1 : 0);   // böjer sig ner och betar
  LAMM.satt({ x: LX, z: LZ, k, andas: sov ? 0.016 * Math.sin(2 * PI * t / 3.8) : 0.009 * Math.sin(2 * PI * t / 2.6), blund: sov || blink(t, 4.1),
    huvud: -14 * bet + vaken * 1.5 * Math.sin(2 * PI * t / 3.1) + (sov ? 1.1 * Math.sin(2 * PI * t / 3.8 - 0.6) : 0), oron: [0, 1].map(i => vaken * 3 * Math.sin(2 * PI * t / 3.1 + i)),
    svans: 9 * Math.sin(2 * PI * t / 1.9) * (sov ? 0.3 : 0.6), luta: vaken * 0.7 * Math.sin(2 * PI * t / 5.2), hoger: false });
}

// ---- kaninen (Kanel, v2-riggen): står vid sängen, gör som månen i refrängen, hoppar upp i sängen och lägger sig, somnar i vers 3 ----
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER, TOPP = 31, KH = 0.36, G = L.figur(512, FOT, 1, $('figurer'));
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: KH, blink: 31, hog: 0.008, kontakt: false, kant: 1 }), { m: kanin } = FIG; kanin.name = 'kaninen';
const KSK = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.06), KSKUGGA); KSK.rotation.x = -PI / 2; KSK.renderOrder = 1; scen.add(KSK);
const HOPP = [narmast(ORD.kryper) - 0.55, narmast(ORD.kryper)], LIGG0 = ORD.nerB - 0.2, LIGGD = 3.2, SOMNAR = ORD.still - 0.2, KBX = BX + 0.04, LIGGY = 0.13;   // KBX: mitt på madrassen
// refrängens koreografi (samma varje gång): blunda → blundar, blunda → blundar och lutar huvudet, god natt → månen ler och nickar, kaninen vinkar (står) eller ler (ligger)
const blundar = t => REFR.some(r => r.blunda.some(a => t > a - 0.05 && t < a + 0.55));
const lutar = t => REFR.reduce((s, r) => s + [1, 3].reduce((u, j) => u + bump(r.blunda[j] - 0.1, r.blunda[j] + 1.0, t, 0.25), 0), 0);
const godnatt = t => REFR.reduce((s, r) => s + r.godnatt.reduce((u, a) => u + bump(a - 0.1, a + 1.6, t, 0.3), 0), 0);
function kaninen(t) {
  let f = L.NEUTRAL, p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  const ligger = t > LIGG0, sover = t > SOMNAR, refr = REFR.findIndex(r => t > r.blunda[0] - 1 && t < r.igen[1] + 1.5);
  if (!ligger) {
    [f, p] = L.vila(f, p, t); p = { ...p, armar: [0, 0], fram: [0, 0] };
    const g = Math.sin(PI * (t - SLAG[0]) / 0.558); p.luta = (p.luta || 0) + 1.6 * g; p.oron = [-3 * g, 3 * g];   // gungar lugnt i takt
    if (blundar(t)) f = L.blanda(f, 'sover', 1); p.luta += 7 * lutar(t);
    const gn = REFR[0].godnatt.find(a => t > a - 0.1 && t < a + 1.7); if (gn != null) { f = L.blanda(f, 'glad', 1); [f, p] = vink(f, p, t - gn + 0.1, 1.8, false); }
    f = L.blanda(f, 'somnig', 0.5 * bump(REFR[0].igen[0] - 0.3, REFR[0].igen[0] + 1.6, t, 0.3) + 0.5 * bump(REFR[0].igen[1] - 0.3, REFR[0].igen[1] + 1.6, t, 0.3));
  } else {
    [f, p] = L.laggaSig(L.NEUTRAL, L.POSE0, t - LIGG0, LIGGD, false, false);
    if (sover || blundar(t)) f = L.blanda(f, 'sover', 1);
    else if (godnatt(t) > 0.5) f = L.blanda(f, 'glad', 1);
  }
  L.rita(G, f, p);
  // var kortet står: bredvid sängen, ett hopp upp på madrassen, sedan ligger hon kvar
  const e = k01((t - HOPP[0]) / (HOPP[1] - HOPP[0])), x = lerp(KX, KBX, mjuk(e)), y = lerp(SIDA, MADR, mjuk(e)) + 0.09 * Math.sin(PI * e) - LIGGY * mjuk((t - LIGG0 - 1.8) / 1.6);   // liggande sjunker hon ner i madrassen
  kanin.position.set(x, y, lerp(KZ, SZ + 0.012, mjuk(e))); FIG.y = y;
  KSK.visible = t < HOPP[0] + 0.2; KSK.position.set(KX, SIDA + 0.0012, KZ + 0.01);
}
// nallen: sitter vid huvudgaveln, lägger sig ner bredvid kaninen på "ligger", glider tätt intill på "tätt intill"
function nallen(t) {
  const ner = mjuk((t - ORD.ligger + 0.1) / 0.6), intill = mjuk((t - ORD.tatt) / 1.4);   // sitter kvar, lutar sig lite på "ligger" och glider tätt intill
  NALLE.position.set(BX - 0.2 + 0.07 * intill, MADR - 0.02, SZ + 0.022); NALLE.rotation.z = -0.18 * ner; }
// täcket: ligger ihopdraget vid fotändan, dras upp till kaninens hals på "tätt intill" (glider, viks aldrig)
function tacket(t) { const k = mjuk((t - ORD.tatt + 0.3) / 1.6); TACKE.position.set(BX + SW * 0.43, MADR - 0.035, SZ + 0.03); TACKE.scale.x = lerp(0.32, 0.92, k); }

// ---- mellanspelet: fem stjärnor dansar på ren nattblå botten (scenen med bara saken). Hela gruppen står långt bort, kameran klipper dit ----
const DX = 40, DANS = new THREE.Group(); DANS.position.set(DX, 1, 0); scen.add(DANS);
{ const c = duk(64, 64), q = c.getContext('2d'); q.fillStyle = '#34479A'; q.fillRect(0, 0, 64, 64); const m = new THREE.Mesh(new THREE.PlaneGeometry(12, 7), new THREE.MeshBasicMaterial({ map: tex(krit(1024, 600, ['#34479A', '#3C51A8', '#2E408E'], 0.5)) })); m.position.z = -1.5; DANS.add(m); }
const DSTJ = [-0.9, -0.45, 0, 0.45, 0.9].map((x, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.36), new THREE.MeshBasicMaterial({ map: STB, transparent: true, alphaTest: 0.3 })); m.position.set(x, 0, 0); DANS.add(m); return { m, x, i }; });
const D0 = narmast(MELLAN[0]), D1 = sl(slagNr(D0) + 16);   // 16 slag på ren botten
function dansen(t) {
  DANS.visible = t > D0 - 0.3 && t < D1 + 0.3; if (!DANS.visible) return;
  const i = slagNr(t) - 1, a = sl(i), b = sl(i + 1), u = k01((t - a) / (b - a)), nr = i - slagNr(D0);   // u: var i slaget, nr: slagets nummer i dansen
  const sida = (nr % 2 ? 1 : -1), luta = lerp(-sida, sida, mjuk(u)) * 0.2;   // tyngden byter sida på varje slag
  const stor = nr === 14 ? Math.sin(PI * k01((t - a) / (sl(i + 2) - a))) : 0;   // ett stort hopp före klippet ut
  for (const { m, x, i: j } of DSTJ) { m.rotation.z = luta; m.position.x = x + 0.03 * Math.sin(PI * (t - D0) / ((D1 - D0) / 2)); m.position.y = 0.06 * Math.sin(PI * u) * (nr % 4 === 3 ? 1.6 : 1) + 0.3 * stor + 0.02 * Math.sin(j); m.scale.setScalar(1 + 0.08 * (1 - Math.abs(Math.cos(PI * u)))); }
}

// ---- titeln: en färg, mitt i bild, bokstav för bokstav i himlen ----
const studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
const TITEL = await titeln(scen, 'Blunda, blunda', 0.46, '#4B4BB0', 3); TITEL.G.position.set(0, 3.0, -3);
const UT = 5.0;
function titeln_(t) { TITEL.G.visible = t < UT + 1; if (TITEL.G.visible) for (const { o, i } of TITEL.lista) { const e = studs((t - 0.35 - 0.08 * i) / 0.4) * (1 - mjuk((t - UT - 0.035 * i) / 0.22)); o.visible = e > 0.01; o.position.y = 0.025 * Math.sin(PI * (0.6 * t - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(PI * (0.3 * t - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }

// ---- himlen, månen och stjärnorna vid t ----
const BAS = C3('#fff');
function natten(t) { const s = steg(t);
  mellan(HIMMEL, s, (p, q, k) => ['a', 'b', 'c'].forEach((n, i) => HMAT.uniforms[n].value.copy(p[i]).lerp(q[i], k)));
  mellan(LJUS, s, (p, q, k) => { hemi.color.copy(p[0]).lerp(q[0], k); hemi.groundColor.copy(hemi.color).multiplyScalar(0.72); hemi.intensity = lerp(p[1], q[1], k); sol.color.copy(p[2]).lerp(q[2], k); sol.intensity = lerp(p[3], q[3], k); });
  const ned = mjuk((t - ORD.solen) / 4.6); SOL.position.y = 1.8 - 2.2 * ned; SOL.material.color.set('#FFE2A8').lerp(C3('#FF9A5C'), ned); HMAT.uniforms.sol.value.set(-1.7, SOL.position.y, 1 - 0.6 * ned - 0.4 * k01(s - 1));
  for (const { m, dis } of KULLAR) { m.material.emissive.copy(HMAT.uniforms.c.value); m.material.emissiveIntensity = dis; }
  const mo = 1 - k01((s - 1.4) / 1.4);
  for (const { m, x, f } of MOLN) { m.visible = mo > 0.01; Object.assign(m.material, { transparent: true, alphaTest: 0.01, alphaToCoverage: false, opacity: mo }); m.position.x = x + f * 0.003 * t; m.material.color.copy(BAS).lerp(HMAT.uniforms.c.value, 0.35 + 0.1 * s).multiplyScalar(1 - 0.055 * s); }
  // månen kommer upp bakom huset på "Månen" och lyser upp på "lyser"
  const upp = mjuk((t - ORD.manen + 1.6) / 2.2), lys = mjuk((t - ORD.lyser) / 1.2); MANEN.visible = upp > 0.01; MANEN.position.y = MY - 1.1 * (1 - upp);
  MANBILD.material.opacity = ANSM.material.opacity = upp; MANBILD.material.color.set('#C9C0D6').lerp(BAS, 0.4 + 0.6 * lys);
  MANSKEN.position.set(MX, MANEN.position.y, -3.91); MANSKEN.material.opacity = upp * (0.15 + 0.6 * lys) * (1 + 0.04 * Math.sin(t * 1.05));
  // månens koreografi: blundar på varje "blunda", lutar sig på andra "blunda", ler och nickar på "god natt"; blundar sist i refräng 3 och fortsätter sova
  const gn = Math.min(1, godnatt(t)), sist = t > REFR[2].igen[1] - 0.1;
  manAnsikte(blundar(t) || sist ? 1 : 0, gn); MANEN.rotation.z = 0.12 * Math.min(1, lutar(t)) + 0.05 * Math.sin(2 * PI * t / 4.4) * (1 - gn) + 0.07 * gn * Math.sin(PI * 2 * (t % 0.558) / 0.558);
  MANEN.scale.setScalar(1 + 0.05 * gn);
  STJARNOR.forEach(({ m, s: gl, t: t0 }, i) => { const e = reser((t - t0) / 0.45), i3 = i >= 8 ? bump(t0, t0 + 1.2, t, 0.2) : 0; m.visible = e > 0.01;
    m.scale.setScalar(Math.max(0.01, e) * (1 + 0.25 * bump(t0 + 0.35, t0 + 0.9, t, 0.2) + 0.3 * i3 + 0.05 * Math.sin(t * 0.9 + i * 2))); m.rotation.z = 0.06 * Math.sin(t * 0.7 + i); gl.material.opacity = e * (0.45 + 0.3 * i3 + 0.12 * Math.sin(t * 1.3 + i * 2)); });
  for (const { m, a, f, w, d } of SMA) { const e = k01((s - 2.4 - 2 * d) / 1.2); m.visible = e > 0.01; m.material.opacity = e * a * (0.65 + 0.35 * Math.sin(t * w + f)); }
  for (const k of SAKER) if (k.vajar) k.m.rotation.z = k.vajar * Math.sin(2 * PI * t / 4.6 + k.fas);
  const tand = k01((s - 0.8) / 1.0), ner = 1 - 0.6 * mjuk((t - LJUS_AV) / 0.4), fl = 1 + 0.04 * Math.sin(t * 5.1) + 0.03 * Math.sin(t * 8.3);
  FONSTER.satt(tand * (1 - mjuk((t - LJUS_AV) / 0.3))); LYS.material.opacity = 0.9 * tand * ner * fl; LYS2.material.opacity = tand * ner * fl; LYP.intensity = 1.4 * tand * ner * fl;
}

// ---- overlay: siffrorna vid de tre nya stjärnorna och zzz över den som sover ----
function siffror(t) { if (t < ORD.en - 0.5 || t > ORD.alla + 1) return ''; return STJARNOR.slice(8).map(({ m }, i) => { const p = m.position.clone().project(cam), x = (p.x + 1) * 960, y = (1 - p.y) * 540;
  return klistermarke(t, { x, y: y + 120, d: 96, t0: STJARNOR[8 + i].t + 0.05, t1: ORD.alla + 0.6, siffra: String(i + 1), tilt: [-5, 4, -3][i] }); }).join(''); }
function zzz(t, t0, w) { if (t < t0) return ''; const p = w.clone().project(cam), x = (p.x + 1) * 960, y = (1 - p.y) * 540, sk = 1.6 / cam.position.distanceTo(w); if (sk < 0.45 || x < -100 || x > 2020) return ''; let h = '';
  for (let j = 0; j < 3; j++) { const u = (((t - t0) / 4.8 + j / 3) % 1 + 1) % 1; if (t - t0 < (1 - j / 3) * 4.8 && j && u > (t - t0) / 4.8) continue; const op = Math.sin(PI * u) ** 0.7 * mjuk((sk - 0.45) / 0.2), s = (34 + 40 * u) * sk;
    h += `<text x="${(x + (30 + 70 * u + 10 * Math.sin(u * 8)) * sk).toFixed(1)}" y="${(y - (10 + 190 * u) * sk).toFixed(1)}" font-family="Fredoka, sans-serif" font-weight="700" font-size="${s.toFixed(1)}" fill="#7F8FE0" stroke="#fff" stroke-width="${(s * 0.16).toFixed(1)}" paint-order="stroke" opacity="${op.toFixed(2)}">z</text>`; } return h; }

async function bildruta(t) {
  natten(t); titeln_(t); lammet(t); kaninen(t); nallen(t); tacket(t); dansen(t);
  for (const m of SKEN) if (!m.liggande) m.quaternion.copy(cam.quaternion);
  scen.updateMatrixWorld(true);
  await FIG.textur(t);
  $('ov').innerHTML = siffror(t) + zzz(t, ORD.angen + 0.6, LAMM.punkt([330, 250])) + zzz(t, SOMNAR + 1.0, v3(ANS3.x + 0.02, ANS3.y + 0.06, SZ + 0.05));
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: lugna glidningar, högst tre bilder per refräng; raka klipp till och från den rena botten ----
const ANS3 = v3(BX, 0.33, SZ);   // kaninens ansikte när hon ligger (mätt i stillbilden 71 s)
const VY = {
  titel: () => [v3(0, 2.4, 2.4), v3(0, 2.95, -3.9), 32],
  hel: () => [v3(0.1, 1.05, 4.5), v3(0.1, 0.95, -0.8), 34],
  himlen: () => [v3(-0.3, 2.0, 2.6), v3(-0.3, 3.0, -3.9), 34],
  hus: () => [v3(0.55, 1.15, 3.2), v3(0.7, 1.75, -2), 32],   // ladan och månen
  husnara: () => [v3(LAX, FONSTER.y - 0.05, 1.0), v3(LAX, FONSTER.y - 0.25, LAZ), 32],   // fönstret och lyktan
  kanin: () => [v3(KX + 0.1, 0.3, KZ + 1.2), v3(KX + 0.12, 0.2, KZ), 30],
  mane: () => [v3(MX - 0.15, MY - 0.35, 0.8), v3(MX, MY, -3.9), 15],   // långt bort och smal vinkel: glidningen går aldrig ner genom kullarna
  par: () => [v3(KX - 0.1, 0.16, KZ + 1.35), v3(KX + 0.6, 0.85, -1.6), 34],   // lågt: kaninen nere till vänster, månen uppe till höger
  lamm: () => [v3(LX + 0.05, 0.32, LZ + 1.0), v3(LX + 0.05, 0.2, LZ), 30],
  sang: () => [v3(BX + 0.2, 0.42, SZ + 1.45), v3(BX + 0.2, 0.26, SZ), 32],
  sangnara: () => [v3(BX - 0.04, 0.4, SZ + 0.85), v3(BX - 0.04, 0.24, SZ), 30],
  parsang: () => [v3(BX - 0.1, 0.24, SZ + 1.3), v3(BX + 0.7, 0.9, -1.8), 34],
  ansikte: () => [v3(ANS3.x - 0.02, ANS3.y + 0.04, SZ + 0.6), v3(ANS3.x, ANS3.y - 0.02, SZ), 30],
  dans: () => [v3(DX, 1, 2.2), v3(DX, 1, 0), 32],
};
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /nara|ansikte/.test(n) ? 0.006 : /kanin|lamm|sang$/.test(n) ? 0.004 : /mane|dans/.test(n) ? 0 : 0.0025 });
KAM.vy(0, 'titel');
const R1 = REFR[0], R2 = REFR[1], R3 = REFR[2];
const PLAN = [[UT + 0.1, 3.6, 'hel'], [12.6, 1.6, 'himlen'], [16.7, 1.8, 'hus'], [20.9, 1.4, 'husnara'],
  [narmast(R1.blunda[0] - 1.0), 0, 'mane'], [narmast(R1.godnatt[0] - 0.5), 0, 'kanin'], [R1.blunda[2] - 1.2, 1.3, 'par'],
  [46.0, 1.8, 'lamm'], [ORD.kaninen - 0.6, 1.2, 'sang'], [ORD.nallen - 0.8, 1.1, 'sangnara'],
  [narmast(R2.blunda[0] - 1.0), 0, 'mane'], [narmast(R2.godnatt[0] - 0.5), 0, 'sangnara'], [R2.blunda[2] - 1.2, 1.3, 'parsang'],
  [ORD.en - 1.6, 1.3, 'himlen'], [ORD.alla - 0.3, 2.0, 'hel'], [narmast(R3.blunda[0] - 1.0), 0, 'mane'], [narmast(R3.godnatt[0] - 0.5), 0, 'sangnara'], [R3.blunda[2] - 1.2, 1.4, 'parsang'], [R3.igen[1] + 0.6, 4.0, 'ansikte'],
  [D0, 0, 'dans'], [D1, 0, 'lamm'], [D1 + 2.4, 2.2, 'sangnara']].sort((a, b) => a[0] - b[0]);   // raka klipp (d 0) på slaget till och från den rena botten
let forra = 0; for (const [t, d, n] of PLAN) { if (t < forra) console.warn('vyerna överlappar', t, n); forra = t + d; d ? KAM.glid(t, d, n) : KAM.vy(t, n); }
const IRIS0 = DURATION - 2.35; KAM.irisVid(IRIS0, ANS3.clone().setZ(SZ + 0.02), 300, { iris: [0, 1.1, 1.45, 2.2], len: true });

// ---- ljudet: sången oförändrad (vol 2,5 × 0,4 = 1) och få, svaga effekter på handlingen ----
const E = (f, t, vol, o = {}) => ({ t, fil: `assets/ljud/effekter/${f}.m4a`, vol, ...o });
const EXTRA = [{ t: 0, fil: 'avsnitt/105-blunda-blunda/sang.m4a', vol: 2.5 }, E('swoosh/swoosh-1', UT + 0.1, 0.35),
  ...STJARNOR.map(({ t }, i) => E('glimt/glimt-1', t - 0.03, i >= 8 ? 0.35 : 0.2)), E('lampa-klick/lampa-klick-1', LJUS_AV - 0.05, 0.4), E('landa-mjuk/landa-mjuk-1', HOPP[1] - 0.03, 0.35)];
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, KAM.plan(DURATION), bildruta, { rost: '', vol: () => 1, matta: ['syrsor-slinga/syrsor-slinga-1', 0.06], RIT: [], extra: EXTRA });
