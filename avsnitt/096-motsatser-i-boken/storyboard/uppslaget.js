// 096: uppslaget, 091:s färdiga lekplats (075:s gård utan ladugård, staketet längs hela baksidan) med sandlådan och den speglade
// gula rutschkanan på plats, utan fordon. Blå pärm med hinken i siluett. byggLekplatsen(SC) → korten och vyerna.
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, stall } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, fotSank, byggUppslaget } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

export const SL = [-0.3, 0.1, 0.15];          // sandlådan
export const RK = [0.04, 0.08, 0.28];         // rutschkanan: stegen till höger, kanan slutar i sandlådans högra del

export async function byggLekplatsen(SC) {
  const { scen } = SC, U = await byggUppslaget(scen, { farg: '#4696D2', figur: await bild(RQ + 'hink-bla/cut/hink-bla.png') }), { kort } = U;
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
  const VY = {
    hel: () => [v3(0.0, 0.52, 2.15), v3(0.0, 0.34, -0.05), 33],
    halv: g => [v3(g, 0.4, 1.35), v3(g, 0.28, 0.1), 27],
    nara: g => [v3(g, 0.34, 1.0), v3(g, 0.27, 0.15), 25],
    hink: g => [v3(g, 0.26, 1.0), v3(g, 0.15, 0.2), 26],          // kycklingen och hinken
    kyc: g => [v3(g, 0.22, 0.8), v3(g, 0.135, 0.22), 25],            // kycklingen, närbild
    hinknara: g => [v3(g, 0.16, 0.62), v3(g, 0.085, 0.22), 24],    // hinken, närbild
    saker: () => [v3(-0.06, 0.32, 1.35), v3(-0.06, 0.12, 0.16), 31],   // hej då: rutschkanan, hinken, handduken
    rutsch: () => [v3(0.02, 0.42, 1.45), v3(0.02, 0.24, 0.08), 30],
    stege: () => [v3(0.16, 0.42, 1.1), v3(0.16, 0.3, 0.08), 28],
    lada: () => [v3(-0.22, 0.36, 1.2), v3(-0.22, 0.2, 0.12), 29],
    ut: () => [v3(0.0, 0.58, 2.3), v3(0.0, 0.38, 0), 33],
  };
  return { ...U, K, GARD, SAND, RUTSCH, VY };
}
