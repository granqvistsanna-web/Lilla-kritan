// 090: uppslaget med stallet, delat av storyboarden (scen.js, grind 5) och scenen (scener/boken/boken.js, grind 6), så att det Sanna godkänner
// ritas på samma ställe i båda (format/kritans-bok.md, "Uppslaget byggs en gång"). 076:s hage (uppslaget.js) utan höstacken, stallet 0,17 åt höger
// med de nedre halvdörrarna öppna, hästen och åsnan i dörrarna, det gamla höet, trågen, traktorn med släpet och höbalen.
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, stall } from '/produktion/three-rum/popupbok/uppslag.js';
import { P, RQ, KORT as KORTMAPP, byggUppslaget, fotSank } from './uppslaget.js';

export async function byggStallet(scen) {
  const U = await byggUppslaget(scen), { kort } = U;
  const K = (m, h, x, z, o = {}) => { const k = kort(m, h, x, z, { y: SIDA - (o.sank ?? fotSank(m.image)) * h, ...o }); stall(k, 1); return k; };
  const gom = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
  const flytta = (k, dx, dz = 0) => { k.m.position.x += dx; k.m.position.z += dz; if (k.flik) { k.flik.position.x += dx; k.flik.position.z += dz; } k.x += dx; };

  // ---- bara hagen (uppslag 4) utan höstacken ----
  const HAGEN = U.UPP[4].filter((k, i) => i !== 7);
  for (const [n, ks] of Object.entries(U.UPP)) { if (+n !== 4) ks.forEach(gom); for (const m of ks.plattor || []) m.visible = false; }
  gom(U.UPP[4][7]);
  for (const k of [U.STALL_1, U.STALLKONT.kontur, U.STALLKONT.detalj, U.LAD_1, U.LAD_2, U.KOJA, ...Object.values(U.LUCKOR), U.STALL_4, U.STALLOPPEN1,
    ...Object.values(U.DORR1), ...Object.values(U.DORR), U.ASNAHUVUD, ...Object.values(U.FIG), U.PINNE, U.PINNKONTUR, U.STANK]) gom(k);
  const DX = 0.17; flytta(U.STALLOPPEN, DX);
  const STALLET = [U.STALLOPPEN];
  const SX = -0.62 + DX, SZ = -0.32, SH = 0.75, SB = SH * 1123 / 765;
  const sx = px => SX - SB / 2 + px / 1123 * SB, sy = py => (765 - py) / 765 * SH;
  const VDX = sx(325), HDX = sx(800), MITT = (VDX + HDX) / 2;

  // ---- djuren i de öppna dörrarna (Sanna 2026-12-17: "i would like to see more of the horse", "polish donkey"): hela djuret ritat i ett kort lika
  // stort som dörrhålet, med stallets mörker bakom, så att kroppen försvinner in bakom dörrkarmen. Djurens bilder är 076:s kort ----
  const STOPP = await bild(RQ + 'stall/cut/stall-oppen.png'), HBILD = await bild(KORTMAPP + 'hast.png'), ABILD = await bild(KORTMAPP + 'asna.png');
  const DV = [201, 313, 450, 751], DH = [676, 313, 925, 751];   // dörrhålen i stall.png (px)
  // im: djuret; D: dörrhålet; hojd: djurets höjd i hålets px; hx: huvudets mitt (0–1 av bilden); mal: var huvudets mitt hamnar i hålet (px); ned, rot: sänker huvudet mot tråget
  function dorrDjur(im, D, hojd, hx, mal, { ned = 0, rot = 0, tom = false } = {}) {
    const k = 4, w = (D[2] - D[0]) * k, h = (D[3] - D[1]) * k, c = duk(w, h), q = c.getContext('2d');
    q.drawImage(STOPP, D[0], D[1], D[2] - D[0], D[3] - D[1], 0, 0, w, h); if (tom) return tex(c);
    const hh = hojd * k, hw = hh * im.width / im.height, x0 = mal * k - hx * hw;
    q.save(); q.translate(x0 + hw * 0.2, h + ned * k); q.rotate(rot); q.drawImage(im, -hw * 0.2, -hh, hw, hh); q.restore(); return tex(c); }
  const dorrKort = (map, D) => K(map, sy(D[1]) - sy(D[3]), sx((D[0] + D[2]) / 2), SZ + 0.003, { y: SIDA + sy(D[3]), flik: false });
  const HASTT = { dorr: dorrDjur(HBILD, DV, 428, 0.206, 120), ater: dorrDjur(HBILD, DV, 428, 0.206, 120, { ned: 40, rot: 0.12 }), tom: dorrDjur(HBILD, DV, 0, 0, 0, { tom: true }) };
  const ASNAT = { dorr: dorrDjur(ABILD, DH, 372, 0.25, 118), ater: dorrDjur(ABILD, DH, 372, 0.25, 118, { ned: 36, rot: 0.12 }),
    strack: dorrDjur(ABILD, DH, 430, 0.25, 190, { ned: 30, rot: -0.1 }), tom: dorrDjur(ABILD, DH, 0, 0, 0, { tom: true }) };   // strack: lutar sig ut mot gaffeln
  const HAST = dorrKort(HASTT.dorr, DV), ASNA = dorrKort(ASNAT.dorr, DH);
  // ett tråg ute i hagen, inte ett vid varje dörr (Sanna 2026-12-17: "maybe there can be one food place outside", "and not two in front of each door").
  // Djuren kliver ut och äter där bredvid varandra ("maybe horse kan step outside and eat some hay"): hästens mule över trågets vänstra del, åsnans över den högra
  const TRX = MITT, TRZ = SZ + 0.26, TRB = 0.36, [TRAG, TRAGHO] = [await lad(P + 'trag.png'), await lad(P + 'tragho.png')];
  const TRAGET = { tom: K(TRAG, TRB * TRAG.image.height / TRAG.image.width, TRX, TRZ), full: K(TRAGHO, 1.3 * TRB * TRAG.image.height / TRAG.image.width, TRX, TRZ) };
  const UTEZ = TRZ - 0.12, HASTUTE = K(tex(HBILD), 0.4, TRX - 0.1 + 0.294 * 0.4 * HBILD.width / HBILD.height, UTEZ, { flik: false });
  const ASNAUTE = K(tex(ABILD), 0.36, TRX + 0.1 + 0.25 * 0.36 * ABILD.width / ABILD.height, UTEZ + 0.01, { flik: false });
  const BAJSX = HASTUTE.x + 0.21, BAJSZ = UTEZ + 0.05;   // bakom hästen när den står ute (rad 20b)
  const BAJS = K(await lad(RQ + 'bajshog/cut/bajshog.png'), 0.075, BAJSX, BAJSZ, { flik: false });   // tagning 1, vald av Sanna 2026-12-17
  const djuren = s => {   // s.hast, s.asna: 0 | 1 (i dörren) | 'ute' (vid tråget), åsnan också 'strack'; s.ater: mulen ner i tråget
    HAST.m.material.map = HASTT[s.hast === 1 ? (s.ater ? 'ater' : 'dorr') : 'tom']; ASNA.m.material.map = ASNAT[s.asna === 'strack' ? 'strack' : s.asna === 1 ? (s.ater ? 'ater' : 'dorr') : 'tom'];
    for (const [k, ute] of [[HASTUTE, s.hast === 'ute'], [ASNAUTE, s.asna === 'ute']]) { k.m.visible = ute; k.m.rotation.z = ute && s.ater ? 0.09 : 0; k.m.position.y = k.y - (ute && s.ater ? 0.012 : 0); } };

  // ---- höet ----
  async function ho(gammalt, platt = 1) { const i = await bild(P + 'hostack.png'), c = duk(i.width, Math.round(i.height * platt)), q = c.getContext('2d');
    if (gammalt) q.filter = 'saturate(0.22) brightness(0.86) sepia(0.12)'; q.drawImage(i, 0, 0, i.width, c.height); return tex(c); }
  const GAMMALT = await ho(true, 0.55);
  const HX = -0.2, HZ = -0.06, HOG = K(GAMMALT, 0.13, HX, HZ, { sank: 0.02 });
  const TIPPHO = K(GAMMALT, 0.12, 1.0, -0.55, { y: SIDA + 0.42, flik: false });   // tipp: höet flyger upp bakom kullen till höger

  // ---- traktorn och släpet: dragstången slutar bakom bakhjulet (px 250, 786 i traktorns 1024-ruta; Sanna 2026-12-17 "connect cart better with tractor") ----
  const T = '/assets/rekvisita/traktor-gron-v2/cut/', TH = 0.5, TX = 0.66, TZ = 0.1;
  const tk = async f => { const k = kort(tex(await bild(T + f)), TH, TX, TZ, { y: SIDA - 0.08 * TH, flik: f === 'traktor-bak.png' }); stall(k, 1); return k; };
  const TBAK = await tk('traktor-bak.png'), TFRAM = await tk('traktor-fram.png'); flytta(TFRAM, 0, 0.006);
  const tY = py => SIDA - 0.08 * TH + (1024 - py) / 1024 * TH, tXp = px => TX - TH / 2 + px / 1024 * TH;
  const SLAPB = 0.17 * 1772 / 806, SLAP = K(await lad(RQ + 'slap-rott/cut/slap.png'), 0.17, tXp(250) - (1771 / 1772 - 0.5) * SLAPB, TZ - 0.004);
  const LASS = [1, 2, 3].map(n => K(GAMMALT, 0.05 + 0.03 * n, SLAP.x - 0.02, SLAP.z - 0.002, { y: SIDA + 0.115, flik: false }));
  const FORDON = [TBAK, TFRAM, SLAP];

  // ---- höbalen (kritans andra teckning) ----
  const BX = MITT + 0.36, BZ = SZ + 0.3, HOBAL = K(await lad(P + 'halmbal.png'), 0.17, BX, BZ);

  // ---- vyerna: [kamerans plats, målet, fov]; x = leopardens plats ----
  const VY = {
    hel: () => [v3(-0.05, 0.5, 1.95), v3(-0.05, 0.33, -0.1), 33],
    ut: () => [v3(-0.05, 0.62, 2.4), v3(-0.05, 0.36, -0.25), 30],
    stall: () => [v3(MITT, 0.46, 1.35), v3(MITT, 0.32, SZ), 31],
    hast: () => [v3(VDX + 0.04, 0.33, 0.95), v3(VDX + 0.04, 0.23, SZ), 30],
    asna: () => [v3(HDX + 0.03, 0.33, 0.95), v3(HDX + 0.03, 0.23, SZ), 30],
    traktor: () => [v3(0.48, 0.38, 1.2), v3(0.48, 0.28, 0.05), 31],
    ho: () => [v3(HX, 0.28, 0.72), v3(HX, 0.17, -0.12), 30],
    ho2: () => [v3(-0.42, 0.38, 1.1), v3(-0.42, 0.26, -0.15), 31],
    halv: x => [v3(x, 0.3, 0.95), v3(x, 0.22, 0.1), 30],
    nara: x => [v3(x, 0.3, 0.68), v3(x, 0.27, 0.13), 28],
    ritar: () => [v3(0.04, 0.36, 1.1), v3(0.04, 0.25, -0.02), 31],
    lyft: () => [v3(0.0, 0.4, 1.35), v3(0.0, 0.27, -0.05), 31],
    asna2: () => [v3(HDX + 0.08, 0.34, 0.85), v3(HDX + 0.08, 0.25, -0.1), 30],
    slap: () => [v3(SLAP.x, 0.3, 0.72), v3(SLAP.x, 0.2, 0.08), 30],
    slap2: () => [v3(0.12, 0.34, 1.0), v3(0.12, 0.22, 0.05), 30],
    dorrar: () => [v3(MITT, 0.38, 1.15), v3(MITT, 0.25, -0.15), 31],
    ater: () => [v3(TRX + 0.08, 0.32, 1.0), v3(TRX + 0.08, 0.2, UTEZ), 30],
    bajs: () => [v3(BAJSX - 0.12, 0.34, 0.95), v3(BAJSX - 0.12, 0.21, UTEZ), 30],
    hobal: () => [v3(BX + 0.1, 0.34, 0.95), v3(BX + 0.1, 0.22, 0.0), 30],
  };
  return { U, K, flytta, HAGEN, STALLET, SX, SZ, sx, sy, VDX, HDX, MITT, HAST, ASNA, HASTUTE, ASNAUTE, djuren, GAMMALT, HX, HZ, HOG, TRAGET, TRX, TRZ, UTEZ, BAJSX, BAJSZ, BAJS, TIPPHO,
    TH, TX, TZ, tY, tXp, TBAK, TFRAM, SLAP, LASS, FORDON, BX, BZ, HOBAL, VY };
}
