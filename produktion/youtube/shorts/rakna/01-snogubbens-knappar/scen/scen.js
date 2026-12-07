// Räkna-short 01 Snögubbens knappar (manus.md): en kort film i Kritans bok, liggande 1920 × 1080 (Sanna 5/12: "should not be short standing up format").
// Vinteruppslaget som 072 (snö på kullarna, frostad himmel, solen med ansikte), snögubben ur rekvisitan utan sina kolknappar,
// fem svarta knappar (stenar) i kod som kritan ritar, armar av kvisten, en gran och ett träd, kaninen (v2-riggen med 039:s pannband).
// Omgång 5 (Sanna 6/12): knapparna räknas en gång, sedan fågeln som är ensam, har ont i halsen, kritan ritar en pipa och familjen kommer.
// Omgång 6 (Sanna 6/12): Malin går igenom snögubben, kaninen kommer på knapparna och föreslår fem, fågeln kan inte pipa, kompisarna räknas.
// Omgång 7 (Sanna 6/12): lugnare tempo, kameran glider till sakerna (inga glimtar), vinden tar den femte knappen och fågeln kommer med den,
// fågeln tydligt ledsen (bryn, nick, piip), pipan i närbild med ljudbågar, två pip långt bort, mjuk landning, En–Fem, fem fåglar och fem knappar.
// Ingen kritiris, inget prenumerera-kort: sista bilden är samma som den första, så att Shorten går runt.
//   bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/youtube/shorts/rakna/01-snogubbens-knappar/scen [--snabb | tider …]
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, kl, k01, lerp, mjuk, bump, v3, rader, scenen, bild, ruta, bredare, mark, kortmotor, vik, stall, PARM, fallning, figurKort,
  renaOgon, vink, kritan, ljuset, djupskarpa, djup, kamera, starta, mat, dataUrl } from '/produktion/three-rum/popupbok/uppslag.js';
import { kulleSno, frost, granSno } from '/avsnitt/064-vintern-i-boken/kod/vinter.js';
import { kaltTrad, GRENAR, punkt, W as TW, H as TH } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';

const RD = rader(await import('./rader.mjs')), { RAD, S, LN, MAL, DURATION, rad, ROSTMAPP, MATTA, RITA, RAKNA, HAR, KLAR, SAK, HUR, VIN, FAG, LED, ROP, KRP, PIP, BLA, SVR, FLYG, FAM, FIR, KUL, HEJ2 } = RD;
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
const GRAN_T = tex(trim(granSno(GRAN_I, 1, 0.48))), GRANEN = kort(GRAN_T, 0.58, -0.47, -0.42);
// fler granar längre bak (Sanna 5/12 "more green trees to bg"): två grupper ute vid sidorna, framför den främre kullen (z −0,49), så att de syns hela, aldrig bakom snögubben, kaninen eller trädet med fåglarna
const GRANAR = [[0.46, -0.80, -0.46, -1], [0.34, -0.98, -0.40, 1], [0.50, 0.94, -0.46, -1], [0.36, 1.12, -0.40, 1]]
  .map(([h, x, z, sp]) => { const k = kort(GRAN_T, h, x, z); k.m.scale.x = sp; return k; });
const TR = { x: 0.60, z: -0.36, h: 0.62 }, TRADET = kort(tex(kaltTrad({ sno: 1 })), TR.h, TR.x, TR.z, { vaj: 1 }), TS = TR.h / TH;   // otrimmat, så att grenarnas punkter stämmer
const tradLokal = p => v3((p.x - TW / 2) * TS, (TH - p.y) * TS, 0.004);
// småfåglarna (043:s fagel.js), näbben åt höger i bilden: skala +1 tittar åt höger
const FB = { x: -150, y: -330, w: 1100, h: 1050 }, FARGER = ['bla', 'rod', 'gul'];
const FAGEL_URL = Object.fromEntries(await Promise.all(FARGER.map(async f => [f, await dataUrl(`${RQ}smafaglar/cut/fagel-kropp-${f}-kod.png`)])));
function nyFagel(f, hojd, far) { const FE = hojd / 689, c = duk(440, 420), T = tex(c), g = new THREE.PlaneGeometry(FB.w * FE, FB.h * FE);
  g.translate((FB.x + FB.w / 2 - 400) * FE, (689 - (FB.y + FB.h / 2)) * FE, 0);   // origo i fötterna
  const m = new THREE.Mesh(g, mat(T, { alphaTest: 0.5, side: THREE.DoubleSide })); m.customDepthMaterial = djup(T);
  far.add(m); return { f, c, T, m, nyckel: '', img: new Image() }; }
// ledsna bryn ovanför ögat (fagel.js: ögat i 624, 168): inre änden (mot näbben) uppe, den yttre nere
const BRYN = l => ['#fdfdfb', '#2B2321'].map((c, i) => `<path d="M592 152 L656 98" stroke="${c}" stroke-width="${i ? 12 : 26}" stroke-linecap="round" opacity="${kl(0, 1, 1.4 * l).toFixed(2)}"/>`).join('');
// en liten tår (Sanna 6/12 "a little tear from eye"): växer fram under ögat, rinner ner över kinden och tonas bort. u 0 … 1
const TAR = u => { const y = 198 + 70 * mjuk(k01((u - 0.2) / 0.6)), s = 1.9 * mjuk(k01(u / 0.2)), o = 1 - k01((u - 0.8) / 0.2);
  return `<g transform="translate(${626 + 6 * k01((u - 0.2) / 0.6)} ${y.toFixed(1)}) scale(${s.toFixed(2)})" opacity="${o.toFixed(2)}">
    <path d="M0 -15 C5 -5 10 1 10 7 A10 10 0 1 1 -10 7 C-10 1 -5 -5 0 -15Z" fill="#8FCBF2" stroke="#fdfdfb" stroke-width="4"/><circle cx="-3.5" cy="5" r="2.6" fill="#fff" opacity="0.9"/></g>`; };
async function ritaFagel(F, o) {   // ritar om bara när läget ändras
  const q = { flax: +o.flax.toFixed(2), oppen: +o.oppen.toFixed(2), blink: +o.blink.toFixed(1), ledsen: +(o.ledsen || 0).toFixed(2), tar: +(o.tar || 0).toFixed(2), t: o.flax > 0.9 ? +o.t.toFixed(3) : 0 }, n = JSON.stringify(q);
  if (n === F.nyckel) return; F.nyckel = n;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FB.x} ${FB.y} ${FB.w} ${FB.h}" width="440" height="420">${window.fagelSvg(F.f, { ...q, href: FAGEL_URL[F.f] })}${q.ledsen > 0.05 ? BRYN(q.ledsen) : ''}${q.tar > 0 && q.tar < 1 ? TAR(q.tar) : ''}</svg>`;
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); F.img.src = url; await F.img.decode(); URL.revokeObjectURL(url);
  const x = F.c.getContext('2d'); x.clearRect(0, 0, 440, 420); x.drawImage(F.img, 0, 0, 440, 420); F.T.needsUpdate = true;
}
// den lilla blå fågeln (plats 1 i trädet) kommer till snögubbens arm i raden fagel och flyger till familjen i trädet; de fyra andra landar en i taget i raden familj
const FAGEL = nyFagel('bla', 0.06, TRADET.m); FAGEL.m.castShadow = true;
const FLOCK = ['rod', null, 'gul', 'rod', 'gul'].map(f => f && nyFagel(f, 0.06, TRADET.m));
const SITT = [[0, 0.5], [0, 0.95], [2, 0.65], [1, 0.35], [1, 0.85]].map(([g, u]) => { const p = punkt(GRENAR[g], u), pk = Math.sin(Math.PI * (u - 0.12) / 0.84);
  return tradLokal({ x: p.x, y: p.y - p.r - ((10 + 22 * pk) * 0.65 + 4) }); });   // längs grenen: [gren, u], så att ingen fågel går in i en annan. Den blå (1) får spetsen längst ut: den kommer från vänster och flyger inte genom den röda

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
// oj (när knappen ploppar av): ögonen bortmålade, höga ovala ögon, två korta höjda bryn och en liten rund o-mun under moroten
const GUBBE_OJ = duk(GUBBE_I.width, GUBBE_I.height);
{ const x = GUBBE_OJ.getContext('2d'); x.drawImage(GUBBE_C, 0, 0); for (const [ex, ey] of [[424, 286], [602, 282]]) laga(x, GUBBE_C, ex, ey, 27, 0, -72);
  x.fillStyle = '#1E1E22'; for (const [ex, ey] of [[424, 280], [602, 276]]) { x.beginPath(); x.ellipse(ex, ey, 19, 31, 0, 0, 7); x.fill(); }
  x.fillStyle = '#fff'; for (const [ex, ey] of [[419, 268], [597, 264]]) { x.beginPath(); x.arc(ex, ey, 5, 0, 7); x.fill(); }
  x.strokeStyle = '#26262A'; x.lineWidth = 9; x.lineCap = 'round';
  for (const [ex, ey] of [[424, 246], [602, 242]]) { x.beginPath(); x.arc(ex, ey, 26, 1.28 * Math.PI, 1.72 * Math.PI); x.stroke(); }   // höjda bågar, inte arga streck
  x.lineWidth = 7; x.beginPath(); x.ellipse(548, 402, 9, 11, 0, 0, 7); x.stroke(); }
