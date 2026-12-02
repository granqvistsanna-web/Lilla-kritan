// 067 Grodan och badbollen i boken: uppslaget, byggt en gång. Storyboarden (scen.js) och scenen (../scener/boken/boken.js) läser samma kort,
// koordinater och vyer här. Samma luftiga sommaruppslag som 062 (?prov=l): dammen, kullarna, de två lövträden, solen och molnen.
// Nytt: badbollen (rund, platt, munstycke, propp), vassen framför dammen, ankungen i delar, smultronplantan med tre bär och strået.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, ruta, bredare, mark, kortmotor, mat, urklipp, djup, skugga, dataUrl, PARM } from '/produktion/three-rum/popupbok/uppslag.js';
import { rita as ankaSvg, VRID } from '../prov/ankunge/ankunge.js';

export const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/', RQ = '/assets/rekvisita/';
export const BOK = 1.3, HUVUDSAK = RQ + 'badboll/cut/badboll';
export const FH = 0.32;                                   // grodan: ögonen till fötterna, som 062:s luftiga uppslag
export const BOLL = { liten: 0.075, mellan: 0.115, stor: 0.16 };
export const PLATS = { hem: [0.5, 0.46], smultron: [-0.3, 0.56] };   // grodan
export const BOLLPOS = [0.24, 0.54];                       // kritan ritar bollen här, till vänster om grodan
export const ANKA = { h: 0.13, vass: [-0.4, 0.15], mitt: [-0.02, 0.12], smultron: [0.04, 0.5] };   // i vattnet vänd åt höger
export const PLANTA = [-0.72, 0.5], STRAPOS = [-0.03, 0.62], STRAL = 0.2;
export const DAMM = { x: -0.02, z: 0.06, rx: 0.64, rz: 0.31 };

// solens ansikte (som 065): skivan i (512, 512) i sol-bok.png
function solAnsikte(i) {
  const c = duk(i.width, i.height), x = c.getContext('2d'), cx = 433, cy = 434; x.drawImage(i, 0, 0);
  x.translate(512, 512); x.scale(1.37, 1.37); x.translate(-cx, -cy); x.lineCap = 'round';
  x.fillStyle = 'rgba(236,92,96,0.5)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50, 42, 28, 0, 0, 7); x.fill(); }
  for (const s of [-1, 1]) { x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(cx + s * 78, cy - 30, 24, 32, 0, 0, 7); x.fill(); x.fillStyle = '#FFF'; x.beginPath(); x.arc(cx + s * 78 + 8, cy - 42, 9, 0, 7); x.fill(); }
  x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, 62, 0.22 * Math.PI, 0.78 * Math.PI); x.stroke(); return c;
}
// en liten kritsak i kod: form(x) ritar banan, vit kant runt
function kritsak(w, h, form, farg, kant, over) {
  const c = duk(w, h), x = c.getContext('2d'); x.lineJoin = x.lineCap = 'round';
  form(x); x.fillStyle = x.strokeStyle = '#FFF'; x.lineWidth = kant * 2; x.stroke(); x.fill();
  const g = duk(w, h); kritYta(g.getContext('2d'), w, h, ...farg, 1.2); x.save(); form(x); x.clip(); x.drawImage(g, 0, 0); x.restore(); over?.(x); return tex(c);
}

