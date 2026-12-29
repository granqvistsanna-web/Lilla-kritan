// 062 Sommaren i boken, grind 6: hela scenen i Kritans bok. Boken och uppslaget som storyboarden (storyboard/scen.js), rörelserna
// som prov 2 (produktion/three-rum/popupbok/bok.js), kameran som vyer (verktyg/kamera3d.mjs), raderna ur rader.json.
// Scenens t = 0 är rad 01a (loggan, rad 00, läggs på i sammansättningen).
//   node avsnitt/062-sommaren-i-boken/scener/render.mjs avsnitt/062-sommaren-i-boken/scener/boken --snabb
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, lad, ruta, dataUrl, kontur, bredare, mat, urklipp, djup, skugga, mark, vik, stall, kortmotor,
  PARM, SLUTET, fallning, figurKort, vink as vinkU, kritan, ljuset, djupskarpa, kamera, skjut, lage, fran3, paZ, starta, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';


// Stillbildsprov runda 4 (Sanna 27/11): ?prov=s mindre saker och bredare bild ("bigger scene and smaller objects"), t lövträd
// bland granarna, f enskilda blommor som syns hela tiden; ?bad=2|3 andra bad (rad 15–16, "needs lots of polish")
const Q = new URLSearchParams(location.search), PROV = Q.get('prov') ?? 'l',   /* luftiga uppslaget (l) är standard, godkänt av Sanna 28/11; ?prov= ger det gamla */ BAD = +(Q.get('bad') || 4);   // bad 4 vald (Sanna 27/11 "Yes, use bad 4"), förut bad 3
// lövträden och de enskilda blommorna gäller nu (Sanna 27/11 "more individual flower assets", "new trees too"); prov=g visar de gamla
// ?prov=l luftigare uppslag (Sanna 28/11 "remove all pine trees, remove bush, make flowers smaller, all content a bit smaller"):
// inga granar och buskar, fyra lövträd utspridda, blommorna × 0,75, sakerna × 0,85 och kameran lite längre bort
const LUFT = PROV.includes('l');
const STOR = PROV.includes('s') ? 0.72 : LUFT ? 0.85 : 1, TRAD = !PROV.includes('g'), BLOM = !PROV.includes('g');
const FIGS = 1 - (1 - STOR) * 0.714, KDRAG = 1 + (1 - STOR) * 0.43;   // grodan och spaden (0,72 → 0,8), kamerans avstånd (0,72 → 1,12)

// ---- raderna ----
// rader.mjs direkt (läget per rad, st, finns inte i rader.json; rader.json skrivs för qa-verktygen)
const RM = await import('/avsnitt/062-sommaren-i-boken/storyboard/rader.mjs'), RD = rader(RM), { IN05, TA14, UPP15, FRAGA22B, GRAV22F, O, EN, DE, LYFT, PLASK49, MELLAN, UT, UT_T, PL } = RM, { RAD, RR, S, LN, SVAR, MAL, DURATION, rad, GLES, UPPSKATTAD } = RD;
const [ORD_SOL, ORD_BLOM, ORD_SLOTT, ORD_DAMM] = O.hej;   // hej då-raderna: saken sägs så här långt in i repliken (rader.mjs O, sv och en)

// ---- renderaren ----
const SC = scenen(), { scen, cam } = SC;

// ---- bilderna ----
const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/', RQ = '/assets/rekvisita/';
const [GRAN, BUSKE, DAMM, BLAD, NACKROS, VASS, GRODA, HIMMEL, KULLE_BAK, KULLE_FRAM, MOLN1, MOLN2, MOLN3, HINK, BLOMMOR, SAND] = await Promise.all([
  B + 'skogen-gron-saker/gran.png', B + 'skogen-gron-saker/barbuske.png', B + 'dammen-saker/damm.png', B + 'dammen-saker/blad.png',
  B + 'dammen-saker/nackros.png', B + 'dammen-saker/vass.png', P + 'gurra.png',
  ...['himmel', 'kulle-bak', 'kulle-fram', 'moln-stor', 'moln-mellan', 'moln-liten', 'hink', 'blommor', 'sand'].map(n => P + n + '.png')].map(lad));
// solen och glassen: kritan ritar dem (konturen i bildens egna px läggs på den beskurna bilden, ruta = beskärningen)
const [STEN, TRAD1, APPEL, EK, ...BLOMS] = await Promise.all([B + 'skogen-saker/sten.png', B + 'skogen-saker/trad.png', B + 'lekplatsen-saker/appeltrad.png', RQ + 'ek/cut/ek.png',
  ...['blomma-rod/cut/blomma-rod', 'blommor-gula/cut/blomma-gul-2', 'blomma-rosa/cut/blomma-lila', 'blomma-rosa/cut/blomma-rosa'].map(n => RQ + n + '.png'), B + 'vagen-saker/blomma-vit.png'].map(lad));
const [SOL_PARM, SOL_I, GLASS_I] = await Promise.all([bild(RQ + 'sol-gul/cut/sol-gul.png'), bild('/produktion/three-rum/popupbok/bilder/sol-bok.png'), bild(RQ + 'glass-rosa/cut/glass-rosa.png')]);
// samma sol som våren (065, Sanna 28/11 "same sun as spring", "bigger sun"); den delade bokens sol sol-bok.png (Sanna 28/11 "polish sun all use same sun",
// "more yellow sun", mellersta förslaget): skivan i (512, 512) r ca 262 px, 8 runda strålar r 280–437 (nya formen 28/11).
// Ansiktet ritas i den gamla solens mått (skiva r ca 250 kring 433/434) och skalas 1,37 till den nya skivan, som solAnsikte i 065. Pärmens siluett är kvar.
const SOL_ANS = x => { x.translate(512, 512); x.scale(1.37, 1.37); x.translate(-433, -434); };
// solen med ansikte (Sanna 27/11 runda 4 "bigger sun with face"): ögon med glans, rosiga kinder och ett leende på skivan (r ca 260 px)
const SOL_C = (() => { const c = duk(SOL_I.width, SOL_I.height), x = c.getContext('2d'), cx = 433, cy = 434; x.drawImage(SOL_I, 0, 0); SOL_ANS(x);
  x.fillStyle = 'rgba(244,120,110,0.45)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50, 42, 28, 0, 0, 7); x.fill(); }
  x.fillStyle = '#3A2414'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 78, cy - 30, 24, 32, 0, 0, 7); x.fill(); }
  x.fillStyle = '#FFF'; for (const s of [-1, 1]) { x.beginPath(); x.arc(cx + s * 78 + 8, cy - 42, 9, 0, 7); x.fill(); }
  x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy + 22, 62, 0.22 * Math.PI, 0.78 * Math.PI); x.stroke();
  return c; })();
// runda 12 (Sanna 28/11 "bit of motion to the sun"): strålarna är ett eget lager bakom skivan, så att de kan gunga och andas medan ansiktet står stilla
const solDel = (c, ut) => { const d = duk(c.width, c.height), x = d.getContext('2d'); x.drawImage(c, 0, 0); x.globalCompositeOperation = ut ? 'destination-out' : 'destination-in';
  x.beginPath(); x.arc(512, 512, ut ? 266 : 276, 0, 7); x.fill();
  const r = ruta(SOL_I), b = duk(r.w, r.h); b.getContext('2d').drawImage(d, -r.ox, -r.oy); return tex(b); };
const SOL = solDel(SOL_C), SOL_STRAL = solDel(SOL_C, true), GLASS = tex(trim(GLASS_I)), SOL_URL = SOL_C.toDataURL();
// solen blundar (hej då, QA 28/11): ögonen målas över med skivans gula och ritas som bågar
const SOL_BL = (() => { const c = duk(SOL_C.width, SOL_C.height), x = c.getContext('2d'), cx = 433, cy = 434; x.drawImage(SOL_C, 0, 0);
  const g = x.getImageData(512, 512 - 122, 1, 1).data; SOL_ANS(x); x.fillStyle = `rgb(${g[0]},${g[1]},${g[2]})`;
  for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 78, cy - 32, 30, 38, 0, 0, 7); x.fill(); }
  x.strokeStyle = '#3A2414'; x.lineWidth = 12; x.lineCap = 'round'; for (const s of [-1, 1]) { x.beginPath(); x.arc(cx + s * 78, cy - 40, 22, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke(); }
  return solDel(c); })();
// runda 9 (Sanna 28/11 "a bit more personality to the sun"): solen blinkar ibland, blinkar åt oss när den är ritad, skuttar glatt när den kommer,
// gungar till när Malin frågar om det är skönt i solen och tittar ner mot grodan när hon svettas
const SOL_BLINKA = (() => { const c = duk(SOL_C.width, SOL_C.height), x = c.getContext('2d'), cx = 433, cy = 434; x.drawImage(SOL_C, 0, 0);
  const g = x.getImageData(512, 512 - 122, 1, 1).data; SOL_ANS(x); x.fillStyle = `rgb(${g[0]},${g[1]},${g[2]})`;
  x.beginPath(); x.ellipse(cx + 78, cy - 32, 30, 38, 0, 0, 7); x.fill();
  x.strokeStyle = '#3A2414'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.arc(cx + 78, cy - 40, 22, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke();
  return solDel(c); })();
const KONTUR = Object.fromEntries(await Promise.all(['sol-gul', 'glass-rosa'].map(async s => [s, await kontur(s === 'sol-gul' ? '/produktion/three-rum/popupbok/bilder/sol-bok-kontur.json' : `${RQ}${s}/cut/${s}-kontur.json`)])));
// kritan ritar skivans kontur (bilder/sol-bok-kontur.json, den nya solen 28/11) och sedan strålarna medurs från toppen, så att teckningen blir bilden
KONTUR['sol-gul'] = [KONTUR['sol-gul'][0], ...Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, u = [Math.sin(a), -Math.cos(a)];   // 8 runda strålar, r 280–437, 52 breda (mätta i sol-bok.png), ett slutet streck var från insidan
  const P = (r, k) => `${(512 + r * u[0] - k * u[1]).toFixed(1)} ${(512 + r * u[1] + k * u[0]).toFixed(1)}`, b = 25; return `M${P(305, -b)} L${P(410, -b)} A${b} ${b} 0 0 1 ${P(410, b)} L${P(305, b)} A${b} ${b} 0 0 1 ${P(305, -b)}`; })];
KONTUR['glass-rosa'] = KONTUR['glass-rosa'].slice(0, 2);   // konturen och skarven, inga våffelstreck (Sanna 28/11, 1:00)
KONTUR.slott = await kontur('/avsnitt/062-sommaren-i-boken/kod/slott-kontur.json');
// den tomma struten: glassen utan kulan (kulan slutar ca y 200 i bilden)
const KON_C = duk(GLASS_I.width, GLASS_I.height); { const x = KON_C.getContext('2d'); x.drawImage(GLASS_I, 0, 0); x.clearRect(0, 0, KON_C.width, 196); }
const KON = tex(trim(KON_C));
const GLASS_URL = await dataUrl(RQ + 'glass-rosa/cut/glass-rosa.png'), KON_URL = KON_C.toDataURL();
// utkast B (Sanna 27/11 "frog build sand castle"): hinken utan spade, spaden för sig och sandslottet i delar (sandhögen, två torn och
// mitten), urklippta ur Sannas hink.png och sand.png i bilder/delat/. Otrimmade, så att bildens px går rakt in på kortet.
const DEL = P + 'delat/';
const [HINK_TOM_I, SAND_I, ...SLOTT_I] = await Promise.all(['delat/hink-tom', 'sand', 'delat/slott-hog'].map(n => bild(P + n + '.png')));   // runda 8: tornen är hinktorn i kod (HINKTORN)
const helTex = i => { const c = duk(i.width, i.height); c.getContext('2d').drawImage(i, 0, 0); return tex(c); };
// Spaden i kod (Sanna 28/11, 3:05 "build spade in code", och "spade needs polish it looks cut in half when picked up"): spade-kort.png var
// urklippt ur hinkbilden, där bladet låg dolt i hinken, så bladet slutade i ett rakt snitt när spaden lyftes; i handen täckte armen halva öglan.
// En hel spade (ögla, skaft, blad) ritas här en gång: som SVG i handen (riggens sakKod) och som kort i hinken. Enheten är hinkbildens px.
// Greppet (0, 0) är mitt på skaftet (35, 85); i handen står spaden på tvärs mot armen (v −65°), så att öglan syns ovanför handen och
// bladet under, i stället för att öglan gömmer sig under armen. I hinken lutar den 30° (öglan uppåt höger).
const SPADE_FORM = 'M14 0H56Q70 0 70 14V30Q70 44 56 44H44V116H66Q74 152 54 180Q35 200 16 180Q-4 152 4 116H26V44H14Q0 44 0 30V14Q0 0 14 0Z'
  + 'M22 12H48Q56 12 56 20V24Q56 32 48 32H22Q14 32 14 24V20Q14 12 22 12Z';
const spadeSvg = vit => `<g transform="rotate(30) translate(-35 -85)">${vit ? `<path d="${SPADE_FORM}" fill="#fff" stroke="#fff" stroke-width="16" stroke-linejoin="round" fill-rule="evenodd"/>` : ''}
  <path d="${SPADE_FORM}" fill="#F6C232" stroke="#C9871A" stroke-width="4" stroke-linejoin="round" fill-rule="evenodd"/>
  <path d="M14 132L30 124M12 147L36 134M17 162L42 148M9 8L22 4M31 58L31 104" stroke="#FFDD6E" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.85"/>
  <path d="M35 128V178M60 12V34" stroke="#DDA024" stroke-width="3" stroke-linecap="round" fill="none"/></g>`;
// kortet: hela spaden med vit kant i en ruta runt greppet (−104 … 90, −108 … 133), ritad dubbelt så stor
const SPADE_RUTA = [-104, -108, 194, 241], SPADE_V = -65;   // SPADE_V: spadens vinkel i handen mot armen (grader, medurs)
const SPADE_C = await (async () => { const i = new Image(), [x0, y0, w, h] = SPADE_RUTA;
  i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" width="${2 * w}" height="${2 * h}">${spadeSvg(true)}</svg>`);
  await i.decode(); const c = duk(2 * w, 2 * h); c.getContext('2d').drawImage(i, 0, 0, 2 * w, 2 * h); return c; })();

// runda 5 (Sanna 27/11 "can the book scene be bigger?"): boken 1,3 gånger större, sakerna lika stora, mer uppslag runt dem
const BOK = 1.3;
skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
const { insida, satt } = await skapaBok(scen, { farg: '#E8683A', figur: SOL_PARM, doodles: true, oppna: PARM, storlek: BOK });

// ---- uppslaget (som storyboarden) ----
// Kontaktskuggan vid kortets fot: en mjuk, rund skugga i stället för den gröna vikfliken, som såg ut som en fyrkantig skugga (Sanna 27/11)
// Molnen och solen kastar skugga på himlen (paSkuggsida).
const UPPSLAG = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.42, 0.16], paSkuggsida: true }), { platt, pa } = UPPSLAG;
const kort = (map, h, x, z, o = {}) => UPPSLAG.kort(map, o.skala !== false ? h * STOR : h, x, z, o);   // ?prov=s: sakerna × 0,72
// ?prov=l runda 6: den bakre kullen i dis (dess kritkant smälter mot himlen), och ingen av dem tar emot trädens skuggor.
// (Prövat och tillbaka: kullarna längre bak visade bordet bakom boken och flyttade knappt horisonten; jämnt utdragna kullar tog inte bort
// de lodräta skarvarna, som går genom gräset också och alltså kommer ur renderingen, inte kullbilden.)
const BAK = [kort(bredare(KULLE_BAK, 5.2 * BOK), 2.15 / 5.2, 0, -0.6, { skala: false }), kort(bredare(KULLE_FRAM, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47, { skala: false })];
if (LUFT) { BAK[0].m.material.color.set('#D8E6D2'); for (const k of BAK) k.m.receiveShadow = false; }
pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);   // himlen upp till pärmens kant (större bok)
const SOLEN = pa(SOL, 0.7, 0.12, 0.9), STRALAR = skugga(new THREE.Mesh(SOLEN.geometry, urklipp(SOL_STRAL))); STRALAR.customDepthMaterial = djup(SOL_STRAL); STRALAR.position.z = -0.002; SOLEN.add(STRALAR);   // större (runda 4; vårens sol med smala strålar 28/11, "bigger sun")
// runda 8 (Sanna 28/11, 0:39 "avoid cloud overlapping sun or eachother they are causing glitches"): molnen låg på samma djup som solen och
// drev 0,012/s åt var sitt håll (2,6 enheter på filmen), så de gled in i solen och i varandra och flimrade. Nu eget djup per moln, platser
// fria från solen (skivan x −0,23 … 0,47) och varandra, och bara en lugn gungning ±0,05.
const MOLNEN = [[MOLN1, 0.22, -0.78, 0.92], [MOLN2, 0.16, -0.5, 1.26], [MOLN3, 0.13, 0.74, 1.02]].map(([m, h, x, y], i) => ({ m: pa(m, h, x, y, 0.016 + 0.006 * i), x, z: 0, i }));
for (const k of MOLNEN) k.z = k.m.position.z;   // höjden på pärmen är z (y är djupet)
// runda 5: fler träd ut mot de större sidornas kanter
// runda 2 (Sanna 28/11 "trees can be bigger, vass smaller, a stone in front of a tree"): större träd ut mot sidorna, eken till höger om blad 2
// (grodan stod grönt på grönt framför den), vassen vid dammens kant (vänster och bakre), en sten vid foten av äppelträdet och en liten vid trädet längst till höger
// runda 6: träd 4 in från sidans kant (bordet syntes bredvid det; träd 1 in till −1,18 visade i stället bordet i glassens vy); träd 4 fram till z −0,3 prövades och blev för stort i blommornas vy
// runda 7 (Sanna 28/11, 1:34 "bg is a bit cluttered rmove bush and apple tree"): äppelträdet borta; och ("remove tree to the right") trädet längst till höger, två lövträd kvar
const SKOG = LUFT ? [[TRAD1, -0.92, -0.44, 0.97], [EK, 1.04, -0.46, 0.92]].map(([b, x, z, h]) => kort(b, h, x, z)) : [[-0.98, -0.36, 0.5], [-0.72, -0.4, 0.62], [-0.46, -0.34, 0.44], [0.38, -0.38, 0.56], [0.66, -0.33, 0.46], [0.94, -0.4, 0.6],
  [-1.24, -0.42, 0.56], [1.22, -0.36, 0.52], [-1.42, -0.16, 0.44], [1.42, -0.2, 0.46]].map(([x, z, h], i) => TRAD && i % 2 ? kort([TRAD1, APPEL, EK][((i - 1) / 2) % 3], h * 0.95, x, z) : kort(GRAN, h, x, z));