const GX = -0.14, GZ = 0.06, GH = 0.46;
const R_G = ruta(GUBBE_I), E_G = GH / R_G.h, G_TEX = tex(trim(GUBBE_C)), G_TEX_BL = tex(trim(GUBBE_BL)), G_TEX_OJ = tex(trim(GUBBE_OJ));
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
  m.customDepthMaterial = djup(KVIST_T); m.castShadow = true; m.position.copy(gubbLokal(px, py)).setZ(-0.004); m.rotation.z = m.userData.rz = rz; m.scale.x = sx; GUBBE.m.add(m); return m; });

// ---- kaninen: v2-riggen på ett kort, med 039:s pannband (som 072) ----
const FH = 0.34, L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER || 947, TOPP = 31, G = L.figur(512, FOT, 1, $('figurer'));
G.querySelector('.mage').insertAdjacentHTML('afterend', '<image href="/avsnitt/039-kaninen-aker-pulka/klader-lager/pannband.png" width="1024" height="1024"/>');
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: FH }), { m: kanin, BL, fig2varld } = FIG, E = FIG.ENHET, Y0 = FIG.y;
L.rita(G, L.NEUTRAL, L.POSE0);
ljuset(scen, { himmel: ['#F4F8FF', '#C8D2DC', 2.3], sol: ['#FFF6EA', 2.0], hojd: 4.4 });   // som 064/072
const DOF = djupskarpa(SC);

// ---- tiderna ----
const OPPNA = S('oppna') + 0.4, STANG = S('stang');
const RIT = [0, 1, 2, 3, 4].map(i => { const b = S('rita') + RITA.b0 + i * RITA.per, f0 = b + RITA.glid + RITA.ring; return { b, f0, f1: f0 + RITA.fyll, ord: MAL('rita', RAKNA[i]) }; });
const ALLA5 = S('fem') + 0.3;
const V0 = S('vind'), PUST = V0 + VIN.pust, VICK = V0 + VIN.vick, LOSS = V0 + VIN.loss, UTE = V0 + VIN.ute;   // vinden tar den femte knappen
const f0_ = S('fagel'), LANDA = f0_ + FAG.land, BLA_IN = [f0_ + FAG.in, f0_ + FAG.vid], SATT = f0_ + FAG.satt, HOPP0 = f0_ + FAG.hopp;   // fågeln kommer med knappen, trycker dit den och hoppar upp på armen
const NICK = S('ledsen') + LED.nick, LEDPIP = S('ledsen') + LED.pip, LEDSEN = S('ledsen') + 0.15, KRR = S('ropa') + ROP.krr, KRR2 = S('ropa') + ROP.krr2, ROP_KANIN = S('kanin') + KRP.rop, HOPPTILL = ROP_KANIN + 1.35;
const PIPA_T = { b: S('pipa') + PIP.b, f0: S('pipa') + PIP.f0, f1: S('pipa') + PIP.f1, ta: S('pipa') + PIP.ta };
const BLAS = S('blasa'), BLAS_PIP = BLA.pip.map(x => BLAS + x), PIGGNA = BLAS + BLA.piggna, BLAS_NER = BLAS + BLA.ner;
const SVAR_PIP = S('svar') + SVR.pip, SVAR_PIP2 = S('svar') + SVR.pip2;
const FM = S('familj'), ORDN = [4, 0, 3, 2];   // landningsordningen: höger, vänster, höger, vänster
const LANDAR = {}; ORDN.forEach((k, j) => { LANDAR[k] = FM + FAM.land[j]; });
const BLA_UT = [FM + FAM.bla0, FM + FAM.blaLand], FEMF = FM + FAM.fem;
const RAKN = [0, 1, 2, 3, 4].sort((a, b) => SITT[a].x - SITT[b].x), FORD = {};   // fåglarna räknas från vänster i trädet
RAKN.forEach((k, i) => { FORD[k] = FM + FAM.ord[i]; });
const FIRA = S('fira'), FIRHOPP = FIRA + FIR.m1 + 0.2, F59K = FIRA + FIR.knappar, KLAPP0 = FIRA + FIR.klapp, VINK = MAL('hejda', 15) - 0.1;
const VIFTA = [[FIRA + 0.1, FIRA + 1.9], [S('hejda') + HEJ2 + 0.5 * LN(25) - 0.1, S('hejda') + HEJ2 + 0.5 * LN(25) + 1.3]];
const SMAHOPP = [S('kul') + KUL.ja + 0.2, MAL('gjort', 17) + LN(17) + 0.15, S('saknas') + SAK.ja + 0.2, S('saknas') + SAK.ja + 0.6, FIRA + 0.2, FIRA + 0.6];
const HAR_T = HAR.m.map(m => S('har') + m);   // halsduken, armarna, moroten, ögonen
const BLINK = [SATT + 0.6, S('fin') + 0.35, HAR_T[3] + 0.45, HAR_T[3] + 0.9, S('hejda') + 0.35, S('kul') + 0.6, FIRA + 1.1, S('svar') + 0.4];
const FLYG_IN = [[-0.62, 0.20], [0, 0], [-0.50, 0.30], [0.55, 0.26], [0.62, 0.14]];   // [x, ovanför platsen]: de vänstra från vänster, de högra från höger
const viftar = t => VIFTA.reduce((m, [a, b]) => Math.max(m, bump(a, b, t, 0.2)), 0);
function fagelLokal(k, t) {   // fåglarna i familjen (inte den blå) i trädets koordinater
  const sl = SITT[k], hopp = 0.8 * bump(FEMF - 0.1, FEMF + 0.5, t, 0.15) + 0.5 * bump(BLA_UT[1], BLA_UT[1] + 0.5, t, 0.15) + 0.6 * bump(FORD[k], FORD[k] + 0.4, t, 0.1) + 0.7 * bump(FIRHOPP, FIRHOPP + 0.5, t, 0.15);
  let p = sl.clone(), flyg = false; const u = k01((t - (LANDAR[k] - FLYG)) / FLYG), e = 1 - (1 - u) ** 2;
  if (u < 1) { flyg = true; p = v3(FLYG_IN[k][0], sl.y + FLYG_IN[k][1], 0.03).lerp(sl, e); p.y += 0.05 * Math.sin(Math.PI * e); p.z = lerp(0.03, sl.z, mjuk(u)); }
  const v = viftar(t), land = bump(LANDAR[k], LANDAR[k] + 0.4, t, 0.12);   // mjuk landning (Sanna 6/12 "avoid the bigger pop"): grenen sätter sig lite, ingen studs
  p.y += 0.022 * hopp - 0.004 * land + 0.012 * v * Math.abs(Math.sin(t * 9 + k));
  return { p, hopp, flyg, vifta: v, synlig: t >= LANDAR[k] - FLYG };
}

