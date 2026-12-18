// Skogen: prov 2026-12-18 på färgernas utgångsläge (stil/art-direction-v2.md, Sanna: "i really like this color combo") i Kritans musiks
// papperskort (format/kritans-musik.md). Pappersvit himmel är den neutrala ytan, lövverket är färgfältet (gulgrönt nära, teal längre bort),
// stammarna är varmt bruna och de röda svamparna är de små varma klickarna.
// Ny sorts scen, "in i skogen": kameran börjar bland trädtopparna och åker ner och IN mellan stammarna (i djupled, inte längs med som 082),
// fram till det stora trädet, där lammet tittar fram. Inget nytt ljud: skogsljud och effekter ur banken, ingen sång.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, djup, kortmotor, figurKort, renaOgon, vink, ljuset, DAGSLJUS, djupskarpa, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = 19, PI = Math.PI;
const PAPPER = '#FAF8F2', KANT = '#FFFDF6';
const ton = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)).toString(16).padStart(2, '0'); }).join('');
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, f, ton(f, 0.1), ton(f, -0.1), n); return c; };   // en färg → krita med ljusa och mörka streck ton i ton

// ---- färgerna: allt på ett ställe, så att de går att prova om ----
const GRON = { nara: '#8AC63F', mitt: '#4DAE55', bak: '#2C9E82', stor: '#3FA65A' },   // nära gulgrönt, längre bort blågrönt
      BRUN = { nara: '#7B4A28', mitt: '#8A5A36', bak: '#8E6E58', stor: '#6E4022' },
      MARK = '#B7D985', DIS = ['#86C6B2', '#B9DDD0'];                                  // mossan, och de två raderna skog längst bort (ljusare ju längre bort)

scen.background = new THREE.Color(PAPPER);   // himlen: rent papper, ingen krita och inga moln (087: "odd texture to blue sky")

// ---- ett klubbträd: tre runda klumpar på en stam, vit klistermärkeskant runt hela, den översta klumpen ljusast ----
function tradBild({ w = 720, h = 1320, stam = 0.27, sb = 0.15, gron, brun, kant = 13, fro = 1 }) {
  const c = duk(w, h), x = c.getContext('2d'); let r = fro * 7919; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const C = h * (1 - stam), mx = w / 2, b = sb * w, y0 = C * 0.88;
  const klump = [[0.79, 0.455], [0.5, 0.41], [0.215, 0.345]].map(([cy, rx]) => ({ cx: mx + (R() - 0.5) * 0.05 * w, cy: kant + cy * (C - kant), rx: rx * w - kant, ry: 0.215 * (C - kant) }));
  const delar = [q => { q.moveTo(mx - b / 2, y0); q.lineTo(mx + b / 2, y0); q.quadraticCurveTo(mx + b / 2, h * 0.93, mx + b * 0.72, h + 30); q.lineTo(mx - b * 0.72, h + 30); q.quadraticCurveTo(mx - b / 2, h * 0.93, mx - b / 2, y0); },
    ...klump.map(k => q => q.ellipse(k.cx, k.cy, k.rx, k.ry, 0, 0, 2 * PI))];
  x.fillStyle = x.strokeStyle = KANT; x.lineWidth = 2 * kant; x.lineJoin = 'round';
  for (const d of delar) { x.beginPath(); d(x); x.fill(); x.stroke(); }
  [brun, ton(gron, -0.1), gron, ton(gron, 0.1)].forEach((f, i) => { x.save(); x.beginPath(); delar[i](x); x.clip(); x.drawImage(krit(w, h, f), 0, 0); x.lineCap = 'round';
    if (!i) { x.strokeStyle = ton(brun, -0.25); x.globalAlpha = 0.45; x.lineWidth = w * 0.008;   // barken: några vågiga streck i en mörkare brun
      for (let k = 0; k < 4; k++) { const u = mx + (k - 1.5) * b * 0.24; x.beginPath(); for (let y = y0; y < h; y += 20) x.lineTo(u + 5 * Math.sin(y * 0.02 + k * 2), y); x.stroke(); } }
    else { const k = klump[i - 1]; x.strokeStyle = 'rgba(255,255,255,.3)'; x.lineWidth = w * 0.011;   // lövstreck: en liten knippa ljusa streck uppe till vänster
      for (let j = 0; j < 6; j++) { const u = k.cx - k.rx * (0.6 - 0.09 * j), v = k.cy - k.ry * (0.1 + 0.25 * R()); x.beginPath(); x.moveTo(u, v); x.lineTo(u + w * 0.03, v - w * (0.05 + 0.03 * R())); x.stroke(); } }
    x.restore(); });
  return tex(c);
}
const TRAD = Object.fromEntries(['nara', 'mitt', 'bak'].map(n => [n, [1, 2].map(f => tradBild({ gron: GRON[n], brun: BRUN[n], fro: f, stam: 0.25 + 0.04 * f, kant: n === 'bak' ? 17 : 13 }))]));
TRAD.lag = [tradBild({ gron: GRON.mitt, brun: BRUN.mitt, fro: 3, stam: 0.16, w: 820, h: 1200 })];                       // lågt träd: kronan börjar i lammets höjd
TRAD.stor = [tradBild({ gron: GRON.stor, brun: BRUN.stor, fro: 4, stam: 0.6, sb: 0.34, w: 1340, h: 2700, kant: 11 })];   // det stora trädet: stammen är bredare än lammet, kronan bred nog att synas över skogen