// Blommorna bakom busken (Sanna 27/11: "dont hide flowers as much"): högre och bredare än i storyboarden, ungefär halva blomhuvudena syns
// Runda 3 (Sanna 27/11 "place flowers more clearly"): ännu högre och lite åt sidan, så att blomhuvudena syns tydligt över busken
const BLOMMOR_BAK = kort(BLOMMOR, 0.52, 1.07, -0.22, { flik: false }); BLOMMOR_BAK.m.scale.x = 0.85; BLOMMOR_BAK.m.visible = !BLOM;
// enskilda blommor (runda 5, Sanna 27/11 "make flowers smaller": 0,72 av förut): röd, gul, lila, rosa i en sned rad bakom stranden vid blad 3, så att alla fyra syns, uppe hela tiden, en i taget när färgerna sägs
// ?prov=l (Sanna 28/11 "space flowers better"): två förskjutna rader med jämna mellanrum (ca 0,24), samma mitt vid stranden
const BLOMS_K = BLOM ? (LUFT ? [[0, 0.18, 0.6, 0.4], [1, 0.17, 0.84, 0.44], [2, 0.18, 0.72, 0.2], [3, 0.165, 0.97, 0.24]] : [[0, 0.18, 0.64, 0.47], [1, 0.17, 0.9, 0.36], [2, 0.18, 0.8, 0.16], [3, 0.165, 0.94, -0.02]]).map(([i, h, x, z]) => kort(BLOMS[i], LUFT ? h * 0.9 : h, x, z)) : [];
// ?prov=l runda 7 (Sanna 28/11 "some small grass fg assets"): små grästuvor (Sannas gras.png) längs sidans främre del och vid kanterna, så att
// bilden får förgrund. Utanför blommorna, dammen, sandhörnet och grodans hoppvägar. [x, z, höjd]
const GRAS = LUFT ? await lad('/assets/stiltest-premium/cut/egen/gras.png') : null;
const TUVOR = LUFT ? [[-1.05, 0.32, 0.075], [-0.88, 0.78, 0.09], [-1.12, -0.12, 0.06], [0.3, 0.66, 0.08], [0.78, 0.74, 0.09], [1.2, 0.42, 0.075], [1.18, 0.02, 0.06]].map(([x, z, h]) => kort(GRAS, h * 1.3, x, z)) : [];
const BUSKAR = LUFT ? [kort(BUSKE, 0.2, -1.01, -0.37)] /* runda 8 (1:03 "add a bush to the left"): en buske i glassens bild, utanför 1:34-bilden; runda 9 ("move bush a bit to the right, inward") −1,1 → −0,98 */ : [kort(BUSKE, 0.3, -0.12, -0.3), kort(BUSKE, 0.26, 1.02, -0.14)];
platt(tex(mark('#6CC04A', '#8ED46A', '#56A83A')), 2.26 * BOK, 0, 0.0, 1.5 * BOK, SIDA + 0.0004);
const DAMMEN = platt(DAMM, LUFT ? 1.28 : 1.45, -0.02, 0.06, LUFT ? 0.62 : 0.7);
// ?prov=l: dammens kant upphöjd (Sanna 28/11 "raise edge for pond a bit"): en oval ring ovanpå bildens vita kant, 0,012 hög. Ovansidan är
// bildens egen vita kritkant (bilden lagd i ringens plan), sidan lite mörkare krämvit, så att vattnet ligger nedsänkt.
if (LUFT) {
  const rx = 1.28 / 2, rz = 0.62 / 2, kx = rx - 1.28 * 42 / 977, kz = rz - 0.62 * 42 / 423, H = 0.008;   // runda 6: lägre och mörkare sida (såg ut som ett fat)
  const yta = new THREE.Shape(); yta.absellipse(0, 0, rx, rz, 0, Math.PI * 2);
  const hal = new THREE.Path(); hal.absellipse(0, 0, kx, kz, 0, Math.PI * 2, true); yta.holes.push(hal);
  const geo = new THREE.ExtrudeGeometry(yta, { depth: H, curveSegments: 96, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2 });
  const map = DAMM.clone(); map.repeat.set(1 / (2 * rx), 1 / (2 * rz)); map.offset.set(0.5, 0.5); map.needsUpdate = true;
  const kant = new THREE.Mesh(geo, [mat(map), mat(null, { color: '#CFC4AA' })]);
  kant.rotation.x = -Math.PI / 2; kant.position.set(-0.02, SIDA + 0.0005, 0.06); kant.castShadow = kant.receiveShadow = true; scen.add(kant);
}   // ?prov=l: dammen lite mindre (Sanna 28/11), bladen ryms fortfarande
// runda 8 (2:02 "avoid overlap with leaf when grodan badar"): blad 1 och badet isär, och simvarvet smalare (se grodPos)
const BLADPOS = { 1: LUFT ? [-0.32, 0.1] : [-0.24, 0.08], 2: LUFT ? [0.4, -0.02] : [0.45, -0.07],   // ?prov=l: blad 2 lite inåt, inte under den upphöjda kanten
  3: BLOM ? [0.76, -0.2] : [0.79, 0.04], bad: LUFT ? [0.04, -0.02] : [0.1, 0.0], mitt: [0.0, 0.17], kant3: [0.6, -0.06], sand: [-0.47, 0.6], sand0: [-0.32, 0.6] };   // runda 10 (Sanna 28/11, 2:38 "place bucket closer to sand"): sand0 −0,2 → −0,32, hinken står 0,12 närmare högen   // sand0: där hon landar i rad 22 (runda 9), sedan går hon med hinken till sand   // sand: bredvid hinken (utkast B)   // 3 = stranden vid blommorna, bad = mitt i dammen
platt(BLAD, 0.3, ...BLADPOS[1], undefined, SIDA + 0.003); platt(BLAD, 0.3, ...BLADPOS[2], undefined, SIDA + 0.003);
// entrén (Sanna 28/11, samma i alla fyra bokavsnitten): ett litet mittblad mellan blad 2 och grodans blad, så att hon hoppar in över bladen
// (blad 2 ligger utanför halvbilden). Framför badet (z 0,17 mot badets −0,02) och till vänster om näckrosen.
platt(BLAD, 0.2, ...BLADPOS.mitt, undefined, SIDA + 0.003);
// runda 7: stenen flyttad från äppelträdets fot (trädet borta) till högra foten på trädet längst till vänster
// runda 6: näckrosen in från bildens underkant, vass 1 ut ur dammens kant (stod i den); stenen vid (−0,52, −0,45) hamnade bakom vass 2, så den står kvar
const SMATT = [kort(NACKROS, 0.1, ...(LUFT ? [0.2, 0.22] : [0.12, 0.3]), { y: SIDA + 0.004, flik: false }), kort(VASS, LUFT ? 0.28 : 0.46, ...(LUFT ? [-0.72, 0.2] : [-0.84, 0.2]), { vaj: 0 }), kort(VASS, LUFT ? 0.2 : 0.34, ...(LUFT ? [-0.5, -0.14] : [0.62, -0.25]), { vaj: 2 }),
  ...(LUFT ? [kort(STEN, 0.16, -0.79, -0.4), kort(STEN, 0.1, 1.15, -0.4)] : [])];
// runda 8 (Sanna 28/11, 1:50 "add another stone behind damm", 2:10 "add 2 flowers behind damm small in bg, butterfly can hover them"):
// runda 9 (Sanna 28/11 "make stone in bg bigger"): stenarna ca 1,5 gånger större; ("set flowers the white ones in a cluster together") de vita blommorna i en grupp om tre; ("make butterfly hover a bit smaller") fjärilens svävande ungefär hälften så stort;
// ("make colored flowers a bit larger") de fyra färgblommorna 0,75 → 0,9 av förut; ("make tree bigger") båda lövträden 15 % större; ("move left tree more in") vänstra trädet −1,3 → −1,15 och ("much more in") → −0,92, stenen följer med; ("bush a bit in front of tree to the left") busken framför trädets vänstra fot
// en sten och två små vita blommor bakom dammens bakkant (vita, så att de inte blandas ihop med de fyra färgblommorna)
const BAKOM = LUFT ? [kort(STEN, 0.13, 0.46, -0.36), kort(BLOMS[4], 0.09, -0.16, -0.35), kort(BLOMS[4], 0.075, -0.07, -0.37), kort(BLOMS[4], 0.065, -0.24, -0.38)] : [];
SMATT.push(...BAKOM);
// hinken och sandslottet i ett sandhörn till vänster (runda 5, Sanna 27/11 "place hink and sandcastle to the left"), bort från blommorna
// utkast B: hinken lite mindre och sandhögen större, så att hinken kan forma tornen (tornet ur bilden är litet)
const HINKEN = kort(helTex(HINK_TOM_I), 0.22, -0.58, 0.76), SLOTTET = kort(helTex(SLOTT_I[0]), 0.36, -0.92, 0.58), BLOMMOR_UPPE = kort(BLOMMOR, 0.26, 0.98, 0.2);
const GLASSKORT = kort(GLASS, 0.24, -0.5, 0.44, { y: SIDA + 0.003 }), KONKORT = kort(KON, 0.1, 0, 0, { flik: false });
const GLASS_R = ruta(GLASS_I), SOL_R = ruta(SOL_I);
// sandfläcken under sandslottet (runda 4, Sanna 27/11 "sand patch under the sandslott"): en ojämn kritfläck som växer fram med kortet
const SANDFLACK = (() => { const w = 768, h = 320, c = duk(w, h), x = c.getContext('2d'), form = () => { x.beginPath();
    for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = 1 + 0.06 * Math.sin(a * 3 + 1) + 0.04 * Math.sin(a * 7);
      x[i ? 'lineTo' : 'moveTo'](w / 2 + Math.cos(a) * (w / 2 - 20) * r * 0.92, h / 2 + Math.sin(a) * (h / 2 - 20) * r * 0.9); } x.closePath(); };
  x.fillStyle = '#FFF'; x.lineWidth = 14; x.strokeStyle = '#FFF'; form(); x.fill(); x.stroke();
  const g = duk(w, h); kritYta(g.getContext('2d'), w, h, '#E9C877', '#F4DC9C', '#D2AA5A', 0.7);
  x.save(); form(); x.clip(); x.drawImage(g, 0, 0); x.restore();
  return platt(tex(c), 0.69, SLOTTET.x, SLOTTET.z + 0.01, 0.285, SIDA + 0.0012); })();
// slottets delar på sandhögens kort (barn till kortet, så att de fälls med det): torn 1, torn 2 och mitten, med origo i slottets fot
// (bildens rad 150). Tornen står under hinken när den landar och syns när den lyfts; mitten reser sig på "sandslott". När allt står
// byts sandhögen till hela sand.png (inga skarvar).
const SLOTT_H = SLOTTET.h, SLOTT_W = SLOTT_H * 439 / 320, SLOTT_HEL = helTex(SAND_I), SLOTT_HOG = SLOTTET.m.material.map;
const TORN_X = [174, 271].map(px => SLOTTET.x + (px / 439 - 0.5) * SLOTT_W), KULLE_Y = SIDA + SLOTT_H * (320 - 142) / 320;   // tornens mitt, sandhögens topp
// runda 8 (Sanna 28/11, 3:12 "make first hinks just normal hink shape and then kritan make it to a castle, in a puff animation"):
// hinken lämnar ett vanligt hinktorn (en upp-och-nedvänd hink i sand: smalare upptill, hinkens räfflor), inga tinnar. Kritan gör om
// högen till sandslottet med ett puff på "sandslott" (bygge, puff).
// runda 12 (Sanna 28/11, 3:17 "longer drawing before sandslott comes"): kritan ritar slottet på högens topp; ytan är slottets ruta ur sand.png (px 155–295 × 0–150)
const SLOTT_RUTA = { ox: 155, oy: 0, w: 140, h: 150, W: 439, H: 320 }, SLOTT_URL = (() => { const c = duk(439, 320), x = c.getContext('2d'); x.drawImage(SAND_I, 0, 0); x.clearRect(0, 150, 439, 170); return c.toDataURL(); })();
const RITYTA = (() => { const k = SLOTT_H / 320, g = new THREE.PlaneGeometry(140 * k, 150 * k); g.translate((225 - 219.5) * k, 75 * k, 0);
  const m = new THREE.Mesh(g, urklipp(SLOTT_HEL)); m.position.set(0, 170 * k, 0.004); m.visible = false; SLOTTET.m.add(m); return m; })();
const TW = 0.078, TH = TW * 230 / 200;
const HINKTORN = (() => { const w = 200, h = 230, c = duk(w, h), x = c.getContext('2d'), form = (r = 0) => { x.beginPath();
    x.moveTo(62 + r, 16 + r); x.quadraticCurveTo(100, 6 + r, 138 - r, 16 + r); x.quadraticCurveTo(150 - r, 20 + r, 152 - r, 34 + r); x.lineTo(176 - r, 188 - r);
    x.lineTo(188 - r, 194 - r); x.quadraticCurveTo(192 - r, 220 - r, 178 - r, 220 - r); x.lineTo(22 + r, 220 - r); x.quadraticCurveTo(8 + r, 220 - r, 12 + r, 194 - r);
    x.lineTo(24 + r, 188 - r); x.lineTo(48 + r, 34 + r); x.quadraticCurveTo(50 + r, 20 + r, 62 + r, 16 + r); x.closePath(); };
  x.fillStyle = x.strokeStyle = '#FFF'; x.lineWidth = 12; x.lineJoin = 'round'; form(); x.fill(); x.stroke();
  const g = duk(w, h); kritYta(g.getContext('2d'), w, h, '#E9C877', '#F4DC9C', '#D2AA5A', 0.7);
  x.save(); form(4); x.clip(); x.drawImage(g, 0, 0);
  x.strokeStyle = 'rgba(176,132,62,0.55)'; x.lineWidth = 6; x.lineCap = 'round';   // räfflorna efter hinken
  x.beginPath(); x.moveTo(26, 190); x.lineTo(174, 190); x.stroke();   // kanten där hinkens öppning stod
  x.strokeStyle = 'rgba(255,246,220,0.6)'; x.beginPath(); x.moveTo(66, 40); x.lineTo(50, 160); x.stroke();   // ljus kant på vänster sida
  x.restore(); return tex(c); })();
const TORN = [0, 1].map(n => { const g = new THREE.PlaneGeometry(TW, TH); g.translate(0, TH / 2, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(HINKTORN))); m.customDepthMaterial = djup(HINKTORN);
  m.position.set(TORN_X[n] - SLOTTET.x, SLOTT_H * 171 / 320, 0.0015 + n * 0.0004); m.visible = false; SLOTTET.m.add(m); return m; });
// spaden i hinken (kort, barn till hinken) och sanden som fylls i hinken (en kulle över öppningen, växer med skoporna)
const HH = HINKEN.h, HW = HH * 290 / 404, hpx = (px, py) => v3((px / 290 - 0.5) * HW, (1 - py / 404) * HH, 0);
// spaden i kod (se SPADE_FORM): greppet vid hinkens (203,5, 103,6), så att öglan sitter där den satt i hinkbilden (235, 49); kortet står
// bakom hinken, så att skaftet och öglan sticker upp över kanten och bladet är dolt i hinken
const SPADE_MITT = [SPADE_RUTA[0] + SPADE_RUTA[2] / 2, SPADE_RUTA[1] + SPADE_RUTA[3] / 2];
const SPADEKORT = (() => { const g = new THREE.PlaneGeometry(SPADE_RUTA[2] * HH / 404, SPADE_RUTA[3] * HH / 404), map = tex(SPADE_C);
  const m = skugga(new THREE.Mesh(g, urklipp(map))); m.customDepthMaterial = djup(map); m.position.copy(hpx(203.5 + SPADE_MITT[0], 103.6 + SPADE_MITT[1])).setZ(-0.003); HINKEN.m.add(m); return m; })();
// runda 9 (Sanna 28/11 "place spade in front of hink too"): spaden står lutad mot hinkens framsida, hela spaden syns, i början och när den läggs tillbaka
const SPADE_VILA = hpx(232, 262).setZ(0.012), SPADE_VILA_V = 0.42; SPADEKORT.position.copy(SPADE_VILA); SPADEKORT.rotation.z = SPADE_VILA_V;
const HINK_Y = HINKEN.m.position.y, HINK_START = [HINKEN.x + BLADPOS.sand0[0] - BLADPOS.sand[0], HINKEN.z];   // runda 9: hinken står först till vänster om där grodan landar
const SANDKULLE = (() => { const w = 220, h = 90, c = duk(w, h), x = c.getContext('2d'), form = r => { x.beginPath(); x.ellipse(110, 70, 100 - r, 62 - r, 0, Math.PI, 0); x.ellipse(110, 70, 100 - r, 14 - r, 0, 0, Math.PI); };
  x.fillStyle = '#9A7436'; form(0); x.fill();
  const g = duk(w, h); kritYta(g.getContext('2d'), w, h, '#E9C877', '#F4DC9C', '#D2AA5A', 0.7);
  x.save(); form(4); x.clip(); x.drawImage(g, 0, 0); x.restore();
  const gg = new THREE.PlaneGeometry(w * HH / 404, h * HH / 404); gg.translate(0, h * HH / 404 * (0.5 - 70 / 90), 0);
  const m = new THREE.Mesh(gg, urklipp(tex(c))); m.receiveShadow = true; m.position.copy(hpx(145, 146)).setZ(0.002); m.visible = false; HINKEN.m.add(m); return m; })();   // runda 10 (2:58 "sand in bucket a bit higher up"): foten 160 → 146, sanden ligger uppe i öppningen
// ---- ?prov=l: en fjäril för liv i bilden (Sanna 28/11 "maybe a butterfly to the summer video too, to add some life") ----
// Samma fjäril i kod som 065 Våren i boken (vingarna i vaxkorn med kritYta, vit kant 3 px och line boil 2,5 px i bild, ny brusbild 6 gånger/s),
// kopierad hit så att den delade koden lämnas orörd. Ingen replik: den flyger lugnt i bakgrunden, är borta under glassen och medan barnet letar
// blommorna (den ska inte ta det ögonblicket), landar på den rosa blomman när grodan luktar (rad 21), vilar på vassen vid sandhörnet och
// flyger upp mot solen vid hej då. Den vänder sig alltid mot kameran (snurrar aldrig) och flyger högt över grodans hopp.
let F_KANT = 14, F_BOIL = 3, F_FAS = 0;
const fBrus = (i, k) => Math.sin(i * 12.9898 + k * 78.233 + F_FAS * 37.719) * 43758.5453 % 1;
function fBlob(x, cx, cy, rx, ry, rot = 0, n = 48) {
  x.beginPath();
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, j = 1 + F_BOIL / Math.max(rx, ry) * fBrus(i % n, cx + cy);
    const px = Math.cos(a) * rx * j, py = Math.sin(a) * ry * j;
    x.lineTo(cx + px * Math.cos(rot) - py * Math.sin(rot), cy + px * Math.sin(rot) + py * Math.cos(rot)); }
  x.closePath();
}
const fStreck = (x, pts, w, farg) => { x.strokeStyle = farg; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath();
  pts.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](a + F_BOIL * 0.5 * fBrus(i, a), b + F_BOIL * 0.5 * fBrus(i + 7, b))); x.stroke(); };
function fKrit(x, f, farg, ljus, mork) {
  const W = x.canvas.width, H = x.canvas.height, m = duk(W, H), mx = m.getContext('2d'); mx.fillStyle = '#000'; f(mx); mx.fill();
  const c = duk(W, H), y = c.getContext('2d'); kritYta(y, W, H, farg, ljus, mork, 1.4);
  y.globalCompositeOperation = 'destination-in'; y.drawImage(m, 0, 0); x.drawImage(c, 0, 0);
}
const fVit = (x, f) => { f(x); x.fillStyle = '#FFF'; x.fill(); x.strokeStyle = '#FFF'; x.lineWidth = F_KANT * 2; x.lineJoin = 'round'; x.stroke(); };
function fVinge(s) {   // en vinge (s = -1 vänster, 1 höger), roten vid x = 0 för höger, x = W för vänster
  const c = duk(230, 300), x = c.getContext('2d'), r = s > 0 ? 18 : 212, u = (dx, dy) => [r + s * dx, dy];
  const over = y => fBlob(y, ...u(100, 100), 96, 84, s * -0.35), under = y => fBlob(y, ...u(78, 222), 66, 62, s * 0.3);
  fVit(x, over); fVit(x, under);
  fKrit(x, y => { over(y); y.fill(); under(y); }, '#FF8A1F', '#FFA64A', '#E8700E');
  fKrit(x, y => fBlob(y, ...u(128, 88), 22, 22, 0, 20), '#FFC61A', '#FFD958', '#F0B000');
  fKrit(x, y => fBlob(y, ...u(88, 232), 17, 17, 0, 20), '#FFC61A', '#FFD958', '#F0B000');
  return c;
}
function fKropp() {
  const c = duk(120, 340), x = c.getContext('2d'), k = [[60, 92], [60, 300]], a = [-1, 1].map(s => [[60, 92], [60 + s * 22, 40], [60 + s * 38, 26], [60 + s * 30, 16]]);
  x.strokeStyle = '#FFF'; x.lineCap = 'round'; for (const p of [k, ...a]) { x.lineWidth = (p === k ? 26 : 8) + F_KANT * 2; x.beginPath(); x.moveTo(...p[0]); p.slice(1).forEach(q => x.lineTo(...q)); x.stroke(); }
  for (const p of a) fStreck(x, p, 8, '#4A2A18'); fStreck(x, k, 26, '#5A341E');
  return c;
}
const fPlan = (c, w, h) => { const map = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide }));
  m.castShadow = true; m.customDepthMaterial = djup(map); return m; };
const fByt = (m, c) => { m.material.map.image = c; m.material.map.needsUpdate = true; m.customDepthMaterial.map = m.material.map; };
const FH = 0.055,   /* runda 8 (0:39 "butterfly smaller more in bg") */ FJARIL = new THREE.Group(), FVL = new THREE.Group(), FVR = new THREE.Group();
const fvl = fPlan(fVinge(-1), FH * 230 / 300, FH), fvr = fPlan(fVinge(1), FH * 230 / 300, FH), fkr = fPlan(fKropp(), FH * 120 / 340, FH);
fvl.geometry.translate(-FH * 230 / 300 / 2, 0, 0); fvr.geometry.translate(FH * 230 / 300 / 2, 0, 0); fkr.position.z = 0.001;
FVL.add(fvl); FVR.add(fvr); FJARIL.add(FVL, FVR, fkr); FJARIL.visible = false; if (LUFT) scen.add(FJARIL);
let fFas = -1;
function fRita(t) {   // kanten och boilen i texturens px räknade mot kamerans avstånd, ny brusbild 6 gånger/s
  const f = Math.floor(t * 6); if (f === fFas) return; fFas = F_FAS = f;
  const d = FJARIL.getWorldPosition(v3()).sub(cam.position).dot(cam.getWorldDirection(v3())) || 1, s = 540 / (d * Math.tan(cam.fov * Math.PI / 360)) * (FH * FJARIL.scale.x / 340);
  F_BOIL = Math.min(12, Math.max(1, 2.5 / s)); F_KANT = Math.min(30, Math.max(6, 3 / s)); fByt(fvl, fVinge(-1)); fByt(fvr, fVinge(1)); fByt(fkr, fKropp());
}

const SANDKORN = new THREE.Group(); for (let i = 0; i < 10; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.006 + 0.003 * (i % 3), 8, 6), mat(null, { color: '#E9C877' }));
  d.userData = { dx: 0.05 * Math.sin(i * 2.3), d0: (i % 5) * 0.06 }; SANDKORN.add(d); } SANDKORN.visible = false; scen.add(SANDKORN);
