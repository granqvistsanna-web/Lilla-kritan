// 075 Leoparden matar djuren i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget (korten, platserna,
// vyerna) i ../../storyboard/uppslaget.js och raderna i ../../storyboard/rader.mjs, samma som storyboarden. Scenens t = 0 är rad 01.
//   node avsnitt/075-leoparden-matar-djuren-i-boken/scener/render.mjs avsnitt/075-leoparden-matar-djuren-i-boken/scener/boken --snabb   (eller tider: 3 12 40)
// Leoparden: v2-riggen (leoparden-lova) med hängselbyxorna och halmhatten som ett lager i riggens ruta (klader/lova-klader-lager.png, ur
// klader/lova-klader.png), ritad i #kort varje bildruta. Djuren: de godkända trekvartsriggarna (<djur>-fyra/<djur>-rigg.json) ritade på en duk
// varje bildruta, med rörelserna ur rigg-prov/index.html (benen lyfts i diagonala par, huvudet sänks för att äta, litet glatt hopp).
// Korten fälls upp bara när boken öppnas (Sanna 2026-12-06). Sidvändningen: det gamla uppslaget ligger på ett blad som lyfts kring sidans
// bakkant, korten på det viks ihop medan det lyfts, och under står det nya uppslaget redan. Djuren gömmer sig bakom sin sak och kliver fram
// på svaret, leoparden går ut till höger med kärran före vändningen och kommer in från vänster efter. Kritan är den vanliga (kritan(cam)).
import * as THREE from 'three';
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, vik, PARM, SLUTET, fallning, figurKort, renaOgon, vink, kritan,
  ljuset, djupskarpa, kamera, starta, mark, mat } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, MW, MD, DJUR, DJURPOS, LEOPOS, KARRPOS, GOMD, LEO1, KARR1, LAD, ALLA, LEO6, KARR6, KYCK, VAND6, VAND_Z, vagen, byggUppslaget } from '../../storyboard/uppslaget.js';

const RM = await import('../../storyboard/rader.mjs');
const RD = rader(RM), { RAD, RR, S, MAL, LN, DURATION, rad, MATTA, ROSTMAPP } = RD, N = RM.N, L_ = RM.L;
const M = (id, rid = id) => MAL(id, N(rid)), SV = (id, rid = id) => M(id, rid) + LN(N(rid)) + 0.2, slut = id => S(id) + RR[id].d;
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
const PI = Math.PI, GR = PI / 180;

// ---- korten: förskjutningen till kontaktskuggan, så att skuggan följer med när ett kort flyttas ----
const alla = [...U.BAK, ...Object.values(U.UPP).flat(), ...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), ...U.KYCKLINGAR, ...U.KYCK6,
  U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.ILADAN.map(o => o.k)];
const forbered = k => { if (k.flik) { k.fdx = k.flik.position.x - k.x; k.fdz = k.flik.position.z - k.z; } return k; };
alla.forEach(forbered);
const gom = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
// storyboardens platta kort ersätts av riggarna här
for (const k of [...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), U.LEO, U.KARRKONTUR, U.LADKONTUR]) gom(k);
const plattKort = m => ({ m, platt: true, x: m.position.x, y: m.position.y, z: m.position.z });

// ---- bladet som vänds: gräs uppåt, papper under, vrids kring sidans bakkant (VAND_Z). Det gamla uppslagets kort åker med på det ----
const BLAD = new THREE.Group(); BLAD.position.set(0, SIDA + 0.003, VAND_Z); scen.add(BLAD);
const BLADMAT = [];
{ const g = new THREE.PlaneGeometry(MW, MD); g.rotateX(-PI / 2); g.translate(0, 0, MD / 2);
  // baksidan är himlen (7/12, Sanna "polish transitions"): bladet lägger sig mot pärmens himmel och blir den, i stället för en pappersvägg
  const SKY = U.HIMMELTEX.clone(); SKY.repeat.y = -1; SKY.offset.y = 1; SKY.needsUpdate = true;
  for (const [map, sida] of [[tex(mark('#7CCB4E', '#A2DE72', '#5DB040', vagen)), THREE.FrontSide], [SKY, THREE.BackSide]]) {
    // himlen oupplyst (i skugga blev den en mörkblå platta), lika ljus som pärmens himmel
    const m = new THREE.Mesh(g, sida === THREE.BackSide ? new THREE.MeshBasicMaterial({ map, side: sida, transparent: true, color: '#e6e6e6' }) : mat(map, { side: sida, transparent: true })); m.castShadow = true; m.receiveShadow = sida === THREE.FrontSide; BLAD.add(m); BLADMAT.push(m.material); } }
// kullarna står på varje uppslag: en kopia åker med bladet, de riktiga står kvar under
const BAK2 = U.BAK.map(k => { const m = k.m.clone(); m.customDepthMaterial = k.m.customDepthMaterial; scen.add(m); return { ...k, m, flik: null }; });

