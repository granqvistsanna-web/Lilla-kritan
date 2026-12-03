// 071 månen/silverplaneten (plan-silverracet.md). Två delar ur samma kod, window.DEL i index.html:
//   DEL 1 (racet-manen/)        sångtid 38,7–65,3 i tagningen "Supersnabba Silver Raket" (2026-12-03, ../../rader.txt; ingen ny-sang.js-karta): vers 2.
//                               Raketen landar på silverplaneten på ekot "Silver planet!", katten letar ("Nu letar vi silver!"). "Titta, smycken!" 47,8:
//                               kistan reser sig ur kratern, ett silverhalsband svävar upp, blänker på ekot och flyger till kattens hals. "Titta, aliens!" 54,3:
//                               två rymdvarelser (mint och lila, silverkulor) kommer upp ur hålet och vinkar med antennerna. "Titta, raketen!" 60,6:
//                               raketen blänker, katten hoppar av glädje till refräng 2 (65,3).
//   DEL 2 (racet-manen/mellan/) sångtid 80,7–89,6 mellanspelet: katten och rymdvarelserna hoppar i takt, rymdvarelserna dyker ner i hålet och kommer
//                               upp med en liten discokula på huvudena, knycker upp den, matchzoom in i kulan till discot (mitt (960, 520), radie 300 på 89,6).
// Tiderna ur ../../rader.txt (whisper, ±0,3 s). Figurerna 327 px (KS 0,46) som i kullen; raketen RS 0,88 (Sanna 2026-12-03 15:10, 1:11 "have rocket be bigger and closer"; förut 0,72).
const DEL = window.DEL || 1;
// Katten ensam på månen (Sanna 2026-12-03: "one character mostly", "maybe just cat on the moon", "only cat gets medal"; vald: katten vinner
// med en nos, hunden vinkar och flyger hem och är tillbaka i discot och på kullen). Hundens raket, hunden och dess medalj ritas inte här.
const ENSAM = true;
const [T0, T1] = { 1: [38.7, 65.3], 2: [80.7, 89.6] }[DEL];   // båda i tagningen Supersnabba Silver Raket (2026-12-03), ingen ny-sang.js-karta
window.DURATION = T1 - T0; window.SANG = [T0, T1];
const KS = 0.46, KH = 711 * KS, GOLV = 905, RS = 0.88;   // raketen x 31–569, toppen y 179
const RF = { k: [300, 905], h: [720, 905] };                     // raketernas fötter: silverraketen till vänster, hundens bredvid
const KR = [1730, 930], HAL = [2080, 948];                        // kratern med kistan; hålet som myntet rullar ner i (DEL 2)
const X = DEL === 1 ? { k: 1400, h: 1475 } : { k: 1470, h: 1140 };   // DEL 2: hjälmarna rör inte varandra // var katten och hunden står
const SKED_L = 105;
let F, RK, RH, K, SKED0, BS = 1;

// --- tiderna ----------------------------------------------------------------------------------------------------------------------
// Dramatik 2026-12-03 (../../drama-forslag.md 1–3, 5, 6): 7b2 står kvar över hela grävandet (sten, sten, glimt), 7c2 (halvnära, närmare) på glimten:
// silverskenet stiger ur gropen och katten gör stora ögon innan kistan kommer (den vida 7c 45,0–47,6 utgår). 7g (hålet) börjar 53,3, när frågan
// är sjungen, så att tittut-leken syns: antennerna sticker upp, den mintgröna tittar upp med ögonen och båda dyker ner före "Titta, aliens!".
const ID1 = [['7a', 38.7], ['7b', 40.8], ['7b2', 43.3], ['7c2', 46.3], ['7d', 47.6], ['7e', 51.1], ['7f', 52.0], ['7g', 53.3], ['7h', 56.2], ['7i', 58.7], ['7j', 60.4], ['7k', 62.6]];
// Sanna 2026-12-03 15:10 (0:50 "polish transition", 1:13 "polish transition going in to the rocket"): katten går ut och in bakom raketen som på kullen,
// utan klipp. Ut (7a–7b, en tagning): katten tittar ut i fönstret, dyker ner (DUCK), kommer fram bakom raketens högra sida med spaden och skuttar
// till sin plats (UT) medan kameran glider från raketen till 7b. In (7k, en tagning): katten skuttar bakom raketen, kameran följer, huvudet dyker
// upp i fönstret utan hjälm (POP) och raketen lyfter. Bakom raketen ligger katten i RK.bak (först i raketens grupp, klippt under fenorna).
const UTX = u => { const n = Math.min(1, Math.floor(u * 2)), f = u * 2 - n; return u >= 1 ? 1 : (n + (1 - Math.cos(Math.PI * f)) / 2) / 2; };   // två skutt, x mjukt i varje
const DUCK = [40.25, 40.5], UT = [40.55, 41.85], POP = [63.95, 64.3], BAKX = 300 + 0.5 * 612 * RS + 230;   // BAKX: till vänster om den ligger katten bakom raketen
// Sanna 2026-12-03 14:20, 1:12 "cat go inside rocket and fly away no transition needed": i 7k skuttar katten till raketen (rymdvarelserna hoppar
// och vinkar kvar), in bakom den och upp i fönstret, raketen lyfter och flyger rakt upp ur bild före refräng 2 (hårt klipp)
const SKUTT = [62.75, 63.85], SKUTT_X = 300, LYFT = 64.5;
const LAND = { k: 39.85, h: 40.05 }, GLIMT = 46.3, SMY = 47.8, SMY2 = 50.3, MED = { k: [50.6, 51.1] }, MED2 = 51.4;   // smyckena: "Titta, smycken!", ekot "Supersnygga silver smycken!"
const UPPM = [SMY + 0.55, SMY + 1.0], S_TOPP = 585, S_SK = KS * 1.08;   // mindre när det svävar (Sanna 2026-12-03 17:25, 0:58 "necklace a bit smaller"; förut KS 1,4, toppen 545)   // halsbandet svävar upp ur kistan, blänker på ekot, flyger till halsen
const A_RUM = 53.2, A_UPP = [[54.3, 54.85], [54.6, 55.15]], A_HEJ = 55.9, A_X = [HAL[0] - 74, HAL[0] + 74], A_S = 0.72;   // "Titta, aliens!", ekot "Supersnälla silver aliens!"
// spaden (Sanna 2026-12-03 12:28, 0:55 "maybe cat has a spade and dig on moon"): katten har en röd spade (ritad i kod) när den letar,
// gräver tre tag i takt (böjer sig, spadens spets når marken, aldrig genom den, damm och små stenar sprätter), på glimten sätter den spaden i marken
// och tittar mot kratern; spaden står kvar där resten av vers 2 och i mellanspelet.
const SP_L = 175;
// QA 2026-12-03 fel 5: katten står vid kratern (X.k 1400, förut 1180) och gräver i kraterns botten, där kistan sedan kommer upp (kistan x 1633–1828);
// spaden lyfts ur gropen och sätts i marken vid kattens högra fot, lutad mot den, fri från kistan (PARK = spetsen, lutning i grader)
const GRAV = [KR[0] - 80, KR[1] - 18], TAG = [43.75, 44.86, 45.97], SATT = [46.15, 46.5], PARK = [X.k + 185, GOLV + 4, 9];   // gropen; tagen (vartannat slag); spaden sätts i marken
const tagK = t => TAG.reduce((m, a) => Math.max(m, t < a ? del(a - 0.42, a, t) ** 1.4 : 1 - del(a + 0.08, a + 0.6, t)), 0);   // 0 upprätt, 1 nere vid marken
const VAND = [59.4, 59.8], RAK = 60.6, RAK2 = 62.8, HOPP = [63.4, 64.4];   // alla vänder sig mot raketen, "Titta, raketen!", ekot "Supersnabba silver raket!"
// mellanspelet 80,7–89,6 (8,9 s utan sång, Sanna 2026-12-03 "Rework the break"): katten och rymdvarelserna hoppar i takt (8a), rymdvarelserna dyker
// ner i hålet, det bubblar (8b), de kommer upp med en liten discokula mellan huvudena (8c), katten jublar (8d), de knycker upp kulan som
// svävar och snurrar, och kameran zoomar in i den till discokulan (8e, matchklipp: mitt (960, 520), radie 300 på 89,6). Slagen: 29,92 + n·0,557.
// Dramatik 2026-12-03 (../../drama-forslag.md 7, "kulan rullar iväg"): rymdvarelserna kommer upp 0,6 s tidigare (ett bubbel i stället för två),
// skuttar av glädje och tappar kulan (TAPP). Den landar framför hålet (NEDSLAG), rullar framför kistan till katten, som stoppar den med foten
// (STOPP), tittar på rymdvarelserna och sparkar tillbaka den i en hög, långsam båge (SPARK). De nickar upp den (KAST) och den svävar som förut.
// Kattens jubel i halvbild (8d) utgick. Kulan rullar på en linje framför kistan (GY), så att den aldrig går genom den.
const ID2 = [['8a', 80.7], ['8b', 83.3], ['8c', 84.45], ['8c2', 85.05], ['8e', 86.6]];
const B_HOPP = [81.16, 82.28], DYK = [82.85, 83.25], BUBB = 83.4, B_UPP = [83.9, 84.45], B_BLANK = 84.55, KAST = [87.55, 88.0], MATCH = [88.3, 89.6];
const B_R = 46, B_SVAV = [1960, 430];   // kulans radie i världen; där den svävar efter kastet
const TAPP = 84.85, NEDSLAG = 85.45, STOPP = 86.2, SPARK = 86.65, RULL = [1875, 1561], GY = GOLV + 76 - B_R;   // kulan landar vid RULL[0] och stannar under foten vid RULL[1]
// --- hjälpare -----------------------------------------------------------------------------------------------------------------------
const bojO = b => ({ upp: -0.8 * b, rikt: 0.6 * b, strack: -0.04 * b, bred: 0.03 * b, armar: [8, lerp(8, 0, b)] });
// en punkt i figurens riggpixlar (i .kropp, följer böj och sträck) → världen
const varld = (fig, x, y) => { const m = $('kamera').getCTM().inverse().multiply(kropp(fig).getCTM()), p = new DOMPoint(x, y).matrixTransform(m); return [p.x, p.y]; };
// kattens svans och öron (Sanna 2026-12-03 "polish cat tail and ears"): svansen lutas ut och ner från kroppen, så att den vita spetsen
// inte står upp bredvid tassen som en andra tass eller sticker ut över hjälmens kant; den svänger lugnt i takt och viftar till på saken.
// Öronen spetsas på varje upptäckt (sked, mynt, medalj) och släpar efter, ibland vickar ett öra för sig.
// Nya kodsvansen (2026-12-03, varld.js): ingen förskjutning ner längre (den hängde under kroppen), flyttad 120 px ut och lutad ca 10° (mellanspelet: ingen flytt och lite in, kistan står tätt bredvid), så att den går fri från armen med saken och hjälmen.
// QA 2026-12-03 fel 5: i vers 2 (DEL 1) står spaden vid kattens högra sida, där svansen satt (svansens spets stack upp bakom skaftet och såg ut
// att hålla spaden). Från 7b (katten kliver ut med spaden) lutas svansen därför in bakom kroppen: ingen flytt ut och ca 60° in runt roten (640, 772), så att spetsen göms bakom
// kroppen och bara en kort båge syns vid höften, fri från skaftet. (Speglad till vänster sida provades: den såg ut som en andra arm.)
function kattSvans(fig, vift = []) {
  const in_ = DEL === 1 && NU >= ID1[1][1];
  const v = 10 + 3 * Math.sin(2 * Math.PI * (NU - TAKT0 - 0.3) / (2 * BEAT)) + vift.reduce((m, a) => m + 9 * bump(a, a + 0.6, NU) * Math.sin(2 * Math.PI * (NU - a) / 0.3), 0);
  fig.g.querySelectorAll('.tail').forEach(e => e.setAttribute('transform', `translate(${DEL === 2 || in_ ? 0 : 120} 0) rotate(${f1(DEL === 2 ? v - 16 - 22 * puls(SPARK - 0.3, SPARK - 0.05, SPARK + 0.35, SPARK + 0.7, NU) : in_ ? v - 70 : v)} ${in_ ? '640 772' : '758 730'}) ` + (e.getAttribute('transform') || '').replace(/^translate[^)]*\) rotate\([^)]*\) /, '')));
}
const kattOron = (spets = [], ledsen = 0) => { const s = spets.reduce((m, a) => Math.max(m, puls(a - 0.05, a + 0.15, a + 0.7, a + 1.2, NU)), 0),
  vick = k => 7 * bump(k, k + 0.35, (NU % 3.7) + (k ? 0 : 1.6)) ;
  return [-4 - 9 * s + vick(0) + 12 * ledsen, -4 - 9 * s + vick(1.9) + 12 * ledsen]; };
