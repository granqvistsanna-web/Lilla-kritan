// 081 Lilla morot: uppslaget ur 068 (Musen och moroten) utan odlingslåda (Sanna 2026-12-13: "just ground and look inside ground"): marken är en skiva jord med gräs på, skuren rakt av framtill genom gropen, och en gräsbacke framför som täcker snittet. Backen sjunker undan bara när kameran zoomar ner under jorden (Sanna 2026-12-13: "only show underground when zoom in there not all the time").
// Basen är 065:s luftiga våruppslag (Sanna 2026-11-30: "look at spring scene in the first video and use that base"): kullarna, himlen,
// solen, molnen, trad-var 1–3 och stenarna på samma platser. Jordlandet (lådan, luckan, hålen) är lucka A ur prov/lucka.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, bredare, mark, kortmotor, urklipp, djup, skugga, PARM } from '/produktion/three-rum/popupbok/uppslag.js';

export const P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', BOK = 1.3;
// marken: x X0–X1, snittytan framtill ZF, baksida ZB, höjd H; ZM planet där fröet, roten och moroten syns, precis framför snittet
export const X0 = -1.44, X1 = 1.44, ZF = 0.012, ZB = -0.445, H = 0.3, ZM = 0.018, ZG = 0.8, MARK = SIDA + 0.002;
export const HAL = [[0.33, 0.06]], KROPP = [0.165], MBILD = [2], MH = 0.34, PASE_H = 0.13, MULL_H = 0.085, FRO_H = 0.04;
export const PASEPOS = [-0.53, -0.08], MOLNPOS = [0.2, 0.8, -0.05], PASEPOS2 = [0.6, -0.07], MUSZ = -0.08;

