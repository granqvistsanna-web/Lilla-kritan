// 069 Räven och äpplena i boken: uppslaget, byggt en gång. Storyboarden (scen.js) och scenen (grind 6) läser samma kort, koordinater och vyer.
// Höstuppslaget ur 063 omlagt: tre äppelträd till höger (rött, gult, grönt), lövhögen till vänster, fri mark emellan.
import * as THREE from 'three';
import { duk, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, ruta, bredare, mark, kortmotor, mat, urklipp, djup, skugga, PARM } from '/produktion/three-rum/popupbok/uppslag.js';

const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/', RQ = '/assets/rekvisita/', G2 = '/avsnitt/069-raven-och-applena-i-boken/grind2/', G6 = '/avsnitt/069-raven-och-applena-i-boken/grind6/';
import { BOK, E, SKK, TRADX, TRADZ, TRADH, HOG1, HOG2, IG, IGH, AH, KRATTA, KRH, KARRA, karraTrad } from './matt.js';
export * from './matt.js';

function solAnsikte(i) {   // solens ansikte (som 065)
  const c = duk(i.width, i.height), x = c.getContext('2d'), cx = 433, cy = 434; x.drawImage(i, 0, 0);
  x.translate(512, 512); x.scale(1.37, 1.37); x.translate(-cx, -cy); x.lineCap = 'round';
  x.fillStyle = 'rgba(236,92,96,0.5)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50, 42, 28, 0, 0, 7); x.fill(); }
  for (const s of [-1, 1]) { x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(cx + s * 78, cy - 30, 24, 32, 0, 0, 7); x.fill(); x.fillStyle = '#FFF'; x.beginPath(); x.arc(cx + s * 78 + 8, cy - 42, 9, 0, 7); x.fill(); }
  x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, 62, 0.22 * Math.PI, 0.78 * Math.PI); x.stroke(); return c;
}
function nedre(map, andel) {   // högens främre halva, ojämn lövkant upptill (063)
  const i = map.image, W = i.width, h = Math.round(i.height * andel), a = Math.round(i.height * 0.07), c = duk(W, h + a), x = c.getContext('2d'), n = 11;
  x.beginPath(); x.moveTo(0, h + a); x.lineTo(0, a * 0.8);
  for (let k = 0; k < n; k++) { const x0 = W * k / n, x1 = W * (k + 1) / n, topp = a * [0.05, 0.3, 0.15][k % 3] - a * 0.6; x.quadraticCurveTo((x0 + x1) / 2, topp, x1, a * [0.75, 0.9, 0.7][(k * 2) % 3]); }
  x.lineTo(W, h + a); x.closePath(); x.clip(); x.drawImage(i, 0, i.height - h - a, W, h + a, 0, 0, W, h + a); return tex(c);
}
// ögat, kinden, brynet och munnen i kod: oga (dx, dy = blicken), mun, bryn. Minerna i IGMIN
export const IGMIN = { oppen: {}, blund: { oga: 'blund' }, gasp: { oga: 'blund', mun: 'gasp' }, halvgasp: { oga: 'smal', mun: 'o' }, smal: { oga: 'smal' }, glad: { oga: 'glad', mun: 'stor' }, nojd: { oga: 'glad' }, forvanad: { oga: 'stor', mun: 'o', bryn: 1 },
  ledsen: { mun: 'sur', bryn: -1, dy: 5 }, ner: { dx: 7, dy: 9 }, bak: { dx: -7, mun: 'o' }, stor: { oga: 'stor', mun: 'stor' }, tugg1: { oga: 'glad', mun: 'tugg', kind: 1.25 }, tugg2: { oga: 'glad', mun: 'o', kind: 1.1 } };