// Grodan badar (Sanna 27/11, "have frog bada in dammen"): ett vågkort i kod fälls upp framför henne på "plask", så att bara
// överkroppen syns, som i en pop-up-bok. Hon står på sidan bakom vågorna, inget går genom sidan.
const VAG = (() => { const w = 1024, h = 300, c = duk(w, h), x = c.getContext('2d'), N = BAD === 2 ? 9 : 7, TOP = BAD === 2 ? 70 : 30;
  const form = () => { x.beginPath(); x.moveTo(14, h - 14); x.lineTo(14, 120);
    for (let i = 0; i < N; i++) { const a = 14 + i * (w - 28) / N, b = a + (w - 28) / N; x.bezierCurveTo(a + 30, TOP, b - 60, TOP, b - 10, 120); }
    x.lineTo(w - 14, h - 14); x.closePath(); };
  x.strokeStyle = x.fillStyle = '#FFF'; x.lineWidth = BAD === 2 ? 16 : 26; x.lineJoin = 'round'; form(); x.fill(); x.stroke();
  const g = duk(w, h); kritYta(g.getContext('2d'), w, h, ...(BAD === 2 ? ['#78A8D2', '#9CC4E4', '#5E8FBE'] : ['#5FAEDD', '#93D0F2', '#3F8DC4']), 0.7);
  x.save(); form(); x.clip(); x.drawImage(g, 0, 0);
  x.strokeStyle = 'rgba(255,255,255,0.85)'; x.lineWidth = 10; x.lineCap = 'round';
  for (let i = 0; i < N; i++) { const a = 14 + i * (w - 28) / N; x.beginPath(); x.moveTo(a + 40, 110); x.quadraticCurveTo(a + 70, 70, a + 105, 92); x.stroke(); }
  x.restore(); return tex(c); })();
const VAGKORT = kort(VAG, BAD === 2 ? 0.13 : 0.17, BLADPOS.bad[0], BLADPOS.bad[1] + 0.07, { flik: false });
// bad 3: inget vågkort, grodan landar på ett tredje blad mitt i dammen och vattnet ringar sig runt bladet
if (BAD === 3) platt(BLAD, 0.3, ...BLADPOS.bad, undefined, SIDA + 0.003);
// vattenringarna (runda 4, Sanna 27/11 "slight rings at water on jump", "polish the rings, a bit calmer, dont go over leafs"):
// tunna, lugna ringar som ligger mellan dammen och bladen, så att bladen täcker dem; en ring per händelse, ca 2,2 s
const RINGAR = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 72), new THREE.MeshBasicMaterial({ color: '#EAF6FF', transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.visible = false; scen.add(m); return m; });
function ringar(t) {
  const E = SKUTT.slice(1, 3).map(K => [...BLADPOS[1], K.t0 + K.d - 0.03, 0.45]);   // glädjeskutten på bladet (rad 05b)
  E.push([...BLADPOS.mitt, IN[0].t1, 0.5], [...BLADPOS[1], IN[1].t1, 0.5]);   // entrén: små ringar under bladen där hon landar
  E.push([TAPOS.x, TAPOS.z, TA[0] + 0.7, 0.5], [TAPOS.x, TAPOS.z, TA[0] + 1.6, 0.4]);   // tåns ringar
  E.push([...BLADPOS[2], HOPP[1].t1, 0.55]);   // upp på bladet ur badet
  for (let tt = PLASK, i = 0; tt < UPPUR; tt += SIM[0] < tt && tt < SIM[1] ? 0.8 : 1.4, i++) { const [x, , z] = grodPos(tt); E.push([x, z, tt, i ? 0.35 : 0.6]); }   // följer henne när hon simmar
  for (const a of PLASK3) { const [x, , z] = grodPos(a); E.push([x, z, a, 0.4]); }
  E.push([...BLADPOS[2], HOPP[3].t1, 0.4], [...BLADPOS[1], HOPP[4].t1, 0.4]);   // hoppen till sandhörnet (utkast B)
  E.push([...BLADPOS.bad, S('24d') + 0.2 + ORD_DAMM, 0.45], [...BLADPOS[1], S('24d') + 0.6 + ORD_DAMM, 0.4], [...BLADPOS[2], S('24d') + 1.0 + ORD_DAMM, 0.4]);   // hej då, dammen: ringarna på "dammen" (2/12)
  const nu = E.filter(([, , t0]) => t >= t0 && t < t0 + 2.2);
  RINGAR.forEach((m, i) => { const e = nu[i]; m.visible = !!e; if (!e) return;
    // runda 8 (2:13 "avoid ripple to the grass"): ringen växer bara till dammens inre kant (vattnet x ±0,585, z ±0,248 kring −0,02/0,06)
    const rmax = Math.max(0.05, Math.min(0.35, 0.585 - Math.abs(e[0] + 0.02), (0.248 - Math.abs(e[1] - 0.06)) / 0.6) - 0.03);
    const u = (t - e[2]) / 2.2, r = rmax * (0.15 + 0.2 * (1 - (1 - u) ** 2)) / 0.35;
    m.position.set(e[0], SIDA + 0.0018, e[1]); m.scale.set(r, r * 0.6, 1); m.material.opacity = e[3] * (1 - u) ** 1.5 * Math.min(1, u * 6); });
}
const STANK = new THREE.Group(); for (let i = 0; i < 16; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.011 + 0.006 * (i % 3), 10, 8), mat(null, { color: '#CFEFFF', emissive: '#4b8fb8', emissiveIntensity: 0.3 }));
  d.userData = { a: i / 16 * Math.PI * 2 + 0.3 * Math.sin(i * 7), v: 0.7 + 0.3 * ((i * 5) % 4) / 3 }; STANK.add(d); } scen.add(STANK);

// ---- grodan: v2-riggen på ett kort ----
// HAND finns inte i grodans uttryck.html (Gurra har inget referensark än): händerna mätta ur gurra-arm-l/-r.png (yttersta klumpen),
// munnen ur ansiktets mått (MUNX 514, munbågen kring y 384). Bara i den här scenen, riggen ändras inte.
window.HAND = { l: [180, 668], r: [838, 665], kant: 8, mun: [514, 392] };
const FOT = 926, TOPP = 168;   // TOPP: kroppens överkant (ögonen) i gurra-body.png
const L = await v2rigg('grodan-gurra'), G = L.figur(512, FOT, 1, $('figurer'));
const GS = 0.75;   // glassens skala i handen (förut 0,5: för liten, QA 28/11 F6)
const SAK = L.sakBild(GLASS_URL, GLASS_I.width, GLASS_I.height, { grepp: [126, 300], fot: [126, 414], skala: GS, folj: 0, kant: 4, mat: true, mun: [118, 40], bett: [[172, 40, 50], [92, 48, 58], [140, 96, 66], [70, 132, 62], [188, 138, 62], [126, 176, 72], [56, 196, 44], [126, 100, 148],   // sista slicket tar resten av kulan (inga vita kantbitar kvar)
  // struten (runda 4, Sanna 27/11 "should be eaten up"): tuggorna 9–16, två och två
  [126, 236, 70], [70, 262, 50], [182, 262, 50], [126, 300, 64], [90, 340, 52], [162, 340, 52], [126, 372, 60], [126, 320, 175]] });   // sista tuggan tar resten
L.sakIn(G, SAK);
// spaden (utkast B): greppet i handtagets ögla, bladet nedåt; skalan så att den är lika stor som spaden i hinken
const SPADE_SAK = L.sakKod(spadeSvg(false), { grepp: [0, 0], fot: [-56, 98], v: SPADE_V, skala: HINKEN.h / 404 / (0.36 * FIGS / (FOT - 168)), folj: 1, kant: 0 });   // spaden i kod, greppet om skaftet
// grodans höjd (ögonen till fötterna) styr kortets skala: lika hög som gurra.png-kortet i storyboarden (0,36)
const GRODKORT = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: 0.36 * FIGS, mitt: 0.18, kontakt: false }), { m: groda, ENHET, fig2varld, BL, nick } = GRODKORT;
// Kortets baksida (barnet i figurKort) saknar eget djupmaterial, så djupskärpan ritade hela den genomskinliga rektangeln på grodans djup:
// skarpt bakom kortet, suddigt utanför, med lodräta skarvar i kullarna och gräset vid kortets kanter (runda 6, 28/11). Samma alfa som framsidan.
for (const c of groda.children) if (c.isMesh && !c.customDepthMaterial) c.customDepthMaterial = groda.customDepthMaterial;
// droppar ritade i riggens ruta (de får figurens vita kant): glassdroppen (faller, och på nosen i .drag som följer huvudet) och vattendroppar
const NOS = [514, 318];
G.insertAdjacentHTML('beforeend', '<g id="dropparG"></g>');
(G.querySelector('.drag') || G).insertAdjacentHTML('beforeend', `<circle id="nosDroppe" cx="${NOS[0]}" cy="${NOS[1] - 4}" r="27" fill="#FF6FAE" stroke="#fff" stroke-width="5" display="none"/><g id="huvudG"></g>`);
// huvudG följer huvudet (nick, skak): svetten, värmestrecken, tungan och vattendropparna på huvudet
L.rita(G, L.NEUTRAL, L.POSE0);

// ---- ljuset ----
const { hemi, ljus } = ljuset(scen);
const LJUS0 = new THREE.Color('#FFF0DC'), LJUS1 = new THREE.Color('#FFD9A8'), HEMI0 = new THREE.Color('#FFFAF0'), HEMI1 = new THREE.Color('#FFEFD6'), LJUS_HET = new THREE.Color('#FFB070'), HEMI_HET = new THREE.Color('#FFDDB0');

const DOF = djupskarpa(SC);

// ---- korten: upp när boken öppnas, ner när den stängs ----
// Det kort som reser sig först ligger överst i högen; när boken stängs fälls de ner i omvänd ordning (det främsta först),
// så att inget kort går genom ett annat. Grodan reser sig sist (rad 05) och fälls därför ner först.
const OPPNA = S('01b'), STANG = S('26'), MOLNSKUTT = S('02') + 2.15;
// runda 5 (Sanna 27/11 "flip up all", "flip up frog too"): allt fälls upp när boken öppnas, också sandslottet och grodan
// pärmen slås igen först när kameran är ute (QA 28/11 F2; uppslag.js 1,05/1,75 som standard)
const FALL = fallning(satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });   // slutet ur uppslag.js (Sanna 28/11 "more snappy")
const ORDNING = FALL.upp([...BAK, ...SKOG, ...BUSKAR, ...(BLOM ? BLOMS_K : [BLOMMOR_BAK]), ...SMATT, ...TUVOR, HINKEN, SLOTTET]);
FALL.ner([BLOMMOR_UPPE, ...ORDNING]);
const UPP_SLOTT = SVAR('22g', 36) - 0.2 - LN(36) + 1.0, UPP_BLOMMOR = S('19') + 0.1;   // sandslottet studsar på ordet "sandslott", blommorna på "Ja, där"
BLOMMOR_UPPE.upp = UPP_BLOMMOR;

// ---- kritan ritar ----
// Konturen (kontur.json, bildens egna px) ritas i #ov, lagd på den riktiga ytan (solen på himlen, glassen på gräset) med en affin
// avbildning ur kamerans projektion varje bildruta. Bilden fylls i inifrån i #ov och tonas över till 3D-ytan.
const KR = kritan(cam), { skarm } = KR;
{ const a = S('03'), b = S('04'), c = S('08'), d = S('09');
  KR.teckning('sol-gul', SOL_URL, KONTUR['sol-gul'], SOL_R, () => SOLEN,
    { in: [a + 0.1, a + 0.5], rit: [a + 0.6, a + 5.7], vanta: [a + 5.8, a + 6.4], ut: [b + 0.1, b + 0.9] }, [b, b + 0.8], [440, -40]);   // lugnare (strålarna är längre streck), väntar längre från strålarna
  KR.teckning('glass-rosa', RQ + 'glass-rosa/cut/glass-rosa.png', KONTUR['glass-rosa'], GLASS_R, () => GLASSKORT.m,
    { in: [c + 0.1, c + 0.5], rit: [c + 0.6, c + 2.8], vanta: [c + 2.9, c + 3.6], ut: [d, d + 0.8] }, [d, d + 0.5], [280, 60], { tona: 0.6 }); }   // runda 10: mjukare över i kortet   // väntar till höger om glassen, under grodan (glassen flyttad, runda 5)
{ const a = S('22g') + 2.2, u = UPP_SLOTT - 0.15;
  KR.teckning('slott', SLOTT_URL, KONTUR.slott, SLOTT_RUTA, () => RITYTA, { in: [a, a + 0.5], rit: [a + 0.6, a + 4.9], vanta: [a + 5.0, a + 5.5], ut: [u + 0.1, u + 0.9] }, [u, u + 0.4], [230, -120]); }
const SOL_KLAR = S('04') + 0.8, GLASS_KLAR = S('09') + 0.5, GLASS_UPP = S('09') + 0.75;   // fyllningens slut

// ---- grodans rörelser ----
// runda 12: tån i vattnet före "Ska du svalka dig i dammen?" (hon står nära bladets högra kant)
const TA = [S('14') + 0.25, S('14') + 2.35], TAPOS = v3(BLADPOS[1][0] + 0.19, 0, BLADPOS[1][1] + 0.01);
const HOPP = [
  { t0: S('15') + UPP15 + 0.55, t1: S('15') + UPP15 + 1.4, fran: BLADPOS[1], till: BLADPOS.bad, h: 0.14 },   // ut i dammen, landar på "plask"
  { t0: S('17') - 1.3, t1: S('17') - 0.45, fran: BLADPOS.bad, till: BLADPOS[2], h: 0.2 },   // 0,85 s (förut 0,7, QA 28/11 R4)   // upp på bladet (högt över vågkortet)
  { t0: S('20') + 0.25, t1: S('20') + 0.85, fran: BLADPOS[2], till: BLADPOS.kant3, h: 0.1 },   // runda 8: upp på kanten, sedan går hon (GA)
  // utkast B: över bladen till sandhörnet (rad 22)
  { t0: S('22') + 0.1, t1: S('22') + 0.6, fran: BLADPOS[3], till: BLADPOS[2], h: 0.1 },
  { t0: S('22') + 0.75, t1: S('22') + 1.45, fran: BLADPOS[2], till: BLADPOS[1], h: 0.16 },
  { t0: S('22') + 1.6, t1: S('22') + 2.3, fran: BLADPOS[1], till: BLADPOS.sand0, h: 0.14 },   // runda 9: landar till höger om hinken
];
// entrén (rad 05): grodan står utanför bild på blad 2 och hoppar in i två små hopp, landar 2,0 s in, Malins hej 0,75 s efter (IN05)
const IN = [{ t0: S('05') + 0.35, t1: S('05') + 1.0, fran: BLADPOS[2], till: BLADPOS.mitt, h: 0.09 }, { t0: S('05') + 1.35, t1: S('05') + 2.0, fran: BLADPOS.mitt, till: BLADPOS[1], h: 0.1 }];
const IN_SLUT = IN[1].t1;
// runda 8 (Sanna 28/11, 2:33 "better rig and walking for frog"): från dammkanten går hon till blommorna med riggens gångcykel (L.steg, som 065)
const GA = { t0: S('20') + 1.05, t1: S('20') + 2.45, fran: BLADPOS.kant3, till: BLADPOS[3], h: 0, ga: true };
// runda 9: med hinken i handen till sandhögen (rad 22c), samma gångcykel
const GA2 = { t0: S('22b') + 0.75, t1: S('22b') + 2.45, fran: BLADPOS.sand0, till: BLADPOS.sand, h: 0, ga: true };
// utkast A: grodan simmar ett varv i dammen (rad 15c) och plaskar med händerna (rad 15d, på "Plask, plask, plask!")
const SIM = [S('15c') + 0.3, S('15c') + 0.3 + 0.4 + LN(47) + 1.4], PLASK3 = [0, 1, 2].map(i => S('15d') + RR['15d'].malin[1][1] + 0.1 + i * PLASK49);
// simtagen bryter ytan: armarna 45 ± 38° (förut 18 ± 18, under vattnet; QA 28/11 R1)
const simU = t => k01((t - SIM[0]) / (SIM[1] - SIM[0]));
// runda 10 (Sanna 28/11, 2:33 "better rig and walking for frog"): benen följer vägen. Stegfasen räknas ur hur långt hon har gått (inte ur t),
// så att fötterna inte trampar på stället när hon börjar och slutar mjukt; jämnt antal steg (ca 0,05 per steg), större steg och en liten gungning per steg.
const gaM = (H, t) => { const u = k01((t - H.t0) / (H.t1 - H.t0)); return 0.15 * u + 0.85 * mjuk(u); };
const gaN = H => 2 * Math.max(2, Math.round(Math.hypot(H.till[0] - H.fran[0], H.till[1] - H.fran[1]) / 0.1));
const gaFas = (H, t) => gaN(H) * gaM(H, t) / 2.4;   // tiden till L.steg: ett steg per halv period (2,4 steg/s i riggen)
function grodPos(t) {
  let [x, z] = BLADPOS[2], y = 0;
  for (const H of [...IN, ...HOPP.slice(0, 3), GA, ...HOPP.slice(3), GA2]) { if (t >= H.t1) [x, z] = H.till; else if (t >= H.t0) { const u = (t - H.t0) / (H.t1 - H.t0), m = H.ga ? 0.15 * u + 0.85 * mjuk(u) : mjuk(u);
    x = lerp(H.fran[0], H.till[0], m); z = lerp(H.fran[1], H.till[1], m); y = H.ga ? 0.005 * Math.abs(Math.sin(Math.PI * gaN(H) * m)) : H.h * Math.sin(Math.PI * u); } }
  x += 0.1 * bump(TA[0] - 0.15, TA[1] + 0.4, t, 0.35);   // ett litet steg ut mot bladets kant
  for (const K of SKUTT) { const u = (t - K.t0) / K.d; if (u > 0 && u < 1) y += K.h * Math.sin(Math.PI * u); }
  { const u = mjuk(simU(t)) * 2 * Math.PI; x += (LUFT ? 0.06 : 0.13) * Math.sin(u); z -= 0.06 * (1 - Math.cos(u)); }   // runda 8: smalare, inte in under bladen   // ett varv, tillbaka där hon började
  const bad = BAD === 4 ? 0 : k01((t - HOPP[0].t1) / 0.5) * (1 - k01((t - HOPP[1].t0 + 0.4) / 0.3));   // bad 4 guppar i kortet (sjunk) i stället   // guppar lugnt i vattnet (aldrig under sidan)
  return [x, y + 0.006 * bad * (1 + Math.sin(t * 2.2)), z];
}
// glädjehopp på stället (Sanna 27/11 "happy jump"): två små skutt när grodan svarar glatt på "Hur är det, grodan?"
const SKUTT = [{ t0: S('21b') + 0.4 + LN(70) + 0.7, d: 0.45, h: 0.03 }, { t0: SVAR('05b', 8) + 0.05, d: 0.5, h: 0.05 }, { t0: SVAR('05b', 8) + 0.6, d: 0.42, h: 0.032 },
  { t0: MAL('23b', 78) + LN(78) + 0.2, d: 0.5, h: 0.035 }];   // hej då (2/12): ett litet glatt skutt på stället efter "Ja, vad skönt!"