const yta = (g, m) => skugga(new THREE.Mesh(g, m));
const jord = (w, h, f = ['#8A5A38', '#A06C45', '#70472B']) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, 0.8); return c; };
const ytM = (c, o = {}) => { const t = tex(c); return new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0.12, ...o }); };
const uv = (g, x0, w, y0, h) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) - x0) / w, (p.getY(i) - y0) / h); return g; };
const form = (x0, y0, x1, y1, r, rb = r) => { const s = new THREE.Shape(); s.moveTo(x0 + rb, y0); s.lineTo(x1 - rb, y0); s.quadraticCurveTo(x1, y0, x1, y0 + rb); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + rb); s.quadraticCurveTo(x0, y0, x0 + rb, y0); return s; };
const vag = s => new THREE.Path().setFromPoints(s.getPoints(8));
const PXM = 1000, LAND = [X0 + 0.55, 1.12];   // px per enhet; landet (den bruna odlingsjorden i gräset) från x till x
const kantY = x => 0.034 + 0.007 * Math.sin(x * 17) + 0.004 * Math.sin(x * 41 + 1);   // grästorvens tjocklek i snittet
function snittet() {   // framsidan: grästorv överst, matjord, mörkare jord längst ner, stenar
  const W = (X1 - X0) * PXM, h = H * PXM, c = jord(W, h, ['#8A5836', '#9C6843', '#754828']), x = c.getContext('2d');
  const lager = (farg, y, a, f) => { x.fillStyle = farg; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= W; i += 20) x.lineTo(i, y + a * Math.sin(i * f) + a * 0.5 * Math.sin(i * f * 2.7 + 1)); x.lineTo(W, h); x.fill(); };
  lager('rgba(84,48,24,.38)', 165, 7, 0.011); lager('rgba(62,34,18,.42)', 238, 6, 0.008);
  for (let i = 0; i < 34; i++) { const u = (i * 0.7549 + 0.3) % 1, px = 30 + u * (W - 60), py = 82 + ((i * 0.5698 + 0.5) % 1) * 190, q = 5 + 8 * ((i * 0.381) % 1); if (Math.abs(px / PXM + X0 - HAL[0][0]) < 0.13 && py < 235) continue;
    x.fillStyle = '#FFF6E4'; x.beginPath(); x.ellipse(px, py, q * 1.4 + 2.5, q + 2.5, 0.2, 0, 7); x.fill(); x.fillStyle = i % 3 ? '#B9A48C' : '#A58F78'; x.beginPath(); x.ellipse(px, py, q * 1.4, q, 0.2, 0, 7); x.fill(); }
  const torv = y => { x.beginPath(); x.moveTo(0, 0); for (let i = 0; i <= W; i += 8) x.lineTo(i, (kantY(i / PXM) * PXM + y) * torvK(i / PXM + X0)); x.lineTo(W, 0); x.closePath(); };
  torv(5); x.fillStyle = '#FFFDF6'; x.fill(); x.save(); torv(0); x.clip(); x.drawImage(jord(W, 60, ['#6FBF45', '#8FD464', '#57A838']), 0, 0); x.restore();
  x.fillStyle = 'rgba(50,30,12,.2)'; x.fillRect(0, 0, W, 5); return c;   // kanten mellan ovansidan och snittet: en svag skugga, ingen vit linje (den gick tvärs över landet och fötterna)
}
const torvK = x => { const [a, b] = PLATT, k = Math.min(1, Math.max(0, Math.min((x - a) / 0.05, (b - x) / 0.05))); return 1 - k * k * (3 - 2 * k); };   // ingen grästorv framför landet
const PLATT = [HAL[0][0] - 0.25, HAL[0][0] + 0.25];
function kronet() {   // ängens böljande krön, 2,88 × 0,125
  const w = 2304, h = 100, c = duk(w, h), x = c.getContext('2d'), y = i => 46 - 20 * Math.sin(i / w * 9 + 0.6) - 9 * Math.sin(i / w * 23 + 2), v = d => { x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= w; i += 8) x.lineTo(i, y(i) + d); x.lineTo(w, h); x.closePath(); };
  v(0); x.fillStyle = '#FFFDF6'; x.fill(); x.save(); v(5); x.clip(); x.drawImage(jord(w, h, ['#62B843', '#83CF5C', '#4DA236']), 0, 0); x.restore(); return c;
}
const LM = ZG - ZB;   // hela markens djup: ovansidan och gräsbacken framför delar samma bild, så skarven syns inte
function ovansidan() {   // gräset med det bruna landet runt gropen
  const k = 700, W = (X1 - X0) * k, h = LM * k, c = jord(W, h, ['#7CCB4E', '#A2DE72', '#5DB040']), x = c.getContext('2d'), cx = (HAL[0][0] - X0) * k, cy = (ZM + 0.02 - ZB) * k, rx = 0.225 * k, ry = 0.135 * k;
  const flack = e => { x.beginPath(); for (let i = 0; i <= 90; i++) { const v = i / 90 * 2 * Math.PI, q = 1 + 0.03 * Math.sin(3 * v + 1) + 0.02 * Math.sin(5 * v), p = v => Math.sign(v) * Math.abs(v) ** 0.8; x.lineTo(cx + (rx * q + e) * p(Math.cos(v)), cy + (ry * q + e) * p(Math.sin(v))); } x.closePath(); };
  const sk = x.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, 'rgba(255,255,190,.16)'); sk.addColorStop(0.3, 'rgba(255,255,190,0)'); sk.addColorStop(0.5, 'rgba(24,96,36,0)'); sk.addColorStop(1, 'rgba(24,96,36,.42)'); x.fillStyle = sk; x.fillRect(0, 0, W, h);   // ljusare på krönet, djupare grönt nerför backen
  flack(9); x.fillStyle = 'rgba(40,96,30,.28)'; x.fill(); flack(3.2); x.fillStyle = '#FFFDF6'; x.fill(); x.save(); flack(0); x.clip(); x.drawImage(jord(W, h, ['#8A5836', '#9C6843', '#754828']), 0, 0);
  const sl = i => { const v = Math.sin(i * 127.1 + 9.2) * 43758.5; return v - Math.floor(v); }; for (let i = 0; i < 70; i++) { const a = 2 * Math.PI * sl(i), r = 0.95 * Math.sqrt(sl(i + 300)), q = 2 + 4.5 * sl(i + 700) ** 2, px = cx + rx * r * Math.cos(a), py = cy + ry * r * Math.sin(a);   // smulor i jorden
    x.fillStyle = 'rgba(70,38,18,.35)'; x.beginPath(); x.ellipse(px, py + 2, q * 1.4, q, 0, 0, 7); x.fill(); x.fillStyle = i % 3 ? '#8C5B39' : '#A87450'; x.beginPath(); x.ellipse(px, py, q * 1.3, q * 0.85, 0, 0, 7); x.fill(); }
  flack(-3); x.strokeStyle = 'rgba(62,32,14,.35)'; x.lineWidth = 12; x.stroke(); x.restore(); return c;
}
const profil = u => H * (1 - u * u * (3 - 2 * u));   // backens höjd, u 0 vid gropen och 1 längst fram
// hålet i backen (Sanna 2026-12-13: "polish transition"): backen sjunker inte längre, utan öppnar sig i en vinglig rundel med krämvit kritkant runt fröet
export const OPPNING = { value: new THREE.Vector4(0, 0, 0, 1) };   // mitten (px i renderingen), radien, kantens bredd
const medHal = (m, kant) => { m.onBeforeCompile = p => { p.uniforms.uHal = OPPNING;
  p.fragmentShader = 'uniform vec4 uHal;\n' + p.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
    vec2 hv = gl_FragCoord.xy - uHal.xy; float hr = uHal.z * (1.0 + 0.045 * sin(7.0 * atan(hv.y, hv.x) + 1.0)), hd = length(hv); if (hd < hr) discard;`)
    .replace('#include <dithering_fragment>', `#include <dithering_fragment>\n    ${kant ? 'if (uHal.z > 1.0 && hd < hr + uHal.w) gl_FragColor = vec4(1.0, 0.97, 0.88, 1.0);' : ''}`); }; m.customProgramCacheKey = () => 'hal' + kant; return m; };
function backen(bild) {
  const B = new THREE.Group(), nx = 8, nz = 48, g = new THREE.PlaneGeometry(1, 1, nx, nz), p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = X0 + (p.getX(i) + 0.5) * (X1 - X0), q = 0.5 - p.getY(i), z = ZF + q * (ZG - ZF); p.setXYZ(i, x, profil(q), z); u.setXY(i, (x - X0) / (X1 - X0), (ZG - z) / LM); }
  g.computeVertexNormals(); const fram = yta(g, medHal(bild, 1)); fram.castShadow = false; B.add(fram);
  const sida = new THREE.Shape(); sida.moveTo(ZF, 0); for (let i = 0; i <= 30; i++) sida.lineTo(ZF + i / 30 * (ZG - ZF), profil(i / 30) - 0.001);
  for (const x of [X0, X1]) { const m = yta(new THREE.ShapeGeometry(sida), new THREE.MeshLambertMaterial({ color: '#5DB040', side: THREE.DoubleSide })); m.rotation.y = -Math.PI / 2; m.position.x = x; B.add(m); }
  return B;
}
// marken fälls upp med boken: fall(e) 1 = står, 0 = platt (ovansidan alltid vågrät). grop(o, djup) gropen i snittet och hålet uppifrån, 0–1
export function marken(scen) {
  const G = new THREE.Group(); G.name = 'marken'; G.matrixAutoUpdate = false; scen.add(G);
  const VIT = new THREE.MeshLambertMaterial({ color: '#FFFDF6', side: THREE.DoubleSide }), ram = (x0, y0, x1, y1, e = 0) => form(x0 - e, y0, x1 + e, y1, 0.02, 0);
  const fm = yta(uv(new THREE.ShapeGeometry(ram(X0, 0, X1, H), 12), X0, X1 - X0, 0, H), ytM(snittet(), { emissiveIntensity: 0.3 })); fm.position.z = ZF; const km = yta(new THREE.ShapeGeometry(ram(X0, 0, X1, H, 0.004), 12), VIT); km.position.z = ZF - 0.002;
  const GRAS = ytM(ovansidan()), BACKE = backen(ytM(ovansidan())), om = yta(uv(new THREE.ShapeGeometry(form(X0, -ZF, X1, -ZB, 0.04, 0), 24), X0, X1 - X0, -ZG, LM), GRAS); G.add(BACKE); om.rotation.x = -Math.PI / 2; om.position.y = H; G.add(fm, km, om);
  const [hx, hr] = HAL[0], KL = ['#8A5A38', '#70472B'].map(color => new THREE.MeshLambertMaterial({ color })), KLF = ['#8A5A38', '#70472B'].map(color => medHal(new THREE.MeshLambertMaterial({ color }), 0)), klumpar = new THREE.Group(), framme = new THREE.Group();   // klumparna framför gropen följer med backen
  for (let i = 0; i < 20; i++) { const a = Math.PI * (1 + i / 10), k = yta(new THREE.SphereGeometry(0.01 + 0.004 * (i % 3) / 2, 12, 8), KL[i % 2]); k.scale.y = 0.6; k.position.set(hx + (hr + 0.016) * Math.cos(a), 0.003, ZF + 0.046 * Math.sin(a)); if (i > 10) k.material = KLF[i % 2]; (i > 10 ? framme : klumpar).add(k); } klumpar.position.y = framme.position.y = H; G.add(klumpar, framme);
  const MORK = new THREE.MeshBasicMaterial({ color: '#4A2A16', side: THREE.DoubleSide }), hal = new THREE.Mesh(new THREE.CircleGeometry(1, 40), MORK); hal.rotation.x = -Math.PI / 2; hal.position.set(hx, H + 0.0016, ZF); G.add(hal);
  const sk = new THREE.Shape(); sk.moveTo(-1, 0); sk.bezierCurveTo(-0.92, -0.45, -0.75, -1, 0, -1); sk.bezierCurveTo(0.75, -1, 0.92, -0.45, 1, 0); sk.closePath();
  const gc = jord(256, 256, ['#5A341D', '#6A4026', '#482814']), grop = new THREE.Mesh(uv(new THREE.ShapeGeometry(sk, 24), -1, 2, -1, 1), new THREE.MeshBasicMaterial({ map: tex(gc) })); grop.position.set(hx, H + 0.001, ZF + 0.0015); G.add(grop);
  return { G, klumpar, framme, oppna(k, cam, W, Hp) {   // k 0–1: hålet växer från fröet till hela bilden
      BACKE.visible = k < 0.999; framme.visible = klumpar.visible && k < 0.999; framme.scale.y = klumpar.scale.y; if (k <= 0.02) { OPPNING.value.set(0, 0, 0, 1); return; }
      const c = new THREE.Vector3(HAL[0][0], MARK + H - 0.1 * k, ZF + 0.07 * (1 - k)), q = c.clone().project(cam), px = Hp / 2 / (c.distanceTo(cam.position) * Math.tan(cam.fov * Math.PI / 360)); OPPNING.value.set((q.x + 1) * W / 2, (q.y + 1) * Hp / 2, 0.62 * k ** 1.5 * px, Math.min(6 * Hp / 1080, 0.62 * k ** 1.5 * px * 0.3)); }, grop(o, djup, bredd = hr) { hal.visible = grop.visible = o > 0.01; hal.scale.set(bredd * o ** 0.5, 0.044 * o, 1); grop.scale.set(bredd * o ** 0.5, djup * o, 1); },
    fall: e => { const a = Math.PI / 2 * e, s = Math.max(0.004, Math.sin(a)); G.visible = e > 0.001; G.matrix.set(1, 0, 0, 0, 0, s, 0, MARK, 0, Math.cos(a), 1, 0, 0, 0, 0, 1); G.matrixWorldNeedsUpdate = true; } };
}

// ett urklippt kort med foten i origo; satt(x, y, z, lut) i lådans mått (y 0 = sidan)
export function saken(scen, map, h) {
  const w = h * map.image.width / map.image.height, g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0); const m = skugga(new THREE.Mesh(g, urklipp(map)));
  m.material.side = THREE.DoubleSide; m.material.emissive = new THREE.Color('#fff'); m.material.emissiveMap = map; m.material.emissiveIntensity = 0.15; m.customDepthMaterial = djup(map); m.userData = { w, h }; scen.add(m);
  return Object.assign(m, { satt(x, y, z = ZM, lut = 0) { m.visible = true; m.position.set(x, MARK + y, z); m.rotation.z = lut; } });
}

