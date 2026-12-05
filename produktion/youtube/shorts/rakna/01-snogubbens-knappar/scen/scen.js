// Räkna-short 01 Snögubbens knappar (manus.md): en kort film i Kritans bok, liggande 1920 × 1080 (Sanna 5/12: "should not be short standing up format").
// Vinteruppslaget som 072 (snö på kullarna, frostad himmel, solen med ansikte), snögubben ur rekvisitan utan sina kolknappar,
// fem svarta knappar (stenar) i kod som kritan ritar, armar av kvisten, en gran och ett träd med en fågel, kaninen (v2-riggen med 039:s pannband) som hoppar, tappar en knapp och sätter tillbaka den.
// Ingen kritiris, inget prenumerera-kort: sista bilden är samma som den första, så att Shorten går runt.
//   bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/youtube/shorts/rakna/01-snogubbens-knappar/scen [--snabb | tider …]
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, kl, k01, lerp, mjuk, bump, v3, rader, scenen, bild, ruta, bredare, mark, kortmotor, vik, stall, PARM, fallning, figurKort,
  renaOgon, vink, kritan, ljuset, djupskarpa, djup, kamera, starta, mat, dataUrl } from '/produktion/three-rum/popupbok/uppslag.js';
import { kulleSno, frost, granSno } from '/avsnitt/064-vintern-i-boken/kod/vinter.js';
import { kaltTrad, sittplats, W as TW, H as TH } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';

const RD = rader(await import('./rader.mjs')), { RAD, S, LN, MAL, DURATION, rad, ROSTMAPP, MATTA, ORD, RITA, HOPP: HO, GISS, SOK, DAR, KLAPP } = RD;
const SC = scenen(), { scen, cam } = SC;
cam.near = 0.1; cam.updateProjectionMatrix();

// ---- bilderna ----
const P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/';
const [GUBBE_I, FLINGA_I, HIMMEL_I, MOLN1_I, MOLN2_I, KBAK_I, KFRAM_I, SOL_I, DRIVA_I, GRAN_I, KVIST_I] = await Promise.all([RQ + 'snogubbe/cut/snogubbe.png', RQ + 'snoflinga/cut/snoflinga.png',
  P + 'himmel.png', P + 'moln-stor.png', P + 'moln-liten.png', P + 'kulle-bak.png', P + 'kulle-fram.png', P + 'sol-bok.png', '/assets/bakgrunder/julskogen-saker/snodriva.png',
  '/assets/bakgrunder/skogen-gron-saker/gran.png', RQ + 'kvist/cut/kvist.png'].map(bild));

// ---- boken och uppslaget (som 072: BOK 1,7, snö på kullarna, frostad himmel, solen med ansikte) ----
const BOK = 1.7;
skrivbord(scen);
const { insida, satt } = await skapaBok(scen, { farg: '#3F7FC4', figur: trim(FLINGA_I), doodles: true, oppna: PARM, storlek: BOK });
const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['40,50,70', 0.36, 0.14], mjuk: true });
const snoKulle = i => { const c = kulleSno(i, 1), x = c.getContext('2d'); x.globalCompositeOperation = 'destination-in'; x.drawImage(i, 0, 0); return tex(trim(c)); };
const BAK = [kort(bredare(snoKulle(KBAK_I), 6.2), 0.66, 0, -0.62), kort(bredare(snoKulle(KFRAM_I), 8.2), 0.49, 0.05, -0.49)];
BAK.forEach(k => { k.m.receiveShadow = false; });
{ const sky = frost(HIMMEL_I), x = sky.getContext('2d'); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.35; x.fillStyle = '#F2F6FA'; x.fillRect(0, 0, sky.width, sky.height);
  pa(bredare(tex(trim(sky)), 1.8), 2.40, 0, 1.21, 0.004, 4.6); }
// molnen på fasta platser, fria från varandra, solen och klistermärkets plats ovanför snögubben; gungar bara lugnt
const MOLNEN = [[MOLN1_I, 0.20, -0.78, 1.02], [MOLN2_I, 0.14, 0.86, 0.86]].map(([i, h, x, y], n) => ({ m: pa(tex(trim(i)), h, x, y, 0.016 + n * 0.008), x, i: n }));
// solen (popupbok/bilder/sol-bok.png) med ansiktet i kod som 072, högt upp till höger, inte bakom figurerna
const SOLEN = (() => { const c = duk(SOL_I.width, SOL_I.height), su = c.getContext('2d'); su.drawImage(SOL_I, 0, 0);
  su.fillStyle = '#563923'; for (const x of [420, 604]) { su.beginPath(); su.ellipse(x, 462, 15, 21, 0, 0, 7); su.fill(); su.fillStyle = '#fff'; su.beginPath(); su.arc(x - 4, 456, 5, 0, 7); su.fill(); su.fillStyle = '#563923'; }
  su.strokeStyle = '#754B24'; su.lineWidth = 10; su.lineCap = 'round'; su.beginPath(); su.arc(512, 498, 45, 0.15 * Math.PI, 0.85 * Math.PI); su.stroke();
  return pa(tex(trim(c)), 0.26, 0.48, 1.12, 0.012); })();