const vaggar = (t, a = 1) => Math.sin(2 * Math.PI * (t - 0.2) / (2 * BEAT)) * a;   // medaljen svänger i takt när figuren rör sig

// raketerna: kommer ner ur rymden och landar (studs), lågan slocknar; katten och hunden i fönstren tills klippet 7b
function raketer(t) {
  let rok = '';
  // ensam: hundens raket landar inte, den syns liten högt uppe när katten landar och svänger iväg hem (vinkar inte, för liten), 36,4–38,3
  const hq = 0;   // ingen hund och ingen andra raket alls (Sanna 2026-12-03 "skip the dog and second rocket overall")
  RH.g.style.display = !ENSAM || (hq > 0 && hq < 1) ? '' : 'none';
  if (hq > 0 && hq < 1) { const x = lerp(820, 2250, sm(hq)), y = lerp(250, 40, hq) - 70 * Math.sin(Math.PI * hq); stallRaket(RH, x, y, 35 + 30 * hq, 0.3, 1);
    const nz = RH.tillVarld(RAKET.munstycke); rok += laga(nz[0], nz[1] - 3, 35 + 30 * hq, 40, t); }
  for (const [n, R] of ENSAM ? [['k', RK]] : [['k', RK], ['h', RH]]) {
    const t0 = LAND[n] - 1.15, u = kl((t - t0) / (LAND[n] - t0)), y = lerp(-560, RF[n][1], 1 - Math.pow(1 - u, 3));
    const studs = 1 - 0.05 * bump(LAND[n], LAND[n] + 0.25, t) + 0.025 * bump(LAND[n] + 0.25, LAND[n] + 0.55, t);
    const upp = DEL === 1 && t > LYFT ? 1800 * ((t - LYFT) / 1.0) ** 2 + 6 * bump(LYFT - 0.25, LYFT, t) : 0;   // lyfter: långsamt först, sedan fort ur bild
    stallRaket(R, RF[n][0], (DEL === 1 ? y : RF[n][1]) - upp, 0, RS, DEL === 1 ? studs : 1);
    if (DEL === 1 && t > LYFT - 0.3) { const nz = R.tillVarld(RAKET.munstycke); rok += laga(nz[0], nz[1] - 6, 0, 60 + 80 * del(LYFT - 0.3, LYFT + 0.3, t), t);
      for (const [k, dx] of [[0, -1], [1, 1], [2, -0.5], [3, 0.6]]) { const q = (t - LYFT + 0.2 - 0.08 * k) / 1.2; if (q > 0 && q < 1) rok += puff(RF[n][0] + dx * (60 + 200 * sm(q)), RF[n][1] - 10 - 30 * sm(q), 26 + 44 * sm(q), 1 - sm((q - 0.5) / 0.5)); } }
    if (DEL === 1) { const nz = R.tillVarld(RAKET.munstycke); rok += laga(nz[0], nz[1] - 6, 0, 90 * (1 - del(LAND[n] - 0.5, LAND[n], t)), t);
      for (const [k, dx] of [[0, -1], [1, 1], [2, -0.4], [3, 0.5]]) { const q = (t - LAND[n] + 0.1 - 0.1 * k) / 2.0; if (q > 0 && q < 1) rok += puff(RF[n][0] + dx * (50 + 190 * sm(q)), RF[n][1] - 10 - 34 * sm(q), 24 + 40 * sm(q), 1 - sm((q - 0.5) / 0.5)); } }
    glans(R, -1, t);
  }
  $('rok').innerHTML = rok;
}

// --- DEL 1: vers 2 ------------------------------------------------------------------------------------------------------------------
// halsbandet utanför katten (null = i kistan eller redan på halsen)
function smycke(t) {
  const y0 = KR[1] + 32 - 74 * 1.25 - 10, sv = u => S_TOPP + 10 * Math.sin(2 * Math.PI * (u - UPPM[1]) / 1.2);
  if (t < UPPM[0] || t >= MED.k[1]) return null;
  if (t < UPPM[1]) { const q = del(UPPM[0], UPPM[1], t); return { x: KR[0], y: lerp(y0, S_TOPP, 1 - (1 - q) ** 3), s: S_SK, v: 0 }; }
  if (t < MED.k[0]) return { x: KR[0], y: sv(t), s: S_SK, v: 6 * Math.sin(t * 2.2) };
  // QA 2026-12-03 fel 2: flyger i en båge ner och runt, utanför hjälmen (under och till höger om den), och kommer upp på bröstet underifrån;
  // ändarna glider in under hjälmens krage (#flyg klipps mot hjälmen, se halsKlipp). Förut gick det rakt över glaset och ansiktet.
  const q = sm(del(MED.k[0], MED.k[1], t)), [mx, my] = varld(F.k, ...MED_P), p0 = [KR[0], sv(MED.k[0])], c = [mx + 300, my + 330];
  return { x: (1 - q) ** 2 * p0[0] + 2 * q * (1 - q) * c[0] + q * q * mx, y: (1 - q) ** 2 * p0[1] + 2 * q * (1 - q) * c[1] + q * q * my, s: lerp(S_SK, KS, q), v: 14 * Math.sin(Math.PI * q) };
}
// hjälmens bubbla och krage i världen (HJALM i saker.js: mitt (510, 390), radie 350, kragen ner till ca 676): det flygande halsbandet klipps
// bort där, så att det aldrig ligger framför glaset och ser ut att gå in under kragen när det landar
function halsKlipp(fig) { const C = [510, 390], r = 350, y = 560, a0 = Math.asin((y - C[1]) / r), pts = [];
  for (let i = 0; i <= 24; i++) { const a = Math.PI + a0 - (Math.PI + 2 * a0) * i / 24; pts.push([C[0] + r * Math.cos(a), C[1] - r * Math.sin(a)]); }   // från vänster kant över toppen till höger kant
  for (let i = 0; i <= 8; i++) { const u = i / 8, x = (1 - u) ** 2 * 824 + 2 * u * (1 - u) * 510 + u * u * 196, yy = (1 - u) ** 2 * 572 + 2 * u * (1 - u) * 680 + u * u * 572; pts.push([x, yy]); }   // kragens nederkant tillbaka
  return `M-3000 -3000H6000V6000H-3000Z M${pts.map(p => varld(fig, ...p).map(f1).join(' ')).join('L')}Z`; }
// rymdvarelserna: hur högt uppe (0 = nere i hålet); den första tittar upp med antennerna när hålet bubblar
// tittut (KIK: de dyker ner igen). Den lila är blyg: kommer upp till ögonen på "aliens" och reser sig helt först när den gröna står uppe (BLYG).
const KIK = [54.05, 54.22], BLYG = [55.45, 55.85];
const aUpp = (i, t) => { const [a, b] = A_UPP[i], upp = (p, q) => 1 - (1 - del(p, q, t)) ** 3;
  if (t < a) return (i ? 0.42 * del(53.55, 53.8, t) : 0.44 * del(53.4, 53.65, t) + 0.16 * del(53.75, 53.9, t)) * (1 - del(...KIK, t));   // 0,44: antennerna över kanten, 0,6: ögonen
  if (i) return lerp(0.6 * upp(a, 55.0), 1, upp(...BLYG)) * (1 + 0.08 * bump(BLYG[1] - 0.1, BLYG[1] + 0.3, t));
  return upp(a, b) * (1 + 0.08 * bump(b - 0.1, b + 0.3, t)); };