export async function byggUppslaget(scen) {
  const [DAMMB, BLAD, NACKROS, VASS, STEN, TRAD1, EK, VIT, GRAS, HIMMEL, KULLE_BAK, KULLE_FRAM, MOLN1, MOLN2, MOLN3, PLANTAB, BAR] = await Promise.all([
    ...['damm', 'blad', 'nackros', 'vass'].map(n => B + 'dammen-saker/' + n + '.png'), B + 'skogen-saker/sten.png', B + 'skogen-saker/trad.png', RQ + 'ek/cut/ek.png', B + 'vagen-saker/blomma-vit.png',
    '/assets/stiltest-premium/cut/egen/gras.png', ...['himmel', 'kulle-bak', 'kulle-fram', 'moln-stor', 'moln-mellan', 'moln-liten', 'smultronplanta', 'smultron'].map(n => P + n + '.png')].map(lad));
  const [SOL_I, BOLL_I, PLATT_I] = await Promise.all([P + 'sol-bok.png', HUVUDSAK + '.png', P + 'badboll-platt.png'].map(bild));
  skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
  // pärmens siluett: bollen med fälten som springor (en hel rund skiva läses inte som en boll)
  const siluett = duk(BOLL_I.width, BOLL_I.height); { const x = siluett.getContext('2d'), j = await (await fetch(HUVUDSAK + '-kontur.json')).json(); x.drawImage(BOLL_I, 0, 0);
    x.globalCompositeOperation = 'destination-out'; x.lineWidth = 34; x.lineCap = 'round'; for (const d of j.detaljer) x.stroke(new Path2D(d)); }
  const { insida, satt } = await skapaBok(scen, { farg: '#E8683A', figur: siluett, doodles: true, oppna: PARM, storlek: BOK });
  const { kort, platt, pa, KSKUGGA } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.5, 0.22], paSkuggsida: true, mjuk: true });

  // ---- 062:s landskap ----
  const BAK = [kort(bredare(KULLE_BAK, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KULLE_FRAM, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47)];
  BAK[0].m.material.color.set('#D8E6D2'); for (const k of BAK) k.m.receiveShadow = false;
  pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
  const SOLEN = pa(tex(trim(solAnsikte(SOL_I))), 0.7, 0.12, 0.9);
  const MOLNEN = [[MOLN1, 0.22, -0.78, 0.92], [MOLN2, 0.16, -0.5, 1.26], [MOLN3, 0.13, 0.74, 1.02]].map(([m, h, x, y], i) => ({ m: pa(m, h, x, y, 0.016 + 0.006 * i), x, i }));
  const SKOG = [[TRAD1, -0.92, -0.44, 0.74], [EK, -1.36, -0.4, 0.66], [EK, 1.04, -0.46, 0.78], [STEN, -0.79, -0.4, 0.14], [STEN, 1.15, -0.4, 0.085], [STEN, 0.46, -0.36, 0.11],
    [VIT, -0.16, -0.35, 0.076], [VIT, -0.07, -0.37, 0.064], [VIT, -0.24, -0.38, 0.055],
    ...[[-1.12, -0.12, 0.066], [0.92, 0.74, 0.1], [1.2, 0.42, 0.083], [1.18, 0.02, 0.066], [-1.12, 0.74, 0.09]].map(([x, z, h]) => [GRAS, x, z, h])].map(([m, x, z, h]) => kort(m, h, x, z));
  platt(tex(mark('#6CC04A', '#8ED46A', '#56A83A')), 2.26 * BOK, 0, 0.0, 1.5 * BOK, SIDA + 0.0004);
  platt(DAMMB, 2 * DAMM.rx, DAMM.x, DAMM.z, 2 * DAMM.rz);
  { // dammens upphöjda kant (062): bildens vita kritkant på en oval ring, 0,008 hög
    const { rx, rz } = DAMM, kx = rx - 1.28 * 42 / 977, kz = rz - 0.62 * 42 / 423, yta = new THREE.Shape(); yta.absellipse(0, 0, rx, rz, 0, Math.PI * 2);
    const hal = new THREE.Path(); hal.absellipse(0, 0, kx, kz, 0, Math.PI * 2, true); yta.holes.push(hal);
    const geo = new THREE.ExtrudeGeometry(yta, { depth: 0.008, curveSegments: 96, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2 });
    const map = DAMMB.clone(); map.repeat.set(1 / (2 * rx), 1 / (2 * rz)); map.offset.set(0.5, 0.5); map.needsUpdate = true;
    const kant = new THREE.Mesh(geo, [mat(map), mat(null, { color: '#CFC4AA' })]); kant.rotation.x = -Math.PI / 2; kant.position.set(DAMM.x, SIDA + 0.0005, DAMM.z); kant.castShadow = kant.receiveShadow = true; scen.add(kant); }
  // bladen vid bakkanten, bort från bollens bana
  platt(BLAD, 0.2, -0.12, -0.09, undefined, SIDA + 0.003); platt(BLAD, 0.24, 0.3, -0.05, undefined, SIDA + 0.003);
  const NACK = kort(NACKROS, 0.075, 0.34, -0.04, { y: SIDA + 0.005, flik: false });
  // vassen: två ruggar framför dammens vänstra framkant (utanför kanten, ankungen simmar fram bakom dem)
  const VASSEN = [[-0.56, 0.27, 0.27], [-0.44, 0.33, 0.21], [-0.5, -0.17, 0.17]].map(([x, z, h], i) => kort(VASS, h, x, z, { vaj: i }));

  // ---- badbollen: en grupp med origo i bollens mitt, skala = diametern ----
  const boll = new THREE.Group(), helP = (map, w, h) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); m.customDepthMaterial = djup(map); return m; };
  const RUND = tex(trim(BOLL_I)), PL = tex(trim(PLATT_I)), bollRund = helP(RUND, 1, 1), bollPlatt = helP(PL, 1, 0.7 * PL.image.height / PL.image.width);
  // munstycket: ett kort vitt rör, och proppen (röd) i ett snöre. Gruppens vinkel ställs av scenen; längs +x från bollens kant.
  const ROR = kritsak(120, 90, x => { x.beginPath(); x.roundRect(12, 18, 96, 54, 16); }, ['#F3EEE2', '#FFFFFF', '#CFC7B4'], 8, x => { x.strokeStyle = '#B9AF9A'; x.lineWidth = 5; x.beginPath(); x.moveTo(88, 22); x.lineTo(88, 68); x.stroke(); x.beginPath(); x.roundRect(12, 18, 96, 54, 16); x.stroke(); });
  const PROPP = kritsak(110, 110, x => { x.beginPath(); x.roundRect(24, 24, 62, 62, 22); }, ['#E2463A', '#F0695A', '#C23228'], 8);
  const munstycke = new THREE.Group(), ror = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.15), urklipp(ROR)); ror.position.x = 0.07; munstycke.add(ror);
  const propp = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), urklipp(PROPP)); munstycke.add(propp);
  const sn = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.022), new THREE.MeshLambertMaterial({ color: '#FFFFFF' })); munstycke.add(sn);
  boll.add(bollRund, bollPlatt, munstycke); scen.add(boll); munstycke.position.z = 0.004;
  // typ 'rund' | 'platt'; d diametern; p [x, y, z] mitten; v vinkel; m { v, i }: munstyckets riktning (rad) och proppen i eller inte
  const lerpPropp = i => 1 - 0.28 * Math.max(0, Math.min(1, i));
  function stallBoll({ typ = 'rund', d = BOLL.stor, p, v = 0, m, sy = 1 } = {}) {
    boll.visible = !!p; if (!p) return; boll.position.set(...p); boll.scale.set(d, d * sy, d); boll.rotation.z = 0;
    bollRund.visible = typ === 'rund'; bollPlatt.visible = typ === 'platt'; (typ === 'rund' ? bollRund : bollPlatt).rotation.z = v;
    munstycke.visible = !!m; if (!m) return;
    const r = typ === 'rund' ? 0.47 : 0.5, k = Math.min(1.6, BOLL.stor / d * 0.95);   // munstycket är lika stort i alla storlekar, nästan
    munstycke.position.set(Math.cos(m.v) * r, Math.sin(m.v) * r * (typ === 'rund' ? 1 : 0.35), 0.004); munstycke.rotation.z = m.v; munstycke.scale.setScalar(k);
    const i = m.i || 0; propp.position.set(0.1 + 0.09 * i, -0.3 * (1 - i) + 0.06 * Math.sin(Math.PI * i) + (m.svang || 0) * 0, 0.002); propp.rotation.z = 0; propp.scale.setScalar(lerpPropp(i));
    sn.position.set(0.06, -0.16, 0.001); sn.scale.x = 0.24; sn.rotation.z = Math.PI / 2 - 0.15; sn.visible = i < 0.1;
  }
  const BOLLKORT = kort(RUND, BOLL.stor, ...BOLLPOS, { flik: false }); BOLLKORT.m.visible = false;   // kritans rityta
  const bollSkugga = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.42), KSKUGGA); bollSkugga.rotation.x = -Math.PI / 2; bollSkugga.renderOrder = 1; scen.add(bollSkugga);

  // ---- ankungen: SVG → textur på ett kort, 1024-rutan; foten i y 930 ----
  const AE = ANKA.h / (VRID.fot - 130), akort = duk(1024, 1024), atex = tex(akort), ag = new THREE.PlaneGeometry(1024 * AE, 1024 * AE); ag.translate(0, (VRID.fot - 512) * AE, 0);
  const anka = skugga(new THREE.Mesh(ag, new THREE.MeshLambertMaterial({ map: atex, emissiveMap: atex, emissive: new THREE.Color(0.2, 0.2, 0.2), alphaTest: 0.5 }))); anka.customDepthMaterial = djup(atex); scen.add(anka);
  const URL = {}; for (const [, u] of (ankaSvg({ vatten: false })).matchAll(/href="([^"]+)"/g)) URL[u] ??= await dataUrl(u);
  async function ritaAnka(p = {}) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><defs><filter id="k" x="-5%" y="-5%" width="110%" height="110%"><feMorphology in="SourceAlpha" operator="dilate" radius="11" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="v"/><feMerge><feMergeNode in="v"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#k)">${ankaSvg(p).replace(/href="([^"]+)"/g, (_, u) => `href="${URL[u]}"`)}</g></svg>`;
    const i = new Image(); i.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg))); await i.decode();
    const x = akort.getContext('2d'); x.clearRect(0, 0, 1024, 1024); x.drawImage(i, 0, 0); atex.needsUpdate = true;
  }
  // simmar: kortet sänks under vattenytan (magen upp till y ca 700 i rutan syns), benen döljs
  const SIMSANK = (VRID.fot - 735) * AE, ankaPx = ([x, y], flip) => v3((x - 512) * AE, (VRID.fot - y) * AE, 0.006);

  // ---- smultronen: plantan, tre bär på den, strået ----
  const PL_K = kort(PLANTAB, 0.17, ...PLANTA), BAROFF = [[-0.075, 0.07], [0.015, 0.045], [0.085, 0.075]], BH = 0.042;
  const bg = new THREE.PlaneGeometry(BH * BAR.image.width / BAR.image.height, BH), BAREN = [0, 1, 2].map(() => { const m = skugga(new THREE.Mesh(bg, urklipp(BAR))); m.customDepthMaterial = djup(BAR); scen.add(m); return m; });
  const barPa = i => [PLANTA[0] + BAROFF[i][0], SIDA + BAROFF[i][1], PLANTA[1] + 0.012];
  const SW = 600, SHH = 54, STRAT = kritsak(SW, SHH, x => { x.beginPath(); x.moveTo(14, 18); x.bezierCurveTo(200, 14, 400, 16, 584, 24); x.bezierCurveTo(400, 36, 200, 40, 14, 38); x.closePath(); }, ['#3E9B3A', '#6CC458', '#2B7A2C'], 5);
  const strag = new THREE.PlaneGeometry(STRAL, STRAL * SHH / SW); const STRA = skugga(new THREE.Mesh(strag, urklipp(STRAT))); STRA.customDepthMaterial = djup(STRAT); scen.add(STRA);

  // ringen där något ligger i vattnet (bollen, ankungen): ljus ellips, framkanten tecknar vattenlinjen
  const RINGT = (() => { const c = duk(512, 200), x = c.getContext('2d'); x.strokeStyle = 'rgba(255,255,255,0.85)'; x.lineWidth = 9; x.beginPath(); x.ellipse(256, 100, 180, 62, 0, 0, 7); x.stroke(); x.strokeStyle = 'rgba(255,255,255,0.45)'; x.lineWidth = 6; x.beginPath(); x.ellipse(256, 100, 240, 88, 0, 0, 7); x.stroke(); return tex(c); })();
  const RINGAR = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.39), new THREE.MeshBasicMaterial({ map: RINGT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.renderOrder = 2; m.visible = false; scen.add(m); return m; });
  const ring = (i, x, z, w) => { const m = RINGAR[i]; m.visible = w > 0; m.position.set(x, SIDA + 0.0025, z + 0.002); m.scale.setScalar(w / 0.7); };

  // ---- vyerna ----
  const VY = {
    in: () => [v3(0, 0.7, 1.85), v3(0, 0.42, -0.25), 32],
    damm: () => [v3(0.04, 0.8, 1.6), v3(0.04, 0.1, 0.02), 32],
    entre: g => [g.clone().add(v3(-0.02, 0.4, 1.15)), g.clone().add(v3(-0.12, 0.17, 0)), 30],
    halv: g => [g.clone().add(v3(0.06, 0.34, 1.0)), g.clone().add(v3(-0.06, 0.18, 0)), 30],
    'halv-topp': g => [g.clone().add(v3(0.04, 0.36, 1.0)), g.clone().add(v3(-0.03, 0.24, 0)), 30],   // bollen på huvudet
    nara: g => [g.clone().add(v3(0.04, 0.3, 0.76)), g.clone().add(v3(-0.07, 0.2, 0)), 30],
    'nara-topp': g => [g.clone().add(v3(0.04, 0.34, 0.8)), g.clone().add(v3(0.02, 0.28, 0)), 30],
    boll: g => [g.clone().add(v3(-0.06, 0.42, 1.05)), g.clone().add(v3(-0.14, 0.15, 0.02)), 30],   // kritan ritar bollen, grodan bredvid
    ogla: () => [v3(0.12, 0.72, 1.85), v3(0.12, 0.32, 0), 32],
    vass: () => [v3(-0.34, 0.42, 1.0), v3(-0.32, 0.15, 0.14), 30],
    anka: () => [v3(0.06, 0.38, 0.88), v3(0.06, 0.14, 0.12), 30],
    lek: () => [v3(0.14, 0.64, 1.62), v3(0.14, 0.22, 0.14), 30],      // ankungen och grodan i samma bild
    uppslag: () => [v3(-0.22, 0.92, 2.0), v3(-0.1, 0.2, 0.1), 32],
    planta: () => [v3(-0.58, 0.46, 1.66), v3(-0.46, 0.24, 0.5), 30],
    'planta-nara': () => [v3(-0.8, 0.3, 1.0), v3(-0.76, 0.16, 0.5), 30],
    stra: () => [v3(-0.2, 0.48, 1.62), v3(-0.2, 0.2, 0.55), 30],
    'stra-nara': g => [g.clone().add(v3(0.06, 0.3, 0.76)), g.clone().add(v3(0.05, 0.19, 0)), 30],
    ge: g => [g.clone().add(v3(0.14, 0.36, 0.98)), g.clone().add(v3(0.13, 0.18, 0)), 30],
    dig: g => [g.clone().add(v3(0.06, 0.3, 0.9)), g.clone().add(v3(0.04, 0.18, 0)), 30],
    hejda: g => [g.clone().add(v3(0.12, 0.36, 1.0)), g.clone().add(v3(0.12, 0.18, 0)), 30],
    ankanara: () => [v3(0.02, 0.27, 1.06), v3(-0.015, 0.15, 0.6), 30],   // som boken.js
    ankhej: () => [v3(0.09, 0.27, 1.06), v3(0.05, 0.15, 0.6), 30],
    bollhej: () => [v3(-1.06, 0.32, 1.1), v3(-0.84, 0.15, 0.45), 30],
  };
  return { insida, STRAT, KSKUGGA, satt, kort, platt, BAK, SOLEN, MOLNEN, SKOG, NACK, VASSEN, boll, stallBoll, bollSkugga, ring, BOLLKORT, BOLL_R: ruta(BOLL_I), RUND, anka, AE, SIMSANK, ankaPx, ritaAnka, PL_K, BAREN, BH, barPa, STRA, VY };
}
