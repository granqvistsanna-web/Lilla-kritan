// 063 Hösten i boken, grind 6: hela scenen i Kritans bok. Uppslaget som storyboarden (storyboard/scen.js, grind 5 godkänd),
// motorn delad med 062–065 (produktion/three-rum/popupbok/uppslag.js): korten, kritan, rävens v2-rigg på ett kort, kameran som vyer.
// Scenens t = 0 är rad 01a (loggan, rad 00, läggs på i sammansättningen).
//   node avsnitt/063-hosten-i-boken/scener/render.mjs avsnitt/063-hosten-i-boken/scener/boken --snabb
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, lad, ruta, dataUrl, kontur, bredare, urklipp, djup, mark, mat, vik, stall, kortmotor,
  PARM, SLUTET, fallning, figurKort, renaOgon, vink, gaRikt, kritan, ljuset, djupskarpa, kamera, starta } from '/produktion/three-rum/popupbok/uppslag.js';
import { halsduk } from '/avsnitt/063-hosten-i-boken/prov/halsduk/halsduk.js';

// Luftigare uppslag (Sanna 28/11 "clean up höst too", samma recept som 062 och 065): inga granar, två gula lövträd ut mot sidorna
// som ramar (det bakom högen flyttat ut till höger) med en sten vid foten, eken × 0,85 på samma plats (dess händelser oförändrade), lövhögen
// × 0,8, räven × 0,9, sakerna × 0,85, ekollonen mindre och förskjutna, kameran lite längre bort
const LUFT = (new URLSearchParams(location.search).get('prov') || '') !== 'gammal';   // gäller (Sanna 28/11 "Yes, make default"); ?prov=gammal visar det gamla
const L85 = LUFT ? 0.85 : 1, KDRAG = LUFT ? 1.065 : 1;

// ---- raderna ----
const RD = rader(await import('/avsnitt/063-hosten-i-boken/storyboard/rader.mjs')), { RAD, S, LN, MAL, SVAR, DURATION, rad, GLES, UPP16, UPPR8, DR1, DOPP_R7, PRAT, HOG_HOPP, VINK_EFTER, LAGG, EN, DE, PL, ORD } = RD;   // ORD: tiderna inne i replikerna, svenska och engelska (rader.mjs)

// ---- renderaren ----
const SC = scenen(), { scen, cam } = SC;

// ---- bilderna ----
const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/', RQ = '/assets/rekvisita/';
const [GRAN, STEN, HIMMEL, KULLE_BAK, KULLE_FRAM, MOLN1, MOLN2, MOLN3, EK_GRON, EK_HOST, TRAD, LOVHOG, SVAMP, EKOLLON, STUBBE,
  LOV_R, LOV_G, LOV_B] = await Promise.all([
  B + 'skogen-gron-saker/gran.png', B + 'skogen-saker/sten.png',
  ...['himmel', 'kulle-bak-host', 'kulle-fram-host', 'moln-stor', 'moln-mellan', 'moln-liten', 'ek-gron', 'ek-host', 'trad-gult', LUFT ? 'lovhog-bok' : 'lovhog', LUFT ? 'svampklase' : 'svamp', 'ekollon'].map(n => P + n + '.png'),
  RQ + 'stubbe/cut/stubbe.png', ...['rott', 'gult', 'brunt'].map(n => `${RQ}lov/cut/lov-${n}.png`)].map(lad));
const [LOV_I, EKORRE_I] = await Promise.all([bild(RQ + 'lov/cut/lov-orange.png'), bild(RQ + 'ekorre-orange/cut/ekorre-orange.png')]);
const LOV_O = tex(trim(LOV_I));
const HD_C = await halsduk();   // halsduken i kod, färg B (samma ruta som halsduk-bok.png, så att konturen passar)
const HALSDUK = tex(trim(HD_C));
const KONTUR = Object.fromEntries(await Promise.all([['lov', 'lov/cut/lov-orange-kontur.json'], ['halsduk', 'halsduk/cut/halsduk-kontur.json']].map(async ([n, f]) => [n, await kontur(RQ + f)])));
// regndelen (Sanna 28/11 "light rain … hopping in water puddle", "Ja, med stövlar"): de gula stövlarna, solen
const ST_D = RQ + 'stovlar-gula/cut/', ST_PAR_I = await bild(ST_D + 'stovlar-gula-kort-par.png'), ST_FARG_I = await bild(ST_D + 'stovel-gul-kort-farg.png');
// Samma ansiktsmått och öppna, glada ögon som sommarens sol (062) och vårens sol (065).
const SOL_I = await bild(P + 'sol-bok.png');
const SOL_M = tex(trim(solAnsikte(SOL_I, 512, 512, 1.37)));   // ansiktet ritas bara här (Sanna 30/11 "triple face": solen fick det två gånger)
KONTUR.stovlar = await kontur(ST_D + 'stovlar-gula-kort-par-kontur.json');
const ST_URL = await dataUrl(ST_D + 'stovlar-gula-kort-par.png'), ST_FARG_URL = await dataUrl(ST_D + 'stovel-gul-kort-farg.png'), ST_R = ruta(ST_PAR_I);
const LOV_URL = await dataUrl(RQ + 'lov/cut/lov-orange.png'), HD_URL = HD_C.toDataURL();
const LOVSMA_URL = await Promise.all(['rott', 'gult', 'brunt'].map(n => dataUrl(`${RQ}lov/cut/lov-${n}.png`)));
// ekorren får ett öga (Sanna 27/11 "eyes on squirrel"): bilden har inget, riggfilen anger ögat (819, 420, r 26). Ett mörkt öga med
// glans, som solens i 062, och en blinkning (ögat stängt = en böjd linje)
const ekorre = blund => { const c = duk(EKORRE_I.width, EKORRE_I.height), x = c.getContext('2d'), [ex, ey] = [812, 418]; x.drawImage(EKORRE_I, 0, 0);
  x.fillStyle = 'rgba(232,110,90,0.35)'; x.beginPath(); x.ellipse(ex + 14, ey + 46, 24, 15, 0, 0, 7); x.fill();
  x.strokeStyle = '#3A2414'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(ex + 14, ey + 72); x.quadraticCurveTo(ex + 30, ey + 86, ex + 45, ey + 68); x.stroke();
  if (blund) { x.strokeStyle = '#3A2414'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.arc(ex, ey - 4, 15, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke(); }
  else { x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(ex, ey, 14, 19, 0, 0, 7); x.fill();
    x.fillStyle = '#FFF'; x.beginPath(); x.arc(ex - 4, ey - 7, 5.5, 0, 7); x.fill(); }
  return tex(trim(c)); };
const EKORRE = ekorre(false), EKORRE_BLUND = ekorre(true);

const NEDRE_KANT = 0.07;   // lövkantens höjd (andel av bilden) ovanför den nedre halvan
function nedre(map, andel) {   // lövhögens främre halva, som räven sjunker ner bakom, med en ojämn lövkant upptill (en rak klippkant syntes tvärs över rävens ansikte)
  const i = map.image, W = i.width, h = Math.round(i.height * andel), a = Math.round(i.height * NEDRE_KANT), c = duk(W, h + a), x = c.getContext('2d'), n = 11;
  x.beginPath(); x.moveTo(0, h + a); x.lineTo(0, a * 0.8);
  for (let k = 0; k < n; k++) { const x0 = W * k / n, x1 = W * (k + 1) / n, topp = a * [0.05, 0.3, 0.15][k % 3] - a * 0.6;
    x.quadraticCurveTo((x0 + x1) / 2, topp, x1, a * [0.75, 0.9, 0.7][(k * 2) % 3]); }
  x.lineTo(W, h + a); x.closePath(); x.clip(); x.drawImage(i, 0, i.height - h - a, W, h + a, 0, 0, W, h + a); return tex(c);
}
skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
const { insida, satt } = await skapaBok(scen, { farg: '#8A5A34', figur: LOV_I, doodles: true, oppna: PARM });

// ---- uppslaget (som storyboarden) ----
const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['52,40,14', 0.42, 0.16] });
const BAK = [kort(bredare(KULLE_BAK, 5.2), 2.15 / 5.2, 0, -0.6), kort(bredare(KULLE_FRAM, 6.2), 1.95 / 6.2, 0.05, -0.47)];
BAK.forEach(k => { k.m.receiveShadow = false; });   // ingen mörk fläck av ekens skugga på kullen (QA 29/11, fynd 14; som 062 och 064)
const HIMLEN = pa(bredare(HIMMEL, 1.5), 1.53, 0, 0.07 + 1.53 / 2, 0.004, LUFT ? 2.5 : 2.3, '#E4EAEC');   // ?prov=l: bredare, granarna dolde förut pärmens kant bredvid himlen   // höstljus: svalare och lite blekare
// Sanna 28/11 "no cloud overlap for any videos, no cloud over sun": molnen drev förr 0,01–0,012/s åt var sitt håll och gled in i varandra.
// Nu fasta platser fria från varandra (och solen), eget djup per moln och bara en lugn gungning ±0,05, som 062.
const MOLNEN = [[MOLN1, 0.22, -0.66, 0.9], [MOLN2, 0.16, -0.2, 1.05], [MOLN3, 0.13, 0.62, 1.0]].map(([m, h, x, y], i) => ({ m: pa(m, h, x, y, 0.016 + 0.006 * i), x, i }));
const GRAHIMMEL = (() => { const i = HIMLEN.material.map.image, c = duk(i.width, i.height), x = c.getContext('2d'); x.filter = 'saturate(0.28) brightness(1.5)'; x.drawImage(i, 0, 0); x.filter = 'none';   // regnhimlen: samma himmel i ljust grått, tonas över (färgen på kortet gjorde den bara mörkblå)
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(190,203,212,0.45)'; x.fillRect(0, 0, c.width, c.height);
  const m = new THREE.Mesh(HIMLEN.geometry, mat(tex(c), { transparent: true, opacity: 0, depthWrite: false })); m.receiveShadow = true; m.visible = false; m.position.z = 0.003; HIMLEN.add(m); return m; })();
// solen efter regnet (QA 29/11, fynd 11): receptets sol för alla bokavsnitt, sol-bok.png med ansiktet i kod (solAnsikte, kopia av 065:s
// uppslaget.js, så att 063 inte läser ett annat avsnitts fil), 0,42 hög i luckan mellan molnen högt upp till höger; går upp bakom kullarna (rad r9)
function solAnsikte(i, cx, cy, k) {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.translate(cx, cy); x.scale(k, k); x.translate(-433, -434); cx = 433; cy = 434; x.lineCap = x.lineJoin = 'round';
  x.fillStyle = 'rgba(236,92,96,0.5)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50, 42, 28, 0, 0, 7); x.fill(); }
  for (const s of [-1, 1]) { const ex = cx + s * 78, ey = cy - 30; x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(ex, ey, 24, 32, 0, 0, 7); x.fill();
    x.fillStyle = '#FFF'; x.beginPath(); x.arc(ex + 8, ey - 12, 9, 0, 7); x.fill(); }
  x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, 62, 0.22 * Math.PI, 0.78 * Math.PI); x.stroke();
  return c;
}
const SOL_POS = [0.26, 0.76], SOL_H = 0.4;
const SOLEN = pa(SOL_M, SOL_H, SOL_POS[0], SOL_POS[1], 0.01);
SOLEN.visible = false;
const SKOG = LUFT ? [kort(TRAD, 0.74, -0.855, -0.29, { vaj: 3 })]   // 30/11: längre fram = lägre i bild ("lower tree to the left a bit"), stenarna borta ("remove number of stones")   // Sanna 28/11 "move left tree in more", "in to the right"   // vänster ram och stenarna vid trädens fötter
  : [[-1.0, -0.36, 0.5], [-0.8, -0.42, 0.6], [0.88, -0.38, 0.56], [1.02, -0.32, 0.44]].map(([x, z, h]) => kort(GRAN, h, x, z));
const TRADET = LUFT ? kort(TRAD, 0.92, 0.98, -0.43, { vaj: 1 }) : kort(TRAD, 0.62, 0.42, -0.4, { vaj: 1 });   // större (Sanna 28/11 "make tree larger")
if (LUFT) { TRADET.m.visible = false; if (TRADET.flik) TRADET.flik.visible = false; }   // trädet vid stubben borta (Sanna 28/11 "remove the tree")
// eken: grön från början (Sanna 27/11: "a green tree changed to autumn colors"). ek-gron.png är ek.png nedskalad till ek-host.png:s
// ruta med samma tunna kant, så att de ligger exakt på varandra. Höstfärgen breder ut sig från kritans löv (rad 05) i en växande
// cirkel med mjuk kant, ritad på kortets egen bild, och lövet ritas in i kronan när den är klar
const EK = LUFT ? { x: -0.32, z: -0.2, h: 0.75 } : { x: -0.42, z: -0.2, h: L85 };   // Sanna 28/11 "orange tree is too far left, make a bit smaller and move in"
const EKHOST_C = duk(EK_HOST.image.width, EK_HOST.image.height), EKHOST_T = tex(EKHOST_C);
const EKHOST = kort(EKHOST_T, EK.h, EK.x, EK.z), EKFARG_C = duk(EKHOST_C.width, EKHOST_C.height);
const LOVPOS = v3(EK.x + 0.2 * EK.h, SIDA + 0.76 * EK.h, EK.z + 0.006)   // QA 29/11 fynd 10: lite högre, så att skaftet inte slutar på ett ekollon i ek-gron.png
  , LOVH = 0.15 * EK.h;   // kritans löv på en gren
const LOVET = kort(LOV_O, LOVH, LOVPOS.x, LOVPOS.z, { y: LOVPOS.y, flik: false });
const LOVRUTA = ruta(LOV_I), HD_R = ruta(HD_C);
let kronaK = -1;
function krona(k) {   // 0 = grön, 1 = hela kronan höstfärgad (med kritans löv inritat)
  k = k01(Math.round(k * 90) / 90); if (k === kronaK) return; kronaK = k;
  const x = EKHOST_C.getContext('2d'), iw = EKHOST_C.width, ih = EKHOST_C.height, w = EK.h * iw / ih;
  const cx = ((LOVPOS.x - EK.x) / w + 0.5) * iw, cy = (1 - (LOVPOS.y - SIDA + LOVH / 2) / EK.h) * ih;
  x.clearRect(0, 0, iw, ih); x.drawImage(EK_GRON.image, 0, 0, iw, ih);
  if (k > 0) { const F = 140, R1 = (Math.hypot(iw, ih) + F) * mjuk(k), y = EKFARG_C.getContext('2d'), g = y.createRadialGradient(cx, cy, Math.max(0, R1 - F), cx, cy, R1);
    g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)');
    y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, iw, ih); y.drawImage(EK_HOST.image, 0, 0);
    y.globalCompositeOperation = 'destination-in'; y.fillStyle = g; y.fillRect(0, 0, iw, ih); x.drawImage(EKFARG_C, 0, 0); }
  EKHOST_T.needsUpdate = true;
}
platt(tex(mark('#B99A45', '#CDB264', '#8F8A3A')), 2.26, 0, 0.0, 1.5, SIDA + 0.0004);   // marken: höstgräs, ockrabrunt med gröna fläckar
const STUBBEN = kort(STUBBE, LUFT ? 0.2 : 0.17, LUFT ? 0.88 : 0.78, LUFT ? -0.22 : -0.08);   // ?prov=l: bakom svampen och fri från trädstammen (Sanna 28/11 "polish position of stubbe")   // Sanna 28/11 "move stubbe more to the right"
if (LUFT) { STUBBEN.m.visible = false; if (STUBBEN.flik) STUBBEN.flik.visible = false; }   // stubben borta och svampen mindre (Sanna 28/11, 3:08)
// svampen en bit till vänster om stubben med luft emellan (Sanna 28/11 "move mushroom more to the left", "create some air between them")
const SVAMPEN = kort(SVAMP, LUFT ? 0.125 : 0.17, LUFT ? 0.8 : 0.74, 0.16, { flik: false });   // Sanna 28/11 "cluster of mushrooms": en klase om fyra i en bild (Flow)   // Sanna 28/11 "make svamp smaller"   // 0,13 skymdes av svansen (QA förbättring 5); en bit åt höger så att den står bredvid räven, inte framför benen
const HOG = { x: LUFT ? 0.355 : 0.37, z: 0.34 }, HOGH = LUFT ? 0.222 : 0.32;   // "en stor lövhög": nästan lika hög som räven (0,26 var mindre än räven), fri från svampen och räven på mitten
const HOGBAK = kort(LOVHOG, HOGH, HOG.x, HOG.z), HOGFRAM = kort(nedre(LOVHOG, 0.5), HOGH * (0.5 + NEDRE_KANT), HOG.x, HOG.z + 0.06, { flik: false });
const EKOLLON_POS = LUFT ? [[-0.53, 0.03], [-0.38, 0.13], [-0.3, -0.08]] : [[-0.5, 0.06], [-0.38, 0.1], [-0.26, 0.05]];   // ?prov=l: förskjutna, inte på en rad
const EKOLLONEN = EKOLLON_POS.map(([x, z]) => kort(EKOLLON, LUFT ? 0.042 : 0.05, x, z, { flik: false }));
// Sanna 28/11 "3 separate ekollon" och "slight different angle": tre olika ekollon, lutade åt olika håll runt sin mitt, så att de ligger på marken
if (LUFT) (await Promise.all(['rund', 'smal', 'skaft'].map(n => lad(P + `ekollon-${n}.png`)))).forEach((map, i) => {
  const h = [0.052, 0.056, 0.058][i] * 1.15, w = h * map.image.width / map.image.height, a = [0.3, -0.22, 0.42][i], { m } = EKOLLONEN[i];
  const g = new THREE.PlaneGeometry(w, h); g.rotateZ(a); g.translate(0, Math.hypot(w / 2 * Math.sin(a), h / 2 * Math.cos(a)) * 0.97, 0);
  const k = kort(map, h, ...EKOLLON_POS[i], { flik: false }); scen.remove(m); k.m.geometry = g; k.m.children.forEach(c => { if (c.geometry?.type === 'PlaneGeometry') c.geometry = g; }); EKOLLONEN[i] = k; });