let F = { visad: 1, riding: false, gammal: 0, ny: 1, th: 0 };   // bildrutans läge: vilket uppslag, och sidvändningen
// bladet (himmel på baksidan) tonas bort de sista 10° när det ligger mot pärmen, det gamla uppslagets kort är ihopvikta och borta vid 55°
const TH_MAX = 88 * GR, TH_TONA = 78 * GR, TH_GOM = 55 * GR, TH_VIK = 45 * GR;
function sta(k, x, y, z, e = 1) {
  if (k.m.parent !== scen) scen.add(k.m);
  k.m.visible = true;
  if (k.platt) { k.m.position.set(x, y, z); k.m.rotation.x = -PI / 2; return; }
  k.m.rotation.x = PI / 2 * (1 - e); k.m.position.set(x, y + (k.hog || 0.002) * (1 - k01(e * 4)), z);
  if (k.flik) { k.flik.visible = e > 0.6 && (k.luft || 0) < 0.03; k.flik.position.set(x + (k.fdx || 0), SIDA + 0.0009, z + (k.fdz || 0)); }
}
function rida(k, x, y, z, e) {   // på bladet: bladets egna koordinater, kortet vikt framåt mot bladets framkant
  if (k.m.parent !== BLAD) BLAD.add(k.m);
  k.m.visible = true; if (k.flik) k.flik.visible = false;
  if (k.platt) { k.m.position.set(x, 0.0008, z - VAND_Z); k.m.rotation.x = -PI / 2; return; }
  k.m.rotation.x = PI / 2 * (1 - e); k.m.position.set(x, lerp(y - BLAD.position.y, 0.002, 1 - e), z - VAND_Z);   // vikt ligger kortet ovanpå gräset, aldrig under bladet (syntes genom pappret)
}
// var kortet hör: sida = uppslaget. Under vändningen åker det gamla med bladet och viks ihop; det nya syns när bladet har lyfts över det
function placera(k, sida, x = k.x, y = k.y, z = k.z, syns = true, e = 1) {
  if (!syns) return gom(k);
  if (F.riding && sida === F.gammal) return F.th > TH_GOM ? gom(k) : rida(k, x, y, z, e * (1 - mjuk(F.th / TH_VIK)));
  if (F.riding && sida === F.ny) { if (!k.platt && F.th < PI / 2 && Math.atan2(k.h + 0.02, z - VAND_Z) > F.th) return gom(k); return sta(k, x, y, z, e); }
  return sida === F.visad ? sta(k, x, y, z, e) : gom(k);
}

// ---- djurens riggar: delarna i lagerordning på en duk, varje bildruta ----
async function djurRigg(n, h, [x, z], flip = 1) {
  const rig = await (await fetch(`${RQ}${n}-fyra/${n}-rigg.json`)).json(), fil = d => `${RQ}${n}-fyra/${d === 'body' ? rig.kropp : rig.delar[d].fil}`;
  const IM = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(fil(d))])));
  const c0 = duk(rig.storlek, rig.storlek), q0 = c0.getContext('2d'); for (const d of rig.lager) q0.drawImage(IM[d], 0, 0);
  const R = ruta(c0), PX = 70, PT = 90, C = duk(R.w + 2 * PX, R.h + PT), q = C.getContext('2d'), T = tex(C);
  const hc = h * C.height / R.h, k = forbered(U.kort(T, hc, x, z, { y: SIDA - 0.012 * h }));
  const fx = R.ox + R.w / 2, fy = R.oy + R.h, s = hc / C.height, ox = PX - R.ox, oy = PT - R.oy, P = rig.delar, hona = n === 'hona';
  const ogon = Array.isArray(rig.oga[0]) ? rig.oga : [rig.oga], HV = P.huvud.vridpunkt;
  const MUN = rig.mun || [ogon[0][0] - 10, ogon[0][1] + 70, 30];
  const vrid = (p, g) => { q.translate(p[0], p[1]); q.rotate(g * GR); q.translate(-p[0], -p[1]); };
  function huvud(st) {
    q.save(); q.translate(0, st.ned); vrid(HV, st.hg);
    for (const d of rig.lager.filter(d => d.startsWith('ora'))) { q.save(); vrid(P[d].vridpunkt, st.oron[d === 'ora-1' ? 0 : 1]); q.drawImage(IM[d], 0, 0); q.restore(); }
    q.drawImage(IM.huvud, 0, 0);
    for (const [ex, ey, r] of ogon) { q.fillStyle = '#2B2523'; q.beginPath(); q.ellipse(ex, ey, r, Math.max(1.5, r * 1.12 * st.bl), 0, 0, 7); q.fill();
      if (st.bl > 0.5) { q.fillStyle = 'rgba(255,255,255,0.85)'; q.beginPath(); q.arc(ex - r * 0.35, ey - r * 0.4, r * 0.32, 0, 7); q.fill(); } }
    if (rig.mun) { const [mx, my, w] = MUN, o = st.tugg * 12 + st.mu * 14, le = 6 + st.gl * 10;
      q.strokeStyle = q.fillStyle = '#5A2E14'; q.lineWidth = 5; q.lineCap = q.lineJoin = 'round'; q.beginPath();
      if (o > 1) { q.moveTo(mx - w / 2, my); q.quadraticCurveTo(mx, my + o * 1.6, mx + w / 2, my); q.closePath(); q.fill(); q.stroke(); }
      else { q.moveTo(mx - w / 2 * (1 + st.gl * 0.2), my - 3); q.quadraticCurveTo(mx, my + le, mx + w / 2 * (1 + st.gl * 0.2), my - 3); q.stroke(); } }
    q.restore();
  }
  let forra = '';
  function rita(st) {
    const nyckel = JSON.stringify(st); if (nyckel === forra) return; forra = nyckel;
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, C.width, C.height); q.setTransform(1, 0, 0, 1, ox, oy);
    q.translate(fx, fy); q.rotate(st.luta * GR); q.scale(1 - st.sq * 0.6, 1 + st.sq + st.andas); q.translate(-fx, -fy);
    let klar = false;
    for (const d of rig.lager) {
      if (d.startsWith('ora') || d === 'huvud') { if (!klar) { huvud(st); klar = true; } continue; }
      q.save();
      if (d.startsWith('ben')) { const nr = +d.slice(4), par = hona ? nr % 2 : (nr === 1 || nr === 4) ? 1 : 0; q.translate(0, -26 * (par ? st.ben[0] : st.ben[1])); }
      else if (d === 'svans' || d === 'vinge') vrid(P[d].vridpunkt, d === 'svans' ? st.svans : st.vinge);
      q.drawImage(IM[d], 0, 0); q.restore();
    }
    T.needsUpdate = true;
  }
  // riggens px (vila) → världen, från kortets fot
  const varld = ([px, py]) => v3(k.m.position.x + flip * (px - fx) * s, k.m.position.y + (fy - py) * s, k.m.position.z + 0.012);
  k.m.scale.x = flip;
  return { n, k, rita, varld, s, MUN, HV, flip, h };
}
const DJ = Object.fromEntries(await Promise.all(Object.entries(DJUR).map(async ([n, { h }]) => [n, await djurRigg(n, h, DJURPOS)])));
const ALL = Object.fromEntries(await Promise.all(Object.entries(DJUR).map(async ([n, { h }]) => [n, await djurRigg(n, h, ALLA[n], VAND6.includes(n) ? -1 : 1)])));