// silverglimtar som tindrar hela tiden på halsbandet och mynten i kistan (Sanna 2026-12-03 12:28, 1:35 "add more shine to silver things"): var punkt får en
// mjuk fyrspetsig glimt på 0,5 s i egen takt (1,4–2,4 s), ett par åt gången, aldrig blinkande
const glimtar = (pts, t, r0 = 24) => pts.map(([x, y], i) => { const per = 1.4 + slump(i * 3.1) * 1.0, u = (((t + slump(i * 7.7) * per) % per) + per) % per / 0.65; return u >= 1 ? '' : silverGnista(x, y, r0 * Math.sin(Math.PI * u) * (0.8 + 0.4 * slump(i)), 40 * u); }).join('');
const halsPunkter = fig => [[-0.62, 0.62], [-0.35, 0.86], [0, 1.0], [0.35, 0.86], [0.62, 0.62], [0.1, 1.25]].map(([a, b]) => varld(fig, 512 + a * 150, MED_P[1] + b * 120));
const kistPunkter = () => [[-46, -30], [-12, -42], [22, -38], [44, -26], [-28, -18], [6, -24]].map(([dx, dy]) => [KR[0] + dx * 1.25, KR[1] + 32 - 74 * 1.25 + dy]);
function spadeSvg(x, y, a) {   // ren spade i kod (Sanna 2026-12-03 "draw new more clean spade in code"): T-handtag, gult skaft, rött rundat blad med ett blänk; origo = greppet, spetsen SP_L rakt ner
  const L = SP_L, bt = L * 0.56, bw = L * 0.21, sw = L * 0.06;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(-a)})"><rect x="${f1(-L * 0.14)}" y="${f1(-sw * 0.9)}" width="${f1(L * 0.28)}" height="${f1(sw * 1.8)}" rx="${f1(sw * 0.9)}" fill="#F2C94C"/>
    <rect x="${f1(-sw / 2)}" y="0" width="${f1(sw)}" height="${f1(bt + 6)}" fill="#F2C94C"/><rect x="${f1(-sw / 2 + 2)}" y="2" width="${f1(sw * 0.3)}" height="${f1(bt)}" fill="#FFE38A" opacity="0.8"/>
    <path d="M${f1(-bw)} ${f1(bt)} H${f1(bw)} V${f1(bt + L * 0.18)} Q${f1(bw)} ${f1(L * 0.9)} 0 ${f1(L)} Q${f1(-bw)} ${f1(L * 0.9)} ${f1(-bw)} ${f1(bt + L * 0.18)} Z" fill="#E5483B" stroke="#E5483B" stroke-width="6" stroke-linejoin="round"/>
    <path d="M${f1(-bw * 0.6)} ${f1(bt + L * 0.06)} V${f1(bt + L * 0.2)} Q${f1(-bw * 0.55)} ${f1(L * 0.82)} ${f1(-bw * 0.2)} ${f1(L * 0.9)}" fill="none" stroke="#FF8A7A" stroke-width="${f1(L * 0.035)}" stroke-linecap="round" opacity="0.8"/></g>`; }
// gropen, dammet och stenarna (utan vit kant, bakom katten)
// QA 2026-12-03 fel 5: gropen ligger i kraterns botten där kistan kommer upp, högen till vänster om den (mot katten, inte där kistan reser sig),
// i silverplanetens färger; allt tonas bort när kistan reser sig ur gropen
function grav(t) { const n = TAG.filter(a => t >= a).length, dj = n / 3, ut = 1 - del(SMY - 0.3, SMY + 0.1, t); let h = '';
  if (ut <= 0) return '';
  if (dj > 0) h += `<ellipse cx="${GRAV[0] + 4}" cy="${GRAV[1] + 4}" rx="${f1(18 + 26 * dj)}" ry="${f1(5 + 6 * dj)}" fill="#7F8898" opacity="0.85"/><path d="M${f1(GRAV[0] - 30 - 10 * dj)} ${GRAV[1] + 8} q${f1(-26 - 14 * dj)} ${f1(-16 - 12 * dj)} ${f1(-56 - 26 * dj)} 0 z" fill="#B7BECB"/>`;
  for (const a of TAG) { const q = (t - a) / 0.9; if (q <= 0 || q >= 1) continue;
    h += puff(GRAV[0] + 30 * sm(q), GRAV[1] - 8 - 24 * sm(q), 14 + 26 * sm(q), 0.9 * (1 - sm((q - 0.4) / 0.6)));
    for (let i = 0; i < 4; i++) { const v = slump(a * 7 + i), vx = 60 + 110 * v, vy = 240 + 120 * slump(i + a), tt = q * 0.9;
      h += `<circle cx="${f1(GRAV[0] + 20 + vx * tt)}" cy="${f1(Math.min(GRAV[1] + 6, GRAV[1] - 10 - vy * tt + 600 * tt * tt))}" r="${f1(5 + 4 * v)}" fill="${i % 2 ? '#9EA6B4' : '#C9CFD9'}" opacity="${f1(1 - sm((q - 0.7) / 0.3))}"/>`; } }
  // "inte silver": de två första tagen ger var sin vanliga gråsten som hoppar upp ur gropen och blir liggande till höger i kratern; de darrar när gropen lyser
  for (const k of [0, 1]) { const a = TAG[k] + 0.05; if (t < a) continue; const q = kl((t - a) / 0.6), dr = del(GLIMT, GLIMT + 0.4, t) * Math.sin(2 * Math.PI * 7 * t + k);
    h += `<g transform="translate(${f1(lerp(GRAV[0] + 20, GRAV[0] + 200 + 50 * k, q) + 1.5 * dr)} ${f1(lerp(GRAV[1] - 10, GRAV[1] + 14, q) - 170 * Math.sin(Math.PI * q))}) rotate(${f1(200 * sm(q) + 25 * k)})"><ellipse rx="${28 - 4 * k}" ry="${21 - 3 * k}" fill="#7F8898"/><ellipse cx="-6" cy="-6" rx="${13 - 2 * k}" ry="7" fill="#AEB7C6"/></g>`; }
  return `<g opacity="${f1(ut)}">${h}</g>`; }
function del1(id) {
  raketer(NU);
  for (const [k, a] of [[0, 53.3], [2, 53.55]]) { const q = (NU - a) / 0.9; if (q > 0 && q < 1) $('rok').innerHTML += puff(HAL[0] + (k - 1) * 70, HAL[1] - 20 - 60 * sm(q), 22 + 26 * sm(q), 1 - sm((q - 0.4) / 0.6)); }   // hålet bubblar (som i mellanspelet)
  const hem = id === '7k' && NU >= POP[0], fonster = NU < DUCK[1] || hem, ute = NU >= UT[0] && !hem, inne = !ute, Lk = F.k.L;
  F.ki.vis(fonster); F.k.vis(ute); F.hi.vis(false); F.h.vis(false);
  F.ki.g.querySelectorAll('.hjalm').forEach(e => e.style.display = hem ? 'none' : '');   // utan hjälm inne i raketen på väg hem
  if (NU < DUCK[1]) { stallKatt(F.ki, 120 * sm(del(...DUCK, NU))); F.ki.rita(ans(F.ki.L, 'glad', 'jatteglad', 0.6), pos(F.ki.L, { rikt: 0.3 + 0.3 * del(...DUCK, NU), oron: [-3, -3] }, liv(0.5)), false); }   // dyker ner i fönstret
  if (hem) { stallKatt(F.ki, 120 * (1 - del(...POP, NU)) ** 2); F.ki.rita(ans(F.ki.L, 'glad', 'jatteglad', 1), pos(F.ki.L, { rikt: 0.2, armar: [8 + vink(LYFT - 0.2, 65.3), 8], oron: [-5, -5] }, liv(0.5)), false); medaljPa(F.ki, 0, 0); }   // dyker upp
  // katten: tittar runt (letar), mot kratern på glimten, upp på halsbandet, jublar när det sitter på; mot hålet, jublar åt rymdvarelserna;
  // tittar runt igen på frågan och vänder sig mot raketen; glädjehopp
  const runt = (t0, fas = 0, a = 0.5) => a * Math.sin(2 * Math.PI * (NU - t0) / (4 * BEAT) + fas);
  const tKr = del(GLIMT, GLIMT + 0.35, NU) * (1 - del(MED.k[1], MED.k[1] + 0.4, NU)), tHal = del(A_RUM, A_RUM + 0.35, NU) * (1 - del(...VAND, NU)), tRak = del(...VAND, NU);
  const upp = del(UPPM[0], UPPM[1], NU) * (1 - del(MED.k[0], MED.k[1], NU));
  const jubel = [MED.k[1], A_UPP[1][1], RAK + 0.3].reduce((m, a) => m + bump(a, a + 0.5, NU), 0), sk = del(...SKUTT, NU), hopp = sk > 0 && sk < 1 ? 34 * Math.abs(Math.sin(3 * Math.PI * sk)) : 0;   // skuttar till raketen (tre skutt)
  let fk = ans(Lk, 'nyfiken', 'glad', del(43.3, 43.7, NU));
  if (NU >= GLIMT) fk = NU < SMY + 0.4 ? ans(Lk, 'nyfiken', 'forvanad', del(GLIMT + 0.1, GLIMT + 0.45, NU)) : ans(Lk, 'forvanad', 'jatteglad', del(SMY + 0.4, SMY + 0.8, NU));   // stora ögon när gropen lyser
  if (NU >= MED.k[0] - 0.4 && NU < MED.k[1] + 0.2) fk = ans(Lk, 'forvanad', 'jatteglad', del(MED.k[1] - 0.1, MED.k[1] + 0.2, NU));
  if (NU >= A_RUM) fk = ans(Lk, 'glad', 'forvanad', del(A_RUM, A_RUM + 0.25, NU) * (1 - del(A_UPP[0][1], A_UPP[0][1] + 0.3, NU)));
  if (NU >= A_UPP[0][1]) fk = ans(Lk, 'forvanad', 'jatteglad', del(A_UPP[0][1], A_UPP[0][1] + 0.3, NU));
  if (id === '7i') fk = ans(Lk, 'glad', 'nyfiken', 0.7);
  if (NU > UT[0] && NU < UT[1] + 0.3) fk = ans(Lk, 'glad', 'jatteglad', 0.5);   // glad när den skuttar ut
  if (NU >= RAK) fk = ans(Lk, 'nyfiken', 'jatteglad', del(RAK, RAK + 0.3, NU));
  if (id === '7e') fk = kawaii(ans(Lk, 'glad', 'jatteglad', 1), NU >= 51.3 && NU < 51.9 ? 1 : 0);   // hårt byte, aldrig halva ögon (QA 2026-12-03)
  if (id === '7h') fk = kawaii(ans(Lk, 'glad', 'jatteglad', 1), NU >= 56.55 && NU < 58.4 ? 1 : 0);
  const graver = !inne && NU >= ID1[2][1] && NU < SATT[1], gk = graver ? 1 - del(GLIMT - 0.1, GLIMT + 0.2, NU) : 0;   // gräver från 7b2 till glimten
  if (graver && NU < GLIMT) fk = ans(Lk, 'nyfiken', 'glad', 0.5 + 0.5 * TAG.reduce((m, a) => m + bump(a, a + 0.5, NU), 0));
  const nej = graver ? bump(TAG[0] + 0.45, TAG[0] + 1.0, NU) + bump(TAG[1] + 0.45, TAG[1] + 1.0, NU) : 0;   // "inte silver": tittar efter stenen, öronen sjunker lite
  if (nej > 0) fk = ans(Lk, 'nyfiken', 'ledsen', 0.22 * nej);   // bara en aning: över ca 0,3 sluts ögonen
  fk = { ...fk, titt: [8 * (tKr + tHal) - 9 * tRak, -12 * upp + 0]  };
  if (gk > 0) fk = { ...fk, titt: [lerp(fk.titt[0], 7 + 5 * nej, gk), lerp(fk.titt[1], 9 - 4 * nej, gk)] };
  const rikt = id === '7b' ? runt(40.8) : id === '7i' && NU < VAND[0] ? runt(58.7, 1.2, 0.4) : 0.3 + 0.3 * (tKr + tHal) - 0.9 * tRak;
  const arm = 8 + 40 * Math.min(1, jubel);
  // ut bakom raketen (UT) och in igen (SKUTT): skutt i månens tyngd; till vänster om BAKX ligger katten bakom skrovet
  const ux = del(...UT, NU), xk = NU < ID1[5][1] ? lerp(RF.k[0], X.k, UTX(ux)) : lerp(X.k, SKUTT_X, sm(sk)), bak = ute && xk < BAKX;
  // Sanna 2026-12-03 17:25, 0:50 "maybe 2 big moon jumps": två stora, långsamma skutt i månens tyngd (parabel, 150 px) i stället för tre små;
  // x går mest i luften (UTX), en liten huk före varje skutt och en studs när den landar
  const landUt = [-0.1, 0.5, 1.0].reduce((m, k) => m + bump(UT[0] + k * (UT[1] - UT[0]) - 0.05, UT[0] + k * (UT[1] - UT[0]) + 0.2, NU), 0);   // huk före, studs i landningen
  const jn = ux * 2, jf = jn - Math.floor(jn), hoppUt = ux > 0 && ux < 1 ? 150 * 4 * jf * (1 - jf) : 0;
  { const par = bak ? RK.bak : $('figurer'); if (F.k.g.parentNode !== par) par.insertBefore(F.k.g, bak ? RK.baksp : null); }
  if (ute) { if (bak) F.k.stall((xk - RF.k[0]) / RS + RAKET.mitt[0], RAKET.fot, KS / RS); else F.k.stall(xk, GOLV, KS);
    F.k.rita(fk, pos(Lk, { rikt: ux > 0 && ux < 1 ? 0.5 : rikt, upp: 0.6 * upp, armar: [arm, arm], oron: kattOron([43.5, GLIMT, SMY, MED.k[1], A_RUM, A_UPP[0][0], RAK], 0.6 * nej),
    lyft: -hopp - hoppUt - 40 * jubel, strack: -0.07 * landUt, bred: 0.05 * landUt }, liv(0.5))); kattSvans(F.k, [SMY + 0.2, MED.k[1], A_UPP[0][1], RAK + 0.2]); if (graver) bojKatt(F.k, 0.55 * tagK(NU) * (1 - del(...SATT, NU))); }
  // halsbandet: svävar ur kistan (klippt vid kistans framkant), blänker på ekot, flyger till halsen och sitter sedan kvar och svänger
  const KF = KR[1] + 32 - 74 * 1.25, sb = 0.3 + 0.7 * bump(SMY2 - 0.3, SMY2 + 0.9, NU), sl = smycke(NU);
  if (inne || NU < MED.k[1]) iKropp(F.k, 'medalj', '');
  else medaljPa(F.k, 8 * Math.exp(-(NU - MED.k[1]) * 2) * Math.sin((NU - MED.k[1]) * 9) + 4 * vaggar(NU, del(SKUTT[0] - 0.3, SKUTT[0], NU)), bump(MED2 - 0.2, MED2 + 0.8, NU) + bump(MED.k[1], MED.k[1] + 0.6, NU));
  // samma form hela vägen som på halsen (medaljSvg(..., true): U-öglan med hänget), så att den inte byter form mellan klippen (QA fel 2)
  $('flyg').innerHTML = !sl ? '' : `<clipPath id="kistkant"><rect x="${KR[0] - 400}" y="-2000" width="800" height="${f1(KF + 2000)}"/></clipPath>
    <clipPath id="hjalmklipp"><path clip-rule="evenodd" d="${halsKlipp(F.k)}"/></clipPath><g clip-path="url(#${NU < UPPM[1] ? 'kistkant' : 'hjalmklipp'})">
    <g transform="translate(${f1(sl.x)} ${f1(sl.y)}) rotate(${f1(sl.v)}) scale(${sl.s.toFixed(4)})">${medaljSvg(MED_L, sb, true)}</g></g>`;
  // Sanna 2026-12-03 14:20, 0:50 "have cat exit with spade in hand": spaden hänger i tassen redan när katten har klivit ut (7b), före grävandet
  // spaden: i tassen medan katten gräver (spetsen mot gropen, aldrig under marken), sedan satt i marken
  let sp = '';
  if ((ute || NU >= SATT[1]) && NU >= UT[0]) { const pa = PARK[2] * Math.PI / 180, fast = [PARK[0] - SP_L * Math.sin(pa), PARK[1] - SP_L * Math.cos(pa), PARK[2]];   // stående i marken vid kattens fot, lutad mot katten
    let held = null; if (NU < SATT[1]) { const [px, py] = tass(F.k), dy = GRAV[1] - py, a = dy >= SP_L ? 8 : Math.asin(kl(Math.sqrt(Math.max(0, SP_L * SP_L - dy * dy)) / SP_L)) * 180 / Math.PI; held = [px, py, Math.min(a, 62)]; }
    const q = sm(del(...SATT, NU)), v = held ? held.map((h, i) => lerp(h, fast[i], q)) : fast;
    if (q > 0 && held) { const tip = [lerp(GRAV[0], PARK[0], q), lerp(GRAV[1], PARK[1], q) - 70 * Math.sin(Math.PI * q)], a = v[2] * Math.PI / 180;   /* lyfts ur gropen i en båge */ v[0] = lerp(v[0], tip[0] - SP_L * Math.sin(a), q); v[1] = lerp(v[1], tip[1] - SP_L * Math.cos(a), q); }
    sp = spadeSvg(...v); }
  if (bak) { RK.baksp.innerHTML = `<g transform="translate(${RAKET.mitt[0]} ${RAKET.fot}) scale(${(1 / RS).toFixed(4)}) translate(${-RF.k[0]} ${-RF.k[1]})">${sp}</g>`; sp = ''; } else RK.baksp.innerHTML = '';   // spaden följer med bakom skrovet
  $('sked').innerHTML = sp; if ($('grav')) $('grav').innerHTML = NU >= ID1[2][1] ? grav(NU) : '';
  // kistan: nere i kratern tills "Titta, smycken!", reser sig, locket öppnas, silvret blänker på ekot
  const fram = 1 - (1 - del(SMY - 0.25, SMY + 0.3, NU)) ** 3, lock = del(SMY + 0.1, SMY + 0.75, NU), mg = bump(SMY2 - 0.3, SMY2 + 0.9, NU) + 0.4 * bump(SMY + 0.5, SMY + 1.2, NU);
  const sq = 0.07 * bump(SMY + 0.28, SMY + 0.5, NU) - 0.03 * bump(SMY + 0.5, SMY + 0.75, NU);
  $('kista').innerHTML = `<clipPath id="kraterklipp"><rect x="${KR[0] - 205}" y="-2000" width="410" height="${KR[1] + 2032}"/></clipPath>
    <g clip-path="url(#kraterklipp)"><g transform="translate(${KR[0]} ${f1(KR[1] + 32 + 260 * (1 - fram))}) scale(${(1.25 * (1 + sq)).toFixed(4)} ${(1.25 * (1 - sq)).toFixed(4)})">${skattkista(lock, mg)}</g></g>`;
  // glansen bakom halsbandet (Sanna 2026-12-03 feedback 0:57 "add bg to necklace like shiny"): ett mjukt silversken och strålar som
  // vrider sig sakta (10°/s) bakom halsbandet medan det svävar, starkare på ekot, borta när det flyger till halsen. Inget blinkar.
  const sg = sl ? del(UPPM[0], UPPM[1] + 0.3, NU) * (1 - del(MED.k[0] - 0.15, MED.k[0] + 0.25, NU)) * (0.75 + 0.25 * bump(SMY2 - 0.3, SMY2 + 0.9, NU)) : 0;
  const glansBak = sg < 0.01 ? '' : `<g transform="translate(${f1(sl.x)} ${f1(sl.y + 0.62 * MED_L * sl.s)}) scale(${(sl.s / (KS * 1.4)).toFixed(3)})" opacity="${f1(0.85 * sg)}"><circle r="250" fill="url(#halsglod)"/>
    <g transform="rotate(${f1(10 * NU)})" filter="url(#stralmjuk)">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L${f1(320 * Math.cos((i * 30 - 5) * Math.PI / 180))} ${f1(320 * Math.sin((i * 30 - 5) * Math.PI / 180))}A320 320 0 0 1 ${f1(320 * Math.cos((i * 30 + 5) * Math.PI / 180))} ${f1(320 * Math.sin((i * 30 + 5) * Math.PI / 180))}Z" fill="url(#stralfarg)" opacity="${i % 2 ? 0.5 : 0.8}"/>`).join('')}</g></g>`;
  // silverskenet ur gropen före kistan (7c2): ett mjukt sken och fem strålar uppåt som växer fram till "Titta, smycken!", sedan tar kistans glöd över. Inget blinkar.
  const gg = del(GLIMT, GLIMT + 0.5, NU) * (1 - del(SMY, SMY + 0.5, NU)), gL = 200 + 140 * del(GLIMT, SMY, NU);
  const gropSken = gg < 0.01 ? '' : `<g transform="translate(${GRAV[0] + 40} ${GRAV[1] + 6})" opacity="${f1(0.9 * gg)}"><g transform="scale(0.62 0.8)"><circle r="250" fill="url(#halsglod)"/></g>
    <g filter="url(#stralmjuk)">${[0, 1, 2, 3, 4].map(i => { const a = (-130 + 20 * i + 3 * Math.sin(NU * 1.3 + i)) * Math.PI / 180, w = 0.085; return `<path d="M0 0L${f1(gL * Math.cos(a - w))} ${f1(gL * Math.sin(a - w))}L${f1(gL * Math.cos(a + w))} ${f1(gL * Math.sin(a + w))}Z" fill="url(#stralfarg)" opacity="${i % 2 ? 0.55 : 0.85}"/>`; }).join('')}</g></g>`;
  if ($('glod')) $('glod').innerHTML = gropSken + glansBak + `<ellipse cx="${KR[0]}" cy="${f1(KF - 40)}" rx="190" ry="150" fill="url(#kistglod)" opacity="${f1(lock * (0.55 + 0.35 * bump(SMY2 - 0.3, SMY2 + 0.9, NU)))}"/>`;
  // rymdvarelserna i hålet (klippta vid hålets kant): tittar på katten, vinkar med antennerna på ekot, gungar i takt, tittar mot raketen, hoppar med (hukar)
  $('alien').innerHTML = [0, 1].map(i => { const u = aUpp(i, NU); if (u < 0.01) return '';
    const hk = 0.7 * bump(HOPP[0] + 0.1 * i, HOPP[0] + 0.45 + 0.1 * i, NU) + 0.7 * bump(HOPP[1] + 0.1 * i, HOPP[1] + 0.45 + 0.1 * i, NU);
    const full = i ? BLYG[1] : A_UPP[0][1];
    return `<g transform="translate(${A_X[i]} ${f1(HAL[1] + 24 + (1 - u) * 300)}) scale(${A_S})">${alienSvg(NU + 0.45 * i, { pal: i ? ALIEN2 : ALIEN, vagga: 0.4 + 0.6 * del(full, full + 0.4, NU),
      glad: (NU > A_HEJ + 1.4 && NU < VAND[0]) || NU > RAK + 0.3 ? 1 : 0, munO: bump(A_HEJ - 0.1 + 0.25 * i, A_HEJ + 0.5 + 0.25 * i, NU) + bump(full - 0.1, full + 0.4, NU),
      blick: NU > VAND[0] ? [-11, 0] : NU < KIK[1] ? [-9 * del(53.85, 53.98, NU), -3] : i ? [-9, 2] : [-7, -2],
      vink: puls(A_HEJ + 0.35 * i, A_HEJ + 0.15 + 0.35 * i, A_HEJ + 1.8, A_HEJ + 2.0, NU) + 0.7 * bump(53.4 + 0.15 * i, KIK[0], NU), huk: hk })}</g>`; }).join('');
  // gnistor: kraterkanten på glimten, kistan, halsbandet på ekot och på halsen, rymdvarelsernas kulor, raketen på "raketen" och ekot
  const g = (x, y, r, a, d = 0.8) => silverGnista(x, y, r * bump(a, a + d, NU), 30 * NU);
  let gn = g(KR[0] - 150, KR[1] - 20, 22, GLIMT) + g(KR[0] + 140, KR[1] - 30, 18, GLIMT + 0.3) + g(KR[0] - 50, KR[1] - 150, 18, SMY + 0.5) + g(KR[0] + 60, KR[1] - 140, 14, SMY + 0.7);
  if (sl) gn += g(sl.x - 70, sl.y + 40, 16, SMY2) + g(sl.x + 66, sl.y + 70, 13, SMY2 + 0.15) + g(sl.x + 10, sl.y + 150, 12, SMY2 + 0.3) + g(sl.x - 50, sl.y + 120, 10, UPPM[1] - 0.1);
  if (ute && !bak && NU >= MED.k[1]) { const [mx, my] = varld(F.k, 512, MED_P[1] + 166); gn += g(mx - 40, my - 30, 12, MED.k[1]) + g(mx + 38, my + 10, 9, MED.k[1] + 0.15) + g(mx - 40, my - 30, 14, MED2) + g(mx + 40, my + 12, 10, MED2 + 0.2); }
  for (const i of [0, 1]) if (aUpp(i, NU) > 0.5) gn += g(A_X[i] - 45, HAL[1] - 300, 10, A_HEJ + 0.2 * i) + g(A_X[i] + 45, HAL[1] - 290, 9, A_HEJ + 0.1 + 0.2 * i);
  // silvervågen (drama-forslag 5): när fenorna tar mark på ekot "Silver planet!" rullar små silverglimtar ut över marken från raketen
  for (let j = 0; j < 13; j++) { const v = j < 10 ? 1 : -1, n = j < 10 ? j : j - 10; gn += g(RF.k[0] + v * (210 + 120 * n), 730 + 240 * slump(j * 3.3 + 1), 24 + 16 * slump(j + 0.5), LAND.k + 0.08 + 0.07 * n, 0.8); }
  const [rx, ry] = RK.tillVarld(RAKET.mitt);
  gn += g(rx - 110, ry - 150, 22, RAK) + g(rx + 120, ry - 60, 17, RAK + 0.15) + g(rx - 60, ry + 140, 14, RAK + 0.3) + g(rx + 90, ry - 190, 20, RAK2) + g(rx - 120, ry + 40, 15, RAK2 + 0.2);
  if (ute && !bak && NU >= MED.k[1] + 0.4) gn += glimtar(halsPunkter(F.k), NU);
  if (NU >= SMY + 0.8) gn += glimtar(kistPunkter(), NU + 0.3, 20);
  $('gnistor').innerHTML = `<g opacity="0.8">${gn}</g>`;
  if (NU >= RAK - 0.2) { glans(RK, (NU - RAK) / 0.9, NU); if (NU >= RAK2 - 0.1) glans(RK, (NU - RAK2) / 0.9, NU); }
  // kameran: fasta utsnitt, högst en åkning per bild. QA 2026-12-03 fel 6: inget halvt i bild, minst 5 % luft till kanten (raketen x 80–521,
  // katten 1220–1580 med spaden till 1625, kistan 1633–1828, rymdvarelserna 1939–2237, månytan x −400–2520, himlen från y −230)
  const T = NU;
  // 7a–7b en tagning: raketen landar nära (zoom 1,1 med en knyck på landningen), sedan glider kameran ut till 7b medan katten skuttar fram
  if (id === '7a' || id === '7b') { const q = sm(del(40.35, 41.9, T)); K = kamera(lerp(1.1 * zTopp(T, [[LAND.k, 0.05]]), 1.06, q), lerp(640, 840, q), lerp(560, 600, q)); }   // raketen och katten helt med
  else if (id === '7b2') { const z = 0.55 * 1080 / KH; K = kamera(z * zTopp(T, [[43.5, 0.05]]), X.k + 960 / 3 / z, GOLV - 0.4 * 1080 / z); }   // "Silver!": gräver; halvnära 55 %, fötterna 90 % ner så att spaden och gropen syns, katten på vänster tredjedel
  else if (id === '7c2') K = kamera(1.95 * zSkott(T, GLIMT, SMY - 0.2, 0.04), 1440, 740);   // glimten: katten (1220–1625) och gropen, hålet (från x 1905) utanför
  else if (id === '7d') K = kamera(1.4 * zTopp(T, [[SMY2, 0.07]]), (X.k + KR[0]) / 2 + 40, KR[1] - 260);   // katten och kistan, halsbandet ovanför
  else if (id === '7e') K = kamera(1.85 * zTopp(T, [[MED2, 0.06]]), X.k + 70, GOLV - 0.42 * 1080 / 1.85);   // halvnära: hela hjälmen, halsbandet och spaden i bild (förut närbild 2,6 som kapade hjälmen och spaden)
  else if (id === '7f') K = kamera(1.05, 1500, 600);
  else if (id === '7g') K = kamera(3.0 * zTopp(T, [[A_HEJ, 0.05]]), 2160, 850);   // bara hålet: kistan, spaden och katten helt utanför (kistans kant 1828)   // månytan slutar vid x ca 2480   // närbild: hålet, rymdvarelserna kommer upp och vinkar
  else if (id === '7h') K = kamera(1.45, (X.k + HAL[0]) / 2, 655);   // halvnära: katten, kistan och rymdvarelserna tätt (Sanna 2026-12-03 feedback 1:07 "bring composition closer"; förut 1,25)
  else if (id === '7i') { const q = sm(del(58.7, 60.1, T)); K = kamera(Math.exp(lerp(Math.log(1.45), Math.log(1.05), q)), lerp((X.k + HAL[0]) / 2, 1500, q), lerp(655, 585, q)); }   // QA 2026-12-03 21:28 (1:06–1:09 hoppklipp mellan nästan samma utsnitt): fortsätter 7h:s utsnitt och glider ut, inget klipp syns   // raketen (till x 569) helt utanför   // katten, kistan och rymdvarelserna, raketen utanför
  else if (id === '7j') { const q = sm(del(60.4, 61.3, T)); K = kamera(lerp(1.05, 1.0, q) * zSkott(T, 61.3, 62.6, 0.03), lerp(1500, 954, q), lerp(585, 560, q)); }   // QA 2026-12-03 kväll (1:12 tom raket): raketen, katten och kistan i samma bild, katten tittar på raketen (förut bara raketen, 1,32)   // "Titta, raketen!": raketen stor och nära, blänker (Sanna 2026-12-03 15:10, 1:11)
  else { const q = sm(del(62.7, 64.0, T)); K = kamera(lerp(1.03, 1.25, q), lerp(954, 520, q), 560); }   // börjar i 7j:s utsnitt, så klippet 7j → 7k syns inte   // 7k: följer katten till raketen och landar i 7j:s utsnitt, raketen lyfter ur bild   // 7l: raketen med katten i fönstret, lyfter ur bild uppåt   // alla hoppar: raketen, katten, rymdvarelserna, alla helt med (raketen blänker på ekot)
}