// morotens bild med längre blast (BLAST × i höjdled, kroppen orörd), så att musens korta armar når den. kropp = kroppens andel av bildens höjd
const KFR0 = [0.607], BLAST = [1];
export const morotbilder = () => Promise.all(MBILD.map(async (n, i) => { const a = (await lad(`${RQ}morot/cut/morot-staende-${n}.png`)).image, y = Math.round(a.height * (1 - KFR0[i])), yb = Math.round(y * BLAST[i]), c = duk(a.width, a.height - y + yb), x = c.getContext('2d');
  x.drawImage(a, 0, 0, a.width, y, 0, 0, a.width, yb); x.drawImage(a, 0, y, a.width, a.height - y, 0, yb, a.width, a.height - y); return { map: tex(c), c, kropp: (a.height - y) / c.height, h: KROPP[i] * c.height / (a.height - y) }; }));

// en grästuva vid odlingslådans fot: strån med vit kant i samma krityta som resten (Sanna 2026-11-30)
function grastuva(fro) {
  const c = duk(240, 200), x = c.getContext('2d'), n = 5, stra = k => { x.beginPath(); for (let i = 0; i < n; i++) { const a = (i - 2) / 2, r = Math.sin(fro * 7 + i * 2.3), bx = 120 + a * 48, tx = 120 + a * 84 + 9 * r, ty = 30 + 62 * a * a + 16 * r;
    x.moveTo(bx - 19, 214); x.quadraticCurveTo(bx - 13 + a * 10, 130, tx, ty); x.quadraticCurveTo(bx + 22 + a * 8, 130, bx + 19, 214); x.closePath(); } };
  x.lineJoin = 'round'; stra(); x.strokeStyle = x.fillStyle = '#FFFDF6'; x.lineWidth = 17; x.stroke(); x.fill();
  const g = duk(240, 200), y = g.getContext('2d'); y.drawImage(jord(240, 200, [['#3F9A3F', '#55B04C', '#2F8236'], ['#4CA83F', '#66BE52', '#3A9036']][fro % 2]), 0, 0); 
  x.save(); stra(); x.clip(); x.drawImage(g, 0, 0); x.restore(); stra(); x.strokeStyle = 'rgba(30,92,40,.35)'; x.lineWidth = 3; x.stroke(); return tex(c);
}
// blommor, tuvor och en sten på gräset: [x, z, höjd, tuva | 'vit' | 's' = stenen]. Landet kring gropen är fritt
const SLUTT = [[-0.42, 0.2, 0.07, 1], [-0.58, 0.3, 0.1, 'vit'], [-0.1, 0.36, 0.05, 3], [0.98, 0.22, 0.1, 'vit'], [0.82, 0.34, 0.055, 0], [1.1, 0.4, 0.06, 2], [-0.9, 0.16, 0.06, 0]];   // på sluttningen framför
const FOTEN = [[-0.2, -0.2, 0.1, 'vit'], [-0.27, -0.12, 0.045, 1], [-0.66, -0.1, 0.12, 'vit'], [-0.74, -0.06, 0.05, 2], [0.86, -0.1, 0.09, 's'], [0.94, -0.05, 0.1, 'vit'], [1.02, -0.08, 0.045, 3], [-1.08, -0.08, 0.09, 'vit']];