function igelkott(i, { oga = 'oppen', mun = 'le', bryn = 0, dx = 0, dy = 0, kind = 1 }) {
  const c = duk(i.width, i.height), x = c.getContext('2d'), ex = 735, ey = 350, ell = (px, py, rx, ry, f) => { x.fillStyle = f; x.beginPath(); x.ellipse(px, py, rx, ry, 0, 0, 7); x.fill(); }, M = '#2E1C12'; x.drawImage(i, 0, 0); x.lineCap = 'round'; x.strokeStyle = M;
  ell(ex - 22, ey + 72, 34 * kind, 21 * kind, 'rgba(236,110,96,0.45)');
  x.lineWidth = 11; x.beginPath();
  if (oga === 'blund') { x.arc(ex, ey - 8, 24, 0.12 * Math.PI, 0.88 * Math.PI); x.stroke(); }
  else if (oga === 'glad') { x.arc(ex, ey + 14, 26, 1.12 * Math.PI, 1.88 * Math.PI); x.stroke(); }
  else { const k = oga === 'stor' ? 1.22 : 1; ell(ex + dx, ey + dy, 23 * k, oga === 'smal' ? 13 : 31 * k, M); if (oga !== 'smal') { ell(ex + dx * 1.6 + 8, ey + dy * 1.4 - 11, 9 * k, 9 * k, '#FFF'); if (k > 1) ell(ex - 9, ey + 14, 5, 5, '#FFF'); } }
  if (bryn) { x.lineWidth = 10; x.beginPath(); if (bryn > 0) x.arc(ex, ey - 30, 34, 1.2 * Math.PI, 1.75 * Math.PI); else { x.moveTo(ex - 34, ey - 46); x.quadraticCurveTo(ex - 2, ey - 56, ex + 22, ey - 74); } x.stroke(); }
  if (mun === 'gasp') { ell(808, 448, 24, 31, '#5A2420'); ell(806, 462, 14, 12, '#E88A86'); }
  else if (mun === 'o') ell(808, 450, 12, 14, '#5A2420');
  else if (mun === 'stor') { x.fillStyle = '#5A2420'; x.beginPath(); x.moveTo(772, 438); x.quadraticCurveTo(806, 448, 838, 436); x.quadraticCurveTo(830, 484, 802, 484); x.quadraticCurveTo(776, 480, 772, 438); x.fill(); ell(803, 473, 15, 8, '#E88A86'); }
  else { x.lineWidth = 10; x.beginPath(); if (mun === 'sur') { x.moveTo(784, 462); x.quadraticCurveTo(808, 442, 830, 458); } else if (mun === 'tugg') { x.moveTo(782, 450); x.quadraticCurveTo(796, 462, 808, 450); x.quadraticCurveTo(820, 440, 834, 448); } else { x.moveTo(778, 444); x.quadraticCurveTo(808, 470, 838, 442); } x.stroke(); }
  return tex(trim(c));
}