const FOT = { lyft: [-36, 34, -40], pa: [-30, 40, -8], sats: [14, -6, -18], spark: [-52, 44, -30] };   // kattens högra ben: [vinkel, dx, dy]
// --- DEL 2: mellanspelet ------------------------------------------------------------------------------------------------------------
// rymdvarelserna: hur högt uppe (1 = uppe som i vers 2); dyker (ett litet skutt, sedan ner, den lila 0,08 s efter), kommer upp tillsammans med kulan
const bUpp2 = (i, t) => { const d0 = DYK[0] + 0.08 * i, d1 = DYK[1] + 0.08 * i;
  if (t < B_UPP[0]) return kl(1 - del(d0 + 0.15, d1, t) ** 2 + 0.12 * bump(d0, d0 + 0.3, t));
  return (1 - (1 - del(B_UPP[0], B_UPP[1], t)) ** 3) * (1 + 0.08 * bump(B_UPP[1] - 0.1, B_UPP[1] + 0.3, t)); };
const bHuk = (i, t) => B_HOPP.reduce((m, h) => m + 0.6 * bump(h + 0.05 * i, h + 0.4 + 0.05 * i, t), 0) + 0.8 * bump(KAST[0] - 0.3, KAST[0], t) - 0.4 * bump(KAST[0], KAST[0] + 0.25, t) + 0.5 * bump(STOPP + 0.1, STOPP + 0.5, t)
  + 0.7 * bump(TAPP - 0.3, TAPP, t) - 0.4 * bump(TAPP, TAPP + 0.25, t);   // glädjeskuttet som kastar av kulan
