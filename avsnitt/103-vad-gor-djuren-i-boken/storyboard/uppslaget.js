import * as THREE from 'three';
// 103 (kopia av 097, Sanna 20/12: "use scene of lekplatsen med elefant + chick"): 097:s lekplats med röda rutschkanan v2, staketet v2,
// träden, gungan, bollen, hinken och blommorna. Grön pärm med kaninen i siluett, spaden i sandlådan borta (kaninen har sin egen i korten).
// Från 097: Solen på pärmens himmel saknas i början:
// SOL (solen) och SOLK (kritans kontur av solen, sol-bok-kontur.json) slås av och på i scen.js. byggLekplatsen(SC) → korten och vyerna.
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, stall } from '/produktion/three-rum/popupbok/uppslag.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RQ, fotSank, byggUppslaget, teckning } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

export const SL = [-0.74, 0.1, 0.15];   // 103: längre till vänster än 097 (Sanna 20/12: mer plats mellan sandlådan och rutschkanan)
// 097:         // sandlådan (Sanna 17/12: mer luft, en bit från rutschkanan)
export const SKUGGTRAD = [0.2, -0.12];   // [x, z]
export const RK = [-0.12, 0.08, 0.26];        // rutschkanan v2 (Flow 17/12, tagning 3, vald av Sanna): stegen till höger, kanan slutar i sandlådans högra del
const P = '/produktion/three-rum/popupbok/bilder/';
// solens ansikte (som 065 och 067): skivan i (512, 512) i sol-bok.png
export function solAnsikte(i) {
  const c = duk(i.width, i.height), x = c.getContext('2d'), cx = 433, cy = 434; x.drawImage(i, 0, 0);
  x.translate(512, 512); x.scale(1.37, 1.37); x.translate(-cx, -cy); x.lineCap = 'round';
  x.fillStyle = 'rgba(236,92,96,0.5)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50, 42, 28, 0, 0, 7); x.fill(); }
  for (const s of [-1, 1]) { x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(cx + s * 78, cy - 30, 24, 32, 0, 0, 7); x.fill(); x.fillStyle = '#FFF'; x.beginPath(); x.arc(cx + s * 78 + 8, cy - 42, 9, 0, 7); x.fill(); }
  x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, 62, 0.22 * Math.PI, 0.78 * Math.PI); x.stroke(); return c;
}

