// 065 Våren i boken: uppslaget, byggt en gång. Storyboarden (scen.js) och scenen (../scener/boken/boken.js) läser samma kort,
// koordinater och vyer här, så att de inte glider isär. Det som bara finns i den ena (musens rigg, insekterna i kod, kritan och
// rörelserna i scenen; det platta muskortet och lägena per rad i storyboarden) ligger kvar där.
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, ruta, bredare, mark, kortmotor, PARM } from '/produktion/three-rum/popupbok/uppslag.js';

export const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/', RQ = '/assets/rekvisita/';
// boken lika stor som 062 runda 5 (1,3), grön pärm med den gula tulpanen i knopp
export const BOK = 1.3;
// ?prov=l luftigare uppslag (Sanna 28/11, som 062: "remove all pine trees, remove bush, make flowers smaller, all content a bit smaller"):
// inga granar och ingen buske, tre lövträd utspridda (plus trädet med boet), tulpanerna 0,30 i stället för 0,38, musen och småblommorna × 0,9
export const LUFT = (new URLSearchParams(location.search).get('prov') ?? 'l').includes('l');   // standard sedan Sanna 28/11 ("Yes, make default"); ?prov=gammal ger det gamla uppslaget
// rabatten: tre tulpaner i tre lägen på samma fot. Den hängande bilden är bredare med foten vid 0,39–0,40 av bredden (bildlista.md):
// dx flyttar den så att foten hamnar på samma punkt, höjden i samma px-skala som den stående.
export const TH = LUFT ? 0.3 : 0.38, TPOS = { rod: [-0.42, 0.0], gul: [0.0, -0.02], lila: [0.42, 0.06] }, FOTFR = { rod: 0.396, gul: 0.388, lila: 0.404 };
// de små blommorna med djuren, utspridda framför till höger (inte framför musen)
// ?insekter=tulpan|buske (Sanna 28/11 "polish flowers in spring with the bugs … a little garden or a bush with flowers", "they could also
// show on the tulips that were watered"): tulpan = fjärilen på den lila och nyckelpigan på den gulas blad, småblommorna borta;
// buske = busken med de två småblommorna tätt framför, en liten rabatt till höger. Utan parameter: som förut.
export const INSEKTER = new URLSearchParams(location.search).get('insekter') || (LUFT ? 'tulpan' : 'gammal');   // Sanna 28/11 valde tulpan ("Top row is A")
export const ROSA = INSEKTER === 'buske' ? [0.79, 0.25] : [0.9, 0.18], GULA = INSEKTER === 'buske' ? [0.95, 0.29] : [0.8, 0.5], BUSKPOS = [0.87, 0.13];
// kannan: kritans teckning i gräset till höger om musen, sedan i handen, sedan tillbaka i gräset (rad 20)
export const KANNAPOS = [0.42, 0.42], KH = 0.097;
// lövträdet med fågelboet i grenklykan (BO_OFF: boets plats på trädkortet)
// ?gren=kod|flow (Sanna 28/11 "need new tree for bird nest … maybe a branch"): trädet med boet får en gren åt höger under kronan, och boet
// sitter i grenens klyka. kod = grenen ritad på trad.png i kritYta med vit kant; flow = popupbok/bilder/trad-gren.png (Flow-edit av trad.png).
// Klykan ligger vid px (745, 648) i trad.png (896 × 1200, synligt 92–804 × 60–1142): x (745 − 448) / 1082 × 0,78, y (1142 − 648) / 1082 × 0,78.
export const GREN = new URLSearchParams(location.search).get('gren') || 'flow';   // Sanna 28/11: Flow-trädet gäller (?gren=kod eller ?gren=gammal för de andra)
export const TRADET = [-0.68, -0.24], BO_OFF = GREN === 'kod' ? v3(0.214, 0.356, 0.03) : GREN === 'flow' ? v3(0.195, 0.329, 0.03) : v3(0.05, 0.4, 0.03),
  BOPOS = [TRADET[0] + BO_OFF.x, SIDA + BO_OFF.y, TRADET[1] + BO_OFF.z];   // flow: klykan vid px (715, 685) i trad-gren.png (synligt 98–797 × 67–1136)