// ---- den blå fågeln: världens koordinater (snögubbens arm), omräknade till trädets i varje bildruta ----
GUBBE.m.updateMatrixWorld(true);
const ARM = ARMAR[0], ARMP = ARM.localToWorld(v3(ARM_L * 0.7, ARM_H * 0.32, 0)).add(v3(0, 0, 0.016));   // fötterna på kvisten, framför den
const BLA_FRAN = v3(-0.80, ARMP.y + 0.20, ARMP.z + 0.02);
// sorg: 0 glad … 1 hopkrupen. Sjunker ihop när kaninen hälsat, sträcker på sig i ropet och sjunker ännu mer, piggnar till av pipan, glad på svaret
const sorg = t => kl(0, 1, mjuk((t - (f0_ + FAG.svar + 0.4)) / 0.8) * (1 - 0.5 * mjuk((t - PIGGNA) / 0.4)) * (1 - mjuk((t - SVAR_PIP) / 0.3)) + 0.35 * bump(KRR + 0.5, S('kanin') + 0.5, t, 0.4) - 0.3 * bump(S('kanin') + KRP.trost + 1.0, S('kanin') + KRP.m0 + 0.8, t, 0.5));   // lyfter huvudet lite när kaninen tröstar
const TAR0 = NICK + 0.15, tar = t => t > TAR0 && t < TAR0 + 1.6 ? (t - TAR0) / 1.6 : 0;   // tåren efter nicken, före klippet till trädet
const nick = t => t > NICK && t < NICK + 0.9 ? Math.max(0, Math.sin(2 * Math.PI * (t - NICK) / 0.45)) : 0;   // nickar två gånger på "Är fågeln ledsen?"
const KN5 = () => GUBBE.m.localToWorld(KNAPPAR[4].userData.p.clone()), BAR = RR * 0.95;   // knappen hänger under fågelns fötter
const strack = t => Math.max(bump(KRR - 0.45, KRR + 0.9, t, 0.3), 0.6 * bump(KRR2 - 0.4, KRR2 + 0.8, t, 0.3));   // andra försöket mindre   // sträcker på sig för att ropa
function blaVarld(t) {   // { p (världen), flyg, hopp, oppen }
  let p = ARMP.clone(), flyg = false;
  if (t < LANDA) { const vid = KN5().add(v3(0, BAR, 0.02));
    if (t < BLA_IN[1]) { const u = k01((t - BLA_IN[0]) / (BLA_IN[1] - BLA_IN[0])), e = 1 - (1 - u) ** 2; p = BLA_FRAN.clone().lerp(vid, e); p.y += 0.05 * Math.sin(Math.PI * e); }
    else if (t < HOPP0) { p = vid; p.y -= 0.008 * bump(BLA_IN[1] + 0.1, SATT + 0.1, t, 0.15); }   // trycker dit knappen
    else { const u = k01((t - HOPP0) / (LANDA - HOPP0)); p = vid.lerp(ARMP, mjuk(u)); p.y += 0.05 * Math.sin(Math.PI * u); }
    flyg = true; }
  else if (t >= BLA_UT[0]) { TRADET.m.updateMatrixWorld(true); const mal = TRADET.m.localToWorld(SITT[1].clone()), u = k01((t - BLA_UT[0]) / (BLA_UT[1] - BLA_UT[0])), e = mjuk(u);
    flyg = u < 1; p = ARMP.clone().lerp(mal, e); p.y += 0.10 * Math.sin(Math.PI * u); if (!flyg) p = mal; }
  const hopp = 0.7 * bump(FIRHOPP, FIRHOPP + 0.5, t, 0.15) + bump(HOPPTILL, HOPPTILL + 0.35, t, 0.1) + bump(PIGGNA, PIGGNA + 0.4, t, 0.1) + 0.8 * bump(SVAR_PIP + 0.3, SVAR_PIP + 0.7, t, 0.1)
    + 0.8 * bump(FEMF - 0.1, FEMF + 0.5, t, 0.15) + bump(BLA_UT[1], BLA_UT[1] + 0.45, t, 0.12) + 0.7 * bump(FORD[1], FORD[1] + 0.4, t, 0.1);
  if (!flyg) p.y += 0.02 * hopp + (t >= BLA_UT[1] ? 0.012 * viftar(t) * Math.abs(Math.sin(t * 9 + 1)) : 0);
  const oppen = Math.max(0.55 * bump(KRR, KRR + 0.9, t, 0.15), 0.35 * bump(KRR2, KRR2 + 0.8, t, 0.15), 0.3 * bump(LEDPIP, LEDPIP + 0.7, t, 0.12), 0.6 * bump(f0_ + FAG.pip, f0_ + FAG.pip + 0.3, t, 0.08), 0.6 * bump(BLA_UT[1], BLA_UT[1] + 0.4, t, 0.08));
  return { p, flyg, hopp, oppen };
}

// ---- det Malin pekar ut i raden har: halsduken, armarna, moroten, ögonen (snogubbe.png:s px) ----
const vG = (x, y) => GUBBE.m.localToWorld(gubbLokal(x, y));
const DELAR = () => [vG(510, 500), vG(512, 700), vG(575, 340), vG(513, 284)];   // varje bildruta: kortet reser sig och vickar
const GLIMTAR = () => [[vG(470, 500), vG(665, 640)], [ARMAR[0].localToWorld(v3(ARM_L * 0.6, 0, 0)), ARMAR[1].localToWorld(v3(ARM_L * 0.6, 0, 0))], [vG(580, 340)], [vG(424, 286), vG(602, 282)]];

// ---- den femte knappen: vickar i vinden, lossnar och flyger ut till vänster, kommer tillbaka under fågelns fötter ----
function knapp5(t) { const m = KNAPPAR[4], p0 = m.userData.p; m.rotation.z = 0;
  if (t < LOSS) { m.position.copy(p0); m.position.x += 0.005 * Math.sin(t * 26) * bump(VICK, LOSS, t, 0.2); return; }
  if (t < BLA_IN[0]) { const u = k01((t - LOSS) / (UTE - LOSS)), e = u * u; m.position.copy(p0).add(v3(-0.8 * e, 0.05 * Math.sin(Math.PI * u) + 0.03 * u, 0.02)); m.rotation.z = 5 * u; return; }
  if (t < SATT) { GUBBE.m.updateMatrixWorld(true); m.position.copy(GUBBE.m.worldToLocal(blaVarld(t).p.sub(v3(0, BAR, 0)))); return; }
  m.position.copy(p0); }
// ---- kaninens plats (står hemma hela tiden) ----
const HEM = [0.17, 0.10];
function kaninPos(t) { let y = 0;
  for (const s of SMAHOPP) if (t > s && t < s + 0.35) y = 0.035 * Math.sin(Math.PI * (t - s) / 0.35);
  return [HEM[0], y, HEM[1]]; }
const handFig = n => { const armar = [...G.querySelectorAll(':scope > g > .arm-' + n)], arm = armar.find(e => e.getAttribute('opacity') !== '0') || armar[0];
  const M = DOMMatrix.fromMatrix($('kort').getScreenCTM()).inverse().multiply(DOMMatrix.fromMatrix(arm.getScreenCTM())), q = M.transformPoint(new DOMPoint(...L.HAND[n])); return [q.x, q.y]; };
const handV = n => fig2varld(handFig(n), kanin.position).add(v3(0, 0, 0.006));
function stallKanin(t) { const [x, y, z] = kaninPos(t); FIG.y = Y0 + y; kanin.position.set(x, FIG.y, z); }

// ---- pipan: en liten röd visselpipa (munstycke + rund kropp med ett fönster), ritad i kod, vit kant. Origo i munstyckets spets ----
const PP = { W: 340, H: 210, d: 'M32 85 L150.4 85 A72 72 0 1 1 150.4 125 L32 125 Q22 125 22 115 L22 95 Q22 85 32 85 Z', ring: [218, 105, 22] };
const PIPA_C = (() => { const c = duk(PP.W, PP.H), x = c.getContext('2d'), P = new Path2D(PP.d);
  x.strokeStyle = '#FFFFFF'; x.lineWidth = 18; x.lineJoin = 'round'; x.stroke(P); x.fillStyle = '#FFFFFF'; x.fill(P);   // vit kant
  const k = duk(PP.W, PP.H); kritYta(k.getContext('2d'), PP.W, PP.H, '#D9382E', '#EE6A55', '#A9261F', 3);
  x.save(); x.clip(P); x.drawImage(k, 0, 0);
  const [rx, ry, rr] = PP.ring; x.fillStyle = '#7E1A15'; x.beginPath(); x.arc(rx, ry, rr, 0, 7); x.fill();   // fönstret
  x.fillStyle = 'rgba(255,235,225,0.55)'; x.beginPath(); x.ellipse(rx - 22, ry - 40, 24, 10, -0.35, 0, 7); x.fill();   // glans
  x.restore(); return c; })();
