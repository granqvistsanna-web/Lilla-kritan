// 097: uppslaget, samma som 096 (091:s färdiga lekplats: 075:s gård utan ladugård, staketet längs hela baksidan, sandlådan och den
// speglade gula rutschkanan), utan fordon. Rosa pärm med glassen i siluett. Solen på pärmens himmel saknas i början:
// SOL (solen) och SOLK (kritans kontur av solen, sol-bok-kontur.json) slås av och på i scen.js. byggLekplatsen(SC) → korten och vyerna.
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, stall } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, fotSank, byggUppslaget, teckning } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

export const SL = [-0.3, 0.1, 0.15];          // sandlådan
export const RK = [0.04, 0.08, 0.28];         // rutschkanan: stegen till höger, kanan slutar i sandlådans högra del
const P = '/produktion/three-rum/popupbok/bilder/';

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
  const STAKET = [ST1, ST2]; for (let x = -0.32; x < 1.05; x += 0.231) STAKET.push(K(ST1.m.material.map, 0.14, x, -0.31));
  const GARD = [FALT, TRAD1, ...STAKET];
  const spegla = t => { const i = t.image, c = duk(i.width, i.height), q = c.getContext('2d'); q.translate(i.width, 0); q.scale(-1, 1); q.drawImage(i, 0, 0); return tex(c); };
  const SAND = K(await lad(RQ + 'sandlada/cut/sandlada.png'), SL[2], SL[0], SL[1]);
  const RUTSCH = K(spegla(await lad(RQ + 'rutschkana-gul/cut/rutschkana-gul.png')), RK[2], RK[0], RK[1]);
  // solen: den sista i SOLMOLN (0,5 hög i (0,62; 1,05) på pärmen). Konturen ligger strax framför, i samma storlek
  const SOL = U.SOLMOLN.at(-1), SOLK = U.pa(await teckning(P + 'sol-bok'), 0.5, 0.62, 1.05, 0.03);
  const VY = {
    hel: () => [v3(0.0, 0.52, 2.15), v3(0.0, 0.34, -0.05), 33],
    halv: g => [v3(g, 0.42, 1.4), v3(g, 0.27, 0.1), 28],
    hog: g => [v3(g, 0.5, 1.6), v3(g, 0.32, 0.1), 28],              // elefanten med kycklingen på huvudet
    kyc: g => [v3(g, 0.2, 0.78), v3(g, 0.11, 0.24), 25],             // kycklingen, närbild
    glassnara: g => [v3(g, 0.17, 0.55), v3(g, 0.115, 0.24), 22],    // glassen i vingen, närbild
    spring: g => [v3(g, 0.36, 1.4), v3(g, 0.2, 0.18), 28],           // gräset till höger om rutschkanan, följer den som rör sig
    rutsch: () => [v3(0.02, 0.42, 1.45), v3(0.02, 0.24, 0.08), 30],
    skugga: () => [v3(0.12, 0.38, 1.3), v3(0.12, 0.18, 0.1), 29],     // rutschkanan och skuggan bredvid den
    ut: () => [v3(0.0, 0.58, 2.3), v3(0.0, 0.38, 0), 33],
  };
  return { ...U, K, GARD, SAND, RUTSCH, SOL, SOLK, VY };
}