// förgrund (Sanna 28/11 "need more fg assets", som 062:s tuvor): grästuvor och små stenar längs sidans främre del och kanterna,
// utanför lövhögen, rävens vägar och ekollonen; busken bakom stubben döljer sidans kant till höger. [bild, höjd, x, z]
const [GRAS, BUSKE] = LUFT ? await Promise.all(['/assets/stiltest-premium/cut/egen/gras.png', P + 'buske-host.png'].map(lad)) : [];
const FORGRUND = LUFT ? [[GRAS, 0.13, -0.9, 0.42], [GRAS, 0.11, -0.94, -0.02], [GRAS, 0.15, -0.6, 0.5], 
  [GRAS, 0.12, 0.26, 0.62], [GRAS, 0.13, 0.9, 0.4], [BUSKE, 0.26, 0.96, -0.4]].map(([m, h, x, z]) => kort(m, h, x, z)) : [];   // Sanna 28/11 "a bit less grass, and nothing outside book": allt inom sidan
const EKORREN = kort(EKORRE, 0.15 * L85, EK.x - 0.1, EK.z - 0.06, { flik: false });
// tre löv på marken, stående kort (0,07 platta syntes inte, QA förbättring 1): det röda vid eken, det gula framme till höger (framför högen, inte framför räven), det bruna vid stubben mellan räven och svampen (syns också i helbilden i rad 19)
// Sanna 28/11 "the leaves on ground need to be more visible": större (0,18 i stället för 0,136), starkare färg (det bruna mörkare mot den
// senapsgula marken), en tydlig vit klistermärkeskant utanför den inbakade (vita-kanter: ca 3 px + 1 % av höjden i bild) och en mjuk
// kontaktskugga snett bakom, utspridda på fri mark till vänster om räven (förut skar bildkanten det röda och det gula, och det bruna låg bakom högen).
// Ingen ligger på halsdukens plats (rad 10–13), rävens vägar eller vid ekollonen
const LOVKANT = 7;   // den vita kantens bredd i bildens egna px (ca 3,5 px i helbilden, plus den inbakade)
function lovKant(map, ton) {
  const i = map.image, R = LOVKANT, P = R + 3, c = duk(i.width + 2 * P, i.height + 2 * P), x = c.getContext('2d');
  for (let a = 0; a < 24; a++) x.drawImage(i, P + R * Math.cos(a * Math.PI / 12), P + R * Math.sin(a * Math.PI / 12));
  x.globalCompositeOperation = 'source-in'; x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'source-over'; x.filter = ton; x.drawImage(i, P, P); x.filter = 'none'; return tex(c);
}
function lovSkugga(map) {   // mjuk mörk siluett, samma ruta som lovKant + 2 × B
  const i = map.image, B = 14, P = LOVKANT + 3 + 2 * B, c = duk(i.width + 2 * P, i.height + 2 * P), x = c.getContext('2d');
  x.filter = `blur(${B}px)`; x.drawImage(i, P, P); x.filter = 'none';
  x.globalCompositeOperation = 'source-in'; x.fillStyle = 'rgba(60,42,12,0.5)'; x.fillRect(0, 0, c.width, c.height); return tex(c);
}
const LOVH_MARK = 0.18;
const MARKLOV = [[LOV_R, -0.42, 0.4, 0.4, 'saturate(1.1) brightness(0.92)'], [LOV_G, -0.03, 0.54, -0.4, 'saturate(1.2) brightness(0.95)'],
  [LOV_B, -0.21, 0.51, -0.25, 'saturate(1.2) contrast(1.2) brightness(0.72)']].map(([m, x, z, rz, ton]) => {
  const map = lovKant(m, ton), h = LOVH_MARK * map.image.height / m.image.height, k = kort(map, h, x, z + h / 2, { flik: false });
  k.m.rotation.set(-Math.PI / 2, 0, rz); k.m.position.y = SIDA + 0.0015; k.y = k.m.position.y;
  const sk = lovSkugga(m), hs = h * sk.image.height / map.image.height, ws = hs * sk.image.width / sk.image.height, g = new THREE.PlaneGeometry(ws, hs); g.translate(0, h / 2, 0);
  const s = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: sk, transparent: true, depthWrite: false }));
  s.rotation.copy(k.m.rotation); s.position.set(k.m.position.x + 0.007, SIDA + 0.0009, k.m.position.z + 0.01); s.renderOrder = 1; scen.add(s); k.skugga = s;   // utan polygonOffset: den drog fram skuggan över lövet, och kanten hoppade varje bildruta (Sanna 30/11 "glitches on leaves")
  return k; });   // ligger platt (Sanna 28/11 "all leaves lay on ground"); mitten i (x, z)
// Halsduken står mot kameran från teckningen tills den glider till räven. Den ligger aldrig platt (Sanna 29/11).
const HDPOS = [-0.15, 0.43], HDW = LUFT ? 0.235 : 0.26;   // större teckning (0,2 var för liten för att läsas i bilden)
const HALSDUKKORT = kort(HALSDUK, HDW * HALSDUK.image.height / HALSDUK.image.width, ...HDPOS, { y: SIDA + 0.003 });
Object.assign(HALSDUKKORT.m.material, { emissiveMap: HALSDUK, emissive: new THREE.Color(0.3, 0.3, 0.3) });   // samma ljus som rävens kort: ingen färgskiftning när kortet byts mot riggens halsduk

// stövlarna: paret (osynligt, ytan kritan ritar på) och en halva var, som glider till var sin fot (rad r6)
const STPOS = [-0.15, 0.43]   // QA 29/11 fynd 10: framåt, så att kritan inte ritar runt ett ekollon (också halsduken)
  , STW = 0.19, STH = STW * ST_PAR_I.height / ST_PAR_I.width;
const ST_PAR = kort(tex(trim(ST_PAR_I)), STH, ...STPOS, { flik: false }); ST_PAR.m.visible = false;
const ST_HALV = [0, 1].map(i => { const c = duk(1165, ST_PAR_I.height); c.getContext('2d').drawImage(ST_PAR_I, -1165 * i, 0); const map = tex(c);
  const k = kort(map, STH, STPOS[0] + (i - 0.5) * STW / 2, STPOS[1]); Object.assign(k.m.material, { emissiveMap: map, emissive: new THREE.Color(0.3, 0.3, 0.3) }); return k; });

// löv i luften (fallande, lövyran): små kort ur löven
const LOVSORT = [LOV_O, LOV_R, LOV_G, LOV_B];
const smalov = (n, s) => Array.from({ length: n }, (_, i) => { const map = LOVSORT[i % 4], m = new THREE.Mesh(new THREE.PlaneGeometry(s * map.image.width / map.image.height, s), urklipp(map));
  m.castShadow = true; m.customDepthMaterial = djup(map); m.visible = false; scen.add(m); return m; });
const FALLER = smalov(13, 0.085), YRA = smalov(10, 0.06), SINGEL = smalov(2, 0.085);   // större löv, så att de syns i helbild (0,045 försvann)
FALLER.slice(9).forEach(m => m.scale.setScalar(1.6));   // kronans löv i rad 05 syns i ekens vy (0,085 var för små där)
// vinden: öppna krumelurer i vit krita på en genomskinlig skiva
const VIND = (() => { const c = duk(2048, 700), x = c.getContext('2d'); x.strokeStyle = '#FFFFFF'; x.lineCap = 'round'; x.lineWidth = 14;
  for (const [cx, cy, s] of [[300, 220, 1], [900, 420, 0.8], [1450, 180, 1.1], [1800, 480, 0.7]]) {
    x.beginPath(); x.moveTo(cx - 220 * s, cy + 30 * s); x.bezierCurveTo(cx - 80 * s, cy - 40 * s, cx + 60 * s, cy + 40 * s, cx + 120 * s, cy);
    x.arc(cx + 120 * s, cy - 40 * s, 40 * s, Math.PI / 2, -Math.PI, true); x.stroke(); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.68), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, opacity: 0, depthWrite: false }));
  m.position.set(0, SIDA + 0.42, 0.15); m.visible = false; scen.add(m); return m; })();
// andningspuffen: ett litet krit-moln (tre runda klickar) i stället för en vit kula
const PUFF = (() => { const c = duk(256, 160), x = c.getContext('2d');
  kritYta(x, 256, 160, '#D3E3F0', '#B4CDE2', '#EEF4FA', 0.4); x.globalCompositeOperation = 'destination-in'; x.beginPath();
  for (const [cx, cy, r] of [[78, 96, 44], [140, 70, 52], [190, 102, 40]]) { x.moveTo(cx + r, cy); x.arc(cx, cy, r, 0, 7); }
  x.fill();   // en enda bana: varje egen fyllning med destination-in skulle bara lämna klickarnas överlapp
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 0.025), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, opacity: 0, depthWrite: false, depthTest: false }));
  m.renderOrder = 10; m.visible = false; scen.add(m); return m; })();   // alltid framför räven (kortet ligger närmare kameran än nosens punkt)
let NOS = [510, 459];   // nosens mitt i riggens px, läses ur riggen varje bildruta (ansiktet glider med blicken)

// ---- räven: v2-riggen på ett kort ----
const L = await v2rigg('raven-rut'), FOT = L.FOTTER || 925, TOPP = 80, G = L.figur(512, FOT, 1, $('figurer'));
// Sanna 28/11 "hösten halsduk needs work, looks very messy. flow version is drawn use it on fox too": räven bär samma bild som kritan ritar
// (Flow-halsduken i färg B, HD_C), lagd över halsen: bredden 0,77 (kroppen 222–794 vid halsen, ändarna sticker ut lite runt sidorna),
// höjden 0,62 så att bågen blir flackare och ändarna inte når kindbandet; bandets mitt (bildens y 490) på riggens y 600
const HD_SX = 0.77, HD_SY = 0.62, HD_Y = 600;
G.querySelector('.mage').insertAdjacentHTML('afterend', `<image id="halsen" href="${HD_URL}" x="${507 - 523.5 * HD_SX}" y="${HD_Y - 490 * HD_SY}" width="${1024 * HD_SX}" height="${1024 * HD_SY}" preserveAspectRatio="none" display="none"/>`);
// stövlarna på fötterna: framför kroppen, följer benens rörelse (riggens ben döljs när de är på), tårna utåt
const ST_B = 150, ST_SKAFT = 0.34, ST_SULA = FOT + 4, ST_BEN = [420, 617], ST_HRIG = ST_B * ST_FARG_I.height / ST_FARG_I.width;
G.querySelector('.kropp').insertAdjacentHTML('afterend', ST_BEN.map((x, i) => `<g class="stovel" display="none"><image href="${ST_FARG_URL}" width="${ST_B}" height="${ST_HRIG}" transform="translate(${x} ${ST_SULA - ST_HRIG}) scale(${i ? 1 : -1} 1) translate(${-ST_B * ST_SKAFT} 0)"/></g>`).join(''));
// löven på huvudet (rad 17): i kroppen, efter ansiktet (ansiktet har en mask)
G.querySelector('.kropp').insertAdjacentHTML('beforeend', `<g id="huvudLov">${[[440, 196, -35], [516, 178, 10], [594, 198, 38]].map(([x, y, r], i) =>
  `<image class="hlov" href="${LOVSMA_URL[i]}" x="-48" y="-48" width="96" height="96" transform="translate(${x} ${y}) rotate(${r})" data-x="${x}" data-y="${y}" data-r="${r}"/>`).join('')}</g>`);