const PLASK = HOPP[0].t1, UPPUR = HOPP[1].t1;
// grodan sjunker ner i dammen (Sanna 27/11 "cant frog sink in to the damm?"): figuren glider nedåt i sitt kort och det som är
// under vattenlinjen ritas inte (#vatten), så att bara huvudet syns ovanför vågkortet. Upp igen före hoppet upp på bladet.
// bad 4 (Sanna 27/11 "make bad 4"): inget vågkort, grodan sjunker till axlarna mitt i dammen; vattenlinjen ligger i kortets fot,
// så att det som syns slutar där kortet möter dammen, och en vattenkant (#vattenYta) i dammens färg täcker snittet
const SJUNK = BAD === 4 ? 300 : BAD === 3 ? 0 : BAD === 2 ? 170 : 250, VATTEN = BAD === 4 ? 0.004 : 0.12 * STOR * (BAD === 2 ? 0.8 : 1);   // px i riggen, vattenlinjen i världens höjd över fötterna (vågkortet döljer den)
// medan hon simmar och plaskar (15c–15d) ligger hon högre, så att armarna kommer över ytan (QA 28/11 R1)
const sjunk = t => (SJUNK * (1 - 0.3 * bump(SIM[0] - 0.4, PLASK3[2] + 0.7, t, 0.5)) + (BAD === 4 ? 10 * Math.sin(t * 2.2) : 0)) * mjuk((t - PLASK - 0.05) / 0.7) * (1 - (BAD === 4 ? mjuk((t - HOPP[1].t0 + 0.2) / 0.32) : mjuk((t - (HOPP[1].t0 - 0.75)) / 0.45)));   // bad 4: upp ur vattnet i själva hoppet, aldrig stående på vattnet
const GLIDA = [S('11') + 0.1, S('11') + 0.9], MUMS = S('11') + 0.6 + O.mums, KON_UT = S('13') + 3.3;   // KON_UT: allt är uppätet, handen tom när sista tuggan är klar (3,3, förut 3,5: vita kantbitar, QA 28/11 F6)   // glassen till handen, tuggan på "Mums", struten släpps
// grodan lägger spaden i hinken när slottet står (storyboarden 22g), sedan klappar hon (QA 28/11 F5); riggens klapp möts vid 1, 1,5 och 2 s
// runda 9 (3:10 "a bit slower"): spaden läggs framför hinken senare och lugnare, klappen efter
const KLAPP10 = 0;   // runda 10: klappen i rad 10 (s in i raden)
const SPADE_HEM = [UPP_SLOTT + 0.85, UPP_SLOTT + 1.65], KLAPP = UPP_SLOTT + 1.2;
// runda 9 (Sanna 28/11 "frog can carry hink and go to sand to gräva a bit more"): grodan tar hinken i vänster hand (BAR[0]–[1]), går
// till sandhögen (GA2) och ställer ner den (BAR[2]–[3]) på hinkens plats; sedan spaden ur hinken och fyra skopor ur högen
const BAR = [S('22b') + 0.1, S('22b') + 0.5, S('22b') + 2.45, S('22b') + 2.85];   // runda 12 (28/11, 2:46): hon börjar bygga redan före Malins fråga
const SPADE_TA = [S('22b') + 2.95, S('22b') + 3.65];
const SKOPA = [[S('22b') + 3.9, 0.95], ...[0, 1, 2, 3].map(k => [S('22c') + 0.3 + k, 0.95]), ...[0, 1, 2].map(k => [S('22f') + 0.15 + k, 0.95])];   // [start, längd]: spaden ner i högen, upp över hinken, sanden faller i
const HINKFLYG = [S('22d') + 0.25, S('22f') + GRAV22F + 0.1].map((f0, i) => { const id = ['22d', '22f'][i], land = f0 + 0.9;
  const lyft = Math.max(land + 0.35, S(id) + RR[id].malin[0][1] + LYFT[i]); return { f0, land, lyft, tx: TORN_X[i], ut: lyft + 0.45, hem: lyft + 1.35 }; });
const klar = i => SKOPA[i][0] + 0.75 * SKOPA[i][1];   // sanden har fallit i hinken
const sandFyll = t => t < HINKFLYG[0].land ? [0, 1, 2, 3, 4].reduce((a, i) => a + (t > klar(i)) * 0.2, 0) : t < HINKFLYG[1].land ? [5, 6, 7].reduce((a, i) => a + (t > klar(i)) / 3, 0) : 0;
function vink(f, p, tl, d, stor = false) {   // armen bakom kroppen, snett upp och ut förbi kanten (som grodans testfilm, lugnare takt)
  if (tl < 0 || tl > d) return [f, p];
  // hej då (stor): armen högre och tydligare vift, så att vinkningen syns i halvbilden (Sanna 27/11 "wave good bye")
  const upp = mjuk(Math.min(tl / 0.4, (d - tl) / 0.4)), s = Math.sin(2 * Math.PI * (stor ? 1.5 : 1.3) * tl), [a, b] = stor ? [80, 24] : [55, 14];
  // hej då med armen på bildens vänstra sida: den andra skyms av blomkortet i hejda-vyn
  if (stor) return [f, { ...p, armar: [p.armar[0] + upp * (a + b * s), p.armar[1]], fram: [0, p.fram?.[1] || 0], luta: (p.luta || 0) + upp * (1.5 + 1.2 * s) }];
  return [f, { ...p, armar: [p.armar[0], p.armar[1] + upp * (a + b * s)], fram: [p.fram?.[0] || 0, 0], luta: (p.luta || 0) - upp * (1.5 + 1.2 * s) }];
}
const HEJDA = () => [S('25') + 0.1, STANG + 0.25];
// prov ?slut=ut: grodan framför den stängda boken, på bordet, i tre små hopp från höger (utanför bild) in mot mitten
const UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];
function utPos(t) {
  const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45);
  return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(Math.PI * u), UTZ];
}   // hej då, samma i alla böcker (2/12): vinkar på sitt eget hej då (rad 25), tills kortet fälls ner
// grodan är varm (Sanna 27/11 "show signs of heat"): svettdroppar som rinner ner från pannan och värmestreck som stiger över huvudet
// Värmen i tre steg (Sanna 28/11): rad 06 skönt (bara ljuset), 06b "Oj! Nu blev det lite varmt" (två värmestreck), 07 "Grodan svettas" (fyra streck och svetten)
// runda 8 (Sanna 28/11, "oj is too dramatic"): 06b "Oj! Nu blev det lite varmt" borta. Rad 07: värmestrecken från klippet, svetten på "svettas"
const VARM = () => [S('07') + 0.15, S('08') - 0.2], SVETT = () => S('07') + 1.2 + 1.2;
function varmTecken(t) {
  const [a, b] = VARM(), ut = 1 - mjuk((t - b + 0.5) / 0.5), k = mjuk((t - a) / 0.6) * ut, k2 = mjuk((t - SVETT()) / 0.6) * ut; if (k <= 0) return '';
  let h = '';
  for (const [i, x] of [205, 250, 775, 820].entries()) { const u = ((t - a) * 0.55 + i * 0.27) % 1, y = 400 - 150 * u, op = (i === 1 || i === 2 ? k : k2) * Math.sin(Math.PI * u) * 0.9;
    const w = 14 * Math.sin(t * 4 + i);
    h += `<path d="M${x + w} ${y} q 18 -22 0 -44 q -18 -22 0 -44" fill="none" stroke="#F49A4E" stroke-width="10" stroke-linecap="round" opacity="${op.toFixed(2)}"/>`; }
  if (k2 > 0) for (const [i, [x, y0]] of [[300, 280], [728, 262]].entries()) { const u = ((t - SVETT()) * 0.6 + i * 0.5) % 1, y = y0 + 120 * mjuk(u), op = k2 * Math.min(1, u * 5, (1 - u) * 4);
    h += `<path d="M${x} ${y - 30} Q${x + 17} ${y} ${x} ${y + 12} Q${x - 17} ${y} ${x} ${y - 30}Z" fill="#9FD8F5" stroke="#fff" stroke-width="5" opacity="${op.toFixed(2)}"/>`; }
  return h;
}
// grodan slickar glassen med tungan (Sanna 27/11 "better animation of eating glass"): tungan sträcks ut till kulan och in igen
const ATER = () => [S('13') + 0.3, S('13') + 1.0, S('13') + 1.7];
const BIT = () => [S('13') + 2.5, S('13') + 3.1];   // struten äts upp i två tuggor (sakBett 8 → 12 → 16)   // grodan slickar upp det sista (Sanna 27/11 "frog eating up last of icecream")
const SLICK = () => [MUMS - 0.3, MUMS + 0.2, S('12') + 0.05, ...ATER()];
const tunga = t => Math.max(0, ...SLICK().map(a => { const u = (t - a) / 0.45; return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; }));
// vattendropparna efter plasket (rad 15b): stänket faller tillbaka på huvudet, delar sig och rinner ner; rad 16: några pärlor glittrar
const HUVUDTOPP = [[392, 212], [512, 236], [632, 212], [452, 224]];
function vattenDroppar(t) {
  let h = ''; const t0 = S('15b'), dr = (x, y, s, op = 1) => `<path d="M${x} ${y - 24 * s} Q${x + 14 * s} ${y} ${x} ${y + 9 * s} Q${x - 14 * s} ${y} ${x} ${y - 24 * s}Z" fill="#9FD8F5" stroke="#fff" stroke-width="5" opacity="${op.toFixed(2)}"/>`;
  // runda 8 (Sanna 28/11, 1:54 "drops falling from above look odd remove"): dropparna som föll ovanifrån och rann ner är borta; pärlorna på rad 16 är kvar
  if (false) for (const [i, [x, y]] of HUVUDTOPP.entries()) {
    const ta = t0 + 0.2 + i * 0.4, u = (t - ta + 0.35) / 0.35;   // faller 0,35 s, landar vid ta
    if (u > 0 && u < 1) h += dr(x, lerp(-200, y, u * u), 1);
    const v = (t - ta) / 0.3;   // två små stänk åt sidorna
    if (v > 0 && v < 1) for (const sd of [-1, 1]) h += `<circle cx="${(x + sd * 50 * v).toFixed(1)}" cy="${(y - 40 * Math.sin(Math.PI * v)).toFixed(1)}" r="${(7 * (1 - v * 0.5)).toFixed(1)}" fill="#BDE7FA" stroke="#fff" stroke-width="3"/>`;
    const w = (t - ta) / 1.4;   // pärlan rinner ner längs huvudet
    if (w > 0 && w < 1) h += dr(x + (x - 512) * 0.35 * mjuk(w), y + 170 * mjuk(w), 0.8, Math.min(1, (1 - w) * 4));
  }
  if (t >= S('16') && t < S('17')) { const k = mjuk((t - S('16')) / 0.4) * (1 - mjuk((t - S('17') + 0.4) / 0.4));
    for (const [i, [x, y]] of [[300, 300], [726, 292], [512, 262]].entries()) { const g = 0.5 + 0.5 * Math.sin(t * 5 + i * 2.1);
      h += `<g opacity="${k.toFixed(2)}">${dr(x, y, 0.75)}<path d="M${x + 14} ${y - 34} l0 ${-14 * g} M${x + 7 - 7 * g} ${y - 41} l${14 * g} 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`; } }
  return h;
}
const REAKTION2 = { '15c': 'jatteglad', '15d': 'fnissig', '22b': 'kawaii', '22c': 'nyfiken', '22d': 'jatteglad', '22e': 'kawaii', '22f': 'stolt', '22g': 'skrattar' };
const blicka = (tl, nycklar) => { let v = nycklar[0][1]; for (let i = 1; i < nycklar.length; i++) v = lerp(v, nycklar[i][1], mjuk((tl - nycklar[i][0]) / 0.5)); return v; };
let droppar = '';
// (28/11, alla fyra bokavsnitten: aldrig samma uttryck två rader i rad, hela riggens register) 06 blinkar, 07 lite ledsen (varm), 18 tänker, 20 fnissig, 24 jätteglad
const REAKTION = { '05': 'jatteglad', '05b': 'kawaii', '06': 'blinkar', '07': 'ledsen', '07b': 'tanker', '08': 'nyfiken', '09': 'kawaii', '10': 'blinkar',
  '11': 'mums', '11b': 'fnissig', '12': 'forvanad', '12b': 'skrattar', '13': 'tanker', '14': 'jatteglad', '15': 'skrattar', '15b': 'fnissig',
  '16': 'stolt', '17': 'nyfiken', '18': 'tanker', '19': 'jatteglad', '19b': 'kawaii', '20': 'fnissig', '21': 'blinkar', '22': 'skrattar', '21b': 'fnissig', '23': 'kawaii', '23b': 'jatteglad', '23c': 'blinkar' };