// musen: höjden (öronen till fötterna) och platserna, till vänster om blomman den vattnar, kannan i höger hand
export const MH = LUFT ? 0.28 : 0.26, MUSPOS = LUFT ? { start: [0.27, 0.27], rod: [-0.58, 0.07], gul: [-0.16, 0.05], lila: [0.26, 0.13], blommor: INSEKTER === 'tulpan' ? [0.64, 0.2] : [0.56, 0.28] }   // Sanna 28/11 "mouse closer to tulips": närmare i sidled och djupled
  : { start: [0.27, 0.27], rod: [-0.66, 0.22], gul: [-0.22, 0.2], lila: [0.2, 0.26], blommor: [0.56, 0.28] };

export async function byggUppslaget(scen) {
  const [STEN, GRAN, BUSKE, TRAD1, APPEL, EK, HIMMEL, KULLE_BAK, KULLE_FRAM, MOLN1, MOLN2, MOLN3, SOL, BO, ROSA_B, GULA_B] = await Promise.all([
    B + 'skogen-saker/sten.png', B + 'skogen-gron-saker/gran.png', B + 'skogen-saker/buske.png', B + 'skogen-saker/trad.png', B + 'lekplatsen-saker/appeltrad.png', RQ + 'ek/cut/ek.png',
    ...['himmel', 'kulle-bak', 'kulle-fram', 'moln-stor', 'moln-mellan', 'moln-liten', 'sol', 'fagelbo'].map(n => P + n + '.png'),
    RQ + 'blomma-rosa/cut/blomma-rosa.png', RQ + 'blommor-gula/cut/blomma-gul-1.png'].map(lad));
  const TB = {};   // tulpanerna: knopp, uppe, hanger per färg (den gula utslagna är kritans teckning ur rekvisita)
  await Promise.all(['rod', 'gul', 'lila'].flatMap(f => [['knopp', `${P}tulpan-${f}-knopp.png`], ['uppe', f === 'gul' ? `${RQ}tulpan-gul/cut/tulpan-gul.png` : `${P}tulpan-${f}.png`],
    ['hanger', `${P}tulpan-${f}-hanger.png`]].map(async ([l, src]) => { const i = await bild(src); (TB[f] ??= {})[l] = { i, map: tex(trim(i)) }; })));
  const KANNA_I = await bild(RQ + 'vattenkanna/cut/vattenkanna.png'), KANNA = tex(trim(KANNA_I));
  skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
  const { insida, satt } = await skapaBok(scen, { farg: '#4FA845', figur: TB.gul.knopp.i, doodles: true, oppna: PARM, storlek: BOK });
  // molnen och solen kastar skugga på himlen (paSkuggsida, som 062). dx i kort() flyttar bilden i sidled (den hängande tulpanens fot
  // sitter inte mitt i bilden).
  const { kort, platt, pa, KSKUGGA } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.55, 0.26], paSkuggsida: true, mjuk: true });   // Sanna 28/11 "polish shadows"
  const BAK = [kort(bredare(KULLE_BAK, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KULLE_FRAM, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47)];
  for (const k of BAK) { k.m.receiveShadow = false; }   // trädens stora mörka skuggor på kullarna bort (som 062, 064)
  pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
  // solen: högt upp till höger. ?prov=l (Sanna 28/11 feedback 2:32 "happy face on sun, bigger sun, lower sun a bit", och "another sun
  // with sun lights further away"): sjon-saker/sol-orange.png (strålarna fria från skivan), glatt ansikte i kod som 062:s sol, lite lägre; 0,5 hög som 062:s (Sanna 28/11 "bigger sun" igen)
  // bokens gemensamma sol (popupbok/bilder/sol-bok.png, Flow, gul i stället för orange; Sanna 28/11 "new sun please, polsh sun all use same sun", "more yellow sun")
  const SOLBILD = LUFT && await bild(P + 'sol-bok.png'), solMin = o => trim(solAnsikte(SOLBILD, 512, 512, 1.37, o));   // solMin: solens bild med uttryck (glad, gap, blink)
  const SOLEN = LUFT ? pa(tex(solMin()), 0.5, 0.18, 1.05) : pa(SOL, 0.24, 0.18, 1.15);
  // ?prov=l: molnen 6 mm framför solen (glider förbi framför den, ingen z-fight med den större solen), de två närmaste startar utanför den
  // Sanna 28/11 "no cloud overlap for any videos, no cloud over sun": molnen drev förr 0,01–0,012/s åt var sitt håll och gled in i varandra.
  // Nu fasta platser fria från varandra (och solen), eget djup per moln och bara en lugn gungning ±0,05, som 062.
  const MOLNEN = [[MOLN1, 0.22, -0.7, 1.0], [MOLN2, 0.16, -0.34, 1.22], [MOLN3, 0.13, 0.62, 1.08]].map(([m, h, x, y], i) => ({ m: pa(m, h, x, y, 0.016 + 0.006 * i), x, i }));
  // granarna och två lövträd ut mot kanterna; lövträdet med boet står till vänster (storyboarden)
  // runda 2 (som 062 runda 2–5, Sanna 28/11): större träd ut mot sidorna (inget träd bakom tulpanerna), en sten vid två trädfötter
  // tre lite olika träd (Flow-varianter av trad.png, Sanna 28/11 "mix up trees ... slightly different")
  // Sanna 28/11 3:49 "bigger tree in bg": trädet till höger 0,72 högt med kortare stam (260 rader ur den raka delen av stammen), så att den
  // stora kronan syns i musens halvbilder och inte bara en stam
  const [TV1, TV2H, TV3] = await Promise.all([1, 2, 3].map(i => lad(P + 'trad-var-' + i + '.png')));
  const TV2 = tex(kortStam(TV2H.image, 620, 260));
  const SKOG = LUFT ? [[-1.3, -0.42, 0.6, TV1], [0.96, -0.42, 0.72, TV2], [1.3, -0.34, 0.5, TV3],   // mellanstora: vårens kamera är låg, större träd blev stammar utan krona; framför den främre kullen (z −0,47)
    [-0.98, -0.2, 0.1, STEN], [0.8, -0.32, 0.07, STEN]].map(([x, z, h, m]) => kort(m, h, x, z)) : [[-1.0, -0.4, 0.5, GRAN], [-1.24, -0.42, 0.56, GRAN], [-1.42, -0.16, 0.44, GRAN], [-0.36, -0.42, 0.44, EK], [0.28, -0.42, 0.5, GRAN],
    [0.56, -0.36, 0.48, APPEL], [0.82, -0.38, 0.56, GRAN], [1.06, -0.42, 0.46, EK], [1.24, -0.36, 0.52, GRAN], [1.42, -0.2, 0.46, GRAN]].map(([x, z, h, m]) => kort(m, h, x, z));
  const LOVTRAD = kort(GREN === 'kod' ? await grenKod() : GREN === 'flow' ? await lad(P + 'trad-gren.png') : TRAD1, 0.78, ...TRADET);
  const BUSKE_K = INSEKTER === 'buske' ? kort(BUSKE, 0.2, ...BUSKPOS) : kort(BUSKE, 0.26, 1.06, -0.12, LUFT ? { flik: false } : {}); if (LUFT && INSEKTER !== 'buske') BUSKE_K.m.visible = false;
  // marken: vårgrönt kritark, inga prickar (Sanna 28/11: "remove the white dots from spring grass")
  platt(tex(mark('#7CCB4E', '#A2DE72', '#5DB040')), 2.26 * BOK, 0, 0.0, 1.5 * BOK, SIDA + 0.0004);
  const TULPAN = {};
  for (const f of ['rod', 'gul', 'lila']) {
    const [x, z] = TPOS[f], hb = TB[f].hanger.map, hh = TH * hb.image.height / TB[f].uppe.map.image.height, hw = hh * hb.image.width / hb.image.height;
    const knopp = kort(TB[f].knopp.map, TH, x, z), uppe = kort(TB[f].uppe.map, TH, x, z, { flik: false }), hanger = kort(hb, hh, x, z, { flik: false, dx: (0.5 - FOTFR[f]) * hw });
    TULPAN[f] = { knopp, uppe, hanger, x, z, krona: v3(x + (f === 'gul' ? 0 : 0), SIDA + TH * 0.78, z + 0.01), kronaH: v3(x + 0.33 * hw, SIDA + hh * 0.5, z + 0.01) };
  }
  // den gula ritas av kritan: kortet ligger platt bakåt från foten (bildsidan upp) tills det fälls upp (som 062:s glass)
  const GUL_R = ruta(TB.gul.knopp.i);   // kritan ritar knoppen (Sanna 28/11 0:07: "draw a flower with knopp and then slå ut")
  const ROSA_K = kort(ROSA_B, LUFT ? 0.16 : 0.18, ...ROSA), GULA_K = kort(GULA_B, LUFT ? 0.125 : 0.14, ...GULA);
  const KANNA_K = kort(KANNA, KH, ...KANNAPOS);
  const KANNA_R = ruta(KANNA_I);
  // fågelboet: följer lövträdet (scenen och storyboarden lägger det på LOVTRAD.m.localToWorld(BO_OFF))
  const BOET = kort(BO, 0.085, 0, 0, { flik: false });

  // ---- vyerna: [kamerans plats, målet, fov], g = musens plats ----
  // ?prov=l (feedback 1:51 "zoom out a bit, raise camera a bit"): lite längre bort och lite högre, likadant för alla tre tulpanerna
  const tulpanNara = (f, dx = -0.1) => () => { const [x, z] = TPOS[f], u = LUFT ? 0.03 : 0, b = LUFT ? 0.12 : 0;
    return [v3(x + dx, 0.4 + u, z + 1.0 + b), v3(x + dx, 0.2 + u, z + 0.08), 30]; };
  const VY = {
    bred: () => [v3(0, 0.7, 1.8), v3(0, 0.3, -0.2), 32],
    rabatt: () => LUFT ? [v3(0.07, 0.48, 1.3), v3(0.06, 0.21, 0.05), 30] : [v3(0.07, 0.42, 1.3), v3(0.06, 0.15, 0.05), 30],   // ?prov=l (0:07 "move camera up a bit")   // den lila hela, också när den hänger åt höger
    'rabatt-hej': () => INSEKTER === 'tulpan' ? [v3(0.15, 0.42, 1.3), v3(0.15, 0.15, 0.05), 35] : [v3(0.1, 0.42, 1.3), v3(0.1, 0.15, 0.05), 35],   // rad 26b: hela rabatten och musen vid blommorna (före gången)
    'rabatt-hel': () => [v3(0.04, 0.42, 1.38), v3(0.04, 0.2, 0.04), 32],
    // teckningen står mot kameran (uppslag.js staende()): ?prov=l framifrån och lite ovanför, tulpanen hel med luft ovanför
    'gul-rita': () => LUFT ? [v3(0.0, 0.33, 0.84), v3(0.0, 0.19, -0.02), 30] : [v3(0.02, 0.66, 0.5), v3(0.0, 0.02, -0.19), 30],
    'gul-nara': tulpanNara('gul'), 'rod-nara': tulpanNara('rod'), 'lila-nara': tulpanNara('lila', 0.18),   // musen vid den gula och kannan i handen hamnar utanför, inte halvt i kanten
    halv: g => [g.clone().add(v3(0.12, 0.24, 0.84)), g.clone().add(v3(0.08, 0.14, -0.05)), 30],
    // ?prov=l: målet närmare solen (0,68), så att den stannar i bild när kameran trycker in (rad 20b)
    'halv-sol': () => { scen.updateMatrixWorld(true); const s = SOLEN.getWorldPosition(v3()), m = v3(0.1, 0.17, 0.05).lerp(s, LUFT ? 0.68 : 0.5); return [v3(m.x, 0.52, 1.3), m, 30]; },   // solen hel, tulpanerna nedtill, musen utanför (inte halva huvudet)
    nara: g => [g.clone().add(v3(0.05, 0.2, 0.52)), g.clone().add(v3(0.03, 0.15, 0)), 30],   // musen ca 85 % av bildhöjden (062)
    kanna: () => [v3(KANNAPOS[0] - 0.07, 0.36, KANNAPOS[1] + 0.69), v3(KANNAPOS[0] - 0.07, 0.18, KANNAPOS[1] - 0.06), 30],   // lägre och närmare: kannan större, musens öron med (QA 29/11: målet 0,03 högre, 0,05 längre bort)
    uppslag: () => INSEKTER === 'tulpan' ? [v3(0.22, 0.5, 1.45), v3(0.22, 0.15, 0.2), 32] : [v3(0.55, 0.5, 1.45), v3(0.55, 0.15, 0.25), 32],   // rad 21: lila, musen och båda blommorna med djuren
    fjaril: () => INSEKTER === 'tulpan' ? [v3(0.41, 0.42, 0.74), v3(0.42, 0.25, 0.06), 26] : [v3(ROSA[0] - 0.02, 0.3, ROSA[1] + 0.5), v3(ROSA[0] - 0.02, 0.14, ROSA[1]), 26],
    nyckelpiga: () => INSEKTER === 'tulpan' ? [v3(-0.08, 0.23, 0.5), v3(-0.03, 0.13, -0.02), 24] : [v3(GULA[0] - 0.12, 0.26, GULA[1] + 0.36), v3(GULA[0] + 0.01, 0.13, GULA[1]), 20],   // snett från vänster: musen (bakom till vänster) hamnar utanför bild
    insekter: () => INSEKTER === 'tulpan' ? [v3(0.13, 0.4, 0.98), v3(0.13, 0.17, 0.02), 30] : [v3(0.86, 0.3, 0.86), v3(0.85, 0.12, 0.32), 30],   // tulpan: den gula och den lila med djuren
    trad: () => [v3(-1.03, 0.63, 0.5), v3(-0.75, 0.55, -0.2), 30],   // snett från vänster: boet större, den röda tulpanen utanför bild (QA 29/11: lite mer åt vänster, den röda stod i hörnet)
    bo: () => [v3(BOPOS[0] + 0.1, BOPOS[1] + 0.06, BOPOS[2] + 0.55), v3(...BOPOS).add(v3(0, 0.03, 0)), 26],
    // QA 29/11 (fynd 11): närbilderna på boet lite underifrån, så att himlen och kronan blir bakgrund (förut kullarnas vita kanter som band bakom boet)
    'bo-nara': () => [v3(BOPOS[0] + 0.04, BOPOS[1] - 0.04, BOPOS[2] + 0.34), v3(...BOPOS).add(v3(0, 0.05, 0)), 22],
    'bo-ungar': () => [v3(BOPOS[0] + 0.02, BOPOS[1] - 0.03, BOPOS[2] + 0.36), v3(...BOPOS).add(v3(0.004, 0.06, 0)), 23],   // äggen kläcks: ungarna och mamman på kanten hela i bild
    hejda: g => [g.clone().add(v3(-0.06, 0.28, 0.8)), g.clone().add(v3(-0.02, 0.15, -0.1)), 32],   // närmare, så att vinkningen syns
    slut: () => [v3(0, 2.55, 4.05), v3(0, 0.12, -0.12), 32],   // hela den stängda boken, centrerad (bordets höjd)
  };
  return { insida, satt, kort, platt, pa, TB, KANNA_I, KANNA, BAK, SOLEN, MOLNEN, SKOG, LOVTRAD, BUSKE_K, TULPAN, GUL_R, KSKUGGA, ROSA_K, GULA_K, KANNA_K, KANNA_R, BOET, BO, solMin, VY };
}