// ---- leoparden: v2-riggen med kläderna ----
const L = await v2rigg('leoparden-lova'), FOT = L.FOTTER || 922, TOPP = 104, G = L.figur(512, FOT, 1, $('figurer'));
G.querySelector('.mage').insertAdjacentHTML('afterend', '<g class="klader"><image href="/assets/karaktarer/leoparden-lova/klader/lova-klader-lager.png" width="1024" height="1024"/></g>');
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: 0.335 }), { m: leo, BL, nick } = FIG;

// ---- ljuset, skärpan, kritan ----
ljuset(scen);
const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;

// ---- boken: korten upp när pärmen slås upp (bara uppslag 1), ner när den stängs ----
const OPPNA = S('02'), STANG = S('44'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const LADUGARD = U.UPP[1][0], FORSTA = U.UPP[1].slice(1);
const ORDNING = FALL.upp([...U.BAK, ...FORSTA]);
FALL.ner([...U.BAK, ...U.UPP[6], ...Object.values(ALL).map(d => d.k), ...U.KYCK6, FIG, U.KARRA]);

// ---- tiderna ----
const UT = { ko: '11', gris: '21', lamm: '26', hona: '31' }, MATA = { ko: '17', gris: '22', lamm: '27' }, NARA = { ko: '18', gris: '23', lamm: '28' };
const HOR = { 2: '09', 3: '19', 4: '24', 5: '29' }, SAK = { 2: 2, 3: 0, 4: 0, 5: 0 };   // gissraden och saken djuret gömmer sig bakom (index i UPP)
const VANDR = ['v1', 'v2', 'v3', 'v4', 'v5'], VAND0 = 0.9, VANDD = 1.35;   // bladet lyfts 0,9–2,25 s in i raden
const LAD_KLAR = S('06') + 0.5, KARR_KLAR = S('15') + 0.5;
const LEOFRAM = [LEOPOS[0] + 0.17, LEOPOS[1] - 0.02];   // nära nog att tassen når djurets mun
const TA = { '17': [0], '22': [3], '27': [1, 2], '38': [4] };                // maten som tas ur kärran i raden
const nasta = id => RAD[RAD.findIndex(r => r.id === id) + 1].id;

// ---- leopardens väg: [start, slut, från, till, steg (bara leoparden, kärran står kvar)] ----
const VAG = [[S('07'), S('07') + 1.7, [-1.55, LEO1[1]], LEO1]];
VANDR.forEach((v, i) => {
  const till = i + 2, fore = VAG.at(-1)[3], n = nasta(v);
  VAG.push([S(v) - 0.6, S(v) + VAND0 - 0.05, fore, [1.75, fore[1]]]);
  VAG.push(till < 6 ? [S(n) + 0.1, S(n) + 1.9, [-1.75, LEOPOS[1]], LEOPOS] : [S(n), S(n) + 1.1, [1.75, LEO6[1]], LEO6]);
  const m = Object.entries(MATA).find(([d]) => DJUR[d].upp === till)?.[1];
  if (m) { VAG.push([S(m) + 0.55, S(m) + 1.25, LEOPOS, LEOFRAM, true]); VAG.push([S(m) + 0.6 + 2.2 + L_('17') + 1.2, S(m) + 0.6 + 2.2 + L_('17') + 2.0, LEOFRAM, LEOPOS, true]); }   // och tillbaka efter mumsandet, så att djuret har närbilden för sig själv
});
VAG.sort((a, b) => a[0] - b[0]);
const gaM = u => 0.15 * u + 0.85 * mjuk(u), gaN = (f, t) => 2 * Math.max(2, Math.round(Math.hypot(t[0] - f[0], t[1] - f[1]) / 0.1));
function vag(t, medSteg = true) {   // [x, z, gång 0–1, riktning, stegfas]
  let cur = VAG[0][2];
  for (const [a, b, fr, ti, steg] of VAG) {
    if (steg && !medSteg) continue;
    const f = !medSteg && fr === LEOFRAM ? LEOPOS : fr;   // kärran står kvar när leoparden går fram och matar
    if (t < a) break;
    if (t <= b) { const u = k01((t - a) / (b - a)), e = gaM(u); return [lerp(f[0], ti[0], e), lerp(f[1], ti[1], e), bump(a, b, t, 0.25), Math.sign(ti[0] - f[0]), gaN(f, ti) * e / 2.4]; }
    cur = ti;
  }
  return [cur[0], cur[1], 0, 0, 0];
}
const KOFF = t => t < S('v1') + 1 ? [KARR1[0] - LEO1[0], KARR1[1] - LEO1[1]] : t < S('v5') + 1 ? [KARRPOS[0] - LEOPOS[0], KARRPOS[1] - LEOPOS[1]] : [KARR6[0] - LEO6[0], KARR6[1] - LEO6[1]];

// ---- kritan: ladugården (rad 04–06) och skottkärran (rad 14–15) ----
{ const lh = RQ + 'ladugard/cut/ladugard.png', kh = RQ + 'skottkarra/cut/skottkarra.png';
  const [li, ki] = await Promise.all([bild(lh), bild(kh)]);
  const a = S('04'), c = S('05'), e = S('06');
  KR.teckning('lad', lh, await kontur(RQ + 'ladugard/cut/ladugard-kontur.json'), ruta(li), LADUGARD.m,
    { in: [a + 0.1, a + 0.5], rit: [a + 0.6, M('05') + L_('05') + 0.1], vanta: [M('05') + L_('05') + 0.2, e - 0.05], ut: [e + 0.05, e + 0.8] }, [e, LAD_KLAR], [330, 60]);
  const a2 = S('14'), e2 = S('15');
  KR.teckning('karra', kh, await kontur(RQ + 'skottkarra/cut/skottkarra-kontur.json'), ruta(ki), U.KARRA.m,
    { in: [a2 + 0.05, a2 + 0.45], rit: [a2 + 0.5, M('14') + L_('14') - 0.1], vanta: [M('14') + L_('14'), e2 - 0.05], ut: [e2 + 0.05, e2 + 0.8] }, [e2, KARR_KLAR], [260, 40]); }

// ---- maten i tassen, kornen, ägget ----
const IHAND = Object.fromEntries(Object.entries(U.MAT).map(([n, m]) => [n, U.kort(m, n === 'ho' ? 0.07 : 0.05, 0, 0, { flik: false })]));
const KORN = (() => { const c = duk(512, 256), q = c.getContext('2d'); let f = 7;
  const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) { const a = r() * 7, d = Math.sqrt(r()); q.fillStyle = r() < 0.5 ? '#F2C23A' : '#E0A92A';
    q.beginPath(); q.ellipse(256 + Math.cos(a) * d * 230, 128 + Math.sin(a) * d * 100, 7, 5, a, 0, 7); q.fill(); }
  const m = U.platt(tex(c), 0.34, DJURPOS[0] - 0.24, DJURPOS[1] + 0.1, 0.17, SIDA + 0.0015); m.material.transparent = true; return plattKort(m); })();