export async function byggUppslaget(scen) {
  const [STEN, KULLE_BAK, KULLE_FRAM, MOLN2, MOLN3, TV1, TV2H, TV3] = await Promise.all(['/assets/bakgrunder/skogen-saker/sten.png',
    ...['kulle-bak-075', 'kulle-fram-075', 'moln-mellan', 'moln-liten', 'trad-var-1', 'trad-var-2', 'trad-var-3'].map(n => P + n + '.png')].map(lad));
  const PARMBILD = await bild(RQ + 'morot/cut/morot-staende-2.png');
  const { insida, satt, bok, parmen } = await skapaBok(scen, { farg: '#4FA845', figur: PARMBILD, oppna: PARM, storlek: BOK });
  for (const o of [...bok.children, ...parmen.children]) if (o !== parmen && o !== insida) o.visible = false;   // ingen bok (Sanna 2026-12-13: "the style of kritans bok but no book"): bara papperet, kritan och ljuset. Pärmens insida bär himlen
  const { kort, platt, pa, KSKUGGA } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.55, 0.26], paSkuggsida: true, mjuk: true });
  const BAK = [kort(bredare(KULLE_BAK, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KULLE_FRAM, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47)]; for (const k of BAK) k.m.receiveShadow = false; BAK[0].lyft = 0.21; BAK[1].lyft = 0.235;   // kullarna följer med upp när marken är hög, så att båda syns bakom krönet (Sanna 2026-12-13)
  const HC = duk(2800, 1600); kritYta(HC.getContext('2d'), 2800, 1600, '#16ADF6', '#3DBBF8', '#109FE8', 0.12);
  const HIMLEN = pa(tex(HC), 5.4, 0, 2.2, 0.004, 9);   // himlen går långt utanför bild
  const SOLBILD = await bild(P + 'sol-bok.png'), solMin = o => trim(solAnsikte(SOLBILD, 512, 512, 1.37, o)), SOLEN = pa(tex(solMin()), 0.5, 0.98, 1.13);
  const MB = await bild('/assets/bakgrunder/stjarnhimlen-saker/mane.png'), MD = duk(876, 876); MD.getContext('2d').drawImage(MB, 0, 0, 876, 876);   // fullmånen ur biblioteket, med solens ansikte och slutna ögon
  const MANEN = pa(tex(trim(solAnsikte(MD, 438, 438, 1.75, { glad: 0.3, blink: [1, 1] }))), 0.33, 0.98, -1); MANEN.castShadow = MANEN.receiveShadow = false; Object.assign(MANEN.material, { emissive: new THREE.Color('#fff'), emissiveMap: MANEN.material.map, emissiveIntensity: 0.5 });   // solen: till höger: mitten är fri för kritans moln
  const MOLNEN = [[MOLN2, 0.15, -1.05, 1.15], [MOLN3, 0.12, -0.78, 1.32], [MOLN2, 0.2, 0.8, 1.97], [MOLN3, 0.17, -0.53, 1.92], [MOLN2, 0.17, -1.2, 2.2], [MOLN3, 0.15, 1.35, 2.35]].map(([m, h, x, y], i) => ({ m: pa(m, h, x, y, 0.016 + 0.006 * i), x, i }));
  const TV2 = tex(kortStam(TV2H.image, 620, 260));
  const BLOM = { vit: tex(trim((await lad('/assets/bakgrunder/vagen-saker/blomma-vit.png')).image)) };
  const TUVA = [0, 1, 2, 3].map(grastuva);
  const SKOG = [[-1.28, -0.3, 0.42, TV1], [0.98, -0.34, 0.52, TV2], [1.3, -0.24, 0.36, TV3], [-0.6, -0.34, 0.46, TV3], ...FOTEN.map(([x, z, h, s]) => [x, z, h, s === 's' ? STEN : BLOM[s] ?? TUVA[s]])].map(([x, z, h, m]) => kort(m, h, x, z));
  for (const [x, z, h, s] of SLUTT) { const k = kort(BLOM[s] ?? TUVA[s], h, x, z, { flik: false }); k.mh = profil((z - ZF) / (ZG - ZF)); k.slutt = true; SKOG.push(k); }
  { const k = kort(tex(kronet()), 0.125, 0, ZB + 0.012, { flik: false }); k.still = true; k.mh = H - 0.015; k.m.receiveShadow = false; SKOG.push(k); }   // krönet: en mjuk gräskant i stället för en rak horisont
  platt(tex(mark('#7CCB4E', '#A2DE72', '#5DB040')), 2.26 * BOK, 0, 0, 1.5 * BOK, SIDA + 0.0004);
  const X = HAL[0][0];
  const M = MORY, VY = {   // [kamerans plats, målet, fov]. Marken är 2,88 bred
    titel: () => [v3(0.1, HIMMELSY + 0.02, 1.62), v3(0.1, HIMMELSY, 0), 30],
    luft: () => [v3(X + 0.16, HIMMELSY - 0.16, 1.2), v3(X, HIMMELSY - 0.1, 0.12), 36],     // moroten i luften
    ut: () => [v3(0.04, 0.86, 2.02), v3(0.07, 0.7, -0.1), 31],
    hel: () => [v3(0.08, 0.78, 1.62), v3(0.08, 0.6, -0.1), 30],
    grav: () => [v3(0.16, 0.66, 1.1), v3(0.21, 0.5, 0), 30],
    fro: () => [v3(0.34, 0.63, 0.92), v3(0.25, 0.515, 0), 29],
    froN: () => [v3(0.27, 0.61, 0.64), v3(0.19, 0.483, 0), 27],                 // tassen, fröet och gropen, nära (Sanna 2026-12-14, 0:14: "a bit still too long")
    klapp: () => [v3(X - 0.05, 0.65, 0.98), v3(X, 0.5, 0), 29],
    vatt: () => [v3(0.12, 0.65, 1.06), v3(0.19, 0.5, 0), 29],
    refr: () => [v3(X - 0.08, 0.65, 1.18), v3(X - 0.02, 0.53, 0), 27],        // refrängens bild: kaninen och blasten
    refrN: () => [v3(X + 0.14, 0.62, 0.98), v3(X + 0.01, 0.555, 0), 27],      // närmare, från andra hållet (Sanna 2026-12-13: "closer crop")
    refrV: () => [v3(X - 0.2, 0.6, 1.06), v3(X - 0.02, 0.528, 0), 27],
    jord: () => [v3(X, 0.72, 0.33), v3(X, 0.4, 0.07), 14],      // rakt ner på jorden: bara landet i bild
    rotN: () => [v3(X, 0.335, 0.46), v3(X, 0.305, 0), 25],                    // fröet i stor närbild, där dyket landar
    blad: () => [v3(X - 0.12, 0.6, 0.98), v3(X - 0.15, 0.51, 0), 28],         // de gröna bladen, nära
    rot: () => [v3(X, 0.35, 0.82), v3(X, 0.285, 0), 25],               // under jorden, nära
    sol: () => [v3(0.2, 0.74, 1.5), v3(0.24, 0.79, -0.3), 34],
    regn: () => [v3(0.12, 0.72, 1.36), v3(0.1, 0.65, -0.05), 30.5],
    sitt: () => [v3(0.1, 0.62, 0.98), v3(0.15, 0.51, 0), 29],
    dra: () => [v3(X - 0.04, 0.65, 1.06), v3(X, 0.52, 0), 27.5],
    draN: () => [v3(X + 0.12, 0.62, 0.9), v3(X, 0.53, 0), 27.5],           // närmare när det räknas en, två, tre
    visa: () => [v3(X - 0.16, 0.6, 1.08), v3(X, 0.51, -0.05), 28.5],
    nara: () => [v3(X + 0.1, 0.6, 0.84), v3(X + 0.02, 0.545, -0.08), 29],
    mums: () => [v3(X + 0.2, 0.6, 1.0), v3(X + 0.01, 0.53, -0.08), 29],
    tugg: () => [v3(X - 0.02, 0.62, 0.74), v3(X, 0.565, -0.08), 29],
    dans: () => [v3(0.02, 0.69, 1.2), v3(0.08, 0.5, -0.05), 30],
    dansV: () => [v3(-0.16, 0.62, 1.0), v3(0.08, 0.495, -0.05), 30],          // lägre och från vänster
    vink: () => [v3(0.12, 0.62, 0.98), v3(0.08, 0.535, -0.05), 29],
    mor: () => [v3(-0.1, M + 0.3, 1.3), v3(0, M + 0.2, 0), 30],                // morötterna växer: små skott i en stor lila bild
    morN: () => [v3(0.12, M + 0.12, 1.42), v3(0, M + 0.325, 0), 30],          // nerifrån, så att de tornar upp sig (Sanna 2026-12-13: "growing more dramatic")
    morV: () => [v3(-0.2, M + 0.22, 1.02), v3(0, M + 0.185, 0), 30],
    morH: () => [v3(0.3, M + 0.3, 1.62), v3(0, M + 0.26, 0), 30],
    morM: () => [v3(-0.14, M + 0.22, 1.7), v3(0, M + 0.315, 0), 30],          // de dansar i 3D, lite nerifrån och med plats för det stora hoppet
    rotS: () => [v3(X, 0.36, 0.52), v3(X, 0.272, 0), 25],                         // morotens spets, nära: moroten växer ner i bilden
    morB: () => [v3(0.34, M + 0.12, 1.5), v3(0.01, M + 0.25, 0), 30],         // den blå bilden: från andra hållet och nerifrån
    morB2: () => [v3(-0.16, M + 0.4, 1.52), v3(0, M + 0.225, 0), 30],
    morG: () => [v3(0.24, M + 0.44, 2.55), v3(0, M + 0.58, -0.2), 30],          // rutnätet av morötter (3 rader), lite nerifrån
    morG2: () => [v3(-0.16, M + 0.62, 2.35), v3(0, M + 0.58, -0.2), 30],
    dag: () => [v3(0.14, 0.7, 1.3), v3(0.28, 0.73, -0.3), 34],                // kaninen och solen i samma bild ("dag för dag")
    mun: () => [v3(X + 0.05, 0.63, 0.5), v3(X + 0.01, 0.605, -0.08), 27],     // ansiktet, stor närbild på "mums, mums, mums"
    slut: () => [v3(0.1, 0.68, 1.22), v3(0.09, 0.56, -0.08), 30],            // närmare igen till sista vinkningen
  };
  return { insida, satt, kort, platt, pa, BAK, HIMLEN, SOLEN, MANEN, MOLNEN, SKOG, KSKUGGA, solMin, VY };
}