// lika hög som rut.png-kortet i storyboarden (0,34)
const RAVKORT = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: LUFT ? 0.306 : 0.34, kontakt: false }), { m: rav, fig2varld, BL, nick, ENHET } = RAVKORT;
// Sanna 29/11, 2:11: en mjuk kontaktskugga följer fötterna. Ingen hård rävsiluett på lövhögen.
rav.castShadow = false;
const RAVSKUGGA = (() => { const c = duk(256, 128), x = c.getContext('2d'); x.save(); x.scale(1, 0.5);
  const g = x.createRadialGradient(128, 128, 12, 128, 128, 124); g.addColorStop(0, 'rgba(65,43,20,0.38)'); g.addColorStop(0.5, 'rgba(65,43,20,0.18)'); g.addColorStop(1, 'rgba(65,43,20,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); x.restore();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.075), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 1; scen.add(m); return m; })();
L.rita(G, L.NEUTRAL, L.POSE0);
// halsdukens kort landar i samma ruta som bilden på räven (inget hopp vid bytet)
const HD_MAL = { x: 507, y: HD_Y + (525.5 - 490) * HD_SY, b: 781 * HD_SX * ENHET, h: 481 * HD_SY * ENHET };   // HD_C:s ruta 133–914 × 285–766, som på räven

// ---- ljuset (lite lägre och varmare höstsol) och skärpedjupet ----
const LJUSET = ljuset(scen, { himmel: ['#FFF8EC', '#D8B892', 2.2], sol: ['#FFE8CC', 2.2] });
const DOF = djupskarpa(SC);

// ---- rävens platser och rörelser ----
const PLATS = { in: [-0.64, 0.2], mitt: [0.08, 0.2], 'fore-hog': [0.06, 0.48], hog: [HOG.x, HOG.z + 0.02], 'framfor-hog': [0.14, 0.42], ekollon: [-0.11, 0.15], svamp: LUFT ? [0.6, 0.04] : [0.5, 0.06], pol: [-0.13, 0.3], polkant: [-0.01, 0.28], fram: [0.26, 0.49] };   // polkant: räven doppar foten i pölens kant (r7); fram: framför lövhögen på vägen tillbaka i regnet (r2)   // ekollon: så att det tredje ekollonet syns bredvid räven
// hopp: xz flyttas inom [xz0, xz1] av hoppet (in i högen: först fram, sedan rakt ner; ut ur högen: först upp, sedan fram)
const HOPP = [
  { t0: S('16') + UPP16 + 0.1, t1: S('16') + UPP16 + 0.8, fran: PLATS['fore-hog'], till: PLATS.hog, h: 0.165, xz: [0.15, 0.75] },   // efter ansatsen (UPP16) in i högen över främre halvan, landar på "Hopp!"
  { t0: MAL('16b', 26) + ORD.hopp[0], t1: MAL('16b', 26) + ORD.hopp[1], fran: PLATS.hog, till: PLATS.hog, h: 0.14, xz: [0, 1] },   // en gång till … hopp! "hopp" är 1,63–1,80 s in (uppmätt): i luften på ordet, landar när det slutar
  { t0: S('17') - 1.4, t1: S('17') - 0.7, fran: PLATS.hog, till: PLATS['framfor-hog'], h: 0.165, xz: [0.35, 1] },   // ut ur högen, över främre halvan, i högens vy: har landat och satt sig 0,7 s före klippet (QA 29/11, fynd 8)
  { t0: MAL('r8', 63) + ORD.plask63[0], t1: MAL('r8', 63) + ORD.plask63[1], fran: PLATS.polkant, till: PLATS.pol, h: 0.05, xz: [0.1, 0.95] },   // efter ansatsen (UPPR8) i pölen, landar på "plask"
  { t0: MAL('r8b', 59) + ORD.plask59[0], t1: MAL('r8b', 59) + ORD.plask59[1], fran: PLATS.pol, till: PLATS.pol, h: 0.065, xz: [0, 1] },
  { t0: S('r9b') + 2.75, t1: S('r9b') + 3.2, fran: PLATS.pol, till: PLATS.mitt, h: 0.03, xz: [0.1, 0.9] },   // kliver ur med ett litet hopp
  { t0: S('23c') + HOG_HOPP[0], t1: S('23c') + HOG_HOPP[1], fran: PLATS['fore-hog'], till: PLATS.hog, h: 0.165, xz: [0.15, 0.75] },   // hej då (2/12): in i högen för att sova, som rad 16
];
const GA = [   // går lugnt: [start, slut, från, till]
  [S('07') + 0.15, S('07') + 2.55, PLATS.in, PLATS.mitt],   // entrén (Sanna 28/11, samma i alla bokavsnitt): in i halvbilden från vänster, där marken är fri (högen står till höger)
  [S('15') + 0.5, S('15') + 1.7, PLATS.mitt, PLATS['fore-hog']],   // fram till högen (hoppar in framifrån, över den låga främre halvan)
  [S('21') + 0.2, S('21') + 1.9, PLATS['framfor-hog'], PLATS.ekollon, [-0.1, 0.42]],   // båge åt vänster framför högen (inte genom den), bakom det gula lövet   // i en båge: först åt vänster framför lövhögen, sedan bakåt (Sanna 28/11: inte genom högen)
  [S('22b') + 1.0, S('22b') + 2.6, PLATS.ekollon, PLATS.svamp],
  [S('r2') - 0.1, S('r2') + 2.3, PLATS.svamp, PLATS.fram, [0.78, 0.44]],   // tillbaka till mitten i regnet i en båge framför lövhögen, inte bakom den (QA 29/11:
  [S('r2') + 2.3, S('r2') + 4.3, PLATS.fram, PLATS.mitt, [0.04, 0.46]],   // bakom högen syntes bara huvudet, som om räven stod i den)
  [S('r7') + 3.3, S('r7') + 4.0, PLATS.mitt, PLATS.polkant],   // ett litet steg fram till pölens kant, sedan doppar räven foten (rad r7)
  [S('23c') + 1.0, S('23c') + 2.2, PLATS.mitt, PLATS['fore-hog']],   // hej då: fram till högen efter "Ja, det låter mysigt!"
];
function ravPos(t) {   // hoppen och gångerna i tidsordning
  const E = [...HOPP.map(H => ({ a: H.t0, b: H.t1, f: H.fran, g: H.till, y: u => H.h * Math.sin(Math.PI * u), m: u => mjuk((u - H.xz[0]) / (H.xz[1] - H.xz[0])) })),
    ...GA.map(([a, b, f, g, c]) => ({ a, b, f, g, c, y: () => 0, m: gaM }))].sort((p, q) => p.a - q.a);   // gången: riggens steg gungar kroppen själv
  let [x, z] = PLATS.in, y = 0;
  for (const e of E) { if (t >= e.b) [x, z] = e.g; else if (t >= e.a) { const u = (t - e.a) / (e.b - e.a), m = e.m(u);
    const c = e.c || [(e.f[0] + e.g[0]) / 2, (e.f[1] + e.g[1]) / 2];   // c: båge runt något (kvadratisk Bézier)
    x = (1 - m) ** 2 * e.f[0] + 2 * m * (1 - m) * c[0] + m * m * e.g[0]; z = (1 - m) ** 2 * e.f[1] + 2 * m * (1 - m) * c[1] + m * m * e.g[1]; y = e.y(u); } }
  return [x, y, z];
}
// gången som 062 (runda 10): stegfasen räknas ur hur långt räven har gått, inte ur t, så att fötterna inte trampar på stället när den
// börjar och slutar mjukt; jämnt antal steg (ca 0,12–0,18 per steg, högst 2,4 steg/s). Speglas aldrig: riktningsposen åt gångens håll
const gaM = u => (u = k01(u), 0.15 * u + 0.85 * mjuk(u));
const gaN = ([a, b, f, g]) => 2 * Math.max(1, Math.round(Math.min(Math.hypot(g[0] - f[0], g[1] - f[1]) / 0.24, (b - a) * 1.2)));
function gang(f, p, t, w) {
  const [a, b, fr, ti] = w, d = b - a, tl = t - a, kant = Math.min(tl, d - tl), rs = Math.abs(ti[0] - fr[0]) > 0.1 ? Math.sign(ti[0] - fr[0]) : 0;
  const [, gp] = L.steg(gaN(w) * gaM(tl / d) / 2.4, mjuk((kant + 0.05) / 0.3), 0.8 * rs * mjuk((kant + 0.1) / 0.4));
  return [{ ...f, titt: [10 * rs * mjuk((kant + 0.2) / 0.3), 2] }, L.blandaPose(p, gp, mjuk((kant + 0.2) / 0.3))];
}
// ett lövprassel per steg (foten sätts ner när stegfasen passerar ett helt steg), fyra olika bitar ur prassel-lov-1 (ljud/lovsteg-1–4)
const STEGLJUD = GA.flatMap((w, j) => { const [a, b] = w, N = gaN(w), ut = []; let k = 1;
  for (let u = 0; u <= 1.0001 && k <= N; u += 1 / 600) if (gaM(u) * N >= k - 1e-6) { ut.push({ t: a + u * (b - a), fil: `avsnitt/063-hosten-i-boken/ljud/lovsteg-${1 + (k + j) % 4}.m4a`, vol: j === 0 ? 0.85 : 0.6 }); k++; }
  return ut; });
// i lövhögen: figuren sjunker i sitt kort (allt under kortets fot klipps bort), högens främre halva döljer kanten; bara huvudet syns
const SJUNK = 30;   // så långt räven sjunker i högen (riggens px): ögonen ovanför lövkanten
const iHogen = t => { const [a, b, c] = HOPP, h = HOPP[6];
  return t >= h.t1 - 0.3 ? mjuk((t - h.t1 + 0.3) / 0.35) * (1 - 0.85 * HEJUPP(t)) : t < a.t1 - 0.3 ? 0 : t < b.t0 ? mjuk((t - a.t1 + 0.3) / 0.35) * (1 - 0.75 * bump(MAL('16b', 26) + 0.1, b.t0 + 0.1, t, 0.4))   // reser sig lite under "En gång till"
    : t < c.t0 ? Math.max(1 - mjuk((t - b.t0 + 0.05) / 0.2), mjuk((t - b.t1 + 0.3) / 0.35)) : 1 - mjuk((t - c.t0 + 0.05) / 0.2); };
const YR = [HOPP[0].t1, HOPP[1].t1, HOPP[6].t1];   // lövyran
// ansatserna före hoppen (QA 29/11, fynd 1; som 062:s sats i case '15'): [start, hoppets t0, lång]; lång = två gung i knäna och en djup huk, kort = en huk
const SATS = [[S('16'), HOPP[0].t0, true], [HOPP[1].t0 - 0.6, HOPP[1].t0, false], [S('r8'), HOPP[3].t0, true], [HOPP[4].t0 - 0.6, HOPP[4].t0, false], [HOPP[6].t0 - 0.6, HOPP[6].t0, false]];
function sats(t) {   // [huk 0–1.25, armarna upp 0–1, vick 0–1, i]
  const i = SATS.findIndex(([a, b]) => t >= a && t < b + 0.1); if (i < 0) return [0, 0, 0, -1];
  const [a, b, lang] = SATS[i], tl = t - a, U = b - a;
  if (!lang) return [1.1 * bump(0, U + 0.05, tl, 0.22), 0, 0, i];
  const d = U - 0.75;   // gungen före den djupa huken
  return [Math.max(0.6 * bump(0.05, 0.05 + 0.45 * d / 0.6, tl, 0.18), 0.75 * bump(0.1 + 0.55 * d / 0.6, 0.1 + d, tl, 0.18), 1.25 * bump(d + 0.05, U + 0.05, tl, 0.22)),
    Math.max(bump(0.03 + 0.4 * d / 0.6, 0.03 + 0.7 * d / 0.6, tl, 0.14), bump(0.03 + 0.95 * d / 0.6, 0.03 + 1.25 * d / 0.6, tl, 0.14)),
    bump(d + 0.15, U, tl, 0.18), i];
}
// halsduken: kritan ritar den (rad 10), kortet står upprätt när fyllningen är klar (rad 11, QA 29/11 fynd 2: förut låg det ner och reste sig), glider till halsen (rad 13)
const HD_KLAR = S('11') + 0.6, HD_UPP = HD_KLAR, HD_GLID = [S('13') + 0.3, S('13') + 1.9], HD_PA = HD_GLID[1];
// regndelen
const DROPP_NOS = S('r1') + DR1, DROPP_FALL = 0.8, DROPP_AV = MAL('r1', 50) + LN(50) - 0.1, REGN_T = [S('r2') - 0.1, S('r9') + 0.4];   // droppen faller 0,8 s uppifrån bildens överkant, ligger kvar på nosen medan Malin säger "på nosen" och skakas av DROPP_AV (Sanna 30/11 "improve animation"), och landar DR1 s in (QA 29/11, fynd 4)
const SOL_T = [MAL('r9', 61) + ORD.sol[0], MAL('r9', 61) + ORD.sol[1]];   // solen kikar fram efter "Nu slutar regnet." och är nästan uppe på "Titta" (1,59 s in, uppmätt), före "där kommer solen" (QA 29/11, fynd 3)
const DOPP = DOPP_R7.map(o => S('r7b') + o), PET = S('15b') - 1.0;   // räven doppar foten i pölen (r7) och petar i lövhögen (15) före frågorna (QA 29/11, fynd 5)
const ST_KLAR = S('r5') + 0.6, M6 = MAL('r6', 56), ST_GLID = [[M6 + ORD.stovel[0] - 1.17, M6 + ORD.stovel[0]], [M6 + ORD.stovel[1] - 1.15, M6 + ORD.stovel[1]]], ST_PA = ST_GLID.map(g => g[1]);   // på "på" och "till"
const regnK = t => mjuk((t - REGN_T[0]) / 2.2) * (1 - mjuk((t - REGN_T[1]) / 2.0));
const graK = t => mjuk((t - REGN_T[0]) / 2.0) * (1 - mjuk((t - SOL_T[0]) / 1.4));
const POL_T = [S('r7') + 0.1, S('r7') + 2.0], PLASK = [HOPP[3].t1, HOPP[4].t1];
const DARR = [S('09') - 0.2, MAL('13', 19) + ORD.sadar + 0.03];   // fryser: från "Brr" till "Så där"
const SADAR = MAL('13', 19) + ORD.sadar, HALS_ARM = -4;   // "Så där" (uppmätt 2,37 s in i repliken); armarnas vinkel med tassarna vid halsen
const HUVUDLOV = [S('17') - 0.75, S('26') + 0.3], LOV_AV = MAL('17', 27) + LN(27) + 0.4;   // ett löv faller av när räven skakar
const LOV_AV_ALLA = [LOV_AV - 0.25, LOV_AV, LOV_AV + 0.25];   // alla tre faller av när räven skakar på huvudet (Sanna 28/11 "leaves fall off fox head earlier"; förut två av dem först vid ekollonen, rad 21b)
// hej då (2/12): gäspningen efter frågan, vinkningen i högen, sedan lägger sig räven på sidan (riggens laggaSig: sätter sig, blundar, lägger sig)
const GASPA = MAL('23b', 65) + LN(65) + 0.3, VINKA = MAL('25', 72) + 0.3, LIGG0 = MAL('25', 72) + LN(72) + VINK_EFTER;
const HEJUPP = t => bump(VINKA - 0.5, LIGG0 + 0.6, t, 0.45);   // reser sig upp ur högen medan den vinkar, så att armen syns över löven
const VINK = (id, n, d = 1.8) => [MAL(id, n) + 0.3, d];
// rad 07 (Sanna 5/12, 0:38 "polish wave"): vinkar högt, tassen uppe bredvid huvudet (riggens gamla vink(), 55°, blev en stump vid magen).
// Armen bakom kroppen men över gömzonen, 105° ± 18°, så att tassen och underarmen syns utanför kanten (Sanna 5/12: inte framför kroppen).
const vinkHog = (f, p, tl, d) => { if (tl < 0 || tl > d) return [f, p];
  const upp = mjuk(Math.min(tl / 0.45, (d - tl) / 0.45)), s = Math.sin(2 * Math.PI * 1.4 * tl);
  return [f, { ...p, armar: [p.armar[0] + upp * (105 + 18 * s), p.armar[1]], fram: [0, p.fram?.[1] || 0], luta: (p.luta || 0) + upp * (2 + 1.5 * s) }]; };
const ORD_LOV = [30, 31, 32].map(n => MAL('19b', n) + (n !== 32 ? 0.25 : PL ? 0.45 : DE ? 0.62 : 0.25));   // färgorden: lövet studsar och glimtar, räven tittar på det
// reaktionsslaget i slutet av varje rad: ett annat uttryck än raden före (Sanna 28/11: fler uttryck, samma i alla bokavsnitt)
const REAKTION = { '07': 'jatteglad', '07b': 'kawaii', '08': 'forvanad', '09': 'tanker', '09b': 'nyfiken', '10': 'tanker', '11': 'kawaii', '12': 'jatteglad', '13': 'stolt', '13b': 'kawaii',
  '15': 'fnissig', '15b': 'jatteglad', '16': 'skrattar', '16b': 'flinar', '17': 'fnissig', '18': 'nyfiken', '19': 'flinar', '19b': 'kawaii', '20': 'nyfiken',
  '20b': 'jatteglad', '21': 'nyfiken', '21b': 'kawaii', '21c': 'forvanad', '21d': 'jatteglad', '22': 'tanker', '22b': 'forvanad', '22c': 'kawaii',
  '23': 'jatteglad', '24': 'kawaii',   // hej då (2/12): 23b gäspar och nickar, 23c hoppar i högen, 25 somnar
  r1: 'fnissig', r2: 'nyfiken', r3: 'glad', r3b: 'forvanad', r4: 'tanker', r5: 'kawaii', r5b: 'jatteglad', r6: 'stolt', r7b: 'flinar', r8: 'skrattar', r8b: 'jatteglad', r8c: 'fnissig', r9: 'kawaii' };
// doppet i pölen: foten lyfts och sätts ner i vattnet två gånger (kontakt på DOPP[i]); k: hela doppets vikt
const dopp = t => ({ k: bump(DOPP[0] - 0.45, DOPP[1] + 0.35, t, 0.25), lyft: Math.max(...DOPP.map(d => { const u = (t - d + 0.4) / 0.42; return u > 0 && u < 1 ? Math.sin(Math.PI * u) ** 1.5 : 0; })) });
const RAV_IN = S('07');   // räven syns (utanför bild, till vänster); kortet står redan
function raven(t) {
  const r = rad(t), tl = t - r.s, id = r.id, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] }, ligg = 0;
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  switch (id) {
    case '07': { const stopp = GA[0][1], [a, d] = VINK('07', 10, 2.2), kring = bump(stopp + 0.1, stopp + 0.75, t, 0.15), s = Math.sin(2 * Math.PI * (t - stopp - 0.1) / 0.65);
      // går in (gang nedan), stannar med en liten sättning, tittar sig omkring (åt höger och vänster), sedan jätteglad på oss; Malins hej 0,55 s efter stoppet
      f = L.blanda(L.blanda(B('glad'), { ...B('nyfiken'), titt: [12 * s, -2] }, kring), 'jatteglad', mjuk((t - stopp - 0.6) / 0.35));
      p.rikt = 0.22 * s * kring; p = L.blandaPose(p, 'huka', 0.35 * bump(stopp - 0.05, stopp + 0.3, t, 0.12));
      [f, p] = vinkHog(f, p, t - a, d); p.svans = 14 * Math.sin(t * 6) * bump(a, a + 3.2, t); break; }
    case '07b': { const m = FALLER[3], dx = m.position.x - rav.position.x, dy = m.position.y - (rav.position.y + 0.17);   // blicken följer det bruna lövet dit det faktiskt är (QA 29/11, fynd 5: förut åt fel håll)
      const tt = m.visible ? [Math.max(-14, Math.min(14, 14 * dx / 0.1)), Math.max(-14, Math.min(14, -14 * dy / 0.12))] : [10, 12];
      f = { ...f, titt: tt }; p.rikt = Math.max(-0.3, Math.min(0.3, 0.3 * dx / 0.1)); f = L.blanda(f, 'kawaii', bump(SVAR('07b', 11) - r.s, r.d, tl)); break; }
    case '08': { const k = bump(MAL('08', 12) + 0.5, r.e ?? r.s + r.d + 0.3, t, 0.4);   // vinden: blundar, öronen fladdrar, lutar sig undan
      f = L.blanda(f, { ...B('glad'), sov: 1 }, k); p.oron = [k * (-4 + 3 * Math.sin(t * 13)), k * (-4 + 3 * Math.sin(t * 11 + 1))]; p.luta = (p.luta || 0) + 4 * k; break; }   // små öron fladdrar lite (−7…−1°): vid −16° gled rötterna ut bredvid huvudet (Sanna 5/12, 0:49)
    case '09': case '09b': { f = L.blanda({ ...f, kind: 1.2 }, 'ledsen', 0.35); if (id === '09b') f = L.blanda(f, { ...B('nyfiken'), titt: [0, 0] }, 0.6);
      p = L.blandaPose(p, 'magen', 0.8); break; }
    case '10': f = L.blanda(B('nyfiken'), 'glad', 0.3); f.titt = [-12, 8]; p.rikt = -0.35; break;
    case '11': f = L.blanda(L.blanda(B('nyfiken'), 'kawaii', mjuk((t - HD_KLAR) / 0.4)), 'jatteglad', bump(HD_UPP, HD_UPP + 1.4, t)); f.titt = [-12, 6]; p.rikt = -0.35 * (1 - mjuk((t - HD_UPP - 1.6) / 0.6));
      p.svans = 14 * Math.sin(t * 6) * bump(HD_UPP, HD_UPP + 2.5, t); break;
    case '12': [f, p] = nick(f, p, t - SVAR('12', 18)); break;
    case '13': { const u = k01((t - HD_GLID[0]) / (HD_GLID[1] - HD_GLID[0])); f = L.blanda(B('nyfiken'), 'kawaii', mjuk((t - HD_PA) / 0.4));
      f.titt = [lerp(-12, 0, mjuk(u)), lerp(4, 10, mjuk(u))];
      // räven tar på sig halsduken (QA 29/11, fynd 5): tassarna upp mot halsen medan den glider dit, kvar när den sitter, ner på "Så där"
      const hals = bump(HD_GLID[0] + 0.3, SADAR, t, 0.45); p = L.blandaPose(p, 'magen', 0.8 * (1 - mjuk((t - HD_PA) / 0.5)) * (1 - hals));
      p.fram = [hals, hals]; p.klapp = 40 * hals; p.armar = [lerp(p.armar[0], HALS_ARM, hals), lerp(p.armar[1], HALS_ARM, hals)]; break; }
    case '13b': { const k = bump(MAL('13b', 20) + 0.6, MAL('13b', 21) + 0.3, t, 0.4);   // nosen ner i halsduken, blundar
      f = L.blanda(f, { ...B('kawaii'), sov: 1, titt: [0, 8] }, k); p.luta = (p.luta || 0) + 2 * k; p.strack = -0.02 * k; break; }
    case '15': { p.rikt = 0.55 * mjuk((tl - 0.4) / 0.6); f = L.blanda({ ...B('nyfiken'), titt: [12, 2] }, { ...B('forvanad'), titt: [12, 0] }, bump(0.9, 2.2, tl, 0.35));   // oj, en stor lövhög
      const pk = bump(PET - 0.35, PET + 0.95, t, 0.3), st = bump(PET + 0.3, PET + 0.6, t, 0.1);   // petar i högen med tassen före frågan
      p = L.blandaPose(p, 'nar', 0.55 * pk); p.armar = [p.armar[0], p.armar[1] - 22 * st]; f = L.blanda(f, { ...B('fnissig'), titt: [12, 6] }, bump(PET + 0.3, PET + 1.1, t, 0.25)); break; }
    case '15b': f = { ...f, titt: [0, 0] }; p.rikt = 0.25; [f, p] = nick(f, p, t - SVAR('15b', 23)); break;
    case '16': case '16b': f = L.blanda(f, 'jatteglad', bump(HOPP[0].t0, HOPP[1].t1 + 1.5, t, 0.3));
      if (id === '16') { f = L.blanda(f, { ...B('nyfiken'), titt: [12, 8] }, bump(0, 0.9, tl, 0.25)); f = L.blanda(f, { ...B('kawaii'), titt: [10, 6] }, 0.8 * bump(0.8, UPP16 + 0.2, tl, 0.25)); p.rikt = 0.4 * (1 - mjuk((tl - UPP16 - 0.6) / 0.4)); }   // tittar på högen, sedan laddar den
      break;
    case '17': { const sk = LOV_AV - 0.5 - r.s; f = L.blanda(B('nyfiken'), 'fnissig', mjuk((tl - sk - 0.4) / 0.3)); f.titt = [0, -14 * (1 - mjuk((tl - sk) / 0.3))];
      if (tl > sk) [f, p] = L.skakaHuvud(f, p, tl - sk, 1.2, 1.0); break; }
    case '18': f = { ...B('nyfiken'), titt: [12 * Math.sin(tl * 1.3), 0] }; p.rikt = 0.45 * Math.sin(tl * 1.3); break;
    case '19': { const k = bump(0.8, r.d - GLES - 0.3, tl, 0.5);   // letar med oss: blicken över marken, huvudet på sned (frågande)
      f = { ...B('nyfiken'), titt: [-12 + 6 * Math.sin(tl * 1.1), 8] }; p.rikt = -0.2; p.luta = (p.luta || 0) + 5 * k; break; }
    case '19b': { const i = ORD_LOV.findLastIndex(a => t >= a - 0.35), oj = i < 0 ? 0 : bump(ORD_LOV[i] - 0.1, ORD_LOV[i] + 0.6, t, 0.2);
      const T = [[-14, 4], [-12, 8], [-6, 12]][Math.max(0, i)];   // blicken följer lövet som studsar: det röda långt bort, det bruna, det gula närmast
      f = L.blanda(L.blanda({ ...B('nyfiken'), titt: T }, { ...B('forvanad'), titt: T }, oj), { ...B('jatteglad'), titt: T }, i < 0 ? 0 : mjuk((t - ORD_LOV[i] - 0.5) / 0.3) * 0.8);
      p.rikt = -0.3; break; }
    case '20': case '20b': f = { ...B('nyfiken'), titt: [-12, 6] }; p.rikt = -0.3; p.luta = (p.luta || 0) - 4 * bump(1.0, r.d - GLES, tl, 0.5); break;   // var är ekollonen? huvudet på sned
    case '21': f = L.blanda(B('nyfiken'), 'glad', 0.3); f.titt = [-10, 10]; p.rikt = -0.3 * mjuk((tl - 2.0) / 0.5); break;
    case '21b': { const k = bump(0.2, r.d - GLES, tl, 0.45);   // böjer sig ner mot ekollonen med nosen (QA 29/11, fynd 5: förut rak, en halv kroppslängd ifrån)
      f = L.blanda(f, { ...B('kawaii'), sov: 1, titt: [-8, 12] }, k); p.rikt = -0.3; p = L.blandaPose(L.blandaPose(p, 'ner', k), 'huka', 0.6 * k);
      p.luta = (p.luta || 0) - 7 * k; p.boj = (p.boj || 0) - 6 * k; p.strack = (p.strack || 0) - 0.02 * k; break; }
    case '21c': f = L.blanda({ ...B('nyfiken'), titt: [-14, -2] }, { ...B('forvanad'), titt: [-14, -2] }, bump(1.4, 2.6, tl, 0.3)); p.rikt = -0.45; break;   // en svans bakom stammen!
    case '21d': { f = { ...B('jatteglad'), titt: [-14, -2] }; p.rikt = -0.45; const a = MAL('21d', 38) + ORD.vink; [f, p] = vink(f, p, t - a, 2.2); break; }
    case '22': f = { ...B('nyfiken'), titt: [12, 4] }; p.rikt = 0.4; p.luta = (p.luta || 0) + 4 * bump(1.0, r.d - GLES, tl, 0.5); break;   // vad växer där?
    case '22b': f = L.blanda(B('nyfiken'), 'forvanad', bump(MAL('22b', 40) + 0.4, MAL('22b', 40) + 1.4, t)); f.titt = [12, 6]; break;
    case '22c': { const a = MAL('22c', 41) + 0.4; f = { ...B('glad'), titt: [10, 6] }; p.rikt = 0.35;
      if (t > a && t < a + 1.6) [f, p] = L.skakaHuvud(f, p, t - a, 1.6, 1.0);   // nej, den ska man inte äta
      const k = mjuk((t - MAL('22c', 42)) / 0.5); f = L.blanda(f, { ...B('kawaii'), titt: [12, 8] }, k); p.luta = (p.luta || 0) - 4 * k; break; }   // lutar sig fram och tittar
    case 'r1': { const k = DROPP_NOS - r.s, av = DROPP_AV - r.s, w = tl - k;   // ser droppen, sträcker sig mot den; plitt: kniper och sjunker ihop; skelar ner mot pärlan på nosen; skakar av den och skrattar
      f = L.blanda({ ...B('glad'), titt: [6, 4] }, { ...B('nyfiken'), titt: [0, -15] }, mjuk((tl - k + 0.85) / 0.25));
      f = L.blanda(f, { ...B('forvanad'), titt: [0, 13] }, mjuk((w - 0.25) / 0.2));
      f = L.blanda(f, { ...B('glad'), sov: 1 }, Math.max(bump(k - 0.04, k + 0.3, tl, 0.08), bump(av - 0.15, av + 0.3, tl, 0.12)));
      f = L.blanda(f, { ...B('jatteglad'), titt: [10, 0] }, mjuk((tl - av - 0.3) / 0.25));
      p.strack = (p.strack || 0) + 0.025 * bump(k - 0.75, k + 0.02, tl, 0.3) - (w > 0 ? 0.05 * Math.exp(-5 * w) * Math.cos(11 * w) : 0); p.bred = (p.bred || 0) + (w > 0 ? 0.03 * Math.exp(-5 * w) * Math.cos(11 * w) : 0);
      if (w > 0) { const o = 14 * Math.exp(-4 * w) * Math.cos(12 * w); p.oron = [p.oron[0] - o, p.oron[1] + o]; }
      if (tl > av && tl < av + 0.8) [f, p] = L.skakaHuvud(f, p, tl - av, 0.8, 1.5); break; }
    case 'r2': f = { ...B('nyfiken'), titt: [0, -14] }; break;
    case 'r3': { f = { ...B('nyfiken'), titt: [0, lerp(-14, 0, mjuk((tl - 0.6) / 0.5))] }; [f, p] = nick(f, p, t - SVAR('r3', 52)); break; }
    case 'r3b': { const w = bump(0.3, r.d - GLES - 0.2, tl, 0.3), u = tl / 0.9, v = Math.floor(u) % 2, l = w * Math.sin(Math.PI * (u % 1)) ** 2;   // lyfter en tass i taget, tittar ner på den
      f = L.blanda({ ...f, titt: [v ? 6 : -6, 14] }, { ...B('ledsen'), titt: [v ? 6 : -6, 14] }, 0.3 * w); p.benY = [v ? 0 : -26 * l, v ? -26 * l : 0]; p.luta = (p.luta || 0) + (v ? -2 : 2) * l; break; }
    case 'r4': f = L.blanda(B('nyfiken'), 'glad', 0.3); f.titt = [-12, 8]; p.rikt = -0.35; break;
    case 'r5': f = L.blanda(L.blanda(B('nyfiken'), 'kawaii', mjuk((t - ST_KLAR) / 0.4)), 'jatteglad', bump(ST_KLAR + 0.5, r.e ?? r.s + r.d, t)); f.titt = [-12, 6]; p.rikt = -0.35;
      p.svans = 14 * Math.sin(t * 6) * bump(ST_KLAR, r.s + r.d, t); break;
    case 'r5b': [f, p] = nick(f, p, t - SVAR('r5b', 18) + 0.4); break;
    case 'r6': { const i = t < (ST_GLID[0][1] + ST_GLID[1][0]) / 2 ? 0 : 1, [a, b] = ST_GLID[i], l = bump(a + 0.1, b - 0.02, t, 0.2);   // lyfter foten lite medan stöveln glider på
      f = L.blanda({ ...B('nyfiken'), titt: [i ? 6 : -8, 14] }, { ...B('jatteglad'), titt: [0, 12] }, mjuk((t - ST_GLID[1][1] - 0.2) / 0.4)); p.benY = [i ? 0 : -14 * l, i ? -14 * l : 0];
      p.svans = 14 * Math.sin(t * 6) * bump(ST_GLID[1][1], r.s + r.d, t); break; }
    case 'r7': { f = L.blanda({ ...B('nyfiken'), titt: [-12, 10] }, { ...B('forvanad'), titt: [-12, 10] }, bump(MAL('r7', 57) - r.s, MAL('r7', 57) + 1.4 - r.s, tl, 0.3)); p.rikt = -0.35;
      // doppar foten i pölens kant två gånger före frågan (QA 29/11, fynd 5; som grodans tå i 062)
      const d = dopp(t); p.benY = [p.benY?.[0] ?? 0, p.benY?.[1] ?? 0]; p.benY[0] -= 26 * d.lyft; p.ben = [(p.ben?.[0] ?? 0) - 8 * d.lyft, p.ben?.[1] ?? 0]; p.luta = (p.luta || 0) + 2.5 * d.k;
      f = L.blanda(f, { ...B('fnissig'), titt: [-10, 14] }, d.k * mjuk((t - DOPP[0] + 0.2) / 0.3)); break; }
    case 'r7b': f = { ...f, titt: [0, 0] }; [f, p] = nick(f, p, t - SVAR('r7b', 58)); break;
    case 'r8': case 'r8b': f = L.blanda({ ...B('nyfiken'), titt: [-8, 12] }, 'jatteglad', id === 'r8b' ? 1 : mjuk((t - HOPP[3].t0) / 0.3)); p.svans = 12 * Math.sin(t * 6) * bump(HOPP[3].t1, HOPP[4].t0, t); break;
    case 'r8c': f = L.blanda(B('jatteglad'), 'skrattar', bump(MAL('r8c', 60) - r.s, r.d - GLES, tl, 0.4)); p.svans = 12 * Math.sin(t * 6); break;
    case 'r9': { const k = mjuk((t - SOL_T[0]) / 0.6); f = L.blanda({ ...B('nyfiken'), titt: [0, -14] }, { ...B('kawaii'), titt: [6, -12] }, k); p.rikt = 0.2 * k; break; }
    case 'r9b': f = L.blanda({ ...B('kawaii'), titt: [-4, 14] }, { ...B('jatteglad'), titt: [0, 0] }, mjuk((tl - 1.6) / 0.4)); break;
    case '23': f = { ...L.blanda(B('glad'), 'jatteglad', mjuk((tl - 0.1) / 0.4)), titt: [0, 0] }; p.svans = 14 * Math.sin(t * 6) * bump(0.1, r.d - 0.2, tl); break;
    case '23b': { const g = bump(GASPA, GASPA + 1.7, t, 0.35), prat = bump(0.1, PRAT - 0.1, tl, 0.15);   // pratar lite (rav-gullig-7), gäspar stort, sedan nickar
      f = { ...B('nyfiken'), titt: [0, 0] }; p.luta = (p.luta || 0) + 3 * prat * Math.sin(tl * 9);
      f = L.blanda(f, { ...B('somnig'), mun: [28, 38, 0, 466], lock: [0.92, 0.92], titt: [0, 0] }, g); p.strack = (p.strack || 0) + 0.03 * g; p.armar = [p.armar[0] + 14 * g, p.armar[1] + 14 * g];
      f = L.blanda(f, { ...B('somnig'), titt: [0, 2] }, 0.6 * mjuk((t - GASPA - 1.5) / 0.4)); [f, p] = nick(f, p, t - GASPA - 1.75); break; }
    case '23c': f = L.blanda({ ...B('somnig'), titt: [0, 0] }, 'kawaii', bump(0.2, 1.1, tl, 0.3)); p.rikt = 0.4 * bump(0.6, HOG_HOPP[0] + 0.3, tl, 0.3);
      f = L.blanda(f, 'jatteglad', mjuk((t - HOPP[6].t1 - 0.2) / 0.4)); break;
    case '24': f = { ...B('glad'), titt: [-4, 2] }; break;
    case '25': case '26': { [f, p] = vink({ ...B('jatteglad'), titt: [-4, 2] }, p, t - VINKA, LIGG0 - VINKA, true);
      if (t > LIGG0) [f, p] = L.laggaSig(L.blanda(B('glad'), 'somnig', 0.3), p, t - LIGG0, LAGG); ligg = p.ligg || 0; break; }
  }
  // fryser: Sanna 27/11 "less shaking": ett tydligt darr på "Brr", sedan bara små ryck då och då tills halsduken är på; svansen tätt
  const darr = bump(DARR[0], DARR[1], t, 0.3); if (darr > 0) { const brr = bump(S('09') - 0.2, MAL('09', 13) + LN(13) + 0.4, t, 0.3), ryck = bump(0, 0.5, (t - S('09')) % 3.2, 0.12);
    p.luta = (p.luta || 0) + darr * Math.max(0.9 * brr, 0.4 * ryck) * Math.sin(2 * Math.PI * 7 * t); p.svans = (p.svans || 0) - 18 * darr; }
  { const w = GA.find(([a, b]) => t > a - 0.2 && t < b + 0.2); if (w) [f, p] = gang(f, p, t, w); }   // riktiga steg i riktningsposen, speglas aldrig
  // ansatsen (QA 29/11, fynd 1; som 062): gungar i knäna med armarna bakåt, hukar djupt och vickar, sedan hoppet
  { const [hk, upp, vick, i] = sats(t); if (i >= 0) { p = L.blandaPose(p, 'huka', hk); p.armar = [p.armar[0] + 34 * upp - 16 * hk, p.armar[1] + 34 * upp - 16 * hk]; p.fram = [0, 0];
    p.strack = (p.strack || 0) + 0.02 * upp; p.luta = (p.luta || 0) + 2.2 * Math.sin(2 * Math.PI * 2.2 * t) * vick; } }
  // hoppen: hukar före (de med ansats har den redan), sträcker sig i luften
  for (const H of HOPP) { const harSats = SATS.some(([, b]) => b === H.t0); p = L.blandaPose(p, 'huka', (harSats ? 0 : bump(H.t0 - 0.35, H.t0 + 0.05, t, 0.2)) + 0.6 * bump(H.t1 - 0.02, H.t1 + 0.3, t, 0.15));
    if (t > H.t0 && t < H.t1) { p.strack = 0.03; p.armar = [p.armar[0] + 20, p.armar[1] + 20]; } }
  // reaktionsslaget tonar ut 0,35 s in i nästa rad (som 064; förut slutade det tvärt på radgränsen, det syntes där kameran glider)
  const reak = (rr, x) => { const RE = REAKTION[rr.id], k = RE ? bump(rr.d - GLES - 0.15, rr.d + 0.35, x, 0.3) : 0; if (k > 0) { f = L.blanda(f, RE, 0.9 * k); p.luta = (p.luta || 0) + (RAD.indexOf(rr) % 2 ? 2.5 : -2.5) * k; } };
  const fo = RAD[RAD.indexOf(r) - 1]; reak(r, tl); if (fo && tl < 0.4) reak(fo, tl + fo.d);
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);   // andas
  p.ligg = ligg;   // blandaPose (hoppen nedan) tar inte med vinkeln
  return [renaOgon(BL, f, t), p];
}