const AGG = (() => { const c = duk(160, 200), q = c.getContext('2d'); q.fillStyle = '#fff'; q.beginPath(); q.ellipse(80, 104, 62, 82, 0, 0, 7); q.fill();
  q.fillStyle = '#F6EEDD'; q.beginPath(); q.ellipse(80, 104, 52, 72, 0, 0, 7); q.fill();
  return forbered(U.kort(tex(c), 0.055, 0, 0)); })();

// ---- djuren: läge och riggens ställning vid t ----
const HK = [DJURPOS[0] - 0.13, DJURPOS[1] + 0.05];    // hönan vid kornen
const in2 = k => k01(k) ** 2, ut3 = k => 1 - (1 - k01(k)) ** 3, utBack = k => (k = k01(k), 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2);
const dampa = (t, f, d) => t < 0 ? 0 : Math.exp(-d * t) * Math.sin(2 * PI * f * t);
function glad(t, t0, hh) {   // litet glatt hopp vid t0: sats, luft, mjuk landning (rigg-prov)
  const sats = Math.sin(PI * k01((t - t0) / 0.25)), luft = Math.sin(PI * k01((t - t0 - 0.25) / 0.5)), landa = dampa(t - t0 - 0.75, 2.2, 5);
  return { y: 0.12 * hh * luft, sq: -0.05 * sats - 0.06 * landa + 0.035 * luft, gl: bump(t0 + 0.3, t0 + 2.2, t, 0.3), luft };
}
function stall0(t, fas) { return { ben: [0, 0], ned: 0, hg: 2 * Math.sin(t * 0.9 + fas), oron: [2 * Math.sin(t * 4.4 + fas), -2 * Math.sin(t * 4.1 + fas)], svans: 4 * Math.sin(t * 5 + fas),
  vinge: 0, bl: [0, 1.7].reduce((m, o) => Math.min(m, 1 - 0.9 * Math.sin(PI * k01(((t + fas + o) % 4.1) / 0.16))), 1), tugg: 0, mu: 0, gl: 0, sq: 0, luta: 0, andas: 0.01 * Math.sin(t * 2 * PI / 3 + fas) }; }
