// 102 Tittut i skogen: stillbilderna till animatiken (grind 5). Skogen ur skogsprovet (./skog.js), lammet är sin v2-rigg på ett kort
// som i provet (uttryck och pose per bild), fågeln är gula fågeln ur 087 (kropp, två vingar, öga, ben). Paraplyet är bokens (078),
// regnet och regnbågen ritas här. window.rad(s) ställer allt i radens läge (s ur rader.mjs). Kritan ur verktyg/kritan-ritar.js.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, v3, scenen, bild, dataUrl, urklipp, djup, kortmotor, figurKort, renaOgon, vink, ljuset, DAGSLJUS, djupskarpa, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { skogen, TRADPOS, GRON } from './skog.js';

const SC = scenen(), { scen, cam } = SC, RQ = '/assets/rekvisita/', PI = Math.PI, Y0 = SIDA;
const { kort } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true });
const SKOG = await skogen(scen, kort);
const TITEL = await titeln(scen, 'Tittut i skogen', 0.3, GRON.stor, 3); TITEL.G.position.set(0.1, Y0 + 2.68, 1.6);

// ---- lammet: v2-riggen på ett kort, som i provet. s.l = { x, z, y, rot, f (uttryck), p (pose), vink: 1 | 'stor' } ----
VB.x = -420; VB.w = 1864; VB.y = -560; VB.h = 1860;   // plats ovanför huvudet för paraplyet i tassen (scen.html:s #kort har samma ruta)
const L = await v2rigg('lammet-ludde'), G = L.figur(512, L.FOTTER, 1, $('figurer'));
const F = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp: 104, hojd: 0.42, blink: 37 }); F.m.name = 'lammet';
let SAKNU = null;
async function lammet(l, t, s = {}) {
  F.m.visible = !!l; if (F.flik) F.flik.visible = !!l; if (!l) return;
  const nu = s.kontur != null ? 'k' + s.kontur : s.para ? 'para' : null;
  if (nu !== SAKNU) { L.sakIn(G, s.kontur != null ? konturSak(s.kontur) : s.para ? PARASAK : null); SAKNU = nu; }
  let f = L.blanda(l.f || 'glad', l.f || 'glad', 0), p = { ...L.POSE0, ...(l.pose ? L.POSER[l.pose] : {}), ...(l.p || {}) };
  if (l.vink) [f, p] = vink(f, p, 0.6, 1.5, l.vink === 'stor');
  if (nu) p = { ...p, hall: [0, 1], armar: [p.armar[0], p.armar[1] + 72] };   // paraplyet i högra tassen, armen upp
  F.m.position.set(l.x, F.y + (l.y || 0), l.z ?? 0); F.m.rotation.z = l.rot || 0;
  L.rita(G, renaOgon(F.BL, f, t, false), p); scen.updateMatrixWorld(true); await F.textur(t);
}

// ---- fågeln: gula fågeln ur 087 (kropp, öga, främre och bakre vinge, två ben). Origo i fötterna. s.f = { x, y, z, spegel, flax: 0–1 (vingen ner) } ----
const FAGEL = await (async () => { const D = RQ + 'fagel-gul/delar/', [kb, vb] = await Promise.all([bild(D + 'fagel-kropp.png'), bild(D + 'fagel-vinge.png')]), S = 0.17;
  const G = new THREE.Group(), B = new THREE.Group(); G.add(B); B.position.y = (928 - 512) / 1024 * S; scen.add(G);
  const ben = img => { const c = duk(1024, 1024), q = c.getContext('2d'); q.lineCap = q.lineJoin = 'round'; q.strokeStyle = '#E07A1F';
    for (const x of [575, 650]) { q.lineWidth = 15; q.beginPath(); q.moveTo(x, 800); q.lineTo(x - 4, 905); q.stroke(); q.lineWidth = 11; for (const d of [-26, 0, 26]) { q.beginPath(); q.moveTo(x - 4, 905); q.lineTo(x - 4 + d + 12, 928); q.stroke(); } }
    q.drawImage(img, 0, 0); return c; };
  const kantad = (img, ton) => { const c = duk(1024, 1024), q = c.getContext('2d'), R = 13; for (let a = 0; a < 24; a++) q.drawImage(img, R * Math.cos(a * PI / 12), R * Math.sin(a * PI / 12));
    q.globalCompositeOperation = 'source-in'; q.fillStyle = '#FFFDF6'; q.fillRect(0, 0, 1024, 1024); q.globalCompositeOperation = 'source-over';
    const t = duk(1024, 1024), w = t.getContext('2d'); w.drawImage(img, 0, 0); if (ton) { w.globalCompositeOperation = 'multiply'; w.fillStyle = ton; w.fillRect(0, 0, 1024, 1024); w.globalCompositeOperation = 'destination-in'; w.drawImage(img, 0, 0); }
    q.drawImage(t, 0, 0); return tex(c); };
  const yta = (map, px, py, z) => { const g = new THREE.PlaneGeometry(S, S); g.translate((512 - px) / 1024 * S, (py - 512) / 1024 * S, 0); const m = new THREE.Mesh(g, urklipp(map));
    Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.12 }); m.customDepthMaterial = djup(map); m.position.set((px - 512) / 1024 * S, (512 - py) / 1024 * S, z); B.add(m); return m; };
  const BAK = yta(kantad(vb, '#E8A04A'), 560, 470, -0.006), VINGE = yta(kantad(vb), 528, 512, 0.004); yta(kantad(ben(kb)), 512, 512, 0);
  const e = duk(1024, 1024), q = e.getContext('2d'); q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(717, 370, 23, 27, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(709, 359, 8, 0, 7); q.fill();
  yta(tex(e), 717, 370, 0.002);
  return { G, VINGE, BAK, S }; })();