// ligger på sidan (rad 25): riggens laggaSig ger vinkeln (p.ligg), här vrids figuren kring kroppens mitt (riggens px), som rigg-motorns kroppRita
let LIGG = 0, LIGG_SANK = 0; const LIGG_C = [512, 600];
async function ritaRav(t) {
  const [x, y, z] = ravPos(t); rav.position.set(x, RAVKORT.y + y + 0.045 * HEJUPP(t), z);
  RAVSKUGGA.visible = t >= RAV_IN && t < STANG + SLUTET.ner[0]; RAVSKUGGA.position.set(x - 0.006, SIDA + 0.001, z + 0.006);
  RAVSKUGGA.scale.setScalar(1 + 1.8 * y); RAVSKUGGA.material.opacity = (1 - 0.7 * k01(y / 0.17)) * (1 - 0.8 * iHogen(t));
  const [f, p] = raven(t); L.rita(G, f, p); LIGG = p.ligg || 0; LIGG_SANK = p.sank || 0;
  if ((t > S('09') && t < S('09b')) || (t > S('r1') - 0.1 && t < S('r2'))) { const e = G.querySelector('.nasa'), b = e.getBBox(), m = e.ownerSVGElement.getScreenCTM().inverse().multiply(e.getScreenCTM()), q = new DOMPoint(b.x + b.width / 2, b.y + b.height / 2).matrixTransform(m); NOS = [q.x, q.y]; }
  $('halsen').setAttribute('display', t >= HD_PA ? 'inline' : 'none');
  G.querySelectorAll('.stovel').forEach((st, i) => { const pa = t >= ST_PA[i], n = i ? '.leg-r' : '.leg-l', ben = [...G.querySelectorAll(n)];
    st.setAttribute('display', pa ? 'inline' : 'none'); const tr = ben[0].getAttribute('transform'); tr ? st.setAttribute('transform', tr) : st.removeAttribute('transform');
    if (pa) ben.forEach(e => { e.style.display = 'none'; }); else ben.forEach(e => { e.style.display = ''; }); });
  // löven på huvudet: ett faller av när räven skakar, de två andra när räven luktar på ekollonen
  $('huvudLov').setAttribute('display', t >= HUVUDLOV[0] && t < HUVUDLOV[1] ? 'inline' : 'none');
  $('huvudLov').querySelectorAll('.hlov').forEach((im, i) => { const a = LOV_AV_ALLA[i], u = k01((t - a) / 0.9), sid = i === 0 ? -1 : 1, [x0, y0, r0] = ['x', 'y', 'r'].map(k => +im.dataset[k]);
    im.setAttribute('transform', `translate(${x0 + sid * 70 * Math.sin(Math.PI * u)} ${lerp(y0, FOT - 30, u * u)}) rotate(${r0 + sid * 200 * u}) scale(1 ${(1 - 0.6 * k01((t - a - 0.8) / 0.2)).toFixed(2)})`); im.setAttribute('opacity', (1 - k01((t - a - 1.0) / 0.4)).toFixed(2)); });
  // lövhögen: figuren nedåt i kortet, allt under kortets fot klipps bort
  const sj = SJUNK * iHogen(t); $('figurer').setAttribute('transform', `translate(0 ${sj.toFixed(1)})` + (LIGG ? ` rotate(${LIGG.toFixed(2)} ${LIGG_C[0]} ${(LIGG_C[1] + LIGG_SANK).toFixed(1)})` : ''));
  $('vattenKant').setAttribute('d', sj > 0.5 ? `M-400 -400H1600V${(FOT - 200 * iHogen(t) * k01(1 - ravPos(t)[1] / 0.16)).toFixed(1)}H-400Z` : 'M-400 -400H1600V2000H-400Z'); $('vattenYta').innerHTML = '';
  await RAVKORT.textur(t);
}