function ga(st, u, steg = 4) {   // benen ur sträckan: fyra halvsteg, alla fötter i marken när den stannar
  const fas = PI * steg * u, fart = u > 0 && u < 1 ? Math.sin(PI * u) : 0, A = Math.max(0, Math.sin(fas)) ** 2, B = Math.max(0, -Math.sin(fas)) ** 2;
  return { ...st, ben: [A, B], luta: -2 * fart, hg: st.hg + 2.5 * Math.sin(fas + 0.6) * fart, svans: st.svans + 6 * fart * Math.sin(fas), gupp: 6 * (A + B), andas: 0 };
}
function spelDjur(n, t) {   // djuret på sitt uppslag (2–5)
  const D = DJ[n], u = DJUR[n].upp, t0 = S(UT[n]), fas = u * 1.3, h = DJUR[n].h, hona = n === 'hona';
  let st = stall0(t, fas), x = DJURPOS[0], z = DJURPOS[1], y = 0;
  // tittut (7/12, Sanna "polish how animals appear"): på varje gissljud tittar huvudet fram vid sakens kant och drar sig tillbaka
  if (t < t0) {
    const hr = HOR[u]; if (!hr || hona) return { syns: false };   // hönan tittar inte fram: fötterna syntes under hönshusets ben
    const a = S(hr), pk = RR[hr].ljud.reduce((mx, [, o]) => Math.max(mx, bump(a + o - 0.15, a + o + 1.25, t, 0.3)), 0);
    if (pk < 0.01) return { syns: false };
    st.hg += 7 * pk; st.oron = st.oron.map((o, i) => o + (i ? -1 : 1) * 7 * pk); D.k.luft = 0;
    return { syns: true, x: GOMD[0] + 0.04 - 0.14 * pk, z: GOMD[1] - 0.1, y: 0, st };
  }
  // kliver fram bakom sin sak åt vänster
  const w0 = t0 + 0.1, w1 = t0 + 1.5, wu = k01((t - w0) / (w1 - w0)), e = 0.5 - 0.5 * Math.cos(PI * wu);
  const F0 = [GOMD[0] + 0.04, GOMD[1] - 0.1];
  x = lerp(F0[0], DJURPOS[0], e); z = lerp(F0[1], DJURPOS[1], k01((e - 0.35) / 0.65));
  if (wu > 0 && wu < 1) { st = ga(st, e); y += st.gupp * D.s; }
  // svaret: glad på sitt ljud
  const g1 = glad(t, t0 + 0.4 + L_(UT[n]) + 0.05, h);
  // hönan: till kornen (rad 33), pickar, sätter sig och värper (rad 34)
  if (hona) {
    const k0 = S('33') + 0.2, k1 = S('33') + 1.0, ku = k01((t - k0) / (k1 - k0)), ke = 0.5 - 0.5 * Math.cos(PI * ku);
    if (t > k0) { x = lerp(DJURPOS[0], HK[0], ke); z = lerp(DJURPOS[1], HK[1], ke); if (ku < 1) { st = ga(st, ke, 2); y += st.gupp * D.s; } }
    for (const p0 of [1.15, 1.75, 2.35, 2.95].map(o => S('33') + o)) { const kk = t - p0; if (t < S('34') + 0.2) st.ned += kk < 0 ? 0 : kk < 0.18 ? 62 * in2(kk / 0.18) : 62 * (1 - ut3((kk - 0.18) / 0.5)); }
    const sitt = bump(S('34') + 0.3, S('34') + 1.3, t, 0.25), p34 = S('34') + 1.2;
    st.sq += -0.12 * sitt; y -= 0.02 * h * sitt; st.bl = Math.min(st.bl, 1 - 0.85 * bump(S('34') + 0.5, S('34') + 1.1, t, 0.1));   // krystar lite, blundar
    const s0 = S('34') + 1.35, s1 = S('34') + 1.95, su = k01((t - s0) / (s1 - s0));
    if (t > s0) { x += 0.1 * (0.5 - 0.5 * Math.cos(PI * su)); if (su < 1) { st = ga(st, su, 2); y += st.gupp * D.s; } }
    const g2 = glad(t, p34 + 1.0 + L_('34'), h); y += g2.y; st.sq += g2.sq; st.gl = Math.max(st.gl, g2.gl);
    st.vinge = -10 * g1.luft - 6 * g1.gl * Math.max(0, Math.sin(t * 2 * PI * 2.5)) ** 2;
  }
  // äter (rad mata): förväntan, huvudet sänks, tuggar, upp med en liten översväng; glad på mumsa
  const m = MATA[n];
  if (m) {
    const a = S(m), ner = 0.5 - 0.5 * Math.cos(PI * k01((t - a - 1.15) / 0.4)), upp = utBack((t - a - 2.6) / 0.6);
    const tk = k01((t - a - 1.45) / 1.1), tugg = ner * (1 - k01((t - a - 2.55) / 0.15)) * Math.max(0, Math.sin(tk * 2 * 2 * PI)) ** 2 * (tk > 0 && tk < 1);
    const nr = Math.max(0, ner - upp * (ner > 0 ? 1 : 0));
    st.ned += nr * 48 + tugg * 8; st.hg += nr * 4; st.tugg = tugg;
    const gm = glad(t, a + 0.6 + 2.2 + L_('17') + 0.25, h); y += gm.y; st.sq += gm.sq; st.gl = Math.max(st.gl, gm.gl);
    const nara = NARA[n], an = S(nara), tn = k01((t - an - 0.05) / 0.9);   // tuggar klart i närbilden
    st.tugg = Math.max(st.tugg, (tn > 0 && tn < 1) * Math.max(0, Math.sin(tn * 2 * 2 * PI)) ** 2 * 0.7);
    const gn = glad(t, an + 0.4 + L_(nara) + 0.15, h); y += gn.y; st.sq += gn.sq; st.gl = Math.max(st.gl, gn.gl);
  }
  if (n === 'ko') st.mu = bump(S('12') + 0.2, S('12') + 1.0, t, 0.15);   // ett litet mu
  y += g1.y; st.sq += g1.sq; st.gl = Math.max(st.gl, g1.gl);
  st.oron = st.oron.map((o, i) => o + (i ? -1 : 1) * 8 * dampa(t - t0 - 0.45 - L_(UT[n]), 3, 3) - st.hg * 0.5);
  st.svans += 10 * st.gl * Math.sin(t * 2 * PI * 2.2);
  D.k.luft = y;
  return { syns: true, x, z, y, st };
}
const RAKNA = [1.65, 2.2, 2.75, 3.3].map(o => S('35') + 0.4 + o);
const NICK6 = { ko: S('41') + 0.3 + 1.0, gris: S('41') + 0.3 + L_('41'), lamm: S('42') + 0.3 + 1.0, hona: S('42') + 0.3 + L_('42') };
function gardDjur(n, i, t) {   // uppslag 6: står, studsar på sitt tal, nickar på sitt hej då
  const h = DJUR[n].h, fas = 3 + i * 1.7; let st = stall0(t, fas), y = 0;
  const g = glad(t, RAKNA[i] - 0.3, h); y += g.y; st.sq += g.sq; st.gl = Math.max(st.gl, g.gl);
  const nk = bump(NICK6[n] - 0.1, NICK6[n] + 0.7, t, 0.2); st.ned += 14 * nk; st.hg += 6 * nk; st.gl = Math.max(st.gl, nk);
  st.svans += 8 * st.gl * Math.sin(t * 2 * PI * 2);
  ALL[n].k.luft = y;
  return { y, st };
}

