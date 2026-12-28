// 080 Leoparden odlar morötter i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget i ../../storyboard/uppslaget.js
// och raderna i ../../storyboard/rader.mjs (samma som storyboarden). Ett uppslag, inga sidvändningar. Leoparden, kläderna och slutet är 077:s,
// fågeln är fagelSvg (043). Scenens t = 0 är rad 01.
//   node avsnitt/080-leoparden-odlar-morotter-i-boken/scener/render.mjs avsnitt/080-leoparden-odlar-morotter-i-boken/scener/boken 3 12 40
import * as THREE from 'three';
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, dataUrl, vik, PARM, SLUTET, fallning, figurKort, renaOgon, kritan, ljuset, BONDGARD, djupskarpa,
  kamera, starta, mat, urklipp, djup, skugga, lage, fran3, paZ, skjut } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';
import { X0, SX, MX, MZ, SZ, TX, TZ, KX, KZ, LASSX, LASSH, GREN, GREN2, PASPOS, PASH, byggOdlingen } from '/avsnitt/080-leoparden-odlar-morotter-i-boken/storyboard/uppslaget.js';

const RM = await import('/avsnitt/080-leoparden-odlar-morotter-i-boken/storyboard/rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, RR, S, MAL, DURATION, rad, MATTA, ROSTMAPP } = RD, N = RM.N, L_ = RM.L, { ORD32, TAL, UT_T, NAMN16, ORD18 } = RM;
const M = (id, rid = id) => MAL(id, N(rid)), slut = id => S(id) + RR[id].d;
const lj = (id, re, i = 0) => S(id) + RR[id].ljud.filter(([f]) => re.test(f))[i][1];   // när ljud nr i som matchar re spelas på raden
const PI = Math.PI, GR = PI / 180, SC = scenen(), { scen, cam } = SC, O = await byggOdlingen(SC);
const { hemi, ljus } = ljuset(scen, BONDGARD), DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;

// ---- boken: korten upp när pärmen slås upp, ner när den stängs ----
const OPPNA = S('02'), STANG = S('42'), FALL = fallning(O.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const gom = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
const fot = k => { k.x0 = k.m.position.x; k.y0 = k.m.position.y; k.z0 = k.m.position.z; k.r0 = k.m.rotation.z; if (k.flik) k.fdx = k.flik.position.x - k.x0; return k; };
// saker som sitter på ett annat kort (i kärran, i trädet): läget mot kortets fot, så att de fälls och lutar med det
const sitt = (k, p) => { k.dx0 = k.x0 - p.x0; k.dy0 = k.y0 - p.y0; k.dz0 = k.z0 - p.z0; return k; };
for (const k of [...O.BAK, ...O.ODL, O.SKYLT, O.SKR, O.SKRK, O.TRAD, O.PASE, O.PASEK, O.KARRA, ...O.SAKER, ...O.SMA, ...O.STORA, ...O.LASS]) fot(k);
for (const k of [...O.SAKER, ...O.LASS]) sitt(k, O.KARRA); sitt(O.PASE, O.TRAD);
const SOLZ = O.SOLEN.position.z, MANZ = O.MANEN.position.z;
gom(O.SKRK); gom(O.PASEK);
function paKort(m, p, dx, dy, dz, rz = 0) { m.position.copy(p.m.localToWorld(v3(dx, dy, dz))); m.rotation.set(p.m.rotation.x, 0, p.m.rotation.z + rz); }

// ---- leoparden: v2-riggen i bondgårdskläderna; byxbenen följer benen (077) ----
const L = await v2rigg('leoparden-lova'), FOT = L.FOTTER || 922, G = L.figur(512, FOT, 1, $('figurer'));
{ const KL = '/assets/karaktarer/leoparden-lova/klader/lova-klader-lager.png', RO = { l: [380, 486], r: [555, 656] }, BX = 834;   // under magens vita kant, annars lyser den fram som en vit rand ovanför byxbenen (Sanna 2026-12-13, 4:04)
  const hal = ['l', 'r'].map(n => `M${RO[n][0]} ${BX} H${RO[n][1]} V1024 H${RO[n][0]} Z`).join(' ');
  G.querySelector('.mage').insertAdjacentHTML('afterend', `<g class="klader"><clipPath id="kl-topp" clipPathUnits="userSpaceOnUse"><path clip-rule="evenodd" d="M0 0 H1024 V1024 H0 Z ${hal}"/></clipPath>
    <image href="${KL}" width="1024" height="1024" clip-path="url(#kl-topp)"/></g>`);
  G.querySelector('.kropp').insertAdjacentHTML('beforebegin', ['l', 'r'].map(n => `<g class="byxben-${n}"><clipPath id="bx-${n}" clipPathUnits="userSpaceOnUse">
    <rect x="${RO[n][0]}" y="790" width="${RO[n][1] - RO[n][0]}" height="234"/></clipPath><image href="${KL}" width="1024" height="1024" clip-path="url(#bx-${n})"/></g>`).join('')); }
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 104, hojd: 0.335 }), { m: leo, BL, nick } = FIG;
leo.name = 'leoparden';
const A = L.ARMROR, B = n => L.blanda('neutral', n, 1), POSE = () => ({ ...L.POSE0, armar: [0, 0], fram: [0, 0], oron: [0, 0] });
function ritaLeo(f, p) { L.rita(G, f, p); for (const n of ['l', 'r']) G.querySelector('.byxben-' + n).setAttribute('transform', G.querySelector('.leg-' + n).getAttribute('transform') || ''); }
// tassens mitt i världen, mätt i den ritade riggen (077)
function tassV(n) {
  const sm = $('figurer').getScreenCTM().inverse(), ut = [];
  for (const e of G.querySelectorAll('image')) {
    const c = [...e.classList][0] || ''; if (!c.startsWith('arm-' + n)) continue;
    let syns = true; for (let q = e; q && q !== G; q = q.parentNode) { const cs = getComputedStyle(q); if (cs.display === 'none' || +cs.opacity < 0.5 || q.getAttribute?.('opacity') === '0' || q.getAttribute?.('visibility') === 'hidden') syns = false; }
    if (!syns) continue;
    const h = L.HAND[n], q = new DOMPoint(h[0], h[1]).matrixTransform(sm.multiply(e.getScreenCTM())); ut.push([q.x, q.y]); }
  ut.sort((a, b) => n === 'l' ? a[0] - b[0] : b[0] - a[0]); return ut[0] ? FIG.fig2varld(ut[0], leo.position) : null;
}
const tillRigg = w => [512 + (w.x - leo.position.x) / FIG.ENHET, FOT - (w.y - leo.position.y) / FIG.ENHET];

// ---- vattenkannan i tassen: origo i handtaget (144, 36), strilen (366, 84) i bildens px ----
const KAN = await bild(RQ + 'vattenkanna/cut/vattenkanna.png'), KS = 0.1 / KAN.height;
const KANNA = (() => { const g = new THREE.PlaneGeometry(KAN.width * KS, KAN.height * KS); g.translate((KAN.width / 2 - 144) * KS, (36 - KAN.height / 2) * KS, 0); const t = tex(KAN);
  const m = skugga(new THREE.Mesh(g, urklipp(t))); m.customDepthMaterial = djup(t); m.name = 'kannan'; m.visible = false; scen.add(m); return m; })();
// kannan ur kärran (Sanna 2026-12-13, 0:37): rakt upp bakom kärrans kant i vänster tass, fram över kanten, i en båge framför magen till höger tass
const KANHEM = v3(O.SAKER[2].x0 + (144 - KAN.width / 2) * 0.95 * KS, O.SAKER[2].y0 + 0.095 - 36 * 0.95 * KS, O.SAKER[2].z0);
const tassL = h => { const [x, y] = A.tass('l', h); return [(x - 512) * FIG.ENHET, FIG.y + (FOT - y) * FIG.ENHET]; };
const KANH = (() => { let b = 0; for (let h = -30; h <= 70; h++) if (Math.abs(tassL(h)[1] - KANHEM.y) < Math.abs(tassL(b)[1] - KANHEM.y)) b = h; return b; })(), HK = [KANHEM.x - tassL(KANH)[0] + 0.01, 0.125];   // bakom kärran, så att kannan syns hela vägen
function kannanBars(t, l, r) { const g = t - KANT[0], u = mjuk((g - 0.1) / 0.45), kant = KANHEM.y + 0.057 * u, z1 = leo.position.z + 0.014, c = mjuk((t - OVER + 0.3) / 0.6);
  const a = KANHEM.clone().lerp(v3(l.x, 0, 0), mjuk((g - 0.5) / 0.25)); a.y = Math.max(kant, lerp(kant, l.y, mjuk((g - 0.5) / 0.25))); 
  KANNA.position.set(lerp(a.x, r.x, c ** 1.75), lerp(a.y, r.y, mjuk(c * 1.6)), KANHEM.z); KANNA.position.z = lerp(KANHEM.z, z1, mjuk((c - 0.8) / 0.2)); }
const STRIL = v3((366 - 144) * KS, (36 - 84) * KS, 0);