const PIPA_R = ruta(PIPA_C), PIPA_TEX = tex(trim(PIPA_C)), PIPA_L = 0.085, PIPA_E = PIPA_L / PIPA_R.w;
const PIPA_GEO = new THREE.PlaneGeometry(PIPA_R.w * PIPA_E, PIPA_R.h * PIPA_E); PIPA_GEO.translate(PIPA_R.w * PIPA_E / 2, 0, 0);   // origo i munstyckets spets (rutans vänstra kant)
const PIPA = new THREE.Mesh(PIPA_GEO, new THREE.MeshBasicMaterial({ map: PIPA_TEX, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide }));
PIPA.customDepthMaterial = djup(PIPA_TEX); PIPA.castShadow = true; PIPA.visible = false; scen.add(PIPA);
stallKanin(S('pipa')); scen.updateMatrixWorld(true);
const PIPA0 = fig2varld([790, 600], kanin.position).setZ(HEM[1] + 0.03);   // där kritan ritar den: till höger om kaninen, i brösthöjd
const MARK = v3(HEM[0] + 0.10, SIDA + PIPA_R.h * PIPA_E / 2 - 0.002, HEM[1] + 0.035);   // där den ligger när kaninen lagt ner den (medan kameran är i trädet)
const MUN = [512, 478], BLAS_MAL = [690, 470];
// omgång 10 (Sanna 6/12 "improve holding pipa and blow mouth"): när kaninen har tagit pipan sitter den i tassen som riggens sak (som muggen i 022),
// framför kroppen med bara tassen, och förs till munnen med sakMun. 3D-pipan används bara när kritan ritar den och när den ligger på marken.
const HALL0 = PIPA_T.ta + 0.35, PIPA_PX = PIPA_L / E, PIPA_V = 8;   // pipans längd i riggens px, lutning (grader, bortre änden lite ner)
const PIPA_SAK = L.sakBild(PIPA_C.toDataURL('image/png'), PP.W, PP.H, { grepp: [PP.ring[0], PP.ring[1] + 92], fot: [PP.W / 2, PP.H],
  mun: [PIPA_R.ox + 6, PIPA_R.oy + PIPA_R.h / 2], skala: PIPA_PX / PIPA_R.w, folj: 0, v: PIPA_V, kant: 9 });
const halls = t => t >= HALL0 && t < FM;
// pipans bortre ände i världen när den är vid munnen (för ljudbågarna)
const pipEnde = () => fig2varld([MUN[0] + PIPA_PX * Math.cos(PIPA_V * Math.PI / 180), HAND_MUN[1] + PIPA_PX * Math.sin(PIPA_V * Math.PI / 180)], kanin.position);
const HAND_MUN = L.HAND.mun;   // munnen i riggen; armen pekar mot BLAS_MAL och pipan går från munnen till tassen
function pipan(t) {   // sätter PIPA (efter kaninen, samma bildruta)
  PIPA.visible = t >= PIPA_T.f1 - 0.05 && t < STANG + 0.4 && !halls(t); PIPA.rotation.z = 0;
  if (t < PIPA_T.ta) { PIPA.position.copy(PIPA0); return; }   // också osynlig: kritan ritar på pipans plats
  if (!PIPA.visible) return;
  if (t >= FM) { PIPA.position.copy(MARK); return; }
  const hand = handV('r'), hall = hand.clone().add(v3(-0.62 * PIPA_L, 0, 0.006)), ta = mjuk((t - PIPA_T.ta) / 0.35);
  PIPA.position.copy(PIPA0.clone().lerp(hall, ta)); PIPA.rotation.z = -PIPA_V * Math.PI / 180 * ta;   // till tassen, sedan tar riggen över (halls)
}