// ---- leoparden per rad ----
// vinkar: riggens egen vinkning (armen bakom kroppen, sänkt tills hela tassen syns: leopardens armar är korta)
const vinka = (f, p, tl, d) => tl < 0 || tl > d ? [f, p] : L.ARMROR.vinka(f, p, tl, L.ARMROR.inUt(tl, d), { hand: 0 });
const peka = (f, p, mal, k) => k > 0.001 ? L.ARMROR.peka(f, p, mal, k, { hand: 1 }) : [f, p];
const tillRigg = (w, pos) => [512 + (w.x - pos.x) / FIG.ENHET, FOT - (w.y - pos.y) / FIG.ENHET];   // världen → riggens px
function handPos(f, p) { const h = L.ARMROR.hojd('r', (f.armar?.[1] || 0) + (p.armar?.[1] || 0)); return FIG.fig2varld(L.ARMROR.tass('r', h)); }
// leopardens reaktioner (7/12, Sanna "more reactions"): jättegla och ett litet hopp när djuret har ätit, när kärran är full, när ägget kommer och på "fin dag"
const REAK = [...Object.values(MATA).map(m => S(m) + 0.6 + 2.2 + L_('17') + 0.35), KARR_KLAR + 0.25, S('34') + 1.2 + 1.0 + L_('34') + 0.3, S('36') + 0.5];
const leoHopp = t => REAK.reduce((y, t0) => y + glad(t, t0, 0.335).y, 0);
let MATMAL = null;   // var maten hålls (världen), sätts i leoparden() och används för maten i tassen
function leoparden(t, pos, g) {
  const r = rad(t), id = r.id, tl = t - r.s, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  MATMAL = null;
  f = L.blanda(f, 'jatteglad', REAK.reduce((mx, t0) => Math.max(mx, bump(t0 - 0.1, t0 + 1.7, t, 0.3)), 0));
  const n = r.st.upp, djur = Object.keys(DJUR).find(d => DJUR[d].upp === n);
  if (n >= 2 && n <= 5 && djur && t > S(UT[djur]) + 0.6) blick(9, 2, 0.8);   // tittar på djuret
  switch (id) {
    case '07': [f, p] = vinka(f, p, t - M('07') - 2.2, 1.6); f = L.blanda(f, 'jatteglad', bump(M('07') + 1.3, slut('07'), t, 0.3) * 0.7); break;
    case '08': { const k = mjuk(tl / 0.4) * (1 - mjuk((tl - 0.9) / 0.3)); blick(-10 + 22 * mjuk((tl - 0.1) / 0.8), -2, k); [f, p] = nick(f, p, t - SV('08') - 0.1); break; }
    case '13': { const k = bump(r.s + 0.3, slut('13') - 0.2, t, 0.35); f = L.blanda(f, 'forvanad', 0.6 * k); p.armar = [p.armar[0] + 30 * k, p.armar[1] + 30 * k]; blick(0, 8, k); break; }
    case '14': blick(-11, 5, mjuk(tl / 0.4)); f = L.blanda(f, 'nyfiken', 0.5); break;
    case '15': blick(-10, 5); f = L.blanda(f, 'jatteglad', bump(S('15') + 0.55, slut('15'), t, 0.3)); break;
    case '16': [f, p] = nick(f, p, t - SV('16')); break;
    case '12': blick(9, 2); break;
    case '32': { blick(-11, 8, mjuk(tl / 0.4) * (1 - mjuk((tl - 2.0) / 0.3))); f = L.blanda(f, 'jatteglad', bump(S('32') + 1.7, slut('32'), t, 0.3) * 0.8); break; }
    case '33': blick(8, 6); break;
    case '34': f = L.blanda(f, 'forvanad', bump(S('34') + 1.25, S('34') + 2.4, t, 0.2)); blick(8, 7); break;
    case '35': f = L.blanda(f, 'jatteglad', 0.5); blick(-12, 2, 0.8); break;
    case '37': blick(-11, 7, mjuk(tl / 0.4)); [f, p] = nick(f, p, t - SV('37') - 0.1); break;
    case '38': { const k = bump(S('38') + 0.15, S('38') + 1.55, t, 0.2); f = L.blanda(f, 'mums', k);
      const mal = [560, 500]; [f, p] = peka(f, p, mal, k); MATMAL = { typ: 'apple', w: FIG.fig2varld([548, 505]), k }; break; }
    case '43': [f, p] = vinka(f, p, t - M('43') - 0.15, 2.2); f = L.blanda(f, 'jatteglad', 0.5); break;
  }
  // matar djuret (rad 17, 22, 27): lutar sig mot kärran och tar maten, går fram och håller fram den mot djurets mun
  const m = MATA[djur];
  if (m && t > S(m) - 0.1 && t < slut(m)) {
    const a = S(m), D = DJ[djur], ta = bump(a + 0.05, a + 0.5, t, 0.15), hall = bump(a + 0.45, a + 2.65, t, 0.25);
    p.luta = (p.luta || 0) - 4 * ta; blick(-12, 7, ta);
    const mun = D.varld([D.MUN[0], D.MUN[1] + 40 * mjuk((t - a - 1.15) / 0.4)]);
    [f, p] = peka(f, p, tillRigg(mun, pos), hall);
    const typ = { ko: 'ho', gris: 'apple', lamm: 'morot' }[djur];
    if (t > a + 0.35) MATMAL = { typ, w: hall > 0.05 ? handPos(f, p) : null, mun, k: hall, a };
  }
  if (g) { const [, ps] = L.steg(g.fas, 0.9 * g.k, g.dir * g.k); p = { ...p, ...ps, armar: p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, g.k)) }; blick(6 * g.dir, 2, g.k); }
  return [renaOgon(BL, f, t), p];
}
// maten i tassen: syns från greppet, blir mindre på varje tugg (nom 1,4 och 2,0 s in), borta när djuret tuggat klart
function matenITassen(t) {
  for (const k of Object.values(IHAND)) gom(k);
  if (!MATMAL || !MATMAL.w) return;
  const K = IHAND[MATMAL.typ], a = MATMAL.a ?? S('38');
  const bett = MATMAL.a != null ? [[a + 1.45, 0.65], [a + 2.05, 0.35], [a + 2.5, 0]] : [[S('38') + 0.45, 0.6], [S('38') + 1.05, 0.25], [S('38') + 1.35, 0]];
  let sk = 1; for (const [b, v] of bett) if (t > b) sk = v;
  if (sk <= 0.01) return;
  const w = MATMAL.w, pop = 1 + 0.12 * bump(a + 0.35, a + 0.6, t, 0.08);
  K.m.visible = true; K.m.rotation.x = 0; K.m.position.set(w.x, w.y - K.h * sk * 0.5, w.z + 0.03); K.m.scale.setScalar(sk * pop);
}