// ---- korten: upp när boken öppnas, ner när den stängs (det främsta först, så att inget går genom något) ----
// fix B (065): kameran är ute innan korten och pärmen fälls; pärmen 1,5–2,2 s efter STANG, när kameran är ute vid slut, linjärt in i satt() (annars slår den igen på 0,2 s)
const OPPNA = S('01b'), STANG = S('26');
const KORTEN = fallning(satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });   // slutet ur uppslag.js (Sanna 28/11 "more snappy")
const ORDNING = KORTEN.upp([...BAK, ...SKOG, ...(LUFT ? [] : [TRADET]), EKHOST, ...(LUFT ? [] : [STUBBEN]), HOGBAK, HOGFRAM, ...EKOLLONEN, ...FORGRUND]);
RAVKORT.upp = RAV_IN - 0.6; EKORREN.upp = S('21c') + 0.1; SVAMPEN.upp = S('18') + 0.2;
// ner: sakerna framifrån och bakåt, räven och ekorren sist (huvudpersonerna säger hej då längst), sedan pärmen
KORTEN.ner([...ORDNING, SVAMPEN]);
EKORREN.ner = STANG + SLUTET.ner[0] + 0.25; RAVKORT.ner = STANG + SLUTET.ner[0] + 0.35; EKORREN.hog = RAVKORT.hog = 0.02;   // ligger överst när de fällts (över högen och svampen)
const SVAMP_UPP = MAL('22', 39) + 0.5, SVAMP_ORD = MAL('22b', 40) + ORD.svamp;   // helt upp på "Titta, vid stubben" (Sanna 27/11), studsar på "svamp"

// ---- kritan ritar ----
const KR = kritan(cam), { skarm } = KR;
{ const a = S('03'), b = S('04'), c = S('10'), d = S('11'), va = MAL('03', 5) + 0.3, vc = MAL('10', 16) + 0.3;
  KR.teckning('lov', LOV_URL, KONTUR.lov, LOVRUTA, () => LOVET.m,
    { in: [a + 0.1, a + 0.5], rit: [a + 0.6, va - 0.2], vanta: [va, b - 0.1], ut: [b + 0.1, b + 0.9] }, [b + 0.05, b + 0.6], [230, -30]);
  KR.teckning('halsduk', HD_URL, KONTUR.halsduk, HD_R, () => HALSDUKKORT.m,
    { in: [c + 0.1, c + 0.5], rit: [c + 0.6, vc - 0.2], vanta: [vc, d - 0.1], ut: [d + 0.1, d + 0.9] }, [d + 0.05, HD_KLAR], [260, 40]);
  const e = S('r4'), g = S('r5'), ve = MAL('r4', 16) + 0.3;
  KR.teckning('stovlar', ST_URL, KONTUR.stovlar, ST_R, () => ST_PAR.m,
    { in: [e + 0.1, e + 0.5], rit: [e + 0.6, ve - 0.2], vanta: [ve, g - 0.1], ut: [g + 0.1, g + 0.9] }, [g + 0.05, ST_KLAR], [260, 40]); }
const LOV_KLAR = S('04') + 0.6;
// Sanna 28/11 "make main leaf that kritan drew fall down too": lossnar på "Och sedan faller de ner" (rad 06) och singlar sakta ner framför
// ekens kort till marken (fram mot kameran, bort från stammen och ekollonen), ligger platt tills de andra fallna löven tas bort (rad 10)
const LOV_FALL = [S('06') + 0.4, 4.0], LOV_LAND = [-0.12, 0.0];
const LOVFALL = (() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(LOVH * LOV_O.image.width / LOV_O.image.height, LOVH), urklipp(LOV_O));
  m.castShadow = true; m.customDepthMaterial = djup(LOV_O); m.visible = false; scen.add(m); return m; })();
function lovFall(t) {
  const [t0, d] = LOV_FALL, u = k01((t - t0) / d); LOVFALL.visible = t >= t0 && t < S('10'); if (!LOVFALL.visible) return;
  if (u < 1) { const m = mjuk(u);
    LOVFALL.position.set(lerp(LOVPOS.x, LOV_LAND[0], m) + 0.05 * Math.sin(2 * Math.PI * 1.2 * u), lerp(LOVPOS.y + LOVH / 2, SIDA + 0.004, u), lerp(LOVPOS.z, LOV_LAND[1], m));
    LOVFALL.rotation.set(-Math.PI / 2 * mjuk((u - 0.7) / 0.3) + 0.3 * Math.sin(u * 7) * (1 - u), 0.5 * Math.sin(u * 5) * (1 - u), 0.5 * Math.sin(2 * Math.PI * 1.2 * u) * (1 - u)); }
  else { LOVFALL.position.set(LOV_LAND[0], SIDA + 0.003, LOV_LAND[1]); LOVFALL.rotation.set(-Math.PI / 2, 0, 0); }
}
const KRONA = [S('05') - 0.9, S('05') + 2.8];   // höstfärgen breder ut sig från lövet: börjar i grenens närbild i slutet av rad 04, före "Så många löv" (QA 29/11, fynd 3), klar på "röda och gula"
// glimtarnas gnistor i 60 % storlek (Sanna 27/11 "smaller sparkles"); kritans gnistor när en teckning fylls är kvar som förut
const glimt = (t, t0, p, r = 90, n = 4, s = 0.6) => { if (t < t0 || t > t0 + 1.2) return ''; const [x, y] = skarm(p);
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s}) translate(${(-x).toFixed(1)} ${(-y).toFixed(1)})">${gnistor(x, y, r / s * 0.8, t - t0, n)}</g>`; };