// de dansande morötterna på ren bakgrund (Sanna 2026-12-13: "a scene with just dancing carrots on clean bg"): en egen liten scen högt ovanför boken.
// Morötterna har inget ansikte, samma som moroten i landet. MORY = golvets höjd
export const MORY = 50, HIMMELSY = 1.98;   // HIMMELSY: titelns och den flygande morotens höjd
const KRONOR = [0.37, 0.39, 0.39];   // var bladen möter roten i bilderna, uppifrån
export async function morotscen(scen, farger = [['#B58AEE', '#C4A0F4', '#A87AE4'], ['#FF9CB4', '#FFB6C8', '#F585A0'], ['#6CC8F5', '#8FD8FA', '#52B6E8']]) {   // lila i refrängen (det gula gav för liten kontrast mot det orange), rosa i mellanspelet, blått i slutet
  const G = new THREE.Group(); G.name = 'morotscen'; G.position.y = MORY; scen.add(G);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(8, 4.54), new THREE.MeshBasicMaterial()); const BOTTEN = farger.map(f => tex(jord(2400, 1360, f))); b.material.map = BOTTEN[0]; b.position.set(0, 0.5, -0.7); G.add(b);
  const sc = duk(256, 128), q = sc.getContext('2d'), g = q.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(150,84,8,.5)'); g.addColorStop(0.5, 'rgba(150,84,8,.22)'); g.addColorStop(1, 'rgba(150,84,8,0)'); q.scale(2, 1); q.fillStyle = g; q.fillRect(0, 0, 128, 128);
  // strålar i bottens egen färg, bara ljusare: tänds i takt med att morötterna växer
  const RN = 1024, rc = duk(RN, RN), r = rc.getContext('2d'); r.translate(RN / 2, RN / 2); r.fillStyle = '#D9C0FB'; for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI, w = 0.1 + 0.03 * Math.sin(i * 2.7); r.beginPath(); r.moveTo(0, 0); r.lineTo(RN * Math.cos(a - w), RN * Math.sin(a - w)); r.lineTo(RN * Math.cos(a + w), RN * Math.sin(a + w)); r.fill(); }
  r.globalCompositeOperation = 'destination-in'; { const g = r.createRadialGradient(0, 0, 0, 0, 0, RN / 2); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.5, 'rgba(0,0,0,.7)'); g.addColorStop(1, 'rgba(0,0,0,0)'); r.fillStyle = g; r.fillRect(-RN / 2, -RN / 2, RN, RN); }
  const STR = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: tex(rc), transparent: true, depthWrite: false })); STR.position.set(0, 0.36, -0.69); G.add(STR);
  const SK = new THREE.MeshBasicMaterial({ map: tex(sc), transparent: true, depthWrite: false });
  const bilder = await Promise.all([1, 2, 3].map(async n => (await lad(`${RQ}morot/cut/morot-staende-${n}.png`)).image));
  const bit = (i, y0, y1, h, over, yk) => { const c = duk(i.width, y1 - y0); c.getContext('2d').drawImage(i, 0, -y0); const k = h / i.height, g = new THREE.PlaneGeometry(i.width * k, (y1 - y0) * k);
    g.translate(0, over ? (yk - (y0 + y1) / 2) * k : (i.height - (y0 + y1) / 2) * k, 0); const t = tex(c); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, alphaToCoverage: true })); };   // bladen vrids kring kronan, roten kring spetsen
  return { G, STR, farg: i => { b.material.map = BOTTEN[i]; }, lista: [[0, 0.35, 0], [1, 0.39, 0.03], [2, 0.45, 0.07], [0, 0.39, 0.03], [1, 0.35, 0]].map(([n, h, z], i) => { const im = bilder[n], yk = Math.round(im.height * KRONOR[n]), k = h / im.height;
    const m = new THREE.Group(), kropp = bit(im, yk - 4, im.height, h, false), blad = bit(im, 0, yk + 22, h, true, yk); blad.position.set(0, (im.height - yk) * k, -0.003); m.add(kropp, blad); const x = (i - 2) * 0.235; m.position.set(x, 0, z); G.add(m);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.07), SK); s.rotation.x = -Math.PI / 2; s.position.set(x, 0.001, z + 0.002); G.add(s); return { m, blad, s, x, i, h }; }) };
}