// ---- fåglarna, en blå och en röd (Sanna 2026-12-13, 1:25): kroppen är urklippet, vinge, näbb och ben i kod; origo i fötterna (459, 678); FS = px per enhet, 15 % mindre än först (Sanna 2026-12-13, 2:46) ----
const FB = { x: -150, y: -330, w: 1100, h: 1050 }, FS = 6600, FPX = [880, 840];
const GP = [...GREN], GP2 = [...GREN2], UTE = [1.5, 0.1, 0.5], J12 = [MX[3] + 0.02, MZ + 0.045, 0.012], J13 = [MX[2] + 0.064, MZ + 0.045, 0.012], J16 = [MX[1] + 0.064, MZ + 0.045, 0.012], R13 = [MX[3] + 0.073, MZ + 0.05, 0.012];
const BOLL = [PASPOS[0] - 0.043, PASPOS[1] + 0.012, PASPOS[2] + 0.04];   // den röda klänger på talgbollens vänstra sida
const BOLL2 = [PASPOS[0] + 0.043, PASPOS[1] + 0.016, PASPOS[2] + 0.04], BLUT = b => b === BOLL ? 34 : b === BOLL2 ? -34 : 0;   // den blå på den högra (Sanna 2026-12-13, 2:49 "more motion, changing position and picking"), och lutningen där
const UPPAT = (id, i = 0) => lj(id, /vingflax/, i) - 0.05, P_ = (id, i = 0) => lj(id, /^pick/, i), PIP = (id, i = 0) => lj(id, /^fagel-pip/, i);
const FAGLAR = [
  { farg: 'bla', fas: 0, stopp: [0.5, 0.06, 0.36], STOPPT: S('23') + 1.5, SLUTT: S('23') + 1.95, KURR: lj('24', /kurr/, 0),
    TURER: h => [[S('12') + 0.1, S('12') + 1.3, UTE, J12, -1, 0.06], [S('13') - 0.01, S('13'), J12, J13, -1, 0], [UPPAT('14'), UPPAT('14') + 1.2, J13, GP, 1, 0.1], [S('15b') + 0.9, S('15b') + 1.9, GP, J13, -1, 0.06],
      [UPPAT('16b'), UPPAT('16b') + 1.2, J13, GP, 1, 0.1], [S('16d') + 0.4, S('16d') + 1.35, GP, J16, -1, 0.06], [S('18b') - 0.01, S('18b'), J16, GP, -1, 0],
      [S('23') + 0.75, S('23') + 1.5, GP, h.stopp, -1, 0.02], [S('23') + 1.95, S('23') + 2.85, h.stopp, GP, 1, 0.04],
      [S('27') + 1.3, S('27') + 2.05, GP, BOLL2, -1, 0.02, 0.05], [S('28') - 0.01, S('28'), BOLL2, GP, -1, 0], [S('38') + 0.35, S('38') + 1.15, GP, BOLL2, -1, 0.02, 0.05], [S('40') + 0.3, S('40') + 1.05, BOLL2, GP, -1, 0.02, 0.05]],
    FLIP: [[S('14') + 4.2, -1], [S('16d') + 0.15, -1], [S('23') + 3.3, -1]],   // vänder sig på grenen
    PICK: [P_('13'), P_('13', 1), P_('13', 2), S('13') + 3.0, S('13') + 3.75, P_('15b'), P_('16x'), P_('16x', 2), P_('16d'), P_('18'), S('18') + 2.0, P_('27', 2), S('27') + 3.0, S('27') + 3.75, S('27') + 4.95, S('27') + 5.6, S('35') + 0.9, S('35') + 2.6, S('38') + 1.5, S('38') + 2.1],
    PIP: [PIP('12'), PIP('16a'), PIP('16e'), PIP('23'), PIP('24'), PIP('35'), PIP('40')], VINK: PIP('40') },
  { farg: 'rod', fas: 1.3, stopp: [0.64, 0.07, 0.3], STOPPT: S('23') + 1.75, SLUTT: S('23') + 2.15, KURR: lj('24', /kurr/, 1),
    TURER: h => [[S('15b') + 2.3, S('15b') + 3.4, UTE, R13, -1, 0.06], [UPPAT('16b', 1), UPPAT('16b', 1) + 1.2, R13, GP2, 1, 0.13], [S('16d') + 0.55, S('16d') + 1.6, GP2, R13, -1, 0.08], [S('18b') - 0.01, S('18b'), R13, GP2, -1, 0],
      [S('23') + 1.0, S('23') + 1.75, GP2, h.stopp, -1, 0.02], [S('23') + 2.15, S('23') + 3.05, h.stopp, GP2, 1, 0.04], [S('27') + 0.1, S('27') + 0.8, GP2, BOLL, 1, 0.03, 0, 1], [S('27') + 4.1, S('27') + 4.85, BOLL, GP, 1, 0.02, -0.04], [S('28') - 0.01, S('28'), GP, GP2, -1, 0], [S('35') - 0.01, S('35'), GP2, BOLL, 1, 0]],
    FLIP: [[S('16e') + 0.9, -1], [S('23') + 3.45, -1], [S('27') + 5.1, -1]],
    PICK: [P_('15b', 1), P_('16x', 1), S('16x') + 1.6, P_('16d', 1), P_('18', 1), S('18') + 2.7, P_('27'), P_('27', 1), S('27') + 2.65, S('27') + 3.4, S('35') + 1.5, S('35') + 3.1, S('38') + 0.8, S('38') + 1.75, S('39') + 0.45, S('39') + 1.3, S('39') + 1.95, S('40') + 0.55],
    PIP: [PIP('16a', 1), PIP('16e', 1), PIP('27'), PIP('40', 1)], VINK: PIP('40', 1) }];
for (const h of FAGLAR) { h.TURER = h.TURER(h); h.nyckel = ''; h.url = await dataUrl(`/assets/rekvisita/smafaglar/cut/fagel-kropp-${h.farg}-kod.png`); h.c = duk(...FPX); h.tex = tex(h.c); h.img = new Image();
  const g = new THREE.PlaneGeometry(FB.w / FS, FB.h / FS); g.translate((FB.x + FB.w / 2 - 459) / FS, (678 - FB.y - FB.h / 2) / FS, 0);
  h.m = skugga(new THREE.Mesh(g, urklipp(h.tex))); h.m.material.side = THREE.DoubleSide; h.m.customDepthMaterial = djup(h.tex); h.m.name = 'fageln-' + h.farg; scen.add(h.m); }
async function ritaFagel(h, q0) {
  const q = { flax: +q0.flax.toFixed(2), oppen: +q0.oppen.toFixed(2), blink: +q0.blink.toFixed(1), t: q0.flax > 0.01 ? +q0.t.toFixed(3) : 0, blad: !!q0.blad, ben: +q0.ben.toFixed(2), pick: +(q0.pick || 0).toFixed(1) }, n = JSON.stringify(q);
  if (n === h.nyckel) return; h.nyckel = n;
  const blad = q.blad ? '<g transform="translate(806 196) rotate(28)"><ellipse rx="70" ry="33" fill="#FFFDF6"/><ellipse rx="60" ry="23" fill="#3F8048"/><path d="M-48 0 H48" stroke="#2C6236" stroke-width="5"/></g>' : '';   // ett blad i näbben (rad 17)
  const url = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FB.x} ${FB.y} ${FB.w} ${FB.h}" width="${FPX[0]}" height="${FPX[1]}">${window.fagelSvg(h.farg, { ...q, href: h.url }).replace('<image', `<g transform="rotate(${q.pick} 459 548)">${blad}<image`).replace(/<\/g>$/, '</g></g>')}</svg>`], { type: 'image/svg+xml' }));
  h.img.src = url; await h.img.decode(); URL.revokeObjectURL(url);
  const x = h.c.getContext('2d'); x.clearRect(0, 0, ...FPX); x.drawImage(h.img, 0, 0, ...FPX); h.tex.needsUpdate = true;
}
// flygturerna (TURER): [start, slut, från, till, håll (1 näbben åt höger), bågens höjd, bågen åt sidan]. Mellan dem sitter fågeln kvar, och FLIP vänder den i vila
function fagelNu(h, t) {
  const { TURER, FLIP, PICK, stopp, STOPPT, SLUTT, KURR } = h, tf = t + h.fas, syns = t > TURER[0][0] - 0.1;
  let P = UTE, flip = -1, flax = 0, rot = 0, sq = 0, sist = -9, vid = null, vikt = 0;   // vid, vikt: hur mycket fågeln följer talgbollens gungning
  for (const [a, b, f, ti, hall, bage, sida = 0, vand] of TURER) {
    if (t < a) break;
    if (t < b) { const u = k01((t - a) / (b - a)), e = mjuk(0.85 * u + 0.15 * u * u); P = f.map((v, i) => lerp(v, ti[i], e)); P[2] += bage * Math.sin(PI * u); P[0] += sida * Math.sin(PI * u); flip = vand ? -hall * Math.cos(PI * k01((u - 0.7) / 0.25)) || 0.01 : hall; flax = Math.min(1, u / 0.08) * (1 - mjuk((u - 0.93) / 0.07)); if (ti === stopp) flax = 1;
      rot = hall * (ti === GP || ti === GP2 ? 14 : -4) * Math.sin(PI * u); if (BLUT(ti)) { rot = BLUT(ti) * mjuk(u); vid = ti; vikt = mjuk((u - 0.6) / 0.4); } else if (BLUT(f)) { rot = BLUT(f) * (1 - mjuk(u)); vid = f; vikt = 1 - mjuk(u / 0.4); } sist = a; break; }
    P = ti; flip = hall; sist = b; if (ti !== stopp) sq = bump(b - 0.02, b + 0.2, t, 0.06); }
  for (const [a, v] of FLIP) if (t >= a && a > sist) { const u = k01((t - a) / 0.22); flip = flip === v ? v : flip * Math.cos(PI * u) || 0.01; }
  const bollen = !!BLUT(P); if (bollen) { rot = BLUT(P); vid = P; vikt = 1; }
  if (t > STOPPT && t < SLUTT) { const u = (t - STOPPT) / 0.45; flax = 1; rot = 30 * Math.sin(PI * Math.min(1, u * 1.1)); P = [P[0] + 0.02 * Math.sin(PI * u), P[1], P[2] + 0.015 * Math.sin(2 * PI * u)]; }   // bromsar: lutar sig bakåt och fladdrar på stället
  // nafsar: fötterna står kvar, kroppen tippar fram mot blasten (eller talgbollen)
  const pick = PICK.reduce((m, a) => Math.max(m, bump(a - 0.16, a + 0.2, t, 0.14)), 0), pip = h.PIP.reduce((m, a) => Math.max(m, bump(a, a + 0.5, t, 0.1) * (0.55 + 0.45 * Math.sin((t - a) * 22))), 0);
  const frys = bump(S('17') + 0.3, S('18'), t, 0.12), tipp = (bollen ? 26 : 22) * pick + 14 * frys;
  if (!flax) { rot += (frys ? 1.6 : 2) * Math.sin(tf * 1.7); sq += 0.12 * Math.sin(tf * 2.3); }   // andas, också när den fryser (--kontroll: aldrig still i 2 s)
  if (t > S('24') && t < S('26')) { const k = bump(KURR, KURR + 1.2, t, 0.12); P = [P[0] + 0.0022 * k * Math.sin(t * 46), P[1], P[2]]; rot -= flip * 9 * bump(KURR + 0.9, S('25') + 0.4, t, 0.3); sq += 0.4 * k * Math.sin(t * 13) ** 2; }   // magen kurrar: kroppen darrar, sedan tittar den ner på den
  if (t > S('25') && t < S('26') + 0.4) rot -= flip * 12 * mjuk((t - S('25') - 0.6) / 0.5);   // tittar på kritans teckning
  const sov = mjuk((t - S('28b') - 0.1) / 0.4) * (1 - mjuk((t - S('29') - 1.2) / 0.3)); rot -= flip * 5 * sov;
  const NAMN = h.farg === 'bla' ? M('16a') + NAMN16[0] : M('16a') + NAMN16[1];   // skuttar till på sin färg
  const hopp = [...h.PIP.filter(a => a > S('23') + 3), S('26') + 1.0, NAMN, NAMN + 0.36].reduce((m, a) => Math.max(m, Math.sin(PI * k01((t - a - 0.02) / 0.3))), 0); if (!flax && !bollen) P = [P[0], P[1], P[2] + 0.014 * hopp];
  const blink = Math.max(tf % 3.7 > 3.58 ? 1 : 0, sov > 0.5 ? 1 : 0);
  const vink = bump(h.VINK, h.VINK + 0.75, t, 0.12);   // hej då med vingarna, benen står kvar
  return { P, flip, flax: Math.max(flax, vink), ben: flax, vid, vikt, rot, pick: tipp, sq: sq + 0.25 * sov * Math.sin(t * 2), oppen: Math.max(pip, 0.7 * pick, t > STOPPT && t < SLUTT ? 0.6 : 0), blink, syns, bollen, blad: t > S('16d') + 2.2 && t < S('18'), pa: P[2] > 0.2 && !flax && !bollen };
}
const PICKT = FAGLAR.flatMap(h => h.PICK);