function fageln(f) {
  FAGEL.G.visible = !!f; if (!f) return;
  FAGEL.G.position.set(f.x, Y0 + (f.y || 0), f.z); FAGEL.G.scale.set(f.spegel ? -1 : 1, 1, 1); FAGEL.G.rotation.z = (f.vrid || 0) * PI / 180;
  const v = 1 - 0.7 * (f.flax || 0); FAGEL.VINGE.scale.y = v; FAGEL.BAK.scale.y = v;
}

// ---- paraplyet (svampparaplyet, Sanna 2026-12-19 nr 1): en sak i lammets högra tass (riggens sakIn, verktyg/rigg-motor.js), så att det följer armen och står upprätt (folj 0).
// s.para: 1 = i tassen. s.kontur: k 0–1, konturen som kritan ritar, som en sak på samma plats. PARA: bild, greppet om skaftet och foten (bildens px)
const PARA = { fil: RQ + 'paraply-skog/cut/paraply-skog', grepp: [350, 575], fot: [350, 663], skala: 1.6, v: -14, duk: [[25, 30], [680, 360]] };   // svampparaplyet (rekvisita/paraply-skog.md)   // v: lutar in över lammets huvud
const [PIM, PJ, PHREF] = await Promise.all([bild(PARA.fil + '.png'), fetch(PARA.fil + '-kontur.json').then(r => r.json()), dataUrl(PARA.fil + '.png')]);
const SVGP = document.createElementNS('http://www.w3.org/2000/svg', 'path'); SVGP.setAttribute('d', PJ.d); $('defs').appendChild(SVGP);   // bara för att mäta konturen, ritas aldrig
const PLANG = SVGP.getTotalLength();
const SAKO = { grepp: PARA.grepp, fot: PARA.fot, skala: PARA.skala, folj: 0, v: PARA.v, kant: 8 };
const PARASAK = L.sakBild(PHREF, PIM.width, PIM.height, SAKO);
const konturSak = k => L.sakKod(`<path d="${PJ.d}" fill="none" stroke="#3a3330" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${(PLANG * k).toFixed(1)} ${PLANG.toFixed(1)}"/>`, { ...SAKO, kant: 99 });   // kant 99: ingen vit kant runt kritlinjen
// en punkt i sakens egna px → världen, genom den synliga kopian av saken i #kort
const sakPunkt = ([x, y]) => { const e = [...G.querySelectorAll('.sak-plats')].find(e => e.getAttribute('display') !== 'none')?.querySelector('.sak-ting'); if (!e) return null;
  const q = DOMMatrix.fromMatrix($('kort').getScreenCTM()).inverse().multiply(DOMMatrix.fromMatrix(e.getScreenCTM())).transformPoint(new DOMPoint(x, y)); return F.fig2varld([q.x, q.y]); };

// ---- regnbågen: sex band i kritfärger bakom skogen. s.bage = antal ritade band (0–6) ----
const BAGE_F = ['#E5483A', '#F29A3A', '#F7C948', '#8AC63F', '#4FA8D8', '#8C6CC8'], BAGE = { x: -0.45, y: -0.1, z: -3.4, r: 2.4, b: 0.14 };
const BAGE_M = (() => { const W = 2048, H = 1100, c = duk(W, H), m = new THREE.Mesh(new THREE.PlaneGeometry(2 * (BAGE.r + 0.1), (BAGE.r + 0.1) * H / W * 2), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }));
  m.position.set(BAGE.x, Y0 + BAGE.y + m.geometry.parameters.height / 2, BAGE.z); m.renderOrder = -1; scen.add(m); return { c, m, W, H, n: -1 }; })();