platt(tex(mark('#F2F6FB', '#FFFFFF', '#D6E2EF')), 3.9, 0, 0.03, 2.26, SIDA + 0.0004);   // snön: blåaktigt benvit, så att de vita kanterna syns
const DRIVA_T = tex(trim(DRIVA_I));
const DRIVOR = [[0.14, -0.86, -0.18, true], [0.12, 1.02, -0.06, false]].map(([h, x, z, sp]) => { const k = kort(DRIVA_T, h, x, z); if (sp) k.m.scale.x = -1; return k; });
// träden i bakgrunden (Sanna 5/12 "add some tree in bg"): 064:s snöiga gran till vänster och det kala, snöiga trädet till höger, inte bakom snögubben eller snöhögen
const GRANEN = kort(tex(trim(granSno(GRAN_I, 1, 0.48))), 0.58, -0.47, -0.42);
const TR = { x: 0.60, z: -0.36, h: 0.62 }, TRADET = kort(tex(kaltTrad({ sno: 1 })), TR.h, TR.x, TR.z, { vaj: 1 }), TS = TR.h / TH;   // otrimmat, så att sittplats() stämmer
const tradLokal = p => v3((p.x - TW / 2) * TS, (TH - p.y) * TS, 0.004);
// en liten blå fågel (043:s fagel.js) på trädets låga gren (Sanna 5/12 "maybe a little bird"): blinkar, piper ibland, studsar när knapparna firas
const FB = { x: -150, y: -330, w: 1100, h: 1050 }, FARGER = ['bla', 'rod', 'gul'];
const FAGEL_URL = Object.fromEntries(await Promise.all(FARGER.map(async f => [f, await dataUrl(`${RQ}smafaglar/cut/fagel-kropp-${f}-kod.png`)])));
function nyFagel(f, hojd, far) { const FE = hojd / 689, c = duk(440, 420), T = tex(c), g = new THREE.PlaneGeometry(FB.w * FE, FB.h * FE);
  g.translate((FB.x + FB.w / 2 - 400) * FE, (689 - (FB.y + FB.h / 2)) * FE, 0);   // origo i fötterna
  const m = new THREE.Mesh(g, mat(T, { alphaTest: 0.5, side: THREE.DoubleSide })); m.customDepthMaterial = djup(T);
  far.add(m); return { f, c, T, m, nyckel: '', img: new Image() }; }
async function ritaFagel(F, o) {   // ritar om bara när läget ändras
  const q = { flax: +o.flax.toFixed(2), oppen: +o.oppen.toFixed(2), blink: +o.blink.toFixed(1), t: o.flax > 0.9 ? +o.t.toFixed(3) : 0 }, n = JSON.stringify(q);
  if (n === F.nyckel) return; F.nyckel = n;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FB.x} ${FB.y} ${FB.w} ${FB.h}" width="440" height="420">${window.fagelSvg(F.f, { ...q, href: FAGEL_URL[F.f] })}</svg>`;
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); F.img.src = url; await F.img.decode(); URL.revokeObjectURL(url);
  const x = F.c.getContext('2d'); x.clearRect(0, 0, 440, 420); x.drawImage(F.img, 0, 0, 440, 420); F.T.needsUpdate = true;
}
const FAGEL = nyFagel('bla', 0.06, TRADET.m); FAGEL.m.castShadow = true;
// fem fåglar flyger förbi på "Hej då" (Sanna 5/12 "such as 5 birds flying"): femman, temat, en gång till. I en lös plog från höger till vänster,
// ovanför snögubben och kaninen, långsamt nog att räkna; alla fem syns samtidigt en stund. Ingen skugga på himlen.
const FLOCK = ['rod', 'gul', 'bla', 'rod', 'gul'].map(f => nyFagel(f, 0.06, scen));
const FLOCK_PLATS = [[0, 0], [0.09, 0.045], [0.09, -0.04], [0.18, 0.085], [0.18, -0.075]];   // [bakåt, upp] i plogen

// ---- snögubben: ett kort ur rekvisitans bild, kolknapparna bortmålade på en kopia (rekvisitan ändras inte) ----
// laga: klonar en snöfläck (dx, dy) bort över (cx, cy) med mjuk rund kant
function laga(x, src, cx, cy, r, dx, dy) {
  const n = 2 * r + 12, p = duk(n, n), q = p.getContext('2d'); q.drawImage(src, cx + dx - n / 2, cy + dy - n / 2, n, n, 0, 0, n, n);
  const g = q.createRadialGradient(n / 2, n / 2, r * 0.72, n / 2, n / 2, r + 4); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)');
  q.globalCompositeOperation = 'destination-in'; q.fillStyle = g; q.fillRect(0, 0, n, n); x.drawImage(p, cx - n / 2, cy - n / 2);
}
const GUBBE_C = duk(GUBBE_I.width, GUBBE_I.height);
{ const x = GUBBE_C.getContext('2d'); x.drawImage(GUBBE_I, 0, 0); for (const [bx, by] of [[513, 638], [513, 720], [512, 800]]) laga(x, GUBBE_I, bx, by, 28, -100, 0); }
// blinkar: samma bild med ögonen bortmålade och två stängda ögonbågar
const GUBBE_BL = duk(GUBBE_I.width, GUBBE_I.height);
{ const x = GUBBE_BL.getContext('2d'); x.drawImage(GUBBE_C, 0, 0); for (const [ex, ey] of [[424, 286], [602, 282]]) laga(x, GUBBE_C, ex, ey, 27, 0, -72);
  x.strokeStyle = '#26262A'; x.lineWidth = 11; x.lineCap = 'round'; for (const [ex, ey] of [[424, 284], [602, 280]]) { x.beginPath(); x.arc(ex, ey - 12, 22, 0.2 * Math.PI, 0.8 * Math.PI); x.stroke(); } }
const GX = -0.14, GZ = 0.06, GH = 0.46;
const R_G = ruta(GUBBE_I), E_G = GH / R_G.h, G_TEX = tex(trim(GUBBE_C)), G_TEX_BL = tex(trim(GUBBE_BL));
const GUBBE = kort(G_TEX, GH, GX, GZ);
const gubbLokal = (px, py) => v3((px - (R_G.ox + R_G.w / 2)) * E_G, (R_G.oy + R_G.h - py) * E_G, 0.003);   // snogubbe.png:s px → kortets egna koordinater