// ---- leopardens väg: [start, slut, från, till] ----
const LX = -0.33, LZ = 0.24, HEMUT = [-1.42, 0.42], ni = (a, b) => [a, b];
const DRA = i => [MX[i] - 0.17, 0.3], VIDKARRAN = [LASSX + 0.17, 0.32];
const u32 = id => S(id) + 1.0;   // Malins replik 32 börjar
const NER = id => u32(id) + ORD32.ner + 0.35, UPP = id => u32(id) + ORD32.upp + 0.1;
const SN = i => S('32c' + (i - 1));   // de snabba (morot 3–5)
const HANDTAG = 0.345;   // leopardens mitt från kärrans, med vänster tass i handtaget
const STRILDX = 0.215;   // strilens plats framför leopardens mitt när hon häller
const LVAG = [
  [S('03') + 0.1, S('03') + 2.2, HEMUT, ni(-0.52, 0.4)], [S('03') + 2.2, S('03') + 2.95, ni(-0.52, 0.4), ni(LX, LZ)],   // går sakta in (Sanna 2026-12-13, 0:09)
  [S('09') + 0.02, S('09') + 0.4, ni(LX, LZ), ni(LX + 0.02, HK[1])], [S('09') + 0.4, S('09') + 1.0, ni(LX + 0.02, HK[1]), HK],   // runt handtagen, in bakom kärran
  [S('10') + 0.05, S('10') + 0.85, HK, ni(MX[0] - STRILDX, 0.24)], [S('10') + 1.5, slut('10') - 0.3, ni(MX[0] - STRILDX, 0.24), ni(MX[1] + 0.03 - STRILDX, 0.27)],
  [S('10b') + 0.1, S('10b') + 0.8, ni(MX[1] + 0.03 - STRILDX, 0.27), ni(MX[2] - STRILDX, 0.3)], [S('10b') + 1.2, slut('10b') - 0.5, ni(MX[2] - STRILDX, 0.3), ni(MX[4] - STRILDX, 0.3)],
  [S('11'), S('11'), null, ni(LX, LZ)], [S('14') + 0.05, S('14') + 0.75, ni(LX, LZ), ni(-0.2, LZ)], [S('15'), S('15'), null, ni(LX, LZ)],
  [S('15b') + 0.1, S('15b') + 1.0, ni(LX, LZ), ni(-0.41, LZ)], [S('16b') + 0.0, S('16b') + 0.6, ni(LX, LZ), ni(-0.2, LZ)], [S('16c'), S('16c'), null, ni(-0.2, LZ)],
  [S('16c') + 0.1, S('16c') + 0.9, ni(-0.2, LZ), ni(-0.34, LZ)], [S('16d') + 0.05, S('16d') + 0.85, ni(-0.34, LZ), ni(-0.42, LZ)], [S('17x'), S('17x'), null, ni(-0.28, LZ)],
  [S('18'), S('18'), null, ni(LX, LZ)], [S('22b'), S('22b'), null, ni(SX - 0.275, 0.005)], [S('23'), S('23'), null, ni(-0.08, LZ)], [S('24'), S('24'), null, ni(LX, LZ)],
  [M('28') + L_('28') - 0.15, M('28') + L_('28') + 0.55, ni(LX, LZ), ni(-0.5, 0.4)], [M('28') + L_('28') + 0.55, slut('28') + 0.1, ni(-0.5, 0.4), HEMUT],
  [S('29') + 0.2, S('29') + 2.0, HEMUT, ni(-0.5, 0.4)], [S('29') + 2.0, S('29') + 2.5, ni(-0.5, 0.4), ni(-0.4, 0.28)], [S('30'), S('30'), null, ni(-0.28, 0.24)],
  [S('31'), S('31'), null, ni(KX + HANDTAG, 0.26)], [S('31') + 0.3, S('31') + 1.5, ni(KX + HANDTAG, 0.26), ni(LASSX + HANDTAG, 0.26)], [S('32') - 0.6, S('32') - 0.1, ni(LASSX + HANDTAG, 0.26), DRA(0)],
  [UPP('32') + 0.45, NER('32') - 0.3, DRA(0), VIDKARRAN], [NER('32') + 0.5, S('32b') - 0.1, VIDKARRAN, DRA(1)],
  [UPP('32b') + 0.45, NER('32b') - 0.3, DRA(1), VIDKARRAN], [NER('32b') + 0.35, SN(2) - 0.02, VIDKARRAN, DRA(2)],
  [SN(3) - 0.35, SN(3) + 0.05, DRA(2), DRA(3)], [SN(4) - 0.35, SN(4) + 0.05, DRA(3), DRA(4)],
  [S('33'), S('33'), null, ni(-0.2, 0.24)], [S('35'), S('35'), null, ni(-0.24, 0.24)]];
const gaM = u => 0.6 * u + 0.4 * mjuk(u), gaN = (f, t) => 2 * Math.max(1, Math.round(Math.hypot(t[0] - f[0], t[1] - f[1]) / 0.22));
function lvag(t) {   // [x, z, gång 0–1, riktning, stegfas]
  let cur = [LX, LZ];
  for (const [a, b, f, ti] of LVAG) {
    if (t < a) break;
    if (f && t <= b) { const u = k01((t - a) / (b - a)), e = a === S('31') + 0.3 ? mjuk(u) : gaM(u); return [lerp(f[0], ti[0], e), lerp(f[1], ti[1], e), bump(a, b, t, 0.2), Math.sign(ti[0] - f[0]) || 1, gaN(f, ti) * e / 2.4]; }
    cur = ti; }
  return [cur[0], cur[1], 0, 0, 0];
}
const UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];   // slutet framför boken (077)
function utPos(t) { const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45); return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(PI * u), UTZ]; }
const SAKKLIPP = S('04') + RM.SAK[0] - 0.25;   // klippet till närbilden på sakerna i kärran
const POP = S('03') - 0.4, GOMD = [['05', '07'], ['11', '12'], ['16x', '16b'], ['16e', '16d'], ['18', '18b'], ['20', '22'], ['24', '27b'], ['30x', '31'], ['39', '41']].map(([a, b]) => [a, S(a), S(b)]).concat([['04', SAKKLIPP, S('05')]]);   // raderna där leoparden inte är i bild
const gomd = t => GOMD.some(([, a, b]) => t >= a && t < b) || (t > slut('28') + 0.05 && t < S('29') + 0.15);

