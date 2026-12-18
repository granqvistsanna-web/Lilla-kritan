// 097: uppslaget, samma som 096 (091:s färdiga lekplats: 075:s gård utan ladugård, staketet längs hela baksidan, sandlådan och den
// speglade gula rutschkanan), utan fordon. Rosa pärm med glassen i siluett. Solen på pärmens himmel saknas i början:
// SOL (solen) och SOLK (kritans kontur av solen, sol-bok-kontur.json) slås av och på i scen.js. byggLekplatsen(SC) → korten och vyerna.
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, stall } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, fotSank, byggUppslaget, teckning } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

export const SL = [-0.62, 0.1, 0.15];         // sandlådan (Sanna 17/12: mer luft, en bit från rutschkanan)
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
  const { scen } = SC, U = await byggUppslaget(scen, { farg: '#F07AAE', figur: await bild(RQ + 'glass-rosa/cut/glass-rosa.png') }), { kort } = U;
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
  const LEK = [K(BOLL, 0.085, SL[0] + 0.12, SL[1] + 0.14), K(HINKG, 0.09, SL[0] - 0.28, SL[1] + 0.08), SPADEN];   // Sanna "improve the toys": badbollen framför sandlådan, blå hinken bredvid
  // blommor i förgrunden (Sanna 17/12 kväll "add 2-3 flower assets fg"), blomgrupperna ur rekvisitan, långt från figurerna
  for (const [f, h, x, z] of [['lag-gul', 0.1, -0.72, 0.5], ['flack-rosa', 0.07, -0.3, 0.66], ['flack-vit', 0.07, 0.72, 0.52]]) LEK.push(K(await lad(RQ + 'blomgrupper/cut/' + f + '.png'), h, x, z));
  LEK.push(K(await lad(RQ + 'grastuvor/cut/tuva-bred.png'), 0.06, 0.6, 0.58));   // Sanna 17/12 (1:24): en blomgrupp blir vita blommor och en grästuva
  // trädet som ger skugga (Sanna 17/12 kväll "need to add something that creates shade"): ett stort träd på gräset bakom platsen där de vilar
  LEK.push(trad(TV2, 0.78, SKUGGTRAD[0], SKUGGTRAD[1]));
  const GX = 0.9, GZ = -0.22;   // Sanna 17/12 (0:12) "set gunga flat on the ground": gungstallning-plan.png har alla fyra benen på samma marklinje (varianter.py)
  // gungställningen v2 (Flow 17/12, tagning 2, vald av Sanna): två gungor, röd och blå, i en bild
  LEK.push(K(GUNGA, 0.4, GX, GZ));
  const GARD = [...TRAD, ...LEK, ...STAKET];
  const SAND = K(await lad(RQ + 'sandlada/cut/sandlada.png'), SL[2], SL[0], SL[1]);
  const RUTSCH = K(await lad(RQ + 'rutschkana-gul-v2/cut/rutschkana-rod-v2.png'), RK[2], RK[0], RK[1]);
  // solen: den sista i SOLMOLN (0,5 hög i (0,62; 1,05) på pärmen). Konturen ligger strax framför, i samma storlek
  // solen med glatt ansikte (Sanna 17/12, 0:37 "add happy face to sun"), samma ansikte som 065 och 067
  const SOL = U.SOLMOLN.at(-1), SOLK = U.pa(await teckning(P + 'sol-bok'), 0.5, 0.62, 1.05, 0.03);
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
    ut: () => [v3(0.0, 0.58, 2.3), v3(0.0, 0.38, 0), 33],
  };
  return { ...U, K, GARD, SAND, RUTSCH, SOL, SOLK, SOLBILD, VY };
}

// fframes (produktion/fframes-bok/exportera.mjs): uppslaget med namn på korten som fälls (boken.js KORTEN), solen på pärmen och
// kritans solkontur (döljs i Rust, kritan ritar den), och ljuset (BONDGARD, som boken.js) som exporten ska bygga
async function byggUppslaget097(scen) {
  const { BONDGARD } = await import('/produktion/three-rum/popupbok/uppslag.js');
  const U = await byggLekplatsen({ scen });
  U.SOL.name = 'solen'; U.SOLK.name = 'solkontur';
  // 075:s kort som byggLekplatsen döljer (ladan, djuren, traktorn …): glTF har ingen synlighet, så de tas bort ur scenen
  const bort = []; scen.traverse(o => { if (!o.visible) bort.push(o); }); for (const o of bort) o.parent?.remove(o);
  const KORT = [...U.BAK.map((k, i) => [`bak-${i}`, k]), ...U.GARD.map((k, i) => [`gard-${i}`, k]), ['sand', U.SAND], ['rutsch', U.RUTSCH]];
  return { ...U, KORT, LJUS: BONDGARD, MARK: scen.getObjectByName('sidan') };
}
export { byggUppslaget097 as byggUppslaget };