// ---- knapparna: fem svarta stenar (Sanna 5/12 "stones should be black"), kritkorn, en ljus glans och vit kant, ritade i kod ----
const KN = { n: 200, r: 80, x: 511, y: [626, 730, 834, 938, 1042], d: 80 };   // canvasen; i snögubbens bild: diameter 80 px, en jämn rad (3 på mellanbollen, 2 på den stora)
const KNAPP_C = (() => { const { n: N, r: R } = KN, c = duk(N, N), x = c.getContext('2d'), m = N / 2;
  x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(m, m, R + 9, 0, 7); x.fill();   // vit kant
  const k = duk(N, N); kritYta(k.getContext('2d'), N, N, '#2E2F36', '#4A4C56', '#18191E', 3);
  x.save(); x.beginPath(); x.arc(m, m, R, 0, 7); x.clip(); x.drawImage(k, 0, 0);
  const g = x.createRadialGradient(m - 26, m - 30, 4, m, m, R); g.addColorStop(0, 'rgba(205,215,230,0.55)'); g.addColorStop(0.5, 'rgba(255,255,255,0)');
  g.addColorStop(0.84, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.45)'); x.fillStyle = g; x.fillRect(0, 0, N, N);   // glans uppe till vänster, mörkare kant
  x.restore(); return c; })();
const KN_R = ruta(KNAPP_C), KN_TEX = tex(trim(KNAPP_C)), KN_E = KN.d / (2 * KN.r) * E_G;   // canvasens px → världen
const KN_GEO = new THREE.PlaneGeometry(KN_R.w * KN_E, KN_R.h * KN_E), RR = (KN.r + 9) * KN_E;   // RR: knappens radie med kanten (världen)
// MeshBasic: samma ljushet som kritans ifyllda bild i #ov, så att bytet inte syns
const knappMat = () => new THREE.MeshBasicMaterial({ map: KN_TEX, alphaTest: 0.5, alphaToCoverage: true });
const KNAPPAR = KN.y.map(y => { const m = new THREE.Mesh(KN_GEO, knappMat()); m.customDepthMaterial = djup(KN_TEX); m.position.copy(gubbLokal(KN.x, y)); m.userData.p = m.position.clone(); m.visible = false; GUBBE.m.add(m); return m; });
// armarna (Sanna 5/12 "add arms to snowman"): rekvisitans kvist (som 064), en på var sida om mellanbollen, snett uppåt, roten bakom bollen
const KVIST_T = tex(trim(KVIST_I)), ARM_L = 0.12, ARM_H = ARM_L * KVIST_T.image.height / KVIST_T.image.width;
const ARM_GEO = new THREE.PlaneGeometry(ARM_L, ARM_H); ARM_GEO.translate(ARM_L * (0.5 - 0.03), ARM_H * (0.55 - 0.5), 0);   // origo i roten (064: ox 0,03, oy 0,55)
const ARMAR = [[388, 712, -0.38, -1], [636, 712, 0.38, 1]].map(([px, py, rz, sx]) => { const m = new THREE.Mesh(ARM_GEO, mat(KVIST_T, { alphaTest: 0.5, side: THREE.DoubleSide }));
  m.customDepthMaterial = djup(KVIST_T); m.castShadow = true; m.position.copy(gubbLokal(px, py)).setZ(-0.004); m.rotation.z = rz; m.scale.x = sx; GUBBE.m.add(m); return m; });
const LOS = new THREE.Mesh(KN_GEO, knappMat()); LOS.customDepthMaterial = djup(KN_TEX); LOS.castShadow = true; LOS.visible = false; scen.add(LOS);   // den som ploppar av

// ---- kaninen: v2-riggen på ett kort, med 039:s pannband (som 072) ----
const FH = 0.34, L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER || 947, TOPP = 31, G = L.figur(512, FOT, 1, $('figurer'));
G.querySelector('.mage').insertAdjacentHTML('afterend', '<image href="/avsnitt/039-kaninen-aker-pulka/klader-lager/pannband.png" width="1024" height="1024"/>');
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: FH }), { m: kanin, BL, fig2varld } = FIG, E = FIG.ENHET, Y0 = FIG.y;
L.rita(G, L.NEUTRAL, L.POSE0);
ljuset(scen, { himmel: ['#F4F8FF', '#C8D2DC', 2.3], sol: ['#FFF6EA', 2.0], hojd: 4.4 });   // som 064/072
const DOF = djupskarpa(SC);

// ---- tiderna ----
const OPPNA = S('oppna') + 0.4, STANG = S('stang');
const RIT = [0, 1, 2, 3, 4].map(i => { const b = S('rita') + RITA.b0 + i * RITA.per, f0 = b + RITA.glid + RITA.ring; return { b, f0, f1: f0 + RITA.fyll, ord: MAL('rita', 2 + i) }; });
const ALLA5 = S('fem') + 0.3;
const SKUTT = HO.skutt.map(s => S('hopp') + s), PLOPP = S('hopp') + HO.plopp, LAND = S('hopp') + HO.land, RULL = S('hopp') + HO.rull, UPP = S('hopp') + HO.upp;
const RAKNA4 = ORD.fyra.map(o => MAL('fyra', 10) + o), ALLA4 = MAL('fyra', 11) + 0.3;
const SKIMMER = MAL('var', 12) + LN(12) + SOK.skimmer;
const d0 = S('dar'), GA1 = DAR.ga1.map(x => d0 + x), PLOCK = DAR.plock[1], PLOCK_A = d0 + DAR.plock[0], KONTAKT = PLOCK_A + 0.46 * PLOCK;
const GA2 = DAR.ga2.map(x => d0 + x), [SATT0, FLYG0, SITTER] = DAR.satt.map(x => d0 + x);
const FEM = MAL('fem2', 14) + ORD.fem, KLAPP0 = S('fem2') + KLAPP, BLINK = [FEM + 1.25, FEM + 2.45];
const FLYG_IN = S('hejda') - 0.6, FLYG_TID = 4.0, VINK = MAL('hejda', 15) - 0.1, MARKE_UT = S('hejda') + 0.6;   // femman går innan fåglarna når dess plats (Bokkollen 11)