// ---- leoparden per rad ----
const ARMVILA = 22, KANT = [S('09') + 1.4, S('11')], OVER = S('09') + 2.25;   // kannan: greppet, sista rutan, över i andra tassen
const HALLER = [[S('10') + 0.95, slut('10') - 0.15], [S('10b') + 0.85, slut('10b') - 0.35]];
const haller = t => Math.max(...HALLER.map(([a, b]) => bump(a - 0.35, b + 0.35, t, 0.35)));
const REAK = [M('07') + L_('07') + 0.35, M('15') + L_('15') + 0.15, S('27b') + 0.35, M('33') + L_('33') + 0.1, S('35') + 0.7, ...[2, 3, 4].map(i => SN(i) + 0.75)];   // glada skutt
const hoppY = t => REAK.reduce((y, a) => y + 0.028 * Math.sin(PI * k01((t - a) / 0.42)), 0);
// vinkar och schasar: armen bakom kroppen men högt; på den här leoparden syns tassen bäst kring 80–90° (provat 80–145°)
function armUpp(f, p, i, k, grad) { const armar = [...p.armar]; armar[i] = lerp(armar[i], grad - (f.armar?.[i] || 0), k); return [f, { ...p, armar, fram: p.fram.map((v, j) => j === i ? v * (1 - k) : v) }]; }
function vinkar(f, p, tl, d, i = 0) { if (tl < 0 || tl > d) return [f, p]; const k = mjuk(Math.min(tl / 0.5, (d - tl) / 0.5)), s = Math.sin(2 * PI * 1.3 * Math.max(0, tl - 0.25)); [f, p] = armUpp(f, p, i, k, 86 + 13 * s); return [f, { ...p, luta: (p.luta || 0) + (i ? -1 : 1) * k * (2 + 2 * s) }]; }
const schas = (f, p, a, b, t) => { const k = bump(a, b, t, 0.3), s = Math.sin((t - a) * 2 * PI * 1.8); for (const i of [0, 1]) [f, p] = armUpp(f, p, i, k, 82 + 15 * (i ? -s : s)); return [{ ...f, titt: [10 * k, -2 * k] }, { ...p, luta: (p.luta || 0) + k * (2 + 2 * s), rikt: (p.rikt || 0) + 0.2 * k }]; };
const gaspa = (f, g, o) => { const m = L.blanda(f, { ...f, mun: B('forvanad').mun, oron: B('somnig').oron }, g); return L.blanda(m, { ...B('sover'), mun: m.mun, le: m.le, leBred: m.leBred, oron: m.oron, armar: m.armar, strack: m.strack }, o); };
const RYGG = [[S('15b') + 0.05, S('16') + 0.3], [S('16c') + 0.05, S('16c') + 0.95], [S('16d') + 0.0, S('17') + 0.25]];   // vänd bort från odlingen
const rygg = t => RYGG.reduce((m, [a, b]) => Math.max(m, mjuk((t - a) / 0.35) * (1 - mjuk((t - b) / 0.22))), 0);
function leoparden(t, g) {
  const r = rad(t), id = r.id, tl = t - r.s;
  let f = B('glad'), p = POSE(); [f, p] = L.vila(f, p, t);
  p = { ...p, armar: (p.armar || [0, 0]).map(v => v - ARMVILA), fram: p.fram || [0, 0], oron: p.oron || [0, 0] };
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  const min = (n, k) => { f = L.blanda(f, n, /jatteglad|sover/.test(n) ? mjuk(k * 2 - 0.5) : k); };
  const vag = Math.sin(t * 2 * PI / 2.6);
  p = { ...p, luta: (p.luta || 0) + 1.2 * vag };   // aldrig helt still
  for (const a of REAK) min('jatteglad', bump(a - 0.12, a + 1.3, t, 0.15));
  const rg = rygg(t); if (rg) { p = { ...p, rikt: (p.rikt || 0) - 0.9 * rg }; blick(-12, 0, rg); }
  switch (id) {
    case '03': [f, p] = vinkar(f, p, t - S('03') - 3.15, 2.9); break;
    case '04': case '08': blick(-12, 5, mjuk(tl / 0.5)); p.rikt = -0.35 * mjuk(tl / 0.5); min('nyfiken', 0.5 * mjuk(tl / 0.5)); break;
    case '07': [f, p] = nick(f, p, t - M('07') - L_('07') - 0.1); blick(9, 3, bump(M('07') + 0.2, M('07') + 1.4, t, 0.3)); break;
    case '09': min('jatteglad', bump(M('09') + 1.9, slut('09') - 0.2, t, 0.15)); break;
    case '12': blick(12, -4, mjuk((tl - 0.1) / 0.3)); p.rikt = 0.5 * mjuk(tl / 0.4); min('nyfiken', 0.6 * mjuk(tl / 0.4)); break;
    case '13': blick(12, 4); min('forvanad', 1); break;
    case '14': min('forvanad', 0.5 * (1 - mjuk((t - M('14') - 1.8) / 0.4))); [f, p] = schas(f, p, M('14') - 0.2, M('14') + L_('14') + 0.5, t); break;
    case '15': { const k = bump(S('15') + 0.0, M('15') + 0.7, t, 0.25), s = Math.sin(tl * 2 * PI * 2.6); for (const i of [0, 1]) p.armar[i] += k * (18 + (i ? -14 : 14) * s); blick(0, 10, k); break; }   // borstar av tassarna
    case '16': { const k = mjuk((tl - 0.4) / 0.15); blick(11, 4, mjuk((tl - 0.35) / 0.2)); min('forvanad', k); for (const i of [0, 1]) [f, p] = armUpp(f, p, i, 0.6 * k, 40); p.strack = (p.strack || 0) + 0.05 * bump(S('16') + 0.35, S('16') + 1.1, t, 0.15); p.rikt = (p.rikt || 0) + 0.2 * k; break; }
    case '16b': min('forvanad', 1 - mjuk(tl / 0.6)); [f, p] = schas(f, p, M('16b') - 0.2, M('16b') + L_('16b') + 0.5, t); break;
    case '16c': { const k = mjuk((tl - 1.0) / 0.2); blick(12, -6, k); min('nyfiken', 0.9 * k); p.luta += 5 * k; p.rikt = (p.rikt || 0) + 0.45 * k; break; }
    case '17': { const k = mjuk((tl - 0.25) / 0.15), l = mjuk((tl - 0.8) / 0.25); blick(11, 4, k * (1 - 0.6 * l)); min('forvanad', k); min('ledsen', l); p = { ...p, oron: [p.oron[0] - 14 * l, p.oron[1] + 14 * l], strack: (p.strack || 0) + 0.04 * bump(S('17') + 0.25, S('17') + 0.9, t, 0.15), sank: 6 * l }; break; }
    case '17x': { min('ledsen', 0.8); blick(11, 4, 1 - mjuk((t - M('17x', '17') - 1.4) / 0.3)); const k = bump(M('17x', '17') + 1.0, slut('17x') - 0.1, t, 0.35); for (const i of [0, 1]) [f, p] = armUpp(f, p, i, 0.55 * k, 42); p.luta += 3 * Math.sin(tl * 2); p.oron = [p.oron[0] - 10, p.oron[1] + 10]; break; }
    case '18b': f = L.blanda(f, 'ledsen', 1); { const k = mjuk(tl / 0.4); p = { ...p, oron: [p.oron[0] - 16 * k, p.oron[1] + 16 * k], sank: 8 * k, boj: 3 * k }; } blick(0, 9 * bump(S('18b'), S('18b') + 1.6, t, 0.3)); break;
    case '19': { const k = mjuk(tl / 0.4); f = L.blanda(L.blanda(f, 'ledsen', 1 - k), 'nyfiken', k); p.luta += 6 * k; p.oron = [p.oron[0] - 16 * (1 - k), p.oron[1] + 16 * (1 - k)]; blick(-8, -10, bump(M('19') + 0.2, M('19') + 1.7, t, 0.3)); break; }
    case '22': [f, p] = nick(f, p, t - M('22') - L_('22') - 0.1); min('jatteglad', bump(M('22') + 0.1, M('22') + L_('22') + 0.1, t, 0.15)); break;
    case '22b': { const tr = bump(S('22b') + 0.1, S('22b') + 1.4, t, 0.35), ner = mjuk((t - S('22b') - 0.75) / 0.18); blick(11, 0); p.rikt = 0.6;   // tar tag i stången och trycker ner den
      [f, p] = A.peka(f, p, tillRigg(v3(SX - 0.02, SIDA + 0.17 - 0.04 * ner, 0)), tr, { hand: 1 }); p = { ...p, sank: (p.sank || 0) + 12 * ner * tr, boj: 4 * ner * tr }; min('jatteglad', bump(S('22b') + 1.4, slut('22b') + 1, t, 0.15)); break; }
    case '23': { const k = mjuk((tl - 1.4) / 0.2); blick(12, -4, k); min('forvanad', k * (1 - mjuk((tl - 2.7) / 0.25))); p.rikt = (p.rikt || 0) + 0.4 * k * (1 - mjuk((t - M('23') - 0.4) / 0.4)); min('jatteglad', bump(M('23') + 0.6, slut('23') + 1, t, 0.15)); p.strack = (p.strack || 0) + 0.04 * mjuk((t - M('23') - 1.4) / 0.4); break; }
    case '27b': blick(12, -8); p.rikt = 0.4; break;
    case '28': { const a = lj('28', /gaspning/); f = gaspa(f, bump(a, a + 1.3, t, 0.35), bump(a + 0.12, a + 1.2, t, 0.15)); p.strack = (p.strack || 0) + 0.04 * bump(a, a + 1.3, t, 0.35);
      [f, p] = vinkar(f, p, t - M('28') - 1.0, 2.0); break; }
    case '29': [f, p] = vinkar(f, p, t - M('29') - 0.75, 2.4); { const k = bump(M('29') + L_('29') + 0.7, slut('29') + 0.2, t, 0.3); p.strack = (p.strack || 0) + 0.05 * k; } break;
    case '30': { const k = mjuk((tl - 0.2) / 0.15); blick(11, 5, mjuk(tl / 0.2)); min('forvanad', k); min('jatteglad', bump(S('30') + 0.95, slut('30') + 0.5, t, 0.15)); p.strack = (p.strack || 0) + 0.05 * bump(S('30') + 0.2, S('30') + 1.0, t, 0.15); p.rikt = 0.3 * k; break; }
    case '31': blick(-11, 6, bump(S('31'), S('31') + 1.9, t, 0.3)); p.rikt = -0.5 * bump(S('31'), S('31') + 1.9, t, 0.3); { const k = bump(S('31') + 0.15, S('31') + 1.75, t, 0.25); [f, p] = A.satt(f, p, 0, -8, k); } break;
    case '33': blick(-11, 5, mjuk(tl / 0.3)); p.rikt = -0.3; break;
    case '34': blick(-12, 5); p.rikt = -0.3; break;
    case '36': min('nyfiken', 0.5 * bump(S('36'), M('36') - 0.2, t, 0.3)); p.oppen = 0; p.luta += 3 * bump(S('36') + 0.1, S('36') + 1.3, t, 0.2) * Math.sin(tl * 9); [f, p] = nick(f, p, t - M('36') - L_('36') - 0.15); min('jatteglad', bump(M('36') + L_('36') + 0.9, slut('36') + 0.1, t, 0.15)); break;
    case '37': { const k = mjuk((t - M('37') - 0.9) / 0.4); p.rikt = -0.55 * k; blick(-11, 5, k); [f, p] = A.satt(f, p, 0, -4, k); p.sank = 8 * bump(M('37') + 0.8, M('37') + 1.5, t, 0.25); break; }
    case '41': [f, p] = vinkar(f, p, t - S('41') - 0.4, slut('41') - S('41') - 0.6); min('jatteglad', bump(M('41') + L_('41') + 0.1, slut('41'), t, 0.15)); break;
  }
  const bar = (t > S('09') + 0.7 && t < KANT[1]) || (t > S('31') && t < S('33'));   // bär något: bara benen går, armarna är lediga (stegets riktning och sving låser dem)
  if (g) { let [, ps] = L.steg(g.fas, 1.1 * g.k, g.dir * g.k); if (bar) ps = { ben: ps.ben, benY: ps.benY, lyft: ps.lyft, luta: (p.luta || 0) + (ps.luta || 0) * 0.5, rikt: 0.35 * g.dir * g.k }; p = { ...p, ...ps, armar: p.armar.map((v, i) => id === '31' && !i && t < S('31') + 1.7 ? v : lerp(v, ps.armar?.[i] ?? v, g.k * 0.7)), rikt: rg ? Math.min(p.rikt, ps.rikt) : ps.rikt }; if (!rg) blick(6 * g.dir, 2, g.k); }
  // kannan i höger tass: bärs, hålls upp på rad 09, och höjs när hon häller
  if (t > S('09') + 0.7 && t < OVER + 0.35) { const k = bump(S('09') + 0.75, OVER + 0.3, t, 0.35), ly = mjuk((t - KANT[0] - 0.1) / 0.45); [f, p] = A.satt(f, p, 0, lerp(KANH, 62, ly), k);   // sträcker sig efter kannan, lyfter den
    p = { ...p, strack: (p.strack || 0) + 0.06 * bump(KANT[0] + 0.05, OVER - 0.1, t, 0.3), luta: (p.luta || 0) - 3 * bump(S('09') + 0.8, KANT[0] + 0.3, t, 0.3), rikt: (p.rikt || 0) - 0.35 * k }; blick(-11, 4, k); }
  if (t > OVER - 0.4 && t < KANT[1]) { const inn = mjuk((t - OVER + 0.4) / 0.35), upp = bump(S('09') + 2.7, slut('09') - 0.15, t, 0.4), h = haller(t);
    [f, p] = A.bara(f, p, inn, { hand: 1 }); [f, p] = A.satt(f, p, 1, lerp(lerp(A.geo('r').vila + 8, 40, upp), 64, h), inn); p = { ...p, hall: [0, 1], luta: (p.luta || 0) + 2 * h, boj: (p.boj || 0) + 3 * h }; blick(11, 8, h); blick(9, 1, upp * 0.8); }
  // skörden: höger tass i blasten, drar upp, över till vänster tass på väg mot kärran, ner över kanten
  for (const i of [0, 1, 2, 3, 4]) { const q = skordT(i); if (t < q.ta || t > q.lagd + 0.5) continue; const m = STV[i](t);
    if (i < 2) { const ut = mjuk((t - q.upp - 0.45) / 0.35), kh = bump(q.ta, q.over + 0.3, t, 0.25), kv = bump(q.over - 0.45, q.lagd + 0.45, t, 0.3);
      if (kh > 0.01) [f, p] = A.peka(f, p, tillRigg(v3(m.x, m.y, 0)), kh, { hand: 1 });
      if (kv > 0.01) [f, p] = A.satt(f, p, 0, 62, kv);
      const slit = bump(q.ta + 0.2, q.upp + 0.08, t, 0.2); p = { ...p, rikt: 0.5 * (1 - ut) - 0.6 * kv, sank: (p.sank || 0) + 22 * slit, boj: (p.boj || 0) + 9 * slit, luta: (p.luta || 0) - 4 * slit + 1.2 * slit * Math.sin(t * 2 * PI * 4), strack: (p.strack || 0) + 0.05 * bump(q.upp, q.upp + 0.4, t, 0.12) }; min('sover', slit); min('jatteglad', bump(q.upp + 0.1, q.upp + 1.0, t, 0.15)); blick(lerp(10, -11, ut), lerp(9, 6, ut), 1 - slit); }
    else { const kh = bump(q.ta, q.upp + (KAST ? 0.65 : 0.3), t, KAST ? 0.2 : 0.14); if (kh > 0.01) [f, p] = A.peka(f, p, tillRigg(v3(KAST ? Math.max(m.x, leo.position.x + 0.13) : m.x, Math.min(m.y, SIDA + (KAST ? 0.34 : 0.24)), 0)), kh, { hand: 1 }); if (KAST) p = { ...p, luta: (p.luta || 0) - 6 * bump(q.upp + 0.05, q.upp + 0.6, t, 0.2), strack: (p.strack || 0) + 0.04 * bump(q.upp, q.upp + 0.45, t, 0.15) }; p = { ...p, sank: (p.sank || 0) + 16 * bump(q.ta, q.upp + 0.05, t, 0.12) }; blick(lerp(10, -11, mjuk((t - q.upp - 0.15) / 0.2)), 2); } }
  if (t >= STANG + UT_T.vink) { const d = UT_T.vinkD, tl2 = t - STANG - UT_T.vink; min('jatteglad', bump(0, d, tl2, 0.3)); [f, p] = vinkar(f, p, tl2, d); }
  const sk = v => +(v > 0.5); if (f.glad != null) f = { ...f, glad: Array.isArray(f.glad) ? f.glad.map(sk) : sk(f.glad) };
  return [renaOgon(BL, f, t), p];
}