const bVagga = t => t < B_UPP[0] ? 0.8 : t < KAST[1] ? 0.2 : 0.7;   // stilla med kulan på huvudena
// huvudets mitt i världen (alienSvg: hy = −238 + 26·huk, hx = sv(3))
const bHuvud = (i, t) => { const tt = t + 0.45 * i, v = bVagga(t), hx = v * 18 * Math.sin(2 * Math.PI * (tt - 0.54) / 1.3);
  return [A_X[i] + A_S * hx, HAL[1] + 24 + (1 - bUpp2(i, t)) * 300 + A_S * (-238 + 26 * bHuk(i, t))]; };
// kulan: vilar mellan huvudena (r 53 + 46, 74 isär → 66 över huvudenas mitt, plus 14 så att den vilar ovanpå), knycks upp och svävar
// Lös kula (drama-forslag 7): av huvudena i en båge över den mintgrönas antenner, ner framför hålet, rullar till kattens fot, sparkas tillbaka
// i en hög båge (månens tyngd) ner på huvudena, som nickar upp den. bRull = hur kulan har rullat (grader), 0 när den vilar och svävar.
const bVila = t => { const [a, b] = [bHuvud(0, t), bHuvud(1, t)]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 80]; };
const RULLV = (RULL[0] - RULL[1]) / B_R * 180 / Math.PI;
const bRull = t => t < TAPP || t >= KAST[0] ? 0 : t < NEDSLAG ? -90 * kl((t - TAPP) / (NEDSLAG - TAPP)) : t < STOPP ? -90 - RULLV * (1 - (1 - kl((t - NEDSLAG) / (STOPP - NEDSLAG))) ** 2)
  : t < SPARK ? -90 - RULLV : lerp(-90 - RULLV, -360, kl((t - SPARK) / (KAST[0] - SPARK)));