// ---- kaninens platser och gång ----
const HEM = [0.17, 0.10], PLOCKPLATS = [0.47, 0.22], PLACERA = [0.04, 0.12];   // hemma: vänstra tassen nästan mot den stora bollen
const GA = [[GA1[0], GA1[1], HEM, PLOCKPLATS], [GA2[0], GA2[1], PLOCKPLATS, PLACERA]];
// stegen följer vägen (064): fasen ur hur långt kaninen har gått, jämnt antal steg
const gaM = (a, b, t) => { const u = k01((t - a) / (b - a)); return 0.15 * u + 0.85 * mjuk(u); };
const gaN = (f, g) => 2 * Math.max(2, Math.round(Math.hypot(g[0] - f[0], g[1] - f[1]) / 0.16));
function kaninPos(t) {
  let [x, z] = HEM, y = 0;
  for (const [a, b, f, g] of GA) { if (t >= b) [x, z] = g; else if (t >= a) { const m = gaM(a, b, t); x = lerp(f[0], g[0], m); z = lerp(f[1], g[1], m); } }
  for (const s of SKUTT) if (t > s && t < s + 0.4) y = 0.06 * Math.sin(Math.PI * (t - s) / 0.4);
  return [x, y, z];
}
const STEGTID = GA.flatMap(([a, b, f, g]) => { const n = gaN(f, g), ut = [];
  for (let k = 1, tt = a; k <= n; k++) { while (tt < b && n * gaM(a, b, tt) < k - 0.02) tt += 1 / 240; ut.push(tt); } return ut; });
function gang(f, p, t, [a, b, fr, ti]) {   // 064:s gång: stegklockan ur vägen, riktningsposen tonas in och ut, speglas aldrig
  const d = b - a, tl = t - a, kant = Math.min(tl, d - tl), rs = Math.abs(ti[0] - fr[0]) > 0.1 ? Math.sign(ti[0] - fr[0]) : 0;
  const [, gp] = L.steg(gaN(fr, ti) * gaM(a, b, t) / 2.4, mjuk((kant - 0.2) / 0.3), 0.8 * rs * mjuk((kant - 0.1) / 0.5));
  return [{ ...f, titt: [9 * rs * mjuk((kant + 0.2) / 0.3), 2] }, L.blandaPose(p, gp, mjuk((kant + 0.2) / 0.3))];
}

// ---- knappens väg: ploppar av, rullar framför kaninen, hoppar upp på snöhögen, tas, bärs och sätts tillbaka ----
GUBBE.m.updateMatrixWorld(true);
const SLOT = GUBBE.m.localToWorld(KNAPPAR[4].userData.p.clone());   // den nedersta knappens plats (snögubben står still efter öppningen)
let LIGG = null, HOG = null;   // LIGG: knappen på snöhögen, där vänstra tassen når i upplockningen (räknas en gång ur riggen); HOG: snöhögens kort
const handFig = n => { const armar = [...G.querySelectorAll(':scope > g > .arm-' + n)], arm = armar.find(e => e.getAttribute('opacity') !== '0') || armar[0];
  const M = DOMMatrix.fromMatrix($('kort').getScreenCTM()).inverse().multiply(DOMMatrix.fromMatrix(arm.getScreenCTM())), q = M.transformPoint(new DOMPoint(...L.HAND[n])); return [q.x, q.y]; };
const handV = n => fig2varld(handFig(n), kanin.position).add(v3(0, 0, 0.006));
const varv = r => r - 2 * Math.PI * Math.round(r / (2 * Math.PI));
function knappen(t) {   // { p, rz } eller null
  if (t < PLOPP || t >= SITTER || t >= STANG) return null;
  const S0 = SLOT, X1 = GX + 0.06, ZR = LIGG.z, YG = SIDA + RR * 0.97, X2 = LIGG.x - 0.065;
  const rull = x => -(x - X1) / RR;
  if (t < LAND) { const u = (t - PLOPP) / (LAND - PLOPP);
    return { p: v3(lerp(S0.x, X1, u), lerp(S0.y, YG, u * u) + 0.05 * Math.sin(Math.PI * u) * (1 - u), lerp(S0.z, ZR, mjuk(u))), rz: -1.2 * u }; }
  if (t < RULL) { const u = (t - LAND) / (RULL - LAND), x = lerp(X1, X2, u * (1.6 - 0.6 * u));
    return { p: v3(x, YG + 0.012 * Math.sin(Math.PI * k01((t - LAND) / 0.22)), ZR), rz: -1.2 + rull(x) }; }
  const rEnd = -1.2 + rull(X2) - (LIGG.x - X2) / RR;
  if (t < UPP) { const u = (t - RULL) / (UPP - RULL);
    return { p: v3(lerp(X2, LIGG.x, u), lerp(YG, LIGG.y, mjuk(u)) + 0.035 * Math.sin(Math.PI * u), ZR), rz: -1.2 + rull(X2) - u * (LIGG.x - X2) / RR }; }
  const vila = rEnd + 0.18 * Math.exp(-(t - UPP) * 5) * Math.sin((t - UPP) * 18);   // gungar till ro på högen
  if (t < KONTAKT) return { p: LIGG.clone(), rz: vila };
  const hand = handV('l').add(v3(0, 0, 0.006)), rz = lerp(vila, rEnd - varv(rEnd), mjuk((t - KONTAKT) / 0.5));   // hålen rätas upp i tassen
  if (t < FLYG0) return { p: LIGG.clone().lerp(hand, mjuk((t - KONTAKT) / 0.25)), rz };
  const u = (t - FLYG0) / (SITTER - FLYG0), e = mjuk(u);   // från tassen till sin plats, i en låg båge framför allt
  return { p: hand.lerp(SLOT, e).add(v3(0, 0.015 * Math.sin(Math.PI * u), 0.03 * Math.sin(Math.PI * u))), rz: lerp(rz, 0, e) };
}