// ---- marken: ljus mossa, bara kritans korn. Tar inte emot solens skugga (en skugga per sak) ----
{ const c = krit(2048, 1536, MARK, 0.5);   // inga långa streck: i kamerans låga vinkel blev de tunna vita repor
  const t = tex(c); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(5, 5);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshLambertMaterial({ map: t })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.5); scen.add(g); }

// ---- skogen längst bort: två rader trädtoppar i en lång linje, utan vit kant (rena linjer i bakgrunden, 089) ----
DIS.forEach((f, i) => { const bredd = 15, hojd = [0.78, 1.08][i], z = [-2.1, -2.9][i], per = [0.62, 0.8][i], W = 4096, H = Math.round(W * hojd / bredd), px = W / bredd, c = duk(W, H), x = c.getContext('2d');
  x.beginPath(); x.moveTo(0, H); for (let u = 0; u <= W; u += 6) { const a = u / px / per + i * 0.37; x.lineTo(u, (0.02 + 0.15 * (1 - Math.abs(Math.sin(PI * a)) ** 0.6) + 0.09 * (1 + Math.sin(0.83 * a + i * 2))) * px); } x.lineTo(W, H); x.closePath(); x.clip(); x.drawImage(krit(W, H, f, 0.5), 0, 0);
  const map = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(bredd, hojd), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5 })); m.customDepthMaterial = djup(map); m.position.set(0, SIDA + hojd / 2 - 0.01, z); scen.add(m); });

// ---- träden: [sort, variant, höjd, x, z]. Gången i mitten (|x| < 0,5 framför det stora trädet) är fri, där åker kameran ----
const { kort } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true });
const SAKER = [['nara', 0, 1.75, -1.05, 4.7], ['nara', 1, 1.6, 1.2, 4.3], ['nara', 1, 1.85, -1.35, 3.5], ['nara', 0, 1.7, 1.05, 3.1], ['nara', 0, 1.6, -1.0, 2.4], ['nara', 1, 1.9, 1.45, 2.0],
  ['mitt', 0, 1.55, -0.95, 0.55], ['mitt', 1, 1.7, 1.6, 0.3], ['lag', 0, 1.1, -0.08, -0.42], ['mitt', 0, 1.45, 1.2, -0.5], ['mitt', 1, 1.5, -1.9, -0.2],
  ['bak', 0, 1.5, -1.25, -1.0], ['bak', 1, 1.6, 0.85, -1.15], ['bak', 1, 1.4, -0.45, -1.6], ['bak', 0, 1.55, 2.0, -1.5], ['bak', 0, 1.5, -2.5, -1.45], ['stor', 0, 3.0, 0.5, 0.07]]
  .map(([n, v, h, x, z], i) => { const k = kort(TRAD[n][v], h, x, z); k.m.castShadow = k.m.receiveShadow = false; k.m.name = n === 'stor' ? 'stora trädet' : 'träd'; return { ...k, vajar: n === 'stor' ? 0 : 0.008, fas: i * 1.3 }; });
// de små varma klickarna: röda svampar vid det stora trädets fot, och två grästuvor (art direction v2: en på var sida)
for (const [fil, h, x, z] of [[P + 'svampklase.png', 0.15, -0.5, 0.16], [P + 'svamp.png', 0.09, 0.93, 0.2], [RQ + 'grastuvor/cut/tuva-bred.png', 0.09, 0.42, 0.17], [RQ + 'grastuvor/cut/tuva-hog.png', 0.1, -0.78, 0.3]])
  kort(await lad(fil), h, x, z).m.castShadow = false;