// ---- kaninens rörelser per rad ----
const FORVANAD = (B, titt) => ({ ...B('forvanad'), ogonS: [1.38, 1.32], brynY: [-16, -16], mun: [12, 16, 0, 466], titt });
const TRAD_V = v3(TR.x, SIDA + 0.4, TR.z);
// blåsmun: liten rund mun, kinderna fulla (KIND_PUFF blåser upp dem efter rita), glada slutna ögon
const BLASMUN = { streck: 0, kind: 1, le: 0, mun: [6, 8, 0, 470], titt: [0, 3] };
let KIND_PUFF = 0;
// tassen med pipan framför kroppen (riggens sakFramVag, höger hand), u 0 … 1
const blasT = tl => 0.56 + 0.44 * k01(tl / 0.5);   // omgång 11: närbilden börjar med tassen redan framför kroppen (bytet bakom kanten syntes som att pipan försvann), ingen glidning in i raden
const hallFram = u => { const v = L.sakFramVag(u); return { hall: [0, 1], armar: [0, v.armar], fram: [0, v.fram], hand: 1, klapp: v.klapp, armY: v.armY, sakGrepp: v.sakGrepp }; };
function kaninRad(t, r) {   // kaninen i raden r vid tiden t: [ansikte, pose, fri] (fri 0 … 1: armarna lediga för livet)
  const tl = t - r.s, id = r.id, B = n => L.blanda('neutral', n, 1), kp = kaninPos(t);
  let fri = 1;
  const rigg = w => [512 + (w.x - kp[0]) / E, FOT - (w.y - SIDA - kp[1]) / E];   // en punkt i världen → riggens px
  const blick = w => { const [x, y] = rigg(w); return [kl(-12, 12, (x - 512) / 25), kl(-6, 12, (y - 430) / 25)]; };
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  const arm = k => { fri = Math.min(fri, 1 - k); };   // en arm används: inget gung i armarna
  const mage = v3(GX, SIDA + 0.15, GZ), BW = blaVarld(t).p;
  switch (id) {
    case 'hej': [f, p] = vink(B('jatteglad'), p, tl - 0.1, r.d - 0.4, true); fri = 0; break;   // vinkar till oss, Malin hälsar 0,5 s in
    case 'gjort': { const k = bump(0.2, 0.4 + LN(17), tl, 0.3); f = L.blanda({ ...B('glad'), titt: blick(mage) }, 'jatteglad', mjuk((tl - 0.3 - LN(17)) / 0.3));
      p.rikt = -0.25 * k; if (k > 0) [f, p] = L.ARMROR.peka(f, p, rigg(mage), k); arm(k); break; }   // visar snögubben med en arm, sedan stolt skutt
    case 'fin': f = L.blanda(B('jatteglad'), 'kawaii', mjuk((tl - 0.2 - LN(18)) / 0.3)); p.luta = 3 * Math.sin(tl * 5) * bump(0.2 + LN(18), r.d, tl, 0.2); break;
    case 'har': { const i = kl(0, 3, HAR_T.filter(h => t >= h - 0.15).length - 1);   // tittar på saken Malin säger
      f = L.blanda({ ...B('nyfiken'), titt: blick(DELAR()[i]) }, 'jatteglad', 0.4 * bump(HAR_T[i] + 0.3, HAR_T[i] + 1.1, t, 0.25)); p.rikt = -0.3 * mjuk(tl / 0.4); break; }
    case 'klar': { const d = KLAR.skakD, u = tl - KLAR.skak, e = mjuk(kl(0, 1, u / 0.3)) * mjuk(kl(0, 1, (d - u) / 0.4)), fas = 2 * Math.PI * 2 * kl(0, d, u) / d;   // skakar på huvudet (som rigg-motorns skakaHuvud, 2 varv)
      const sk = u > 0 && u < d ? e * Math.sin(fas) : 0, sl = u > 0 && u < d ? e * Math.sin(fas - 0.9) : 0;
      f = L.blanda({ ...B('glad'), titt: blick(mage) }, 'nyfiken', mjuk((tl - KLAR.skak + 0.2) / 0.3)); f = { ...f, titt: [f.titt[0] + 9 * sk, f.titt[1]] };
      p.skak = [sk, sl]; p.luta = (p.luta || 0) + 1.5 * sk; p.oron = [(p.oron?.[0] || 0) + 6 * sl, (p.oron?.[1] || 0) - 6 * sl]; p.rikt = -0.2; break; }
    case 'saknas': { const prat = bump(SAK.prat, SAK.prat + 1.4, tl, 0.15), q = tl * 9, fund = bump(SAK.m1 + 0.4, SAK.prat, tl, 0.3);   // funderar, pratar och pekar på magen
      f = L.blanda({ ...B('nyfiken'), titt: [6 * fund, -6 * fund] }, 'jatteglad', (0.5 + 0.5 * Math.sin(q)) * prat); p.luta = 6 * fund + 4 * Math.sin(q * 0.5) * prat; p.upp = 0.15 * Math.abs(Math.sin(q * 0.5)) * prat;
      const k = bump(SAK.prat + 0.4, SAK.ja, tl, 0.3); arm(k); if (k > 0) { f = { ...f, titt: blick(mage) }; p.rikt = -0.3 * k; [f, p] = L.ARMROR.peka(f, p, rigg(mage), k); }
      f = L.blanda(f, 'jatteglad', mjuk((tl - SAK.ja) / 0.3)); break; }
    case 'hurmanga': { const fund = bump(HUR.mmm - 0.1, HUR.tass + 0.2, tl, 0.3), k = bump(HUR.tass, HUR.d + 0.6, tl, 0.3);   // funderar (mmm), räcker upp tassen
      f = L.blanda({ ...B('nyfiken'), titt: [8 * fund, -8 * fund] }, 'jatteglad', mjuk((tl - HUR.tass) / 0.3)); p.luta = 6 * fund;
      arm(k); if (k > 0) [f, p] = L.ARMROR.peka(f, p, [780, 140], k, { hand: 1 }); break; }
    case 'rita': { const i = kl(0, 4, Math.floor((t - RIT[0].b) / RITA.per)), w = GUBBE.m.localToWorld(KNAPPAR[i].userData.p.clone());
      f = { ...B('nyfiken'), titt: blick(w) }; p.rikt = -0.3; f = L.blanda(f, 'kawaii', 0.5 * bump(RIT[i].ord, RIT[i].ord + 0.8, t, 0.2)); break; }
    case 'fem': f = L.blanda({ ...B('nyfiken'), titt: blick(mage) }, 'jatteglad', mjuk((t - ALLA5) / 0.3)); p.rikt = -0.2; break;
    case 'vind': { const oj = mjuk((t - LOSS - 0.05) / 0.25), kw = GUBBE.m.localToWorld(KNAPPAR[4].position.clone());
      f = L.blanda({ ...B('glad'), titt: blick(mage) }, FORVANAD(B, blick(kw)), oj); p.rikt = -0.3; p.upp = 0.15 * bump(LOSS, LOSS + 0.5, t, 0.15); break; }
    case 'fagel': { f = L.blanda({ ...B('nyfiken'), titt: blick(BW) }, { ...B('glad'), titt: blick(BW) }, mjuk((t - LANDA - 0.3) / 0.4)); p.rikt = -0.35 * mjuk((tl - 0.3) / 0.5);
      if (tl > FAG.svar - 0.3) { [f, p] = vink(f, p, tl - FAG.svar + 0.2, 1.6, true); arm(bump(FAG.svar - 0.3, FAG.svar + 1.6, tl, 0.3)); } break; }   // vinkar hej till fågeln
    case 'ledsen': case 'ropa': f = L.blanda({ ...B('nyfiken'), titt: blick(BW) }, 'ledsen', (id === 'ledsen' ? 0.5 * mjuk((tl - 0.6) / 0.5) : 0.5) - 0.3 * bump(KRR - 0.4, KRR + 0.8, t, 0.2)); p.rikt = -0.35;
      if (id === 'ledsen') { const k = bump(LED.kan - 0.4, LED.trad + 0.6, tl, 0.6), nk = Math.max(0, Math.sin(Math.PI * k01((tl - LED.kan - 0.9) / 1.2)));   // medkänsla: ledsen med fågeln, lutar sig mot den, tassarna mot magen, nickar sakta
        if (k > 0) { f = L.blanda(f, { ...B('ledsen'), titt: blick(BW) }, k); p = L.blandaPose(p, 'lutaV', k); p = L.blandaPose(p, 'magen', 0.7 * k); p.nick = [0.7 * nk, 0.8 * nk]; p.oron = [(p.oron?.[0] || 0) + 12 * k, (p.oron?.[1] || 0) + 12 * k]; arm(k); } }   // öronen hänger (omgång 11)
      break;
    case 'kanin': { const ld = bump(KRP.rop - 0.45, KRP.rop + 0.02, tl, 0.15), rop = bump(KRP.rop, KRP.rop + 1.3, tl, 0.15);   // laddar, sträcker på sig och ropar
      f = L.blanda({ ...B('nyfiken'), titt: blick(BW) }, 'jatteglad', rop); if (rop > 0.1) f = { ...f, titt: [0, -4] };
      p = L.blandaPose(p, 'huka', 0.7 * ld); p.upp = 0.35 * rop; p.luta = 2 * rop * Math.sin(tl * 8); p.rikt = -0.35 * (1 - rop);
      const tass = bump(KRP.rop - 0.7, KRP.rop + 1.3, tl, 0.3); if (tass > 0) [f, p] = L.ARMROR.peka(f, p, BLAS_MAL, tass, { hand: 1 });   // tassen vid munnen, som när den blåser
      const fn = mjuk((tl - KRP.fniss + 0.1) / 0.3); if (fn > 0) { f = L.blanda(f, 'skrattar', fn); p.luta = 3 * Math.sin(tl * 6) * fn; }
      const ch = bump(KRP.chock, KRP.rop - 0.55, tl, 0.18), hj = bump(KRP.chock, KRP.chock + 0.4, tl, 0.12);   // chockad på frågan (Sanna 6/12 "bunny look shocked"): jag?!
      if (ch > 0) { f = L.blanda(f, { ...FORVANAD(B, [0, 0]), ogonS: [1.5, 1.45], brynY: [-20, -20], mun: [11, 15, 0, 468] }, ch); p = L.blandaPose(p, 'magen', 0.75 * ch);
        p.oron = [-14 * ch, -14 * ch]; p.upp = (p.upp || 0) + 0.45 * hj; p.luta = (p.luta || 0) - 3 * hj; p.rikt = (p.rikt || 0) * (1 - ch); arm(ch); }
      const tr = bump(KRP.trost - 0.2, KRP.m0 + 0.2, tl, 0.5), ut = Math.sin(Math.PI * k01((tl - KRP.trost - 0.2) / 2.1));   // tröstar: lutar sig mot fågeln, tassen fram och tillbaka, ett varmt litet leende
      if (tr > 0) { const fv = L.blanda(L.blanda('neutral', 'ledsen', 0.45), 'glad', 0.7 * mjuk((tl - KRP.trost - 0.9) / 0.6));
        f = L.blanda(f, { ...fv, titt: blick(BW) }, tr); p = L.blandaPose(p, 'lutaV', tr); p.upp = (p.upp || 0) + 0.15 * tr;
        if (ut > 0) [f, p] = L.ARMROR.peka(f, p, rigg(BW), 0.85 * ut); arm(Math.max(ut, tass)); } else arm(tass);
      break; }
    case 'pipa': { const fylld = mjuk((t - PIPA_T.f1) / 0.3), pw = PIPA0.clone();
      f = L.blanda({ ...B('nyfiken'), titt: blick(pw) }, { ...B('jatteglad'), titt: blick(pw) }, fylld); p.rikt = 0.3 * mjuk(tl / 0.4);
      const k = bump(PIPA_T.ta - 0.45, r.s + r.d + 0.3, t, 0.35); arm(k); if (k > 0) [f, p] = L.ARMROR.peka(f, p, rigg(pw), k, { hand: 1 }); if (halls(t)) p.hall = [0, 1]; break; }   // sträcker fram högra tassen och tar pipan
    case 'blasa': { const puff = BLAS_PIP.reduce((m, a) => Math.max(m, bump(a - 0.05, a + 0.45, t, 0.08)), 0), mu = mjuk((tl - BLA.mun) / 0.45) * (1 - mjuk((tl - BLA.ner) / 0.5));
      const ttl = blasT(tl); f = L.blanda({ ...B('glad'), titt: [4, 6] }, { ...B('glad'), ...BLASMUN, glad: [1, 1] }, mjuk((tl - BLA.mun - 0.2) / 0.3) * (1 - mjuk((tl - BLA.ner) / 0.3)));
      f = L.blanda(f, { ...B('jatteglad'), titt: blick(BW) }, mjuk((tl - BLA.ner - 0.1) / 0.3));
      p = { ...p, ...hallFram(ttl), sakMun: mu, sakV: 3 * Math.sin(t * 55) * puff }; p.upp = 0.12 * puff; p.strack = 0.02 * puff; arm(1); KIND_PUFF = mu * (0.35 + 0.65 * puff); break; }   // tassen fram med pipan, upp till munnen, blåser
    case 'svar': { const hor = mjuk((t - SVAR_PIP - 0.1) / 0.3); p = { ...p, ...hallFram(1) }; arm(1);   // håller pipan framför magen
      f = L.blanda({ ...B('glad'), titt: blick(BW) }, FORVANAD(B, blick(TRAD_V)), hor); p.rikt = 0.35 * hor; p.oron = [-8 * hor, 12 * hor]; p.upp = 0.2 * hor;
      f = L.blanda(f, { ...B('jatteglad'), titt: blick(TRAD_V) }, mjuk((tl - SVR.m - 0.3) / 0.4)); break; }
    case 'familj': f = { ...B('jatteglad'), titt: blick(TRAD_V) }; p.rikt = 0.3; break;
    case 'fira': f = L.blanda(B('jatteglad'), 'skrattar', mjuk((t - KLAPP0 - 2.2) / 0.3));
      if (t > KLAPP0 && t < KLAPP0 + 3) { p = L.blandaPose(p, L.ROR.klappa(t - KLAPP0)[1], 1); fri = 0; } break;   // riggens klapp: händerna möts 1,0, 1,5 och 2,0 s in
    case 'kul': { const brr = bump(KUL.brr - 0.1, KUL.m2 + 0.3, tl, 0.2);   // fnissar på "Vilken kul dag!", huttrar och gnider tassarna, lyssnar, svarar ja
      f = L.blanda(B('jatteglad'), 'skrattar', bump(KUL.m1 + LN(61) - 0.1, KUL.brr - 0.3, tl, 0.2)); f = L.blanda(f, { ...B('nyfiken'), titt: [0, 3] }, brr);
      f = L.blanda(f, { ...B('nyfiken'), titt: [0, 0] }, bump(KUL.m2 + 0.3, KUL.ja, tl, 0.2)); f = L.blanda(f, B('jatteglad'), mjuk((tl - KUL.ja) / 0.3));
      arm(brr); if (brr > 0) { p = L.blandaPose(p, 'huka', 0.35 * brr); p = L.blandaPose(p, L.ROR.klappa(0.85 + 0.1 * Math.sin(tl * 16))[1], brr); p.luta = 2.5 * Math.sin(tl * 45) * brr; }   // huttrar och gnider tassarna framför magen
      break; }
    case 'hejda': f = L.blanda(B('glad'), 'jatteglad', mjuk((tl - 0.2) / 0.3));
      [f, p] = vink(f, p, t - VINK, r.d - (VINK - r.s) - 0.2, true); if (t > VINK) fri = 0; break;   // vinkar (vink() gör inget före VINK)
  }
  return [f, p, fri];
}
// Omgång 9 (Sanna 6/12 "improve bunny rig overall a bit more fluid"): byten mellan raderna glider över 0,45 s (lageMjuk, 006),
// och ett lugnt liv ovanpå: kroppen gungar från fötterna (boj), huvudet följer 0,22 varv efter, öronen och lediga armar 0,4 varv efter (lk-figur 3c, i fas, ingen fjäder)
const BYTE = 0.45, LIV = { klar: 0.4, ledsen: 0.3, ropa: 0.3, kanin: 0.5, pipa: 0.5, blasa: 0.25, kul: 0.4, fira: 0.3, rita: 0.6, fem: 0.6 }, livK = id => LIV[id] ?? 0.8;
function kaninen(t) {
  const r = rad(t), i = RAD.indexOf(r);
  KIND_PUFF = 0;
  let [f, p, fri] = kaninRad(t, r), lk = livK(r.id); const kp = KIND_PUFF, SAK = ['hall', 'sakGrepp', 'sakMun', 'sakV'].reduce((o, n) => (p[n] !== undefined && (o[n] = p[n]), o), {});
  if (i > 0 && t - r.s < BYTE && r.id !== 'blasa') { const [f0, p0, fri0] = kaninRad(t, RAD[i - 1]), k = mjuk((t - r.s) / BYTE);
    f = L.blanda(f0, f, k); p = L.blandaPose(p0, p, k); fri = lerp(fri0, fri, k); lk = lerp(livK(RAD[i - 1].id), lk, k); }   // blasa börjar med ett klipp till närbild: ingen glidning
  { const T = 2.9, v = u => Math.sin(2 * Math.PI * (t / T - u)), s = v(0) * lk, e = v(0.22) * lk, ee = v(0.4) * lk;
    p = { ...p, boj: (p.boj || 0) + 2.2 * s, luta: (p.luta || 0) + 0.6 * s, skak: [(p.skak?.[0] || 0) + 0.12 * e, (p.skak?.[1] || 0) + 0.18 * ee],
      oron: [(p.oron?.[0] || 0) + 4 * ee, (p.oron?.[1] || 0) - 4 * ee], armar: [p.armar[0] + 5 * ee * fri, p.armar[1] - 5 * ee * fri] }; }
  for (const s of SMAHOPP) p = L.blandaPose(p, 'huka', 0.5 * bump(s - 0.2, s + 0.02, t, 0.1) + 0.4 * bump(s + 0.33, s + 0.5, t, 0.08));
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);   // andas
  Object.assign(p, SAK); KIND_PUFF = kp;   // blandaPose tar bort saken i handen (som 062)
  return [renaOgon(BL, f, t), p];
}