// ---- kaninens rörelser per rad ----
const FORVANAD = (B, titt) => ({ ...B('forvanad'), ogonS: [1.38, 1.32], brynY: [-16, -16], mun: [12, 16, 0, 466], titt });
function kaninen(t) {
  const r = rad(t), tl = t - r.s, id = r.id, B = n => L.blanda('neutral', n, 1), kp = kaninPos(t);
  const rigg = w => [512 + (w.x - kp[0]) / E, FOT - (w.y - SIDA - kp[1]) / E];   // en punkt i världen → riggens px
  const blick = w => { const [x, y] = rigg(w); return [kl(-12, 12, (x - 512) / 25), kl(-6, 12, (y - 430) / 25)]; };
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  const mage = v3(GX, SIDA + 0.15, GZ);
  switch (id) {
    case 'inga': { f = L.blanda({ ...B('nyfiken'), titt: blick(mage) }, 'ledsen', 0.3 * mjuk((tl - 0.3) / 0.4)); p.rikt = -0.3 * mjuk(tl / 0.35);
      const k = bump(0.25, r.d - 0.2, tl, 0.35); if (k > 0) [f, p] = L.ARMROR.peka(f, p, rigg(mage), k); break; }   // pekar med vänster arm (aldrig båda)
    case 'rita': { const i = kl(0, 4, Math.floor((t - RIT[0].b) / RITA.per)), w = SLOT.clone(); w.y = GUBBE.m.localToWorld(KNAPPAR[i].userData.p.clone()).y;
      f = { ...B('nyfiken'), titt: blick(w) }; p.rikt = -0.3; f = L.blanda(f, 'kawaii', 0.5 * bump(RIT[i].ord, RIT[i].ord + 0.8, t, 0.2)); break; }
    case 'fem': f = L.blanda({ ...B('nyfiken'), titt: blick(mage) }, 'jatteglad', mjuk((t - ALLA5) / 0.3)); p.rikt = -0.2; break;
    case 'hopp': { f = B('jatteglad'); f.titt = [0, 0];
      const ld = bump(SKUTT[0] - 0.42, SKUTT[0] + 0.02, t, 0.15); p = L.blandaPose(p, 'huka', 0.75 * ld); p.armar = [p.armar[0] - 16 * ld, p.armar[1] - 16 * ld];   // laddar: knäna, armarna bakåt
      const ov = mjuk((t - PLOPP - 0.05) / 0.25), K = knappen(t) || { p: LIGG };
      if (ov > 0) { f = L.blanda(f, FORVANAD(B, blick(K.p)), ov); p.oron = [-10 * ov, 14 * ov]; p.upp = 0.3 * ov * (1 - mjuk((t - UPP - 0.4) / 0.6)); p.luta = 2 * ov; }
      break; }
    case 'hoppsan': { const k = mjuk((tl - 0.1) / 0.5); f = L.blanda(FORVANAD(B, blick(LIGG)), { ...B('nyfiken'), titt: blick(SLOT) }, k); p.rikt = -0.3 * k; p.luta = 3 * k; break; }
    case 'gissa': case 'fyra': f = { ...B('nyfiken'), titt: blick(mage) }; p.rikt = -0.3; if (id === 'fyra') f = L.blanda(f, 'jatteglad', mjuk((t - ALLA4) / 0.3)); break;
    case 'var': { const s = SKIMMER, tx = -12 * Math.cos(Math.PI * k01((tl - 0.3) / 1.6)), fynd = mjuk((t - s - 0.1) / 0.3);   // ser sig om: vänster, höger … där!
      f = { ...B('nyfiken'), titt: [tx, 2] }; p.rikt = 0.25 * tx / 12;
      if (fynd > 0) { f = L.blanda(f, FORVANAD(B, blick(LIGG)), fynd); p.rikt = lerp(p.rikt, 0.3, fynd); p.upp = 0.3 * fynd; } break; }
    case 'dar': { f = L.blanda(FORVANAD(B, blick(LIGG)), { ...B('jatteglad'), titt: blick(LIGG) }, mjuk(tl / 0.3)); p.rikt = 0.3 * (1 - mjuk((tl - 1.0) / 0.4));
      if (t > KONTAKT) f = { ...f, titt: blick(SLOT) };
      // sträcker sig mot snögubben med vänstra tassen och knappen (som 064:s SATT), lite upp: knappen går bara en tass lång bit
      const k = bump(SATT0, SITTER + 0.25, t, 0.3); if (k > 0) { p.rikt = lerp(p.rikt || 0, -0.7, k); p.bada = Math.max(p.bada || 0, k); p.armar = [p.armar[0] + 12 * k, p.armar[1]]; p.luta = (p.luta || 0) - 1.5 * k; f = { ...f, titt: blick(SLOT) }; }
      break; }
    case 'fem2': { f = L.blanda({ ...B('jatteglad'), titt: blick(SLOT) }, 'skrattar', mjuk((t - KLAPP0 - 2.3) / 0.3));
      if (t > KLAPP0 && t < KLAPP0 + 3) p = L.blandaPose(p, L.ROR.klappa(t - KLAPP0)[1], 1); break; }   // riggens klapp: händerna möts 1,0, 1,5 och 2,0 s in
    case 'hejda': [f, p] = vink(B('jatteglad'), p, t - VINK, r.d - (VINK - r.s) - 0.2, true); break;   // vinkar: armen framför kroppen (motorn)
  }
  // plockar upp knappen från snöhögen med vänstra tassen (riggens plockaUpp, böjposen HAND.golv)
  { const w = bump(PLOCK_A, PLOCK_A + PLOCK, t, 0.25); if (w > 0) { const [f1, p1] = L.ARMROR.plockaUpp(k01((t - PLOCK_A) / PLOCK) * PLOCK, PLOCK, { fri: [180, FOT, 0], hand: 0, boj: L.HAND.golv });
    f = L.blanda(f, f1, w); p = L.blandaPose(p, p1, w); } }
  { const w = GA.find(([a, b]) => t > a - 0.2 && t < b + 0.2); if (w) [f, p] = gang(f, p, t, w); }   // riktiga steg
  for (const s of SKUTT) p = L.blandaPose(p, 'huka', bump(s - 0.25, s + 0.02, t, 0.12) + 0.6 * bump(s + 0.38, s + 0.6, t, 0.1));   // hukar före och efter varje skutt
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);   // andas
  return [renaOgon(BL, f, t), p];
}
// räcka (064): i upplockningen glider armen i ett stycke tills tassen ligger på knappen, högst 25 px från axeln
const rackK = tl => { const d = PLOCK, e = (a, b) => mjuk(k01((tl - a) / (b - a))); return e(0.26 * d, 0.46 * d) * (1 - e(0.58 * d, 0.9 * d)); };
function racka(t) { if (!LIGG) return; const r = rackK(t - PLOCK_A); if (r <= 0 || t > PLOCK_A + PLOCK) return;
  const mal = [512 + (LIGG.x - kanin.position.x) / E, FOT - (LIGG.y - kanin.position.y) / E], h = handFig('l'), lang = Math.hypot(mal[0] - h[0], mal[1] - h[1]);
  const k = Math.min(1, 25 / Math.max(lang, 1e-6)), dx = (mal[0] - h[0]) * r * k, dy = (mal[1] - h[1]) * r * k;
  G.querySelectorAll(':scope > g > .arm-l').forEach(e => e.setAttribute('transform', `translate(${dx.toFixed(1)} ${dy.toFixed(1)}) ${e.getAttribute('transform') || ''}`)); }