function bagen(n, halv) {
  BAGE_M.m.visible = n > 0; if (!n || (BAGE_M.n === n && BAGE_M.halv === halv)) return; BAGE_M.n = n; BAGE_M.halv = halv;
  const { c, W, H } = BAGE_M, x = c.getContext('2d'), px = W / (2 * (BAGE.r + 0.1)), cx = W / 2, cy = H / 2 + 0 * px; x.clearRect(0, 0, W, H);
  for (let i = 0; i < n; i++) { const slut = i === n - 1 && BAGE_M.halv ? PI * 1.7 : 2 * PI; x.beginPath(); x.strokeStyle = BAGE_F[i]; x.globalAlpha = 0.85; x.lineWidth = BAGE.b * px; x.lineCap = 'round'; x.arc(cx, H, (BAGE.r - i * BAGE.b) * px, PI, slut); x.stroke(); }
  BAGE_M.m.material.map.needsUpdate = true;
}
const bagSpets = n => { const r = BAGE.r - (n - 1) * BAGE.b; return v3(BAGE.x + r * Math.cos(PI * 0.3), Y0 + BAGE.y + r * Math.sin(PI * 0.3), BAGE.z); };   // bandets ände, där kritan är

// ---- ljuset och kameran ----
ljuset(scen, DAGSLJUS); const DOF = djupskarpa(SC), molnskugga = scen.getObjectByName('molnskugga'); if (molnskugga) molnskugga.visible = false;
// V(x, y, d, { v, dy, mz }): kameran d framför (x, y, mz) i vinkeln v, lite över (dy). Samma som provets vyer
const V = (x, y, d, o = {}) => { const a = (o.v ?? 0) * PI / 180, z = o.mz ?? 0; return [v3(x + d * Math.sin(a), Y0 + y + (o.dy ?? 0.08), z + d * Math.cos(a)), v3(x, Y0 + y, z), o.fov ?? 30, o.blur ?? 0.0015]; };
const VY = {
  topp: V(0.1, 2.05, 5.6, { dy: 0, blur: 0.001 }),            // trädtopparna mot himlen (provet)
  inne: V(0.12, 0.38, 1.8, { v: -6, dy: -0.1 }),               // helbild framför det stora trädet (provet)
  hej: V(-0.06, 0.36, 1.35, { v: 4, dy: -0.09, blur: 0.003 }), // halvnära på lammet (provet)
  nara: V(-0.25, 0.3, 0.95, { v: 2, dy: -0.05, blur: 0.004 }), // lammet ute, närmare
  krona: V(-0.05, 1.82, 1.5, { v: -8, dy: -0.45, mz: 0.2 }),    // fågeln uppe i kronan, kameran tittar upp
  svamp: V(-0.38, 0.22, 1.1, { v: -4, dy: -0.04, mz: 0.08, blur: 0.004 }),   // lammet och fågeln vid svamparna
  tre: V(-0.1, 0.6, 2.0, { v: -3, dy: 0.15, mz: 0.1, fov: 44, blur: 0.001 }),   // helbild över de tre träden i mitten
  fel: V(-0.75, 0.3, 1.2, { v: 8, dy: -0.05, mz: 0.5, blur: 0.004 }),       // vid det vänstra trädet (fel träd)
  lagt: V(-0.35, 0.32, 1.6, { v: 4, dy: -0.05, mz: -0.3, blur: 0.003 }),
  hoger: V(0.78, 0.36, 1.4, { v: 6, dy: -0.09, blur: 0.003 }),       // till höger om det stora trädet      // vid det låga trädet
  paraply: V(-0.3, 0.4, 1.5, { v: -3, dy: -0.06, mz: 0.08, blur: 0.004 }), // halvnära, lammet och fågeln under paraplyet
  bage: V(-0.4, 1.1, 3.0, { v: 4, dy: -0.5, mz: 0, fov: 38, blur: 0.001 }),  // regnbågen över trädtopparna
};

// ---- glimt (det som räknas, regnbågen) ----
const GLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,246,200,0.95)'); g.addColorStop(0.35, 'rgba(255,232,150,0.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); })();
const GLIMTAR = Array.from({ length: 3 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOD, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); scen.add(s); return s; });