// ---- löven som faller (rad 06–09), vinden (rad 08 och 13b) ----
// [start, längd, x0, y0 (över sidan), z, dx (vinden)]
const FALL = [[S('06') + 0.6, 3.2, -0.3, 0.6, -0.06, 0.06], [S('06') + 2.0, 3.0, -0.52, 0.55, -0.02, -0.05], [S('07') + 0.2, 3.0, -0.24, 0.62, 0.04, 0.05],
  [S('07b') - 0.4, 3.2, 0.07, 0.5, 0.33, 0.12],   // räven följer det med blicken: det bruna lövet seglar ner framför nosen
  ...[0, 1, 2, 3, 4].map(i => [MAL('08', 12) + 0.5 + i * 0.25, 2.4, -0.62 + i * 0.1, 0.55 + 0.05 * (i % 3), -0.08 + 0.03 * i, 0.6 + 0.08 * i]),
  // Sanna 28/11 (0:21) "have leaf falling down": medan kronan blir höstfärgad (rad 05) lossnar ett löv i taget ur den färgade delen, ca 1,4 s
  // isär och 3,4 s långsamt ner, framför ekens kort (z > −0,2) och bredvid ekollonen
  ...[[1.6, -0.24, 0.6, -0.1, 0.05], [3.0, -0.62, 0.66, -0.12, -0.06], [4.4, -0.08, 0.56, -0.04, 0.06], [5.8, -0.72, 0.58, -0.08, 0.04]]
    .map(([o, x, y, z, dx]) => [S('05') + o, 3.4, x, y, z, dx])];
const FALL_UT = S('10');   // borta när kritan ritar halsduken (de skulle annars räknas som markens löv i rad 19)
// två löv som singlar ner i långa pauser (QA Rörelse 2): från högens topp när räven tittar på oss (15b), från eken medan barnet letar ekollon (20)
const SING = [[S('15b') + 3.0, 2.4, HOG.x - 0.08, 0.32, HOG.z + 0.14, -0.14, S('17')], [S('20') + 1.6, 3.0, -0.7, 0.62, 0.12, 0.08, S('22')]];
// Sammanhängande landning: avtagande svaj och nedläggning före markkontakt, aldrig ett hopp från stående till platt.
function singla(m, u, { x0, y0, z, dx, fas, vind = false, markY = 0.002, slutVinkel = fas * 1.3 }) {
  const lagg = mjuk((u - 0.65) / 0.35), kvar = 1 - lagg;
  m.rotation.set(lerp(0.3 * Math.sin(u * 6 + fas), -Math.PI / 2, lagg), 0.5 * Math.sin(u * 4) * kvar, lerp((vind ? 6 : 2.5) * u + fas, slutVinkel, lagg));
  // Halva kortets höjd/bredd projicerad lodrätt: ingen kant går ner genom sidan medan lövet tippar.
  const ex = v3(1, 0, 0).applyEuler(m.rotation), ey = v3(0, 1, 0).applyEuler(m.rotation), g = m.geometry.parameters;
  const fot = (Math.abs(ex.y) * g.width * m.scale.x + Math.abs(ey.y) * g.height * m.scale.y) / 2;
  m.position.set(x0 + dx * mjuk(u) + (vind ? 0.02 : 0.04) * Math.sin(2 * Math.PI * 1.1 * u + fas) * Math.sin(Math.PI * u),
    SIDA + markY + fot + y0 * (1 - mjuk(u)), z);
}
function lov(t) {
  FALLER.forEach((m, i) => { const F = FALL[i]; m.visible = !!F && t >= F[0] && t < FALL_UT; if (!m.visible) return;
    const [t0, d, x0, y0, z, dx] = F, u = k01((t - t0) / d), vind = dx > 0.3;
    singla(m, u, { x0, y0, z, dx, fas: i, vind, markY: 0.002 + i * 0.0002 }); });
  SINGEL.forEach((m, i) => { const [t0, d, x0, y0, z, dx, ut] = SING[i], u = k01((t - t0) / d); m.visible = t >= t0 && t < ut; if (!m.visible) return;
    singla(m, u, { x0, y0, z, dx, fas: i, slutVinkel: i * 1.3 + 0.4 }); });
  // lövyran ur högen: upp i en båge och ner i högen igen (rad 16, 16b, 23c); två löv lyfter när räven lägger sig (25)
  const yr = YR.findLast(a => t >= a && t < a + 1.6), yh = LIGG0 + 2.3;
  YRA.forEach((m, i) => { const a = i / 10 * Math.PI * 2, v = 0.7 + 0.3 * ((i * 7) % 5) / 5;
    if (yr != null) { const u = (t - yr) / 1.6, y = 0.35 * v * Math.sin(Math.PI * Math.min(1, u * 1.1));
      m.visible = y > 0.02; m.position.set(HOG.x + Math.cos(a) * 0.14 * u * v, SIDA + 0.1 + y, HOG.z + 0.03 + Math.sin(a) * 0.03); m.rotation.set(0.2, 0, a * 1.7 + 5 * u); }
    else if (i === 9 && t >= PET + 0.5 && t < PET + 2.1) { const u = (t - PET - 0.5) / 1.6; m.visible = true;   // petar i högen: ett löv lyfter och singlar ner (rad 15)
      m.position.set(HOG.x - 0.12 - 0.08 * u + 0.02 * Math.sin(u * 9), SIDA + 0.06 + 0.11 * Math.sin(Math.PI * Math.min(1, u * 1.4)) * (1 - 0.3 * u) + 0.004, HOG.z + 0.1 + 0.03 * u); m.rotation.set(0.3 * Math.sin(u * 6), 0.4 * Math.sin(u * 4), 2 + 3 * u); }
    else if (i < 2 && t >= yh && t < yh + 1.2) { const u = (t - yh) / 1.2; m.visible = true;
      m.position.set(HOG.x - 0.05 + i * 0.1, SIDA + 0.2 + 0.08 * Math.sin(Math.PI * u), HOG.z + 0.02); m.rotation.set(0.2, 0, i + 3 * u); }
    else m.visible = false; });
  // vinden
  const w8 = bump(MAL('08', 12) + 0.4, S('09') + 0.2, t, 0.4), w13 = bump(MAL('13b', 21) + 0.6, MAL('13b', 21) + 3.2, t, 0.5), w = Math.max(w8, 0.45 * w13);
  VIND.visible = w > 0.01; VIND.material.opacity = 0.85 * Math.max(w8, w13);
  VIND.material.depthTest = w8 >= w13; VIND.renderOrder = w8 >= w13 ? 0 : 10;   // i närbilden alltid framför rävens kort
  if (w8 >= w13) { VIND.scale.setScalar(1); VIND.position.set(-0.25 + 0.5 * k01(((t - MAL('08', 12)) % 4) / 4), SIDA + 0.42, 0.15); }
  else { const h = fig2varld([430, 700]), u = k01((t - MAL('13b', 21) - 0.6) / 2.6);   // rad 13b är en närbild: en mindre krumelur blåser förbi rävens halsduk
    VIND.scale.setScalar(0.32); VIND.position.set(h.x - 0.2 + 0.4 * u, h.y, h.z + 0.08); }
  for (const k of MOLNEN) k.m.position.x = k.x + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * k.i) + 2 * k.i) + 0.06 * k01((t - MAL('08', 12)) / 3);
  TRADET.m.rotation.z = 0.025 * Math.sin(t * 1.1) + 0.03 * w * Math.sin(t * 4);
}
function puff(t) {   // andningspuffen vid nosen (rad 09): ut från nosen, fram och lite åt sidan, under ögonen
  const pu = ((t - S('09') - 0.6) % 1.4) / 1.0; PUFF.visible = t > S('09') + 0.6 && t < S('09b') && pu < 1;
  // QA 29/11 fynd 13: förut en blek fläck över kinden. Nu framför och under nosen, driver nedåt-utåt bort från ansiktet och syns först när den lämnat det
  if (PUFF.visible) { const n = fig2varld(NOS); PUFF.position.set(n.x + 0.01 + 0.09 * pu, n.y - 0.018 - 0.03 * pu, n.z + 0.05 + 0.05 * pu); PUFF.scale.setScalar(0.7 + 1.2 * pu); PUFF.material.opacity = 0.9 * mjuk((pu - 0.12) / 0.25) * (1 - mjuk((pu - 0.6) / 0.4)); }
}

// ---- regnet, pölen, plasket, himlen (rad r1–r9b) ----
// runda, tecknade droppar i krita (inte streck), lugnt fall; en dämpad himmel och svagare ljus, sedan sol
const DROPP_M = (() => { const c = duk(96, 160), x = c.getContext('2d'); kritYta(x, 96, 160, '#A9CBE6', '#86B2D6', '#CFE4F4', 0.4);
  x.globalCompositeOperation = 'destination-in'; x.beginPath(); x.moveTo(48, 6); x.bezierCurveTo(58, 50, 90, 78, 90, 112); x.arc(48, 112, 42, 0, Math.PI); x.bezierCurveTo(6, 78, 38, 50, 48, 6); x.fill();
  x.globalCompositeOperation = 'source-over'; x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.ellipse(34, 108, 8, 16, 0.2, 0, 7); x.fill(); return tex(c); })();
// pärlan: droppen när den ligger på nosen, rund i samma krita
const PARL_M = (() => { const c = duk(128, 128), x = c.getContext('2d'); kritYta(x, 128, 128, '#A9CBE6', '#86B2D6', '#CFE4F4', 0.4);
  x.globalCompositeOperation = 'destination-in'; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill();
  x.globalCompositeOperation = 'source-over'; x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.ellipse(44, 44, 11, 17, 0.6, 0, 7); x.fill(); return tex(c); })();
const droppMat = () => new THREE.MeshBasicMaterial({ map: DROPP_M, transparent: true, alphaTest: 0.35, opacity: 1 });
const NREGN = 32, REGNET = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.011, 0.0185), droppMat(), NREGN);
REGNET.customDepthMaterial = djup(DROPP_M); REGNET.frustumCulled = false; scen.add(REGNET);
const slump = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const RING_M = (() => { const c = duk(256, 256), x = c.getContext('2d'); x.strokeStyle = '#F4FAFF'; x.lineWidth = 13; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke(); return tex(c); })();
const ringen = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: RING_M, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 })); m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 4; scen.add(m); return m; };
const MARKRING = Array.from({ length: 5 }, ringen), POLRING = Array.from({ length: 7 }, ringen);
// pölen: en lite ojämn rund yta i ljus blågrå krita med en ljusare kant, platt på sidan; solens spegling tonas in
const POL = { x: PLATS.pol[0], z: PLATS.pol[1] + 0.005, rx: 0.17, rz: 0.1 };
const polC = sol => { const c = duk(1024, 620), x = c.getContext('2d');
  kritYta(x, 1024, 620, '#9CC4DD', '#86B2D0', '#BEDCEE', 0.35);
  const bana = k => { x.beginPath(); for (let a = 0; a <= 64; a++) { const v = a / 64 * 2 * Math.PI, r = k * (1 + 0.045 * Math.sin(3 * v + 0.6) + 0.03 * Math.sin(5 * v + 2)); x.lineTo(512 + 470 * r * Math.cos(v), 310 + 280 * r * Math.sin(v)); } x.closePath(); };
  x.globalCompositeOperation = 'destination-in'; bana(1); x.fill(); x.globalCompositeOperation = 'source-atop';
  x.strokeStyle = 'rgba(240,249,255,0.75)'; x.lineWidth = 20; bana(0.985); x.stroke();
  x.strokeStyle = 'rgba(92,140,172,0.35)'; x.lineWidth = 14; bana(0.93); x.stroke();
  x.fillStyle = 'rgba(255,255,255,0.35)'; for (const [a, b, r] of [[300, 180, 120], [690, 440, 150], [420, 480, 80]]) { x.beginPath(); x.ellipse(a, b, r, 16, -0.05, 0, 7); x.fill(); }
  if (sol) { const i = SOL_M.image, s = 330, w = s * i.width / i.height; x.globalAlpha = 0.75; x.save(); x.translate(690, 330); x.scale(1, -0.8); x.drawImage(i, -w / 2, -s / 2, w, s); x.restore(); x.globalAlpha = 1; }
  return tex(c); };