// ---- korten: upp när boken öppnas, ner när den stängs (det främsta först) ----
const FALL = fallning(satt, OPPNA, STANG, { ner: [0.3, 0.45], parm: [0.8, 1.3], slag: true });
FIG.z = HEM[1];
const ORDNING = FALL.upp([...BAK, ...GRANAR, GRANEN, TRADET, ...DRIVOR, GUBBE, FIG]);
FALL.ner(ORDNING);

// ---- kritan ritar knapparna, en i taget uppifrån och ner (o.fran = förra spetsen), och sedan pipan ----
const KR = kritan(cam), KNAPP_URL = KNAPP_C.toDataURL('image/png'), m0 = KN.n / 2, R0 = KN.r;
const RINGEN = [`M${m0} ${m0 - R0} A${R0} ${R0} 0 1 1 ${m0} ${m0 + R0} A${R0} ${R0} 0 1 1 ${m0} ${m0 - R0}`];   // bara ringen, inga små hål
const ruta30 = t => (Math.ceil(t * 30) + 0.5) / 30;   // mitt mellan två bildrutor (30 och 15 bilder/s): kritans byte syns aldrig i en ruta
RIT.forEach((R, i) => { const sista = i === 4, nasta = sista ? null : ruta30(RIT[i + 1].b);
  if (nasta) RIT[i + 1].in0 = nasta;
  const in0 = R.in0 ?? R.b - 0.2;
  const T = { in: [in0, R.b + RITA.glid], rit: [R.b + RITA.glid, R.f0], vanta: sista ? [R.f0 + 0.1, R.f0 + 0.7] : [nasta - 0.004, nasta - 0.003], ut: sista ? [S('fem') + 0.05, S('fem') + 0.75] : [nasta - 0.003, nasta - 0.002] };
  KR.teckning('knapp' + (i + 1), KNAPP_URL, RINGEN, KN_R, KNAPPAR[i], T, [R.f0, R.f1], [150, -40], { tona: 0.1, fran: i ? () => KR.RIT[i - 1].spets : [1760, 180] }); });
{ const [rx, ry, rr] = PP.ring, F = PIPA_T;   // pipan: konturen i ett drag, sedan fönstret
  const T = { in: [F.b - 0.3, F.b + PIP.glid], rit: [F.b + PIP.glid, F.f0], vanta: [F.f0 + 0.1, F.f1 + 0.4], ut: [F.f1 + 0.4, F.f1 + 1.1] };
  KR.teckning('pipa', PIPA_C.toDataURL('image/png'), [PP.d, `M${rx} ${ry - rr} A${rr} ${rr} 0 1 1 ${rx} ${ry + rr} A${rr} ${rr} 0 1 1 ${rx} ${ry - rr}`], PIPA_R, PIPA, T, [F.f0, F.f1], [160, -60], { tona: 0.1, fran: [1760, 180] }); }

