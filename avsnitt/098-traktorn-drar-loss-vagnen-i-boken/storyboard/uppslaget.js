// 098: uppslaget "vägen vid hagen" i Kritans bok. 075:s gård (kullarna, himlen, solen, vägen över sidan) utan ladugården, djuren och fältet:
// staketet v2 längs hagen bak, några träd ute vid kanterna, stallet (082) som skymtar längst till höger och lerpölen (075:s) på vägen,
// under vagnens bakhjul. Grön pärm med traktorns stora bakhjul i siluett. byggVagen(SC) → korten och vyerna.
import { trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, stall } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, fotSank, byggUppslaget } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

export * from './platser.mjs';
import { POL } from './platser.mjs';
const P = '/produktion/three-rum/popupbok/bilder/';

export async function byggVagen(SC) {
  const { scen } = SC, U = await byggUppslaget(scen, { farg: '#5DA34E', figur: trim(await bild(RQ + 'traktor-gron-v2/cut/hjul-bak.png')) }), { kort } = U;
  const K = (m, h, x, z, o = {}) => { const k = kort(m, h, x, z, { ...o, y: (o.y ?? SIDA) - (o.sank ?? fotSank(m.image)) * h }); stall(k, 1); return k; };
  const av = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
  U.satt(2);
  for (const k of [...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), ...U.KYCKLINGAR, ...U.KYCK6, U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.ILADAN.map(i => i.k)]) av(k);
  for (const ks of Object.values(U.UPP)) { for (const k of ks) av(k); for (const m of ks.plattor || []) m.visible = false; }
  // lerpölen: 075:s platta pöl, flyttad till vägen under vagnens bakhjul
  const POLEN = U.LERPOLEN; POLEN.visible = true; POLEN.position.x = POL[0]; POLEN.position.z = POL[1]; { const s = POL[2] / 0.9; POLEN.scale.set(s, s, s); }
  const [TV1, TV2, TV3, STAKET, STALL] = await Promise.all([P + 'trad-var-1.png', P + 'trad-var-2.png', P + 'trad-var-3.png', RQ + 'staket-v2/cut/staket-v2-vit.png', RQ + 'stall/cut/stall.png'].map(lad));
  const trad = (m, h, x, z) => K(m, h, x, z, { sank: fotSank(m.image) + 0.05 });
  const GARD = [trad(TV1, 0.8, -1.12, -0.46), trad(TV3, 0.62, -0.82, -0.54), trad(TV2, 0.7, 0.66, -0.6),
    K(STAKET, 0.14, -0.2, -0.3), K(STALL, 0.5, 1.12, -0.42)];   // hagen: staketet bak, stallet skymtar till höger (rad 23)
  const VY = {
    hel: () => [v3(0.0, 0.52, 2.15), v3(0.0, 0.34, -0.05), 33],
    vagn: g => [v3(g, 0.36, 1.25), v3(g, 0.2, 0.12), 29],            // vagnen och hästen, halvbild
    nara: g => [v3(g, 0.22, 0.78), v3(g, 0.14, 0.15), 25],            // närbild (hjulet, kaninen, hästen)
    kulle: () => [v3(0.2, 0.44, 1.55), v3(0.3, 0.3, -0.3), 30],         // hästen och kullen där traktorn hörs
    kanin: g => [v3(g, 0.4, 0.95), v3(g, 0.32, 0.13), 25],          // kaninen i sätet, närbild
    hastnara: g => [v3(g, 0.34, 0.95), v3(g, 0.27, 0.15), 25],      // hästens huvud, närbild
    alla: g => [v3(g, 0.42, 1.6), v3(g, 0.22, 0.1), 30],               // vagnen, hästen och traktorn
    hem: () => [v3(0.75, 0.42, 1.6), v3(0.75, 0.24, 0.0), 30],         // ekipaget på väg hem, stallet till höger
    ut: () => [v3(0.0, 0.58, 2.3), v3(0.0, 0.38, 0), 33],
  };
  return { ...U, K, GARD, POLEN, VY };
}