// smakar: armen med glassen lyfts snett upp mot ansiktet och grodan lutar sig dit (riggens sakMun lade glassen bakom huvudet)
const smaka = (p, k) => { p.armar = [p.armar[0] + 62 * k, p.armar[1]]; p.luta = (p.luta || 0) + 3 * k; };
function grodan(t) {
  const r = rad(t), tl = t - r.s, id = r.id, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] }, nos = false; droppar = '';
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };   // liv när hon står: blicken, tyngden
  const halla = t >= GLIDA[1] && t < KON_UT;
  if (halla) p.hall = [1, 0];
  if (t >= MUMS + 0.1) p.sakBett = k01((t - MUMS - 0.1) / 0.3);   // tuggan är borta när tungan har slickat
  ATER().forEach((a, i) => { if (t >= a + 0.25) p.sakBett = Math.max(p.sakBett || 0, lerp(1 + i * 7 / 3, 1 + (i + 1) * 7 / 3, k01((t - a - 0.25) / 0.3))); });
  BIT().forEach((a, i) => { if (t >= a) p.sakBett = Math.max(p.sakBett || 0, lerp(8 + 4 * i, 12 + 4 * i, k01((t - a) / 0.2))); });
  switch (id) {
    // rad 02: runda 10:s vinkning (0:06) utgår med entrén, grodan är inte där än; kameran glider in mot det tomma bladet
    // rad 05, entrén: hoppar in åt vänster (riktningsposen åt vänster, speglas aldrig), landar, tittar runt (vänster, höger),
    // sedan på oss, jätteglad; Malin säger hej och grodan vinkar med riggens vink (armen bakom kroppen, snett ut förbi kanten)
    case '05': { const ls = IN_SLUT - r.s, hopp = bump(0.05, ls + 0.1, tl, 0.3), runt = bump(ls + 0.12, ls + 0.75, tl, 0.15);
      p.rikt = -0.55 * hopp; f = { ...L.blanda(f, 'nyfiken', 0.6 * hopp + 0.7 * runt), titt: [lerp(-8 * hopp, 13 * Math.sin(Math.PI * 2 * k01((tl - ls - 0.12) / 0.63) - 0.6), runt), 0] };
      f = L.blanda(f, 'jatteglad', mjuk((tl - ls - 0.6) / 0.4)); f = L.blanda(f, 'glad', 0.35 * mjuk((tl - IN05 - 1.0) / 0.5));
      [f, p] = vinkU(f, p, tl - IN05 - 0.3, r.d - IN05 + 0.05); break; }
    case '05b': { const sv = SVAR('05b', 8) - r.s; f = { ...f, titt: [tl < sv ? 10 * Math.sin(tl * 2.2) : 0, 0] };
      f = L.blanda(f, 'jatteglad', bump(sv, sv + 1.3, tl)); p.rikt = tl < sv ? 0.3 * Math.sin(tl * 2.2) : 0; break; }
    case '06': { const sv = 0.6 + LN(65) + 0.1;   // tittar upp mot solen (posen 'upp' gav sura bryn), blundar mysigt i pausen: solen värmer gott
      const k = bump(sv, r.d + 0.4, tl, 0.4); f = { ...L.blanda({ ...f, titt: [0, -6 * mjuk(tl / 0.5)] }, 'kawaii', k), glad: [k, k] }; break; }
    case '07': case '07b': { const in7 = id === '07' ? mjuk((tl - 0.3) / 1.0) : 1;   // runda 8: värmen kommer lugnt (ingen "Oj!"), kinderna rodnar
      f = L.blanda({ ...f, kind: 1 + 0.25 * in7, titt: [0, 3] }, 'ledsen', 0.5 * in7); f.kind = 1 + 0.3 * in7;   // varm och lite besvärad (Sanna 27/11 "look a bit distressed"), rosiga kinder
      const ts = id === '07' ? 1.2 + LN(67) + 0.2 : -9; p.strack = -0.035 * bump(ts, ts + 1.3, tl, 0.4); p.armar = [-6, -6];
      // fläktar sig med handen efter sucken (rad 07) och i början av 07b
      const fl = id === '07' ? bump(ts + 1.1, r.d + 0.6, tl, 0.35) : bump(-0.6, 1.6, tl, 0.35);
      p.armar = [p.armar[0], p.armar[1] + fl * (62 + 16 * Math.sin(2 * Math.PI * 2.6 * t))];
      if (id === '07b') { const sv = 0.2 + LN(68) + 0.2, run = mjuk((tl - RR['07b'].malin[1][1] - LN(69) * 0.3) / 0.6);   // svarar ja med en nick i pausen (Sanna 27/11 "nod head"),
        f = { ...f, titt: [-10 * run, -2 * run] }; p.rikt = -0.25 * run; [f, p] = nick(f, p, tl - sv); }   // sedan tittar hon bort mot gräset: något svalkande?
      break; }
    case '08': f = L.blanda(B('nyfiken'), 'glad', 0.3); f.titt = [-10, 5]; p.rikt = -0.35; break;
    case '09': f = L.blanda(B('nyfiken'), 'kawaii', mjuk((tl - 0.5) / 0.4)); f.titt = [-10, 5]; p.rikt = -0.35 * (1 - mjuk((tl - 2) / 0.6)); break;
    // runda 10 (1:04 "clapping hand joyful expression"): klappar i händerna och är jätteglad på "Tack, kritan!" (riggens klapp, händerna möts 1, 1,5, 2 s)
    case '10': { const [, p2] = L.ROR.klappa(tl - KLAPP10); if (tl > KLAPP10 && tl < KLAPP10 + 3) p = { ...p2, rikt: 0 };
      f = L.blanda(f, 'jatteglad', mjuk((tl - 0.1) / 0.4)); break; }
    case '11': { const munK = mjuk((t - (MUMS - 0.9)) / 0.6) * (1 - mjuk((t - (MUMS + 0.75)) / 0.6));
      smaka(p, munK); f = L.blanda(f, { ...B('nyfiken'), titt: [-12, 4] }, munK * (1 - mjuk((t - MUMS - 0.65) / 0.3)));
      f = L.blanda(f, 'jatteglad', Math.min(1, 2 * tunga(t)) + bump(MUMS + 0.6, MUMS + 1.6, t, 0.2)); break; }
    case '11b': f = B('jatteglad'); [f, p] = nick(f, p, tl - (SVAR('11b', 18) - r.s + 0.15)); break;   // runda 8 (1:21 "nodding"): nickar ja i pausen   // munnen syns (Sanna 27/11 "show mouth"; 'mums' hade ingen mun)
    case '12': { // droppen faller från kulan 0,1–0,45 s (ritaGroda) och landar på nosen. Glassen når nosen när grodan slickar (armarna är för korta för att hålla den ovanför nosen), en rosa prick blir kvar
      smaka(p, bump(-0.3, 0.75, tl, 0.3)); f = L.blanda(f, 'jatteglad', Math.min(1, 2 * tunga(t)));
      f = L.blanda(f, { ...B('forvanad'), titt: [0, -12] }, mjuk((tl - 0.6) / 0.25)); break; }   // tittar i kors upp på klicken när den landar
    case '12b': { // slickar bort klicken med tungan (Sanna 28/11 "improve glass på näsan"; förut föll droppen rakt ner genom magen), sedan mums och fniss
      f = L.blanda({ ...B('nyfiken'), titt: [0, -12] }, 'jatteglad', mjuk((tl - 0.55) / 0.3)); f = L.blanda(f, 'fnissig', mjuk((tl - 1.3) / 0.3));
      p.luta = (p.luta || 0) + 3 * bump(0.1, 0.7, tl, 0.2); break; }
    case '13': { const a = ATER(), b = BIT(), munK = bump(a[0] - 0.4 - r.s, b[1] + 0.35 - r.s, tl, 0.35);
      smaka(p, munK); f = L.blanda(L.blanda(f, { ...B('nyfiken'), titt: [-12, 4] }, munK), 'jatteglad', Math.min(1, 2 * tunga(t)));
      f = L.blanda(f, 'mums', Math.max(...b.map(x => bump(x - 0.1 - r.s, x + 0.35 - r.s, tl, 0.1))));   // tuggar
      f = L.blanda(f, 'jatteglad', bump(b[1] + 0.4 - r.s, b[1] + 1.4 - r.s, tl, 0.25));
      const ut = mjuk((tl - 4.2) / 0.6); f = L.blanda(f, { ...f, titt: [9, 5] }, ut); p.rikt = 0.3 * ut; break; }
    case '14': { const ta = bump(TA[0], TA[1], t, 0.4), dopp = ta * (0.5 + 0.5 * Math.sin(2 * Math.PI * 1.1 * (t - TA[0] - 0.75)));   // runda 12 (Sanna 28/11, 1:40 "dips a toe in water"): högra tån ner i vattnet, två små dopp
      p.ben = [p.ben[0], p.ben[1] + ta * (30 - 16 * dopp)]; p.benY = [p.benY[0], p.benY[1] + ta * (46 * dopp - 22)]; p.benS = [p.benS[0], p.benS[1] + 0.2 * ta]; p.luta = (p.luta || 0) - 4 * ta; p.armar = [p.armar[0] + 26 * ta, p.armar[1] + 30 * ta];
      f = L.blanda(f, { ...B('nyfiken'), titt: [9, 9] }, bump(0, TA[1] - 0.8, t - r.s, 0.3)); f = L.blanda(f, 'fnissig', bump(TA[0] + 1.3, TA[1] + 0.3, t, 0.25));
      const sv = SVAR('14', 23) - r.s + 0.3; f = L.blanda(f, 'nyfiken', 0.5 * mjuk((tl - TA14) / 0.4));   // tittar på vattnet, nickar ja, sedan jätteglad
      f = L.blanda(f, 'jatteglad', mjuk((tl - sv - 0.5) / 0.4)); [f, p] = nick(f, p, tl - sv); break; }
    case '15': { // runda 12 (Sanna 28/11, 1:46 "some anticipation before jumping in"): tittar på vattnet, gungar i knäna två gånger med armarna bakåt, hukar djupt och vickar, sedan hoppet
      const sats = Math.max(0.6 * bump(0.1, 0.55, tl, 0.2), 0.75 * bump(0.7, 1.15, tl, 0.2), 1.25 * bump(1.3, UPP15 + 0.6, tl, 0.22)), upp = Math.max(bump(0.45, 0.8, tl, 0.16), bump(1.05, 1.4, tl, 0.16));
      p = L.blandaPose(p, 'huka', sats); p.armar = [p.armar[0] + 34 * upp - 14 * sats, p.armar[1] + 34 * upp - 14 * sats]; p.fram = [0, 0]; p.strack += 0.02 * upp;
      p.luta = (p.luta || 0) + 2.2 * Math.sin(2 * Math.PI * 2.2 * tl) * bump(1.45, UPP15 + 0.5, tl, 0.2); p.rikt = 0.35 * (1 - mjuk((tl - UPP15 - 1.2) / 0.4));
      f = L.blanda(f, { ...B('nyfiken'), titt: [9, 6] }, bump(0, 1.3, tl, 0.25)); f = L.blanda(f, 'kawaii', 0.8 * bump(1.2, UPP15 + 0.7, tl, 0.25)); }
      f = L.blanda(f, 'jatteglad', bump(PLASK - r.s, PLASK - r.s + 1.4, tl)); break;
    case '15b': f = L.blanda(B('jatteglad'), { ...B('kawaii'), glad: [1, 1] }, bump(0.35, r.d - 0.4, tl, 0.4)); break;   // ah, vad skönt: blundar lyckligt
    case '16': f = L.blanda(L.blanda(f, { ...B('nyfiken'), titt: [0, -9] }, bump(0.1, 1.1, tl, 0.3)), 'kawaii', mjuk((tl - 0.9) / 0.4)); break;   // tittar upp på pärlorna, sedan kawaii
    case '17': f = B('nyfiken'); p.rikt = 0.5 * Math.sin(tl * 1.2); f.titt = [10 * Math.sin(tl * 1.2), -2]; break;
    case '18': f = { ...B('nyfiken'), titt: [12 * Math.sin(tl * 1.3), 2] }; p.rikt = 0.3 * Math.sin(tl * 1.3); break;   // letar med blicken
    case '19': f = L.blanda(B('glad'), 'kawaii', 0.8); p.rikt = 0.6 * mjuk((tl - 0.3) / 0.5); f.titt = [10, 0]; break;
    case '19b': f = L.blanda(B('glad'), 'kawaii', 0.6); p.rikt = 0.6; f.titt = [10, 0]; break;
    case '20': { const g = bump(GA.t0, GA.t1, t, 0.25), dir = Math.sign(GA.till[0] - GA.fran[0]);
      p.rikt = 0.6 * mjuk((t - GA.t1 + 0.1) / 0.5); f.titt = [10, 0];
      if (g > 0) { const [, ps] = L.steg(gaFas(GA, t), 0.9 * g, dir * g); p = { ...p, ...ps, armar: p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, g)) }; f = { ...f, titt: [6 * dir * g, 2] }; }
      break; }
    case '21': { const ts = 0.5 + LN(34) + 0.2; f = { ...B('glad'), glad: [1, 1], kind: 1.1 }; p.rikt = 0.6; p.luta = -5 * mjuk(tl / 0.8);
      // runda 9: två små sniffar (sträcker sig lite mot blomman), sedan den mysiga sucken
      p.strack = -0.025 * bump(ts, ts + 1.2, tl, 0.4) + 0.012 * (bump(0.55, 0.8, tl, 0.1) + bump(0.95, 1.2, tl, 0.1)); p.luta -= 2 * (bump(0.55, 0.8, tl, 0.1) + bump(0.95, 1.2, tl, 0.1)); break; }
    // runda 12 (Sanna 28/11, 2:34): tittar från blomma till blomma, sedan på den gula (framför henne, åt höger) och kvakar med ett litet skutt
    case '21b': { const sv = 0.4 + LN(70) + 0.3, m = 0.4 + LN(70) + 1.9, let_ = bump(0.2, sv, tl, 0.3), gul = bump(sv - 0.1, m + LN(71) + 0.3, tl, 0.35);
      f = L.blanda(f, 'tanker', 0.6 * let_); f = L.blanda(f, 'kawaii', gul); f = { ...f, titt: [13 * Math.sin(tl * 2.4) * let_ + 7 * gul, 6 * let_ + 9 * gul] }; p.rikt = 0.4 * Math.sin(tl * 2.4) * let_ + 0.2 * gul; p.luta = (p.luta || 0) + 2 * gul;
      f = L.blanda(f, 'glad', mjuk((tl - m - LN(71) - 0.3) / 0.4)); f = L.blanda(f, 'fnissig', mjuk((tl - m - LN(71) - 1.3) / 0.35)); break; }
    case '15c': { const u = simU(t), sv = Math.sin(2 * Math.PI * 1.1 * t), on = bump(SIM[0] - 0.2, SIM[1] + 0.2, t, 0.3);   // simmar: armarna paddlar växelvis, tittar dit hon simmar
      p.armar = [p.armar[0] + on * (45 + 38 * sv), p.armar[1] + on * (45 - 38 * sv)]; p.rikt = 0.45 * Math.cos(2 * Math.PI * mjuk(u)) * on;
      f = L.blanda(f, 'jatteglad', 0.5 * on); break; }
    case '15d': { const k = Math.max(...PLASK3.map(a => bump(a - 0.25, a + 0.2, t, 0.14)));   // längre plask, händerna syns över ytan (QA 28/11 R1)   // plaskar: båda händerna upp och ner i vattnet
      p.armar = [p.armar[0] + 95 * k, p.armar[1] + 95 * k]; f = L.blanda(f, 'fnissig', mjuk((t - PLASK3[0] + 0.3) / 0.3)); break; }
    case '22': { const land = HOPP.at(-1).t1; f = L.blanda(B('glad'), 'nyfiken', mjuk((t - land) / 0.4)); p.rikt = -0.4 * mjuk((t - land - 0.2) / 0.5); break; }   // tittar på hinken
    case '22b': case '22c': case '22d': case '22e': case '22f': {
      p.rikt = -0.35 * (id === '22b' ? 1 - mjuk((tl - FRAGA22B + 0.1) / 0.4) : id === '22c' ? mjuk(tl / 0.4) : 1);   // tittar på oss när Malin frågar
      if (id === '22b') [f, p] = nick(f, p, tl - (SVAR('22b', 51) - r.s + 0.2));
      // runda 9: bär hinken (vänster arm lite ut, hon lutar åt hinken), går med riggens gångcykel
      const bar = bump(BAR[0], BAR[3], t, 0.3), g = bump(GA2.t0, GA2.t1, t, 0.25);
      p.armar = [p.armar[0] + 38 * bar, p.armar[1]]; p.luta = (p.luta || 0) + 3 * bar - 4 * (bump(BAR[0], BAR[1] + 0.1, t, 0.15) + bump(BAR[2] - 0.1, BAR[3], t, 0.15));   // böjer sig när hon tar och ställer ner hinken
      if (g > 0) { const [, ps] = L.steg(gaFas(GA2, t), 0.8 * g, -g); p = { ...p, ...ps, armar: [p.armar[0], lerp(p.armar[1], ps.armar?.[1] ?? p.armar[1], g)] }; f = { ...f, titt: [-6 * g, 2] }; }
      const ta = bump(SPADE_TA[0], SPADE_TA[1] + 0.1, t, 0.25); p.armar = [p.armar[0] + 30 * ta, p.armar[1]];   // tar spaden ur hinken
      // gräver: spaden ner i högen (armen ner och ut, hon lutar sig mot högen), sedan upp över hinken
      for (const [a, d] of SKOPA) { const u = (t - a) / d; if (u > 0 && u < 1) { const ner = Math.sin(Math.PI * k01(u / 0.45)), upp = Math.sin(Math.PI * k01((u - 0.35) / 0.65));
        p.armar = [p.armar[0] - 14 * ner + 46 * upp, p.armar[1] + 8 * ner]; p.luta = (p.luta || 0) - 7 * ner - 3 * upp; } }
      for (const F of HINKFLYG) { const k = bump(F.f0, F.land, t, 0.3) + bump(F.lyft - 0.1, F.ut + 0.1, t, 0.15);   // lyfter med i luften
        p.armar = [p.armar[0] + 30 * k, p.armar[1] + 30 * k]; f = L.blanda(f, 'jatteglad', mjuk((t - F.lyft) / 0.3) * (1 - mjuk((t - F.hem) / 0.5))); }
      if (id === '22e') p.rikt = -0.5;
      break; }
    case '22g': { f = L.blanda(B('glad'), { ...B('nyfiken'), titt: [-12, 0] }, bump(GLIMT[0] - 0.3, GLIMT[1] + 0.5, t, 0.3));   // tittar på tornen på "ett, två", sedan kawaii
      f = L.blanda(L.blanda(f, 'kawaii', bump(GLIMT[1] + 0.3, KRIT_IN + 0.4, t, 0.4)), { ...B('nyfiken'), titt: [-12, -3] }, bump(KRIT_IN + 0.6, UPP_SLOTT + 0.2, t, 0.4));   // följer kritan medan den ritar
      f = L.blanda(f, 'jatteglad', mjuk((t - UPP_SLOTT) / 0.4)); p.rikt = -0.4 * mjuk((t - KRIT_IN - 0.5) / 0.6);
      if (t > KLAPP && t < KLAPP + 2.8) { const [, p2] = L.ROR.klappa(t - KLAPP); p = { ...p2, rikt: p.rikt * 0.5 }; }
      const hem = bump(SPADE_HEM[0] - 0.25, SPADE_HEM[0] + 0.15, t, 0.2); p.armar = [(p.armar?.[0] || 0) + 30 * hem, p.armar?.[1] || 0]; break; }   // sträcker fram spaden mot hinken
    case '23': f = L.blanda(f, 'jatteglad', mjuk((tl - 0.5) / 0.5)); break;   // hej då (2/12): "Åh, vilken härlig sommardag!"
  }
  // "Ska du ta ett dopp i dammen?": tittar mot dammen (till höger), kvakar och nickar ja i pausen, sedan ett litet skutt vänd mot dammen (SKUTT)
  if (id === '23b') { const sv = SVAR('23b', 77) - r.s, sk = MAL('23b', 78) + LN(78) - r.s;
    f = L.blanda(L.blanda(f, { ...B('nyfiken'), titt: [10, 0] }, mjuk((tl - 0.9) / 0.5) * (1 - mjuk((tl - sv) / 0.3))), 'jatteglad', mjuk((tl - sv) / 0.4));
    p.rikt = 0.35 * mjuk((tl - 0.9) / 0.6) * (1 - mjuk((tl - sk - 0.9) / 0.6)); [f, p] = nick(f, p, tl - sv); }
  // full jatteglad-blandning (Sanna 28/11, 3:26 "why does hint of dark eyes show when character close eyes?"): vid 0,6 syntes
  // de mörka ögonen på 40 % under de slutna bågarna
  { const [a, b] = HEJDA(); if (t >= a) f = L.blanda(f, 'jatteglad', mjuk((t - a) / 0.4)); [f, p] = vink(f, p, t - a, b - a, true); }
  // hoppen: hukar före, sträcker sig i luften, landar mjukt
  const sakP = { hall: p.hall, sakBett: p.sakBett };   // blandaPose bygger en ny pose utan saken i handen
  for (const K of SKUTT) p = L.blandaPose(p, 'huka', 0.6 * bump(K.t0 - 0.2, K.t0 + 0.03, t, 0.12) + 0.4 * bump(K.t0 + K.d - 0.02, K.t0 + K.d + 0.2, t, 0.1));
  for (const H of [...IN, ...HOPP]) { p = L.blandaPose(p, 'huka', bump(H.t0 - 0.35, H.t0 + 0.05, t, 0.2) + 0.7 * bump(H.t1 - 0.02, H.t1 + 0.35, t, 0.15));
    if (t > H.t0 && t < H.t1) { p.strack = 0.03; p.armar = [p.armar[0] + 20, p.armar[1] + 20]; } }
  if (sakP.hall) p.hall = sakP.hall; if (sakP.sakBett) p.sakBett = sakP.sakBett;
  if (t >= SPADE_TA[1] && t < SPADE_HEM[0]) p.hall = [1, 0];   // spaden i vänster hand från rad 22c tills den läggs i hinken (22g)
  // reaktionsslaget i radens slut (GLES): ett uttryck som passar raden och en liten huvudlutning (Sanna 27/11: "more expressions")
  const RE = REAKTION[id] ?? REAKTION2[id];
  if (RE) { const k = bump(r.d - GLES - 0.15, r.d + 0.1, tl, 0.3); f = L.blanda(f, RE, 0.9 * k); p.luta = (p.luta || 0) + (RAD.indexOf(r) % 2 ? 2.5 : -2.5) * k; }
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);   // andas
  $('nosDroppe').setAttribute('display', nos ? 'inline' : 'none');
  // runda 12 (3:26, rotorsaken): riggen tonar ögat mot bågen (glad) och u-bågen (sov); halvvägs lyser de mörka ögonen igenom. Byt snabbt i stället.
  const skarp = k => +(k > 0.5); f = { ...f, glad: f.glad.map(skarp), sov: f.sov.map(skarp) };
  { const g = BL(f, t), bl = f.lock.map((k, i) => g.lock[i] > k + 0.05); f = { ...g, lock: f.lock, sov: f.sov.map((k, i) => bl[i] && g.lock[i] > 0.3 ? 1 : k) }; }   // blinkningen: u-båge direkt i stället för lock, som halvvägs visar mörka ögon (Sanna 3:26)
  return [f, p];
}