const skarm = p => { const q = p.clone().project(cam); return [(q.x + 1) * 960, (1 - q.y) * 540]; };
// regnet: glesa, långsamma droppar i overlayen (s.regn 0–1), en droppe på nosen (s.nos), dropparna rinner av paraplyet
const droppe = (x, y, s = 1, o = 0.75) => `<path d="M${x} ${y - 22 * s} C${x + 9 * s} ${y - 6 * s} ${x + 11 * s} ${y + 4 * s} ${x} ${y + 9 * s} C${x - 11 * s} ${y + 4 * s} ${x - 9 * s} ${y - 6 * s} ${x} ${y - 22 * s}Z" fill="#9FD3EA" stroke="#fff" stroke-width="${3 * s}" opacity="${o}"/>`;
function regnet(s, duk) {
  if (!s.regn) return ''; let ut = '', r = 11; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const paraP = duk;   // paraplyets duk i bild: [vänster överkant, höger underkant]
  for (let i = 0; i < Math.round(46 * s.regn); i++) { const x = R() * 1920, y = R() * 1000;
    if (paraP && x > paraP[0][0] && x < paraP[1][0] && y > paraP[0][1]) continue;   // under paraplyet är det torrt
    ut += droppe(x, y, 0.8 + 0.5 * R()); }
  if (paraP) for (const [x, y] of [[paraP[0][0] + 10, paraP[1][1] + 40], [paraP[1][0] - 10, paraP[1][1] + 70]]) ut += droppe(x, y, 1.1, 0.9);   // de rinner av kanterna
  return ut;
}

let nr = 0;
window.rad = async (s, t = 1.7 * nr++) => {
  SKOG.lev(t, (s.vick || []).map(n => [n, 1])); TITEL.G.visible = !!s.titel;
  await lammet(s.l, t, s); fageln(s.f); bagen(s.bage || 0, s.kritan === 'bage');
  const [pos, mal, fov, blur] = Array.isArray(s.vy) ? V(...s.vy) : VY[s.vy]; cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); cam.updateMatrixWorld(true);   // vy: ett namn i VY eller [x, y, d, { v, dy, mz, fov }] (kameraprovet)
  const gl = (s.glimt || []).map(g => g === 'bage' ? v3(BAGE.x, Y0 + BAGE.y + BAGE.r, BAGE.z + 0.1) : (([, , h, x, z]) => v3(x, Y0 + h * 0.8, z + 0.05))(TRADPOS[g]));
  GLIMTAR.forEach((g, i) => { g.visible = i < gl.length; if (g.visible) { g.position.copy(gl[i]); const r = s.glimt[i] === 'bage' ? 1.8 : 0.6; g.scale.set(r, r, 1); g.material.opacity = 0.5; } });
  if (s.l) await F.textur(t);   // kortets kant och boil räknas mot kamerans avstånd
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur }); DOF.komp.render();
  const kp = s.kontur != null && SVGP.getPointAtLength(PLANG * s.kontur), spets = kp ? sakPunkt([kp.x, kp.y]) : null;   // kritans spets i linjens ände
  const duk = s.para && s.l ? PARA.duk.map(p => skarm(sakPunkt(p))) : null;
  let ov = regnet(s, duk);
  if (s.nos && s.l) { const [x, y] = skarm(F.fig2varld([512, 400])); ov += droppe(x, y, 1.4, 0.95); }
  if (s.raknare) ov += `<g font-family="Fredoka" font-weight="700" font-size="150" text-anchor="middle"><circle cx="190" cy="180" r="110" fill="#FFFDF6" opacity="0.92"/><text x="190" y="232" fill="${GRON.stor}">${s.raknare}</text></g>`;
  // kritan: 125° när den ritar (spetsen i linjens ände), 140° när den väntar uppe till höger
  if (s.kritan) { const xy = s.kritan === 'vanta' ? [1600, 300] : s.kritan === 'bage' ? skarm(bagSpets(s.bage)) : spets ? skarm(spets) : [1600, 300];
    ov += kritaBild(xy[0], xy[1], { s: KRITAN.SKALA_SCEN * 1.25, v: s.kritan === 'vanta' ? 140 : 125 }); }
  if (s.ring) { const [x, y] = skarm(F.fig2varld([512, 330])); ov = `<path fill="#1b1420" fill-rule="evenodd" d="M0 0H1920V1080H0Z M${x} ${y - 330} a330 330 0 1 0 0.1 0Z"/>`; }
  $('ov').innerHTML = ov;
};
window.klar = true;