function stallKanin(t) { const [x, y, z] = kaninPos(t); FIG.y = Y0 + y; kanin.position.set(x, FIG.y, z); }

// ---- knappen på snöhögen: där vänstra tassen når när kaninen står på PLOCKPLATS och plockar (som 064:s stenar på drivan) ----
// Snöhögen är snödrivan, spegelvänd: den låga puckeln till vänster, där knappen landar. Högen ställs så att puckelns topp är under knappen.
{ LIGG = v3(PLOCKPLATS[0] - 0.15, SIDA + 0.08, PLOCKPLATS[1]);   // bara för blicken medan tassen mäts
  stallKanin(KONTAKT); const [f, p] = kaninen(KONTAKT); L.rita(G, f, p); scen.updateMatrixWorld(true);
  const h = handV('l'); LIGG = v3(h.x, h.y - 20 * E, PLOCKPLATS[1] + 0.024); }
{ const c = trim(DRIVA_I), x = c.getContext('2d'), a = x.getImageData(0, 0, c.width, c.height).data, kol = Math.round(c.width * 0.63);   // puckelns krön i bilden (före spegling)
  let topp = 0; while (topp < c.height && a[(topp * c.width + kol) * 4 + 3] < 128) topp++;
  const yta = (c.height - topp - 26) / c.height;   // färgytans topp (under den vita kanten), andel av höjden
  const hH = (LIGG.y - RR * 0.8 - SIDA) / yta, w = hH * c.width / c.height;
  HOG = kort(DRIVA_T, hH, LIGG.x + (0.63 - 0.5) * w, PLOCKPLATS[1] + 0.01); HOG.m.scale.x = -1; }

// ---- korten: upp när boken öppnas, ner när den stängs (det främsta först) ----
const FALL = fallning(satt, OPPNA, STANG, { ner: [0.3, 0.45], parm: [0.8, 1.3], slag: true });
FIG.z = HEM[1];
const ORDNING = FALL.upp([...BAK, GRANEN, TRADET, ...DRIVOR, GUBBE, HOG, FIG]);
FIG.z = PLACERA[1]; FALL.ner(ORDNING);