// ---- skörden: moroten i står i jorden, dras upp, bärs och läggs i kärran (kortet LASS tar över när den landat) ----
let TASSAR = null;   // tassarna i världen när leoparden är ritad (bildruta)
const KAST = /[?&]kast\b/.test(location.search);   // förslag i QA 2026-12-26: leoparden kastar morot 3–5, tassen följer med upp
const SH_ = 0.25, skordT = i => { if (i < 2) { const id = i ? '32b' : '32'; return { ta: S(id) - 0.15, upp: UPP(id), over: UPP(id) + 0.75, lagd: NER(id) }; } const s = SN(i); return { ta: s + 0.02, upp: s + 0.3, over: s + 0.45, lagd: s + 0.95 }; };
// greppets mitt (0,64 av höjden upp på moroten) vid t, i världen
const STV = [0, 1, 2, 3, 4].map(i => t => { const q = skordT(i), k = O.STORA[i], g0 = v3(MX[i], k.y0 + 0.64 * SH_, k.z0), upp = v3(MX[i] - 0.015, SIDA + 0.215, 0.2), K = O.LASS[i], s = LASSH / SH_;
  const hem = v3(LASSX + (K.x0 - KX) - Math.sin(K.r0) * 0.64 * LASSH, K.y0 + Math.cos(K.r0) * 0.64 * LASSH, K.z0), over = hem.clone().add(v3(0, 0.11, 0));
  const e1 = k01((t - q.upp + 0.06) / 0.3), e2 = e1 < 0.5 ? 2 * e1 * e1 : 1 - 2 * (1 - e1) ** 2, a = g0.clone().lerp(upp, e2); a.z = lerp(g0.z, upp.z, k01((e2 - 0.75) / 0.25));   // rakt upp ur jorden, framåt först när spetsen är fri
  if (t < q.upp + (i < 2 ? 0.4 : 0.15)) return a;
  const t0 = q.upp + (i < 2 ? 0.4 : 0.15), t1 = q.lagd - (i < 2 ? 0.28 : 0.16), u = k01((t - t0) / (t1 - t0)), b = upp.clone().lerp(over, mjuk(u)); b.y += (i < 2 ? 0.03 : 0.17) * Math.sin(PI * u);
  if (i < 2) b.z = lerp(b.z, 0.34, Math.sin(PI * u)); else b.z = Math.max(b.z, 0.2);   // 1–2 framför magen, 3–5 i en båge bakom hatten (leoparden står på 0,3), aldrig över ansiktet
  if (u > 0.82) b.z = lerp(b.z, hem.z, mjuk((u - 0.82) / 0.18));
  if (i < 2 && TASSAR) { const { l, r } = TASSAR, w = r.clone().lerp(l, mjuk((t - q.over + 0.25) / 0.5)); w.z = 0.345; w.y -= 0.065 * Math.sin(PI * k01((t - q.over + 0.25) / 0.5)); const c = a.clone().lerp(w, mjuk((t - t0) / 0.2));   // i höger tass, över till vänster, sedan i en liten båge ner i kärran
    if (t < t1) return c; const n = k01((t - t1) / (q.lagd - t1)), v = l.clone().lerp(hem, mjuk(n)); v.y = lerp(l.y, hem.y, n * n) + 0.07 * Math.sin(PI * n); v.z = lerp(0.345, hem.z, mjuk(n / 0.6)); return v; }
  if (t < t1) return b;
  return over.lerp(hem, k01((t - t1) / (q.lagd - t1)) ** 2); });