export async function byggUppslaget(scen) {
  const [HIMMEL, KULLE_BAK, KULLE_FRAM, MOLN1, MOLN2, MOLN3, TRADG, T1, T2, T3, TRADO, SK1, SK2, SK3, HOG, AR, AG, AGR, STEN, GRAS, SK_U, SK_H, KRAT, LOV_O, LOV_R, LOV_G, LOV_B] = await Promise.all([
    ...['himmel', 'kulle-bak-host', 'kulle-fram-host', 'moln-stor', 'moln-mellan', 'moln-liten', 'trad-gult'].map(n => P + n + '.png'),
    ...['trad-gront', 'trad-gult', 'trad-rott', 'trad-host', 'skog-1', 'skog-2', 'skog-3'].map(n => G6 + n + '.png'), P + 'lovhog-bok.png',
    RQ + 'applet-rott/cut/applet-rott-v3-tunn.png', G2 + 'applet-gult.png', G2 + 'applet-gront.png', B + 'skogen-saker/sten.png', '/assets/stiltest-premium/cut/egen/gras.png',
    RQ + 'skottkarra/cut/skottkarra-utan-hjul.png', RQ + 'skottkarra/cut/skottkarra-hjul.png', RQ + 'kratta/cut/kratta.png', ...['orange', 'rott', 'gult', 'brunt'].map(n => `${RQ}lov/cut/lov-${n}.png`)].map((f, i) => i === 20 || i === 21 ? bild(f).then(tex) : lad(f)));
  const [SOL_I, AR_I, IG_I, SKH_I, KR_I] = await Promise.all([P + 'sol-bok.png', RQ + 'applet-rott/cut/applet-rott-v3-tunn.png', G6 + 'igelkott.png', RQ + 'skottkarra/cut/skottkarra.png', RQ + 'kratta/cut/kratta.png'].map(bild));
  skrivbord(scen, [['#E2563F', 3.9, 1.2, 0.5], ['#F2C23A', 4.1, 1.5, 0.35], ['#3F8FD2', -4, 1.7, -0.25]]);
  const { insida, satt } = await skapaBok(scen, { farg: '#8A5A34', figur: AR_I, doodles: true, oppna: PARM, storlek: BOK });
  const { kort, platt, pa, KSKUGGA } = kortmotor(scen, insida, { kskugga: ['52,40,14', 0.42, 0.16], paSkuggsida: true, mjuk: true });
  const plan = (map, w, h = w * map.image.height / map.image.width) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); m.customDepthMaterial = djup(map); return m; };

  // ---- landskapet ----
  const BAK = [kort(bredare(KULLE_BAK, 5.2 * BOK * 0.95), 2.45 / 5.2, 0, -0.6), kort(bredare(KULLE_FRAM, 6.2 * BOK * 1.14), 1.95 / 6.2, 0.05, -0.47)];
  for (const k of BAK) k.m.receiveShadow = false;
  pa(bredare(HIMMEL, 1.5), 1.56 * BOK, 0, 0.02 + 1.56 * BOK / 2, 0.004, 2.3 * BOK, '#E4EAEC');
  const SOLEN = pa(tex(trim(solAnsikte(SOL_I))), 0.5, -0.14, 0.925);   // höjden 0,79–1,17 på pärmen: helt i bild eller helt ute i varje vy
  const MOLNEN = [[MOLN1, 0.18, -1.8, 1.04], [MOLN2, 0.23, 0.6, 1.052], [MOLN3, 0.13, 1.35, 1.03]].map(([m, h, x, y], i) => ({ m: pa(m, h, x, y, 0.016 + 0.006 * i), x, i }));
  platt(tex(mark('#B99A45', '#CDB264', '#8F8A3A')), 2.26 * BOK, 0, 0, 1.5 * BOK, SIDA + 0.0004);
  // skogen: Sannas block ur Flow (30/11) mellan kullarna, dämpade mot kullens färg så att äppelträden står först
  const SKOGV = 'E', dov = (m, f, a) => { const i = m.image, c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = f; x.globalAlpha = a; x.fillRect(0, 0, c.width, c.height); return tex(c); };
  const SV = { F: [0, 0, []], A: [0, 0.56, [[0, -1.62], [1, -0.5], [2, 0.5], [0, 1.6]]], B: [0.5, 0.46, [[1, -1.75], [0, -0.82], [2, 0.12], [1, 1.02], [0, 1.95]]], D: [0, 0.62, [[0, -1.75], [1, -0.55], [2, 0.65], [0, 1.85]], -0.64], E: [0.35, 0.62, [[0, -1.75], [1, -0.55], [2, 0.65], [0, 1.85]], -0.64], C: [0.4, 0.5, [[0, -1.35], [1, 1.85]]] }[SKOGV];
  const SKOGEN = SV[2].map(([n, x], i) => [SV[0] ? dov([SK1, SK2, SK3][n], '#C8A050', SV[0]) : [SK1, SK2, SK3][n], x, (SV[3] || -0.53) - 0.006 * i, SV[1]]);
  const SKOG = [[TRADG, -1.2, -0.36, 0.56], [TRADO, -1.43, -0.42, 0.46], ...SKOGEN, [STEN, -1.74, -0.3, 0.085], ...[[-0.5, -0.2, 0.06], [1.2, 0.66, 0.08], [0.72, 0.72, 0.07], [-1.32, 0.66, 0.075]].map(([x, z, h]) => [GRAS, x, z, h])].map(([m, x, z, h]) => kort(m, h, x, z));

  // ---- äppelträden: kort + äpplen i kronan (barn till kortet, så att de fälls och gungar med) ----
  const APPLE = { rott: AR, gult: AG, gront: AGR };
  const KR = {   // andelar av trädets bild; [5] faller i kärran, [4] på huvudet (rött)
    gront: [[0.3, 0.25], [0.6, 0.12], [0.72, 0.27], [0.48, 0.38], [0.82, 0.42], [0.2, 0.5]], gult: [[0.3, 0.2], [0.54, 0.1], [0.73, 0.2], [0.47, 0.29], [0.88, 0.36], [0.22, 0.38]], rott: [[0.3, 0.2], [0.52, 0.1], [0.74, 0.19], [0.5, 0.32], [0.89, 0.34], [0.18, 0.39]] };
  const trad = {}; for (const [n, map] of [['gront', T1], ['gult', T2], ['rott', T3]]) {
    const H = TRADH[n], W = H * map.image.width / map.image.height, k = kort(map, H, TRADX[n], TRADZ[n]); k.applen = KR[n].map(([u, v], i) => { const a = plan(APPLE[n], AH * 0.87); a.position.set((u - 0.5) * W, (1 - v) * H, 0.006 + 0.001 * i); k.m.add(a); return a; }); trad[n] = k; }
  // äpplen på egen hand: i luften, på huvudet, på marken, i tassen, med tuggmärken
  const tuggat = (() => { const c = duk(AR.image.width, AR.image.height), x = c.getContext('2d'); x.drawImage(AR.image, 0, 0); x.globalCompositeOperation = 'destination-out'; const w = c.width, h = c.height;
    for (const [u, v, r] of [[0.02, 0.55, 0.15], [0.06, 0.78, 0.13]]) { x.beginPath(); x.arc(w * u, h * v, w * r, 0, 7); x.fill(); } return tex(c); })();
  const LOST = Object.fromEntries([['rott', AR], ['gult', AG], ['gront', AGR], ['tugg', tuggat]].map(([n, t]) => { const m = plan(t, AH * 0.87); scen.add(m); m.visible = false; return [n, m]; }));
  // ---- skottkärran: origo vid marken i vänsterkanten; äpplena bakom baljan ----
  const karra = new THREE.Group(), vrid = new THREE.Group(); scen.add(karra); karra.add(vrid);
  const HJ = [156.5 * SKK, (422 - 286) * SKK];   // hjulets mitt
  vrid.position.set(...HJ, 0);
  const kropp = plan(SK_U, 970 * SKK, 445 * SKK); kropp.position.set(485 * SKK - HJ[0], (422 - 222.5) * SKK - HJ[1], 0.002); vrid.add(kropp);
  const hjul = plan(SK_H, 284 * SKK); hjul.position.set(0, 0, 0.004); vrid.add(hjul);
  const LAST = ['gront', 'gult', 'rott'].map((n, i) => { const a = plan(APPLE[n], AH * 0.87); a.position.set((222 + i * 150) * SKK - HJ[0], 415 * SKK - HJ[1] + 0.01, -0.004 - 0.001 * i); vrid.add(a); return a; });
  const KSK = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.07), KSKUGGA); KSK.rotation.x = -Math.PI / 2; KSK.position.set(0.15, 0.001, 0.004); KSK.renderOrder = 1; karra.add(KSK);
  // ritytorna: hela bilden som kort
  const YTA = { karra: (() => { const m = plan(tex(trim(SKH_I)), 970 * SKK, 445 * SKK); scen.add(m); m.position.set(KARRA[0] + 485 * SKK, SIDA + (422 - 222.5) * SKK, KARRA[1]); m.visible = false; return { m, r: ruta(SKH_I) }; })(),
    kratta: (() => { const m = plan(tex(trim(KR_I)), KRH * KR_I.width / KR_I.height); scen.add(m); m.position.set(KRATTA[0], SIDA + KRH / 2, KRATTA[1]); m.visible = false; return { m, r: ruta(KR_I) }; })() };
  const kratta = new THREE.Group(), krm = plan(KRAT, KRH * KR_I.width / KR_I.height); krm.position.y = KRH / 2; kratta.add(krm); scen.add(kratta);
  // ---- lövhögarna (bak + fram) och igelkotten emellan ----
  const hog = ([x, z]) => { const b = kort(HOG, 0.2, x, z), f = kort(nedre(HOG, 0.55), 0.2 * 0.62, x, z + 0.07, { flik: false }); b.m.receiveShadow = f.m.receiveShadow = true;
    return { b, f, satt(s) { b.m.visible = f.m.visible = s > 0; if (b.flik) b.flik.visible = s > 0; b.m.scale.setScalar(s || 1); f.m.scale.setScalar(s || 1); } }; };
  const H1 = hog(HOG1), H2 = hog(HOG2);
  const IGT = Object.fromEntries(Object.entries(IGMIN).map(([o, m]) => [o, igelkott(IG_I, m)])), ig = plan(IGT.oppen, IGH * IGT.oppen.image.width / IGT.oppen.image.height); scen.add(ig);
  // ---- löven: på marken, i luften, täcket ----
  const SORT = [LOV_O, LOV_R, LOV_G, LOV_B], rnd = i => (Math.sin(i * 127.1) * 43758.5) % 1, ab = i => Math.abs(rnd(i));
  const MARKLOV = Array.from({ length: 24 }, (_, i) => { const m = platt(SORT[i % 4], 0.055, -0.52 + 0.36 * ab(i + 1), 0.34 + 0.26 * ab(i + 40), undefined, SIDA + 0.0015 + 0.0002 * i); m.rotation.z = 6.28 * ab(i + 9); return m; });
  const YRA = Array.from({ length: 24 }, (_, i) => { const m = plan(SORT[i % 4], 0.045); scen.add(m); const u = i / 23; m.position.set(-1.2 + 0.62 * u + 0.1 * rnd(i), SIDA + 0.12 + 0.34 * Math.sin(Math.PI * (0.15 + 0.75 * u)) + 0.1 * rnd(i + 5), 0.22 + 0.2 * ab(i + 3)); m.rotation.z = 6.28 * ab(i); return m; });
  const DRAG = Array.from({ length: 9 }, (_, i) => { const m = plan(SORT[i % 4], 0.055); scen.add(m); m.rotation.z = 6.28 * ab(i + 2); return m; });   // löven framför krattan
  const TACKE = [LOV_R, LOV_G, LOV_B].map((t, i) => { const m = plan(t, 0.062); scen.add(m); m.position.set(HOG2[0] - 0.06 + 0.065 * i, SIDA + [0.14, 0.165, 0.135][i], HOG2[1] + 0.085); m.rotation.z = [0.5, -0.1, -0.6][i]; return m; });
  // vinden: öppna krumelurer (063)
  const VIND = (() => { const c = duk(2048, 700), x = c.getContext('2d'); x.strokeStyle = '#FFFFFF'; x.lineCap = 'round'; x.lineWidth = 14;
    for (const [cx, cy, s] of [[300, 220, 1], [900, 420, 0.8], [1450, 180, 1.1], [1800, 480, 0.7]]) { x.beginPath(); x.moveTo(cx - 220 * s, cy + 30 * s); x.bezierCurveTo(cx - 80 * s, cy - 40 * s, cx + 60 * s, cy + 40 * s, cx + 120 * s, cy); x.arc(cx + 120 * s, cy - 40 * s, 40 * s, Math.PI / 2, -Math.PI, true); x.stroke(); }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.58), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, opacity: 0.85, depthWrite: false })); m.position.set(-0.62, SIDA + 0.34, 0.55); scen.add(m); return m; })();

  // ---- vyerna (g = rävens fot) ----
  const gv = (dx, dy, dz, mx, my, fov = 30) => g => [g.clone().add(v3(dx, dy, dz)), g.clone().add(v3(mx, my, 0)), fov];
  const tv = n => () => [v3(TRADX[n] + (n === 'gront' ? -0.04 : 0.02), 0.44, 1.46), v3(TRADX[n] + (n === 'gront' ? -0.04 : 0.02), 0.415, 0), 30];
  const VY = {
    bord: () => [v3(-0.5, 4.85, 7.7), v3(0, 0.25, -0.1), 32],
    in: () => [v3(0, 0.72, 2.3), v3(0, 0.44, -0.15), 32],
    traden: () => [v3(0.69, 0.62, 1.75), v3(0.69, 0.42, -0.1), 32],
    kronor: () => [v3(0.56, 0.62, 1.3), v3(0.56, 0.6, -0.1), 32],
    entre: gv(-0.12, 0.42, 1.3, -0.14, 0.17),
    halv: gv(0.02, 0.36, 1.0, -0.02, 0.2), nara: gv(0.02, 0.3, 0.8, 0, 0.2),
    'tr-gront': tv('gront'), 'tr-gult': tv('gult'), 'tr-rott': tv('rott'),
    karra: gv(-0.2, 0.42, 1.2, -0.24, 0.17), huvud: gv(-0.04, 0.46, 1.15, -0.06, 0.265), rull: gv(-0.22, 0.42, 1.3, -0.24, 0.18),
    baljan: () => [v3(karraTrad('rott')[0] + 0.2, 0.4, 0.95), v3(karraTrad('rott')[0] + 0.14, 0.14, 0), 30],
    hjul: () => [v3(-0.06, 0.27, 1.12), v3(-0.06, 0.18, 0.08), 30],
    uppslag: () => [v3(-0.5, 0.62, 2.2), v3(-0.5, 0.36, 0.05), 32],
    hog: () => [v3(-1.02, 0.36, 1.2), v3(-1.02, 0.16, 0.3), 30],
    'hog-nara': () => [v3(-0.98, 0.28, 0.98), v3(-0.96, 0.15, 0.3), 30],
    'hog-bred': () => [v3(-0.52, 0.5, 1.8), v3(-0.52, 0.22, 0.3), 30],
    ritak: () => [v3(0.86, 0.44, 1.5), v3(0.86, 0.2, 0.2), 30],
    ritkr: () => [v3(-0.44, 0.42, 1.55), v3(-0.44, 0.2, 0.45), 30],
    'ny-bred': () => [v3(-0.55, 0.42, 1.45), v3(-0.55, 0.19, 0.4), 30],
    ater: gv(0.12, 0.36, 0.95, 0.12, 0.18),
    kratta: () => [v3(-0.2, 0.42, 1.45), v3(-0.2, 0.2, 0.48), 30],
    krattar: gv(-0.34, 0.42, 1.3, -0.34, 0.18),
    ny: () => [v3(-0.82, 0.32, 1.18), v3(-0.82, 0.15, 0.36), 30],
    bort: () => [v3(-0.14, 0.38, 1.05), v3(-0.14, 0.2, 0.1), 30],
  };
  return { satt, insida, kort, BAK, SKOG, SOLEN, MOLNEN, trad, LOST, karra, vrid, hjul, LAST, kropp, YTA, kratta, H1, H2, ig, IGT, MARKLOV, YRA, DRAG, TACKE, VIND, VY };
}