// ---- kritan ritar knapparna, en i taget uppifrån och ner. Kritan går från knapp till knapp (o.fran = förra spetsen) ----
{ const G0 = window.gnistor; window.gnistor = (cx, cy, R, t, n) => `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(0.55) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})">${G0(cx, cy, R / 0.55, t, n)}</g>`; }   // mindre gnistor (som 064): knapparna är små
const KR = kritan(cam), KNAPP_URL = KNAPP_C.toDataURL('image/png'), m0 = KN.n / 2, R0 = KN.r;
const RINGEN = [`M${m0} ${m0 - R0} A${R0} ${R0} 0 1 1 ${m0} ${m0 + R0} A${R0} ${R0} 0 1 1 ${m0} ${m0 - R0}`];   // bara ringen, inga små hål
const ruta30 = t => (Math.ceil(t * 30) + 0.5) / 30;   // mitt mellan två bildrutor (30 och 15 bilder/s): kritans byte syns aldrig i en ruta
RIT.forEach((R, i) => { const sista = i === 4, nasta = sista ? null : ruta30(RIT[i + 1].b);
  if (nasta) RIT[i + 1].in0 = nasta;
  const in0 = R.in0 ?? R.b - 0.2;
  const T = { in: [in0, R.b + RITA.glid], rit: [R.b + RITA.glid, R.f0], vanta: sista ? [R.f0 + 0.1, R.f0 + 0.7] : [nasta - 0.004, nasta - 0.003], ut: sista ? [S('fem') + 0.05, S('fem') + 0.75] : [nasta - 0.003, nasta - 0.002] };
  KR.teckning('knapp' + (i + 1), KNAPP_URL, RINGEN, KN_R, KNAPPAR[i], T, [R.f0, R.f1], [150, -40], { tona: 0.1, fran: i ? () => KR.RIT[i - 1].spets : [1760, 180] }); });

// ---- snöflingor, glesa (som 072) ----
const FLAKES = Array.from({ length: 16 }, (_, i) => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.0034, 6, 4), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.8 }));
  scen.add(f); return { f, x: -0.7 + (i * 0.317) % 1.5, z: -0.2 + (i * 0.179) % 0.6, fas: (i * 0.931) % 10 }; });

// ---- klistermärket 5 på "Fem!", snett ovanför snögubben ----
// siffrorna (Sanna 5/12 "include stickers with numbers too", "a theme of a number, such as 5 … repeat one other time"):
// ett litet märke 1–5 bredvid varje knapp på sitt räkneord (också 1–4 när Malin räknar om), och temats stora 5:a två gånger,
// på "Fem knappar!" (bredvid knapparna i närbilden) och på "Fem! Fem knappar!" (ovanför snögubben). Fyran får inget stort märke: femman är temat.
const KP = i => GUBBE.m.localToWorld(KNAPPAR[i].userData.p.clone()).add(v3(0, 0, 0.01));
const SMA = [...RIT.map((R, i) => [i, R.ord, S('hopp') - 0.2]), ...RAKNA4.map((w, i) => [i, w, S('var') - 0.2])];
const FEM1 = MAL('fem', 7);
function markeVid(t, q, h, o) { const [x, y] = KR.skarm(q), [, y2] = KR.skarm(q.clone().add(v3(0, h, 0))); return klistermarke(t, { x, y, d: Math.abs(y - y2), ritFran: -0.12, ...o }); }
function marke(t) { let h = '';
  for (const [i, w, ut] of SMA) if (t > w - 0.4 && t < ut) h += markeVid(t, KP(i).add(v3(-0.062, 0, 0)), 0.034, { t0: w, t1: ut, siffra: String(i + 1), tilt: i % 2 ? 5 : -5 });
  if (t > FEM1 - 0.4 && t < S('hopp') - 0.2) h += markeVid(t, KP(2).add(v3(0.072, -0.01, 0)), 0.085, { t0: FEM1, t1: S('hopp') - 0.2, siffra: '5', tilt: 6 });
  if (t > FEM - 0.4 && t < MARKE_UT) h += markeVid(t, v3(GX + 0.05, SIDA + GH + 0.15, GZ), 0.13, { t0: FEM, t1: MARKE_UT, siffra: '5', tilt: -6 });
  return h; }