// solens ansikte (062 scener/boken/boken.js SOL_C, skivans r ca 250 px; k skalar till en annan skiva): ögon med glans, rosiga kinder, leende.
// sol-orange.png: skivan i (511, 512), r ca 340 px (k 1,36)
// o (Sanna 28/11 0:47 "add more expression/personality, happy face or wink eye"): glad 0–1 (kinderna upp och rödare, större leende), gap 0–1
// (öppen mun), blink [v, h] 0–1 (1 = ögat stängt i en glad båge)
function solAnsikte(i, cx, cy, k, { glad = 0, gap = 0, blink = [0, 0], titt = [0, 0] } = {}) {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.translate(cx, cy); x.scale(k, k); x.translate(-433, -434); cx = 433; cy = 434;
  x.lineCap = x.lineJoin = 'round';
  x.fillStyle = `rgba(236,92,96,${0.5 + 0.2 * glad})`; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50 - 8 * glad, 42 + 6 * glad, 28 + 4 * glad, 0, 0, 7); x.fill(); }
  [-1, 1].forEach((s, j) => { const b = blink[j], ex = cx + s * 78 + titt[0], ey = cy - 30 + titt[1];
    if (b > 0.5) { const w = 27 + 3 * b, k = 44 * (b - 0.5); x.strokeStyle = '#3A2414'; x.lineWidth = 15; x.beginPath(); x.moveTo(ex - w, ey + 8 + k * 0.4); x.quadraticCurveTo(ex, ey + 8 - k * 1.8, ex + w, ey + 8 + k * 0.4); x.stroke(); return; }   // från ett streck till en glad båge (Sanna 30/11)
    x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(ex, ey + 16 * b, 24 + 3 * glad, (32 + 3 * glad) * (1 - 1.5 * b), 0, 0, 7); x.fill();
    x.fillStyle = '#FFF'; if (b < 0.3) { x.beginPath(); x.arc(ex + 8, ey - 12, 9 + 2 * glad, 0, 7); x.fill(); } });
  // munnen: leendet växer, gap öppnar den nedåt (halvmåne med tunga)
  const mr = 62 + 16 * glad, v0 = 0.22 - 0.07 * glad;
  if (gap > 0.03) { const mx = mr * Math.cos(v0 * Math.PI), my = cy + 22 + mr * Math.sin(v0 * Math.PI) - 8 * gap, dj = 30 + 46 * gap, m = new Path2D(`M${cx - mx} ${my}Q${cx} ${my + 14} ${cx + mx} ${my}Q${cx + mx * 0.85} ${my + dj} ${cx} ${my + dj}Q${cx - mx * 0.85} ${my + dj} ${cx - mx} ${my}Z`); x.save();
    x.fillStyle = '#7A2A1C'; x.fill(m); x.clip(m); x.fillStyle = '#F0807A'; x.beginPath(); x.ellipse(cx, my + dj + 6, mx * 0.62, dj * 0.5, 0, 0, 7); x.fill(); x.restore();
    x.strokeStyle = '#3A2414'; x.lineWidth = 12; x.stroke(m); }
  else { x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, mr, v0 * Math.PI, (1 - v0) * Math.PI); x.stroke(); }
  return c;
}

// ett träd med kortare stam: allt under rad y0 trycks ihop n rader (ingen skarv)
function kortStam(i, y0, n) {
  const c = duk(i.width, i.height - n), x = c.getContext('2d');
  x.drawImage(i, 0, 0, i.width, y0, 0, 0, i.width, y0); x.drawImage(i, 0, y0, i.width, i.height - y0, 0, y0, i.width, i.height - y0 - n);
  return c;
}