// ---- utkast B: spaden, sanden, hinken som vänds och slottet som byggs ----
const GLIMT = O.torn.map(o => S('22g') + 0.4 + o);   // tornen glimtar på "ett" och "två" (orden mätta i 57-ett-tva-torn.m4a: 0,03 och 0,55 s in)
// siffrorna 1 och 2 (28/11, samma siffror i alla bokavsnitten): det delade klistermärket (verktyg/klistermarke.js, som 065 siffror()),
// slås upp på sitt ord snett ovanför sitt torn, utåt (aldrig över tornen), borta innan kritan flyger in
function siffror(t) {
  const t1 = S('22g') + 0.4 + LN(57) + 0.45; if (t < GLIMT[0] - 0.3 || t > t1) return '';
  let h = ''; const topp = SIDA + SLOTT_H * 171 / 320 + TH;
  for (const i of [0, 1]) { const q = v3(TORN_X[i] + (i ? 0.06 : -0.06), topp + 0.03, SLOTTET.z + 0.03), [x, y] = skarm(q), [, y2] = skarm(q.clone().add(v3(0, 0.068, 0)));
    h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0: GLIMT[i], t1, siffra: String(i + 1), tilt: [-5, 4][i] }); }
  return h;
}
// kritan flyger in under "Titta, ett …", knackar på högen och puffen slår upp på "sandslott" (runda 8); kritan flyger ut uppe till höger
const PUFF = [UPP_SLOTT - 0.15, UPP_SLOTT + 1.05], KRIT_IN = S('22g') + 2.1;   // runda 9 (3:10 "a bit slower"): kritan in tidigare och lugnare, puffen längre
function puff(t) {
  if (t < PUFF[0] || t > PUFF[1] + 0.9) return '';
  const [cx, cy] = KR.skarm(v3(SLOTTET.x, KULLE_Y + 0.02, SLOTTET.z + 0.02)), [ex] = KR.skarm(v3(SLOTTET.x + 0.1, KULLE_Y + 0.02, SLOTTET.z + 0.02)), e = 0.78 * (ex - cx);   // e: skärmens px per 0,1 (× 0,78, kameran står närmare sedan runda 12)
  let h = '';
  const u = (t - PUFF[0]) / (PUFF[1] - PUFF[0]);
  if (u > 0 && u < 1) for (let i = 0; i < 11; i++) { const a = i / 11 * 2 * Math.PI + 0.4 * Math.sin(i * 3.1), d = e * (0.6 + 1.5 * mjuk(u)) * (0.8 + 0.25 * ((i * 7) % 3)),
      r = e * (0.45 + 0.2 * ((i * 5) % 3)) * (0.4 + 0.8 * mjuk(u / 0.25)) * (1 - mjuk((u - 0.4) / 0.6)), op = Math.min(1, u * 8);
    h += `<circle cx="${(cx + Math.cos(a) * d).toFixed(1)}" cy="${(cy + Math.sin(a) * d * 0.6 - e * 0.5 * u).toFixed(1)}" r="${r.toFixed(1)}" fill="${i % 2 ? '#FFF7E2' : '#F4DC9C'}" stroke="#fff" stroke-width="${(e * 0.06).toFixed(1)}" opacity="${op.toFixed(2)}"/>`; }
  if (t > PUFF[0]) h += gnistor(cx, cy - e * 0.4, e * 2.4, t - PUFF[0], 5);
  return h;
}
// runda 9 (Sanna 28/11 "maybe some smelling flowers animation"): när grodan luktar (rad 21) stiger tre mjuka doftslingor ur den
// närmaste blomman upp mot hennes nos, med ett litet hjärta i änden; de tonas in och ut, en i taget
function doft(t) {
  // runda 9b (Sanna 28/11 "make doft animation nicer"): mjuka, vågiga doftband som stiger ur blomman närmast nosen, böjer sig in mot nosen
  // och tonas ut i svansen; små hjärtan och gnistor där de når fram, en i taget
  const a = S('21') + 0.3, b = S('21b') - 0.2; if (t < a || t > b || !BLOM) return '';
  const [gx, gy, gz] = grodPos(t), [nx, ny] = skarm(fig2varld(window.HAND.mun, v3(gx, GRODKORT.y + gy, gz)));
  const blom = BLOMS_K.map(k => { k.m.updateMatrixWorld(true); const w = k.m.getWorldPosition(v3()); w.y += k.h * 0.8; return skarm(w); }).sort((p, q) => Math.hypot(p[0] - nx, p[1] - ny) - Math.hypot(q[0] - nx, q[1] - ny))[0];
  const [bx, by] = blom, e = Math.hypot(nx - bx, ny - by), sid = bx < nx ? -1 : 1, cx = (sid < 0 ? Math.min(bx, nx) : Math.max(bx, nx)) + sid * 0.75 * e, cy = ny + 0.15 * e;   // bågen går runt kroppen på blommans sida
  const Q = v => [(1 - v) ** 2 * bx + 2 * v * (1 - v) * cx + v * v * nx, (1 - v) ** 2 * by + 2 * v * (1 - v) * cy + v * v * ny];
  const in_ = 0.6 * mjuk((t - a) / 0.4) * (1 - mjuk((t - b + 0.5) / 0.5)), sw = Math.max(3, e * 0.018);   // runda 9c ("a bit more subtle"): tunnare och svagare, ett hjärta mindre
  let h = '';
  for (let i = 0; i < 3; i++) { const u = ((t - a) / 1.8 + i / 3) % 1, head = mjuk(Math.min(1, u / 0.7)), tail = mjuk(Math.max(0, (u - 0.3) / 0.7)), op = in_ * (1 - mjuk((u - 0.8) / 0.2));
    if (op < 0.02 || head - tail < 0.02) continue;
    let d = ''; for (let j = 0; j <= 24; j++) { const v = lerp(tail, head, j / 24), [x, y] = Q(v), w = e * 0.025 * Math.sin(v * 2.5 * Math.PI * 2 - t * 2.4 + i * 2) * (1 - v * 0.8); d += `${j ? 'L' : 'M'}${(x + w).toFixed(1)} ${(y - w * 0.4).toFixed(1)}`; }
    const [t0x, t0y] = Q(tail), [h0x, h0y] = Q(head), id = `doft${i}`;   // svansen tonas ut längs bandet
    h += `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${t0x.toFixed(1)}" y1="${t0y.toFixed(1)}" x2="${h0x.toFixed(1)}" y2="${h0y.toFixed(1)}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.45" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></linearGradient>
      <mask id="${id}m" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="9000" height="9000"><path d="${d}" fill="none" stroke="url(#${id})" stroke-width="${(sw * 2.2).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/></mask></defs>`;
    h += `<g mask="url(#${id}m)" opacity="${op.toFixed(2)}"><path d="${d}" fill="none" stroke="#fff" stroke-width="${(sw * 1.9).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/><path d="${d}" fill="none" stroke="${i % 2 ? '#F7A8C8' : '#F28DB8'}" stroke-width="${sw.toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    if (u > 0.62 && i !== 1) { const k = (u - 0.62) / 0.38, s = sw * 0.16 * (0.6 + 0.6 * mjuk(k / 0.3)), [hx, hy] = Q(1);   // ett hjärta stiger från nosen
      h += `<path transform="translate(${(hx + e * 0.08 * (i - 1)).toFixed(1)} ${(hy - e * 0.12 * k).toFixed(1)}) scale(${s.toFixed(2)})" d="M0 6C-10 -4 -16 -12 -8 -17C-3 -20 0 -16 0 -13C0 -16 3 -20 8 -17C16 -12 10 -4 0 6Z" fill="#F07AA8" stroke="#fff" stroke-width="3" opacity="${(op * (1 - mjuk((k - 0.6) / 0.4))).toFixed(2)}"/>`; } }
  return h;
}
function bygge(t) {
  const hel = t >= PUFF[0] + 0.22;   // puffen täcker högen: sandhögen blir hela sand.png (slottet), hinktornen göms
  SLOTTET.m.material.map = SLOTTET.m.customDepthMaterial.map = hel ? SLOTT_HEL : SLOTT_HOG;
  TORN.forEach((m, i) => { const up = +(t >= HINKFLYG[i].land), g = bump(GLIMT[i], GLIMT[i] + 0.5, t, 0.15);
    m.visible = !hel && up > 0.01; m.scale.set(1 + 0.08 * g, Math.max(0.01, up) * (1 + 0.08 * g), 1); m.material.emissive.setScalar(0.04 * g); });
  // hinken: lyfts i en båge (först i sidled, sedan bakåt, så att den aldrig går genom grodan eller sandhögen), vänds upp och ner och
  // landar med öppningen på sandhögens topp framför tornets plats; lyfts rakt upp på "lyft!" och flyger tillbaka
  const hm = HINKEN.m, F = HINKFLYG.find(F => t >= F.f0 && t < F.hem), C0 = v3(HINKEN.x, SIDA + HH / 2, HINKEN.z), yr = HH * (404 - 150) / 404;
  if (!F) { hm.rotation.z = 0;
    // runda 9: grodan bär hinken från HINK_START till hinkens plats (BAR), handtaget i vänster hand, framför henne
    let [x, y, z] = t < BAR[2] ? [HINK_START[0], HINK_Y, HINK_START[1]] : [HINKEN.x, HINK_Y, HINKEN.z];
    if (t >= BAR[0] && t < BAR[3]) { const [gx, gy, gz] = grodPos(t), h = fig2varld(window.HAND.l, v3(gx, GRODKORT.y + gy, gz)), b = [h.x - 0.02, Math.max(HINK_Y + 0.02, h.y - 0.62 * HH), gz + 0.05];
      const k = t < BAR[1] ? mjuk((t - BAR[0]) / (BAR[1] - BAR[0])) : t >= BAR[2] ? 1 - mjuk((t - BAR[2]) / (BAR[3] - BAR[2])) : 1;
      x = lerp(x, b[0], k); y = lerp(y, b[1], k); z = lerp(z, b[2], k); }
    hm.position.set(x, y, z);
    if (HINKEN.flik) { HINKEN.flik.position.x = x; HINKEN.flik.position.z = z + 0.012; if (t >= BAR[0] && t < BAR[3]) HINKEN.flik.visible = false; } }
  else {
    const C1 = v3(F.tx, KULLE_Y + yr - HH / 2, SLOTTET.z + 0.012), A = C1.clone().setY(C1.y + 0.14); let C, th;
    if (t < F.land) { const u = (t - F.f0) / (F.land - F.f0); th = Math.PI * mjuk(u);
      C = v3(lerp(C0.x, C1.x, mjuk(u / 0.7)), lerp(C0.y, C1.y, mjuk(u)) + 0.16 * Math.sin(Math.PI * u), lerp(C0.z, C1.z, mjuk((u - 0.3) / 0.7))); }
    else if (t < F.ut) { C = C1.clone().lerp(A, mjuk((t - F.lyft) / (F.ut - F.lyft))); th = Math.PI; }
    else { const u = (t - F.ut) / (F.hem - F.ut); th = Math.PI * (1 - mjuk(u));
      C = v3(lerp(A.x, C0.x, mjuk((u - 0.3) / 0.7)), lerp(A.y, C0.y, mjuk(u)) + 0.08 * Math.sin(Math.PI * u), lerp(A.z, C0.z, mjuk(u / 0.7))); }
    hm.rotation.x = 0; hm.rotation.z = th; hm.position.set(C.x + Math.sin(th) * HH / 2, C.y - Math.cos(th) * HH / 2, C.z);
  }
  if (HINKEN.flik && F) HINKEN.flik.visible = false;
  // spaden: upp ur hinken först (över kanten), sedan bakåt till grodans hand; riggens spade tar över i handen
  // tillbaka i hinken på 22g (samma båge baklänges)
  SPADEKORT.visible = t < SPADE_TA[1] || t >= SPADE_HEM[0]; SPADEKORT.position.copy(SPADE_VILA); SPADEKORT.rotation.z = SPADE_VILA_V;
  const SF = t < SPADE_TA[1] ? SPADE_TA : SPADE_HEM;
  if (t >= SF[0] && t < SF[1]) { const u = SF === SPADE_TA ? (t - SF[0]) / (SF[1] - SF[0]) : 1 - (t - SF[0]) / (SF[1] - SF[0]), k = HH / 404, [gx, gy, gz] = grodPos(t);
    const hand = fig2varld(window.HAND.l, v3(gx, GRODKORT.y + gy, gz)); const a = -SPADE_V * Math.PI / 180, ox = SPADE_MITT[0] * k, oy = -SPADE_MITT[1] * k;   // kortet vrids till handens vinkel under flygningen
    hand.x += ox * Math.cos(a) - oy * Math.sin(a); hand.y += ox * Math.sin(a) + oy * Math.cos(a);   // kortets mitt i förhållande till greppet (handen)
    hm.updateMatrixWorld(true); const mal = hm.worldToLocal(hand);
    SPADEKORT.position.set(lerp(SPADE_VILA.x, mal.x, mjuk(u)), lerp(SPADE_VILA.y, mal.y, mjuk(u)) + 0.12 * Math.sin(Math.PI * u), lerp(SPADE_VILA.z, mal.z, mjuk((u - 0.4) / 0.6))); SPADEKORT.rotation.z = lerp(SPADE_VILA_V, a, mjuk(u)); }
  // sanden i hinken och kornen som faller från spaden
  const fy = sandFyll(t); SANDKULLE.visible = fy > 0 && !F; SANDKULLE.scale.y = 0.35 + 0.65 * fy;
  // runda 9: kornen följer spaden ur sandhögen i en båge och faller ner i hinken
  const sk = SKOPA.find(([a, d]) => t > a + 0.3 * d && t < a + d + 0.1); SANDKORN.visible = !!sk && !F;
  if (sk && !F) { hm.updateMatrixWorld(true); const o = hm.localToWorld(hpx(145, 150)), h0 = v3(SLOTTET.x + 0.2, SIDA + 0.06, SLOTTET.z + 0.07), u = (t - sk[0] - 0.3 * sk[1]) / (0.7 * sk[1] + 0.1);
    SANDKORN.children.forEach(d => { const v = k01(u * 1.25 - d.userData.d0); d.position.set(lerp(h0.x, o.x + 0.02, v) + d.userData.dx * 0.4 * (1 - v), lerp(h0.y, o.y, v) + 0.1 * Math.sin(Math.PI * v), lerp(h0.z, o.z + 0.01, v)); d.visible = v > 0 && v < 1; }); }
}

// ---- en bildruta ----
const V = { e: 0 };
async function ritaGroda(t) {
  const ute = UT && t >= STANG + UT_T.hopp[0] - 0.02, [x, y, z] = ute ? utPos(t) : grodPos(t); groda.position.set(x, ute ? 0.002 + y : GRODKORT.y + y, z);
  const [f, p] = ute ? vinkU(...grodan(t), t - STANG - UT_T.vink, UT_T.vinkD, true) : grodan(t);
  const sak = t >= SPADE_TA[1] ? SPADE_SAK : SAK; if (G.sak !== sak) L.sakIn(G, sak);   // glassen, sedan spaden (utkast B)
  L.rita(G, f, p); L.sakRita(G, p);   // grodans uttryck.html ritar ingen sak själv (inget referensark än)
  $('dropparG').innerHTML = droppar;
  // sjunka i dammen: figuren nedåt i kortet, vattenlinjen (lätt vågig) klipper det som är under
  const sj = sjunk(t); $('figurer').setAttribute('transform', `translate(0 ${sj.toFixed(1)})`);
  if (sj > 0.5) { const yw = FOT - VATTEN / ENHET; let d = `M-400 -400H1600V${yw}`;
    for (let x = 1600; x > -400; x -= 100) d += `Q${x - 50} ${(yw + 9 * Math.sin(x * 0.03 + t * 2)).toFixed(1)} ${x - 100} ${yw}`;
    $('vattenKant').setAttribute('d', d + 'Z');
    // bad 4: vattenkanten framför kroppen, lite bredare än grodan, med vita vågstreck (som dammens kritvatten)
    // tonas bort innan kortet lyfter i hoppet upp ur badet, och bara den vågiga överkanten får vit linje (förut syntes en vit rektangel, QA 28/11 F4)
    if (BAD === 4) { const k = mjuk((sj - 40) / 120) * (1 - mjuk((t - HOPP[1].t0 + 0.12) / 0.15)), x0 = 512 - 330, x1 = 512 + 330, n = 6, w = (x1 - x0) / n; let v = `M${x0} ${yw}`, h = '';
      for (let i = 0; i < n; i++) { const a = x0 + i * w, dy = 3 * Math.sin(t * 2 + i); v += `Q${a + w / 2} ${(yw - 22 + dy).toFixed(1)} ${a + w} ${yw}`;
        h += `<path d="M${a + w * 0.25} ${yw - 4}Q${a + w / 2} ${(yw - 18 + dy).toFixed(1)} ${a + w * 0.75} ${yw - 4}" fill="none" stroke="#fff" stroke-opacity="0.85" stroke-width="7" stroke-linecap="round"/>`; }
      $('vattenYta').innerHTML = `<path d="${v}L${x1} ${yw + 40}L${x0} ${yw + 40}Z" fill="#7FB2CF"/><path d="${v}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` + h; $('vattenYta').setAttribute('opacity', k.toFixed(2)); }
  } else { $('vattenKant').setAttribute('d', 'M-400 -400H1600V2000H-400Z'); $('vattenYta').innerHTML = ''; }
  // huvudet: värmetecknen, vattendropparna och tungan som slickar glassen (mot kulan, räknat ur det sakRita just ritade)
  let hu = varmTecken(t) + vattenDroppar(t); const e = tunga(t);
  const ting = G.querySelector('.sak-plats[display="inline"] .sak-ting');
  if (e > 0 && ting) { const hg = $('huvudG'), M = DOMMatrix.fromMatrix(hg.getCTM()).inverse().multiply(DOMMatrix.fromMatrix(ting.getCTM()));
    const T = M.transformPoint(new DOMPoint(150, 95)), [mx, my] = window.HAND.mun, x = lerp(mx, T.x, e), y = lerp(my, T.y, e);
    const cx = (mx + x) / 2, cy = Math.min(my, y) - 40 * e;
    hu += `<path d="M${mx} ${my} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="#E2607F" stroke-width="26" stroke-linecap="round"/>`
      + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="#F48FA8"/>`; }
  // glass på näsan (Sanna 28/11 "improve glass på näsan animation"): slicken mot kulan (rad 12) slänger upp en klick glass i en båge, den landar
  // på nosen med en liten splat och tre stänk, rinner lite och sitter kvar. Rad 12b: tungan böjer sig upp och slickar bort den, mums.
  { const LA = S('12') + 0.3, LD = S('12') + 0.62, LK = S('12b') + 0.4, klick = (x, y, sx, sy, dr) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(1.35 * sx).toFixed(3)} ${(1.35 * sy).toFixed(3)})">`
      + `<path d="M-40 8 C-46 -18 -24 -40 0 -38 C26 -40 46 -18 40 8 C36 20 24 20 16 18 C14 ${(30 + dr).toFixed(1)} 4 ${(38 + dr).toFixed(1)} 0 ${(26 + dr * 0.8).toFixed(1)} C-4 18 -22 22 -40 8Z" fill="#FF8FBE" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`
      + `<path d="M-24 -6 C-20 -18 -8 -24 4 -24" fill="none" stroke="#FFC9DF" stroke-width="7" stroke-linecap="round"/><path d="M8 4 C18 2 26 -4 28 -12" fill="none" stroke="#F06A9E" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>`;
    const u = (t - LA) / (LD - LA);
    if (u > 0 && u < 1 && ting) { const hg = $('huvudG'), M = DOMMatrix.fromMatrix(hg.getCTM()).inverse().multiply(DOMMatrix.fromMatrix(ting.getCTM())), K = M.transformPoint(new DOMPoint(150, 95));
      hu += klick(lerp(K.x, NOS[0], u), lerp(K.y, NOS[1] - 10, u) - 90 * Math.sin(Math.PI * u), 0.55 + 0.4 * u, 0.55 + 0.4 * u, 0); }
    if (t >= LD && t < LK + 0.15) { const q = (t - LD) / 0.28, sp = q < 1 ? Math.sin(Math.PI * q) : 0, ata = 1 - mjuk((t - LK + 0.05) / 0.2);
      hu += klick(NOS[0], NOS[1] - 16 + 6 * sp, (1 + 0.32 * sp) * ata, (1 - 0.28 * sp) * ata, 14 * mjuk((t - LD - 0.3) / 2.5));
      const v = (t - LD) / 0.35; if (v > 0 && v < 1) for (const [dx, dy] of [[-1, -0.6], [1, -0.7], [0.2, -1]]) hu += `<circle cx="${(NOS[0] + dx * 70 * v).toFixed(1)}" cy="${(NOS[1] - 20 + dy * 60 * Math.sin(Math.PI * v) + 30 * v * v).toFixed(1)}" r="${(9 * (1 - 0.5 * v)).toFixed(1)}" fill="#FF8FBE" stroke="#fff" stroke-width="4"/>`; }
    const e2 = bump(LK - 0.3, LK + 0.3, t, 0.25);   // tungan ut ur munnen, upp i en båge till nosen och in igen
    if (e2 > 0) { const [mx, my] = window.HAND.mun, x = lerp(mx, NOS[0] + 6, e2), y = lerp(my, NOS[1] - 6, e2);
      hu += `<path d="M${mx} ${my} Q${(mx + 70 * e2).toFixed(1)} ${(my - 4 * e2).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="#E2607F" stroke-width="26" stroke-linecap="round"/>`
        + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="#F48FA8"/>`; } }
  $('huvudG').innerHTML = hu;
  // struten ur handen (rad 13): riggens sak döljs när 3D-struten tar över
  G.querySelectorAll(G.sak === SPADE_SAK ? '.sak-plats .sak-ting' : '.sak-plats image').forEach(im => { im.setAttribute('opacity', G.sak === SPADE_SAK ? +(t < SPADE_HEM[0]) : t >= GLIDA[1] && t < KON_UT ? 1 : 0); });
  await GRODKORT.textur(t);
}

// fjärilens väg: spår av nycklar [t, plats (x, höjd över sidan, z), läge]; f = flyger dit, h = svävar (små lugna öglor), s = sitter (vingarna fälls sakta).
// Mellan spåren är den utanför bild. Platserna ligger bakom grodan och högt över hennes hopp (Inget går genom något).
const FP = (x, y, z) => v3(x, SIDA + y, z), BLOM_ROSA = BLOMS_K[3], VASS1 = SMATT[1];
const FTIDIG = BLOMS_K[2].upp + 0.25;   // fjärilen växer fram när den lila blomman reser sig
const FSPAR = LUFT ? (() => { const rosa = () => { const p = BLOM_ROSA.m.getWorldPosition(v3()); return v3(p.x, SIDA + 0.165 * 0.9 * STOR * 0.86 + 0.02, p.z + 0.045); },   // runda 10 (2:33 "butterfly looks a bit clipped"): vingarnas nederkant gick in bakom kronbladen; 0,045 framför kortet och 0,02 högre
  vidGrodan = () => groda.getWorldPosition(v3()).add(v3(-0.36, 0.3, -0.48)),
  vass = () => { const p = VASS1.m.getWorldPosition(v3()); return v3(p.x + 0.01, SIDA + 0.28 * STOR * 0.9 + 0.012, p.z + 0.05); };   // Sanna 29/11 "overlap av fjärilens vingar när den satt på vassen": kolven gick genom högra vingen; 0,05 framför kortet (som rosa) och lite högre
  const lila = () => { const p = BLOMS_K[2].m.getWorldPosition(v3()); return v3(p.x, SIDA + 0.165 * 0.9 * STOR * 0.86 + 0.02, p.z + 0.045); };
  // öppningen (Sanna 28/11 "Yes, add both"): sitter på den lila blomman när korten rest sig, leder kameran upp till himlen i rad 02, svävar där och
  // flyger ut till vänster innan kritan ritar
  satt(PARM[1]); scen.updateMatrixWorld(true);
  const sol = SOLEN.getWorldPosition(v3()), uppe = v3(sol.x + 0.02, sol.y - 0.14, sol.z + 0.5);
  return [
    [[FTIDIG, lila(), 's'], [S('02') - 0.35, lila(), 'f'], [S('02') + 2.1, uppe, 'h'], [S('03') - 0.45, uppe, 'f'], [S('03') + 1.0, v3(sol.x - 0.9, sol.y - 0.2, sol.z + 0.5), 'f']],
    [[S('05') + 0.3, FP(-1.4, 0.5, -0.2), 'f'], [S('05') + 3.2, vidGrodan, 'h'], [S('08') - 0.4, vidGrodan, 'f'], [S('08') + 1.8, FP(-1.5, 0.55, -0.3), 'f']],   // hej grodan, värmen: svävar snett bakom henne, till vänster om huvudet
    (([a, b]) => [[S('14'), FP(-1.55, 0.42, -0.2), 'f'], [S('14') + 4.5, a, 'h'], [S('16') - 0.2, a, 'f'], [S('16') + 1.6, b, 'h'], [S('18') - 0.4, b, 'f'], [S('18') + 1.8, FP(-1.6, 0.5, -0.3), 'f']])
      ([[-0.07, -0.37], [-0.22, -0.38]].map(([x, z]) => FP(x, 0.12, z + 0.01))),   // dammen, badet: svävar över de vita blommorna bakom dammen (runda 8; runda 9: blommorna i en grupp, så fjärilen stannar vid den)
    [[S('20') + 0.4, FP(1.2, 0.75, -0.1), 'f'], [S('21') + 0.6, rosa(), 's'], [S('22') + 0.7, rosa(), 'f'], [S('22') + 4.2, vass(), 's'], [S('24') + 0.1, vass(), 'f'],
      [S('24') + 3.2, FP(0.25, 1.0, -0.7), 'f']]];   // blomman när grodan luktar, vassen vid sandhörnet, upp mot solen
})() : [];
const fLage = t => { for (const sp of FSPAR) { if (t < sp[0][0] || t >= sp.at(-1)[0]) continue;
    const i = sp.findIndex((k, j) => t >= k[0] && t < sp[j + 1][0]), [t0, q0, m0] = sp[i], [t1, q1] = sp[i + 1], u = (t - t0) / (t1 - t0),
      p0 = typeof q0 === 'function' ? q0() : q0, p1 = typeof q1 === 'function' ? q1() : q1, fast = q0 === q1;
    if (fast || p0.distanceTo(p1) < 1e-4) return { p: m0 === 'h' ? p0.clone().add(v3(0.022 * Math.sin(1.3 * t), 0.014 * Math.sin(2.1 * t), 0.011 * Math.cos(1.3 * t))) : p0.clone(), lage: m0 };
    const p = p0.clone().lerp(p1, mjuk(u)); p.y += (0.08 + 0.12 * p0.distanceTo(p1)) * Math.sin(Math.PI * u) + 0.012 * Math.sin(9 * t); return { p, lage: 'f' }; }
  return null; };
function fjaril(t) {
  const l = LUFT && fLage(t); FJARIL.visible = !!l; if (!l) return; for (const m of [fvl, fvr, fkr]) m.castShadow = t < S('24');   // ingen lös skugga på himlen när den flyger upp
  FJARIL.position.copy(l.p); FJARIL.quaternion.copy(cam.quaternion);   // i närbilder mindre, så den aldrig blir större än grodans öga
  FJARIL.scale.setScalar(Math.min(1, 0.35 + l.p.clone().sub(cam.position).dot(cam.getWorldDirection(v3())) / 1.6)); FJARIL.rotateX(-0.25); FJARIL.scale.multiplyScalar(Math.max(0.01, reser((t - FTIDIG) / 0.4))); if (l.lage === 'f') FJARIL.rotateZ(0.12 * Math.sin(t * 4));
  const flaxa = l.lage === 's' ? 0.12 + 0.32 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 0.35 * t)) : 0.25 + 0.55 * (0.5 - 0.5 * Math.cos(2 * Math.PI * (l.lage === 'h' ? 2.2 : 3) * t));
  FVL.rotation.y = -flaxa; FVR.rotation.y = flaxa; fRita(t);
}
// ---- runda 10 (Sanna 28/11, 3:45 "consider how outro and intro can be a bit more magical", valde "glow and sparkles") ----
// Kvar: bara ett svagt varmt sken medan pärmen slås upp. Gnistorna och skenet när boken öppnas och stängs togs bort (Sanna 28/11: "too much", "remove the gold sparkles and glow when the book closes").
const MAGI_SIDA = v3(0, SIDA, 0.15);   // uppslagets mitt
function skenet(p, R, op) { if (op <= 0.01) return ''; const [x, y] = skarm(p);
  return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${R}" ry="${(R * 0.62).toFixed(0)}" fill="url(#magiSken)" opacity="${op.toFixed(3)}"/>`; }
function magi(t) {
  let h = '<defs><radialGradient id="magiSken"><stop offset="0" stop-color="#FFF4C8" stop-opacity="0.85"/><stop offset="0.45" stop-color="#FFE39A" stop-opacity="0.35"/><stop offset="1" stop-color="#FFD873" stop-opacity="0"/></radialGradient></defs>';
  // öppningen: bara ett svagt sken medan pärmen går upp; gnistorna och guldstoftet togs bort (Sanna 28/11 "magic sparkle and shine on open is too much")
  h += skenet(MAGI_SIDA, 900, 0.35 * bump(OPPNA + 0.15, OPPNA + 2.2, t, 0.7));
  return h;
}
async function bildruta(t) {
  // pärmen och korten
  FALL.parm(t);
  for (const k of [...ORDNING, BLOMMOR_UPPE]) {
    stall(k, FALL.e(k, t));
    if (k.vaj !== undefined) k.m.rotation.z = 0.025 * Math.sin(t * 1.1 + k.vaj) * k01((t - k.upp - 0.45) / 0.5);
  }
  { const e = 1 - SLOTTET.m.rotation.x / (Math.PI / 2); SANDFLACK.visible = e > 0.02; SANDFLACK.scale.setScalar(Math.max(0.02, Math.min(1, e))); }
  // hej då (rad 24b, 24c): blommorna och sandslottet studsar lite på sitt "hej då"
  { const hs = Math.max(bump(S('24c') + 0.3 + ORD_SLOTT, S('24c') + 0.95 + ORD_SLOTT, t, 0.2), 0);   // på "sandslott" reser sig mitten i stället (bygge)
    SLOTTET.m.scale.setScalar(1 + 0.1 * hs); SLOTTET.m.position.y += 0.015 * hs; }
  // hej då, solen (rad 24): solen glimtar
  SOLEN.scale.setScalar((1 + 0.08 * bump(S('24') + 0.2 + ORD_SOL, S('24') + 1.05 + ORD_SOL, t, 0.2)) * (1 + 0.1 * bump(SOL_KLAR - 0.05, SOL_KLAR + 0.55, t, 0.2) + 0.05 * bump(SOL_KLAR + 0.55, SOL_KLAR + 0.95, t, 0.15)));   // runda 9: glatt skutt när den är ritad
  // och blinkar två gånger och skuttar lite längs pärmen (ingen lutning, den går genom pärmen)
  { const a = S('24') + 0.4 + ORD_SOL, w = SOL_KLAR + 1.2, bl = (t > a && t < a + 0.14) || (t > a + 0.4 && t < a + 0.54) || (t > SOL_KLAR + 2 && ((t - SOL_KLAR) % 4.3) < 0.13);   // runda 9: blinkar var 4,3 s
    const map = t > w && t < w + 0.4 ? SOL_BLINKA : bl ? SOL_BL : SOL; if (SOLEN.material.map !== map) { SOLEN.material.map = map; SOLEN.material.needsUpdate = true; }
    SOLEN.position.z = 0.9 + 0.03 * bump(a - 0.2, a + 0.45, t, 0.2); }
  BLOMMOR_UPPE.m.visible = t >= S('19') && !BLOM; BLOMMOR_UPPE.flik.visible &&= t >= S('19') && !BLOM;   // skuggan bara när kortet syns (QA 28/11)
  // blommorna skimrar: svagt 3 s in i letandet (rad 18), tydligt när de hittas
  // blommorna studsar på sina färgord (rad 19b: röd, gul, lila, rosa) och alla lite på "Ja, där är blommorna!"
  { const m = S('19b') + 0.4, a = m + LN(41) + MELLAN, b = a + LN(42) + MELLAN, ORD = [m + O.blom[0], a + O.blom[1], b + O.blom[2], b + O.blom[3]];
    BLOMS_K.forEach((k, i) => { const h = Math.max(bump(ORD[i] ?? -9, (ORD[i] ?? -9) + 0.5, t, 0.2), 0.5 * bump(S('19') + 0.2, S('19') + 0.75, t, 0.2),
      0.8 * bump(S('24b') + 0.2 + ORD_BLOM + i * 0.12, S('24b') + 0.8 + ORD_BLOM + i * 0.12, t, 0.2),
      i === 1 ? bump(MAL('21b', 71) + 0.15, MAL('21b', 71) + 0.75, t, 0.2) : 0, 0.7 * bump(MAL('21b', 72) + 0.9 + i * 0.15, MAL('21b', 72) + 1.5 + i * 0.15, t, 0.2));   // favoriten   // hej då, blommorna
      k.m.position.y += 0.025 * h; k.m.scale.setScalar(1 + 0.12 * h); k.m.material.emissive.setScalar(0.015 * h); }); }   // svagt: emissive räknas linjärt och bleker färgen snabbt
  const sk0 = S('18') + 0.3 + LN(40) + 2.0, skim = t < S('19') ? 0.35 * k01((t - sk0) / 0.6) * (0.6 + 0.4 * Math.sin((t - sk0) * 5)) : bump(S('19') - 0.1, S('19') + 1.2, t, 0.3);
  for (const m of [BLOMMOR_BAK.m.material, BLOMMOR_UPPE.m.material]) m.emissive.setScalar(0.22 * skim);
  if (t < S('19b')) for (const k of BLOMS_K) k.m.material.emissive.setScalar(Math.max(k.m.material.emissive.r, 0.02 * skim));   // studsen satte värdet nyss
  // grodans kort: upp med de andra när boken öppnas, ner först när boken stängs
  // entrén: kortet står redan (utanför bild på blad 2) och syns först i rad 05; ner först när boken stängs
  groda.visible = t >= S('05') - 0.02; vik(GRODKORT, UT && t >= STANG + UT_T.hopp[0] - 0.02 ? 1 : 1 - mjuk((t - STANG - 0.25) / 0.35));
  // solen: syns när fyllningen är klar
  SOLEN.visible = t >= SOL_KLAR - 0.05; SOLEN.rotation.z = 0.035 * Math.sin((t - SOL_KLAR) * 0.7) * k01((t - SOL_KLAR) / 1.5) + 0.06 * Math.sin(2 * Math.PI * 2 * (t - S('06') - 0.6)) * bump(S('06') + 0.6, S('06') + 1.6, t, 0.25);   // runda 9: gungar glatt på "skönt i solen"   // gungar lugnt ±2° (runda 5, Sanna 27/11 "sun face tilt too much": den snurrade förut hela tiden)
  { const k = k01((t - SOL_KLAR - 0.4) / 1.5); STRALAR.rotation.z = 0.11 * Math.sin(1.1 * (t - SOL_KLAR)) * k; STRALAR.scale.setScalar(1 + k * (0.03 + 0.03 * Math.sin(1.9 * (t - SOL_KLAR)))); }   // runda 12
  // rad 02 "Himlen är blå": molnen gör ett litet mjukt skutt när kameran har landat, vänster sedan höger (Sanna 28/11)
  for (const k of MOLNEN) { const u = t - MOLNSKUTT - 0.18 * k.i, h = bump(0, 0.5, u, 0.25) + 0.3 * bump(0.5, 0.85, u, 0.17), tr = 0.3 * bump(0.42, 0.62, u, 0.1);
    k.m.position.x = k.x + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * k.i) + 2 * k.i); k.m.position.z = k.z + 0.04 * h; k.m.scale.set(1 + 0.04 * h + 0.15 * tr, 1 + 0.04 * h - 0.25 * tr, 1); }
  // varmare ljus när solen kommer (rad 04) och ännu varmare när den skiner (rad 06)
  const varm = 0.55 * mjuk((t - SOL_KLAR + 0.3) / 1.2) + 0.45 * mjuk((t - S('06') - 0.2) / 1.5);
  // för varmt (rad 06b, Sanna 28/11): ljuset blir hett och orange, och svalnar först när grodan plaskar i dammen
  const het = mjuk((t - S('07') + 0.3) / 1.4) * (1 - 0.6 * mjuk((t - S('08')) / 2)) * (1 - mjuk((t - S('15') - UPP15 - 1.2) / 1.5));
  ljus.color.copy(LJUS0).lerp(LJUS1, varm).lerp(LJUS_HET, het); ljus.intensity = 2.2 + 0.25 * varm + 0.3 * het; hemi.color.copy(HEMI0).lerp(HEMI1, varm).lerp(HEMI_HET, het);
  // glassen: ligger (bildsidan upp) där kritan ritade den, reser sig, glider till grodans hand
  const G0 = GLASSKORT;
  G0.m.visible = t >= GLASS_KLAR - 0.05 && t < GLIDA[1]; G0.flik.visible = G0.m.visible && t < GLIDA[0] && t > GLASS_UPP + 0.25;
  // runda 10 (Sanna 28/11, 0:59 "polish transition from drawing to image angle in scene"): kritan ritar upprätt mot kameran (kritan.staende),
  // men det stående kortet sågs uppifrån och blev lägre än teckningen, så bilden hoppade ihop. Nu lutar kortet bakåt mot kameran (vinkelrätt
  // mot blicken) medan det står på gräset, så att teckningen och bilden har samma form, och rätas upp när glassen glider till handen.
  { const d = cam.position.clone().sub(G0.m.getWorldPosition(v3())), luta = -Math.atan2(d.y, Math.hypot(d.x, d.z));
    G0.m.rotation.x = luta * (1 - mjuk((t - GLIDA[0]) / (GLIDA[1] - GLIDA[0]))); }
  // runda 8 (1:07 "avoid the folding up animation"): kritan ritar på ett stående plan, så glassen står där från början G0.m.position.set(G0.x, G0.y, G0.z); G0.m.scale.setScalar(1);
  if (t >= GLIDA[0] && t < GLIDA[1]) {
    const u = mjuk((t - GLIDA[0]) / (GLIDA[1] - GLIDA[0])), mal = fig2varld(window.HAND.l), sk = lerp(1, GS * GLASS_I.height * ENHET / G0.h, u);
    mal.y -= (414 - 300) * GS * ENHET;   // greppet i handen, foten under
    mal.add(cam.position.clone().sub(mal).normalize().multiplyScalar(0.06 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + 0.012));   // runda 8 (1:15): framför grodans kort hela vägen, aldrig in bakom henne
    G0.m.position.set(lerp(G0.x, mal.x, u), lerp(G0.y, mal.y, u) + 0.12 * Math.sin(Math.PI * u), lerp(G0.z, mal.z, u)); G0.m.scale.setScalar(sk);
  }
  // struten släpps (rad 13): glider ner på gräset och fälls ner
  const K = KONKORT; K.m.visible = false;   // struten släpps inte längre, den äts upp if (K.flik) K.flik.visible = false;
  if (K.m.visible) { const fran = fig2varld(window.HAND.l), u = mjuk((t - KON_UT) / 0.8), mal = v3(-0.46, SIDA + 0.002, 0.3);
    fran.y -= (414 - 300) * 0.5 * ENHET;
    K.m.position.set(lerp(fran.x, mal.x, u), lerp(fran.y, mal.y, u) + 0.05 * Math.sin(Math.PI * u), lerp(fran.z, mal.z, u));
    K.m.rotation.x = Math.PI / 2 * mjuk((t - KON_UT - 0.8) / 0.4); }
  // vågkortet: upp på "plask", ner när grodan hoppat upp på bladet
  ringar(t);
  bygge(t);
  VAGKORT.m.visible = BAD <= 2 && t >= PLASK - 0.05 && t < UPPUR + 0.8; vik(VAGKORT, reser((t - PLASK + 0.05) / 0.45) * (1 - mjuk((t - UPPUR - 0.1) / 0.45)));
  // stänket: droppar i en båge runt grodan på "plask" (och ett litet när hon hoppar upp)
  const st = [[PLASK, 1], [HOPP[1].t0 + 0.05, 0.5], ...PLASK3.map(a => [a, 0.75])].findLast(([t0]) => t >= t0 && t < t0 + 1.1);
  STANK.visible = !!st;
  if (st) { const u = (t - st[0]) / 1.1, [bx, , bz] = grodPos(st[0]);
    for (const d of STANK.children) { const { a, v } = d.userData, y = st[1] * (0.42 * v * u - 0.5 * u * u);
      d.position.set(bx + Math.cos(a) * 0.2 * v * u * st[1], SIDA + Math.max(0, y), bz + 0.05 + Math.sin(a) * 0.1 * v * u * st[1]); d.visible = y > 0; } }
  await ritaGroda(t);
  DOF.fokus(KAM.aktiv(t));
  scen.updateMatrixWorld(true);
  // kritan och skimrets gnistor i #ov
  let ov = KR.rita(t);
  // runda 12 (Sanna 28/11, 2:16 "position sparkles better"): gnistorna runt varje blomhuvud, en i taget (förut uppe vid eken)
  const huvud = i => { const k = BLOMS_K[i], w = k.m.getWorldPosition(v3()), e = skarm(w.clone().setY(w.y + k.h * 0.68)), f0 = skarm(w); return [e[0], e[1], Math.abs(f0[1] - e[1])]; };
  const gn = (t0, i) => { if (t < t0 || t > t0 + 1.6) return ''; const [x, y, e] = huvud(i); return gnistor(x, y, e * 0.75, t - t0, 4); };
  if (BLOM) { for (const i of [0, 1, 2, 3]) { if (t < S('19')) ov += gn(sk0 + [0, 0.45, 0.15, 0.3][i], i); ov += gn(S('19') + 0.1 + [0, 0.36, 0.12, 0.24][i], i); }
    ov += gn(MAL('21b', 71) + 0.15, 1); }
  ov += magi(t);   // svagt sken när boken öppnas
  ov += siffror(t) + puff(t);   // siffrorna på "Ett, två torn!"; runda 8: kritan gör högen till ett slott
  ov += doft(t);   // runda 9: doften från blomman när grodan luktar
  $('ov').innerHTML = ov;
  fjaril(t);   // ?prov=l: fjärilen, efter kameran (vänd mot den)
  DOF.komp.render();
}