const vaxt = (i, t) => mjuk((t - S('28b') - 0.9 - 0.6 * i) / 0.9);   // natten: från den lilla plantan till den stora, en i taget
function morotter(t) {
  const e = FALL.e(O.SMA[0], t), natt = S('28b') + 0.5;
  O.SMA.forEach((k, i) => { const ant = t >= natt ? 0 : 1; k.m.visible = !!ant && e > 0; vik(k, FALL.e(k, t));
    const rest = 0.12 * reser((t - S('11') - 0.3 - 0.3 * i) / 0.4) * (t > S('11') + 0.3 + 0.3 * i), n = BETT[i];
    k.m.scale.y = (1 + rest) * (1 - (t >= n && t < S('20') ? 0.3 * mjuk((t - M('18') - ORD18) / 1.3) : 0)); O.nafsad(i, t >= n); const knyck = FAGLAR.reduce((m, h, j) => h.PICK.reduce((q, a) => Math.max(q, a < S('18b') && i === (j ? 3 : a < S('16b') ? 2 : 1) ? bump(a - 0.02, a + 0.35, t, 0.06) : 0), m), 0), vat = HALLER.some(([a, b]) => t > a && t < b) && Math.abs(vatX(t) - MX[i]) < 0.07 ? 1 : 0;
    k.m.rotation.z = GR * (2 * Math.sin(t * 1.5 + i * 1.3) + 5 * bump(S('06') + 0.15 + 0.12 * i, S('06') + 1.3 + 0.12 * i, t, 0.3) * Math.sin((t - S('06')) * 8 + i) + 7 * knyck * Math.sin(t * 30) + 2.5 * vat * Math.sin(t * 14)); });
  O.STORA.forEach((k, i) => { const q = skordT(i), v = vaxt(i, t); k.m.visible = t >= natt && t < q.lagd; if (!k.m.visible) return;
    const h0 = 0.52, s = lerp(h0, 1, v), KF = [0.63, 0.607, 0.607, 0.607, 0.63][i]; let rot = GR * 1.6 * Math.sin(t * 1.3 + i * 1.3);
    if (t < q.upp - 0.06) { const uppg = lerp(0.04, 0.42, v), sl = bump(q.ta + 0.2, q.upp, t, 0.15); k.m.scale.setScalar(s); k.m.scale.x *= 1 - 0.05 * bump(0, 1, v, 0.5); k.m.position.set(k.x0, SIDA + 0.022 - SH_ * s * KF * (1 - uppg), k.z0); k.m.rotation.z = rot + sl * GR * 4 * Math.sin(t * 26); }
    else { const g = STV[i](t), u = mjuk((t - q.upp - 0.2) / (q.lagd - q.upp - 0.2)), sc = lerp(1, LASSH / SH_, u), rz = lerp(i < 2 ? -1.35 * bump(q.over - 0.45, q.over + 0.5, t, 0.3) : KAST ? 0.7 * Math.sin(2 * PI * u) : -0.1 * Math.sin(PI * u), O.LASS[i].r0, u); k.m.scale.setScalar(sc); k.m.rotation.z = rz; const d = 0.64 * SH_ * sc; k.m.position.set(g.x + Math.sin(rz) * d, g.y - Math.cos(rz) * d, g.z); } });
}
// fågelns hack stannar kvar i blasten tills natten: planta 3 på rad 13, 4 på 15b (den röda), 2 på 16d. På rad 18 sjunker de nafsade ihop
const BETT = [Infinity, P_('16d') + 0.02, P_('13') + 0.02, P_('15b', 1) + 0.02, Infinity];

// ---- vattnet: jorden blir mörk där strålen gått, dropparna ur strilen (i #ov) ----
let STRILV = null;
function vatX(t) { const [x] = lvag(t); return x + STRILDX; }
const BLOTA = O.BED.blot.map((m, i) => { m.position.y += 0.0006; if (i) m.position.z += 0.0008; m.material.transparent = true; m.material.alphaTest = i ? 0.3 : 0.02; const p = { value: -9 }; m.renderOrder = 1;
  m.material.onBeforeCompile = s => { s.uniforms.uBlot = p; s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec3 vVarld;\nvoid main() { vVarld = (modelMatrix * vec4(position, 1.0)).xyz;');   // kanten tonas över 6 cm och vågar sig
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform float uBlot; varying vec3 vVarld;\nvoid main() {').replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\ndiffuseColor.a *= 1.0 - smoothstep(uBlot - 0.07, uBlot, vVarld.x + 0.015 * sin(vVarld.z * 70.0) + 0.008 * sin(vVarld.y * 160.0));'); }; m.material.needsUpdate = true; return p; });
const KANTEN = O.BED.torr[1], KANT_Y = KANTEN.position.y;
function jorden(t) {
  const e = FALL.e(O.SMA[2], t); let x = -9;
  for (const [a, b] of HALLER) { const u = Math.min(t, b); if (t > a + 0.2) x = Math.max(x, vatX(u) + 0.06 - 0.1 * (1 - k01((t - a - 0.2) / 0.5))); }
  if (t >= HALLER[1][1]) x = 9;
  const torrt = 1 - mjuk((t - S('28') - 1.0) / 3.0);
  for (const p of BLOTA) p.value = x; for (const m of O.BED.blot) { m.visible = x > -1 && torrt > 0.02; m.material.opacity = torrt; }
  for (const m of [KANTEN, O.BED.blot[1]]) m.rotation.x = PI / 2 * (1 - e); O.BED.torr[0].visible = true; KANTEN.visible = e > 0.02;
}
const droppe = (x, y, k) => `<path d="M${x.toFixed(1)} ${(y - 15 * k).toFixed(1)} q${(11 * k).toFixed(1)} ${(17 * k).toFixed(1)} 0 ${(24 * k).toFixed(1)} q${(-11 * k).toFixed(1)} ${(-7 * k).toFixed(1)} 0 ${(-24 * k).toFixed(1)} Z" fill="#4FA9E0" stroke="#EAF6FD" stroke-width="${(2.2 * k).toFixed(1)}"/>`;
function vattnet(t) {
  if (!STRILV) return ''; let h = '';
  for (const [a, b] of HALLER) { if (t < a || t > b + 0.5) continue;
    for (const s of [-1, 0, 1]) for (let j = 0; j < 3; j++) { const T = 0.5, fas = ((t - a) / T + j / 3 + 0.11 * (s + 1)) % 1, fodd = t - fas * T; if (fodd < a || fodd > b) continue;
      const A_ = STRILV, w = v3(A_.x + 0.004 + (0.04 + 0.03 * s) * Math.sqrt(fas), lerp(A_.y, SIDA + 0.015, 0.25 * fas + 0.75 * fas * fas), lerp(A_.z, MZ + 0.05, fas)), [x, y] = skarm(w), px = Math.abs(skarm(w.clone().add(v3(0.01, 0, 0)))[0] - x);
      h += droppe(x, y, 0.1 * px * (0.75 + 0.3 * fas));
      if (fas > 0.86) { const u = (fas - 0.86) / 0.14; for (const d of [-1, 1]) h += `<circle cx="${(x + d * 1.1 * px * u).toFixed(1)}" cy="${(y - 0.7 * px * Math.sin(PI * u)).toFixed(1)}" r="${(0.2 * px).toFixed(1)}" fill="#8CCBF0"/>`; } } }
  return h;
}

// ---- kärran, sakerna och lasset ----
const KSKJUT = [S('31') + 0.3, S('31') + 1.5];
const karrX = t => lerp(KX, LASSX, mjuk((t - KSKJUT[0]) / (KSKJUT[1] - KSKJUT[0])));
const karrLut = t => GR * (3 * bump(KSKJUT[0] - 0.1, KSKJUT[1] + 0.15, t, 0.2) + 4 * mjuk((t - M('37') - 1.1) / 0.35) * (1 - mjuk((t - S('38') - 0.1) / 0.4)) + (t > S('32') && t < S('33') ? [0, 1, 2, 3, 4].reduce((s, i) => { const d = t - skordT(i).lagd; return s + (d > 0 && d < 0.6 ? 1.2 * Math.exp(-d * 7) * Math.sin(d * 24) : 0); }, 0) : 0));
function karran(t) {
  const K = O.KARRA, x = karrX(t), e = FALL.e(K, t); K.m.visible = e > 0; vik(K, e); K.m.position.x = x; K.m.rotation.z = -karrLut(t); if (K.flik) { K.flik.visible = e > 0.6; K.flik.position.x = x + K.fdx; } K.m.updateMatrixWorld(true);
  O.SAKER.forEach((k, i) => { const syns = e > 0 && t < S('30') && !(i === 2 && t > KANT[0] && t < KANT[1]); k.m.visible = syns; if (!syns) return;
    const g = [...(i === 2 ? [S('08') + RR['08'].ljud[0][1]] : [])].reduce((m, a) => Math.max(m, Math.sin(PI * k01((t - a) / 0.45))), 0);
    const a = S('04') + RM.SAK[i], u = t - a, f = bump(a, a + 1.9, t, 0.35); paKort(k.m, K, k.dx0, k.dy0 + 0.012 * g + [0.075, 0.03, 0.055][i] * f, k.dz0 + [0.011, 0.007, 0.003][i] * f, k.r0 * (1 - f) + GR * 5 * f * Math.sin(u * 5)); k.m.scale.setScalar(1 + 0.25 * f); });   // lyfts fram en i taget när Malin säger vad den heter
  O.LASS.forEach((k, i) => { const q = skordT(i), syns = t >= q.lagd; k.m.visible = syns; if (!syns) return; const d = t - q.lagd, st = 0.006 * Math.exp(-d * 8) * Math.cos(d * 22) + 0.022 * Math.sin(PI * k01((t - M('34') - TAL[i] + 0.04) / 0.34));
    k.m.scale.set(1, 1, 1); paKort(k.m, K, k.dx0, k.dy0 + st, k.dz0, k.r0); k.m.material.clippingPlanes[0].constant = t < STANG ? -SIDA - 0.135 : 9; });
}

// ---- fågelskrämman och fröpåsen: kritan ritar dem, sedan trycks stången ner och påsen gungar ----
const SKR_KLAR = S('21') + 0.7, PASE_KLAR = S('26') + 0.65, TRYCK = S('22b') + 0.9;
{ const hs = RQ + 'fagelskramma/cut/fagelskramma', hp = RQ + 'talgboll/cut/talgboll', is = await bild(hs + '.png'), ip = await bild(hp + '.png');
  const s20 = S('20'), s21 = S('21'), s25 = S('25'), s26 = S('26');
  KR.teckning('skramma', hs + '.png', await kontur(hs + '-kontur.json'), ruta(is), O.SKR.m, { in: [s20 + 0.05, s20 + 0.45], rit: [s20 + 0.5, M('20') + L_('20') + 0.3], vanta: [M('20') + L_('20') + 0.4, s21 - 0.05], ut: [s21 + 0.8, s21 + 1.5] }, [s21, SKR_KLAR], [330, 60]);
  KR.teckning('pase', hp + '.png', await kontur(hp + '-kontur.json'), { ox: 0, oy: 0, w: ip.width, h: ip.height, W: ip.width, H: ip.height }, O.PASEK.m, { in: [s25 + 0.05, s25 + 0.45], rit: [s25 + 0.5, M('25') + L_('25') + 0.2], vanta: [M('25') + L_('25') + 0.3, s26 - 0.05], ut: [s26 + 0.7, s26 + 1.4] }, [s26, PASE_KLAR], [-250, 60]); }
function skramman(t) {
  const k = O.SKR; k.m.visible = t >= SKR_KLAR - 0.05; if (!k.m.visible) { if (k.flik) k.flik.visible = false; vik(k, 1); return; }
  const e = FALL.e(k, t, 1), d = t - TRYCK, lyft = 0.028 * mjuk((t - S('22') + 0.1) / 0.1) * (1 - mjuk((t - TRYCK + 0.15) / 0.17)); vik(k, e); if (k.flik) k.flik.visible = e > 0.6; k.m.position.y += lyft * e;
  k.m.rotation.z = GR * ((d > 0 ? 7 * Math.exp(-d * 2.6) * Math.sin(d * 13) : 0) + 1.1 * Math.sin(t * 1.4) + 6 * bump(S('39') + 0.5, S('39') + 2.0, t, 0.2) * Math.sin((t - S('39') - 0.5) * 9));
  const pop = bump(SKR_KLAR, SKR_KLAR + 0.45, t, 0.2); k.m.scale.set(1 + 0.03 * pop, 1 + 0.04 * pop, 1);
}
// talgbollen får en knuff när en fågel landar eller lyfter: [tid, håll]
const KNUFF = FAGLAR.flatMap(h => h.TURER.filter(([a, b]) => b - a > 0.1).flatMap(([a, b, f, ti]) => BLUT(ti) ? [[b - 0.05, Math.sign(BLUT(ti))]] : BLUT(f) ? [[a, -Math.sign(BLUT(f))]] : []));
function pasen(t) {
  const k = O.PASE, T = O.TRAD; k.m.visible = t >= PASE_KLAR - 0.05; if (!k.m.visible) return; T.m.updateMatrixWorld(true);
  const a = GR * (1.6 * Math.sin(t * 1.9) + 7 * Math.exp(-Math.max(0, t - PASE_KLAR) * 1.1) * Math.sin((t - PASE_KLAR) * 5) + 2.5 * PICKT.reduce((m, p) => Math.max(m, t > S('27') ? bump(p, p + 0.5, t, 0.1) : 0), 0) * Math.sin(t * 16) + KNUFF.reduce((m, [a, s]) => m + (t > a ? 5 * s * Math.exp(-(t - a) * 1.6) * Math.sin((t - a) * 5) : 0), 0)), h = PASH;   // gungar kring repets topp
  paKort(k.m, T, k.dx0 + Math.sin(a) * h, k.dy0 + (1 - Math.cos(a)) * h, k.dz0, a);
}

// ---- ljuset: dag, kväll, natt, morgon (nyckelbilder), solen ner bakom kullarna, månen upp ----
const C = c => new THREE.Color(c), DAG = [hemi.color.clone(), hemi.groundColor.clone(), hemi.intensity, ljus.color.clone(), ljus.intensity];
const KVALL = [C('#F8C6C4'), C('#B5858E'), 1.65, C('#FFB994'), 2.0], NATT = [C('#A9BCF2'), C('#4A5A94'), 1.6, C('#C6D3FF'), 1.1], MORGON = [C('#FFE0CF'), C('#C49C86'), 1.8, C('#FFD0A0'), 2.3];
const KVALLSHIMMEL = (() => { const i = O.HIMMELTEX.image, c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-in'; const g = x.createLinearGradient(0, 0, 0, c.height);
  for (const [a, f] of [[0, '#B99AD0'], [0.35, '#EBA0B4'], [0.6, '#FFC08A'], [1, '#FFD9A0']]) g.addColorStop(a, f); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.22; x.drawImage(i, 0, 0);
  const m = O.pa(tex(c), 2.03, 0, 0.07 + 2.03 / 2, 0.008, 3.4); m.material.transparent = true; m.material.alphaTest = 0; m.material.emissive = new THREE.Color(0.42, 0.42, 0.42); m.material.emissiveMap = m.material.map; m.castShadow = m.receiveShadow = false; m.visible = false; return m; })();
const s28 = S('28'), s28b = S('28b'), s29 = S('29');
const LJUS = [[s28, DAG], [s28 + 2.2, KVALL], [s28b - 0.9, KVALL], [s28b + 0.9, NATT], [s29 - 0.5, NATT], [s29 + 0.9, MORGON], [s29 + 2.6, DAG]];
const blanda = (a, b, k) => a.map((v, i) => typeof v === 'number' ? lerp(v, b[i], k) : v.clone().lerp(b[i], k));
function himlen(t) {
  let i = LJUS.findLastIndex(([a]) => t >= a); const [h, g, hi, l, li] = i < 0 ? DAG : i === LJUS.length - 1 ? DAG : blanda(LJUS[i][1], LJUS[i + 1][1], mjuk((t - LJUS[i][0]) / (LJUS[i + 1][0] - LJUS[i][0])));
  hemi.color.copy(h); hemi.groundColor.copy(g); hemi.intensity = hi; ljus.color.copy(l); ljus.intensity = li;
  const ner = 0.32 * mjuk((t - s28) / 2.4) + 0.1 * k01((t - s28) / (s28b + 0.2 - s28)) + 0.75 * mjuk((t - s28b + 1.4) / 1.6) - 1.17 * mjuk((t - s29 + 0.3) / 2.4), upp = mjuk((t - s28b + 0.3) / 1.3) * (1 - mjuk((t - s29 + 0.9) / 1.2));
  const rosa = mjuk((t - s28 - 0.1) / 2.2) * (1 - mjuk((t - s28b + 0.8) / 1.5)) + 0.55 * bump(s29 - 0.3, s29 + 2.2, t, 0.9); KVALLSHIMMEL.visible = rosa > 0.01; KVALLSHIMMEL.material.opacity = rosa;
  O.SOLEN.visible = ner < 1.15; O.SOLEN.position.z = SOLZ - ner; O.MANEN.visible = upp > 0.02; O.MANEN.position.z = MANZ - 0.23 - 0.73 * (1 - upp);
}

// ---- en bildruta ----
FALL.upp([...O.BAK, ...O.ODL, O.SKYLT, O.TRAD, O.KARRA, ...O.SMA]); FALL.ner([...O.BAK, ...O.ODL, O.SKYLT, O.TRAD, O.KARRA, O.SKR, FIG, ...O.SMA]);
FIG.ner = STANG + SLUTET.ner[0];   // leoparden fälls först, annars faller ladan genom den (QA 2026-12-26, 4:18)
async function bildruta(t) {
  FALL.parm(t); himlen(t); TASSAR = null;
  for (const k of [...O.BAK, ...O.ODL, O.SKYLT, O.TRAD]) { const e = FALL.e(k, t); k.m.visible = e > 0.001 || t < STANG + SLUTET.parm[1]; vik(k, e); if (k.flik) k.flik.visible = e > 0.6; }
  O.TRAD.m.rotation.z = 0; O.SKYLT.m.rotation.z = GR * 1.5 * bump(S('05') + 0.3, S('05') + 1.4, t, 0.2) * Math.sin(t * 9);
  jorden(t); morotter(t); karran(t); skramman(t);
  pasen(t);
  for (const h of FAGLAR) { const F = fagelNu(h, t), m = h.m; m.visible = F.syns && !(t >= S('20') && t < S('22')) && (t < STANG || FALL.e(O.TRAD, t) > 0.5); if (!m.visible) continue;   // borta när trädet fälls, annars sticker den upp ur sidan
    await ritaFagel(h, { t, ...F }); const [x, z, y] = F.P; O.TRAD.m.updateMatrixWorld(true);
    if (F.pa) paKort(m, O.TRAD, x - O.TRAD.x0, SIDA + y - O.TRAD.y0, z - O.TRAD.z0, F.rot * GR); else { m.position.set(x, SIDA + y, z); m.rotation.set(0, 0, F.rot * GR); }
    if (F.vikt) { const p0 = m.position.clone(), B_ = F.vid; O.PASE.m.updateMatrixWorld(true); paKort(m, O.PASE, B_[0] - PASPOS[0], B_[2] - PASPOS[2], B_[1] - PASPOS[1]); m.position.lerpVectors(p0, m.position.clone(), F.vikt); m.rotation.set(0, 0, F.rot * GR + O.PASE.m.rotation.z * F.vikt); }
    m.scale.set((F.flip || 0.01) * (1 + 0.06 * F.sq), 1 - 0.08 * F.sq, 1); }
  // leoparden
  const [lx, lz, gk, dir, fas] = lvag(t), utanfor = t >= STANG + UT_T.hopp[0] - 0.02;
  if (utanfor) { const [x, y, z] = utPos(t); vik(FIG, 1); leo.position.set(x, 0.002 + y, z); leo.visible = true; }
  else { leo.position.set(lx, FIG.y, lz); vik(FIG, FALL.e(FIG, t, reser((t - POP) / 0.45))); leo.position.y += hoppY(t); leo.visible = t > S('03') + 0.12 && !gomd(t) && t < STANG + 1.3; }
  KANNA.visible = false; STRILV = null;
  if (leo.visible) { const [f, p] = leoparden(t, !utanfor && gk > 0.01 ? { k: gk, dir, fas } : 0); ritaLeo(f, p); TASSAR = null; if ((t > S('32') && t < S('32c1')) || (t > KANT[0] && t < OVER + 0.4)) { const l = tassV('l'), r = tassV('r'); if (l && r) TASSAR = { l, r }; } morotter(t);
    if (t > KANT[0] && t < KANT[1]) { const w = tassV('r'), v = t < OVER + 0.35 && TASSAR?.l; if (w) { KANNA.visible = true; KANNA.scale.setScalar(lerp(0.95, 1, k01((t - KANT[0]) / 0.5))); if (v) kannanBars(t, v, w); else KANNA.position.set(w.x, w.y, leo.position.z + 0.014); KANNA.rotation.z = -34 * GR * haller(t) + 0.04 * Math.sin(t * 5) * gk; KANNA.updateMatrixWorld(true); STRILV = KANNA.localToWorld(STRIL.clone()); } }
    await FIG.textur(t); }
  O.SOLMOLN.forEach((m, i) => { if (i < 3) { m.userData.x0 ??= m.position.x; m.position.x = m.userData.x0 + 0.05 * Math.sin(2 * PI * t / 150 + 1.7 * i); } });
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + vattnet(t);
  for (const [a, w, r] of GLIMTAR) ov += glimt(t, a, w(), r);
  TAL.forEach((o, i) => { const l = O.LASS[i].m.position, w = v3(l.x - Math.sin(O.LASS[i].r0) * 0.2, SIDA + 0.268 - 0.1 * (1 - Math.cos(O.LASS[i].r0)) + (i % 2 ? 0.018 : 0), l.z), [x, y] = skarm(w); ov += klistermarke(t, { x, y, d: 104, t0: M('34') + o, t1: slut('34') - 0.1, siffra: String(i + 1), tilt: [-5, 4, -3, 5, -4][i] }); });
  $('ov').innerHTML = ov;
  DOF.komp.render();
}
const iKarran = i => () => v3(O.SAKER[i].m.position.x + [0.02, -0.02, 0.02][i], O.SAKER[i].m.position.y + [0.12, 0.17, 0.06][i], KZ);
const GLIMTAR = [...[0, 1, 2].map(i => [lj('04', /glimt/, i), iKarran(i), 60]), [S('08') + RR['08'].ljud[0][1], iKarran(2), 70], [S('21') + 0.6, () => v3(SX, SIDA + 0.3, SZ), 150], [PASE_KLAR, () => v3(PASPOS[0], SIDA + PASPOS[2] + 0.06, PASPOS[1]), 110],
  [lj('33', /tindra/), () => v3(LASSX - 0.04, SIDA + 0.22, KZ), 120], [lj('39', /glimt/), () => v3(SX, SIDA + 0.36, SZ), 70]];

// ---- kameran: storyboardens vyer, glid mellan närliggande vyer, klipp när platsen byts ----
O.satt(PARM[1]); scen.updateMatrixWorld(true);
// justerat mot storyboarden efter grind 6a:s första ark: helbilden trängre, så att bokens kanter och rummet inte syns (Bokkollen 1; öppningen och rad 38 behåller
// den vida), leoparden hel bredvid kärran (04, 08, 33–34) i stället för halv i kanten
const FALT = { falt: () => [v3(0.045, 0.46, 1.86), v3(0.045, 0.37, 0), 29.4], karra: () => [v3(-0.51, 0.36, 1.0), v3(-0.51, 0.205, KZ), 32.5], lass: () => [v3(LASSX + 0.17, 0.385, 1.12), v3(LASSX + 0.17, 0.225, KZ), 32], rad: () => [v3(X0 + 0.07, 0.36, 1.05), v3(X0 + 0.07, 0.15, MZ), 34],
  // QA 2026-12-26: leoparden och hatten hela i bild, alla fem plantorna hela, natten utan bokens kant och rummet
  jaga: () => [v3(0.09, 0.42, 1.46), v3(0.09, 0.285, 0.05), 33], tre: () => [v3(0.02, 0.38, 1.3), v3(0.02, 0.2, 0.12), 30], bromsa: () => [v3(0.34, 0.42, 1.48), v3(0.34, 0.27, 0.05), 33],
  ansikte: g => [v3(g, 0.325, 0.86), v3(g, 0.3, 0.2), 29], natt: () => [v3(0.27, 0.44, 1.45), v3(0.27, 0.33, 0.05), 32], raden: () => [v3(MX[2], 0.26, 0.84), v3(MX[2], 0.115, MZ), 29.5] };
// kort: bara i ?short (de stående Shortsen, Sanna 2026-12-18): kärran med kannan och leoparden ihop, fågeln i jakten, leoparden när den vänder
// jaga åt två håll: fågeln till höger i jakten (leoparden till vänster, g < 0), leoparden när den vattnar (g > 0)
const JAGA = /[?&]short\b/.test(location.search) && { jaga: g => { const v = O.VY.jaga(g), [dx, bak] = g > 0 ? [-0.05, 1] : [0.1, 0.8]; v[0].sub(v[1]).multiplyScalar(bak).add(v[1]); v[0].x += dx; v[1].x += dx; return v; } };
const SIKTE = [[28.53, 0.5, 1], [35.43, 0.5, 1], [36.71, 0.45, 1.9], [40.15, 0.47, 1.1], [45.62, 0.49, 1.72], [51.66, 0.49, 1.72], [52.58, 0.47, 1.4], [58.04, 0.47, 1.4], [59.11, 0.44, 1.4], [62.94, 0.52, 1.4], [64.01, 0.46, 1.4], [66.97, 0.66, 1.4], [67.34, 0.5, 2.9], [73.43, 0.5, 1], [79.83, 0.58, 1.1], [86.43, 0.31, 2.75], [91.41, 0.47, 1.1], [96.56, 0.47, 1.1], [97.56, 0.45, 1.15], [101.36, 0.5, 1.25], [102.99, 0.5, 1.5], [107.06, 0.5, 1.25], [108.12, 0.5, 1.25], [108.74, 0.46, 1.25], [111.78, 0.31, 2.85]];
(await import('/produktion/three-rum/popupbok/uppslag.js')).markUt(scen, (await import('/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js')).MW, (await import('/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js')).MD, ['#7CCB4E', '#A2DE72', '#5DB040']);
const KAM = kamera(cam, { ...O.VY, ...FALT, ...JAGA }, { sikte: SIKTE, fovGlid: true, lyft: () => 0, kort: { karra: [0.03, 1.85], leorad: [-0.07, 1.15], vand: [-0.29, 1.15] }, blur: n => /nara|ansikte|nafs|raden|stora|fagelpar|^bla|^rod|skylt|gren|pase/.test(n) ? 0.006 : /halv|karra|sakerna|hamta|lass|leorad|skramma|tre$/.test(n) ? 0.005 : 0.003 }), { vy, glid } = KAM;
const GLID = { '06': [0, 1.2], '09': [0, 0.9], '10': [0, 1.1], '10b': [0, 1.1], '15b': [0, 1.0], '21': [0.9, 1.1], '25': [0, 0.8], '28b': [0.2, 1.8], '29': [0, 1.8], '32c1': [0, 0.6], '38': [0, 1.8] };
let forra = '';
for (const r of RAD) {
  const namn = r.st.vy === 'hel' && r.id !== '02' ? 'falt' : r.st.vy, g = r.st.leo?.[1] ?? 0, key = namn + (/halv|nara|ansikte/.test(namn) ? g : '');
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'hel'); forra = 'hel'; continue; }
  if (r.id === '02') continue;
  if (r.id === '03') { glid(r.s, 1.2, 'falt', 0); glid(r.s + 2.2, 1.3, 'halv', g); forra = 'halv' + g; continue; }   // helbild medan leoparden går in, sedan närmare
  if (r.id === '04') { glid(r.s + 0.1, 1.3, 'karra', 0); vy(SAKKLIPP, 'sakerna', 0); forra = 'sakerna'; continue; }   // kärran och leoparden, sedan sakerna nära
  if (r.id === '16a') { vy(r.s, 'bla', 0); glid(M('16a') + 0.95, 0.6, 'rod', 0); forra = 'rod'; continue; }   // den blå, sedan den röda
  if (r.id === '42') {   // 077:s slut: pärmen slår igen, kameran sänks till bordet framför boken, leoparden skuttar in och vinkar, kritirisen
    KAM.stangning(r.s); const V = KAM.VYER, f = V.at(-1), P = [0, 0, UTZ], mal = v3(0, 0.19, UTZ), L1_ = lage(v3(0, 0.245, UTZ + 0.95), mal, P), [p0, m0] = fran3(f.till, KAM.platser[f.mot]);
    V.push({ ...f, t: r.s + SLUTET.ut, fran: f.till, till: f.till, rorelse: 'hold' }); KAM.platser.pUt = P;
    V.push({ t: r.s + UT_T.ner, mot: 'pUt', fran: lage(p0, paZ(p0, m0, UTZ), P), till: L1_, fov: f.fov, mal, blur: 0.006, rorelse: 'glid' });
    V.push({ t: r.s + UT_T.landa, mot: 'pUt', fran: L1_, till: skjut(L1_), fov: f.fov, mal, blur: 0.006, rorelse: 'push' });
    KAM.irisVid(r.s + UT_T.iris, mal); continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g);
}

// ---- ljudet: filerna jämnade som i animatiken (nivaer.json), motorn gångar med 0,4 och delar vol med 0,7 ----
// radljud med ett fjärde fält { langd, fade, fadeIn } (syrsorna) läggs in som extra, så att de tonas ut i stället för att spelas hela filen (som 063)
const VOL = f => 0.7 * (NIV[f] ?? 1) / 0.4;
const TONADE = RAD.flatMap(r => (r.ljud || []).filter(l => l[3]).map(([f, o, v, x]) => ({ t: r.s + o, fil: `assets/ljud/effekter/${f}.m4a`, vol: VOL(f) * v / 0.7, ...x })));
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !l[3]) })) }, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT, extra: TONADE });