export async function byggLekplatsen(SC) {
  const { scen } = SC, U = await byggUppslaget(scen, { farg: '#4FA845', figur: await bild(P + 'kanel.png') }), { kort } = U;
  const K = (m, h, x, z, o = {}) => { const k = kort(m, h, x, z, { ...o, y: (o.y ?? SIDA) - (o.sank ?? fotSank(m.image)) * h }); stall(k, 1); return k; };
  const av = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
  U.satt(2);
  for (const k of [...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), ...U.KYCKLINGAR, ...U.KYCK6, U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.ILADAN.map(i => i.k)]) av(k);
  for (const [n, ks] of Object.entries(U.UPP)) { for (const k of ks) +n === 1 ? stall(k, 1) : av(k); for (const m of ks.plattor || []) m.visible = false; }
  const [LADA, FALT, ST1, ST2, TRAD1, TRAD2, TRAKTOR, HALMBAL, HINK] = U.UPP[1];
  for (const k of [LADA, TRAD2, TRAKTOR, HALMBAL, HINK, U.UPP[1][9]]) av(k);
  U.UPP[1].slice(10).forEach(av);
  av(ST1); av(ST2);   // staketet v2 (Flow 17/12, tagning 2, vald, Sanna "polish the staket"): ett långt kort, tre bitar skarvade utan söm
  const STAKET = [K(await lad(RQ + 'staket-v2/cut/staket-v2-vit.png'), 0.14, 0.05, -0.31)];   // Sanna 17/12 (0:12): vitt och enklare, ådringen borta (varianter.py)
  // Sanna 2026-12-17 (animatiken 1:58, 2:21): fältbandet bort, fler träd som står plant (rötterna sänkta i gräset),
  // och några leksaker. Träden bakom staketet, leksakerna (hinken, spaden, bollen) på gräset till vänster om sandlådan och gungan till höger, långt från figurerna
  av(FALT); av(TRAD1);
  const [TV1, TV2, TV3, BOLL, HINKG, SPADE, GUNGA] = await Promise.all([P + 'trad-var-1.png', P + 'trad-var-2.png', P + 'trad-var-3.png',
    RQ + 'badboll/cut/badboll.png', RQ + 'hink-bla/cut/hink-bla.png', RQ + 'spade/cut/spade.png', RQ + 'gungstallning/cut/gungstallning-plan.png'].map(lad));
  const trad = (m, h, x, z) => K(m, h, x, z, { sank: fotSank(m.image) + 0.05 });
  const TRAD = [trad(TV1, 0.8, -1.02, -0.44), trad(TV3, 0.62, -0.68, -0.52), trad(TV2, 0.74, 1.08, -0.46), trad(TV3, 0.56, 0.78, -0.56)];
  // spaden (Sanna 17/12 kväll "make spade set in sandlåda a bit more natural"): nedstucken snett i sanden
  const SPADEN = K(SPADE, 0.11, SL[0] + 0.08, SL[1] + 0.012, { sank: fotSank(SPADE.image) - 0.62 }); SPADEN.m.rotation.z = -0.42;   // i sanden, framför sandlådans kort men med foten på sandytan
  av(SPADEN);   // 103: kaninen har spaden i sitt kort
  const LEK = [K(BOLL, 0.085, SL[0] + 0.12, SL[1] + 0.14), K(HINKG, 0.09, SL[0] - 0.28, SL[1] + 0.08)];
  // 103 (Sanna 21/12: "add some small toys like a small tractor", "toy tractor like little 3d"): 091:s leksakstraktor i trä (sculta, Z upp, m), liten bredvid sandlådan
  { const t = (await new GLTFLoader().loadAsync('/produktion/sculta/fordon-tra/traktor.glb')).scene;   // glTF är redan Y upp
    const g = new THREE.Group(); g.add(t); g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(t), h = 0.065 / (b.max.y - b.min.y);
    t.position.y = -b.min.y; g.scale.setScalar(h); g.position.set(SL[0] + 0.3, SIDA, SL[1] + 0.12); g.rotation.y = 0.55; g.name = 'traktor-3d';
    t.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); scen.add(g); }
  // 097: badbollen framför sandlådan, blå hinken bredvid (Sanna "improve the toys")
  // blommor i förgrunden (Sanna 17/12 kväll "add 2-3 flower assets fg"), blomgrupperna ur rekvisitan, långt från figurerna
  // 103 (Sanna 20/12: "only use 2 fg assets x4"): två sorter i förgrunden, fyra gånger, i kanterna långt från figurerna
  const GULA = await lad(RQ + 'blomgrupper/cut/lag-gul.png'), TUVA = await lad(RQ + 'grastuvor/cut/tuva-bred.png');
  for (const [m, h, x, z] of [[GULA, 0.1, -1.02, 0.52], [TUVA, 0.06, -0.42, 0.62], [TUVA, 0.06, 0.66, 0.6], [GULA, 0.09, 1.0, 0.5]]) LEK.push(K(m, h, x, z));   // Sanna 17/12 (1:24): en blomgrupp blir vita blommor och en grästuva
  // trädet som ger skugga (Sanna 17/12 kväll "need to add something that creates shade"): ett stort träd på gräset bakom platsen där de vilar
  LEK.push(trad(TV2, 0.78, SKUGGTRAD[0], SKUGGTRAD[1]));   // gard-10: döljs i fframes (video.rs TRADET, Sanna 21/12), ligger kvar här så att korten behåller sina nummer
  const GX = 0.9, GZ = -0.22;   // Sanna 17/12 (0:12) "set gunga flat on the ground": gungstallning-plan.png har alla fyra benen på samma marklinje (varianter.py)
  // gungställningen v2 (Flow 17/12, tagning 2, vald av Sanna): två gungor, röd och blå, i en bild
  LEK.push(K(GUNGA, 0.4, GX, GZ));
  const GARD = [...TRAD, ...LEK, ...STAKET];
  const SAND = K(await lad(RQ + 'sandlada/cut/sandlada.png'), SL[2], SL[0], SL[1]);
  // 103 (Sanna 21/12: "bunny inside sandlåda"): sandlådans framkant (samma bild, sanden bortklippt) som ett eget kort framför kaninen, så att kaninen står i sanden
  const SANDFRAM = K(await lad('/avsnitt/103-vad-gor-djuren-i-boken/storyboard/sandlada-framkant.png'), SL[2] * 210 / 367, SL[0], SL[1] + 0.06);   // bilden trimmas: bara kantens del av höjden (rad 486–696 av 329–696)
  const RUTSCH = K(await lad(RQ + 'rutschkana-gul-v2/cut/rutschkana-rod-v2.png'), RK[2], RK[0], RK[1]);
  // solen: den sista i SOLMOLN (0,5 hög i (0,62; 1,05) på pärmen). Konturen ligger strax framför, i samma storlek
  // solen med glatt ansikte (Sanna 17/12, 0:37 "add happy face to sun"), samma ansikte som 065 och 067
  const SOL = U.SOLMOLN.at(-1), SOLK = U.pa(await teckning(P + 'sol-bok'), 0.5, 0.62, 1.05, 0.03);
  SOLK.visible = false;   // 103: kritan ritar ingen sol
  const SOLBILD = solAnsikte(await bild(P + 'sol-bok.png')); SOL.material.map = tex(trim(SOLBILD)); SOL.material.needsUpdate = true;   // SOLBILD: hela bilden, till kritans teckning i scenen (grind 6)
  const VY = {
    hel: () => [v3(0.0, 0.52, 2.15), v3(0.0, 0.34, -0.05), 33],
    halv: g => [v3(g, 0.42, 1.4), v3(g, 0.27, 0.1), 28],
    hog: g => [v3(g, 0.5, 1.6), v3(g, 0.32, 0.1), 28],              // elefanten med kycklingen på huvudet
    kyc: g => [v3(g, 0.2, 0.78), v3(g, 0.11, 0.24), 25],             // kycklingen, närbild
    glassnara: g => [v3(g, 0.17, 0.55), v3(g, 0.115, 0.24), 22],    // glassen i vingen, närbild
    spring: g => [v3(g, 0.36, 1.4), v3(g, 0.2, 0.18), 28],           // gräset till höger om rutschkanan, följer den som rör sig
    rutsch: () => [v3(-0.12, 0.42, 1.45), v3(-0.12, 0.24, 0.08), 30],
    skugga: () => [v3(0.06, 0.38, 1.3), v3(0.06, 0.18, 0.1), 29],     // rutschkanan och skuggan bredvid den
    // 103: figurerna är ca 0,2 höga och står på z 0,24 (SX 0,38); sandlådan SL[0] −0,62, rutschkanan RK[0] −0,12, stegen på x 0,05
    mid: g => [v3(g, 0.3, 1.15), v3(g, 0.14, 0.2), 27],
    bred: g => [v3(g, 0.4, 1.6), v3(g, 0.2, 0.12), 30],
    fig: g => [v3(g, 0.22, 0.78), v3(g, 0.13, 0.24), 25],
    fot: g => [v3(g, 0.15, 0.66), v3(g, 0.115, 0.24), 24],   // golvet (SIDA) ligger på 0,075
    sand: () => [v3(-0.66, 0.3, 1.0), v3(-0.7, 0.1, 0.13), 27],
    sandnara: () => [v3(-0.7, 0.22, 0.78), v3(-0.72, 0.12, 0.13), 26],
    spade: () => [v3(-0.7, 0.19, 0.62), v3(-0.7, 0.13, 0.13), 24],
    radio: () => [v3(0.5, 0.26, 1.0), v3(0.5, 0.13, 0.2), 27],   // lammet och radion,
    bakom: () => [v3(-0.08, 0.36, 0.95), v3(-0.08, 0.2, 0.0), 26],
    topp: () => [v3(0.03, 0.4, 0.9), v3(0.03, 0.26, 0.09), 27],
    stege: () => [v3(0.0, 0.38, 1.1), v3(0.0, 0.2, 0.08), 28],
    toppnara: () => [v3(0.03, 0.32, 0.62), v3(0.03, 0.27, 0.09), 25],
    ut: () => [v3(0.0, 0.58, 2.3), v3(0.0, 0.38, 0), 33],
  };
  return { ...U, K, GARD, SAND, SANDFRAM, RUTSCH, SOL, SOLK, SOLBILD, VY };
}

// fframes (produktion/fframes-bok/exportera.mjs): uppslaget med namn på korten som fälls (boken.js KORTEN), solen på pärmen och
// kritans solkontur (döljs i Rust, kritan ritar den), och ljuset (BONDGARD, som boken.js) som exporten ska bygga
async function byggUppslaget097(scen) {
  const { BONDGARD } = await import('/produktion/three-rum/popupbok/uppslag.js');
  const U = await byggLekplatsen({ scen });
  U.SOL.name = 'solen'; U.SOLK.name = 'solkontur';
  // 075:s kort som byggLekplatsen döljer (ladan, djuren, traktorn …): glTF har ingen synlighet, så de tas bort ur scenen
  const bort = []; scen.traverse(o => { if (!o.visible) bort.push(o); }); for (const o of bort) o.parent?.remove(o);
  const KORT = [...U.BAK.map((k, i) => [`bak-${i}`, k]), ...U.GARD.map((k, i) => [`gard-${i}`, k]), ['sand', U.SAND], ['sandfram', U.SANDFRAM], ['rutsch', U.RUTSCH]];
  return { ...U, KORT, LJUS: BONDGARD, MARK: scen.getObjectByName('sidan') };
}
export { byggUppslaget097 as byggUppslaget };