// ---- kameran: vyerna ur storyboarden (rader.mjs s.vy), en vy per utsnitt, en svag glidning i varje ----
const VY = {
  bred: () => [v3(0, 0.66, 1.75), v3(0, 0.36, -0.25), 32],
  himmel: () => { scen.updateMatrixWorld(true); const s = SOLEN.getWorldPosition(v3()); return [v3(s.x - 0.05, s.y - 0.15, s.z + 1.5), s, 30]; },   // större sol: kameran lite längre bort, solen fyller ändå mer av bilden (28/11)
  // runda 3 (Sanna 27/11 "move camera up a bit, zoom out a bit"): halvbilden högre och längre bort; halv, halv-sol och nära har
  // samma fov, så att kameran kan glida mellan dem utan att bilden hoppar
  halv: g => [g.clone().add(v3(0.06, 0.34, 0.98)), g.clone().add(v3(0, 0.17, 0)), 30],
  'halv-sol': g => [g.clone().add(v3(0.15, 0.14, 0.86)), g.clone().add(v3(0.06, 0.5, -0.4)), 30],   // målet högre: hela solen i bild när grodan tittar upp (QA 28/11)
  nara: g => [g.clone().add(v3(0.03, 0.3, 0.61)), g.clone().add(v3(0, 0.25, 0)), 30],
  'nara-glass': g => [g.clone().add(v3(-0.04, 0.27, 0.68)), g.clone().add(v3(-0.06, 0.2, 0)), 30],   // närbilden med glassen i handen: lite åt vänster och ner, så att glassen ryms (QA 28/11 F6)
  glass: () => [v3(-0.4, 0.82, 1.42), v3(-0.42, 0.22, 0.22), 30],   // längre bort: grodans huvud i bild (QA 28/11)   // glassteckningen och grodan i samma bild
  damm: () => LUFT ? [v3(0.06, 0.8, 1.55), v3(0.06, 0.06, -0.04), 32] : [v3(0.12, 0.85, 1.55), v3(0.12, 0.06, 0.02), 32],   // ?prov=l runda 6: mindre tom mark fram, blommorna ute ur bild
  'damm-hopp': () => [v3(0.12, 0.9, 1.7), v3(0.15, 0.22, -0.02), 32],   // hoppet upp ur badet hela vägen i bild (QA 28/11 R4)
  'damm-hejda': () => [v3(0.38, 0.85, 1.5), v3(0.38, 0.06, 0.0), 32],   // hej då, dammen: grodan (vid sandhörnet) helt utanför bild (QA 28/11 F7)
  hopp: () => [v3(-0.08, 0.78, 1.35), v3(-0.04, 0.2, 0.02), 34],   // längre bort och högre mål: hoppet stannar i bild (QA 28/11 R5)   // högre, så att hinken inte skymmer
  buske: () => [v3(0.98, 0.5, 1.04), v3(0.6, 0.17, -0.04), 32],   // snett från höger, så att uppslaget är bakgrunden (runda 5)
  'buske-nara': () => [v3(0.95, 0.3, 0.55), v3(1.02, 0.22, -0.14), 28],
  bygge: () => LUFT ? [v3(-0.52, 0.66, 1.6), v3(-0.6, 0.15, 0.6), 30] /* runda 10 (Sanna 28/11, 2:42 "zoom out a bit so frog fits frame"): fov 25 → 30, samma vinkel */ /* runda 9 (Sanna 28/11 "angle better sandcastle scene"): lägre och rakt framifrån, så att grodan, hinken och högen står upp som i en pop-up-bok */ /* runda 8 (3:04 "better angle so the sand is more visible"): högre, ser ner på sandhögen */ /* runda 6: snävare (bordet syntes uppe till höger, sidans kant nere till höger) */ : [v3(-0.6, 0.62, 1.9), v3(-0.66, 0.2, 0.62), 30],   // ?prov=l: närmare och snett från vänster in mot boken, bordet och sidans framkant utanför bild   // utkast B: grodan, hinken och sandhögen i samma bild
  torn: () => { const m = v3(TORN_X[0], KULLE_Y + 0.045, SLOTTET.z); return [m.clone().add(v3(0, 0.11, 0.21)), m, 28]; },   // detaljbild på torn 1: tornet ca halva bildhöjden (QA 28/11)
  helhet: () => [v3(0.12, 0.78, 1.62), v3(0.12, 0.18, -0.02), 32],   // närmare (runda 4, Sanna 27/11 "dont see the edges outside book")   // barnet letar blommorna: hela uppslaget i bild (Sanna 27/11 "show full scene")
  slut: () => [v3(-0.14, 2.45, 3.95), v3(0, -0.12, -0.2), 32],   // hela den stängda boken i bild, mitt i bilden (QA 28/11 F2; förut 1,45/2,45 efter Sanna 27/11 "closer close book", då syns bara pärmen)
  // blommorna ses snett från höger, så att uppslaget (inte bordet) är bakgrunden
  blommor: () => BLOM ? [v3(0.97, 0.54, 1.32), v3(0.62, 0.25, 0.1), 30] : [v3(0.6, 0.4, 1.05), v3(0.82, 0.19, 0.08), 30],
  'bad-nara': g => BAD === 1 ? [g.clone().add(v3(0.03, 0.3, 0.82)), g.clone().add(v3(0, 0.22, 0)), 28] : [g.clone().add(v3(0.05, 0.42, 1.15)), g.clone().add(v3(0, 0.22, 0)), 30],   // i badet: ansiktet och händerna i bild (QA 28/11 R1; förut mål 0,14, ansiktet i underkant)
  // grodans ansikte och blommorna i samma bild, var hon än står (blad 2 på rad 19–19b, stranden på rad 21; QA 28/11 F1)
  // ?prov=l runda 6: blommor-nara snävare (fov 26), bordet syntes till höger om träd 4 (rad 21, grodan luktar, är kvar i den); runda 7: siktet 0,08 åt vänster sedan träd 4 togs bort
  'blommor-nara': g => BLOM ? (m => [m.clone().add(v3(0.32, 0.32, 1.32)), m, LUFT ? 26 : 30])(v3((g.x + 0.8) / 2 - (LUFT ? 0.08 : 0), 0.22, (g.z + 0.22) / 2)) : [v3(0.64, 0.42, 1.0), v3(0.86, 0.24, 0.1), 28],
  sand: () => LUFT ? [v3(-0.24, 0.66, 1.62), v3(-0.3, 0.13, 0.22), 36] : [v3(-0.36, 0.7, 1.75), v3(-0.32, 0.13, 0.2), 42],   // ?prov=l: snävare och lite åt höger, bordet utanför bild   // sandhörnet till vänster, grodan på stranden till höger (runda 5)
  // ?prov=l runda 7 (Sanna 28/11, 2:16 "more zoom out"): rad 19 och 19b, när färgerna sägs, längre bort, rakt framifrån och siktet åt vänster,
  // så att sidans högra kant och bordet stannar utanför bild
  'blommor-ut': g => (m => [m.clone().add(v3(-0.06, 0.42, 1.6)), m, 30])(v3((g.x + 0.8) / 2 - 0.5, 0.22, (g.z + 0.22) / 2)),
  // runda 8 (Sanna 28/11, 2:28 "show blommor when they are mentioned"): närbild på blomman när Malin säger färgen (g = blommans plats)
  blomma: g => [g.clone().add(v3(0.04, 0.42, 0.62)), g.clone().add(v3(0, 0.04, -0.02)), 28],   // uppifrån: grodan bakom hamnar inte avklippt i bildens överkant
  // runda 12 (Sanna 28/11): tån i vattnet (2 fötterna och vattnet i bild); de fyra blommorna tätt med grodan snett bakom; favoritblomman
  ta: g => [g.clone().add(v3(0.1, 0.36, 0.86)), g.clone().add(v3(0.06, 0.13, 0)), 30],
  'blommor-tat': () => [v3(1.03, 0.5, 1.1), v3(0.69, 0.15, 0.14), 31],
  rita: () => [v3(-0.72, 0.6, 1.4), v3(-0.69, 0.19, 0.58), 30],   // kritan ritar slottet, grodan ser på
  favorit: () => [v3(1.13, 0.54, 1.14), v3(0.74, 0.17, 0.06), 31],
  'nara-vila': g => [g.clone().add(v3(-0.1, 0.3, 0.6)), g.clone().add(v3(0.02, 0.25, 0)), 30],   // åt höger: bokens kant och bordet utanför bild
  hejda: g => [g.clone().add(v3(-0.1, 0.3, 0.82)), g.clone().add(v3(0.02, 0.2, -0.2)), LUFT ? 28 : 32],   // ?prov=l runda 6: snävare (sidans och kullkortens ändar syntes i kanterna)   // närmare, så att vinkningen syns
};
if (STOR < 1) for (const [n, f] of Object.entries(VY)) if (!['bord', 'slut', 'himmel', ...(LUFT ? ['sand', 'bygge'] : [])].includes(n)) VY[n] = g => { const [pos, mal, fov] = f(g); return [mal.clone().add(pos.clone().sub(mal).multiplyScalar(KDRAG)), mal, fov]; };
const ALIAS = { halv2: 'halv', nara2: 'nara', nara3: 'nara-vila', logga: 'bord', 'buske-nara': 'helhet' };
satt(PARM[1]); scen.updateMatrixWorld(true);   // himlens vy mäts med pärmen uppe
// kameran 0,09 högre än vyns plats (Sanna 27/11), utom i klippet till himlen
const blurFor = n => /nara/.test(n) ? 0.008 : /halv|glass|blommor/.test(n) ? 0.006 : 0.003;
// bara i ?short (stående): [filmtid, x (andel av 16:9-bredden i mitten), bak, upp]
const SIKTE = [[70.7, 0.47, 1.6], [75.7, 0.47, 1.6], [75.9, 0.53, 1.7], [83.4, 0.53, 1.7], [83.6, 0.54, 1.75], [87.9, 0.54, 1.75], [88, 0.56, 1.8], [91.9, 0.56, 1.8],
  [186, 0.43, 2.15, -0.12], [203.7, 0.43, 2.15, -0.12], [203.8, 0.5, 1.2], [207.4, 0.5, 1.2]];