const polMesh = (map, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * POL.rx, 2 * POL.rz), mat2(map)); m.rotation.x = -Math.PI / 2; m.position.set(POL.x, SIDA + 0.0012 + o, POL.z); m.receiveShadow = true; m.renderOrder = 2; m.visible = false; scen.add(m); return m; };
const mat2 = map => new THREE.MeshLambertMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
const POLEN = polMesh(polC(false), 0), POLSOL = polMesh(polC(true), 0.0003);
// enstaka droppar: den på nosen, stänket ur pölen, dropparna från tassarna
const dropp1 = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.015, 0.025), droppMat()); m.customDepthMaterial = djup(DROPP_M); m.visible = false; scen.add(m); return m; };
const PARLAN = dropp1(); PARLAN.geometry = new THREE.PlaneGeometry(0.023, 0.023); PARLAN.material.map = PARL_M;
const NOSDROPP = dropp1(), NOSSTANK = [0, 1, 2].map(dropp1), STANK = Array.from({ length: 16 }, dropp1);
const FARG = { moln: ['#FFFFFF', '#C3CAD1'], ljus: ['#FFE8CC', '#DCE6EE'] }, C0 = new THREE.Color();
const tona = (c, [a, b], k) => c.set(a).lerp(C0.set(b), k);
function regnet(t) {
  const k = regnK(t), g = graK(t), M4 = new THREE.Matrix4(), q = v3();
  REGNET.visible = k > 0.01;
  // ingen droppe över rävens huvud i bild, varken framför eller bakom (såg ut som tårar; QA 29/11 fynd 13: undantaget räknas i bild, inte i djupet)
  const hb = REGNET.visible ? [[220, 60], [800, 60], [220, 700], [800, 700]].map(pt => fig2varld(pt).project(cam)) : [], hx = hb.map(v => v.x), hy = hb.map(v => v.y);
  const HR = hb.length && [Math.min(...hx) - 0.02, Math.max(...hx) + 0.02, Math.min(...hy) - 0.03, Math.max(...hy) + 0.03];
  if (REGNET.visible) { for (let i = 0; i < NREGN; i++) { const d = 2.3 + 0.6 * slump(i, 3), f = t / d + slump(i, 4), n = Math.floor(f), u = f - n;
      const x = -1.02 + 2.04 * slump(i + n * 7, 1), z = -0.5 + 1.1 * slump(i + n * 7, 2), px = x + 0.03 * (1 - u), py = SIDA + 0.012 + 1.0 * (1 - u);
      q.set(px, py, z).project(cam); const iAnsiktet = q.x > HR[0] && q.x < HR[1] && q.y > HR[2] && q.y < HR[3];
      const s = i / NREGN < k && !iAnsiktet ? 1 : 0; M4.makeScale(s, s, 1).setPosition(px, py, z); REGNET.setMatrixAt(i, M4); }
    REGNET.instanceMatrix.needsUpdate = true; }
  MARKRING.forEach((m, i) => { const f = t / 2.2 + i / MARKRING.length, n = Math.floor(f), u = f - n, r = 0.023 * u + 0.004; m.visible = i / MARKRING.length < k;
    m.position.set(-0.9 + 1.8 * slump(i + n * 13, 5), SIDA + 0.0016, -0.1 + 0.65 * slump(i + n * 13, 6)); m.scale.set(r, r * 0.8, 1); m.material.opacity = 0.35 * (1 - u); });
  // pölen växer, ringar från regnet och från hoppen
  const pk = mjuk((t - POL_T[0]) / (POL_T[1] - POL_T[0])), ute = t >= POL_T[0] && t < STANG + 0.6, ner = 1 - mjuk((t - STANG - 0.25) / 0.35);
  for (const m of [POLEN, POLSOL]) { m.visible = ute; m.scale.setScalar(Math.max(0.01, pk)); }
  POLEN.material.opacity = 0.92 * ner; POLSOL.material.opacity = ner * mjuk((t - SOL_T[0] - 0.4) / 1.2); POLSOL.visible = ute && POLSOL.material.opacity > 0.01;
  POLSOL.material.opacity *= 0.94 + 0.06 * Math.sin(t * 2.2);
  const hopp = PLASK.flatMap(a => [0, 0.22, 0.44].map(o => [a + o, 0.9])), hej = [[MAL('24f', 71) + 0.15, 1.3], [MAL('24f', 71) + 0.5, 1.3]];
  const fot = fig2varld([ST_BEN[0], FOT]), dopR = DOPP.map(d => [d - 0.02, 0.8, Math.min(fot.x, POL.x + 0.11), rav.position.z + 0.02, 0.04]);   // doppet: små ringar vid foten
  const stora = [...hopp, ...hej, [HOPP[5].t0 + 0.05, 1.0], ...dopR].filter(([a, d]) => t >= a && t < a + d);
  POLRING.forEach((m, i) => { let on = false;
    if (i < 5) { const E = stora[i]; if (E) { const u = (t - E[0]) / E[1], r = lerp(E[4] ? 0.01 : 0.03, E[4] ?? 0.155, 1 - (1 - u) ** 2); on = ute; m.position.set(E[2] ?? POL.x, SIDA + 0.002, E[3] ?? POL.z); m.scale.set(r, r * 0.57, 1); m.material.opacity = 0.9 * (1 - u); } }
    else { const f = t / 2.4 + (i - 5) / 2, n = Math.floor(f), u = f - n, v = 6.283 * slump(i + n * 11, 7), q = 0.62 * Math.sqrt(slump(i + n * 11, 8)), r = 0.006 + 0.022 * u; on = ute && pk > 0.6 && (i - 5) / 2 < k;
      m.position.set(POL.x + POL.rx * q * Math.cos(v), SIDA + 0.002, POL.z + POL.rz * q * Math.sin(v)); m.scale.set(r, r * 0.6, 1); m.material.opacity = 0.45 * (1 - u); }
    m.visible = on; });
  // stänket: runda droppar i bågar åt sidorna
  const pl = PLASK.findLast(a => t >= a - 0.02 && t < a + 0.8);
  STANK.forEach((m, i) => { m.visible = pl != null; if (pl == null) return; const u = k01((t - pl + 0.02) / (0.55 + 0.25 * slump(i, 9))), sid = i % 2 ? 1 : -1, v = 0.25 + 0.75 * slump(i, 10);
    m.visible = u < 1; m.position.set(POL.x + sid * (0.05 + 0.15 * v * u), SIDA + 0.01 + (0.07 + 0.09 * slump(i, 11)) * Math.sin(Math.PI * u), POL.z + 0.03 + 0.07 * (slump(i, 12) - 0.3) * u); m.scale.setScalar(0.8 + 0.5 * slump(i, 13)); m.rotation.z = -sid * lerp(0.9, 2.4, u); });
  // droppen på nosen
  // faller uppifrån bildens överkant med fart och sträcks ut, trycks ihop till en rund pärla som dallrar på nosen, ligger kvar medan Malin
  // säger "på nosen", dallrar i skakningen och flyger av åt sidan i en båge med två små droppar. Inga stänk över ansiktet (såg ut som tårar)
  { const n = fig2varld(NOS), u = k01((t - DROPP_NOS + DROPP_FALL) / DROPP_FALL), w = t - DROPP_NOS, av = (t - DROPP_AV - 0.22) / 0.5;
    NOSDROPP.visible = u > 0 && w < 0; NOSDROPP.material.opacity = 1;
    NOSDROPP.position.set(n.x, n.y + 0.018 + 0.2 * (1 - u ** 2), n.z + 0.012); NOSDROPP.scale.set(1.6 * (1 - 0.15 * u), 1.6 * (1 + 0.3 * u), 1);
    PARLAN.visible = w >= 0 && av < 1; PARLAN.material.opacity = 1 - mjuk((av - 0.75) / 0.25);
    const dall = 0.45 * Math.exp(-4.5 * w) * Math.cos(17 * w) + 0.05 * Math.sin(5 * w) + 0.16 * bump(DROPP_AV - 0.1, DROPP_AV + 0.25, t, 0.1) * Math.sin(26 * t), f = Math.max(0, av);
    PARLAN.scale.set(1 + dall, 1 - dall * 0.8, 1); PARLAN.position.set(n.x + 0.24 * f, n.y + 0.004 - 0.008 * dall + 0.012 * Math.sin(Math.PI * Math.min(1, f * 1.6)) - 0.11 * f * f, n.z + 0.012 + 0.02 * f);
    NOSSTANK.forEach((m, i) => { const q = (av - 0.06 * (i + 1)) / 0.9; m.visible = i < 2 && q > 0 && q < 1; m.material.opacity = 1 - mjuk((q - 0.7) / 0.3); m.scale.setScalar(0.55 - 0.12 * i); m.rotation.z = -1.1 - 1.2 * q;
      m.position.set(n.x + (0.03 + (0.17 - 0.04 * i) * q) , n.y + (0.008 - 0.012 * i) * Math.sin(Math.PI * q) - 0.07 * q * q, n.z + 0.013); }); }
  // himlen och ljuset
  GRAHIMMEL.visible = g > 0.005; GRAHIMMEL.material.opacity = 0.95 * g; MOLNEN.forEach(o => tona(o.m.material.color, FARG.moln, g));
  LJUSET.hemi.intensity = 2.2 * (1 - 0.14 * g); LJUSET.ljus.intensity = 2.2 * (1 - 0.3 * g); tona(LJUSET.ljus.color, FARG.ljus, g);
  const su = mjuk((t - SOL_T[0]) / (SOL_T[1] - SOL_T[0])); SOLEN.visible = su > 0; SOLEN.position.z = lerp(SOL_POS[1] - 0.42, SOL_POS[1], su); SOLEN.rotation.z = 0.06 * Math.sin(t * 0.9);   // gungar i sitt eget plan: vridningen runt y stack in vänsterkanten i himlen (Sanna 30/11)   // går upp bakom kullarna
  // stövlarna: står där kritan ritade dem, glider en i taget i en låg båge till foten och sitter sedan på riggen
  ST_HALV.forEach((K, i) => { const [a, b] = ST_GLID[i]; K.m.visible = t >= ST_KLAR - 0.05 && t < b; K.flik.visible = K.m.visible && t < a; K.m.castShadow = t < a;
    const u = mjuk((t - a) / (b - a)), bx = ST_BEN[i] + (i ? 1 : -1) * ST_B * (0.5 - ST_SKAFT), mal = fig2varld([bx, ST_SULA]), s = lerp(1, ST_B * ENHET / (K.w * 1096 / 1165), u);
    K.m.position.set(lerp(K.x, mal.x, u), lerp(K.y, mal.y, u) + 0.012 * Math.sin(Math.PI * u), lerp(K.z, mal.z + 0.02, u)); K.m.scale.set(s, s, 1); });
}

// ---- ekorren (rad 21c, 21d, 24b): tittar fram bakom stammen, skuttar till ekollonen, tar ett och skuttar tillbaka ----
// ekorren tittar åt höger och vänds aldrig: skutten går rakt fram mot kameran, inte baklänges åt vänster (QA Rörelse 6)
// Sanna 28/11 (2:47) "avoid things going through": stammen är x −0,56 … −0,29 i kortet (z −0,2). Ekorren skuttar först åt vänster bakom
// stammen (ut), sedan fram förbi stammens vänstra kant, där kortet är genomskinligt, och vidare till ekollonen
const EKP = { svans: [EK.x - 0.1, EK.z - 0.06], ut: [EK.x - 0.27, EK.z - 0.06], uppe: [EK.x - 0.23, EK.z + 0.17], mitt: [EK.x - 0.19, EK.z + 0.19], ekollon: [EKOLLON_POS[0][0] - 0.04, EKOLLON_POS[0][1] - 0.04] };
const E0 = MAL('21d', 38), FORE = 1.0;   // ekorren skuttar fram FORE s före "Titta, där är den ju!" (QA 29/11, fynd 3: förut på samma ord)
const SKUTT = [[E0 + 0.05 - FORE, E0 + 0.4 - FORE, 'svans', 'ut', 0.04], [E0 + 0.45 - FORE, E0 + 0.8 - FORE, 'ut', 'uppe', 0.05], [E0 + 0.95 - FORE, E0 + 1.15 - FORE, 'uppe', 'mitt', 0.04], [E0 + 1.3 - FORE, E0 + 1.6 - FORE, 'mitt', 'ekollon', 0.04],
  [E0 + 2.3 - FORE, E0 + 2.8 - FORE, 'ekollon', 'uppe', 0.06], [MAL('24b', 68) + 0.1, MAL('24b', 68) + 0.6, 'uppe', 'uppe', 0.06]];
const TAR = E0 + 1.9 - FORE;
function ekorrPos(t) {
  let [x, z] = EKP.svans, y = 0;
  for (const [a, b, f, g, h] of SKUTT) { if (t >= b) [x, z] = EKP[g]; else if (t >= a) { const u = (t - a) / (b - a), m = mjuk(u);
    x = lerp(EKP[f][0], EKP[g][0], m); z = lerp(EKP[f][1], EKP[g][1], m); y = h * Math.sin(Math.PI * u); } }
  return [x, y, z];
}

// ---- siffrorna 1, 2, 3 när Malin räknar ekollonen (rad 20b): det delade klistermärket (skillen klistermarken, verktyg/klistermarke.js)
// exakt som 065, så att siffrorna ser likadana ut i alla filmer. Snett ovanför varje ekollon till höger (aldrig över det), slås upp på
// sitt ord, borta vid nästa rad ----
function siffror(t, ord) {
  let h = ''; const t1 = S('21');
  EKOLLONEN.forEach((k, i) => { const t0 = ord[i]; if (t < t0 - 0.2 || t > t1) return;
    const p = v3(k.x + 0.04, SIDA + 0.075, k.z + 0.01), [x, y] = skarm(p), [, y2] = skarm(p.clone().add(v3(0, 0.05, 0)));
    h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -4][i] }); });
  return h;
}