// solens ansikte (062 scener/boken/boken.js SOL_C, skivans r ca 250 px; k skalar till en annan skiva): ögon med glans, rosiga kinder, leende.
// sol-orange.png: skivan i (511, 512), r ca 340 px (k 1,36)
// o (Sanna 28/11 0:47 "add more expression/personality, happy face or wink eye"): glad 0–1 (kinderna upp och rödare, större leende), gap 0–1
// (öppen mun), blink [v, h] 0–1 (1 = ögat stängt i en glad båge)
function solAnsikte(i, cx, cy, k, { glad = 0, gap = 0, blink = [0, 0], titt = [0, 0] } = {}) {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.translate(cx, cy); x.scale(k, k); x.translate(-433, -434); cx = 433; cy = 434;
  x.lineCap = x.lineJoin = 'round';
  x.fillStyle = `rgba(236,92,96,${0.5 + 0.2 * glad})`; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50 - 8 * glad, 42 + 6 * glad, 28 + 4 * glad, 0, 0, 7); x.fill(); }
  [-1, 1].forEach((s, j) => { const b = blink[j], ex = cx + s * 78 + titt[0], ey = cy - 30 + titt[1];
    if (b > 0.5) { const w = 27 + 3 * b, k = 44 * (b - 0.5); x.strokeStyle = '#3A2414'; x.lineWidth = 15; x.beginPath(); x.moveTo(ex - w, ey + 8 + k * 0.4); x.quadraticCurveTo(ex, ey + 8 - k * 1.8, ex + w, ey + 8 + k * 0.4); x.stroke(); return; }   // från ett streck till en glad båge (Sanna 30/11)
    x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(ex, ey + 16 * b, 24 + 3 * glad, (32 + 3 * glad) * (1 - 1.5 * b), 0, 0, 7); x.fill();
    x.fillStyle = '#FFF'; if (b < 0.3) { x.beginPath(); x.arc(ex + 8, ey - 12, 9 + 2 * glad, 0, 7); x.fill(); } });
  // munnen: leendet växer, gap öppnar den nedåt (halvmåne med tunga)
  const mr = 62 + 16 * glad, v0 = 0.22 - 0.07 * glad;
  if (gap > 0.03) { const mx = mr * Math.cos(v0 * Math.PI), my = cy + 22 + mr * Math.sin(v0 * Math.PI) - 8 * gap, dj = 30 + 46 * gap, m = new Path2D(`M${cx - mx} ${my}Q${cx} ${my + 14} ${cx + mx} ${my}Q${cx + mx * 0.85} ${my + dj} ${cx} ${my + dj}Q${cx - mx * 0.85} ${my + dj} ${cx - mx} ${my}Z`); x.save();
    x.fillStyle = '#7A2A1C'; x.fill(m); x.clip(m); x.fillStyle = '#F0807A'; x.beginPath(); x.ellipse(cx, my + dj + 6, mx * 0.62, dj * 0.5, 0, 0, 7); x.fill(); x.restore();
    x.strokeStyle = '#3A2414'; x.lineWidth = 12; x.stroke(m); }
  else { x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, mr, v0 * Math.PI, (1 - v0) * Math.PI); x.stroke(); }
  return c;
}

// ett träd med kortare stam: allt under rad y0 trycks ihop n rader (ingen skarv)
function kortStam(i, y0, n) {
  const c = duk(i.width, i.height - n), x = c.getContext('2d');
  x.drawImage(i, 0, 0, i.width, y0, 0, 0, i.width, y0); x.drawImage(i, 0, y0, i.width, i.height - y0, 0, y0, i.width, i.height - y0 - n);
  return c;
}

// grenen i kod: en avsmalnande gren ut från stammens högra sida under kronan, med en liten klyka i änden, i samma bruna krita som stammen
// och med vit klistermärkeskant. Trädet ritas ovanpå, så att stammen täcker grenens rot.
async function grenKod() {
  const tr = await bild(B + 'skogen-saker/trad.png'), W = tr.width, H = tr.height, c = duk(W, H), x = c.getContext('2d');
  const gren = () => { x.beginPath(); x.moveTo(555, 698); x.quadraticCurveTo(650, 668, 748, 640); x.lineTo(758, 664); x.quadraticCurveTo(660, 712, 555, 772); x.closePath(); };
  const kvistar = [[[728, 648], [714, 604]], [[754, 646], [790, 606]]];
  const kv = w => { x.lineCap = 'round'; x.lineWidth = w; for (const [[a, b], [d, e]] of kvistar) { x.beginPath(); x.moveTo(a, b); x.lineTo(d, e); x.stroke(); } };
  x.fillStyle = x.strokeStyle = '#FFFDF6'; gren(); x.lineWidth = 26; x.lineJoin = 'round'; x.stroke(); x.fill(); kv(18 + 26);
  const k = duk(W, H); kritYta(k.getContext('2d'), W, H, '#A06A3E', '#B98252', '#7E5230');
  const m = duk(W, H), mx = m.getContext('2d'); mx.fillStyle = mx.strokeStyle = '#000';
  mx.beginPath(); mx.moveTo(555, 698); mx.quadraticCurveTo(650, 668, 748, 640); mx.lineTo(758, 664); mx.quadraticCurveTo(660, 712, 555, 772); mx.closePath(); mx.fill();
  mx.lineCap = 'round'; mx.lineWidth = 18; for (const [[a, b], [d, e]] of kvistar) { mx.beginPath(); mx.moveTo(a, b); mx.lineTo(d, e); mx.stroke(); }
  mx.globalCompositeOperation = 'source-in'; mx.drawImage(k, 0, 0);
  x.drawImage(m, 0, 0); x.drawImage(tr, 0, 0);
  return tex(trim(c));
}