// ---- en bildruta ----
const hopp = (t, a, s = 0.2) => 1 + s * bump(a, a + 0.5, t, 0.2);
async function bildruta(t) {
  FALL.parm(t);
  for (const k of ORDNING) if (k !== FIG) stall(k, FALL.e(k, t));
  MOLNEN.forEach(o => { o.m.position.x = o.x + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * o.i) + 2 * o.i); });
  // fågeln: sitter på den låga grenen, tittar mot snögubben, piper ibland, studsar och lyfter vingen när knapparna firas
  { const fest = [ALLA5, FEM, VINK].reduce((m, a) => Math.max(m, bump(a, a + 0.5, t, 0.12)), 0), pip = [3.2, 26.0, 37.6, ALLA5 + 0.1, FEM + 0.1].reduce((m, a) => Math.max(m, bump(a, a + 0.3, t, 0.08)), 0);
    FAGEL.m.position.copy(tradLokal(sittplats(0, 1))).add(v3(0, -0.006 + 0.02 * fest, 0)); const sk = 1 + 0.15 * fest; FAGEL.m.scale.set(-sk, sk, 1);
    await ritaFagel(FAGEL, { flax: 0.55 * fest, oppen: pip, blink: (t % 3.1) < 0.12 ? 1 : 0 }); }
  for (const [k, F] of FLOCK.entries()) { const q = t - FLYG_IN, [bak, upp] = FLOCK_PLATS[k];
    F.m.visible = q > 0 && q < FLYG_TID; if (!F.m.visible) continue;
    F.m.position.set(0.50 + bak - 0.30 * q, SIDA + 0.555 + upp + 0.012 * Math.sin(q * 5 + k * 1.7), -0.16 + 0.02 * k);
    F.m.scale.set(-1, 1, 1); F.m.rotation.z = 0.05 * Math.sin(q * 4 + k);
    await ritaFagel(F, { t: t + 0.13 * k, flax: 1, oppen: 0, blink: 0 }); }
  // snögubben blinkar
  GUBBE.m.material.map = BLINK.some(b => t > b && t < b + 0.18) ? G_TEX_BL : G_TEX;
  // knapparna: syns när kritan har fyllt i dem, studsar på sina ord, gungar svagt i gisspausen; den nedersta är borta medan den är lös
  KNAPPAR.forEach((m, i) => { m.visible = t >= RIT[i].f1 - 0.05 && !(i === 4 && t >= PLOPP && t < SITTER);
    let s = hopp(t, RIT[i].ord) * hopp(t, ALLA5 + 0.09 * i, 0.16);
    if (i < 4) s *= hopp(t, RAKNA4[i]) * hopp(t, ALLA4 + 0.08 * i, 0.16); else s *= hopp(t, FEM, 0.25) * hopp(t, SITTER - 0.05, 0.15);
    m.scale.setScalar(s); m.rotation.z = 0.07 * Math.sin(t * 2.1 + i * 1.3) * bump(S('gissa'), S('fyra'), t, 0.5); });
  // kaninen
  stallKanin(t); vik(FIG, FALL.e(FIG, t)); kanin.visible = t >= FIG.upp;
  { const [f, p] = kaninen(t); L.rita(G, f, p); racka(t); }
  { const K = knappen(t); LOS.visible = !!K; if (K) { LOS.position.copy(K.p); LOS.rotation.z = K.rz; LOS.scale.setScalar(hopp(t, SKIMMER, 0.18)); } }   // efter kaninen: knappen följer tassen i samma bildruta
  await FIG.textur(t);
  FLAKES.forEach(({ f: fl, x, z, fas }) => { const u = ((t + fas) % 10) / 10; fl.visible = t > OPPNA + 1.4 && t < STANG + 0.4; fl.position.set(x + 0.02 * Math.sin(t * 0.3 + fas), SIDA + (1 - u) * 0.95, z); fl.material.opacity = 0.7 * Math.min(1, u * 12, (1 - u) * 12); });
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  // #ov: kritan, glimtarna och klistermärket
  const kp = i => GUBBE.m.localToWorld(KNAPPAR[i].userData.p.clone()).add(v3(0, 0, 0.01));
  let ov = KR.rita(t);
  for (let i = 0; i < 5; i++) ov += KR.glimt(t, ALLA5 + 0.09 * i, kp(i), 45, 3);
  for (let i = 0; i < 4; i++) ov += KR.glimt(t, ALLA4 + 0.08 * i, kp(i), 45, 3);
  ov += KR.glimt(t, SKIMMER, LIGG.clone().add(v3(0, 0, 0.01)), 50, 4) + KR.glimt(t, FEM, kp(4), 50, 4) + marke(t);
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: liggande vyer (16:9), samma fov ----
const VY = {
  bord: () => [v3(0, 4.62, 1.28), v3(0, 0.15, 0.06), 32],                                      // den stängda pärmen uppifrån (första och sista bilden)
  halv: () => [v3(0.12, SIDA + 0.52, 1.62), v3(0.12, SIDA + 0.21, 0.06), 32],                     // snögubben, kaninen, snöhögen och träden
  nara: () => [v3(GX + 0.04, SIDA + 0.36, GZ + 0.92), v3(GX + 0.04, SIDA + 0.23, GZ), 32],         // hela snögubben, kaninen bredvid
  bred: () => [v3(0.12, SIDA + 0.52, 1.62), v3(0.12, SIDA + 0.21, 0.06), 32],                     // som halv: knappen rullar inom bilden
  hamta: () => [v3(0.56, SIDA + 0.42, 1.18), v3(0.56, SIDA + 0.20, 0.16), 32],                     // kaninen, snöhögen och trädet med fågeln
  hejda: () => [v3(-0.05, SIDA + 0.50, 1.40), v3(-0.05, SIDA + 0.28, 0.08), 32],                   // hej då: snögubben, kaninen och himlen där fåglarna flyger
};
satt(PARM[1]); scen.updateMatrixWorld(true);
const KAM = kamera(cam, VY, { blur: n => n === 'nara' ? 0.006 : n === 'bord' ? 0.002 : 0.0045 }), { vy, glid } = KAM;
const stilla = () => { const v = KAM.VYER.at(-1); v.till = v.fran; };
vy(0, 'bord'); stilla();
glid(S('oppna') + 0.6, 2.0, 'halv');
glid(S('rita'), 0.9, 'nara');
glid(S('hopp'), 0.5, 'halv');
glid(LAND, RULL - LAND + 0.5, 'bred');          // följer knappen som rullar
glid(S('gissa') + 0.05, 0.9, 'nara');
vy(S('var'), 'hamta');                           // ny plats: klipp
glid(GA2[0], GA2[1] - GA2[0] + 0.3, 'halv');    // följer kaninen tillbaka
glid(S('hejda'), 0.9, 'hejda');
glid(STANG, 2.3, 'bord'); stilla();             // upp till pärmen: samma läge som första bilden

// ---- ljudet: Malin och effekterna ur raderna, kritans ritljud, mattan, ett knarr per steg ----
const VOL = f => /kanin/.test(f) ? 1.2 : /(glimt|tindra)/.test(f) ? 0.7 : /prassel/.test(f) ? 0.9 : /(klapp|rull)/.test(f) ? 0.8 : 0.7;
const KNARR = STEGTID.map((t, i) => ({ t, fil: `assets/ljud/effekter/knarr-sno/knarr-sno-${i % 4 + 1}.m4a`, vol: 0.45 }));
window.PROV = { RIT, PLOPP, LAND, RULL, UPP, KONTAKT, FLYG0, SITTER, FEM, SKIMMER, GA, LIGG: LIGG.toArray(), SLOT: SLOT.toArray(), HOG: [HOG.m.position.x, HOG.h, HOG.z], DURATION };
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT, extra: KNARR });