function bKula(t) {
  if (t < TAPP) return bVila(t);
  const v0 = bVila(KAST[0]);
  if (t < NEDSLAG) { const q = (t - TAPP) / (NEDSLAG - TAPP), p = bVila(TAPP); return [lerp(p[0], RULL[0], 1 - (1 - q) ** 2), p[1] - 800 * q + (GY - p[1] + 800) * q * q]; }   // ut åt vänster tidigt och rakt ner bredvid den mintgröna, fri från antennerna
  if (t < STOPP) { const q = (t - NEDSLAG) / (STOPP - NEDSLAG); return [lerp(RULL[0], RULL[1], 1 - (1 - q) ** 2), GY - 16 * bump(NEDSLAG, NEDSLAG + 0.3, t)]; }
  if (t < SPARK) return [RULL[1], GY];
  if (t < KAST[0]) { const q = (t - SPARK) / (KAST[0] - SPARK); return [lerp(RULL[1], v0[0], 1 - (1 - q) ** 2.2), GY - 1100 * q + (v0[1] - GY + 1100) * q * q]; }   // snabbt ut åt höger, fri från hjälmen och tassen, rakt ner på huvudena
  const q = del(KAST[0], KAST[1], t);
  return [lerp(v0[0], B_SVAV[0], sm(q)), lerp(v0[1], B_SVAV[1], 1 - (1 - q) ** 2) - 60 * Math.sin(Math.PI * q) + 8 * Math.sin(2 * Math.PI * (t - KAST[1]) / 1.6) * del(KAST[1], KAST[1] + 0.4, t)];
}
function del2(id) {
  raketer(NU);
  F.ki.vis(false); F.hi.vis(false); F.h.vis(false); F.k.vis(true);
  const Lk = F.k.L, up = del(KAST[0], KAST[0] + 0.3, NU);
  // katten: hoppar med i takt, förvånad när de dyker, nyfiken mot hålet, jublar när kulan kommer, tittar upp på kulan
  let fk = ans(Lk, 'glad', 'jatteglad', 0.8);
  if (NU >= DYK[0]) fk = ans(Lk, 'jatteglad', 'forvanad', del(DYK[0], DYK[0] + 0.25, NU));
  if (NU >= BUBB) fk = ans(Lk, 'forvanad', 'nyfiken', del(BUBB, BUBB + 0.3, NU));
  if (NU >= B_UPP[0] + 0.2) fk = ans(Lk, 'nyfiken', 'jatteglad', del(B_UPP[0] + 0.2, B_UPP[0] + 0.6, NU));
  // kulan är lös (TAPP–KAST): förvånad, följer den med blicken, nyfiken när den rullar, glad när foten stoppar den, tittar på rymdvarelserna och sparkar
  const [kx, ky] = bKula(NU), fas = 40 * NU, los = puls(TAPP, TAPP + 0.2, KAST[0], KAST[0] + 0.2, NU);
  if (NU >= TAPP) fk = ans(Lk, 'jatteglad', 'forvanad', del(TAPP + 0.05, TAPP + 0.3, NU));
  if (NU >= NEDSLAG + 0.2) fk = ans(Lk, 'forvanad', 'nyfiken', del(NEDSLAG + 0.2, NEDSLAG + 0.5, NU));
  if (NU >= STOPP) fk = ans(Lk, 'nyfiken', 'glad', del(STOPP + 0.05, STOPP + 0.35, NU));   // öppna ögon: blicken ska synas
  if (NU >= KAST[0]) fk = ans(Lk, 'glad', 'jatteglad', del(KAST[0], KAST[0] + 0.3, NU));
  fk = { ...fk, titt: [8 * del(DYK[0], DYK[0] + 0.3, NU) * (1 - up), 6 * del(DYK[0], DYK[0] + 0.3, NU) * (1 - del(B_UPP[0], B_UPP[1], NU)) - 12 * up] };
  if (los > 0) { const dx = kx - X.k, dy = ky - (GOLV - 250), n = Math.hypot(dx, dy), mot = puls(STOPP + 0.2, STOPP + 0.32, SPARK - 0.1, SPARK, NU);   // mot: en blick på rymdvarelserna före sparken
    fk = { ...fk, titt: [lerp(fk.titt[0], lerp(9 * dx / n, 9, mot), los), lerp(fk.titt[1], lerp(9 * dy / n, 1, mot), los)] }; }
  const lyft = B_HOPP.reduce((m, h) => m + 70 * bump(h - 0.45, h, NU), 0);
  const arm = 8 + 45 * puls(B_UPP[1], B_UPP[1] + 0.2, TAPP, TAPP + 0.2, NU) + 24 * puls(STOPP - 0.35, STOPP - 0.1, SPARK + 0.25, SPARK + 0.5, NU) + 40 * del(KAST[1], KAST[1] + 0.3, NU);
  F.k.stall(X.k, GOLV, KS);
  F.k.rita(fk, pos(Lk, { rikt: 0.4 * del(DYK[0], DYK[0] + 0.3, NU) * (1 - up), upp: 0.5 * up, armar: [arm, arm], oron: kattOron([DYK[0], BUBB, B_UPP[1], TAPP, STOPP, KAST[0]]), lyft: -lyft }, liv(0.7)));
  kattSvans(F.k, [DYK[0] + 0.1, B_UPP[1], STOPP]); medaljPa(F.k, 4 * vaggar(NU, 0.8), bump(B_BLANK - 0.2, B_BLANK + 0.8, NU));
  // foten (högra benet, höften i riggen 602, 834): lyfts när kulan kommer, sätts ovanpå den, tar sats och sparkar. [tid, vinkel, dx, dy] i riggens mått
  { const N = [[STOPP - 0.4, 0, 0, 0], [STOPP - 0.12, ...FOT.lyft], [STOPP + 0.05, ...FOT.pa], [SPARK - 0.2, ...FOT.pa], [SPARK - 0.03, ...FOT.sats], [SPARK + 0.1, ...FOT.spark], [SPARK + 0.2, ...FOT.spark], [SPARK + 0.5, 0, 0, 0]];
    const i = N.findLastIndex(k => k[0] <= NU);
    if (i >= 0 && i < N.length - 1) { const k = del(N[i][0], N[i + 1][0], NU), [v, x, y] = [1, 2, 3].map(j => lerp(N[i][j], N[i + 1][j], k));
      F.k.g.querySelectorAll('.katt > .leg-r').forEach(e => e.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) rotate(${f1(v)} 602 834) ${e.getAttribute('transform') || ''}`)); } }
  // rymdvarelserna (klippta vid hålets kant) och kulan, som kommer upp ur hålet på deras huvuden
  const blickMot = i => { const h = bHuvud(i, NU), n = Math.hypot(kx - h[0], ky - h[1]) || 1; return [9 * (kx - h[0]) / n, 9 * (ky - h[1]) / n]; };
  const kulbild = NU >= B_UPP[0] ? kulan(kx, ky, B_R, bRull(NU) + 8 * Math.sin(NU * 1.7) * (1 - los), fas) : '';
  $('alien').innerHTML = [0, 1].map(i => { const u = bUpp2(i, NU); if (u < 0.01) return '';
    return `<g transform="translate(${A_X[i]} ${f1(HAL[1] + 24 + (1 - u) * 300)}) scale(${A_S})">${alienSvg(NU + 0.45 * i, { pal: i ? ALIEN2 : ALIEN, vagga: bVagga(NU),
      glad: (NU < DYK[0] - 0.2) || (NU > B_UPP[1] + 0.3 && NU < TAPP) || NU > STOPP + 0.15 ? 1 : 0,
      munO: bump(B_UPP[1] - 0.1 + 0.2 * i, B_UPP[1] + 0.5 + 0.2 * i, NU) + puls(TAPP, TAPP + 0.15, STOPP - 0.05, STOPP + 0.15, NU) + bump(KAST[0] - 0.2, KAST[0] + 0.3, NU),
      blick: NU >= KAST[0] ? [-4 + 4 * i, -9] : NU >= TAPP ? blickMot(i) : NU > B_UPP[0] ? [-8, -2] : i ? [-9, 2] : [-7, -2], vink: puls(KAST[1], KAST[1] + 0.2, MATCH[1], MATCH[1] + 0.2, NU), huk: bHuk(i, NU) })}</g>`; }).join('')
    + (NU < TAPP ? kulbild : '');   // på väg upp ur hålet klipps kulan vid hålets kant, lös ligger den i #kula (framför rymdvarelserna, bakom kattens fot), från sparken i #flyg (framför allt)
  $('kula').innerHTML = NU >= TAPP && NU < SPARK ? kulbild : '';
  $('flyg').innerHTML = NU >= SPARK ? kulbild : '';
  // kistan står öppen i kratern
  $('kista').innerHTML = `<g transform="translate(${KR[0]} ${f1(KR[1] + 32)}) scale(1.25)">${skattkista(1, 0.3 + 0.3 * Math.sin(NU * 2))}</g>`;
  // gnistor: kulan blänker när den kommer upp, i kastet och när kameran zoomar in; rök: plask när de dyker, bubblor ur hålet
  const g = (x, y, r, a, d = 0.8) => silverGnista(x, y, r * bump(a, a + d, NU), 30 * NU);
  let gn = '';
  if (NU >= B_UPP[0]) gn += g(kx - 60, ky - 40, 16, B_BLANK) + g(kx + 58, ky - 10, 12, B_BLANK + 0.15) + g(kx + 10, ky - 66, 10, B_BLANK + 0.3)
    + g(kx - 62, ky - 30, 14, KAST[1]) + g(kx + 60, ky + 20, 11, KAST[1] + 0.2) + g(kx - 30, ky - 62, 9, MATCH[0] + 0.3) + g(kx + 50, ky - 44, 8, MATCH[0] + 0.5);
  let rok = $('rok').innerHTML;
  for (const [k, a] of [[0, DYK[1] - 0.05], [1, BUBB], [2, BUBB + 0.45], [0, B_UPP[0] + 0.05]]) { const q = (NU - a) / 0.9; if (q > 0 && q < 1) rok += puff(HAL[0] + (k - 1) * 70, HAL[1] - 20 - 60 * sm(q), 22 + 26 * sm(q), 1 - sm((q - 0.4) / 0.6)); }
  { const q = (NU - NEDSLAG) / 0.5; if (q > 0 && q < 1) rok += puff(RULL[0] + 30, GY + B_R - 10, 10 + 14 * sm(q), 0.8 * (1 - sm(q))); }
  if (NU >= TAPP && NU < KAST[0]) { const s = 1 - kl((GY - ky) / 260); if (s > 0) rok += `<ellipse cx="${f1(kx)}" cy="${GY + B_R + 1}" rx="${f1(26 + 16 * s)}" ry="${f1(5 + 3 * s)}" fill="#5d6677" opacity="${f1(0.24 * s)}"/>`; }
  gn += g(RULL[1] + 40, GY - 50, 11, STOPP + 0.05, 0.6) + g(RULL[1] + 62, GY - 16, 8, STOPP + 0.15, 0.6);
  gn += glimtar(halsPunkter(F.k), NU) + glimtar(kistPunkter(), NU + 0.3, 20);
  $('rok').innerHTML = rok; $('gnistor').innerHTML = `<g opacity="0.8">${gn}</g>`;
  // kameran (månytan slutar vid x ca 2480)
  if (id === '8a') K = kamera(1.25, 1700, 640);   // alla tre hoppar i takt
  else if (id === '8b') K = kamera(1.62, 1760, HAL[1] - 200);   // QA 2026-12-03 kväll: katten hel i bild (förut 1,7 kring 1900, vänstra sidan kapad)   // dyker, katten förvånad, hålet bubblar
  else if (id === '8c') K = kamera(3.0 * zTopp(NU, [[B_BLANK, 0.05]]), 2158, HAL[1] - 260);   // bara hålet (x 1838–2478): kistan (till 1828) och katten helt utanför (förut 2,3 kring HAL − 30, kistan och kattens arm halvt vid kanten)   // närbild: kulan på huvudena
  else if (id === '8c2') K = kamera(1.75, 1745, 762);   // katten och rymdvarelserna hela (förut 1,85 kring 1770, katten kapad till vänster)   // alla tre: kulan faller, rullar framför kistan, katten stoppar den med foten
  else {   // kastet, sedan matchzoom: kulan växer till discokulans plats (960, 520), radie 300, på 89,6
    const q = sm(del(MATCH[0], MATCH[1] - 0.05, NU)), z0 = 1.3, z = z0 * Math.pow(300 / B_R / z0, q);
    K = kamera(z, lerp(1740, kx, q), lerp(625, ky + 20 / z, q));   // 625 (förut 600): den lilla planeten uppe i himlen sticker inte in i överkanten
  }
}

// stjärnor som tindrar lugnt i rymden bakom marken (Sanna 2026-12-03 feedback 1:07 "flittering stars in bg"): ca 30 små fyrspetsiga
// stjärnor, var och en tänds mjukt och släcks på 3–5 s, bara några åt gången. Ritas i himlen bakom marken (#tindra).
const TINDRA = Array.from({ length: 32 }, (_, i) => [-200 + 2600 * slump(i * 7.3 + 1), -180 + 620 * slump(i * 3.7 + 2), 3 + 2 * slump(i * 1.9), slump(i * 5.1)]).filter(([x, y]) => Math.hypot(x - 1560, y - 140) > 110);
// stjärnorna i kod-rymd.jpg (ljusa prickar mätta ur bilden, i världens koordinater, också den spegelvända kopian vid x 4360 − x) blinkar svagt
// (Sanna 2026-12-03 12:28, 0:56 "stars in bg blink subtle"): en prick i himlens färg över varje stjärna dämpar den lugnt, högst till 45 %, var och en i egen takt (3–6 s)
const BILDSTJ = [[-167, -216, 4.9], [0, -208, 4.9], [646, -195, 3.7], [1566, -179, 7.9], [981, -176, 3.7], [1315, -162, 3.7], [1927, -152, 7.9], [628, -133, 7.9], [1739, -134, 3.7], [2020, -130, 3.7], [1097, -125, 4.9], [400, -121, 3.7], [1629, -120, 4.9], [1238, -116, 4.9], [1949, -106, 4.9], [1453, -104, 6.2], [961, -101, 7.9], [-76, -75, 7.9], [-23, -54, 10.6], [-127, -62, 3.7], [1546, -59, 3.7], [22, -44, 7.9], [1904, -32, 6.2], [-103, -12, 4.9], [1469, 1, 4.9], [50, 8, 4.9], [1967, 22, 4.9], [807, 24, 6.2], [913, 39, 4.9], [452, 43, 6.2], [1429, 50, 6.2], [2025, 61, 4.9], [461, 76, 3.7], [-153, 97, 3.7], [1986, 98, 4.9], [1262, 134, 3.7], [675, 151, 3.7], [1305, 155, 3.7], [1969, 160, 6.2], [1216, 190, 3.7], [352, 208, 7.9], [1726, 210, 4.9], [1133, 222, 6.2], [1674, 232, 7.9], [1559, 236, 7.9], [1486, 238, 6.2], [1095, 254, 4.9], [303, 256, 6.2], [1715, 278, 6.2], [1175, 296, 4.9], [2043, 297, 3.7], [629, 317, 6.2], [221, 327, 7.9], [78, 331, 4.9], [-109, 347, 11.0], [134, 346, 3.7], [2060, 354, 4.9], [1683, 361, 7.9], [205, 363, 3.7], [567, 369, 3.7], [-256, 378, 8.8], [2001, 378, 7.9], [1847, 380, 4.9], [721, 381, 4.9], [-185, 386, 7.9], [1944, 390, 4.9], [71, 394, 7.9], [1424, 404, 6.2], [898, 417, 4.9], [614, 429, 11.9], [1608, 428, 7.9], [936, 440, 3.7], [196, 441, 3.7], [-144, 468, 7.9], [1679, 473, 3.7], [1753, 478, 7.9], [1433, 490, 7.9], [2027, 509, 4.9], [-112, 514, 4.9], [918, 516, 7.9], [184, 517, 6.2], [401, 525, 3.7], [1177, 538, 3.7], [2125, 539, 4.9], [1135, 556, 11.9], [-232, 547, 3.7], [721, 549, 7.9], [1475, 556, 6.2], [1034, 558, 4.9], [278, 565, 3.7]].flatMap(([x, y, r]) => [[x, y, r], [4360 - x, y, r]]);
function tindra() { const e = $('tindra'); if (!e) return;
  const dim = BILDSTJ.map(([x, y, r], i) => { const g = Math.max(0, Math.sin(2 * Math.PI * (NU / (3 + 3 * slump(i * 2.1)) + slump(i * 4.7)))) ** 2; return g < 0.05 ? '' : `<circle cx="${x}" cy="${y}" r="${f1(r * 1.6)}" fill="#11122A" opacity="${f1(0.45 * g)}"/>`; }).join('');
  e.innerHTML = dim + TINDRA.map(([x, y, p, f]) => { const g = Math.max(0, Math.sin(2 * Math.PI * (NU / p + f))) ** 3; if (g < 0.04) return '';
    const r = 9 + 5 * f, k = r * 0.26 * (0.4 + 0.6 * g);
    return `<path d="M0 ${f1(-r)}L${f1(k)} ${f1(-k)}L${f1(r)} 0L${f1(k)} ${f1(k)}L0 ${f1(r)}L${f1(-k)} ${f1(k)}L${f1(-r)} 0L${f1(-k)} ${f1(-k)}Z" fill="#fff" opacity="${f1(0.85 * g)}" transform="translate(${f1(x)} ${f1(y)}) scale(${(0.5 + 0.5 * g).toFixed(3)})"/>`; }).join(''); }
window.seek = t => { NU = Math.min(T0 + t, T1 - 0.001); tindra(); const id = (DEL === 1 ? ID1 : ID2).findLast(k => k[1] <= NU)[0]; (DEL === 1 ? del1 : del2)(id); boil(NU); window.kant?.uppdatera(); };

// --- ljudet (nivåerna som i kullen/scen.js: TOPP = filens topp i dB, niva() → ca −21/−23 dB i effekter.wav) -------------------------
const E = 'assets/ljud/effekter/';
const TOPP = { 'glimt/glimt-1': -25.9, 'glimt/glimt-2': -16.8, 'hopp-mjuk/hopp-mjuk-1': -8.9, 'hopp-mjuk/hopp-mjuk-2': -9.0, 'klonk/klonk-1': -6.0, 'pling/pling-4': -17.0,
  'glitter/glitter-1': -10.0, 'glitter/glitter-4': -17.0, 'landa-mjuk/landa-mjuk-1': -9.0, 'landa-mjuk/landa-mjuk-2': -9.0, 'landa-mjuk/landa-mjuk-3': -9.1,
  'mjau-gullig/mjau-gullig-1': -5.4, 'mjau-gullig/mjau-gullig-2': -3.0, 'moln-puff/moln-puff-1': -17.2, 'moln-puff/moln-puff-3': -12.1, 'plopp/plopp-1': -3.1, 'pop/pop-1': -1.3,
  'tass/tass-1': -9.1, 'tass/tass-3': -9.0, 'tindra/tindra-1': -3.1, 'tindra/tindra-2': -14.6, 'tindra/tindra-3': -3.5, 'zipp/zipp-1': -3.3,
  'blubb/blubb-1': -14.9, 'boing/boing-1': -1.9, 'hej-babbel/hej-babbel-1': -9.0, 'hej-babbel/hej-babbel-3': -9.1, 'ja-babbel/ja-babbel-1': -9.0 };   // rymdvarelsens babbel: kaninens ordlösa babbel
const niva = (n, vol) => n in TOPP ? Math.min(40, 10 ** (((vol >= 0.45 ? -21 : -23) - TOPP[n]) / 20) / 0.4) : vol;
const steg = (t0, t1, n) => Array.from({ length: n }, (_, k) => [`tass/tass-${k % 2 ? 3 : 1}`, t0 + (k + 1) / n * (t1 - t0) - 0.03, 0.3, 0.3]);
window.LJUD = ({
  1: [['landa-mjuk/landa-mjuk-2', LAND.k, 0.5, 1.0], ['moln-puff/moln-puff-3', LAND.k + 0.05, 0.4, 1.4], ['glitter/glitter-4', LAND.k + 0.2, 0.3, 1.0], ['pling/pling-4', GLIMT - 0.08, 0.45, 1.6], ['tindra/tindra-1', GLIMT + 0.35, 0.3, 1.2],
    ['klonk/klonk-1', SMY + 0.1, 0.4, 0.6], ['glitter/glitter-1', SMY + 0.45, 0.45, 1.0], ['pling/pling-4', UPPM[0] + 0.05, 0.4, 1.2], ['tindra/tindra-3', SMY2, 0.35, 1.6],
    ['pop/pop-1', MED.k[1], 0.4, 0.6], ['glitter/glitter-4', MED2, 0.4, 1.0], ['mjau-gullig/mjau-gullig-1', 51.5, 0.45, 1.2],
    ['blubb/blubb-1', A_RUM, 0.4, 1.2], ['moln-puff/moln-puff-1', A_RUM + 0.45, 0.3, 1.2], ['boing/boing-1', A_UPP[0][0] + 0.1, 0.35, 0.9], ['boing/boing-1', A_UPP[1][0] + 0.1, 0.3, 0.9],
    ['hej-babbel/hej-babbel-1', A_HEJ - 0.5, 0.4, 1.4], ['mjau-gullig/mjau-gullig-2', 56.5, 0.4, 1.2],
    ['tindra/tindra-1', RAK + 0.1, 0.4, 1.6], ['glitter/glitter-4', RAK2, 0.35, 1.0], ...steg(UT[0], UT[1], 2), ...steg(SKUTT[0], SKUTT[1], 3), ['zipp/zipp-1', LYFT - 0.1, 0.45, 1.2], ['moln-puff/moln-puff-3', LYFT, 0.4, 1.4]],
  2: [['hopp-mjuk/hopp-mjuk-1', B_HOPP[0] - 0.45, 0.4, 0.8], ['hopp-mjuk/hopp-mjuk-2', B_HOPP[1] - 0.45, 0.4, 0.8], ['plopp/plopp-1', DYK[1] - 0.1, 0.45, 0.6],
    ['mjau-gullig/mjau-gullig-2', DYK[1] + 0.2, 0.4, 1.2], ['blubb/blubb-1', BUBB, 0.4, 1.2], ['moln-puff/moln-puff-1', BUBB + 0.45, 0.3, 1.2], ['boing/boing-1', B_UPP[0] + 0.1, 0.35, 0.9],
    ['hej-babbel/hej-babbel-1', B_UPP[1] - 0.1, 0.45, 0.6], ['glitter/glitter-4', B_BLANK, 0.4, 0.5], ['pop/pop-1', TAPP, 0.35, 0.5], ['landa-mjuk/landa-mjuk-1', NEDSLAG, 0.35, 0.8],
    ['tass/tass-1', STOPP, 0.4, 0.3], ['mjau-gullig/mjau-gullig-1', STOPP + 0.08, 0.45, 0.5], ['hopp-mjuk/hopp-mjuk-1', SPARK, 0.4, 0.8], ['ja-babbel/ja-babbel-1', SPARK + 0.25, 0.4, 0.6],
    ['pling/pling-4', KAST[0], 0.4, 1.2], ['glitter/glitter-1', MATCH[0] + 0.6, 0.35, 1.0]],
})[DEL].map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol: niva(n, vol), langd, fadeIn: 0.003 }));

window.ready = (async () => {
  await laddaRiggar(['katt', 'hund']);
  $('himmel').innerHTML = manytan().replace('<image', `<image href="/assets/bakgrunder/stjarnhimlen/kod-rymd.jpg" x="-260" y="-230" width="2440" height="1362" preserveAspectRatio="none" transform="translate(4360 0) scale(-1 1)"/><image`);   // himlen speglad åt höger: helbilderna når förbi x 2180
  $('kraterbak').innerHTML = KR_BAK(KR) + `<g filter="url(#mankorn)"><ellipse cx="${HAL[0]}" cy="${HAL[1]}" rx="175" ry="46" fill="#E3DAB6"/><ellipse cx="${HAL[0]}" cy="${HAL[1] + 4}" rx="160" ry="40" fill="#6F6548"/></g>`;
  $('kraterfram').innerHTML = DEL === 1 ? KR_FRAM(KR) : '';
  // silverplaneten (Supersnabba Silver Raket, 2026-12-03): månytans sandfärger blir silvergrå, och i himlen syns månen (de flög förbi den) i stället för jorden
  const SILVER = { '#EAE2C4': '#E1E5EC', '#DBD0A9': '#C9CFD9', '#E3DAB6': '#D3D8E1', '#BBAF85': '#9EA6B4', '#EFE8CE': '#EEF1F5', '#6F6548': '#5D6575' };
  for (const n of ['himmel', 'kraterbak', 'kraterfram']) $(n).innerHTML = $(n).innerHTML.replace(/#[0-9A-F]{6}/gi, c => SILVER[c.toUpperCase()] || c);
  { const h = $('himmel').innerHTML, i = h.indexOf('/>', h.lastIndexOf('kod-rymd.jpg')) + 2; $('himmel').innerHTML = h.slice(0, i) + '<g id="tindra"></g>' + h.slice(i); }   // efter båda himmelsbilderna
  $('himmel').innerHTML = $('himmel').innerHTML.replace(/<circle cx="1560" cy="140" r="77"[\s\S]*?<\/g>/, mane(1560, 140, 62, { titt: [-6, 4] }));
  document.querySelector('defs').insertAdjacentHTML('beforeend', '<radialGradient id="halsglod" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="250"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.85"/><stop offset="0.4" stop-color="#E4EAF4" stop-opacity="0.5"/><stop offset="1" stop-color="#E4EAF4" stop-opacity="0"/></radialGradient><radialGradient id="stralfarg" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="320"><stop offset="0.15" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient><filter id="stralmjuk" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6"/></filter><radialGradient id="kistglod"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9"/><stop offset="0.45" stop-color="#E8ECF4" stop-opacity="0.45"/><stop offset="1" stop-color="#E8ECF4" stop-opacity="0"/></radialGradient>');   // stjärnan lite gulare (Sanna 2026-12-03)
  RK = byggRaket($('raketer')); RH = byggRaket($('raketer'), HUNDRAKET, '-h');
  // bakom skrovet (som kullens byggBak): allt under fenornas överkant inom raketens bredd klipps bort, så att tassarna aldrig syns mellan fenorna
  RK.g.insertAdjacentHTML('afterbegin', `<clipPath id="bakklipp"><path clip-rule="evenodd" d="M-3000 -3000H3600V3600H-3000Z M-20 705H${RAKET.w + 20}L${RAKET.w + 50} 3000H-50Z"/></clipPath><g class="bak" clip-path="url(#bakklipp)"><g class="baksp"></g></g>`);
  RK.bak = RK.g.querySelector('.bak'); RK.baksp = RK.g.querySelector('.baksp');
  $('figurer').innerHTML = `<clipPath id="halklipp" clipPathUnits="userSpaceOnUse"><path d="M-5000 -5000H9000V${HAL[1] - 6}H-5000Z M-5000 -5000H${HAL[0] - 150}V9000H-5000Z M${HAL[0] + 150} -5000H9000V9000H${HAL[0] + 150}Z"/></clipPath><g id="hundram"></g>`;
  $('figurer').insertAdjacentHTML('beforeend', '<g id="alien" clip-path="url(#halklipp)"></g>'); window.kant?.lagg($('alien'), { andel: 0.0045 });   // 0,0045: gruppens ram tar med båda och kropparna under hålet, med 0,01 blev kanten ca 20 px i närbilden (Sanna 2026-12-03 21:28, 1:03 "clean up white rims")
  $('figurer').insertAdjacentHTML('beforeend', '<g id="kula"></g>'); window.kant?.lagg($('kula'), { andel: 0.01 });   // den lösa discokulan (DEL 2), bakom katten
  F = { ki: ny('katt', RK.inne), hi: ny('hund', RH.inne), k: ny('katt', $('figurer')), h: ny('hund', $('hundram')) };
  F.ki.g.classList.add('i-fonstret'); F.hi.g.classList.add('i-fonstret');
  for (const f of Object.values(F)) hjalm(f);
  for (const n of ['sked', 'kista', 'flyg']) window.kant?.lagg($(n), { andel: 0.01 });
  stallRaket(RK, ...RF.k, 0, RS); stallRaket(RH, ...RF.h, 0, RS); K = kamera(1, 960, 540);
  // skeden ligger där tassen når när katten böjer sig mot höger (sök böjen så att tassen når marken)
  let bast = [9e9];
  for (let b = 0.2; b <= 1.001; b += 0.025) { F.k.stall(X.k, GOLV, KS); F.k.rita(ans(F.k.L, 'glad', 'glad', 0), pos(F.k.L, bojO(b))); bojKatt(F.k, b); const t = tass(F.k); if (Math.abs(t[1] - (GOLV - 12)) < bast[0]) bast = [Math.abs(t[1] - (GOLV - 12)), b, t]; }
  [, BS, SKED0] = bast;
  window.MATT = { BS, SKED0 };
  await bilderKlara(); window.seek(0); return true;
})();