// ---- en bildruta ----
async function bildruta(t) {
  KORTEN.parm(t);
  for (const k of [...ORDNING, EKORREN, SVAMPEN]) {
    // svampen: hatten tittar fram, sedan helt upp
    stall(k, k === SVAMPEN ? KORTEN.e(k, t, t < SVAMP_UPP ? 0.45 * mjuk((t - k.upp) / 0.5) : 0.45 + 0.55 * reser((t - SVAMP_UPP) / 0.35)) : KORTEN.e(k, t));
    if (k.vaj !== undefined) k.m.rotation.z = 0.02 * Math.sin(t * 1.1 + k.vaj) * k01((t - k.upp - 0.45) / 0.5);
  }
  EKORREN.m.visible = t >= EKORREN.upp; SVAMPEN.m.visible = t >= SVAMPEN.upp;
  // eken: grön, kritans löv, höstfärgen som breder ut sig från lövet
  krona(t < KRONA[0] ? 0 : (t - KRONA[0]) / (KRONA[1] - KRONA[0]));
  // kritans löv vajar lite på grenen och lugnar sig medan kronan byter färg; när den är klar sitter lövet inritat i kronan
  LOVET.m.visible = t >= LOV_KLAR - 0.05 && t < LOV_FALL[0];
  LOVET.m.rotation.z = 0.06 * Math.sin((t - LOV_KLAR) * 1.6) * k01((t - LOV_KLAR) / 0.8) * (1 - mjuk((t - KRONA[0]) / (KRONA[1] - KRONA[0])));
  EKHOST.m.scale.setScalar(1 + 0.025 * bump(MAL('24c', 69) + 0.3, MAL('24c', 69) + 1.0, t, 0.2) + 0.015 * bump(KRONA[1] - 0.5, KRONA[1] + 0.5, t, 0.3));
  // svampen studsar (rad 22b, 24e), stubben och svampen glimtar
  SVAMPEN.m.scale.setScalar(1 + 0.12 * Math.max(bump(SVAMP_UPP, SVAMP_UPP + 0.5, t, 0.15), bump(SVAMP_ORD, SVAMP_ORD + 0.5, t, 0.15), bump(MAL('24e', 70) + 0.2, MAL('24e', 70) + 0.8, t, 0.2)));
  HOGBAK.m.scale.set(1 + 0.03 * bump(LIGG0 + 2.2, LIGG0 + 3.3, t, 0.3) * Math.sin(t * 14), 1, 1);   // prasslar när räven lägger sig
  // markens löv studsar på sina färgord (rad 19b)
  const ORD = ORD_LOV, hejLov = MAL('24c', 69) + 0.3;
  MARKLOV.forEach((k, i) => { const h = Math.max(bump(ORD[i], ORD[i] + 0.6, t, 0.2), 0.7 * bump(hejLov + i * 0.12, hejLov + 0.6 + i * 0.12, t, 0.2));
    k.m.position.y = k.y + 0.03 * h; k.m.rotation.x = -Math.PI / 2 + 0.35 * h; k.m.scale.setScalar(1 + 0.12 * h); });   // lövet är större nu: lugnare lyft   // lyfter lite och tippar upp mot oss på färgordet
  // ekorren
  { const [x, y, z] = ekorrPos(t); EKORREN.m.position.set(x, SIDA + y, z);
    const bl = ((t + 1.3) % 3.6) < 0.14; EKORREN.m.material.map = EKORREN.m.customDepthMaterial.map = bl ? EKORRE_BLUND : EKORRE; }
  // ekollonet ekorren tar: följer med i famnen, ligger kvar hos den
  { const k = EKOLLONEN[0]; if (t >= TAR) { const [x, y, z] = ekorrPos(t), u = mjuk((t - TAR) / 0.3);
      k.m.position.set(lerp(k.x, x + 0.028, u), lerp(k.y, SIDA + y + 0.016, u), lerp(k.z, z + 0.012, u)); k.m.scale.setScalar(lerp(1, 0.62, u)); }
    else k.m.position.set(k.x, k.y, k.z); }
  // Sanna 29/11: halsduken ska aldrig ligga platt. Samma stående plan under teckning, väntan och glidning.
  { const K = HALSDUKKORT; K.m.visible = t >= HD_KLAR - 0.05 && t < HD_PA; K.flik.visible = false;
    const studs = bump(HD_KLAR, HD_KLAR + 0.45, t, 0.15);   // upprätt från första bildrutan, ett pop och en liten studs när fyllningen är klar (QA 29/11, fynd 2)
    K.m.rotation.x = 0; K.m.position.set(K.x, K.y, K.z); K.m.scale.set(1 + 0.05 * studs, 1 + 0.07 * studs, 1);
    // landar exakt där riggens halsduk sitter och lika stor (inget hopp vid bytet), i en låg båge under hakan; ingen skugga på räven under glidningen
    K.m.castShadow = t < HD_GLID[0];
    if (t >= HD_GLID[0] && t < HD_PA) { const u = mjuk((t - HD_GLID[0]) / (HD_GLID[1] - HD_GLID[0])), mal = fig2varld([HD_MAL.x, HD_MAL.y]), sx = lerp(1, HD_MAL.b / K.w, u), sy = lerp(1, HD_MAL.h / K.h, u);
      K.m.position.set(lerp(K.x, mal.x, u), lerp(K.y, mal.y - K.h * sy / 2, u) + 0.025 * Math.sin(Math.PI * u), lerp(K.z, mal.z + 0.02, u)); K.m.scale.set(sx, sy, 1); } }
  lov(t); lovFall(t);
  vik(RAVKORT, KORTEN.e(RAVKORT, t)); rav.visible = t >= RAV_IN;
  await ritaRav(t); regnet(t); puff(t);
  DOF.fokus(KAM.aktiv(t));
  scen.updateMatrixWorld(true);
  // kritan och glimtarna i #ov
  let ov = KR.rita(t);
  MARKLOV.forEach((k, i) => { const p = k.m.position.clone().add(v3(0, 0.04, -0.08)); ov += glimt(t, ORD[i], p); ov += glimt(t, hejLov + i * 0.12, p, 70, 3); });
  const ORD3 = RD.ORD.rakna.map(s => MAL('20b', 34) + s);   // "Ett … två … tre" (34-vi-raknar-snabb, pauserna kortade)
  ov += siffror(t, ORD3);
  EKOLLONEN.forEach((k, i) => { const h = bump(ORD3[i], ORD3[i] + 0.5, t, 0.15), famn = i === 0 ? lerp(1, 0.62, mjuk((t - TAR) / 0.3)) : 1;
    k.m.scale.setScalar((1 + 0.25 * h) * famn); ov += glimt(t, ORD3[i], k.m.position.clone().add(v3(0, 0.03, 0)), 60, 3); });
  ov += glimt(t, KRONA[1] - 0.4, v3(EK.x + 0.05, SIDA + 0.72 * EK.h, EK.z), 150, 5);   // kronan är klar
  ov += glimt(t, SVAMP_ORD, SVAMPEN.m.position.clone().add(v3(0, LUFT ? 0.058 : 0.1, 0)), 80, 4);
  ov += glimt(t, hejLov, v3(EK.x, SIDA + 0.75 * EK.h, EK.z), 160, 5) + glimt(t, MAL('24e', 70) + 0.2, SVAMPEN.m.position.clone().add(v3(0, LUFT ? 0.058 : 0.1, 0)), 80, 4)
    + glimt(t, MAL('24b', 68) + 0.3, EKORREN.m.position.clone().add(v3(0, 0.12, 0)), 70, 3) + glimt(t, S('01a') + 0.2, v3(0, SIDA + 0.1, 0.2), 120, 4);
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: vyerna ur storyboarden, en svag glidning i varje ----
const VY = {
  in: () => [v3(-0.1, 1.25, 2.4), v3(0, 0.32, -0.2), 32],
  ek: () => LUFT ? [v3(EK.x + 0.28, 0.6, 2.6), v3(EK.x + 0.36, 0.47, EK.z), 18.5] : [v3(EK.x + 0.28, 0.66, 2.6), v3(EK.x + 0.38, 0.52, EK.z), 21],   // längre bort och smalare: hela kronan, men himlens kanter och bordet syns inte
  gren: () => [LOVPOS.clone().add(v3(0.04, LOVH / 2, 0.58)), LOVPOS.clone().add(v3(0, LOVH / 2, 0)), 32],   // lövet ca 45 % av bildhöjden
  halv: g => [g.clone().add(v3(0.06, 0.26, 0.78)), g.clone().add(v3(0, 0.16, 0)), 30],
  nara: g => [g.clone().add(v3(0.03, 0.26, 0.64)), g.clone().add(v3(0, 0.21, 0)), 28],   // öronen med
  nos: g => [g.clone().add(v3(-0.07, 0.22, 0.8)), g.clone().add(v3(-0.07, 0.17, 0)), 28],   // räven hel och ekollonen vid fötterna (21b: räven luktar på dem, QA förbättring 4)
  bred: () => [v3(0, 0.6, 1.8), v3(0, 0.34, -0.2), LUFT ? 26 : 28],   // ?prov=l: pärmens kant syntes nere till vänster utan granarna
  halsduk: () => [v3(-0.06, 0.36, 1.12), v3(-0.06, 0.17, 0.26), 30],   // hela räven och halsduken på marken
  'hog-ut': () => [v3(HOG.x - 0.2, 0.47, HOG.z + 1.22), v3(HOG.x - 0.25, 0.28, HOG.z + 0.02), 29.5],   // kameran glider ut med hoppet (rad 16, som 062)
  hog: () => LUFT ? [v3(HOG.x - 0.13, 0.46, HOG.z + 1.16), v3(HOG.x - 0.21, 0.27, HOG.z + 0.02), 29.5] : [v3(HOG.x - 0.14, 0.5, HOG.z + 1.08), v3(HOG.x - 0.14, 0.25, HOG.z + 0.02), 30],   // utan trädet vid stubben syntes sidkanten och bordet till höger   // vidare än storyboarden: hoppet syns helt
  uppslag: () => LUFT ? [v3(0.0, 0.98, 2.0), v3(0.0, 0.2, 0.12), 25]   // QA 29/11 fynd 7: högre och bakåt, så att ekens krona och lövhögen ryms
     : [v3(0, 0.98, 1.8), v3(0, 0.12, 0.0), 28],   // Sanna 28/11 "show leaves better in frame": lägre och närmare, så att löven på marken ligger mitt i bilden  // fov 28: bokens kant syns inte
  'ekmark-titta': () => [v3(-0.3, 0.26, 0.72), v3(-0.3, 0.11, -0.06), 29],   // rad 20: kameran glider ner till ekollonen under frågan
  ekmark: () => LUFT ? [v3(-0.3, 0.3, 0.82), v3(-0.3, 0.1, 0.04), 30]   // QA 29/11 fynd 7: närmare och lägre mot ekollonen, utan det röda lövet i kanten
     : [v3(-0.3, 0.42, 0.95), v3(-0.33, 0.13, 0.02), 30],
  ekollon: () => LUFT ? [v3(-0.325, 0.24, 0.6), v3(-0.325, 0.11, 0.06), 28] : [v3(-0.38, 0.22, 0.42), v3(-0.38, 0.1, 0.06), 28],   // Sanna 28/11 "show all in frame": alla tre ekollonen och siffrorna 1–3
  stam: () => [v3(-0.3, 0.42, 0.95), v3(-0.3, 0.2, -0.04), 30],   // ekorren vid stammen och hela räven vid ekollonen
  stubbe: () => LUFT ? [v3(0.62, 0.36, 1.12), v3(0.62, 0.15, 0.12), 20]   // QA 29/11 fynd 12: svampen i mitten, högen bara i kanten
     : [v3(0.72, 0.4, 1.1), v3(0.48, 0.2, 0.0), 28],   // tittar lite åt vänster (sidans högra kant syns inte); räven ryms vid svampen (22b, 24e)
  'rav-svamp': () => LUFT ? [v3(0.74, 0.42, 1.04), v3(0.57, 0.18, 0.08), 28] : [v3(0.68, 0.42, 1.0), v3(0.5, 0.2, 0.08), 30],
  droppe: g => [g.clone().add(v3(-0.02, 0.26, 0.62)), g.clone().add(v3(-0.05, 0.21, 0)), 27],   // nara, lite åt vänster: pärmens kant syns inte
  pol: () => [v3(-0.06, 0.42, 1.18), v3(-0.05, 0.175, 0.26), 30.5],   // hela räven och pölen
  'pol-ut': () => [v3(-0.06, 0.47, 1.36), v3(-0.05, 0.19, 0.26), 30.5],   // glider ut med hoppet i pölen (rad r8)
  ekorrhej: () => [v3(-0.4, 0.4, 0.98), v3(-0.38, 0.17, -0.04), 21.5], svamphej: () => [v3(0.78, 0.52, 1.0), v3(0.655, 0.125, 0.05), 21.5],   // hej då till ekorren och svampen utan räven i bildkanten (räven står i mitten nu)
  sol: () => [v3(0.05, 0.62, 2.3), v3(0.05, 0.47, -0.5), 23],   // QA 29/11 fynd 11: himlen med hela solen   // räven i pölen och himlen med solen
  hejda: g => [g.clone().add(v3(0, 0.34, 0.95)), g.clone().add(v3(0.0, 0.155, -0.3)), 29],
  slut: () => [v3(-0.1, 2.3, 2.9), v3(0, 0.1, 0.05), 32],   // den stängda boken hel och i mitten, också efter pushen (062:s läge skar pärmens främre hörn)
};
// ?prov=l: kameran lite längre bort i figurens och sakernas vyer (som 062); öppningen, de breda vyerna och stängningen som förut
if (LUFT) for (const [n, f] of Object.entries(VY)) if (!['in', 'bord', 'slut', 'bred', 'uppslag', 'gren', 'ek', 'stam', 'stubbe', 'rav-svamp', 'ekmark', 'hog', 'sol', 'ekorrhej', 'svamphej'].includes(n))
  VY[n] = g => { const [pos, mal, fov] = f(g); return [mal.clone().add(pos.clone().sub(mal).multiplyScalar(KDRAG)), mal, fov]; };
satt(PARM[1]); scen.updateMatrixWorld(true);
// bara i ?short (stående): [filmtid, x (andel av 16:9-bredden i mitten), bak, upp]
const SIKTE = [[59.3, 0.5, 2.1, -0.1], [74.55, 0.5, 2.1, -0.1], [74.65, 0.53, 1.6], [77.8, 0.53, 1.6], [79.2, 0.5, 1.4], [83, 0.5, 1.4], [84.2, 0.56, 1.7], [93.6, 0.56, 1.7],
  [241.8, 0.52, 1.85, -0.09], [255.3, 0.52, 1.85, -0.09], [256.3, 0.47, 1.4, -0.05], [263.42, 0.47, 1.4, -0.05], [263.52, 0.54, 1.7], [267.8, 0.54, 1.7]];
const KAM = kamera(cam, VY, { sikte: SIKTE, fovGlid: true, blur: n => /nara|ekollon|gren/.test(n) ? 0.008 : /halv|halsduk|hog|stam|stubbe|svamp|ekmark|pol|droppe/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
const GLID = { '02': [0, 1.6], '03': [0, 1.2], '05': [0.1, 1.3], '21c': [0, 1.2],
  // QA 29/11 fynd 9: glid i stället för att klippa inom samma plats. Halsduken: ut till räven och in igen; ekollonen: ner från hela uppslaget
  // under frågan, in på "Där är ekollonen", ut när räven går dit, in till nosen; hej då som en åkning över uppslaget (en glidning per replik,
  // som börjar 0,6 s före raden och är framme när Malin säger namnet)
  '13': [0, 0.9], '13b': [0, 1.0], '20b': [0.2, 1.2], '21': [0, 1.4], '21b': [0, 0.9],
  '24b': [-0.6, 1.0], '24c': [-0.6, 1.0], '24e': [-0.6, 1.0], '24f': [-0.6, 1.0], '25': [-0.6, 1.0] };   // in mot eken; in mot grenen (samma träd: glid, inte klipp); ut från grenen till eken; från räven och ekollonen till stammen (21c)
const ZOOM = { '07': 0.86, '13b': 0.86, '12': 0.88, '17': 0.86, '22c': 0.86, '23': 0.9, r1: 0.92, r8c: 0.86 };
let forra = '';
for (const r of RAD) {
  const namn = r.st.vy === 'logga' ? 'bord' : r.st.vy, pl = PLATS[r.st.plats] || PLATS.mitt, g = v3(pl[0], SIDA, pl[1]), key = namn + (KAM.VY[namn].length ? r.st.plats : '');
  if (r.id === '01a') { KAM.oppning(r.s, S('01b') + 0.9, 'in'); forra = 'in'; continue; }
  if (r.id === '01b') continue;
  if (r.id === '26') { KAM.slutet(r.s, insida); continue; }   // ut ur boken, pärmen slår igen, kameran åker upp mot medaljongen, kritirisen sluter sig (Sanna 28/11)
  // ansatsen före hoppen: kameran står i halvbild under laddningen och glider ut med hoppet (QA 29/11 fynd 1, som 062 rad 968)
  if (r.id === '20') { glid(r.s + 0.3, 2.2, 'ekmark-titta', g); forra = 'ekmark-titta'; continue; }
  if (r.id === '16') { glid(HOPP[0].t0 - 0.2, 0.6, 'hog-ut', g); continue; }
  if (r.id === 'r8') { glid(HOPP[3].t0 - 0.15, 0.6, 'pol-ut', g); continue; }
  // rad 22b: kameran följer räven till svampen medan den går (QA 29/11 fynd 9: förut ett klipp i 22c)
  if (r.id === '22b') { const w = GA[3]; glid(w[0] - 0.1, w[1] - w[0] + 0.2, 'rav-svamp', v3(PLATS.svamp[0], SIDA, PLATS.svamp[1])); forra = 'rav-svamp'; continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g);
  // Sanna 28/11 "some zoom effects": en lugn push in genom hela vyn på nyckelreaktionerna (hej, mysigt i halsduken, tack, löven på huvudet,
  // svampen, den fina höstdagen), aldrig ett snabbt zoomhopp; boken fyller bilden hela tiden
  if (ZOOM[r.id]) { const v = KAM.VYER.at(-1); v.till = [v.fran[0] + 1.5, v.fran[1] * ZOOM[r.id], v.fran[2] * (0.4 + 0.6 * ZOOM[r.id]), v.fran[3], v.fran[4]]; }
}
const plan = KAM.plan(DURATION);

// ---- ljudet: Malin, räven och effekterna ur raderna, kritans ritljud som slinga, skogen lågt under allt ----
// rävens läten 3 dB under Malin (QA: djurljuden 2–4 dB under rösten): Malin ligger på ca −17,6 LUFS × 2,5 = −9,6, varje läte får sin egen förstärkning ur
// filens uppmätta ljudstyrka (ffmpeg ebur128, 28/11), högst 5 så att topparna stannar under −3 dBFS (rav-gullig-7b når därför bara −16)
const RAV_LUFS = { 'rav-gullig-1b': -23.8, 'rav-gullig-2': -19.9, 'rav-gullig-2b': -20.0, 'rav-gullig-2c': -19.9, 'rav-gullig-2d': -20.0, 'rav-gullig-4': -19.9,
  'rav-gullig-4b': -20.0, 'rav-gullig-4c': -22.0, 'rav-gullig-5': -22.7, 'rav-gullig-5b': -22.4, 'rav-gullig-6': -24.7, 'rav-gullig-7': -24.6, 'rav-gullig-7b': -30.3,
  'rav-gullig-8': -25.6, 'rav-gullig-8b': -23.6, 'rav-fniss-1': -26.4, 'rav-gullig-3b': -25.8, 'rav-gullig-7d': -24.4, 'rav-gullig-6c': -22.5, 'rav-gullig-7c': -27.7, 'rav-gullig-4d': -19.9,
  'rav-fniss-2': -26.0, 'rav-fniss-3': -26.3, 'rav-gullig-8c': -24.0, 'rav-fniss-4': -26.0 };
if (DE) Object.assign(RAV_LUFS, { 'rav-gullig-1': -13.8, 'rav-gullig-1b': -5.7, 'rav-gullig-8c': -12.1 });   // tyska (rav-gullig-de/, 2026-12-13)
else if (PL) RAV_LUFS['rav-gullig-8b'] = -13.0;   // polska "Pa, pa!" (rav-gullig-pl/, uppslag.js PL_FIL byter 8c mot den), 2026-12-24
else if (EN) Object.assign(RAV_LUFS, { 'rav-gullig-1': -14.6, 'rav-gullig-1b': -14.7, 'rav-gullig-8c': -14.0 });   // engelska tagningarna (rav-gullig-en/, ebur128 2026-12-04)
const ravVol = f => Math.min(5, 10 ** ((-9.6 - 3 - (RAV_LUFS[f.split('/').pop()] ?? -20)) / 20));
const VOL = f => /rav-/.test(f) ? ravVol(f) : /(glitter|tindra|glimt)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /(pop|swoosh|hopp-mjuk|landa-mjuk)/.test(f) ? 0.7 : 1.0;
// radljud med ett fjärde fält { langd, fade } (vindstötarna) läggs in som extra, så att de tonas ut i stället för att spelas hela filen
const LANGA = [], RAD_LJUD = RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(([f, o, v, x]) => !x
  || (LANGA.push({ t: r.s + o, fil: 'assets/ljud/effekter/' + f + (/\.\w+$/.test(f) ? '' : '.m4a'), vol: VOL(f) * (v != null ? v / 0.7 : 1), ...x }), false)) }));
starta({ ...RD, RAD: RAD_LJUD }, plan, bildruta, { rost: 'hosten-i-boken', vol: VOL, matta: ['skogsljud/skogsljud-1', 0.25], RIT: KR.RIT, extra: [...LANGA, ...STEGLJUD] });
window.VYER = KAM.VYER;