// ---- snöflingor, glesa (som 072) ----
// lätt snöfall (Sanna 5/12 "add light falling snow"): fler och lite större flingor över hela uppslaget, olika storlek, faller långsamt och vajar
const FLAKES = Array.from({ length: 70 }, (_, i) => { const r = 0.0032 + 0.0026 * ((i * 0.618) % 1), f = new THREE.Mesh(new THREE.SphereGeometry(r, 6, 4), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.85 }));
  scen.add(f); return { f, x: -1.1 + (i * 0.317) % 2.3, z: -0.5 + (i * 0.179) % 1.0, fas: (i * 0.931) % 12 }; });

// ---- räknaren uppe till vänster (format/rakna.md): bara under knapparnas räkning, siffran byts på varje räkneord och slås upp igen på "Fem knappar!" ----
const RAKNARE = [];
RIT.forEach((R, i) => RAKNARE.push([i + 1, R.ord, i < 4 ? RIT[i + 1].ord : MAL('fem', 7)]));
RAKNARE.push([5, MAL('fem', 7), LOSS]);
FAM.ord.forEach((o, i) => RAKNARE.push([i + 1, FM + o, i < 4 ? FM + FAM.ord[i + 1] : FEMF]));   // fåglarna (Sanna 6/12: räkna dem)
RAKNARE.push([5, FEMF, FIRA - 0.1]);
const RK = { x: 185, y: 170, d: 230 };   // (x, y) är märkets mitt
function marke(t) { return RAKNARE.filter(([, a, b]) => t > a - 0.4 && t < b).map(([n, a, b]) => klistermarke(t, { ...RK, t0: a, t1: b, siffra: String(n), tilt: n % 2 ? -5 : 5, ritFran: -0.12 })).join(''); }

// ---- vinden och ljudbågarna i #ov ----
const VINDX = t => -0.55 * mjuk((t - PUST) / 1.8);   // snön yr åt vänster i pusten
function vindstreck(t) { let o = ''; [[300, 0], [520, 0.25], [410, 0.55], [640, 0.8]].forEach(([y, d]) => { const u = (t - PUST - d) / 1.0; if (u < 0 || u > 1) return;
  const x = 2050 - 2400 * u, op = Math.min(1, u * 6, (1 - u) * 6) * 0.75;
  o += `<path d="M${x} ${y} q80 -28 160 0 t160 0 t160 0 t160 0" fill="none" stroke="#7F9BBB" stroke-width="13" stroke-linecap="round" opacity="${op.toFixed(2)}"/>`; }); return o; }
// små bågar ut från ljudet (pipan, pipen långt bort): tre bågar som växer och tonas bort, dir 1 åt höger, −1 åt vänster
function bagar(t, t0, [x, y], dir, s = 1) { let o = ''; for (let j = 0; j < 3; j++) { const u = (t - t0 - 0.1 * j) / 0.6; if (u < 0 || u > 1) continue;
  const r = (26 + 64 * u) * s, a = 0.6, x1 = x + dir * r * Math.cos(a);
  o += `<path d="M${x1.toFixed(1)} ${(y - r * Math.sin(a)).toFixed(1)} Q${(x + dir * r * 1.3).toFixed(1)} ${y.toFixed(1)} ${x1.toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}" fill="none" stroke="#3B3A44" stroke-width="${(7 * s).toFixed(1)}" stroke-linecap="round" opacity="${((1 - u) * 0.85).toFixed(2)}"/>`; } return o; }