// ---- en bildruta ----
const SIFF = Object.keys(DJUR);
function siffror(t) {
  let h = ''; const t1 = slut('35') - 0.2;
  SIFF.forEach((n, i) => { const t0 = RAKNA[i]; if (t < t0 - 0.4 || t > t1 + 0.4) return;
    const D = ALL[n], p = v3(D.k.m.position.x, SIDA + D.h + 0.09, D.k.m.position.z), [x, y] = skarm(p),
      y2 = skarm(p.clone().add(v3(0, 0.07, 0)))[1];
    h += klistermarke(t, { x, y, d: Math.max(80, Math.abs(y - y2)), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3, 5][i] }); });
  return h;
}
const GLIMTAR = [[LAD_KLAR - 0.4, () => v3(LAD[0], SIDA + LAD[2] * 0.55, LAD[1] + 0.02), 120], [KARR_KLAR - 0.4, () => U.KARRA.m.getWorldPosition(v3()).add(v3(0, 0.1, 0)), 80],
  [S('40') + 0.1, () => v3(LAD[0], SIDA + LAD[2] * 0.6, LAD[1] + 0.02), 120]];

async function bildruta(t) {
  FALL.parm(t);
  // uppslaget och sidvändningen
  const r = rad(t), vr = r.st.vand ? r : null, ny = r.st.upp;
  const riding = !!vr && t >= vr.s + VAND0, th = riding ? TH_MAX * (0.5 - 0.5 * Math.cos(PI * k01((t - vr.s - VAND0) / VANDD))) : 0;
  F = { visad: vr && !riding ? ny - 1 : ny, riding, gammal: vr ? ny - 1 : 0, ny, th };
  BLAD.visible = riding && th < TH_MAX - 0.01; BLAD.rotation.x = -th;
  for (const m of BLADMAT) m.opacity = 1 - mjuk((th - TH_TONA) / (TH_MAX - TH_TONA - 0.05));
  // kullarna (gemensamma): de riktiga står, kopian åker med bladet
  U.BAK.forEach((k, i) => { const e = FALL.e(k, t); placera(k, F.riding ? F.ny : F.visad, k.x, k.y, k.z, true, e);
    if (F.riding) placera(BAK2[i], F.gammal, k.x, k.y, k.z, true, 1); else gom(BAK2[i]); });
  // korten på uppslagen
  for (const [u, ks] of Object.entries(U.UPP)) {
    const sida = +u;
    ks.forEach((k, j) => {
      let e = sida === 1 ? (k === LADUGARD ? 1 : FALL.e(k, t)) : sida === 6 ? FALL.e(k, t, 1) : 1, syns = true;
      if (k === LADUGARD) syns = t >= LAD_KLAR - 0.05;
      // gissningen: saken djuret gömmer sig bakom vickar på varje ljud
      if (HOR[sida] && j === SAK[sida]) { const a = S(HOR[sida]), ts = RR[HOR[sida]].ljud.map(([, o]) => a + o); k.m.rotation.z = ts.reduce((s, b) => s + 0.045 * bump(b, b + 1.1, t, 0.15) * Math.sin((t - b) * 9), 0); }   // lugn vickning (22 rad/s flimrade)
      placera(k, sida, k.x, k.y, k.z, syns, e);
    });
    for (const m of ks.plattor || []) placera(m.__k ??= plattKort(m), sida);
  }
  // djuren på sina uppslag
  for (const [n, D] of Object.entries(DJ)) {
    const l = spelDjur(n, t);
    if (l.syns) { D.rita(l.st); placera(D.k, DJUR[n].upp, l.x, D.k.y + l.y, l.z, true); }
    else gom(D.k);
  }
  // kycklingarna: följer hönan ut, pickar när hon pickar; på uppslag 6 runt hönan
  const hl = t => spelDjur('hona', t);
  U.KYCKLINGAR.forEach((k, i) => {
    const t0 = S('31') + 0.7 + 0.13 * i, l = hl(t - 0.35 - 0.12 * i);
    if (t < t0 || !l.syns) return gom(k);
    const lp = hl(t - 0.38 - 0.12 * i), mv = l.syns && lp.syns ? Math.hypot(l.x - lp.x, l.z - lp.z) > 0.0004 : false;
    const y = mv ? 0.009 * Math.abs(Math.sin((t + i) * 12)) : 0;
    k.m.rotation.z = (t > S('33') + 1.0 && t < S('34')) ? -0.25 * Math.max(0, Math.sin((t - S('33')) * 5 + i * 1.3)) ** 6 * (k.m.scale.x < 0 ? -1 : 1) : 0;
    placera(k, 5, l.x + KYCK[i][0], k.y + y, l.z + KYCK[i][1], true);
  });
  U.KYCK6.forEach((k, i) => { k.m.rotation.z = -0.22 * Math.max(0, Math.sin(t * 1.3 + i * 2.1)) ** 8 * (k.m.scale.x < 0 ? -1 : 1); placera(k, 6, k.x, k.y, k.z, true, FALL.e(k, t, 1)); });
  // kornen och ägget
  const ks = mjuk((t - S('32') - 1.35) / 0.5); KORN.m.scale.set(0.3 + 0.7 * ks, 0.3 + 0.7 * ks, 1); placera(KORN, 5, KORN.x, KORN.y, KORN.z, t > S('32') + 1.35);
  { const p34 = S('34') + 1.2, s = t > p34 ? reser((t - p34) / 0.35) : 0; AGG.m.scale.setScalar(Math.max(0.01, s)); placera(AGG, 5, HK[0] + 0.01, AGG.y ?? SIDA, HK[1] + 0.01, t > p34); }
  // uppslag 6: alla fyra djuren
  SIFF.forEach((n, i) => { const D = ALL[n], g = gardDjur(n, i, t); D.rita(g.st); placera(D.k, 6, D.k.x, D.k.y + g.y, D.k.z, true, FALL.e(D.k, t, 1)); });

  // leoparden och kärran
  const [lx, lz, gk, dir, fas] = vag(t), [bx, bz] = vag(t, false), off = KOFF(t);
  const ute = Math.abs(lx) > 1.55 || t < S('07');
  leo.position.set(lx, FIG.y, lz); vik(FIG, FALL.e(FIG, t, 1)); leo.position.y += leoHopp(t); leo.visible = !ute;
  if (leo.visible) { const [f, p] = leoparden(t, leo.position, gk > 0.01 ? { k: gk, dir, fas } : 0); L.rita(G, f, p); await FIG.textur(t); }
  else MATMAL = null;
  const kx = bx + off[0], kz = bz + off[1], karrSyns = t >= KARR_KLAR - 0.05 && Math.abs(kx) < 1.55;
  const skak = bump(S('32') + 0.95, S('32') + 1.9, t, 0.2) * Math.sin((t - S('32')) * 8);   // lugn gungning, 20 rad/s flimrade (Sanna "skottkärra flickering")
  const spegel = t > S('v5') + 1 ? -1 : 1; U.KARRA.m.scale.x = spegel;   // uppslag 6: kärran till höger om leoparden, handtagen mot henne
  U.KARRA.m.rotation.z = 0.08 * skak; U.KARRA.m.position.set(kx, U.KARRA.y, kz);   // kritan ritar på kärrans plats även innan den syns
  if (karrSyns) sta(U.KARRA, kx, U.KARRA.y, kz, FALL.e(U.KARRA, t, 1)); else gom(U.KARRA);
  // maten i kärran: poppar upp när kärran fylls, tas en i taget
  const lada = new Set(r.st.lada ?? [0, 1, 2, 3, 4]);
  for (const [id, ix] of Object.entries(TA)) if (r.id === id && t > S(id) + (id === '38' ? 0.2 : 0.35)) ix.forEach(i => lada.delete(i));
  U.ILADAN.forEach(({ k, dx, dy }, i) => {
    const s = reser((t - KARR_KLAR - 0.02 * i) / 0.35);
    if (!karrSyns || !lada.has(i) || s <= 0.01 || t > STANG + 0.4) return gom(k);
    k.m.scale.setScalar(s); sta(k, kx + spegel * dx, SIDA + dy + 0.004 * skak * (i % 2 ? 1 : -1), kz - 0.006, 1);
  });
  matenITassen(t);

  // kameran, kritan, siffrorna, glimtarna
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + siffror(t);
  for (const [t0, p, rr] of GLIMTAR) ov += glimt(t, t0, p(), rr);
  RAKNA.forEach((t0, i) => { const D = ALL[SIFF[i]]; ov += glimt(t, t0, v3(D.k.m.position.x, SIDA + D.h * 0.7, D.k.m.position.z), 70, 4, 30); });
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: radernas vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(PARM[1]); scen.updateMatrixWorld(true);
const KAM = kamera(cam, U.VY, { fovGlid: true, blur: n => /nara/.test(n) ? 0.008 : /halv|djur|mata|gom|leo6|hej|karra/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
const GLID = { '03': [0, 1.6], '12': [0.1, 1.0], '17': [0, 0.8], '22': [0, 0.8], '27': [0, 0.8], '33': [0, 0.8], '36': [0, 1.2], '39': [0, 1.0], '16': [0, 0.8] };
let forra = '';
const G0 = v3(0, SIDA, 0);
for (const r of RAD) {
  const namn = r.st.vy, key = namn + ':' + r.st.upp;
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'in'); forra = 'in:1'; continue; }
  if (r.id === '02') continue;
  if (r.id === '44') { KAM.slutet(r.s, U.insida); continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, G0); else vy(r.s, namn, G0);
}

// ---- ljudet ----
const VOL = f => /(glitter|glimt)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /(pop|swoosh|landa-mjuk)/.test(f) ? 0.7 : /spinn/.test(f) ? 1.1 : 1.0;
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT });
