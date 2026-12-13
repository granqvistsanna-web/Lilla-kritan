// 078 Räven och paraplyet i boken: uppslaget, byggt en gång. Storyboarden (scen.js) och scenen (grind 6) läser samma kort, koordinater och vyer.
// 069:s höstuppslag utan äppelträd: lövträd ute vid kanterna, en sten, fri mark i mitten. Kojan till höger, räven med paraplyet till vänster om mitten.
import * as THREE from 'three';
import { duk, tex, trim, kritYta, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, ruta, bredare, mark, kortmotor, mat, urklipp, djup, skugga, PARM } from '/produktion/three-rum/popupbok/uppslag.js';
import { BOK, PB, GREPP, HEM, KOJA, KOJH, MUSH, IGH } from './matt.js';
import { djur } from './djur.js';
export * from './matt.js';
const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/', RQ = '/assets/rekvisita/', G6 = '/avsnitt/069-raven-och-applena-i-boken/grind6/';
export const PARA_SRC = RQ + 'paraply/cut/paraply-bok.png', KOJA_SRC = RQ + 'koja/cut/koja.png';

function solAnsikte(i) {   // solens ansikte (som 065 och 069)
  const c = duk(i.width, i.height), x = c.getContext('2d'), cx = 433, cy = 434; x.drawImage(i, 0, 0);
  x.translate(512, 512); x.scale(1.37, 1.37); x.translate(-cx, -cy); x.lineCap = 'round';
  x.fillStyle = 'rgba(236,92,96,0.5)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50, 42, 28, 0, 0, 7); x.fill(); }
  for (const s of [-1, 1]) { x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(cx + s * 78, cy - 30, 24, 32, 0, 0, 7); x.fill(); x.fillStyle = '#FFF'; x.beginPath(); x.arc(cx + s * 78 + 8, cy - 42, 9, 0, 7); x.fill(); }
  x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, 62, 0.22 * Math.PI, 0.78 * Math.PI); x.stroke(); return c;
}
export const BAND = [['#E2463A', '#EC6A5C', '#C8382E'], ['#F7C83A', '#FBDB72', '#E0AE26'], ['#5DA845', '#82C26A', '#488C34'], ['#3F8FD2', '#6CAEE2', '#2F76B4']];   // röd, gul, grön, blå
function regnbage(n) {   // n band utifrån och in, i krita med vit kant
  const W = 2000, H = 1010, c = duk(W, H), x = c.getContext('2d'), R = 985, b = 98;
  const halv = (r0, r1) => { x.beginPath(); x.arc(W / 2, H, r0, Math.PI, 0); x.arc(W / 2, H, r1, 0, Math.PI, true); x.closePath(); };
  if (n) { x.fillStyle = '#FFFDF8'; halv(R + 14, R - n * b - 14); x.fill(); }
  for (let i = 0; i < n; i++) { const k = duk(W, H), y = k.getContext('2d'); kritYta(y, W, H, ...BAND[i], 1); x.save(); halv(R - i * b, R - (i + 1) * b); x.clip(); x.drawImage(k, 0, 0); x.restore(); }
  return tex(c);
}

export async function byggUppslaget(scen) {
  const [HIMMEL, KULLE_BAK, KULLE_FRAM, MOLN1, MOLN2, MOLN3, TRADG, EKH, HOG, TRADO, SK1, SK2, SK3, STEN, GRAS, LOV_O, LOV_R, LOV_G, LOV_B] = await Promise.all([
    ...['himmel', 'kulle-bak-host', 'kulle-fram-host', 'moln-stor', 'moln-mellan', 'moln-liten', 'trad-gult', 'ek-host', 'lovhog-bok'].map(n => P + n + '.png'), ...['trad-host', 'skog-1', 'skog-2', 'skog-3'].map(n => G6 + n + '.png'),
    B + 'skogen-saker/sten.png', '/assets/stiltest-premium/cut/egen/gras.png', ...['orange', 'rott', 'gult', 'brunt'].map(n => `${RQ}lov/cut/lov-${n}.png`)].map(lad));
  const [SOL_I, PARA_I, KOJA_I] = await Promise.all([P + 'sol-bok.png', PARA_SRC, KOJA_SRC].map(bild));
  skrivbord(scen, [['#E2563F', 3.9, 1.2, 0.5], ['#F2C23A', 4.1, 1.5, 0.35], ['#3F8FD2', -4, 1.7, -0.25]]);
  const { insida, satt } = await skapaBok(scen, { farg: '#8A5A34', figur: PARA_I, doodles: true, oppna: PARM, storlek: BOK });
  const { kort, platt, pa, KSKUGGA } = kortmotor(scen, insida, { kskugga: ['52,40,14', 0.42, 0.16], paSkuggsida: true, mjuk: true });
  const plan = (map, w, h = w * map.image.height / map.image.width) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); m.customDepthMaterial = djup(map); return m; };
  const los = m => { m.visible = false; scen.add(m); return m; };

  // ---- landskapet ----
  const BAK = [kort(bredare(KULLE_BAK, 5.2 * BOK * 0.95), 2.45 / 5.2, 0, -0.6), kort(bredare(KULLE_FRAM, 6.2 * BOK * 1.14), 1.95 / 6.2, 0.05, -0.47)];
  for (const k of BAK) k.m.receiveShadow = false;
  const HIMLEN = pa(bredare(HIMMEL, 1.5), 1.56 * BOK, 0, 0.02 + 1.56 * BOK / 2, 0.004, 2.3 * BOK, '#E4EAEC');
  const GRA = (() => { const i = HIMLEN.material.map.image, c = duk(i.width, i.height), x = c.getContext('2d'); x.filter = 'saturate(0.28) brightness(1.5)'; x.drawImage(i, 0, 0); x.filter = 'none';   // regnhimlen (063)
    x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(190,203,212,0.45)'; x.fillRect(0, 0, c.width, c.height);
    const m = new THREE.Mesh(HIMLEN.geometry, mat(tex(c), { transparent: true, opacity: 0, depthWrite: false })); m.position.z = 0.003; HIMLEN.add(m); return m; })();
  const BAGEN = [0, 1, 2, 3, 4].map(n => regnbage(n)), RBAGE = pa(BAGEN[4], 0.8, 0.3, 0.36 + 0.4, 0.009);
  const SOLEN = pa(tex(trim(solAnsikte(SOL_I))), 0.5, -0.86, 0.925);
  const MOLNEN = [[MOLN1, 0.2, -1.75, 1.06], [MOLN2, 0.2, -0.36, 1.09], [MOLN3, 0.14, 1.15, 1.06]].map(([m, h, x, y], i) => ({ m: pa(m, h, x, y, 0.016 + 0.006 * i), x, i }));
  platt(tex(mark('#B99A45', '#CDB264', '#8F8A3A')), 2.26 * BOK, 0, 0, 1.5 * BOK, SIDA + 0.0004);
  const dov = m => { const i = m.image, c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = '#C8A050'; x.globalAlpha = 0.35; x.fillRect(0, 0, c.width, c.height); return tex(c); };
  const SKOG = [...[[SK1, -1.75], [SK2, -0.55], [SK3, 0.65], [SK1, 1.85]].map(([m, x], i) => [dov(m), x, -0.64 - 0.006 * i, 0.62]),
    [TRADO, -1.46, -0.2, 0.6], [EKH, -1.16, -0.26, 0.64], [TRADG, -0.83, -0.18, 0.58], [TRADG, 1.5, -0.3, 0.5], [HOG, -1.33, -0.04, 0.13], [STEN, -0.6, -0.12, 0.075], [GRAS, -1.3, 0.5, 0.075], [GRAS, 0.2, -0.28, 0.06], [GRAS, 1.36, 0.6, 0.08]].map(([m, x, z, h]) => kort(m, h, x, z));
  // tre olika stora höstträd tätt ihop till vänster, lite framför backen, och en lövhög vid stammarna (som 063 och 069, Sanna 2026-12-13)
  const SORT = [LOV_O, LOV_R, LOV_G, LOV_B], ab = i => Math.abs((Math.sin(i * 127.1) * 43758.5) % 1);
  const MARKLOV = Array.from({ length: 14 }, (_, i) => { const m = platt(SORT[i % 4], 0.05, (i < 8 ? -1.25 : 1.2) + 0.55 * ab(i + 1), -0.12 + 0.5 * ab(i + 40), undefined, SIDA + 0.0015 + 0.0002 * i); m.rotation.z = 6.28 * ab(i + 9); return m; });

  // ---- paraplyet: origo i greppet, så att det vrids i tassen ----
  const PT = tex(trim(PARA_I)), PR = ruta(PARA_I), paraplan = () => { const m = plan(PT, PR.w * PB, PR.h * PB); m.geometry.translate((PR.ox + PR.w / 2 - GREPP[0]) * PB, (GREPP[1] - PR.oy - PR.h / 2) * PB, 0); return m; };
  const para = los(paraplan()), KSK = los(new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.05), KSKUGGA)); KSK.rotation.x = -Math.PI / 2; KSK.renderOrder = 1;
  const PARANER = (PR.oy + PR.h - GREPP[1]) * PB;   // greppets höjd när paraplyet står på kroken
  // ---- kojan ----
  const KT = tex(trim(KOJA_I)), koja = kort(KT, KOJH, KOJA[0], KOJA[1]); koja.m.receiveShadow = true;
  const YTA = { paraply: { m: para, r: PR }, koja: { m: koja.m.clone(), r: ruta(KOJA_I) } };
  YTA.koja.m = (() => { const m = plan(KT, koja.w, KOJH); m.position.set(KOJA[0], SIDA + KOJH / 2, KOJA[1]); return los(m); })();
  // ---- djuren, musens löv ----
  const mus = await djur(scen, 'mus', MUSH, KSKUGGA), ig = await djur(scen, 'igelkott', IGH, KSKUGGA);
  const LOV = los(plan(LOV_G, 0.175));
  // ---- regnet (063:s runda droppar), ringarna ----
  const DROPP_M = (() => { const c = duk(96, 160), x = c.getContext('2d'); kritYta(x, 96, 160, '#A9CBE6', '#86B2D6', '#CFE4F4', 0.4);
    x.globalCompositeOperation = 'destination-in'; x.beginPath(); x.moveTo(48, 6); x.bezierCurveTo(58, 50, 90, 78, 90, 112); x.arc(48, 112, 42, 0, Math.PI); x.bezierCurveTo(6, 78, 38, 50, 48, 6); x.fill();
    x.globalCompositeOperation = 'source-over'; x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.ellipse(34, 108, 8, 16, 0.2, 0, 7); x.fill(); return tex(c); })();
  const droppe = w => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 1.67), new THREE.MeshBasicMaterial({ map: DROPP_M, transparent: true, alphaTest: 0.35 })); m.customDepthMaterial = djup(DROPP_M); return los(m); };
  const REGN = Array.from({ length: 70 }, (_, i) => { const m = droppe(0.0115); m.position.set(-1.45 + 3.1 * ab(i + 3), SIDA + 0.03 + 0.95 * ab(i + 71), -0.42 + 0.95 * ab(i + 151)); return m; });
  const DROPPAR = Array.from({ length: 16 }, () => droppe(0.015));
  const RING_M = (() => { const c = duk(256, 256), x = c.getContext('2d'); x.strokeStyle = '#F4FAFF'; x.lineWidth = 13; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke(); return tex(c); })();
  const RINGAR = Array.from({ length: 12 }, (_, i) => { const r = 0.016 + 0.02 * ab(i + 5), m = los(new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 1.6 * r), new THREE.MeshBasicMaterial({ map: RING_M, transparent: true, opacity: 0.4, depthWrite: false }))); m.rotation.x = -Math.PI / 2; m.position.set(-1.3 + 2.8 * ab(i + 11), SIDA + 0.0018, -0.1 + 0.65 * ab(i + 31)); return m; });

  // ---- vyerna (g = rävens fot) ----
  const gv = (dx, dy, dz, mx, my, fov = 30) => g => [g.clone().add(v3(dx, dy, dz)), g.clone().add(v3(mx, my, 0)), fov], fast = (px, py, pz, mx, my, mz, fov = 30) => () => [v3(px, py, pz), v3(mx, my, mz), fov];
  const [hx, hz] = HEM, [kx, kz] = KOJA;
  const VY = {
    bord: fast(-0.5, 4.85, 7.7, 0, 0.25, -0.1, 32), in: fast(0, 0.72, 2.3, 0, 0.44, -0.15, 32),
    traden: fast(-1.06, 0.56, 1.5, -1.06, 0.36, -0.3, 32), entre: gv(0.02, 0.42, 1.3, 0.02, 0.17), halv: gv(0.02, 0.36, 1.0, 0.02, 0.2), nara: gv(0.02, 0.3, 0.8, 0.01, 0.2),
    regn: fast(-0.1, 0.62, 2.0, -0.1, 0.4, 0, 32), oron: gv(0, 0.33, 0.62, 0, 0.24),
    ritpara: fast(hx - 0.14, 0.5, hz + 1.5, hx - 0.14, 0.37, hz), para: fast(hx - 0.08, 0.48, hz + 1.42, hx - 0.08, 0.36, hz), duk: fast(hx - 0.09, 0.62, hz + 0.95, hx - 0.09, 0.52, hz), under: fast(hx - 0.08, 0.36, hz + 1.12, hx - 0.08, 0.25, hz),
    lov: fast(-0.7, 0.3, 0.98, -0.7, 0.16, 0.34), 'lov-nara': fast(-0.7, 0.22, 0.8, -0.7, 0.135, 0.34), musen: fast(-0.72, 0.24, 0.86, -0.72, 0.14, 0.34),
    kant: fast(-0.52, 0.42, 1.55, -0.52, 0.27, 0.3), igel: fast(-0.78, 0.26, 0.94, -0.78, 0.155, 0.34),
    svans: fast(hx + 0.13, 0.24, hz + 0.62, hx + 0.12, 0.175, hz), 'para-h': fast(hx + 0.03, 0.46, hz + 1.36, hx + 0.03, 0.34, hz),
    ritkoja: fast(0.42, 0.56, 1.95, 0.42, 0.36, 0.1), koja: fast(kx - 0.06, 0.46, 1.42, kx - 0.06, 0.345, kz), 'koja-hej': fast(kx + 0.06, 0.46, 1.36, kx + 0.06, 0.345, kz), 'koja-bred': fast(0.36, 0.56, 1.95, 0.36, 0.36, 0.1), 'koja-in': fast(kx, 0.34, 0.95, kx, 0.235, kz), 'koja-svans': fast(kx + 0.12, 0.34, 1.0, kx + 0.12, 0.225, kz), tak: fast(kx, 0.6, 1.12, kx, 0.5, kz),
    ute: fast(0.05, 0.64, 2.2, 0.05, 0.43, 0), himmel: fast(0.02, 0.6, 2.4, 0.02, 0.555, -0.4, 32), bage: fast(0.3, 0.66, 1.35, 0.3, 0.84, -0.75, 32), alla: fast(-0.02, 0.5, 1.95, -0.02, 0.33, 0.4), slut: gv(0.02, 0.34, 1.0, 0.02, 0.19), ig2: fast(-0.3, 0.3, 1.1, -0.3, 0.155, 0.44), mus2: fast(-0.09, 0.28, 1.08, -0.09, 0.14, 0.5),
  };
  return { satt, insida, kort, BAK, SKOG, MARKLOV, HIMLEN, GRA, BAGEN, RBAGE, SOLEN, MOLNEN, para, PARANER, KSK, koja, YTA, mus, ig, LOV, REGN, RINGAR, DROPPAR, VY };
}