// ---- en bildruta ----
const hopp = (t, a, s = 0.2) => 1 + s * bump(a, a + 0.5, t, 0.2);
const skR = p => KR.skarm(p.clone().add(v3(RR, 0, 0)))[0] - KR.skarm(p)[0];   // knappens radie i bild (px)
async function bildruta(t) {
  FALL.parm(t);
  for (const k of ORDNING) if (k !== FIG) stall(k, FALL.e(k, t));
  MOLNEN.forEach(o => { o.m.position.x = o.x + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * o.i) + 2 * o.i); });
  TRADET.m.updateMatrixWorld(true);
  // familjen: landar en i taget på grenarna, tittar åt det håll den kom ifrån (vänder sig aldrig)
  for (const [k, F] of FLOCK.entries()) { if (!F) continue;
    const { p, hopp: h, flyg, vifta, synlig } = fagelLokal(k, t); F.m.visible = synlig && t < STANG + 0.6; if (!F.m.visible) continue;
    F.m.position.copy(p).add(v3(0, flyg ? 0 : -0.006, 0)); F.m.castShadow = !flyg;
    const sk = 1 + 0.12 * h; F.m.scale.set(FLYG_IN[k][0] < 0 ? sk : -sk, sk, 1); F.m.rotation.z = flyg ? 0.05 * Math.sin(t * 4 + k) : 0;
    const land = bump(LANDAR[k] - 0.02, LANDAR[k] + 0.3, t, 0.08);
    await ritaFagel(F, { t: t + 0.13 * k, flax: flyg || vifta > 0.3 ? 1 : 0, oppen: Math.max(0.7 * h, 0.6 * land, 0.6 * vifta * (Math.sin(t * 6 + k) > 0.3 ? 1 : 0)), blink: (t + 0.7 * k) % 3.1 < 0.12 ? 1 : 0 }); }
  // den blå: på snögubbens arm, sedan till familjen (alltid näbben åt höger)
  { const B = blaVarld(t), sg = sorg(t), st = strack(t), v = t >= BLA_UT[1] ? viftar(t) : 0;
    FAGEL.m.visible = t >= BLA_IN[0] && t < STANG + 0.6;
    if (FAGEL.m.visible) { FAGEL.m.position.copy(TRADET.m.worldToLocal(B.p.clone())).add(v3(0, B.flyg ? 0 : -0.004 - 0.004 * sg, 0)); FAGEL.m.castShadow = !B.flyg;
      const sk = 1 + 0.15 * B.hopp; FAGEL.m.scale.set(sk * (1 + 0.1 * sg - 0.04 * st), sk * (1 - 0.16 * sg + 0.14 * st), 1);
      FAGEL.m.rotation.z = B.flyg ? 0.05 * Math.sin(t * 4) : -0.3 * sg + 0.08 * st - 0.16 * nick(t);   // näbben ner när den är ledsen (tydligt, Sanna 6/12), upp när den ropar
      const bl = (t + 0.4) % 3.4 < 0.12 ? 1 : 0.3 * sg;
      await ritaFagel(FAGEL, { t, flax: B.flyg || v > 0.3 ? 1 : 0, oppen: Math.max(B.oppen, 0.6 * v * (Math.sin(t * 6 + 1) > 0.3 ? 1 : 0)), blink: bl, ledsen: sg, tar: tar(t) }); } }
  // armarna vickar på "Och två armar."
  ARMAR.forEach((m, i) => { m.rotation.z = m.userData.rz + 0.14 * Math.sin(t * 13 + i * 2) * bump(HAR_T[1] + 0.1, HAR_T[1] + 1.2, t, 0.2); });
  // snögubben blinkar
  GUBBE.m.material.map = t > LOSS - 0.05 && t < SATT + 0.2 ? G_TEX_OJ : BLINK.some(b => t > b && t < b + 0.18) ? G_TEX_BL : G_TEX;   // förvånad när knappen blåser bort, tills fågeln satt dit den
  // knapparna: syns när kritan har fyllt i dem, studsar på sina ord
  KNAPPAR.forEach((m, i) => { m.visible = t >= RIT[i].f1 - 0.05; m.scale.setScalar(hopp(t, RIT[i].ord) * hopp(t, ALLA5 + 0.09 * i, 0.16) * hopp(t, F59K + 0.09 * i, 0.16)); });
  knapp5(t);
  // kaninen
  stallKanin(t); vik(FIG, FALL.e(FIG, t)); kanin.visible = t >= FIG.upp;
  { const ska = halls(t) ? PIPA_SAK : null; if (G.sak !== ska) L.sakIn(G, ska); }
  { const [f, p] = kaninen(t); L.rita(G, f, p); G.querySelectorAll('.kind').forEach(e => { e.setAttribute('rx', (30 * (1 + 0.4 * KIND_PUFF)).toFixed(1)); e.setAttribute('ry', (18 * (1 + 0.55 * KIND_PUFF)).toFixed(1)); }); }
  pipan(t);   // efter kaninen: pipan följer tassen i samma bildruta
  await FIG.textur(t);
  FLAKES.forEach(({ f: fl, x, z, fas }) => { const u = ((t + fas) % 12) / 12; fl.visible = t > OPPNA + 1.4 && t < STANG + 0.4; fl.position.set(((x + 0.025 * Math.sin(t * 0.7 + fas * 2) + VINDX(t) + 1.15) % 2.3 + 2.3) % 2.3 - 1.15, SIDA + (1 - u) * 1.0, z); fl.material.opacity = 0.8 * Math.min(1, u * 12, (1 - u) * 12); });
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  // #ov: kritan, glimtarna och klistermärket
  const kp = i => GUBBE.m.localToWorld(KNAPPAR[i].userData.p.clone()).add(v3(0, 0, 0.01));
  let ov = KR.rita(t);
  for (let i = 0; i < 5; i++) ov += KR.glimt(t, ALLA5 + 0.09 * i, kp(i), 1.6 * skR(kp(i)), 3);
  for (let i = 0; i < 5; i++) ov += KR.glimt(t, F59K + 0.09 * i, kp(i), 1.6 * skR(kp(i)), 3);   // "… och fem knappar!"
  ov += KR.glimt(t, SATT, kp(4), 1.6 * skR(kp(4)), 3) + vindstreck(t);   // fågeln sätter dit knappen
  if (halls(t) && t < BLAS_NER) { const [x, y] = KR.skarm(pipEnde()); BLAS_PIP.forEach(a => { ov += bagar(t, a, [x + 20, y], 1, 2.2); }); }
  { const [x, y] = KR.skarm(TRAD_V); [SVAR_PIP, SVAR_PIP2].forEach(a => { ov += bagar(t, a, [Math.min(x, 1820), kl(180, 700, y)], -1, 1.7); }); }   // pipen från trädet
  ov += [0, 1, 2, 3, 4].map(k => KR.glimt(t, FEMF + 0.06 * k, k === 1 ? blaVarld(t).p : TRADET.m.localToWorld(fagelLokal(k, t).p.clone()), 45, 3)).join('') + marke(t);
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: liggande vyer (16:9), samma fov ----
const KTOPP = GUBBE.m.localToWorld(KNAPPAR[0].userData.p.clone()), KBOT = GUBBE.m.localToWorld(KNAPPAR[4].userData.p.clone()), MAGE = { d: 0.56, dx: 0.135 };   // vyn mage: knappraden ca 60 % av bildens höjd
const VY = {
  bord: () => [v3(0, 4.62, 1.28), v3(0, 0.15, 0.06), 32],                                      // den stängda pärmen uppifrån (första och sista bilden)
  halv: () => [v3(0.12, SIDA + 0.52, 1.62), v3(0.12, SIDA + 0.21, 0.06), 32],                     // snögubben, kaninen och träden
  nara: () => [v3(GX + 0.04, SIDA + 0.36, GZ + 0.92), v3(GX + 0.04, SIDA + 0.23, GZ), 32],         // hela snögubben, fågeln på armen och kaninen bredvid
  mage: () => { const y = (KTOPP.y + KBOT.y) / 2, x = KBOT.x - MAGE.dx; return [v3(x, y + 0.05, GZ + MAGE.d), v3(x, y, GZ), 32]; },   // närbild på knapparna, ingen kanin i bild
  fagel: () => [v3(ARMP.x + 0.035, ARMP.y + 0.05, ARMP.z + 0.34), v3(ARMP.x + 0.035, ARMP.y + 0.025, ARMP.z), 32],   // närbild på den blå fågeln på armen, plats åt höger dit den tittar
  kanin: () => [v3(0.16, SIDA + 0.27, 0.86), v3(0.19, SIDA + 0.19, 0.10), 32],                       // närbild på kaninen (pratar, kritan ritar pipan)
  trad: () => [v3(0.56, SIDA + 0.40, 0.42), v3(0.575, SIDA + 0.34, -0.36), 32],                     // närbild på trädet: fåglarna landar
  hejda: () => [v3(0.20, SIDA + 0.45, 1.36), v3(0.20, SIDA + 0.26, -0.02), 32],                      // alla: snögubben, kaninen, pipan och fåglarna i trädet
  pipa: () => [v3(0.22, SIDA + 0.21, 0.60), v3(0.22, SIDA + 0.18, 0.10), 32],                       // närbild på kaninen och pipan (Sanna 6/12 "more close crop")
};
// raden har: kameran glider en bit mot saken Malin säger (halsduken, armarna, moroten, ögonen), räknat på det stående kortet
[[510, 500], [512, 700], [575, 340], [513, 284]].forEach(([px, py], i) => { VY['del' + i] = () => { const [p0, m0] = VY.nara(), l = gubbLokal(px, py), d = v3(GX + l.x, SIDA + l.y, GZ), m = m0.clone().lerp(d, 0.45);
  return [m.clone().add(p0.clone().sub(m0).multiplyScalar(0.85)), m, 32]; }; });
satt(PARM[1]); scen.updateMatrixWorld(true);
const KAM = kamera(cam, VY, { blur: n => n === 'nara' || n === 'mage' || n === 'fagel' || n === 'pipa' || n.startsWith('del') ? 0.006 : n === 'bord' ? 0.002 : 0.0045 }), { vy, glid } = KAM;
const stilla = () => { const v = KAM.VYER.at(-1); v.till = v.fran; };
vy(0, 'bord'); stilla();
glid(S('oppna') + 0.6, 2.0, 'halv');
vy(S('fin'), 'nara');                           // "Vad fin!": snögubben
HAR_T.forEach((h, i) => glid(h - 0.15, 1.5, 'del' + i));   // långsamt till varje sak när den sägs
vy(S('klar'), 'nara');                          // "Då är snögubben klar!": hela snögubben, kaninen skakar på huvudet
vy(S('saknas'), 'kanin');                       // "Vad saknas?": kaninen pratar, skuttar, föreslår fem
vy(S('rita'), 'nara'); glid(S('rita') + 0.05, 0.7, 'mage');   // klipp till snögubben och in till knapparna medan kritan kommer
vy(S('vind'), 'nara');                          // vinden tar knappen; fågeln kommer med den och landar på armen (samma bild)
vy(S('ledsen'), 'fagel');                       // närbild: fågeln är ledsen
vy(S('ledsen') + LED.kan, 'nara');              // kaninen och fågeln: kaninen blir ledsen med fågeln (omgång 9)
vy(S('ledsen') + LED.trad, 'trad');             // det tomma trädet: "Fågeln är ensam …"
vy(S('ropa'), 'fagel');                         // ropar: bara ett hest krr
vy(S('kanin'), 'nara');                         // kaninen ropar, fågeln hoppar till
vy(S('pipa'), 'kanin');                         // kritan ritar pipan
vy(S('blasa'), 'pipa');                         // närbild: kaninen blåser i pipan
vy(S('blasa') + BLA.ut, 'nara');                // fågeln piggnar till; svaret i samma bild
vy(S('familj'), 'trad');                        // familjen landar i trädet, den blå kommer sist
vy(S('fira'), 'hejda');                         // alla firar
vy(S('kul') + KUL.brr - 0.4, 'kanin');          // närbild: kaninen huttrar, "Ska du gå in och värma tassarna?"
vy(S('hejda'), 'hejda');                        // alla säger hej då
glid(STANG, 2.3, 'bord'); stilla();             // upp till pärmen: samma läge som första bilden

// ---- ljudet: Malin och effekterna ur raderna, kritans ritljud, mattan ----
const VOL = f => /kanin/.test(f) ? 1.2 : /(glimt|tindra)/.test(f) ? 0.7 : /prassel/.test(f) ? 0.9 : /klapp/.test(f) ? 0.8 : 0.7;
window.PROV = { RIT, LANDA, KRR, PIPA_T, BLAS_PIP, SVAR_PIP, LANDAR, BLA_UT, FEMF, ARMP: ARMP.toArray(), PIPA0: PIPA0.toArray(), DURATION, rader: RAD.map(r => [r.id, +r.s.toFixed(2), +r.d.toFixed(2)]) };
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT });
