// dino-docka.js – pappersdockan av den rosa långhalsen (Sannas lager i lager2/), delad av rigg.html, poser.html och avsnitten.
// Laddas som vanligt skript (file:// tillåter inte moduler): <script src="dino-docka.js"></script>, sedan
//   const d = await DinoDocka.ladda('mapp/');      // lagren kropp/huvud/svans/ben-*.png
//   const st = DinoDocka.pose('sitta', t);          // läge vid tiden t (s) i en rörelse, eller DinoDocka.POSER.sitta (still)
//   const st2 = DinoDocka.blanda(a, b, k);          // blandning 0–1 mellan två lägen (alla tal blandas linjärt)
//   const info = d.rita(ctx, st);                   // ritar i lagrens koordinater (1344×756); skala ctx själv
//   d.rita(ctx, st, { t })                         // t = tid (s) för uttryckens små rörelser; st.uttryck = lugn kawaii glad ledsen radd forvanad imponerad
//   info.mun = [x, y], info.munVinkel (rad), info.fot = marklinjens x-mitt – för saker i munnen och skuggan.
// Lagren: kropp (kropp+hals), huvud (tomt ansikte), svans, ben-bort-fram, ben-nara-fram, ben-nara-bak; bortre bakbenet och ansiktet ritas i kod.
// Halsen böjs i kod: den skärs i tunna remsor ovanför HALS.bas som läggs längs en båge (hals > 0 = framåt/nedåt, halsForm: 1 = jämn båge,
// högre = böjen samlas mot huvudet). halsKort (px) skjuter in huvudet längs halsen,
// som benen glider in bakom magen: halsens topp är gömd under huvudet, så halsen blir kortare utan att något syns. Remsorna vrids kring halsens bakkant (sx), så att ryggsidan aldrig glipar; kroppen behåller 4 px (kx) under remsornas bakkant.
// Kroppen ritas hel upp till HALS.klipp, så remsorna mellan bas och klipp har kropp under sig och inga glipor syns.
// Marken: benen med p = 1 står på marken (glider upp/ner bakom magen, längden räknas fram), och ingen del får gå under sin marklinje
// (hela figuren lyfts då). Så går inget genom marken, hur poserna än blandas.
// Fötterna ligger plant: ett ben som står (p = 1) skjuvas i stället för att vridas, så sulan är alltid vågrät; bara fria ben (p = 0) vrids.
// d.fotkoll(st) ger sulans lutning och glapp mot marken per stående ben (kontroll.mjs går igenom alla rörelser och figurer).
// Familjen: DinoDocka.ladda(mapp, DinoDocka.FAMILJ.mamma) ger samma docka med egen färg och form (se FAMILJ nedan):
//   farg { hue, hue2, matt, matt2, ljus, ljus2 } färgar om det rosa (hue2 = taggar, prickar och kontur), magen står kvar;
//   huvud [sx, sy], hals (längd), kropp (tjocklek), ben (px längre), svans [sx, sy], oga (storlek), fransar, kind (alltid lite rosig);
//   lager: 'mapp/' med egna lager ur Flow (kropp.png, huvud.png …, samma 1344×756 och samma passning som hjältens); de som saknas tas
//   från hjälten och färgas om. Ett eget lager nollar kodens formtal för sin del (bilden bär formen); egen: { … } lägger tillbaka tal.
//   familj.html?flow laddar figurer/<id>/ för mamma och syskonen, utan ?flow visas kodvarianterna (platshållare tills Flow-lagren är valda).
//   Finns lager/matt.json (figurer/klipp.py) gäller figurens egna mått: ansiktet, halsen, svans- och benfästena (geo nedan).
(function () {
const HULL = {"kropp":[[457,429],[592,250],[769,354],[856,437],[875,498],[874,523],[868,540],[846,564],[824,580],[813,587],[780,600],[753,607],[734,611],[708,614],[651,615],[627,613],[592,607],[555,595],[540,587],[518,573],[497,553],[477,525],[469,507],[464,490],[458,456]],"huvud":[[591,131],[610,198],[611,211],[589,287],[531,308],[501,315],[477,316],[441,314],[421,311],[391,301],[373,291],[363,282],[350,265],[345,254],[341,234],[342,218],[346,205],[390,145],[405,127],[410,123],[426,112],[443,105],[524,79],[539,86]],"svans":[[476,523],[578,393],[579,392],[627,362],[693,343],[699,344],[767,360],[994,441],[1002,448],[1002,459],[998,470],[992,480],[987,488],[977,501],[962,516],[943,533],[938,537],[913,553],[899,560],[873,570],[859,575],[856,576],[754,603],[726,610],[721,611],[710,613],[701,614],[685,615],[656,615],[638,614],[626,613],[607,610],[601,609],[597,608],[579,603],[564,598],[543,589],[537,586],[531,582],[512,568],[500,556],[494,549],[487,540]],"ben-bort-fram":[[487,634],[492,529],[496,514],[497,512],[500,507],[507,498],[512,495],[522,490],[527,488],[534,488],[539,489],[548,491],[554,495],[559,499],[564,504],[572,519],[574,523],[576,531],[577,537],[577,563],[568,622],[565,639],[562,645],[559,650],[557,651],[550,654],[544,656],[533,657],[519,657],[509,656],[501,654],[493,649],[492,648],[490,644],[488,639]],"ben-nara-fram":[[572,652],[573,546],[574,535],[578,523],[582,515],[591,506],[603,500],[611,498],[618,498],[631,500],[634,501],[639,504],[652,517],[657,527],[660,537],[662,554],[663,570],[663,612],[662,623],[661,631],[659,645],[656,655],[652,662],[649,667],[644,670],[636,673],[621,676],[600,676],[587,673],[581,670],[576,666],[575,665],[573,660],[572,655]],"ben-nara-bak":[[735,579],[735,558],[737,541],[738,537],[741,529],[745,519],[761,498],[763,496],[775,488],[779,486],[792,483],[799,483],[805,484],[821,493],[828,500],[831,504],[834,510],[836,515],[838,521],[839,529],[840,539],[833,635],[832,642],[829,650],[827,655],[824,658],[810,665],[803,667],[793,669],[772,669],[755,664],[753,663],[747,658],[745,650]]};
const HALSKANT = [[250,459,595],[260,460,600],[270,460,601],[280,461,597],[290,462,585],[300,462,576],[310,462,585],[320,463,588],[330,463,586],[340,462,578],[350,462,572],[360,462,589],[370,462,591],[380,461,589],[390,460,605],[400,459,605],[410,458,605]];
const MAGE = [[457,436],[465,490],[473,511],[481,525],[489,537],[497,547],[505,555],[513,562],[521,569],[529,575],[537,579],[545,584],[553,588],[561,591],[569,594],[577,596],[585,599],[593,601],[601,603],[609,604],[617,606],[625,607],[633,607],[641,608],[649,608],[657,609],[665,609],[673,609],[681,609],[689,609],[697,609],[705,608],[713,607],[721,607],[729,606],[737,604],[745,603],[753,601],[761,599],[769,597],[777,595],[785,592],[793,589],[801,586],[809,582],[817,578],[825,574],[833,569],[841,564],[849,557],[857,549],[865,539],[873,522]];   // kroppens underkant (6 px in), för benens klippning
const PI = Math.PI, rad = d => d * PI / 180, W = 1344, H = 756, TAK = 400;
const kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, t) => { t = kl((t - a) / (b - a)); return t * t * (3 - 2 * t); };
const puls = (t, a, b, in_ = 0.35, ut = 0.35) => ss(a, a + in_, t) * (1 - ss(b - ut, b, t));
// ben: vridpunkt gömd bakom magen, len = till sulan, fas i gången, mark = sulans marklinje (bortre benen står längre in i bilden)
const BEN = {
  BF: { lager: 'ben-bort-fram', v: [532, 560], len: 96, fas: 0.5, mark: 657 },
  BB: { kopia: { bild: 'ben-bort-fram', fran: [532, 560], s: 0.88 }, v: [721, 566], len: 83, fas: 0.0, mark: 651 },   // ben-bort-fram skalat 0,88 och mörkare (som rigg.html)
  NF: { lager: 'ben-nara-fram', v: [617, 560], len: 115, fas: 0.0, mark: 676 },
  NB: { lager: 'ben-nara-bak', v: [787, 560], len: 108, fas: 0.5, mark: 669 } };
const KMIN = -60, KMAX = 100;   // KMAX: helt gömt (klippningen under magen tar det som skulle sticka upp över ryggen)   // hur långt ett ben kan glida ner (toppen syns aldrig under magen) och upp (helt gömt)
// sittande lår (kroppens bild): mitt, radier, vinkel; fotTopp = där foten skärs i benlagret (under låret)
const LAR0 = { x: 800, y: 518, rx: 80, ry: 62, v: -24, bage: [125, 350], yta: [752, 495, 80, 120], fot: { fram: 140, bak: 0, h: 50 } };
// svansens synliga del (bakom BAKOM-linjen); den gömda roten under magen får inte lyfta figuren ur marken
// svansen skjuts in lite under kroppens bakkant: lagrets underkant tonar ut precis vid magen, så annars syns en glipa utan kontur
const SVANSIN = [-6, -10];
const SVANSSYNS = HULL.svans.filter(([x]) => x >= 836);
for (const k in BEN) if (BEN[k].lager) BEN[k].hull = HULL[BEN[k].lager];
{ const k = BEN.BB.kopia; BEN.BB.hull = HULL[k.bild].map(([x, y]) => [BEN.BB.v[0] + (x - k.fran[0]) * k.s, BEN.BB.v[1] + (y - k.fran[1]) * k.s]); }
for (const k in BEN) BEN[k].sula = Math.max(...BEN[k].hull.map(p => p[1])) - BEN[k].v[1];   // vridpunkten till sulans lägsta punkt: så långt ner når ett stående ben
const MARK = { kropp: 670, hals: 672, huvud: 674, svans: 668 };
const SVANS = [846, 572], HUVUD = [505, 300], HALS0 = { bas: 480, klipp: 420, topp: 248, bojTopp: 300, x0: 430, x1: 606, sx: 606, kx: 602, steg: 2 };
const HALS = HALS0, OGA = [[401, 175, 10, 14.5], [497, 198, 13, 18]], NOS = [[366, 214], [384, 218]], MUN = [[378, 256], [404, 270], [432, 258]], MUNP = [404, 266];
const T0 = 0.95, BETA = 0.6;
// ---- form och färg per figur ----
const ROSA = 353, HOFT = 560;   // det rosa lagrets nyans; höftlinjen som kroppens tjocklek skalas kring (benens vridpunkter ligger där)
const FORM0 = { huvud: [1, 1], hals: 1, kropp: 1, ben: 0, svans: [1, 1], oga: 1, fransar: 0, kind: 0, farg: null, lager: null };
// Familjen i DA-1 (Sanna 2026-12-19: två syskon lika stora som hjälten, olika färg och form; mamma vuxnare, samma rigg).
// k = storlek i scenen mot lagren (hjälten 0,5), stegL/tempo = gången (alla går lika fort, mamma med långa lugna steg).
const FAMILJ = {
  dinon:  { k: 0.50, stegL: 34, mjukSvans: 40 },
  // syskon 1, den runda gula: stort runt huvud, kort hals, tjock kropp, kort svans, rosiga kinder
  syskon1: { k: 0.50, stegL: 30, halsBoj: 0.4, utanTander: true, utanKind: true,   // inga tänder och inga kinder (Sanna 19/12)
    lar: { x: 792, y: 512, rx: 70, ry: 56, bage: [165, 305], kontur: 'rgb(196,128,52)', glans: '255,244,200', skugga: '175,105,35' }, huvud: [1.1, 1.1], hals: 0.72, kropp: 1.2, ben: -6, svans: [0.84, 1.1], oga: 1.08, kind: 0.8,
    farg: { hue: 44, hue2: 24, matt: 1.1, matt2: 1.25, ljus: -0.1, ljus2: 0.12, mage: { hue: 46, matt: 0.8, ljus: 0.05 } } },
  // syskon 2, den långa blå: avlångt lägre huvud, lång hals, smal kropp, längre ben och lång smal svans
  syskon2: { k: 0.50, stegL: 38, mjukSvans: 40, mjukMage: [852, 558, 24], huvud: [1.08, 0.87], hals: 1.28, kropp: 0.8, ben: 16, svans: [1.3, 0.8], oga: 0.94, kind: 0.5, tand: 1.35, tandIsar: 1.5, ligga: { hals: 85, halsKort: 100, huvud: 90, kNF: KMAX, aNF: 0 }, kindFarg: [255, 128, 118, 0.8], lar: { x: 760, y: 534, rx: 58, ry: 40, v: -14, ton: true, hel: true, fot: { fram: 135, bak: 14, h: 46, r: [0.55, 0.5, 0.2, 0.5] } },
    farg: { hue: 190, hue2: 205, matt: 0.72, matt2: 0.9, ljus: -0.04, ljus2: 0, mage: { hue: 48, matt: 0.6, ljus: 0.05 } } },
  // mamma: 1,6 gånger hjälten, litet avlångt huvud på lång hals, långa ben, lång svans, ögonfransar
  mamma:  { k: 0.80, stegL: 40, huvud: [0.8, 0.74], hals: 1.32, kropp: 0.95, ben: 26, svans: [1.25, 0.95], oga: 1.1, fransar: 1, utanKind: true,   // inga rosa kinder på mamma, inte heller när hon skrattar (Sanna 19/12)
    lar: { x: 866, y: 526, rx: 84, ry: 64, fot: { fram: 128, bak: -40, h: 44 } },   // sittande lår på hennes bakhöft (benfästet NB 861), inte hjältens (800, 518) mitt på magen; y 552 låg under magen som ett ägg på marken (19/12)
    svansFlytt: [-8, -34], svansVrid: -7, svansLang: [1.6, 0.92],   // lång, smal svans som en diplodocus (Sanna 19/12)   // svansen högre upp på den rundade bakdelen och lite uppåt (Sanna 19/12: "tail should go up a bit")
    // svansen i kod som en diplodocus (Sanna 19/12: "create new longer tail in code", "study species dino tail and mimic"): bred rot som fortsätter höften,
    // ryggens linje rakt bakåt, nästan vågrät (släpar inte), smalnar långsamt till en tunn piskspets, en rad små taggar som krymper bakåt
    svansKod: { rot: [935, 526], L: 640, bred: 72, spets: 4, form: 1.6, vinkel: [12, -1, -24], mage: 0, skarv: 34, mjukKant: 10,
      tagg: { fran: 30, till: 0.62, steg: 30, bas: 26, hojd: 15 } },
    tassarFram: { a: 0, k: 65 },
    bojUtanKropp: { k: 0.6, hals: 30, huvud: 12, form: 1.0 },
    gangFram: true,   // gången framåt (Sanna 19/12: "look like walking backwards")
    tanderOppen: true,   // tänder bara i öppen mun, större då (Sanna 19/12)
    halsMjuk: { k: 1.3, form: 1.05, bias: 30, svaj: 4 },   // "make neck more bendy" (Sanna 19/12); bias: halsen snett framåt-uppåt som en apatosaurus
    halsLang: { y: 322, P: 55, n: 4 },   // mycket lång hals som en diplodocus (Sanna 19/12): halsbågen 4 × 55 px längre
    // halsen i kod, en egen del skild från kroppen (Sanna 19/12: "can neck be code … separated from body"); klipp = kroppsbildens hals bort, axeltaggen (350–396) ligger kvar på kroppen
    halsKod: { F: 448, S: [455, 491], Bk: 558, R: 0.8, bred: { fram: 70, bak: 74, langd: 230 }, mjukKant: 12, rensa: true, magSvep: [115, 210], magTona: [[0, 1], [0.4, 1], [0.75, 0.45], [1, 0.12]], magMjuk: 8, prickFran: 120, magBro: [[505, 380], [548, 445], [612, 506], [690, 548], [760, 570], [760, 592], [640, 582], [540, 548], [480, 484], [468, 400]],   // ljus bro över bröstet från halsens magrand ner i kroppens ljusa mage (Sanna 19/12: "connect white part from neck with belly")   // magranden tonas ut uppåt, mjuk kant, prickarna börjar högre upp (Sanna 19/12)   // magranden böjer bakåt nertill och går över i kroppens ljusa mage (Sanna 19/12)
      klipp: [], klippForm: [[300, 322], [516, 322], [520, 326], [509, 330], [494, 340], [484, 350], [479, 360], [475, 370], [471, 380], [469, 390], [466, 400], [463, 410], [461, 420], [458, 430], [300, 430]],   // klippForm: bröstets kant (y 300–430) skalas av upp till 11 px, mjukt i ändarna, där den stack ut framför halsen (dubbel kontur, Sanna 19/12 "polish mom chest")
        // kroppen saknar hals (kropp-utan-hals.py), inga rektanglar; halsbasen 10 px bredare fram (bred.fram 70) täcker bröstets kant nertill
      fyll: 'rgb(189,147,205)', mage: 'rgb(242,222,221)', skugga: 'rgba(110,62,140,0.22)', dx: 58, dy: 14, huvudDx: 22, skarv: null,   // ingen bred toning; basen vidgas i ett mjukt S in i bröstet och ryggen (bred) och får en smal mjuk kant (mjukKant) (Sanna 19/12: "smoother, less blurry")   // huvudet lite bakåt på halsen så att huvudets taggar fortsätter halsens rad (Sanna 19/12)
        // färger ur kropp-utan-hals-sanna.jpg
      rand: 'rgb(104,64,118)', taggFarg: 'rgb(133,88,154)', tagg: { forst: 70, steg: 31, bas: 14, hojd: 17 } },
    farg: { hue: 276, hue2: 268, matt: 0.6, matt2: 0.75, ljus: 0.02, ljus2: -0.04 } } };
const vinkel = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
function rgb2hsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l]; }
function hsl2rgb(h, s, l) { h = ((h % 360) + 360) % 360 / 360; if (!s) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255]; }
// det rosa (nyans nära ROSA) vrids till figurens nyans; mörka rosa (taggar, prickar, kontur) får hue2. Magen och tårna (krämvita, nyans ~20–30°) står kvar.
function tonFn(f) {
  if (!f) return (r, g, b) => [r, g, b];
  const { hue = ROSA, hue2 = hue, matt = 1, matt2 = matt, ljus = 0, ljus2 = ljus, mage = null } = f, dh = v => ((v - ROSA + 540) % 360) - 180;
  const lyfta = (l, lj) => kl(lj > 0 ? l + lj * (1 - l) : l + lj * l, 0, 0.97);
  return (r, g, b) => { const [h, s, l] = rgb2hsl(r, g, b), w = 1 - ss(12, 24, vinkel(h, ROSA));
    // magen och tånaglarna (krämvita, nyans kring 22°): mage { hue, matt, ljus } ger dem en egen ton, annars står de kvar
    const kram = mage && vinkel(h, 22) < 30 ? hsl2rgb(mage.hue ?? h, Math.min(1, s * (mage.matt ?? 1)), lyfta(l, mage.ljus ?? 0)) : [r, g, b];
    if (w <= 0) return kram;
    const d = 1 - ss(0.56, 0.70, l), m = matt + (matt2 - matt) * d;
    const ny = hsl2rgb(h + dh(hue) + (dh(hue2) - dh(hue)) * d, Math.min(1, s * m), lyfta(l, ljus + (ljus2 - ljus) * d));
    return [0, 1, 2].map(i => ny[i] * w + kram[i] * (1 - w)); }; }
const rgbTxt = (ton, r, g, b, a) => { const [x, y, z] = ton(r, g, b).map(Math.round); return a == null ? `rgb(${x},${y},${z})` : `rgba(${x},${y},${z},${a})`; };
// Uttryck (samma som rigg.html): st.uttryck = lugn kawaii glad ledsen radd forvanad imponerad; ögon, bryn och mun i kod.
const UTTRYCK = {
  lugn:      { oga: 'rund',    sk: 1.00, bryn: null,             mun: 'smil' },
  kawaii:    { oga: 'kawaii',  sk: 1.38, bryn: null,             mun: 'litet-smil' },
  glad:      { oga: 'glad',    sk: 1.00, bryn: [-6, 2],          mun: 'skratt' },
  ledsen:    { oga: 'ledsen',  sk: 1.22, bryn: [26, 4],          mun: 'ledsen' },
  radd:      { oga: 'radd',    sk: 1.18, bryn: [22, 8],          mun: 'vagig' },
  forvanad:  { oga: 'rund',    sk: 1.28, bryn: [-4, 14],         mun: 'o' },
  imponerad: { oga: 'stjarna', sk: 1.36, bryn: [-8, 10],         mun: 'wow' },
  // fler uttryck (mamma, Sanna 19/12: "need more face expressions"); nya namn, de gamla är orörda. oga kan vara [vänster, höger].
  varm:      { oga: 'halv',    sk: 1.05, bryn: null,             mun: 'smil' },
  orolig:    { oga: 'rund',    sk: 1.12, bryn: [20, 6],          mun: 'liten-ledsen' },
  blinka:    { oga: ['glad', 'rund'], sk: 1.05, bryn: null,      mun: 'skratt' },
  pussa:     { oga: 'glad',    sk: 1.00, bryn: null,             mun: 'puss' },
  somnig:    { oga: 'somnig',  sk: 1.00, bryn: null,             mun: 'litet-smil' },
  stolt:     { oga: 'halv',    sk: 1.00, bryn: [4, 12],          mun: 'litet-smil' } };   // bryn [-10, 6] lutade inåt och såg arg ut (19/12)
const MORK = 'rgb(55,30,34)', LINJE = 'rgb(110,40,55)', MUNFARG = 'rgb(120,38,58)', TUNGA = 'rgb(238,120,138)';
const stjarna = function(c, x, y, r) { c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4 - PI / 2, rr = i % 2 ? r * 0.32 : r; c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } c.closePath(); c.fill(); }
const oga = function(c, x, y, rx, ry, u, inre, t) {
  c.lineCap = 'round'; c.lineJoin = 'round';
  if (u.oga === 'glad') { c.strokeStyle = MORK; c.lineWidth = 4.2; c.beginPath(); c.moveTo(x - rx * 1.1, y + 3); c.quadraticCurveTo(x, y - ry * 1.1, x + rx * 1.1, y + 3); c.stroke(); return; }
  if (u.oga === 'radd') {   // vitt öga med liten darrande pupill
    c.fillStyle = '#fffaf8'; c.strokeStyle = MORK; c.lineWidth = 2.6; c.beginPath(); c.ellipse(x, y, rx * 1.05, ry, 0, 0, 2 * PI); c.fill(); c.stroke();
    const d = Math.sin(t * 40) * 0.8; c.fillStyle = MORK; c.beginPath(); c.ellipse(x - rx * 0.15 + d, y + ry * 0.12, rx * 0.42, ry * 0.42, 0, 0, 2 * PI); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x - rx * 0.02 + d, y - ry * 0.05, rx * 0.13, 0, 2 * PI); c.fill(); return; }
  if (u.oga === 'halv' || u.oga === 'somnig') {   // ögonlocket över övre delen, med en mjuk lockkant
    // halv (varm, stolt): locket välvt som ett leende öga (∩), så det ser nöjt ut; en rak kant såg sur ut (19/12).
    // somnig: tyngre lock, kanten hänger lite i mitten (∪-böj), mjukt dåsig i stället för arg.
    const halv = u.oga === 'halv', ly = y - ry * (halv ? 0.05 : -0.3), bo = halv ? -ry * 0.55 : ry * 0.4;
    const kant = c2 => { c2.moveTo(x - rx * 1.15, ly + (halv ? ry * 0.12 : 0)); c2.quadraticCurveTo(x, ly + bo, x + rx * 1.15, ly + (halv ? ry * 0.12 : 0)); };
    c.save(); c.beginPath(); kant(c); c.lineTo(x + rx * 2, y + ry * 2); c.lineTo(x - rx * 2, y + ry * 2); c.closePath(); c.clip();
    c.fillStyle = MORK; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 2 * PI); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + rx * 0.2, y + ry * 0.3, rx * 0.2, 0, 2 * PI); c.fill(); c.restore();
    c.strokeStyle = MORK; c.lineWidth = 3.6; c.beginPath(); kant(c); c.stroke(); return; }
  c.fillStyle = MORK; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 2 * PI); c.fill();
  if (u.oga === 'kawaii' || u.oga === 'stjarna') {   // blank, stora glansfläckar, ljusare botten
    const g = c.createLinearGradient(0, y - ry, 0, y + ry); g.addColorStop(0.45, 'rgba(120,60,80,0)'); g.addColorStop(1, 'rgba(235,140,170,0.75)');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 2 * PI); c.fill();
    c.fillStyle = '#fff';
    if (u.oga === 'stjarna') { stjarna(c, x + rx * 0.05, y - ry * 0.12, rx * (0.62 + 0.06 * Math.sin(t * 9))); c.beginPath(); c.arc(x - rx * 0.4, y + ry * 0.45, rx * 0.14, 0, 2 * PI); c.fill(); }
    else { c.beginPath(); c.ellipse(x + rx * 0.28, y - ry * 0.36, rx * 0.4, ry * 0.3, -0.3, 0, 2 * PI); c.fill(); c.beginPath(); c.arc(x - rx * 0.32, y + ry * 0.38, rx * 0.17, 0, 2 * PI); c.fill(); c.beginPath(); c.arc(x + rx * 0.42, y + ry * 0.18, rx * 0.08, 0, 2 * PI); c.fill(); }
    return; }
  c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x + rx * 0.3, y - ry * 0.4, rx * 0.32, ry * 0.26, 0, 0, 2 * PI); c.fill();
  c.beginPath(); c.arc(x - rx * 0.25, y + ry * 0.3, rx * 0.13, 0, 2 * PI); c.fill();
  if (u.oga === 'ledsen') {   // blanka, fuktiga ögon: stor tår-glans nertill och en liten tår i yttre ögonvrån
    c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.ellipse(x, y + ry * 0.58, rx * 0.66, ry * 0.24, 0, 0, 2 * PI); c.fill();
    const tx = x - inre * rx * 0.9, ty = y + ry * 0.85 + ((t * 0.6) % 1) * 6; c.fillStyle = 'rgba(170,220,245,0.95)'; c.strokeStyle = 'rgba(90,150,190,0.8)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(tx, ty - 7); c.quadraticCurveTo(tx + 5, ty + 2, tx, ty + 5); c.quadraticCurveTo(tx - 5, ty + 2, tx, ty - 7); c.fill(); c.stroke(); }
}

const NOLL = { x: 0, y: 0, rot: 0, pivX: 787, pivY: 560, lyft: 0, hals: 0, huvud: 0, svans: 0, sjunk: 0,
  gang: 0, tempo: 1 / T0, fas: 0, stegL: 34, stegH: 9,
  aNF: 0, aNB: 0, aBF: 0, aBB: 0, kNF: 0, kNB: 0, kBF: 0, kBB: 0, pNF: 1, pNB: 1, pBF: 1, pBB: 1,
  halsForm: 1.5, halsKort: 0, vik: 0, hsk: 1, blund: 0, glad: 0, rop: 0, mun: 0, skratt: 0, titt: 0, tittY: 0, kind: 0, vrid: 0,
  ansX: 0, ansSk: 1, huvSpeg: 0 };   // huvudvridning (tittaKamera, tittaBakat): ansiktet glider (px) och trycks ihop i x; huvSpeg > 0,5 = huvudet spegelvänt kring x 500 (tittar bakåt)
const L = s => ({ ...NOLL, ...s });
const blanda = (a, b, k) => { const o = {}; for (const n in NOLL) o[n] = (a[n] ?? NOLL[n]) * (1 - k) + (b[n] ?? NOLL[n]) * k;
  o.uttryck = k < 0.5 ? a.uttryck : b.uttryck; o.t = b.t ?? a.t; return o; };   // uttrycket (text) byts mitt i blandningen
// stilla poser (blanda dem, eller använd rörelserna nedan som lägger tid ovanpå)
const POSER = {
  sta: L({}),
  // reser sig på bakbenen: kroppen vrids bakåt kring bakhöften, bakbenen står lodrätt, frambenen hänger fritt, svansen stöder
  tvaBen: L({ rot: 34, pivX: 790, pivY: 575, svans: -8, hals: -12, huvud: -4, pNF: 0, pBF: 0, aNF: 40, aBF: 48, kNF: -45, kBF: -40 }),
  // sitter: baken på marken, närmre bakbenet vikt framåt ovanpå kroppen (låret på sidan, tårna fram under magen), frambenen raka, svansen längs marken
  sitta: L({ rot: 21, pivX: 800, pivY: 600, y: 90, svans: -6, hals: -4, huvud: 2, pBB: 0, pNB: 0, kNB: KMAX, kBB: KMAX, aNB: -10, aBB: -10, aNF: 14, aBF: 16, vik: 1 }),
  // hukar: kroppen ner, alla ben vikta, halsen framåt och ner, ögonen kikar åt sidan
  huka: L({ y: 48, rot: -3, hals: 38, huvud: -4, titt: -4, tittY: -3 }),
  // ligger och sover: magen på marken, bakbenen och det bortre frambenet gömda under, det närmre frambenet utsträckt framåt på marken
  // och huvudet vilar på tassen. Halsen i en mjuk, jämn båge (halsForm 1) och inskjuten under huvudet (halsKort), så att den
  // varken kläms på framsidan eller dras ut på ryggsidan.
  ligga: L({ y: 70, rot: -6, hals: 60, halsForm: 1, halsKort: 110, huvud: 62, svans: 4, pNF: 0, pNB: 0, pBF: 0, pBB: 0,
    aNF: 84, kNF: -60, kNB: KMAX, kBF: KMAX, kBB: KMAX }),
  // böjer sig ner: nosen når marken, munnen (som sitter mitt i ansiktet) ca 65 px över marken, t.ex. en tuva eller en sten.
  plocka: L({ y: 40, rot: -16, pivX: 787, pivY: 560, hals: 95, huvud: 55, svans: 4 }),
  hukaHopp: L({ y: 26, rot: -3, hals: 6, huvud: -3 }),
  // tittar på kameran (huvudet vridet mot tittaren) och bakåt över axeln (huvudet spegelvänt); som rörelser: tittaKamera, tittaBakat
  kamera: L({ ansX: 44, ansSk: 0.88, huvud: -6, hals: -7, hsk: 1.02, titt: -3, kind: 0.6 }),
  bakat: L({ hals: -22, huvud: 8, huvSpeg: 1 }),
  luft: L({ lyft: 74, rot: 4, hals: -6, huvud: 4, pNF: 0, pNB: 0, pBF: 0, pBB: 0, aNF: 14, aBF: 14, aNB: -16, aBB: -16, kNF: 6, kBF: 6, kNB: 6, kBB: 6 }) };
const blink = (t, tider) => tider.some(b => Math.abs(t - b) < 0.07) ? 1 : 0;
const andas = t => Math.sin(t * 2 * PI / 2.6);
const svansVift = (t, a = 2) => a * Math.sin(t * 2 * PI / 1.9);
// rörelser: läget vid tiden t (s, från rörelsens början). Alla loopar eller står kvar i slutläget.
const RORELSER = {
  sta: t => L({ sjunk: 2 * andas(t), svans: svansVift(t), blund: blink(t % 4.6, [1.0, 3.9]) }),
  ga: t => L({ gang: 1, tempo: 1 / T0, fas: t / T0, sjunk: 1.5 * andas(t), svans: svansVift(t) + 3 * Math.sin(t * 2 * PI / T0), blund: blink(t % 4.6, [2.1]) }),
  // springer: snabbare, längre och högre steg, lugn studs (två per steg) och lite gungning, halsen lite framåt
  springa: t => { const f = t * 1.55; return L({ gang: 1, tempo: 1.55, fas: f, stegL: 52, stegH: 15, y: -3 + 3 * Math.cos(4 * PI * f), rot: 1.5 * Math.sin(2 * PI * f),
    hals: 10, huvud: -2 + 2 * Math.sin(2 * PI * f - 0.6), svans: 6 * Math.sin(2 * PI * f - 1), glad: 0, blund: blink(t % 4.6, [1.5]) }); },
  // hopp (2,6 s): sätter sig ner 0–0,6, trycker ifrån 0,6–0,75, i luften 0,7–1,35, landar mjukt och fjädrar 1,35–2,1
  hoppa: t => { const u = t % 2.6, ner = puls(u, 0.05, 0.8, 0.5, 0.15), luft = kl((u - 0.68) / 0.7), h = Math.sin(PI * luft) * (luft > 0 && luft < 1 ? 1 : 0),
    land = puls(u, 1.32, 2.1, 0.12, 0.6), fri = puls(u, 0.66, 1.38, 0.08, 0.08);
    let s = blanda(POSER.sta, POSER.hukaHopp, Math.max(ner, land * 0.75));
    s = blanda(s, { ...POSER.luft, lyft: 0 }, fri); s.lyft = 74 * h; s.rot += 5 * Math.sin(2 * PI * luft) * h;
    s.glad = puls(u, 0.7, 1.6, 0.15, 0.3); s.svans = -10 * h + 6 * land; s.hals += -8 * h; return s; },
  tvaBen: t => { const k = ss(0, 1.1, t); const s = blanda(POSER.sta, POSER.tvaBen, k);
    s.aNF += 6 * Math.sin(t * 2 * PI / 1.4) * k; s.aBF += 6 * Math.sin(t * 2 * PI / 1.4 + 0.8) * k; s.sjunk = 1.5 * andas(t);
    s.glad = puls(t, 1.3, 2.6, 0.3, 0.3); return s; },
  // plocka upp med munnen (3 s): böjer sig ner 0–1,1, nyper 1,1–1,4, reser sig 1,4–2,4. info.sak (0–1) = saken sitter i munnen.
  plocka: t => { const k = ss(0.1, 1.1, t) * (1 - ss(1.45, 2.5, t)); const s = blanda(POSER.sta, POSER.plocka, k);
    s.mun = puls(t, 0.8, 1.35, 0.2, 0.15); s.sak = t > 1.3 ? 1 : 0; s.titt = -3 * k; s.tittY = 4 * k; s.glad = puls(t, 2.3, 3.2, 0.3, 0.3); return s; },
  // äta (3 s): tuggar (munnen öppnas och stängs 2,4 gånger/s) med små nickar, saken krymper (info.sakKvar)
  ata: t => { const c = Math.max(0, Math.sin(t * 2 * PI * 1.2)); const s = L({ vrid: 1, hals: 12 + 3 * c, huvud: -3 * c, mun: 0.75 * c, sjunk: 1.5 * andas(t),
    glad: 0.35, kind: 0.6, sak: t < 2.7 ? 1 : 0, sakKvar: 1 - kl(t / 2.6), svans: svansVift(t) }); return s; },
  // fnissa (2,5 s): glada blundande ögon ^^, öppet leende, små snabba skakningar i huvud och kropp
  fnissa: t => { const k = puls(t, 0, 2.4, 0.25, 0.4), sk = Math.sin(t * 2 * PI * 5.5);
    return L({ glad: k, skratt: 0.8 * k, kind: k, huvud: 4 * k + 2.2 * sk * k, hals: -4 * k + 1.5 * sk * k, sjunk: 1.4 * sk * k, svans: svansVift(t, 6) }); },
  // gömma sig (3 s): hukar ihop 0–0,8, ögonen kikar åt vänster och höger, reser sig inte (blanda ut själv)
  gomma: t => { const k = ss(0, 0.8, t), s = blanda(POSER.sta, POSER.huka, k); 
    s.titt = k * (t < 1.3 ? -5 : t < 2.1 ? -5 + 10 * ss(1.3, 1.6, t) : 5 - 10 * ss(2.1, 2.4, t)); s.tittY = -3 * k; s.sjunk = andas(t);
    s.blund = blink(t, [1.0, 2.7]); s.uttryck = 'radd'; return s; },
  sitta: t => { const k = ss(0, 1.2, t); const s = blanda(POSER.sta, POSER.sitta, k); s.vik = ss(0.35, 0.9, k); s.sjunk = 1.5 * andas(t); s.svans += svansVift(t);
    s.blund = blink(t, [2.3]); s.uttryck = 'kawaii'; return s; },
  // sova: lägger sig (0–1,6), blundar (1,2–1,8), andas lugnt (ett andetag var 4:e s). Sovande figurer ligger alltid (LK).
  sova: t => { const k = ss(0, 1.6, t), and = (1 - Math.cos(2 * PI * Math.max(0, t - 1.6) / 4)) / 2;
    const s = blanda(POSER.sitta, POSER.ligga, k); s.vik = 1 - ss(0.05, 0.45, k); s.blund = ss(1.0, 1.7, t); s.sjunk = 3 * and; s.huvud += 2 * and; return s; },
  // titta på kameran (4,5 s, vrid-prov h2): ögonen först (0,3–0,6), sedan glider ansiktet mot huvudets mitt och trycks ihop lite (0,45–1,05),
  // så att huvudet (som redan är målat snett framifrån) ser ut att vrida sig mot tittaren. Håller (kinderna rodnar) och vrider tillbaka 3,3–3,9.
  tittaKamera: t => { const e = ss(0.3, 0.6, t) * (1 - ss(3.3, 3.6, t)), k = ss(0.45, 1.05, t) * (1 - ss(3.3, 3.9, t));
    return L({ ansX: 44 * k, ansSk: 1 - 0.12 * k, huvud: -6 * k, hals: -7 * k, hsk: 1 + 0.02 * k, titt: 6 * e - 3 * k,
      kind: 0.6 * k, blund: blink(t, [1.3]), sjunk: 2 * andas(t), svans: svansVift(t) }); },
  // titta bakåt över axeln (5 s, vrid-prov h3): halsen böjs bakåt (0,2–1,0) och i ett blink (0,6) byts huvudet till spegelvänt –
  // ingen snurr i bild. Tillbaka i nästa blink (3,7), halsen rätas 3,3–4,1.
  tittaBakat: t => { const k = ss(0.2, 1.0, t) * (1 - ss(3.3, 4.1, t)), bak = t > 0.6 && t < 3.7;
    return L({ hals: -22 * k, huvud: 8 * k, huvSpeg: bak ? 1 : 0, titt: bak ? 0 : -3 * k, blund: blink(t, [0.6, 3.7]),
      kind: 0.5 * puls(t, 1.5, 2.9, 0.3, 0.3), sjunk: 2 * andas(t), svans: svansVift(t) }); } };
const pose = (namn, t = 0) => RORELSER[namn] ? RORELSER[namn](t) : POSER[namn];

// ---- ritning ----
const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = e; i.src = s; });
const M = () => new DOMMatrix();
const json = u => new Promise(r => { const x = new XMLHttpRequest(); x.open('GET', u); x.onload = () => { try { r(JSON.parse(x.responseText)); } catch { r(null); } }; x.onerror = () => r(null); x.send(); });   // XHR: fungerar också med file://
const pt = (m, x, y) => { const p = m.transformPoint(new DOMPoint(x, y)); return [p.x, p.y]; };
const lagst = (m, hull) => Math.max(...hull.map(([x, y]) => pt(m, x, y)[1]));
// Figurerna går åt vänster: foten flyttas fram i luften och står still på marken medan kroppen går förbi (dx byter tecken; förut gick
// stegcykeln baklänges och foten gled framåt på marken, Sanna 19/12 "feet look like they move backwards" / "fix the walk for the others too")
function gangBen(b, st, gangVand = false) {   // gangVand (fm.gangFram, mamma) behövs inte längre: alla går framåt nu (gula grenen)
//    // fotens framsteg (px, + bakåt) och lyft i gången
  if (!st.gang) return [0, 0];
  const p = ((st.fas + b.fas) % 1 + 1) % 1; let dx, ly = 0;
  if (p < BETA) dx = st.stegL * (0.5 - p / BETA);
  else { const q = (p - BETA) / (1 - BETA), e = q * q * (3 - 2 * q); dx = st.stegL * (-0.5 + e); ly = st.stegH * Math.sin(PI * q); }
  return [-dx * st.gang, ly * st.gang];
}
// halsens remsor: vinkel och läge längs bågen. u = 0 vid basen, 1 vid huvudet (bojTopp, ovanför går halsen rakt); böjen samlas uppåt (u^1.5) så att skarven mot kroppen syns minst.
// fm (figurens form): remsorna följer kroppens tjocklek upp till axeln (y 375, där ryggen möter halsen, så att konturen går ihop)
// och halsens längd ovanför (mjuk övergång till y 325). k = remsans höjdskala.
function halsBage(hals, form = 1.5, kort = 0, fm = FORM0, hs = HALS) {
  // fm.halsLang { y, P, n } (mamma): halsen förlängs genom att raderna y-P..y (en tagg, sömmar i dalarna) upprepas n gånger, i stället för att sträckas
  const HL = fm.halsLang, Lx = HL ? HL.n * HL.P : 0;
  const HALS = hs, B = rad(hals), Ls = HALS.bas - HALS.bojTopp - kort + Lx, n = Math.ceil((HALS.bas - HALS.topp + Lx) / HALS.steg), ut = [];
  let x = HALS.sx + (fm.halsKod?.dx || 0), y = HOFT + (HALS.bas - HOFT) * fm.kropp + (fm.halsKod?.dy || 0);   // halsKod.dx/dy: kodhalsens fäste på kroppen (huvudet följer med)
  for (let i = 0; i <= n; i++) { const s = i * HALS.steg, v0 = HALS.bas - s, y0 = !Lx || v0 > HL.y ? v0 : v0 > HL.y - Lx ? HL.y - ((HL.y - v0) % HL.P) : v0 + Lx;
    const u = Math.min(1, s / Ls), th = B * Math.pow(u, form), k = fm.kropp + (fm.hals - fm.kropp) * ss(375, 325, y0);
    ut.push({ y0, x, y, th, k }); x += -Math.sin(th) * HALS.steg * k; y += -Math.cos(th) * HALS.steg * k; }
  ut.Lx = Lx; ut.A = HL ? HL.y : 0; return ut;
}
const halsI = (bage, y0, HALS = HALS0) => Math.max(0, Math.min(bage.length - 1, Math.round((HALS.bas - y0 + (bage.Lx && y0 <= bage.A ? bage.Lx : 0)) / HALS.steg)));   // rader ovanför en förlängning (halsLang) ligger Lx längre upp längs halsen
const halsM = (bage, y0, HALS = HALS0) => { const r = bage[halsI(bage, y0, HALS)];   // rader ovanför en förlängning (halsLang) ligger Lx längre upp längs halsen
  return M().translate(r.x, r.y).rotate(-r.th * 180 / PI).translate(-HALS.sx, -r.y0); };

// Figurens egna mått (figurer/<id>/matt.json, skrivs av figurer/klipp.py): huvudets fäste, halsen, svansfästet, benfästena, ögon, mun,
// magens underkant och höljena, i samma ruta (1344×756). Utan matt.json gäller hjältens. Lånade lager (hjältens ben, och svansen om figuren
// saknar egen) flyttas till figurens fästen. Ansiktets former skalas med ögonens storlek mot hjältens (ansS).
function geo(X, egenSvans) {
  const G = { HUVUD, HALS: HALS0, HALSKANT, SVANS, SVANSBILD: SVANS, MAGE, OGA, NOS, MUN, MUNP, HULL, BEN, SVANSSYNS, BAKX: 836, MUNM: [405, 264], ansS: 1, xMax: 900, SVIN: SVANSIN };
  if (!X) return G;
  const B = {}; for (const k in BEN) { const b = BEN[k], [vx, vy] = X.BEN[k], dx = vx - b.v[0], dy = vy - b.v[1]; B[k] = { ...b, v: [vx, vy], dx, dy, hull: b.hull.map(([x, y]) => [x + dx, y + dy]) }; }
  const BAKX = X.bakkant[0] - 39;
  return { ...G, HUVUD: X.HUVUD, HALS: X.HALS, HALSKANT: X.HALSKANT, SVANS: X.SVANS, SVANSBILD: egenSvans ? X.SVANS : SVANS, MAGE: X.MAGE, OGA: X.OGA, NOS: X.NOS || [], MUN: X.MUN, MUNP: X.MUNP,
    HULL: { ...HULL, ...X.HULL }, BEN: B, SVANSSYNS: egenSvans ? X.HULL.svans.filter(([x]) => x >= BAKX) : SVANSSYNS, BAKX,
    MUNM: [X.MUNP[0] + 1, X.MUNP[1] - 2], ansS: X.OGA[1][2] / OGA[1][2], xMax: Math.max(900, X.bakkant[0] + 40),
    SVIN: X.skarv ? [0, 0] : SVANSIN };   // svans ur samma bild som kroppen (skarv): ligger kvar där den klipptes
}
async function ladda(mapp = '', form = {}) {
  const B = {}, fm = { ...FORM0, ...form }, ton = tonFn(fm.farg);
  const farga = bild => { if (!fm.farg) return bild; const c = document.createElement('canvas'); c.width = bild.width; c.height = bild.height;
    const x = c.getContext('2d'); x.drawImage(bild, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) if (p[i + 3]) { const [r, g, b] = ton(p[i], p[i + 1], p[i + 2]); p[i] = r; p[i + 1] = g; p[i + 2] = b; }
    x.putImageData(d, 0, 0); return c; };
  for (const n of ['kropp', 'huvud', 'svans', 'ben-bort-fram', 'ben-nara-bak', 'ben-nara-fram']) {
    const egen = fm.lager ? await img(fm.lager + n + '.png').catch(() => null) : null;   // figurens eget lager (Flow), annars hjältens omfärgat
    B[n] = egen || farga(await img(mapp + n + '.png'));
    // ett eget lager bär formen själv: kodens formtal för den delen nollas (fm.egen = { … } i FAMILJ lägger tillbaka det som ändå behövs)
    if (egen) Object.assign(fm, n === 'kropp' ? { kropp: 1, hals: 1 } : n === 'huvud' ? { huvud: [1, 1] } : n === 'svans' ? { svans: [1, 1] } : {}, { egnaLager: [...(fm.egnaLager || []), n] }); }
  if (fm.egnaLager && fm.egen) Object.assign(fm, fm.egen);
  // vridet huvud (familjen, Sanna 19/12): tre kvart åt vänster, en sluten form skild från halsen som hjältens; används alltid när det finns
  if (fm.lager) B['huvud-vriden'] = await img(fm.lager + 'huvud-vriden.png').catch(() => null);
  const MATT = fm.lager ? await json(fm.lager + 'matt.json') : null;
  const { HUVUD, HALS, HALSKANT, SVANS, SVANSBILD, MAGE, OGA, NOS, MUN, MUNP, HULL, BEN, SVANSSYNS, BAKX, MUNM, ansS, xMax, SVIN } = geo(MATT, (fm.egnaLager || []).includes('svans'));
  const VRID = B['huvud-vriden'] && MATT && MATT.VRID ? { ...MATT.VRID, MUNM: [MATT.VRID.MUNP[0] + 1, MATT.VRID.MUNP[1] - 2], ansS } : null;
  const LARF = fm.lar ? { ...LAR0, ...fm.lar } : LAR0;   // figurens sittande lår (fm.lar, mamma); hjälten och syskonen har LAR0
  const C = { linje: rgbTxt(ton, 110, 40, 55), bryn: rgbTxt(ton, 150, 55, 75), nos: rgbTxt(ton, 150, 50, 70, 0.75), skugga: rgbTxt(ton, 120, 35, 55, 0.32),
    kontur: rgbTxt(ton, 155, 63, 84), lar: rgbTxt(ton, 240, 134, 150), larSkugga: rgbTxt(ton, 150, 50, 75, 0.18) };
  const F = document.createElement('canvas'), R = document.createElement('canvas'), Mk = document.createElement('canvas'), O = document.createElement('canvas'), Q = document.createElement('canvas');
  for (const c of [F, R, Mk, O, Q]) { c.width = W + (fm.svansKod ? 520 : 0); c.height = H + TAK; }   // kodsvansen (mamma) når längre åt höger än bildrutan   // TAK px luft ovanför bilden: ett hopp klipps inte i buffertarna
  const PM = new DOMMatrix([1, 0, 0, 1, 0, TAK]), T = m => PM.multiply(m);
  // geometri: alla matriser, benens glidning och lyftet ur marken
  function geometri(st) {
    // kort hals (fm.halsBoj, syskon-1): halsen böjs bara den delen framåt, huvudet behåller sin vinkel mot marken (halsBojHuvud = -1 per grad som tas från halsen)
    if (fm.halsBoj && st.hals > 0) { const ut = st.hals * (1 - fm.halsBoj); st = { ...st, hals: st.hals - ut, huvud: st.huvud + ut * (fm.halsBojHuvud ?? -1) }; }
    // fm.halsMax (syskon 1, kort tjock hals): halsen böjs högst så många grader, resten läggs på huvudet. Remsorna vrids kring halsens bakkant,
    // så en kort, tjock hals som böjs över ca 40° viker framsidan in under kroppen och huvudet lossnar (plocka, 19/12)
    if (fm.halsMax != null && Math.abs(st.hals) > fm.halsMax) { const ext = st.hals - Math.sign(st.hals) * fm.halsMax; st = { ...st, hals: st.hals - ext, huvud: st.huvud - ext, rot: st.rot - (st.rot < 0 ? ext * 0.25 : 0) }; }   // huvudet behåller sin vinkel (nosen ner), kroppen lutar lite mer framåt
    // fm.bojUtanKropp (mamma): med sin långa hals når hon marken utan att sänka kroppen; när halsen böjs långt ner (plocka) och frambenen står
    // tas kroppens sänkning och framåtlutning bort till den delen, så att frambenen inte glider upp i magen (Sanna 19/12: "no broken parts")
    // fm.tassarFram (mamma): när hon lägger sig och sträcker fram den närmre framtassen följer den bortre med och lägger sig bakom den (k: indragen längs benet), i stället för att
    // tryckas upp i magen, där tårna stack upp bakom den närmre tassen vid bröstet (Sanna 19/12: "avoid leg behind chest stick up behind body")
    if (fm.tassarFram) { const k = ss(30, 70, st.aNF) * (1 - st.pNF) * (1 - st.pBF); if (k > 0) st = { ...st, aBF: st.aBF + (st.aNF + fm.tassarFram.a - st.aBF) * k, kBF: st.kBF + (st.kNF + fm.tassarFram.k - st.kBF) * k }; }
    if (fm.bojUtanKropp) { const B = fm.bojUtanKropp, k = ss(40, 90, st.hals) * Math.min(st.pNF, st.pBF); if (k > 0) st = { ...st, y: st.y * (1 - B.k * k), rot: st.rot * (1 - B.k * k), hals: st.hals + B.hals * k, huvud: st.huvud + B.huvud * k, halsForm: st.halsForm + (B.form - st.halsForm) * k }; }   // hals/huvud: halsen böjs i stället längre ner så att munnen ändå når marken
    // fm.halsMjuk (mamma): böjligare hals – böjen sprids över hela halsen (form), förstärks (k), en liten framåtböj i vila (bias) och ett mjukt svaj (svaj, grader)
    // bara små böjar (vila, gång, prat) blir mjukare; stora poser (plocka, huka, sova, > 50°) ritas som förut så att halsen inte viks ihop
    const hm = fm.halsMjuk, stor = hm ? ss(20, 50, Math.abs(st.hals)) : 1;
    const hv = hm ? st.hals * (1 + (hm.k - 1) * (1 - stor)) + (hm.bias + hm.svaj * Math.sin(2 * PI * (st.t || 0) / 2.8)) * (1 - stor) : st.hals;
    const bage = halsBage(hv, hm ? hm.form + (st.halsForm - hm.form) * stor : st.halsForm, st.halsKort, fm, HALS);
    const benLyft = fm.ben * (1 - kl(st.y / 70)) * (1 - kl(Math.abs(st.rot) / 34));   // längre ben: kroppen högre när figuren står (benen glider ut ur magen), inte när den sitter, ligger eller reser sig på bakbenen (benen räcker inte då)
    const bas = lyftY => M().translate(st.x, st.y + lyftY - st.lyft - benLyft).translate(st.pivX, st.pivY).rotate(st.rot).translate(-st.pivX, -st.pivY);
    const delar = lyftY => {
      const M0 = bas(lyftY), Mb = M0.translate(0, st.sjunk), Mk = Mb.translate(0, HOFT).scale(1, fm.kropp).translate(0, -HOFT), ben = {};   // Mk: kroppens tjocklek kring höftlinjen
      for (const k in BEN) {
        const b = BEN[k], [dx, ly] = gangBen(b, st, fm.gangFram), r = rad(st['a' + k]) - Math.atan2(dx, b.len), p = st['p' + k];
        const rs = r * p, rr = r - rs;   // stående ben skjuvas (rs: sulan ligger plant på marken), fria ben vrids (rr)
        const [hx, hy] = pt(M0, ...b.v), kPl = b.sula - (b.mark - hy) / Math.cos(rr);
        const kk = kl(st['k' + k] * (1 - p) + kPl * p, KMIN, KMAX) + ly;
        const m = M0.translate(...b.v).rotate((rr - rad(st.rot)) * 180 / PI).skewX(-rs * 180 / PI).translate(0, -kk).translate(-b.v[0], -b.v[1]);
        ben[k] = { m, k: kk, ly };
      }
      const Ms = M0.translate(SVANS[0], HOFT + (SVANS[1] - HOFT) * fm.kropp).rotate(st.svans + (fm.svansVrid || 0)).scale(fm.svans[0] * (fm.svansLang?.[0] || 1), fm.svans[1] * (fm.svansLang?.[1] || 1)).translate(-SVANSBILD[0], -SVANSBILD[1]).translate(SVIN[0] + (fm.svansFlytt?.[0] || 0), SVIN[1] + st.sjunk + (fm.svansFlytt?.[1] || 0));   // fm.svansFlytt (mamma): svansens fäste [dx, dy]
      // lång hals (halsLang): huvudet sitter halsKort px ner längs den förlängda halsen (räknat i bågens index, inte i bildrader)
      const rH = bage.Lx ? bage[Math.max(0, halsI(bage, HUVUD[1], HALS) - Math.round(st.halsKort / HALS.steg))] : null;
      const Mh = (rH ? Mb.multiply(M().translate(rH.x, rH.y).rotate(-rH.th * 180 / PI).translate(-HALS.sx, -rH.y0)).translate(HUVUD[0] + (fm.halsKod?.huvudDx || 0), rH.y0) : Mb.multiply(halsM(bage, HUVUD[1] + st.halsKort, HALS)).translate(HUVUD[0] + (fm.huvudFlytt?.[0] || 0), HUVUD[1] + st.halsKort + (fm.huvudFlytt?.[1] || 0))).rotate(st.huvud).scale(st.hsk * fm.huvud[0], st.hsk * fm.huvud[1]).translate(-HUVUD[0], -HUVUD[1]);
      const halsPkt = HALSKANT.filter(([y]) => y < HALS.bas && y >= HALS.topp + st.halsKort).flatMap(([y, a, b]) => { const m = Mb.multiply(halsM(bage, y, HALS)); return [pt(m, a, y), pt(m, b, y)]; });
      return { M0, Mb, Mk, Ms, Mh, ben, halsPkt };
    };
    let d = delar(0), dyp = -Infinity;
    for (const k in BEN) dyp = Math.max(dyp, lagst(d.ben[k].m, BEN[k].hull) - BEN[k].mark);
    dyp = Math.max(dyp, lagst(d.Mk, HULL.kropp.filter(([x, y]) => !(x < HALS.x1 && y < HALS.klipp))) - MARK.kropp,
      fm.svansKod ? -Infinity : lagst(d.Ms, SVANSSYNS) - MARK.svans, lagst(d.Mh, HULL.huvud) - MARK.huvud, Math.max(...d.halsPkt.map(p => p[1])) - MARK.hals);
    if (dyp > 0.01) d = delar(-dyp);   // lyft ur marken; benen som står räknas om (de når ner igen om de kan)
    return { ...d, bage };
  }
  // fötterna: för varje ben som står – sulans lutning (grader, ska vara 0) och glappet mot marken (px, ska vara 0; > 0 = benet når inte ner)
  function fotkoll(st) { st = ligg({ ...NOLL, ...st }); const g = geometri(st), ut = [];
    for (const k in BEN) { if (st['p' + k] < 0.99) continue; const m = g.ben[k].m, [ax, ay] = pt(m, 0, 0), [bx, by] = pt(m, 1, 0);
      ut.push({ ben: k, lutning: Math.atan2(by - ay, bx - ax) * 180 / PI, glapp: BEN[k].mark - lagst(m, BEN[k].hull) - g.ben[k].ly }); }
    return ut; }
  function ansikte(c, st, A = null) {   // uttrycket ger ögon, bryn och mun; blund, glad (^^), rop, skratt, mun (tugga), kind och titt läggs ovanpå
    const { OGA: OGA_, NOS: NOS_, MUN: MUN_, MUNM: MUNM_ } = A || { OGA, NOS, MUN, MUNM };   // A = det vridna huvudets ansiktsmått
    return ansikte2(c, st, OGA_, NOS_, MUN_, MUNM_);
  }
  function ansikte2(c, st, OGA, NOS, MUN, MUNM) {
    const u0 = UTTRYCK[st.uttryck || 'lugn'] || UTTRYCK.lugn, u = { ...u0, sk: u0.sk * fm.oga }, t = st.t || 0, stang = Math.max(st.blund, st.glad), kind = fm.utanKind ? 0 : Math.max(st.kind, fm.kind);
    OGA.forEach(([x0, y0, rx, ry], i) => {
      const inre = i === 0 ? 1 : -1, x = x0 + st.titt, y = y0 + st.tittY;
      if (stang > 0.6) { c.strokeStyle = MORK; c.lineWidth = 3.6; c.lineCap = 'round'; c.beginPath();
        if (st.glad >= st.blund) { c.moveTo(x0 - rx * 1.1, y0 + 3); c.quadraticCurveTo(x0, y0 - ry * 1.1, x0 + rx * 1.1, y0 + 3); }   // ^^
        else { c.moveTo(x0 - rx, y0 + 3); c.quadraticCurveTo(x0, y0 + 10, x0 + rx, y0 + 3); }   // sover/blinkar
        c.stroke(); }
      else { c.save(); c.translate(x, y); c.scale(1, 1 - stang * 1.2); c.translate(-x, -y); oga(c, x, y, rx * u.sk, ry * u.sk, Array.isArray(u.oga) ? { ...u, oga: u.oga[i] } : u, inre, t); c.restore(); }
      if (u.bryn) { const [v, h] = u.bryn, by = y0 - ry * u.sk - 9 - h, bx = x0 + inre * 2, a = v * PI / 180 * inre;
        c.save(); c.translate(bx, by); c.rotate(-a); c.strokeStyle = C.bryn; c.lineWidth = 3.4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-rx * 0.95, 2); c.quadraticCurveTo(0, -3, rx * 0.95, 2); c.stroke(); c.restore(); }
      if (fm.fransar) {   // ögonfransar i yttre ögonvrån (mamma): två mjukt böjda fransar som smalnar av, ritade som fyllda blad (släta kanter, Sanna 19/12)
        const ut = -inre, ou = Array.isArray(u.oga) ? u.oga[i] : u.oga, stangt = stang > 0.6 || ou === 'glad' || ou === 'halv' || ou === 'somnig', ex = rx * u.sk, ey = ry * u.sk, L = rx * 0.75; c.fillStyle = MORK;
        for (const a of ou === 'somnig' && stang <= 0.6 ? [104, 130] : stangt ? [80, 108] : [42, 74]) { const A = rad(a), sx = stangt ? x0 + ut * rx * 1.02 : x + ut * Math.sin(A) * ex * 0.97, sy = stangt ? y0 + (ou === 'somnig' && stang <= 0.6 ? ey * 0.3 : 2) : y - Math.cos(A) * ey * 0.97;
          const dx = ut * Math.sin(A + 0.35), dy = -Math.cos(A + 0.35), nx = -dy, ny = dx, w = 1.5 * ansS + 0.6, ex2 = sx + dx * L, ey2 = sy + dy * L - L * 0.18;
          c.beginPath(); c.moveTo(sx - nx * w, sy - ny * w); c.quadraticCurveTo(sx + dx * L * 0.55 - nx * w * 0.6, sy + dy * L * 0.55 - ny * w * 0.6 - L * 0.12, ex2, ey2);
          c.quadraticCurveTo(sx + dx * L * 0.5 + nx * w * 0.6, sy + dy * L * 0.5 + ny * w * 0.6 - L * 0.04, sx + nx * w, sy + ny * w); c.closePath(); c.fill(); } }
    });
    // fm.kindFarg [r,g,b,a]: egen kindfärg (den blå: varmare, annars grå på blått, 19/12), annars som förut
    if (kind > 0.02) { c.fillStyle = fm.kindFarg ? `rgba(${fm.kindFarg[0]},${fm.kindFarg[1]},${fm.kindFarg[2]},${fm.kindFarg[3] * kind})` : `rgba(232,110,130,${0.35 * kind})`; for (const [x, y, r] of [[OGA[1][0] - 45 * ansS, OGA[1][1] + 40 * ansS, 15 * ansS], [OGA[0][0] - 41 * ansS, OGA[0][1] + 57 * ansS, 9 * ansS]]) { c.beginPath(); c.ellipse(x, y, r, r * 0.6, 0, 0, 2 * PI); c.fill(); } }
    c.fillStyle = C.nos; for (const [x, y] of NOS) { c.beginPath(); c.ellipse(x, y, 3.6, 2.8, 0.2, 0, 2 * PI); c.fill(); }
    c.strokeStyle = C.linje; c.lineWidth = 3.4 * Math.min(1, 0.4 + 0.6 * ansS); c.lineCap = 'round'; c.lineJoin = 'round';
    const [mx, my] = MUNM, mun = st.rop > 0.05 ? 'rop' : st.skratt > 0.05 ? 'skratt' : st.mun > 0.05 ? 'tugga' : u.mun;
    // tänder (Sanna 19/12: "add some visable teeth"): två små runda krämvita tänder som hänger under leendet / i överkanten av en öppen mun
    // fm.utanTander (syskon-1): inga tänder; fm.tanderOppen (mamma): inga tänder när munnen är stängd
    // fm.tand: tändernas storlek, fm.tandIsar: avståndet mellan dem (den blå 1,35 och 1,5, Sanna 19/12: "make teeth more visable"), annars som förut
    const tand = (x, y, w, h) => { if (fm.utanTander) return; const tk = fm.tand || 1; w *= tk; h *= tk; c.save(); c.fillStyle = '#FFF8EC'; c.strokeStyle = C.linje; c.lineWidth = 1.3; c.beginPath(); c.moveTo(x - w / 2, y);
      c.lineTo(x - w / 2, y + h - w / 2); c.quadraticCurveTo(x - w / 2, y + h, x, y + h); c.quadraticCurveTo(x + w / 2, y + h, x + w / 2, y + h - w / 2); c.lineTo(x + w / 2, y); c.fill(); c.stroke(); c.restore(); };
    if (mun === 'smil') { const q = t => [0, 1].map(i => (1 - t) ** 2 * MUN[0][i] + 2 * (1 - t) * t * MUN[1][i] + t * t * MUN[2][i]);
      if (!fm.tanderOppen) for (const tt of [0.48 - 0.12 * (fm.tandIsar || 1), 0.48 + 0.12 * (fm.tandIsar || 1)]) { const [x, y] = q(tt); tand(x, y - 0.5, 7 * ansS + 1.5, 7.5 * ansS + 1.5); }
      c.beginPath(); c.moveTo(...MUN[0]); c.quadraticCurveTo(...MUN[1], ...MUN[2]); c.stroke(); return; }
    c.save(); c.translate(mx, my); c.scale(ansS, ansS); c.translate(-mx, -my);   // munnens former i hjältens storlek, skalade efter figurens ögon
    if (mun === 'rop') { c.fillStyle = MUNFARG; c.beginPath(); c.ellipse(mx, my + 2, 6 + 4 * st.rop, 4 + 8 * st.rop, 0, 0, 2 * PI); c.fill(); }
    else if (mun === 'tugga') { const s = st.mun, tw = fm.tanderOppen ? 21 : 11, th = fm.tanderOppen ? 15 : 7; c.fillStyle = MUNFARG; c.beginPath(); c.ellipse(mx + 1, my - 1, tw, 2 + th * s, 0, 0, 2 * PI); c.fill();
      if (fm.tanderOppen && s > 0.15) { const p = new Path2D(); p.ellipse(mx + 1, my - 1, tw, 2 + th * s, 0, 0, 2 * PI); c.save(); c.clip(p);   // äter: tänderna syns i överkanten när munnen öppnas (mamma)
        for (const dx of [-8, 8]) tand(mx + dx, my - 2 - th * s, 12, 6 + 9 * s); c.restore(); }
      if (!fm.tanderOppen || s <= 0.15) { c.beginPath(); c.moveTo(mx - 27, my - 6); c.quadraticCurveTo(mx - 9, my - 2 - 3 * s, mx + 5, my - 6 - 2 * s); c.stroke(); }   // mamma: tuggstrecket bara när munnen är nästan stängd (annars korsar det tänderna)
      else { c.lineWidth *= 0.7; c.beginPath(); c.ellipse(mx + 1, my - 1, tw, 2 + th * s, 0, 0, 2 * PI); c.stroke(); } }
    else if (mun === 'litet-smil') { c.beginPath(); c.moveTo(mx - 12, my - 2); c.quadraticCurveTo(mx - 6, my + 6, mx, my); c.quadraticCurveTo(mx + 6, my + 6, mx + 12, my - 2); c.stroke(); }
    else if (mun === 'skratt' || mun === 'wow') {   // öppen mun med tunga; st.skratt skalar höjden
      const k = mun === 'skratt' && st.skratt > 0.05 ? Math.min(1, st.skratt / 0.8) : 1, w = mun === 'wow' ? 15 : 24, h = (mun === 'wow' ? 20 : 17) * k;
      const p = new Path2D(); if (mun === 'wow') p.ellipse(mx, my + 4, w, h, 0, 0, 2 * PI); else { p.moveTo(mx - w, my - 4); p.quadraticCurveTo(mx, my - 8, mx + w, my - 4); p.quadraticCurveTo(mx + w * 0.8, my + h * 1.4, mx, my + h * 1.3); p.quadraticCurveTo(mx - w * 0.8, my + h * 1.4, mx - w, my - 4); }
      c.fillStyle = MUNFARG; c.fill(p); c.save(); c.clip(p); c.fillStyle = TUNGA; c.beginPath(); c.ellipse(mx + 2, my + h * (mun === 'wow' ? 1.0 : 1.25), w * 0.7, h * 0.55, 0, 0, 2 * PI); c.fill();
      if (fm.tanderOppen) { const tw = mun === 'wow' ? 9 : 11; for (const dx of mun === 'wow' ? [-6, 6] : [-11, 6]) tand(mx + dx, my - (mun === 'wow' ? h * 0.72 : 9), tw, 11 + 4 * k); }   // större tänder i öppen mun (mamma)
      else if (mun === 'skratt') for (const dx of [-2 - 7 * (fm.tandIsar || 1), -2 + 7 * (fm.tandIsar || 1)]) tand(mx + dx, my - 9, 8.5, 8 + 2 * k); c.restore(); c.stroke(p); }
    else if (mun === 'liten-ledsen') { c.beginPath(); c.moveTo(mx - 11, my + 4); c.quadraticCurveTo(mx, my - 3, mx + 11, my + 4); c.stroke(); }
    else if (mun === 'puss') { c.fillStyle = MUNFARG; c.beginPath(); c.ellipse(mx - 2, my + 1, 6, 7, 0, 0, 2 * PI); c.fill(); c.stroke();   // pussmun och ett litet hjärta
      c.fillStyle = 'rgba(232,110,140,0.9)'; const hx = mx - 26, hy = my - 14 - 3 * Math.sin(t * 3); c.beginPath(); c.moveTo(hx, hy + 6); c.bezierCurveTo(hx - 9, hy - 1, hx - 4, hy - 8, hx, hy - 3); c.bezierCurveTo(hx + 4, hy - 8, hx + 9, hy - 1, hx, hy + 6); c.fill(); }
    else if (mun === 'ledsen') { c.beginPath(); c.moveTo(mx - 16, my + 8); c.quadraticCurveTo(mx, my - 6, mx + 16, my + 8); c.stroke(); }
    else if (mun === 'vagig') { c.beginPath(); c.moveTo(mx - 16, my + 4); for (let i = 1; i <= 8; i++) c.lineTo(mx - 16 + i * 4, my + 4 + (i % 2 ? -3.2 : 3.2) + Math.sin(t * 30) * 0.6); c.stroke(); }
    else if (mun === 'o') { c.fillStyle = MUNFARG; c.beginPath(); c.ellipse(mx, my + 4, 9, 13, 0, 0, 2 * PI); c.fill(); c.stroke(); }
    c.restore();
  }
  // Inget gömt får titta fram: ett ben ritas bara nedanför magens underkant så som den låg i vila (i benets egen bild, flyttad med
  // glidningen när benet skjuts ut), så benets gömda topp syns aldrig, hur benet än vrids. Svansen ritas bara bakom kroppens bakkant.
  const mage = x => HOFT + (mage0(x) - HOFT) * fm.kropp;
  const mage0 = x => { if (x <= MAGE[0][0]) return MAGE[0][1]; for (let i = 1; i < MAGE.length; i++) if (x <= MAGE[i][0]) {
    const [x0, y0] = MAGE[i - 1], [x1, y1] = MAGE[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return MAGE[MAGE.length - 1][1]; };
  const benKlipp = (kk, kopia) => { const p = new Path2D(), d = Math.min(0, kk) - 2;
    for (let x = 440; x <= xMax; x += 8) { const y = kopia ? (mage(BEN.BB.v[0] + (x - kopia.fran[0]) * kopia.s) - BEN.BB.v[1]) / kopia.s + kopia.fran[1] : mage(x);
      x === 440 ? p.moveTo(x, y + d) : p.lineTo(x, y + d); }
    p.lineTo(xMax, H + 900); p.lineTo(440, H + 900); p.closePath(); return p; };
  const BAKOM = new Path2D(); BAKOM.rect(BAKX, -600, W, H + 1500);
  const SKUGGA = C.skugga;
  // Kodhals (fm.halsKod, mamma, Sanna 19/12: "can neck be code … separated from body"): halsen är en egen del ritad i kod längs halsbågen
  // (g.bage, med halsLang blir den lång som en diplodocus): rund bas som ligger på bröstet med egen kontur och skugga (som huvudet på halsen),
  // ljus magrand, mörkare ryggsida, rundade taggar längs ryggen, fylld med kroppsbildens målade yta (mönster), så att kornet följer med.
  let HMON = null, HSKARV = null;
  const korn = () => { if (!HMON) { const c = document.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d'); let z = 7;   // fast slumpkorn (samma varje bild), som kritkornet i målningen
      const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 2600; i++) { x.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(90,50,120,0.04)'; x.beginPath(); x.ellipse(rnd() * 160, rnd() * 160, 0.6 + rnd() * 1.6, 0.5 + rnd(), rnd() * 3, 0, 2 * PI); x.fill(); }
      HMON = c; } return HMON; };
  function kodHals(f, g, iMax, sk, over = false) {   // over: bara fyllning och framkant (skarven över kroppen)
    const K = fm.halsKod, b = g.bage, ram = i => { const r = b[Math.max(0, Math.min(b.length - 1, Math.round(i)))]; return [g.Mb.multiply(M().translate(r.x, r.y).rotate(-r.th * 180 / PI).translate(-HALS.sx, -r.y0)), r.y0]; };
    const P = (i, X, dy = 0) => { const [m, y0] = ram(i); return pt(m, X, y0 + dy); };
    // kornet hälften så starkt som förut: halsen fick grövre korn än kroppens målning (Sanna 19/12: bröstet hängde inte ihop)
    korn();
    // halsen smalnar av uppåt (K.bred: så mycket bredare vid basen, fram och bak, över langd px längs halsen)
    const tb = i => 1 - ss(0, K.bred.langd / HALS.steg, i), Fi = i => K.F - K.bred.fram * tb(i), Bi = i => K.Bk + K.bred.bak * tb(i), Si = (i, j) => K.S[j] - K.bred.fram * (j ? 0.55 : 1) * tb(i) + (j && K.magSvep ? K.magSvep[0] * (1 - ss(0, K.magSvep[1] / HALS.steg, i)) ** 2 : 0), R = K.R;
    // framkanten ligger ~200 px från vridkanten (ryggen): i en skarp böj framåt viker den sig över sig själv och blir en ögla/krok vid bröstet.
    // K.rensa: punkter som går bakåt längs halsen (mot ryggens riktning) hoppas över, så framkanten blir en jämn innerböj
    const FR = []; for (let i = 0; i <= iMax; i++) { const q = P(i, Fi(i)); if (K.rensa && FR.length) { const a = P(Math.max(0, i - 1), Bi(i - 1)), b = P(i, Bi(i)), l = FR[FR.length - 1];
        if ((q[0] - l[0]) * (b[0] - a[0]) + (q[1] - l[1]) * (b[1] - a[1]) <= 0) continue; } FR.push(q); }
    const kontur = new Path2D(); for (let i = FR.length - 1; i >= 0; i--) kontur.lineTo(...FR[i]);
    const mid = (Fi(0) + Bi(0)) / 2, rad0 = (Bi(0) - Fi(0)) / 2;
    for (let a = 0; a <= 16; a++) { const v = PI * a / 16; kontur.lineTo(...P(0, mid - rad0 * Math.cos(v), rad0 * R * Math.sin(v))); }   // rund bas nedåt
    for (let i = 0; i <= iMax; i++) kontur.lineTo(...P(i, Bi(i)));
    { const m2 = (Fi(iMax) + Bi(iMax)) / 2, r2 = (Bi(iMax) - Fi(iMax)) / 2; for (let a = 0; a <= 16; a++) { const v = PI * a / 16; kontur.lineTo(...P(iMax, m2 + r2 * Math.cos(v), -r2 * 0.7 * Math.sin(v))); } }   // rund topp (gömd under huvudet)
    kontur.closePath();
    f.save(); f.setTransform(PM); f.lineJoin = 'round'; f.lineCap = 'round';
    // taggar längs ryggen (bakom halsen): rundade, lutar lite mot huvudet, mindre upptill
    const st2 = Math.round(K.tagg.steg / HALS.steg), h = Math.round(K.tagg.bas / HALS.steg);
    sk(true);
    if (!over) for (let c = Math.round(K.tagg.forst / HALS.steg), n = 0; c < iMax - h; c += st2, n++) { const H = K.tagg.hojd * (1 - 0.18 * c / iMax), t = new Path2D();
      const Bk = Bi(c); t.moveTo(...P(c - h, Bk - 6)); t.bezierCurveTo(...P(c - h * 1.05, Bk + H * 1.25), ...P(c + h * 1.05, Bk + H * 1.25), ...P(c + h, Bk - 6)); t.closePath();   // rund båge som kroppens taggar
      f.fillStyle = K.taggFarg; f.fill(t); f.strokeStyle = K.rand; f.lineWidth = 4.5; f.stroke(t); }
    f.fillStyle = K.fyll; f.fill(kontur); sk(false);
    f.save(); f.clip(kontur);
    const rand = new Path2D(); for (let i = iMax; i >= -120 / HALS.steg; i--) rand.lineTo(...P(Math.max(i, 0), Si(Math.max(i, 0), 0), Math.max(0, -i * HALS.steg)));   // magranden går ner i basen
    for (let i = -120 / HALS.steg; i <= iMax; i++) { const dj = Math.max(0, -i * HALS.steg); rand.lineTo(...P(Math.max(i, 0), Si(Math.max(i, 0), 1) + (K.magSvep ? dj * dj / 70 : 0), dj)); }   // med magSvep böjer randen vidare bakåt under basen rand.closePath();
    { const a = P(0, (K.S[0] + K.S[1]) / 2), b = P(iMax, (K.S[0] + K.S[1]) / 2), gr = f.createLinearGradient(...a, ...b), [r0, g0, b0] = K.mage.match(/\d+/g);   // magranden tonas ut uppåt halsen (Sanna 19/12: "dont make white all the way")
      for (const [u, al] of K.magTona || [[0, 1], [1, 1]]) gr.addColorStop(u, `rgba(${r0},${g0},${b0},${al})`);
      f.fillStyle = gr; if (K.magMjuk) f.filter = `blur(${K.magMjuk * PM.a}px)`; f.fill(rand); f.filter = 'none'; }   // magMjuk: mjuk kant mot kroppens ljusa mage
    f.fillStyle = f.createPattern(korn(), "repeat"); f.fillRect(-W, -H, 3 * W, 3 * H + TAK);   // kornet över hela halsen
    { let z = 11; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647; f.fillStyle = K.prick || 'rgba(120,70,145,0.75)';   // prickar som på kroppen (Sanna 19/12), tätast mot ryggen, samma varje bild
      for (let rad = 0; rad < 3; rad++) { const steg = (19 + rad * 5) / HALS.steg;   // ett band längs ryggen som på kroppen: tre rader, jämnt glest, mindre och glesare längre in
        for (let l = (K.prickFran || 0) / HALS.steg + rad * 0.6 + rnd() * steg; l < iMax - 2; l += steg * (0.8 + rnd() * 0.45)) { if (rad === 2 && rnd() < 0.45) continue;
          const X = Bi(l) - 26 - rad * 15 - rnd() * 6, r = (3.6 - rad * 0.7) * (1 - 0.3 * l / iMax) * (0.8 + rnd() * 0.4); const [x, y] = P(l, X); f.beginPath(); f.ellipse(x, y, r, r * 0.9, rnd() * 3, 0, 2 * PI); f.fill(); } } }
    const rygg = new Path2D(); for (let i = 0; i <= iMax; i++) rygg.lineTo(...P(i, Bi(i))); f.strokeStyle = K.skugga; f.lineWidth = 26; if (!over) f.stroke(rygg);   // mörkare ryggsida
    f.restore();
    f.strokeStyle = K.rand; f.lineWidth = 4.5; if (!over) f.stroke(kontur);
    const fram = new Path2D(); for (const q of FR) fram.lineTo(...q);   // framkanten (skarven ritar den skarpt efter den mjuka kanten)
    f.restore();
    const kant = new Path2D(); for (let i = iMax; i >= 0; i--) kant.lineTo(...P(i, Fi(i) - 60));
    for (let a = 0; a <= 16; a++) { const v = PI * a / 16; kant.lineTo(...P(0, mid - rad0 * Math.cos(v), rad0 * R * Math.sin(v))); }
    for (let i = 0; i <= iMax; i++) kant.lineTo(...P(i, Bi(i) + 60)); kant.closePath();   // mask för skarven: bara basens runda botten blir mjuk, sidorna ligger 60 px utanför
    const mi = i => (Fi(i) + Bi(i)) / 2, ut = l => P(l / HALS.steg, mi(l / HALS.steg)); ut.kontur = kontur; ut.kant = kant; ut.fram = fram; return ut; }
  // Kodsvans (fm.svansKod, mamma): en ryggrad från roten (i kroppens ram) som böjer mjukt (vinkel: grader vid roten, mitten, spetsen),
  // st.svans böjer mer mot spetsen och ett litet svaj löper bakåt; ligger svansen mot marken planar den ut i stället för att lyfta figuren
  function svansRygg(st, g) {
    const K = fm.svansKod, [ax, ay] = pt(g.Mk, 0, 0), [bx, by] = pt(g.Mk, 1, 0), kv = Math.atan2(by - ay, bx - ax), n = 80, ds = K.L / n, ut = [];
    let [x, y] = pt(g.Mk, ...K.rot);
    for (let i = 0; i <= n; i++) { const u = i / n, v = K.vinkel, gr = v[0] * (1 - u) * (1 - u) + 2 * v[1] * u * (1 - u) + v[2] * u * u
        + st.svans * (0.35 + 0.9 * u) * (1 - 0.25 * Math.sin(1.2 * u))   // st.svans böjer mest ut mot spetsen
        + 2.6 * u ** 1.4 * Math.sin(2 * PI * (st.t || 0) / 2.6 - 2.4 * u)   // lugn våg som löper bakåt, spetsen följer efter (eftersläp)
        + (st.gang || 0) * 4 * u ** 1.4 * Math.sin(2 * PI * (st.fas || 0) - 1.2 - 2.6 * u)   // i gången svänger svansen i takt med stegen, fördröjd mot spetsen
        - 2.5 * u ** 1.5 * Math.sin(2 * PI * (st.t || 0) / 2.6 - 0.9);   // svag upp-ner-gungning i spetsen
      const a = kv + rad(gr), w = K.spets + (K.bred - K.spets) * (1 - u) ** K.form;
      ut.push({ x, y, a, w, u });
      x += ds * Math.cos(a); y += ds * Math.sin(a); }
    for (const p of ut) { const tak = MARK.svans - p.w - 1; if (p.y > tak - 6) p.y = tak - 6 * Math.exp(-(p.y - tak + 6) / 6); }   // mjukt mot marken
    return ut; }
  function kodSvans(f, g, st, sk, over = false) {
    const K = fm.svansKod, H2 = fm.halsKod, r = svansRygg(st, g), N = p => [-Math.sin(p.a), Math.cos(p.a)];
    const upp = r.map(p => { const [nx, ny] = N(p); return [p.x - nx * p.w, p.y - ny * p.w]; }), ner = r.map(p => { const [nx, ny] = N(p); return [p.x + nx * p.w, p.y + ny * p.w]; });
    const kontur = new Path2D(); upp.forEach(q => kontur.lineTo(...q));
    { const e = r[r.length - 1]; for (let a = 0; a <= 8; a++) { const v = -PI / 2 + PI * a / 8; kontur.lineTo(e.x + e.w * Math.cos(e.a + v), e.y + e.w * Math.sin(e.a + v)); } }   // rund spets
    for (let i = ner.length - 1; i >= 0; i--) kontur.lineTo(...ner[i]);
    { const e = r[0]; for (let a = 0; a <= 12; a++) { const v = PI / 2 + PI * a / 12; kontur.lineTo(e.x + e.w * Math.cos(e.a + v), e.y + e.w * Math.sin(e.a + v)); } }   // rund rot (gömd i kroppen)
    kontur.closePath();
    f.save(); f.setTransform(PM); f.lineJoin = 'round'; f.lineCap = 'round';
    if (!over) { sk(true); const T = K.tagg; for (let s = T.fran; s < K.L * T.till; s += T.steg * (1 - 0.35 * s / K.L)) {   // taggar längs ryggen, små och krympande
        const i = s / K.L * 80, k = 1 - s / (K.L * T.till) * 0.7, b = T.bas * k / 2 / (K.L / 80), at = j => upp[Math.max(0, Math.min(80, Math.round(j)))], p = r[Math.round(i)], [nx, ny] = N(p), hH = T.hojd * k * 1.25;
        const a0 = at(i - b), a1 = at(i + b), t = new Path2D(); t.moveTo(a0[0] + nx * 6, a0[1] + ny * 6); t.bezierCurveTo(a0[0] - nx * hH, a0[1] - ny * hH, a1[0] - nx * hH, a1[1] - ny * hH, a1[0] + nx * 6, a1[1] + ny * 6); t.closePath();
        f.fillStyle = H2.taggFarg; f.fill(t); f.strokeStyle = H2.rand; f.lineWidth = 4.5; f.stroke(t); } }
    f.fillStyle = H2.fyll; f.fill(kontur); sk(false);
    f.save(); f.clip(kontur);
    const mage = new Path2D(); ner.forEach(q => mage.lineTo(...q)); for (let i = r.length - 1; i >= 0; i--) { const p = r[i], [nx, ny] = N(p), d = p.w * (1 - 2 * K.mage * (1 - 0.3 * p.u)); mage.lineTo(p.x + nx * d, p.y + ny * d); }
    if (K.mage) { f.fillStyle = H2.mage; f.fill(mage); }   // ljus undersida (mage: 0 = ingen, Sanna 19/12: "no white part in tail")
    f.fillStyle = f.createPattern(korn(), 'repeat'); f.fillRect(-W, -H, 3 * W, 3 * H + TAK);
    { let z = 13; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647; f.fillStyle = 'rgba(120,70,145,0.75)';   // prickband under ryggen, glesnar mot spetsen
      for (let rad2 = 0; rad2 < 2; rad2++) for (let i = 3 + rnd() * 3; i < 60; i += (4.5 + rad2 * 1.5) * (0.8 + rnd() * 0.45)) { const p = r[Math.round(i)], [nx, ny] = N(p), d = -p.w + 15 + rad2 * 13 * (p.w / K.bred) + rnd() * 3, rr = (3.4 - rad2 * 0.8) * (0.45 + 0.55 * p.w / K.bred) * (0.8 + rnd() * 0.4);
        if (rad2 && rnd() < 0.4) continue; f.beginPath(); f.ellipse(p.x + nx * d, p.y + ny * d, rr, rr * 0.9, rnd() * 3, 0, 2 * PI); f.fill(); } }
    const rygg = new Path2D(); upp.forEach(q => rygg.lineTo(...q)); f.strokeStyle = H2.skugga; f.lineWidth = 22; f.stroke(rygg);   // mörkare ryggsida
    f.restore();
    const kanter = new Path2D(); upp.forEach((q, i) => i ? kanter.lineTo(...q) : kanter.moveTo(...q)); ner.forEach((q, i) => i ? kanter.lineTo(...q) : kanter.moveTo(...q));
    { const e = r[r.length - 1]; kanter.moveTo(...upp[upp.length - 1]); for (let a = 0; a <= 8; a++) { const v = -PI / 2 + PI * a / 8; kanter.lineTo(e.x + e.w * Math.cos(e.a + v), e.y + e.w * Math.sin(e.a + v)); } }
    f.strokeStyle = H2.rand; f.lineWidth = 4.5; f.stroke(over ? kanter : kontur);
    f.restore();
    // mask för skarven: svansen från skarv px in, med rund mjuk ände mot kroppen, sidorna 60 px utanför
    const j = Math.round(K.skarv / K.L * 80), mask = new Path2D(), e0 = r[j];
    for (let i = r.length - 1; i >= j; i--) { const p = r[i], [nx, ny] = N(p); mask.lineTo(p.x - nx * (p.w + 60), p.y - ny * (p.w + 60)); }
    for (let a = 0; a <= 12; a++) { const v = -PI / 2 - PI * a / 12; mask.lineTo(e0.x + e0.w * Math.cos(e0.a + v), e0.y + e0.w * Math.sin(e0.a + v)); }
    for (let i = j; i < r.length; i++) { const p = r[i], [nx, ny] = N(p); mask.lineTo(p.x + nx * (p.w + 60), p.y + ny * (p.w + 60)); }
    mask.closePath(); return mask; }
  let SSKARV = null, MBRO = null;
  function lagg(f, st, g, skugga) {   // alla lager bakifrån; skugga = mjuk skugga från varje lager på lagren under
    const sk = on => { f.shadowColor = on && skugga ? SKUGGA : 'transparent'; f.shadowBlur = 9; f.shadowOffsetX = -2; f.shadowOffsetY = 3; };
    const med = (m, fn, klipp) => { f.save(); if (klipp) { f.setTransform(T(g.Mb)); f.clip(klipp); } f.setTransform(T(m)); fn(); f.restore(); };
    sk(false); if (fm.svansKod) { kodSvans(f, g, st, sk); sk(false); } else med(g.Ms, () => f.drawImage(B.svans, 0, 0), BAKOM);
    const benR = (k, bild) => med(g.ben[k].m, () => { f.clip(benKlipp(g.ben[k].k)); f.drawImage(B[bild], BEN[k].dx || 0, BEN[k].dy || 0); });
    benR('BF', 'ben-bort-fram');
    med(g.ben.BB.m, () => { const k = BEN.BB.kopia; f.translate(...BEN.BB.v); f.scale(k.s, k.s); f.translate(-k.fran[0], -k.fran[1]);
      f.clip(benKlipp(g.ben.BB.k / k.s, k)); f.filter = 'brightness(0.86) saturate(1.05)'; f.drawImage(B[k.bild], 0, 0); f.filter = 'none'; });
    sk(true); benR('NF', 'ben-nara-fram'); benR('NB', 'ben-nara-bak');
    const iMax = g.bage.Lx ? halsI(g.bage, HALS.topp, HALS) - Math.round(st.halsKort / HALS.steg) : halsI(g.bage, HALS.topp + st.halsKort, HALS);
    // kodhalsen (mamma) bakom kroppen (Sanna 19/12: "neck behind body"): basen göms under kroppens framdel, kroppen kastar skugga på halsen
    const kodMax = fm.halsKod && Math.min(iMax, halsI(g.bage, HUVUD[1], HALS) - Math.round(st.halsKort / HALS.steg) + 6);   // slutar strax ovanför huvudets fäste
    if (fm.halsKod) { kodHals(f, g, kodMax, sk); sk(true); }
    // kroppen utan halsen ovanför basen; fm.halsKod (mamma): halsens egna klipp; HALS.kxTopp (syskon-1): kx-remsan bort ovanför ryggen
    // kroppen behåller 4 px (kx) under remsornas bakkant så att ryggen inte glipar i små böjar; i stora böjar (huka, plocka, sova) står den remsan
    // annars kvar rak och blir lösa bitar med vit kant bakom halsen (syskonen, 19/12), så den tas bort när halsens topp lutar mer än 6°, utom närmast axeln (30 px), där den täcker glipan i ryggen
    const bojd = Math.abs(g.bage[Math.min(iMax, g.bage.length - 1)].th) > rad(6);
    med(g.Mk, () => { const p = new Path2D(); p.rect(-W, -H - TAK, 3 * W, 3 * H + TAK); if (fm.halsKod) { for (const [y0, y1, x1] of fm.halsKod.klipp) p.rect(HALS.x0, y0, x1 - HALS.x0, y1 - y0); if (fm.halsKod.klippForm) { fm.halsKod.klippForm.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); } } else { p.rect(HALS.x0, 0, HALS.kx - HALS.x0, HALS.klipp); if (HALS.kxTopp) p.rect(HALS.kx, 0, HALS.x1 + 4 - HALS.kx, HALS.kxTopp); else if (bojd) p.rect(HALS.kx, 0, HALS.x1 + 2 - HALS.kx, HALS.klipp - 30); } f.clip(p, 'evenodd'); f.drawImage(B.kropp, 0, 0); });
    // skarven hals–kropp (Sanna 19/12: "better join long neck and body"): halsens nedre del ritas en gång till över kroppen och tonas ut mot basen,
    // så att kroppens kontur inte skär av halsen och halsen växer ut ur axeln utan kant
    if (fm.svansKod) { sk(false); const cv = (SSKARV ||= document.createElement('canvas')); if (cv.width !== f.canvas.width || cv.height !== f.canvas.height) { cv.width = f.canvas.width; cv.height = f.canvas.height; }   // skarven svans–kropp: svansen över kroppens bakdel, mjuk rund ände inne i kroppen
      const o = cv.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, cv.width, cv.height); const mask = kodSvans(o, g, st, () => {}, true);
      o.setTransform(PM); o.globalCompositeOperation = 'destination-in'; o.filter = `blur(${fm.svansKod.mjukKant * PM.a}px)`; o.fillStyle = '#000'; o.fill(mask); o.filter = 'none'; o.globalCompositeOperation = 'source-over';
      f.save(); f.setTransform(1, 0, 0, 1, 0, 0); f.drawImage(cv, 0, 0); f.restore(); }
    if (fm.halsKod) { sk(false); const cv = (HSKARV ||= document.createElement('canvas')); if (cv.width !== f.canvas.width || cv.height !== f.canvas.height) { cv.width = f.canvas.width; cv.height = f.canvas.height; }
      const o = cv.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, cv.width, cv.height); const mitt = kodHals(o, g, kodMax, () => {}, true);
      if (fm.halsKod.mjukKant) { o.setTransform(PM); o.globalCompositeOperation = 'destination-in'; o.filter = `blur(${fm.halsKod.mjukKant * PM.a}px)`; o.fillStyle = '#000'; o.fill(mitt.kant); o.filter = 'none'; o.globalCompositeOperation = 'source-over'; }   // smal mjuk kant runt basen, inte en bred toning
      if (fm.halsKod.skarv) { const [l0, l1] = fm.halsKod.skarv, a = mitt(l0), b = mitt(l1); o.setTransform(PM); o.globalCompositeOperation = 'destination-in';
      const gr = o.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); o.fillStyle = gr; o.fillRect(-W, -H - TAK, 3 * W, 3 * H + TAK); o.globalCompositeOperation = 'source-over'; }   // utan skarv: halsens runda bas syns skarp
      f.save(); f.setTransform(1, 0, 0, 1, 0, 0); f.drawImage(cv, 0, 0); f.restore();
      f.save(); f.setTransform(PM); f.lineCap = 'round'; f.strokeStyle = fm.halsKod.rand; f.lineWidth = 4.5; f.stroke(mitt.fram); f.restore(); }
    if (fm.halsKod?.magBro) { const cv = (MBRO ||= document.createElement('canvas')); if (cv.width !== f.canvas.width || cv.height !== f.canvas.height) { cv.width = f.canvas.width; cv.height = f.canvas.height; }
      const o = cv.getContext('2d'), K = fm.halsKod, p = new Path2D(); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, cv.width, cv.height);
      K.magBro.forEach(q => p.lineTo(...q)); p.closePath(); o.setTransform(T(g.Mk)); o.filter = `blur(${(K.magMjuk || 6) * PM.a}px)`; o.fillStyle = K.mage; o.fill(p); o.filter = 'none';
      o.globalCompositeOperation = 'source-atop'; o.fillStyle = o.createPattern(korn(), 'repeat'); o.fillRect(-W, -H, 3 * W, 3 * H + TAK);
      o.globalCompositeOperation = 'destination-in'; o.drawImage(B.kropp, 0, 0); o.globalCompositeOperation = 'source-over';   // bara inne i kroppen
      f.save(); f.setTransform(1, 0, 0, 1, 0, 0); f.drawImage(cv, 0, 0); f.restore(); }
    // mjuk svansrot (fm.mjukSvans = bredd px; hjälten och den blå, Sanna 19/12 "soften edge against tail"): svansen läggs en gång till över kroppens
    // bakkant, tonad från genomskinlig (bredden in i kroppen) till hel halvvägs till kanten, så att kroppens kontur bleknar in mot svansen i stället för att skära
    if (fm.mjukSvans) { sk(false); const o = O.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, W, H + TAK);
      o.setTransform(T(g.Ms)); o.drawImage(B.svans, 0, 0);
      // krymp kopian 7 px (svansens egen kontur och taggar följer inte med in i kroppen, bara ytan)
      const q = Q.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, W, H + TAK); q.drawImage(O, 0, 0); o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'destination-in';
      for (let a = 0; a < 360; a += 30) o.drawImage(Q, 7 * Math.cos(rad(a)), 7 * Math.sin(rad(a)));
      o.setTransform(T(g.Mk));
      const kant = BAKX + 39, gr = o.createLinearGradient(kant - fm.mjukSvans, 0, kant - fm.mjukSvans / 2, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)');
      o.fillStyle = gr; o.fillRect(-W, -H - TAK, 3 * W, 3 * H + 2 * TAK); o.globalCompositeOperation = 'source-over';
      f.save(); f.setTransform(1, 0, 0, 1, 0, 0); f.drawImage(O, 0, 0); f.restore(); }
    // mjuk mage mot svansen (fm.mjukMage = [x, y, radie] i kroppsbilden; den blå, Sanna 19/12): kroppens tjocka krämband slutar tvärt där den
    // smalare svansen tar vid, så en suddig kopia av figuren läggs över fogen, tonad i en cirkel, bara där figuren redan finns (source-atop)
    if (fm.mjukMage) { const [mx, my, mr] = fm.mjukMage, o = O.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over';
      o.clearRect(0, 0, W, H + TAK); o.filter = 'blur(3px)'; o.drawImage(f.canvas, 0, 0); o.filter = 'none';
      o.setTransform(T(g.Mk)); o.globalCompositeOperation = 'destination-in'; const gr = o.createRadialGradient(mx, my, 0, mx, my, mr);
      gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.5, 'rgba(0,0,0,0.9)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = gr; o.fillRect(mx - mr, my - mr, 2 * mr, 2 * mr);
      o.globalCompositeOperation = 'source-over'; f.save(); f.setTransform(1, 0, 0, 1, 0, 0); f.globalCompositeOperation = 'source-atop'; f.drawImage(O, 0, 0); f.restore(); }
    // halsens remsor (överlappar 3 px så att inga glipor syns i böjen), ingen skugga mellan remsorna
    sk(false);
    // nacken (bara figurer med HALS.kxTopp, syskon-1): ryggen börjar högt uppe på halsen, så när halsen böjs framåt öppnar sig en glipa mellan
    // remsornas bakkant och ryggens raka klippkant (kx). Den fylls med kroppens egen bild.
    if (HALS.kxTopp) { const rygg = [], hals = [];
      for (const r of g.bage) { if (r.y0 > HALS.klipp) continue; if (r.y0 < HALS.kxTopp) break; rygg.push(pt(g.Mk, HALS.kx, r.y0)); hals.push(pt(g.Mb, r.x, r.y)); }
      if (rygg.length > 1) { const p = new Path2D(); [...rygg, ...hals.reverse()].forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath();
        f.save(); f.setTransform(PM); f.clip(p); f.setTransform(T(g.Mk)); f.drawImage(B.kropp, 0, 0); f.restore();
      } }
    // HALS.toppHuvud (syskon-1): remsorna ovanför huvudets fäste ritas med huvudets matris, så den dolda halsbiten under huvudet följer huvudet
    if (!fm.halsKod) for (const [i, r] of g.bage.entries()) { if (i > iMax) break; 
      med(HALS.toppHuvud && r.y0 < HUVUD[1] + st.halsKort ? g.Mh.translate(0, -st.halsKort) : g.Mb.multiply(M().translate(r.x, r.y).rotate(-r.th * 180 / PI).scale(1, r.k).translate(-HALS.sx, -r.y0)), () =>
        f.drawImage(B.kropp, HALS.x0, r.y0 - HALS.steg - 1.5, HALS.x1 - HALS.x0, HALS.steg + 5 + (r.y0 === HALS.bas ? 3 : 0), HALS.x0, r.y0 - HALS.steg - 1.5, HALS.x1 - HALS.x0, HALS.steg + 5 + (r.y0 === HALS.bas ? 3 : 0))); }
    // vikt bakben (st.vik 0–1): närmre bakbenet läggs ovanpå kroppen utan magklippning, benets runda topp blir låret
    // sittande bakben (st.vik 0–1), helt i kod: låret (rund ellips på baken, följer kroppens vinkel) och foten (avlång, platt på marken
    // framför låret, tårna framåt) blir en form med en ytterkontur, fylld med benlagrets målade yta, och kräm-tånaglar som på de målade fötterna.
    if (st.vik > 0.01) { f.save(); f.globalAlpha = Math.min(1, st.vik * 5); f.setTransform(PM);   // låret växer fram ur baken och foten glider fram, i stället för att tonas in
      // fm.lar (syskon-1): figurens eget lår { x, y, rx, ry, bage, kontur, glans, skugga } i stället för hjältens (form och färger); utan det som förut
      const L0 = LARF, LK = L0.kontur || C.kontur, vk = st.vik, LAR = { ...L0, rx: L0.rx * (0.5 + 0.5 * vk), ry: L0.ry * (0.5 + 0.5 * vk), fot: { ...L0.fot, fram: L0.fot.fram * (0.35 + 0.65 * vk), h: L0.fot.h * (0.6 + 0.4 * vk) } };
      if (L0.hel) f.globalAlpha = vk > 0.15 ? 1 : 0;   // hel (den blå): låret krymper helt och försvinner inne i kroppen, i stället för att bli ett genomskinligt spöke
      const [lx, ly] = pt(g.Mk, LAR.x, LAR.y), [ax, ay] = pt(g.Mb, 0, 0), [bx, by] = pt(g.Mb, 1, 0), kv = Math.atan2(by - ay, bx - ax) + rad(LAR.v);
      const mark = BEN.NB.mark, F = LAR.fot, fx0 = lx - F.fram, fx1 = lx + F.bak, fy0 = mark - F.h;
      const lar = new Path2D(); lar.ellipse(lx, ly, LAR.rx, LAR.ry, kv, 0, 2 * PI);
      const fot = new Path2D(); fot.roundRect(fx0, fy0, fx1 - fx0, F.h, F.r ? F.r.map(r => r * F.h) : [F.h * 0.55, 8, 4, F.h * 0.5]);   // F.r: hörnen i fothöjder (fm.lar.fot)
      const ytt = new Path2D(); ytt.addPath(fot); ytt.addPath(lar);
      sk(true); f.fillStyle = C.lar; f.fill(fot); f.fill(lar); sk(false);
      f.strokeStyle = LK; f.lineJoin = 'round'; f.lineCap = 'round'; f.lineWidth = 8; f.stroke(fot); f.stroke(lar);   // ytterkontur 4 px
      for (const p of [fot, lar]) { f.save(); f.clip(p); const [sx, sy, sw, sh] = LAR.yta;
        f.drawImage(B['ben-nara-bak'], sx, sy, sw, sh, lx - LAR.rx - F.fram, ly - LAR.ry, 2 * LAR.rx + F.fram + F.bak, mark - ly + LAR.ry); f.restore(); }
      // foten under låret: mjuk skugga där låret ligger på foten, och tånaglarna längst fram nertill
      f.save(); f.clip(fot); f.fillStyle = C.larSkugga; f.beginPath(); f.ellipse(lx, ly, LAR.rx + 8, LAR.ry + 8, kv, 0, 2 * PI); f.fill(); f.restore();
      f.fillStyle = 'rgb(250,226,208)'; f.strokeStyle = LK; f.lineWidth = 2.2;
      for (let n = 0; n < 3; n++) { const tx = fx0 + 15 + n * 18; f.beginPath(); f.ellipse(tx, mark - 3, 8.5, 11, 0, PI, 2 * PI); f.closePath(); f.fill(); f.stroke(); }
      // låret ovanpå foten: fyll igen och rita lårets kontur (bara framkant och ovansida syns mot foten och kroppen)
      f.save(); f.clip(lar); f.drawImage(B['ben-nara-bak'], ...LAR.yta, lx - LAR.rx, ly - LAR.ry, 2 * LAR.rx, 2 * LAR.ry);
      const gr = f.createRadialGradient(lx - LAR.rx * 0.3, ly - LAR.ry * 0.4, 6, lx, ly, LAR.rx * 1.1);
      const gl = LAR.glans || '255,190,200', sg = LAR.skugga || '150,50,75';   // fm.lar.glans/skugga (syskon-1) som de är; annars färgat som figuren (rosa ljus gav mamma och syskonen ett rosa lår, 19/12)
      const gt = (c, a) => LAR.glans ? `rgba(${c},${a})` : rgbTxt(ton, ...c.split(',').map(Number), a);
      gr.addColorStop(0, gt(gl, 0.35)); gr.addColorStop(0.6, gt(gl, 0)); gr.addColorStop(0.85, gt(sg, 0)); gr.addColorStop(1, gt(sg, 0.22));
      f.fillStyle = gr; f.fill(lar); f.restore();
      f.lineWidth = 4; f.beginPath(); f.ellipse(lx, ly, LAR.rx, LAR.ry, kv, rad(LAR.bage[0]), rad(LAR.bage[1])); f.stroke();
      f.restore(); }
    const vr = VRID ? 1 : 0;   // familjen har alltid det vridna huvudet (Sanna 19/12: "use the turned heads as the default heads … all the time"); sidohuvudet ligger kvar som reserv
    sk(true); med(g.Mh, () => { if (st.huvSpeg > 0.5) { f.translate(1000, 0); f.scale(-1, 1); }   // huvudet vänt bakåt (tittaBakat)
      if (vr < 1) { f.globalAlpha = kl(2 - 2 * vr); f.drawImage(B.huvud, 0, 0); }
      if (vr > 0) { f.globalAlpha = kl(2 * vr); f.drawImage(B['huvud-vriden'], 0, 0); }
      sk(false);
      if (st.ansX || st.ansSk !== 1) { f.translate(450 + st.ansX, 0); f.scale(st.ansSk, 1); f.translate(-450, 0); }   // ansiktet vrids mot kameran (tittaKamera)
      if (vr < 1) { f.globalAlpha = kl(2 - 2 * vr); ansikte(f, st); }
      if (vr > 0) { f.globalAlpha = kl(2 * vr); ansikte(f, st, VRID); }
      f.globalAlpha = 1; });
    sk(false);
  }
  // fm.ligga { tal }: figurens egen liggpose (den blå, 19/12: lång hals, huvudet på marken utan tassen). Tonas in med hur mycket läget ligger (halsKort / ligga.halsKort).
  const ligg = st => { if (!fm.ligga) return st; const w = kl(st.halsKort / POSER.ligga.halsKort), o = { ...st }; for (const n in fm.ligga) o[n] += w * (fm.ligga[n] - POSER.ligga[n]); return o; };
  function rita(ctx, st, opt = {}) {
    st = ligg({ ...NOLL, ...st, t: st.t ?? opt.t ?? 0 }); const g = geometri(st);   // opt.t = tid för tårar, stjärnögon och darr
    const f = F.getContext('2d'), m = Mk.getContext('2d');
    f.setTransform(1, 0, 0, 1, 0, 0); m.setTransform(1, 0, 0, 1, 0, 0); f.clearRect(0, 0, F.width, H + TAK); m.clearRect(0, 0, F.width, H + TAK);
    lagg(f, st, g, true); lagg(m, st, g, false);
    f.setTransform(1, 0, 0, 1, 0, 0); f.globalCompositeOperation = 'destination-in'; f.drawImage(Mk, 0, 0); f.globalCompositeOperation = 'source-over';
    const r = R.getContext('2d'); r.clearRect(0, 0, F.width, H + TAK); r.globalCompositeOperation = 'source-over';
    for (let a = 0; a < 360; a += 15) r.drawImage(Mk, 8 * Math.cos(rad(a)), 8 * Math.sin(rad(a)));
    r.globalCompositeOperation = 'source-in'; r.fillStyle = '#fcfbf7'; r.fillRect(0, 0, F.width, H + TAK); r.globalCompositeOperation = 'source-over';
    // markskugga under figuren: följer kroppens mitt, mindre och ljusare i luften
    const [kx] = pt(g.M0, 660, 600);
    const luft = kl(st.lyft / 120);
    ctx.save(); if (opt.filter) ctx.filter = opt.filter;
    if (opt.markskugga !== false) { ctx.fillStyle = `rgba(60,90,50,${0.18 * (1 - 0.6 * luft)})`; ctx.beginPath(); ctx.ellipse(kx, 680, 240 * (1 - 0.35 * luft), 12, 0, 0, 2 * PI); ctx.fill(); }
    ctx.shadowColor = 'rgba(40,60,30,0.22)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; ctx.drawImage(R, 0, -TAK); ctx.shadowColor = 'transparent';
    ctx.drawImage(F, 0, -TAK); ctx.restore();
    const mun = pt(g.Mh, ...MUNP), [ax, ay] = pt(g.Mh, 0, 0), [bx, by] = pt(g.Mh, 1, 0);
    return { mun, munVinkel: Math.atan2(by - ay, bx - ax), kropp: kx, g };
  }
  return { rita, geometri, fotkoll, bilder: B, form: fm };
}
window.DinoDocka = { ladda, pose, blanda, POSER, RORELSER, NOLL, BEN, UTTRYCK, FAMILJ, puls, ss };
})();