const KAM = kamera(cam, VY, { fovGlid: SHORT, sikte: SIKTE, lyft: n => n !== 'himmel' ? 0.09 : 0, blur: blurFor }), { vy, glid } = KAM;
// mjuka byten (Sanna 27/11 "more smooth camera shots"): i stället för ett klipp glider kameran från förra vyns läge till nästa vy
const GLID = { '06': [0, 1.0], '07': [0, 1.1] };   // 05: klipp från solen till grodan (glidningen svängde ut förbi den större pärmen, runda 5)   // [start rel. radens början, längd]
let forra = '';
// glidningar mitt i en rad. glid() börjar i den senast tillagda vyn, så de läggs till i radordningen (runda 12; förut efter loopen, då började
// 19b:s första glidning i fel läge)
const bp = i => v3(BLOMS_K[i].x, SIDA, BLOMS_K[i].z);
const MITT = BLOM ? {
  '19b': () => { const m = S('19b') + 0.4, a = m + LN(41) + MELLAN, b = a + LN(42) + MELLAN; glid(m - 0.35, 0.5, 'blomma', bp(0)); glid(a - 0.3, 0.5, 'blomma', bp(1)); glid(b - 0.25, 0.6, 'blomma', bp(2).lerp(bp(3), 0.5).add(v3(0, 0, 0.05))); },   // röd, gul, sedan lila och rosa tillsammans
  '21b': () => { glid(MAL('21b', 71) - 0.1, 0.8, 'blomma', bp(1)); glid(MAL('21b', 72) - 0.25, 1.0, 'favorit', v3()); },   // den gula, sedan alla
  '22g': () => glid(S('22g') + 1.9, 1.6, 'rita', v3()),   // kritan ritar slottet
} : {};
for (const r of RAD) {
  let namn = ['15', '15c'].includes(r.id) ? 'hopp' : ALIAS[r.st.vy] || r.st.vy; if (namn === 'nara' && r.st.blad === 'bad') namn = 'bad-nara';   // 15c: simvarvet i helbild (QA 28/11 R1)
  if (namn === 'nara' && ['11b', '12', '12b'].includes(r.id)) namn = 'nara-glass'; if (r.id === '24d') namn = 'damm-hejda'; if (LUFT && namn === 'blommor-nara' && ['19', '19b'].includes(r.id)) namn = 'blommor-tat';
  const bp = BLADPOS[r.st.blad], g = v3(bp[0], SIDA, bp[1]), key = namn + r.st.blad;
  // introt: kameran driver lugnt runt och in mot boken redan medan den är stängd (Sanna 27/11 "slight camera movement, faster intro"),
  // en lång lugn glidning in i boken (ca 4 s), sedan står kameran och andas
  // rad 02 "Himlen är blå": kameran åker upp till himlen på orden och stannar där när kritan ritar solen, inget klipp (Sanna 28/11; förut ner mot bladet)
  if (r.id === '01a') { KAM.oppning(r.s, S('01b') + 0.6, 'bred'); glid(S('02') - 0.1, 2.6, 'himmel', g); forra = 'himmel' + r.st.blad; continue; }
  if (r.id === '01b' || r.id === '02') continue;
  // ut ur boken: kameran är ute vid slut innan pärmen faller, sedan en långsam push in mot den stängda boken (QA 28/11 F2, uppslag.js klar)
  if (r.id === '26' && UT) {   // prov ?slut=ut: pärmen slår igen, kameran sänks till bordet framför boken, grodan skuttar in och vinkar
    KAM.stangning(r.s); const V = KAM.VYER, f = V.at(-1), P = [0, 0, UTZ], mal = v3(0, 0.17, UTZ), L1 = lage(v3(0, 0.24, UTZ + 1.15), mal, P), [p0, m0] = fran3(f.till, KAM.platser[f.mot]);
    V.push({ ...f, t: r.s + SLUTET.ut, fran: f.till, till: f.till, rorelse: 'hold' }); KAM.platser.pUt = P;
    V.push({ t: r.s + UT_T.ner, mot: 'pUt', fran: lage(p0, paZ(p0, m0, UTZ), P), till: L1, fov: f.fov, mal, blur: 0.006, rorelse: 'glid' });
    V.push({ t: r.s + UT_T.landa, mot: 'pUt', fran: L1, till: skjut(L1), fov: f.fov, mal, blur: 0.006, rorelse: 'push' });
    KAM.irisVid(r.s + UT_T.iris, mal); continue; }
  if (r.id === '26') { KAM.slutet(r.s, insida); continue; }   // ut ur boken, pärmen slår igen, kameran åker upp mot medaljongen, kritirisen sluter sig (Sanna 28/11)
  // rad 22: hela uppslaget medan grodan hoppar över bladen, sedan glider kameran till sandhörnet när hon landar (QA 28/11 R6)
  if (r.id === '22') { vy(r.s, 'helhet', g); glid(r.s + 1.0, 1.4, namn, g); forra = key; continue; }
  // runda 12: rad 14 börjar vid tån, sedan den breda bilden av dammen när grodan svarar; rad 18: kameran glider in mot blommorna (2:16 "zoom in on flowers")
  if (r.id === '14') { vy(r.s, 'ta', g); glid(MAL('14', 23) + LN(23) - 0.3, 1.5, 'damm', g); forra = key; continue; }
  if (r.id === '15') { vy(r.s, 'halv', v3(BLADPOS[1][0], SIDA, BLADPOS[1][1])); glid(r.s + UPP15 - 0.1, 0.6, 'hopp', g); forra = 'hopp' + r.st.blad; continue; }   // laddar i halvbild, kameran glider ut med hoppet
  if (r.id === '18') { vy(r.s, namn, g); glid(r.s + 0.3 + LN(40) + 1.0, 2.2, 'blommor-tat', g); forra = 'blommor-tat' + r.st.blad; continue; }
  if (key !== forra) { forra = key; if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g); }
  MITT[r.id]?.();
}
vy(HOPP[1].t0 - 0.35, 'damm-hopp', v3());   // klippet 0,35 s före hoppet, så att ögat hittar grodan (QA 28/11 R4)
// lugna zoomar på nyckelögonblicken (28/11, alla fyra bokavsnitten): kameran skjuter mjukt in (k × avståndet mot målet, d s, aldrig ett ryck)
// mitt i en vy, och står sedan nästan still till nästa vy. Vyn delas vid t: först till där den är vid t, sedan in, sedan kvar.
const LAGE_E = { glid: k => 0.5 - 0.5 * Math.cos(Math.PI * k), push: k => k, settle: k => 1 - (1 - k) ** 3, hold: () => 0 };
function tryck(t, d, k) {
  const V = KAM.VYER; V.sort((a, b) => a.t - b.t);
  const i = V.findLastIndex(v => v.t <= t), v = V[i], nx = V[i + 1], slut = nx ? nx.t : DURATION; d = Math.min(d, slut - t - 0.4);
  const b = v.till ?? v.fran, e = LAGE_E[v.rorelse ?? 'glid'](k01((t - v.t) / (slut - v.t))), A = v.fran.map((a, j) => lerp(a, b[j], e));
  const C = [A[0], A[1] * k, A[4] + (A[2] - A[4]) * k, A[3], A[4]], D = [C[0] + 0.4, C[1] * 0.99, C[4] + (C[2] - C[4]) * 0.99, C[3], C[4]];
  v.till = A; const { in: _i, ut: _u, ...w } = v;
  V.splice(i + 1, 0, { ...w, t, fran: A, till: C, rorelse: 'glid' }, { ...w, t: t + d, fran: C, till: D, rorelse: 'glid' });
  if (nx?.rorelse === 'glid') { const [p0, m0] = fran3(D, KAM.platser[v.mot]), P = KAM.platser[nx.mot]; nx.fran = lage(p0, paZ(p0, m0, P[2]), P); }   // nästa glidning börjar där zoomen slutar
}
tryck(S('05') + IN05 - 0.2, 1.8, 0.85);                 // grodan har hoppat in och tittar glatt på oss: hej
tryck(S('09') + 0.45, 1.6, 0.9);                        // en glass!
tryck(S('10') + 0.2, 1.6, 0.88);                        // tack, kritan! (hon klappar)
tryck(S('12') + 0.5, 1.5, 0.88);                        // glass på näsan
tryck(UPP_SLOTT - 0.4, 1.9, 0.95);                       // puffen: ett sandslott!
tryck(S('23b') + 0.1, 1.7, 0.9);                        // ska du ta ett dopp i dammen?
const plan = KAM.plan(DURATION);

// ---- ljudet: Malin, grodan och effekterna ur rader.json, kritans ritljud som slinga, skogen lågt under allt ----
const VOL = f => /groda-/.test(f) ? 2.8 : /kvak|suck|fniss|oj-oj|hejda/.test(f) ? 1.4 : /(glitter|tindra|glimt)/.test(f) ? 0.85 : /prassel-tyg/.test(f) ? 0.9 : /(pop|swoosh|hopp-mjuk|landa-mjuk)/.test(f) ? 0.7 : /plask-[234]|grav|sand-/.test(f) ? 0.5 : 1.0;
// Jämn röst (QA 28/11): tagningarna är toppnormaliserade (−3 dBFS) och spände från −24,4 till −12,4 LUFS. Varje fil får här sin
// förstärkning i dB, så att Malin ligger på −20 LUFS (topp högst −0,5 dBFS) och grodans ljud 3 dB under henne (−23). Originalen är orörda.
// Mätt med ffmpeg ebur128 (integrerad loudness, samplingstopp) 2026-11-28; mät om om en tagning byts.
const ROST_DB = {1: -2.1, 2: -1.1, 3: -0.7, 4: -1.3, 5: -1.7, 6: -2.0, 7: 0.1, 8: -1.4, 9: 0.4, 10: -0.6, 11: -0.7, 12: -1.2, 13: -3.2, 14: 2.4, 15: -0.9, 16: 2.5, 17: -0.3, 18: -3.0, 19: -0.4, 20: -0.9, 21: 2.4, 22: 1.4, 23: -0.7, 24: -3.7, 25: 2.1, 26: 0.0, 27: -1.3, 28: -2.2, 29: -4.4, 30: -2.5, 31: 1.1, 32: -1.9, 33: -3.0, 34: 0.6, 35: -1.7, 36: 0.8, 37: -2.4, 38: -0.3, 39: -1.4, 40: -4.2, 41: -6.5, 42: -5.6, 43: -1.8, 44: -7.6, 45: -4.7, 46: -2.6, 47: -2.0, 48: -0.2, 49: 0.2, 50: -0.5, 51: 0.9, 52: -2.3, 53: 0.0, 54: -2.8, 55: -0.6, 56: -2.2, 57: -0.1, 58: -0.4, 59: 4.2, 60: 0.0, 61: 5.0, 62: -1.4, 63: 0.8, 64: 5.0,
  65: -1.0, 66: 6.3, 67: 8.5, 68: 4.1, 69: 6.7, 70: 0.0, 71: -3.3, 72: -0.8, 73: 2.1, 74: 0.5, 75: 7.9,   // tagning 6 (v4)
  76: -1.4, 77: 0.9, 78: -2.0, 79: -1.7, 80: -2.2, 81: -5.3, 82: -3.0, 83: -2.0, 84: -0.9};   // hej då 2/12: en hel v4-tagning (62-slut-hel-3), mätt med ebur128   // 64 = 61 utan "Oj då!"
// EN: Shannys filer (sommaren-i-boken-en/, 04 = 054:s "Here comes the crayon."), samma mål −20 LUFS, mätta med ebur128 2026-12-04
const ROST_DB_EN = {1: 0.2, 2: -1.9, 3: -0.3, 4: -3.6, 5: 2.4, 6: -1.5, 7: -1.3, 8: -2.9, 9: -0.5, 14: 2.5, 15: 1.5, 16: -0.3, 17: -1.7, 18: 1.3, 19: 0.5, 20: 2.0,
  21: 2.2, 22: -1.9, 23: 0.8, 24: -1.0, 25: 0.0, 26: 0.9, 27: 3.5, 28: -2.0, 32: -2.3, 33: -0.2, 34: -2.6, 35: -3.9, 36: -2.3, 40: -0.8, 41: -3.1, 42: -2.4, 43: -1.3,
  47: -1.7, 48: 0.3, 49: 1.3, 50: -0.3, 51: -0.6, 52: -0.8, 53: 0.4, 54: -0.1, 55: -2.4, 56: 1.3, 57: 0.5, 65: -2.4, 66: 0.8, 67: 0.5, 68: -2.3, 69: -0.5, 70: -0.7,
  71: 0.4, 72: -0.3, 76: -0.3, 77: 1.2, 78: -0.7, 79: -2.9, 80: -2.3, 81: 0.5, 82: -1.8, 83: -1.1, 84: 0.2};
// DE: Mamas filer (sommaren-i-boken-de/), samma mål −20 LUFS, ebur128 2026-12-13
const ROST_DB_DE = {1: -2.5, 2: -1.0, 3: -1.3, 4: -4.1, 5: 2.5, 6: -1.2, 7: 0.3, 8: -1.7, 9: 0.1, 14: -4.2, 15: -0.2, 16: -2.3, 17: -1.2, 18: -2.5, 19: 1.5, 20: -1.9, 21: -0.9, 22: 3.3, 23: -0.3, 24: -2.5, 25: 1.0, 26: -1.4, 27: -2.1, 28: -2.1, 32: -1.6, 33: -5.3, 34: -3.1, 35: -3.5, 36: -1.9, 40: -4.0, 41: -0.9, 42: -1.4, 43: -3.0, 47: -3.4, 48: -1.5, 49: 0.0, 50: -0.7, 51: -1.8, 52: -1.7, 53: -2.0, 54: 0.0, 55: -3.3, 56: -1.1, 57: 0.1, 65: -1.6, 66: -0.5, 67: -0.2, 68: -0.6, 69: 0.0, 70: -2.4, 71: 0.2, 72: 0.5, 76: 1.0, 77: -0.7, 78: -0.5, 79: 0.8, 80: -2.4, 81: -1.7, 82: -2.3, 83: -3.0, 84: 1.6};
// PL: Julias filer (sommaren-i-boken-pl/), samma mål −20 LUFS, ebur128 2026-12-24
const ROST_DB_PL = {1: -1.3, 2: 2.3, 3: 1.1, 4: 0.5, 5: -0.8, 6: 0.8, 7: 0.6, 8: -4.4, 9: 0.1, 14: -0.1, 15: -0.8, 16: -1.0, 17: 0.6, 18: -3.6, 19: -2.9, 20: 0.0, 21: 2.5, 22: 2.5, 23: -2.5, 24: 0.4, 25: 2.6, 26: -2.3, 27: -1.6, 28: -2.7, 32: -2.8, 33: -3.5, 34: 0.0, 35: -1.8, 36: -0.7, 40: -0.9, 41: 0.6, 42: -1.4, 43: -2.5, 47: 0.5, 48: -2.6, 49: 1.3, 50: -0.8, 51: -2.6, 52: 2.2, 53: 0.6, 54: -1.2, 55: -1.9, 56: -1.5, 57: -1.0, 65: -1.4, 66: -2.0, 67: 0.7, 68: -1.3, 69: -2.3, 70: 0.3, 71: 2.5, 72: 2.4, 76: -1.5, 77: -0.8, 78: 2.4, 79: -0.9, 80: -0.7, 81: -1.1, 82: -3.2, 83: -2.5, 84: -1.1};
const FIGUR_DB = {'groda-fniss-1': 0.9, 'groda-fniss-2': 2.5, 'groda-fniss-3': 2.1, 'groda-fortjust-1': -0.2, 'groda-fortjust-2': 0.5, 'groda-fortjust-3': -2.0, 'groda-hej-2': -5.6, 'groda-hejda-1': -1.5, 'groda-hejda-2': -2.0, 'groda-mysig-suck-2': -3.8, 'groda-mysig-suck-3': -2.1, 'groda-nyfiken-1': -3.9, 'groda-nyfiken-2': -2.9, 'groda-nyfiken-3': -3.4, 'groda-prat-1': 2.2, 'groda-prat-2': -0.8, 'oj-oj-1': -7.5};
// EN: grodans engelska tagningar (effekter/groda-*-en/, samma filnamn, uppslag.js LJUD_EN) är starkare: samma mål −23 LUFS, ebur128 2026-12-04
if (DE) Object.assign(FIGUR_DB, { 'groda-hej-2': -15.7, 'groda-hejda-1': -11.2, 'groda-hejda-2': -11.0 });   // tyska tagningarna; kvacken är de svenska (DE_FIL i uppslag.js)
else if (EN && !PL) Object.assign(FIGUR_DB, { 'groda-fortjust-1': -4.3, 'groda-fortjust-2': -4.5, 'groda-fortjust-3': -2.1, 'groda-hej-2': -9.3, 'groda-hejda-1': -5.2, 'groda-hejda-2': -8.0,
  'groda-nyfiken-1': -5.4, 'groda-nyfiken-3': -5.7 });
const dB = x => 10 ** (x / 20);
starta(RD, plan, bildruta, { matta: ['skogsljud/skogsljud-1', 0.3], RIT: KR.RIT,
  vol: f => { const b = f.split('/').pop(); return b in FIGUR_DB ? 2.5 * dB(FIGUR_DB[b]) : VOL(f); },
  rost: n => UPPSKATTAD && n >= 47 ? 'avsnitt/062-sommaren-i-boken/ljud/platshallare' : 'assets/ljud/roster/sommaren-i-boken',
  extra: [...[0.18, 0.36].map((k, i) => ({ t: MOLNSKUTT + k, fil: `assets/ljud/effekter/hopp-mjuk/hopp-mjuk-${1 + i}.m4a`, vol: 0.3 })),   // molnens skutt, lågt under Malin
    ...[0.5, 1.0].map((k, i) => ({ t: KLAPP + 1.0 + k, fil: `assets/ljud/effekter/klapp/klapp-${2 - i}.m4a`, vol: 1.0 })),   // riggens andra och tredje klapp
    ...[1.0, 1.5, 2.0].map((k, i) => ({ t: S('10') + KLAPP10 + k, fil: `assets/ljud/effekter/klapp/klapp-${1 + i % 2}.m4a`, vol: 0.8 }))] });   // runda 10: klappen i rad 10
// starta ger Malin 2,5 för alla filer: varje röstfil får här sin förstärkning ur ROST_DB
{ const N = new Map(RD.ROST.map(([fil], i) => [fil, i + 1]));
  for (const c of window.LJUD) { const n = /\/(roster|platshallare)\//.test(c.fil) && N.get(c.fil.split('/').pop().replace(/\.m4a$/, '')); if (n) c.vol *= dB((PL ? ROST_DB_PL : DE ? ROST_DB_DE : EN ? ROST_DB_EN : ROST_DB)[n] ?? 0); } }