// ---- lammet: v2-riggen på ett kort. Gömt bakom stammen, tittar fram, gömmer sig, tittar fram igen, kliver ut och vinkar ----
VB.h = 1500; const HOJD = 0.42, L = await v2rigg('lammet-ludde'), G = L.figur(512, L.FOTTER, 1, $('figurer')), F = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp: 104, hojd: HOJD, blink: 37 }); F.m.name = 'lammet';
const T = { fram1: 7.6, in1: 9.6, fram2: 11.0, ut: 11.9, vink: 13.5, hopp: 16.9 }, XG = 0.52, XT = 0.1, XU = -0.2;   // x: gömd bakom stammen, tittar fram, ute
const damp = (u, f, d) => u < 0 ? 0 : Math.sin(2 * PI * f * u) * Math.exp(-d * u), skutt = (t, a, d = 0.42) => Math.sin(PI * k01((t - a) / d));
function lammet(t) {
  const fram = k01(mjuk((t - T.fram1) / 0.45) * (1 - mjuk((t - T.in1) / 0.35)) + mjuk((t - T.fram2) / 0.4)), ut = mjuk((t - T.ut) / 1.1);
  const jg = Math.max(bump(T.fram1 + 0.3, T.fram1 + 1.3, t, 0.15), bump(T.fram2 + 0.25, T.fram2 + 0.8, t, 0.15), bump(T.hopp, T.hopp + 0.9, t, 0.15));   // jätteglad blandas in helt, aldrig halvt
  let f = L.blanda('glad', 'jatteglad', jg), p = { ...L.POSE0 }; [f, p] = L.vila(f, p, t);
  const d = damp(t - T.fram1 - 0.35, 3, 5) + damp(t - T.fram2 - 0.3, 3, 5); p.oron = [p.oron[0] + 7 * d, p.oron[1] - 7 * d];   // öronen svänger efter när det stannar
  [f, p] = vink(f, p, t - T.fram1 - 0.5, 1.5); [f, p] = vink(f, p, t - T.vink, 3.2, true);
  F.m.position.set(lerp(lerp(XG, XT, fram), XU, ut), F.y + 0.04 * (skutt(t, T.ut + 0.1) + skutt(t, T.ut + 0.6)) + 0.07 * skutt(t, T.hopp, 0.5), 0);
  F.m.rotation.z = 0.22 * fram * (1 - ut);   // lutar sig ut från stammen, hela kortet kring fötterna
  L.rita(G, renaOgon(F.BL, f, t, false), p);
}

// ---- bildrutan ----
ljuset(scen, DAGSLJUS); const DOF = djupskarpa(SC), molnskugga = scen.getObjectByName('molnskugga'); if (molnskugga) molnskugga.visible = false;
async function bildruta(t) {
  for (const k of SAKER) k.m.rotation.z = k.vajar * Math.sin(2 * PI * t / 4.5 + k.fas);   // träden vajar svagt
  lammet(t); scen.updateMatrixWorld(true); await F.textur(t);
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: tre bilder. Trädtopparna mot himlen, en lång åkning ner och in mellan stammarna, och sist närmare lammet ----
const V = (x, y, d, o = {}) => () => { const a = (o.v ?? 0) * PI / 180; return [v3(x + d * Math.sin(a), y + (o.dy ?? 0.08), d * Math.cos(a)), v3(x, y, 0), 30]; };
const VY = { topp: V(0.1, 2.05, 5.6, { dy: 0 }), inne: V(0.12, 0.38, 1.8, { v: -6, dy: -0.1 }), hej: V(-0.06, 0.36, 1.35, { v: 4, dy: -0.09 }) };   // kameran lägre än lammets huvud: träden reser sig och himlen får plats
const KAM = kamera(cam, VY, { blur: n => n === 'hej' ? 0.003 : 0.0015 });
KAM.vy(0, 'topp'); KAM.glid(1.6, 5.4, 'inne'); KAM.glid(11.7, 1.8, 'hej');
starta({ RAD: [{ id: 'skogen', s: 0, d: DURATION }], ROST: [], DURATION }, KAM.plan(DURATION), bildruta, { rost: '', vol: () => 1, matta: ['skog-lugn/skog-lugn-1', 0.35], RIT: [],
  extra: [['pop/pop-1', T.fram1, 0.3], ['lamm-hihi/lamm-hihi-1', T.fram1 + 0.35, 0.6], ['pop/pop-2', T.fram2, 0.3], ['hopp-mjuk/hopp-mjuk-1', T.ut + 0.1, 0.25], ['hopp-mjuk/hopp-mjuk-2', T.ut + 0.6, 0.25],
    ['lamm-hihi/lamm-hihi-2', T.vink + 0.3, 0.6], ['hopp-mjuk/hopp-mjuk-3', T.hopp, 0.25]].map(([f, t, vol]) => ({ t, fil: `assets/ljud/effekter/${f}.m4a`, vol })) });
