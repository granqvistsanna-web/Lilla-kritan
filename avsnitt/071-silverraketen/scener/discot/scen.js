// 071 Silverracet: silverdiscot, sångtid 86,0–106,0 (plan-silverracet.md). Matchklippet från mellanspelet: myntet blir discokulan, samma cirkel
// (mitt (960, 520) i bild, radie 300), sedan drar kameran ut till 013:s disco (lager/disco.py): kulan överst i mitten, katten och ugglan,
// käglor och fläckar bakom, dansmärket uppe till höger, varm ton och vinjett. Katten har medaljen på (kullen/saker.js medaljPa).
// "Danspaus!" 86,0 · "(Danspaus!)" 88,0 · varv 1 i grupp: klappa 89,3 · vinka till månen 91,4 · klappa 93,56 · vinka en gång till 95,54 ·
// varv 2: katten klappar 96,7 (solo) · ugglan vinkar 100,04 (solo) · båda klappar 102,54 · båda vinkar 104,83 (utan hunden, Sanna 2026-12-03) · klipp till sista refrängen 106,0.
// "Klapp, klapp, klapp" är halvslag (mätt ur ljudet, klappen > 1,5 kHz): 90,30 · 94,77 · 99,25 · 104,00 och 0,28 och 0,56 s efter.
// De vinkar upp mot kulan (den har månens plats), kulan svänger i snöret. Dansen som 006 v2 (lk-figur 3c). Förra sångens version i aldre/.
const T0 = 86.0, T1 = 106.0;
window.DURATION = T1 - T0; window.SANG = [T0, T1];

// takten i discot, mätt ur Silverracets tagning 2026-12-03 (84–107 s, onset-autokorrelation): slagen på 84,146 + n × 0,55928 (107,3 slag/min)
const DB = 0.55928, D0 = 84.146;   // Silverracets rutnät: bara för KLAPP_C (ordtider i Silverracets klocka)
// Takten i den nya tagningen (ny-sang.js spelar scenen på ny sångtid 89,6–120,2): kickarna 88,5–120,8 mätta 2026-12-03, 0,5467 s/slag,
// högst 0,04 s fel. Silverracets 0,559 gled nästan ett halvt slag ur takt mot slutet av varv 1. OFF = ny sångtid − scenens klocka (NYT från index.html).
const NP = 0.54671, NB0 = 88.5553; let OFF = 0, SOLO = false;
const takt = t => (t + OFF - NB0) / NP;
const GUNG = y => Math.sin(Math.PI / 2 * Math.cos(Math.PI * y));   // ±1 på slaget, mjuk däremellan
const ease = sm;

// --- platsen ------------------------------------------------------------------------------------------------------------------------
const HOJD = 495, GOLV = 1000, FX = { katt: 385, hund: 1025, uggla: 1575 };   // större djur som 012 Blå sångens disco (Sanna 2026-12-03 1:41; 012: ca 560 px, 400/960/1520), förut 440 / 1030 / 400–1548
//   // QA 2026-12-03 (granskning-qa-1203 design 7, fel 6): helbilden 41 % kroppshöjd (440 × 1,006 / 1080), minst 5 % (96 px) till bildkanten, soloklippen halvnära 57 %. Förut 500 och 342/1012/1597   // mätt 6 bilder/s 2026-12-03: med 288/960/1632 gick kattens kropp 30 px utanför vänsterkanten, ugglans vinge 50 px utanför högerkanten och kattens svans nuddade hundens arm. Hunden 40 px åt höger: kattens svans pekar mot den   // större igen (Sanna 2026-12-03 12:28, 1:46 "bigger animals"): 520 höga, 672 isär, fötterna nära underkanten   // 470 höga och 645 isär med tre (som 013: 460 och 610), så att kattens svans aldrig når hundens tass och ugglan är hel i bild   // hunden tillbaka som tredje dansare (Sanna 2026-12-03 feedback 1:45 "add third animal to dance party"), tre på rad som 013, 660 isär som förut med hunden   // utan hunden (Sanna 2026-12-03: "skip the dog"): katten och ugglan, 800 isär   // större djur (Sanna 2026-12-02: "bigger animals"); 530 och 660 isär så att kattens svans aldrig når hundens arm   // 013: fötterna på 985, tre på rad. Katten, hunden och ugglan är bredare än 013:s djur, så 460 px höga och 610 isär: svansar och armar når aldrig grannen
const SK = { katt: HOJD / 711, hund: HOJD / 717, uggla: HOJD / 760 };   // lika stora: kroppsbilden fötter–hjässa 711 / 717 / 760 px i riggen
const KULA = [960, 168, 128];        // 1,7 gånger 013:s kula (QA design 1: kulan större, silvret mot den mörka väggen), överst i mitten

// --- kameran som 013: gruppen i helbild (1,012, en aning in), solot som egen bild med djuret ensamt mitt i bild (lika stort som 013:s) ---
const HEL = [1.006, 960, 540],   // 1,006 (förut 1,012): 6 px mer i varje kant, plattan täcker fortfarande hela bilden
      SOLOK = [1.32, 960, 640];   // 495 × 1,32 = 61 % (2026-12-03 1:41)
//   // solot halvnära: 440 × 1,41 = 57 % av bildhöjden (QA design 7; förut 1,4 och 65 %)   // solot: underkanten inom plattan (1072)   // solot 1,55: lika stort som förut (530 px vid 1,4) nu när djuren är 470 höga   // solot: djuret ca 73 % av bildhöjden (Sanna 2026-12-02: "bigger animals")   // solot 1,45 (013: 1,3 på 574 px höga djur; här 460 px, så djuret blir lika stort i bild)
// 87,2: matchklippet. Kameran står nära kulan (kulan har månens plats och storlek i bild) och drar ut till helbild på "Nu ska vi dansa!"
const ZK = 300 / KULA[2], START = [ZK, KULA[0], KULA[1] - (520 - 540) / ZK];
// Utdragningen 87,35–88,35, en rörelse på 1 s med mjuk start och stopp (granskning-dramatik M11: ingen tom dimma), zoomen och
// tippningen samtidigt. Huvudena kommer in i bildens underkant först när zoomen är under ca 1,6 (granskningen 12: inget jättestort
// hundansikte förbi kameran), sedan glider gruppen upp på plats.
function utdragning() {
  const u = ease((NU - 86.15) / 1.0), z = Math.exp(lerp(Math.log(ZK), Math.log(HEL[0]), u));
  const tak = GOLV - HOJD - 540 / z + 560 * sm((1.3 - z) / 0.3);   // huvudena kommer in först under zoom 1,3 och gruppen glider upp mjukt (QA fel 6: förut 1,6, katten och ugglan kapades 1:39,25–1:39,6)   // bildens underkant högst så här långt ner i figurerna
  return [z, 960, Math.min(lerp(START[2], HEL[2], u), tak)];
}
// varv 2 (granskning-dramatik D11): "Snurra runt!" närbild på kulan som snurrar, "Stampa med foten!" lite närmare och lägre, fötterna
// mot golvet med glitterdamm i stampen (alla tre hela i bild), "Hoppa högt!" och "Vinka till månen!" i helbild (kulan syns)
const NARA = [1.05, 960, 575];   // tre djur: 1,09 så att kattens svans och ugglans arm är kvar i bild   // gruppen lite närmare (huvud till knän) på andra klapp-raden, alla tre hela i bredd
// [från, kamera, vilka syns]: varv 1 i grupp, varv 2 ett solo per rad (djuret ensamt mitt i bild), sista vinken i grupp
// solona (ny sångtid 101,4–107,2: slutet av "Vinka en gång till" och klapp-pausen): katten vinkar, hunden klappar, ugglan vickar, ca en takt var
// NARA används inte längre (Sanna 2026-12-03 12:28): med 520 höga djur gick den under plattans kant (svart rand) och klippte katten och ugglan.
// Gruppen står i samma helbild genom hela varv 1, så ingen liten zoomstuds på 93,56 och 102,54.
const KLIPP = [[86.0, null, 'khu'], [89.3, HEL, 'khu'],
  [96.7, SOLOK, 'k'], [98.6, SOLOK, 'h'], [100.6, SOLOK, 'u'], [102.54, HEL, 'khu']];

// --- rörelserna (sångtid), en lista per figur. Byten glider över 0,4 s ------------------------------------------------------------
const V1 = [[89.3, 'klapp'], [91.4, 'vinka'], [93.56, 'klapp'], [95.54, 'vinka']];
const TUR = {
  katt: [[86.0, 'dans'], ...V1, [98.6, 'titta'], [102.54, 'klapp'], [104.83, 'vinka']],
  hund: [[86.0, 'dans'], ...V1, [96.7, 'titta'], [98.6, 'klapp'], [100.6, 'titta'], [102.54, 'klapp'], [104.83, 'vinka']],
  uggla: [[86.0, 'dans'], ...V1, [96.7, 'titta'], [100.6, 'vicka'], [102.54, 'klapp'], [104.83, 'vinka']] };
// första "klapp" i varje klapprad. Sanna 2026-12-03 17:25, 1:57 "tajma clap a bit better": rad 2 och 4 låg ett halvslag sent (händerna möttes
// 0,3–0,5 s efter det sjungna "klapp"). Nu på den nya tagningens halvslag: ny sångtid 95,12 · 99,22 · (solot) · 108,24 (= scentid + 4,7)
const KLAPP_C = [D0 + 11 * DB, 94.52, D0 + 27 * DB, 103.54];
const OGON = { katt: 0, hund: 3, uggla: 6 };   // ögonens fas: blundar aldrig alla samtidigt
const VINK0 = { katt: 0.1, hund: 0.35, uggla: 0.6 };   // vinkningarna 0,25 s isär
const VINK = [[91.4, 93.56], [95.54, 98.6], [104.83, 106.6]];   // kattens solo vinkar vidare från gruppens vink   // sista vinkningen klipps mitt i (106,0)
const VARM = { katt: 0, hund: 0, uggla: 1 }, VSIDA = { katt: 1, hund: 0, uggla: -1 };   // ytterarmen vinkar (0 = bildens vänstra), aldrig in mot grannen; blicken och vridningen mot kulan

// 006 v2:s dans (lk-figur 3c): riggens dansa (mittdelen) satt på slagen, ett steg åt sidan per slag, kroppen sjunker på slaget,
// huvudet 0,22 slag efter, svans och öron 0,4 slag efter; armarna turas om i fyra slag och är uppe i fyra (56° ± 6°). amp < 1: de som tittar på.
function dans(L, amp = 1, armUpp = true) {
  // Sanna 2026-12-03 17:25 "improve dancing more fluid and smooth": lite bredare gung (36 px), lutningen delad på luta 2 + boj 3,5 (huvudet går
  // längre, fötterna står plattare), öron och svans följer 0,4 slag efter (ee) i stället för riggens hårda slag
  const x = takt(NU), s = GUNG(x), e = GUNG(x - 0.22), ee = GUNG(x - 0.4), ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  const [, p] = L.ROR.dansa(1 + (((x / 2 + 0.25) % 1) + 1) % 1), c = ((x % 8) + 8) % 8, upp = +armUpp * del(4, 5, c) * (1 - del(7, 8, c));
  return { ...p, x: 36 * amp * s, luta: 2 * amp * s, boj: 3.5 * amp * e, svans: 0.4 * (p.svans || 0) + 9 * amp * ee, oron: [5 * amp * ee, 5 * amp * ee], lyft: -16 * amp * (1 - ner), strack: -0.028 * amp * ner, bred: 0.018 * amp * ner,
    rikt: 0.1 * amp * e, upp: 0.12 * amp * (0.5 - ner), armar: p.armar.map((a, i) => lerp(a * amp, 56 + 6 * s * (i ? -1 : 1), upp)),
    ben: p.ben.map(a => a * amp), benY: [-30 * amp * Math.max(0, s), -30 * amp * Math.max(0, -s)] };
}
// vinkningen (006 v2 kit.js, Sanna 2026-11-26): dipp, lyft, svängar 1,25/s som saktar in i ändarna, kroppen gungar emot, ner på slutet.
// Bildens vänstra arm (mot fönstret), bakom kroppen snett ut förbi kanten (minnet "vinkande arm bakom kroppen"), aldrig ARMROR.vinka.
// Sanna 2026-12-03 "improve cat waving": svängarna är nu en ren sinus låst till takten (ett slag åt varje håll, vänder mitt emellan slagen,
// så att tassen är längst ut på slaget), 62° ± 14° (provet: 62° visar tassen snett ut förbi kroppen, över 90° gömmer kroppen armen),
// armen lyfts mjukt på 0,45 s och sänks på 0,5 s, kroppen gungar emot 0,22 slag efter och huvudet lutar mot armen.
function vinkV(u, W, bas = 62, amp = 14) {
  const upp = sm(u / 0.45) * (1 - del(W - 0.5, W, u)), env = del(0.25, 0.7, u) * (1 - del(W - 0.7, W - 0.3, u)), x = takt(NU);
  const sv = Math.sin(Math.PI * (x - 0.5)) * env, se = Math.sin(Math.PI * (x - 0.72)) * env;
  return { arm: upp * (bas + amp * sv), luta: 3.5 * se * upp, rikt: -0.3 * upp, upp: 0.22 * upp, svans: 6 * se * upp };
}
function rorelse(n, typ, t0) {
  const L = F[n].L, x = takt(NU), s = GUNG(x), e = GUNG(x - 0.22), ee = GUNG(x - 0.4), ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  const P = o => ({ ...L.POSE0, ...o }), c8 = ((x + OGON[n]) % 8 + 8) % 8, glad = ans(L, 'glad', 'jatteglad', c8 >= 5 ? 1 : 0);   // hårt byte på slaget: aldrig halva ögon
  if (typ === 'dans') return [glad, P(dans(L, lerp(0.75, 1, del(86.4, 87.0, NU)), del(87.4, 88.0, NU)))];   // styrkan och armarna glider in (förut hårda byten 86,7 och 87,7)
  if (typ === 'titta') return [ans(L, 'glad', 'jatteglad', 0), P({ ...dans(L, 0.55, false), rikt: 0.05 * e })];   // syns inte (solot är en egen bild), dansar lugnt
  if (typ === 'vicka') {   // "Vicka på rumpan!": stora mjuka svängar på slagen, överkroppen emot, svansen efter
    const [, p] = L.ROR.dansa(1 + (((x / 2 + 0.25) % 1) + 1) % 1);
    return [glad, P({ ...p, x: 44 * s, luta: 6 * s, boj: -4 * e, lyft: -10 * (1 - ner), strack: -0.024 * ner, bred: 0.02 * ner, rikt: 0.12 * e, svans: 16 * ee,
      armar: p.armar.map(a => 0.6 * a), oron: [6 * e, 6 * e], benY: [-26 * Math.max(0, s), -26 * Math.max(0, -s)], ben: [5 * Math.max(0, s), 5 * Math.max(0, -s)] })]; }
  if (typ === 'klapp') {   // riggens klapp (händerna möts på 1,0 · 1,5 · 2,0 i dess 3 s-loop) utdragen så att tassarna möts på "klapp, klapp, klapp"
    // (halvslagen KLAPP_C, + DB/2, + DB); före loopen dansar de lugnt på "Klappa händerna" och glider in i klappen, kroppen gungar med
    // första klappen på närmaste halvslag i den nya tagningen; dansen glider in i klappen över 0,8 slag (förut 0,11 s, ett ryck)
    const c1 = KLAPP_C.find(c => c > t0), T = 1 + takt(NU) - Math.round(takt(c1) * 2) / 2, k = sm((T + 0.4) / 0.8);
    const [fk, pk] = L.ROR.klappa(kl(T, 0, 2.999)), d = P(dans(L, 0.55, false)), pk2 = { ...pk, x: 14 * s, luta: 2 * s, rikt: 0.06 * e, lyft: (pk.lyft || 0) - 8 * (1 - ner) };
    return k >= 1 ? [fk, pk2] : [blandaF(L, glad, fk, k), { ...pk2, ...L.blandaPose(d, pk2, k) }]; }
  if (typ === 'hopp1') {   // "Hoppa högt!" (0,7 s): ett hopp, hukar på 94,1, landar 94,76 (riggens hopp, tiden utdragen)
    const [, p] = L.ROR.hoppa(kl(0.35 + (NU - 94.18) / 0.58, 0.02, 1.64)); return [ans(L, 'glad', 'jatteglad', 1), { ...p, lyft: 0.9 * p.lyft }]; }
  if (typ === 'hoppa') {   // ett hopp per två slag, landar på slaget (006 v2 hopp), 0,8 så att ingen når kulan
    const [, p] = L.ROR.hoppa((((x / 2) % 1 + 1) % 1 * 1.65 + 1.35) % 1.65); return [glad, { ...p, lyft: 0.8 * p.lyft }]; }
  if (typ === 'stampa') {   // en fot per slag: uppe mitt emellan, stampar ner på slaget, tyngden över den andra (008 trampa)
    const q = Math.sin(Math.PI * x), L0 = Math.max(0, q) ** 1.4, R0 = Math.max(0, -q) ** 1.4, q2 = Math.sin(Math.PI * (x - 0.22)), st = Math.exp(-14 * (((x % 1) + 1) % 1));
    return [glad, P({ x: 24 * q, luta: 4 * q, lyft: -8 * Math.abs(q) ** 1.4, strack: -0.026 * ner - 0.012 * st, bred: 0.016 * ner + 0.01 * st, rikt: 0.1 * q2, upp: 0.1 * (0.5 - ner),
      svans: -9 * q2, oron: [5 * q2, 5 * q2], benY: [-58 * L0, -58 * R0], ben: [7 * L0, 7 * R0], armar: [10 + 10 * q2, 10 - 10 * q2] })]; }
  if (typ === 'snurra') {   // "Snurra runt!": figurerna snurrar aldrig, de vickar stort från sida till sida med armarna ut
    const [, p] = L.ROR.dansa(1 + (((x / 2 + 0.25) % 1) + 1) % 1);
    return [glad, P({ ...p, x: 58 * s, luta: 8 * s, rikt: 0.14 * e, svans: -11 * ee, oron: [8 * e, 8 * e], lyft: -12 * (1 - ner), strack: -0.02 * ner, bred: 0.014 * ner,
      armar: [30 + 10 * ee, 30 - 10 * ee], benY: [-22 * Math.max(0, s), -22 * Math.max(0, -s)], ben: [5 * Math.max(0, s), 5 * Math.max(0, -s)] })]; }
  if (typ === 'vinka') {   // vinkar upp mot kulan (76° ± 14°, högre än 006:s 62°: kulan hänger högt) (armen mot kulan, bakom kroppen), tittar upp, dansar lugnt under (inga armar upp)
    const [a, b] = VINK.find(([a, b]) => NU >= a - 0.5 && NU < b + 0.5) || VINK[0], u = Math.max(0, NU - a - VINK0[n]), v = vinkV(u, b - a - VINK0[n]), d = dans(L, 0.35, false), j = VARM[n], sd = VSIDA[n];
    const armar = d.armar.map((x, i) => i === j ? x * (1 - sm(u / 0.45)) + v.arm : x * (1 - 0.5 * sm(u / 0.45)));   // den andra armen vilar lugnt
    const sa = j ? 1 : -1;
    return [{ ...ans(L, 'glad', 'jatteglad', 1), titt: [10 * sd, -12] }, P({ ...d, armar, luta: d.luta - sa * v.luta, rikt: -sd * v.rikt + d.rikt * 0.3, upp: v.upp, svans: (d.svans || 0) + v.svans })]; }
  return [glad, P({})];
}
// I helbilden når 520 höga djur nästan bildkanten: kattens vänstra och ugglans högra arm (och hundens arm mot kattens svans) får ett mjukt tak
// när de inte vinkar, så att ingen klipps vid kanten eller når grannen. Gäller inte solona.
const TAK = { katt: [0, 24], hund: [0, 22], uggla: [1, 24] }, tak = (a, c) => a < c - 14 ? a : c - 14 + 14 * Math.tanh((a - c + 14) / 14);
function rorelseT(n, typ, t0) {
  const r = rorelse(n, typ, t0); if (SOLO || typ === 'vinka') return r;
  const [i, c] = TAK[n], armar = r[1].armar.map((a, j) => j === i ? tak(a, c) : a); return [r[0], { ...r[1], armar }];
}
// ansiktena blandas, men ögonen (glad, lock) byts hårt mitt i, som ans(): aldrig halva ögon (dubbla ögon syntes i klappens ingång och i hoppet)
const blandaF = (L, a, b, k) => { const f = L.blanda(a, b, k), o = k < 0.5 ? a : b; return { ...f, glad: o.glad, lock: o.lock }; };
// läget just nu: rörelsen på raden, med 0,4 s mjuk övergång från förra raden (blandar ansikte och pose)
function lage(n) {
  const T = TUR[n]; let i = 0; while (i + 1 < T.length && NU >= T[i + 1][0]) i++;
  const [f1, p1] = rorelseT(n, T[i][1], T[i][0]), k = i ? sm((NU - T[i][0]) / 0.4) : 1;
  if (k >= 1) return [f1, p1];
  const [f0, p0] = rorelseT(n, T[i - 1][1], T[i - 1][0]), L = F[n].L;
  return [blandaF(L, f0, f1, k), { ...p1, ...L.blandaPose(p0, p1, k) }];
}

// discokulan (kulan(), KTON): flyttad till ../kullen/saker.js 2026-12-03, mellanspelet visar samma kula
// kulan hänger i snöret från taket (svängpunkt (960, −10)). Rutornas vinkel: 40°/s på klippet, dämpad sväng tillbaka. På "Vinka till
// månen!" svänger kulan mjukt i snöret när alla vinkar upp mot den (kulan har tagit månens plats).
const SVANG = [91.5, 95.6, 100.1, 104.9], HANG = -10;
function kulLage() {
  const u = Math.max(0, NU - T0), w = 2 * Math.PI / 1.6;
  let a = 0; for (const s0 of SVANG) { const q = NU - s0; if (q > 0) a += 4 * Math.sin(2 * Math.PI * q / 1.9) * Math.exp(-0.35 * q) * del(0, 0.4, q); }
  const L = KULA[1] - HANG, r = a * Math.PI / 180;
  return { x: KULA[0] + L * Math.sin(r), y: HANG + L * Math.cos(r), r: KULA[2], a, vinkel: 40 / w * Math.sin(w * u) * Math.exp(-1.6 * u) };
}
const SNURR = [900, 901.6];   // "Snurra runt!" finns inte i Silverracet (koden kvar, utanför filmen)
const SNURR_FAS = t => 40 * (t - T0) + 900 * sm((t - SNURR[0]) / (SNURR[1] - SNURR[0]));   // rutorna: 40°/s, 2,5 extra varv på raden
const stjFyra = r => { const k = r * 0.28; return `M0 ${-r}L${k} ${-k}L${r} 0L${k} ${k}L0 ${r}L${-k} ${k}L${-r} 0L${-k} ${-k}Z`; };
// kulans vita kant (013: r + 6) växer fram 87,2–87,6, så att kulan är lika stor som månen på klippet (månens kant ingår i dess radie 298).
// Ingen kant.js på kulan: den räknar kanten ur höjden med snöret och blev 30 px tjock.
function kula() {
  const { x, y, r, vinkel } = kulLage(), fas = SNURR_FAS(NU), q = ((takt(NU) % 1) + 1) % 1, gl = Math.max(0, 1 - q / 0.3);   // 013: en vit glimt på varje slag
  let h = `<line x1="${f1(KULA[0])}" y1="-700" x2="${f1(KULA[0])}" y2="${HANG}" stroke="#E8ECF4" stroke-width="5"/><line x1="${f1(KULA[0])}" y1="${HANG}" x2="${f1(x)}" y2="${f1(y - r)}" stroke="#E8ECF4" stroke-width="5"/>
    <circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + 6 * ease((NU - 86.0) / 0.4))}" fill="#fff"/>` + kulan(x, y, r, vinkel, fas);
  [[-0.4, -0.3, 0.24, 0.4]].forEach(([dx, dy, rr, o]) => { h += silverGnista(x + dx * r, y + dy * r, rr * r * (0.6 + 0.4 * o), 20 * NU); });
  h += `<path d="${stjFyra(22)}" fill="#fff" opacity="${f1(0.7 * gl)}" transform="translate(${f1(x - 0.42 * r)} ${f1(y - 0.47 * r)}) scale(${(0.5 + 0.6 * gl).toFixed(2)})"/>`;
  // inget glitter bredvid kulan (Sanna 2026-12-02: "a bit less light effects overall"): bara glimten på slaget
  $('kula').innerHTML = h;
}

// --- discoljuset som 013 (005:s discoljus): fyra mjuka käglor från kulan och ljusfläckar som glider och byter ton var fjärde slag,
// allt bakom figurerna. I silver: vita käglor, fläckar i vitt, kallt blått och lite guld. Käglorna 0,7 och fläckarna 0,26 (013: 0,9 och 0,33; Sanna 2026-12-02 "polish disco room, copy red and pink song", tidigare "less light effects").
const DL = ['#FFFFFF', '#EEF3FF', '#FFFFFF'];   // vita fläckar som 012 (2026-12-03 1:41); förut smörgult, rosa, mint
//   // varma fläckar (QA design 1): smörgult, rosa, mint, tonar långsamt över i varandra (ca 9 s), inget blinkar
const FLACK = [[560, 900, 210, 58, 300, 34, 19, 0], [1380, 975, 230, 66, 330, 30, 23, 2.1], [960, 1030, 200, 52, 430, 22, 21, 4.0], [760, 790, 150, 38, 240, 16, 25, 1.3], [1180, 805, 150, 38, 260, 16, 27, 5.0]];   // bara på golvet, glider lugnt (19–27 s varvet)
const KAGLA = [-62, -36, -12, 12, 36, 62];   // sex breda käglor som 012:s disco (2026-12-03 1:41)
function ljus() {
  const on = del(86.1, 87.1, NU), x = takt(NU), n = Math.floor(x / 4), ov = kl((x / 4 - n) * 4 * NP / 0.6), k = NU + OFF - T0;   // k i ny sångtid: fläckarna och käglorna fortsätter genom hoppet 110,7
  const ton = j => { const u = k / 9 + j * 0.8, i0 = Math.floor(u), w = sm(u - i0), a = hexrgb(DL[(i0 % 3 + 3) % 3]), b = hexrgb(DL[((i0 + 1) % 3 + 3) % 3]); return `rgb(${a.map((v, q) => Math.round(lerp(v, b[q], w)))})`; };
  const { x: kx, y: ky } = kulLage(), sn = SNURR_FAS(NU) / 40, snurr = puls(SNURR[0], SNURR[0] + 0.3, SNURR[1], SNURR[1] + 0.6, NU);
  if (on < 0.01) { $('ljus').innerHTML = ''; return; }
  const flackar = FLACK.map(([X, Y, rx, ry, ax, ay, p, fa], i) => { const v = 2 * Math.PI * k / p + fa; return `<ellipse cx="${f1(X + ax * Math.sin(v))}" cy="${f1(Y + ay * Math.sin(2 * v + 1))}" rx="${rx}" ry="${ry}" fill="${ton(n - 1 + i)}"/>`; }).join('');
  const kaglor = KAGLA.map((a, i) => `<path d="M-14 0L14 0L190 1150L-190 1150Z" fill="url(#kagla)" transform="translate(${f1(kx)} ${f1(ky)}) rotate(${f1(a + 10 * Math.sin(2 * Math.PI * k / 14 + i * 1.7) + 40 * Math.sin(sn * 0.6 + i) * snurr)})"/>`).join('');
  $('ljus').innerHTML = `<g opacity="${f1(on)}">${golvljus()}</g><g opacity="${f1(0.5 * on)}" filter="url(#flackoskarpa)">${flackar}</g><g opacity="${f1(0.85 * on)}">${kaglor}</g>`;
}

// --- golvet lyser (Sanna 2026-12-03 feedback 2:05 "subtle glow to floor, review pink song"; 005:s discoljus.js GOLV): några rutor
// i schackgolvet (lager/disco-silver.jpg, mätt: radernas kanter y 692 · 724 · 778 · 856 · 972 · 1080, rutorna 229 px breda vid y 700
// och 253 vid 1060, mitten x 960) tänds mjukt och långsamt i vitt och kallt blått, fyra nya varje takt, två lager en halv takt isär så
// att något alltid tonar in medan något annat tonar ut. Inget blinkar. Under varje djur en mjuk ljuspöl som andas med takten.
const GRAD = [688, 725, 772, 854, 974, 1090], GB = y => 229 + 24 * (y - 700) / 360, GX = (y, e) => 960 + e * GB(y);
const GFARG = ['#FFFFFF', '#D6E2FF', '#EEF2FF', '#C4D4FF'];
function golvRuta(i, j) { const [y0, y1] = [GRAD[j], GRAD[j + 1]], e0 = i - 0.5, e1 = i + 0.5;
  return `M${f1(GX(y0, e0))} ${y0}L${f1(GX(y0, e1))} ${y0}L${f1(GX(y1, e1))} ${y1}L${f1(GX(y1, e0))} ${y1}Z`; }
function golvljus() {
  const x = takt(NU) / 4; let h = '';
  for (const fas of [0, 0.5]) { const n = Math.floor(x - fas), p = x - fas - n, o = Math.sin(Math.PI * p) ** 2;
    for (let q = 0; q < 4; q++) { const i = Math.floor(slump(n * 7.3 + q * 2.9 + fas * 11) * 9) - 4, j = Math.floor(slump(n * 3.7 + q * 5.1 + fas * 13) * 5);
      h += `<path d="${golvRuta(i, j)}" fill="${GFARG[(n + q) & 3]}" opacity="${f1(0.3 * o)}"/>`; } }
  return `<g filter="url(#golvoskarpa)" style="mix-blend-mode:screen">${h}</g>`;
}
function ljuspol(x, on) {
  const a = 0.85 + 0.15 * Math.cos(2 * Math.PI * takt(NU) / 2);   // andas på två slag
  return `<ellipse cx="${f1(x)}" cy="${GOLV - 8}" rx="250" ry="56" fill="url(#ljuspol)" opacity="${f1(0.5 * a * on)}"/>`;
}

// --- stjärnregnet (005, 013): fem små vita stjärnor runt den som dansar, som tänds och släcks en i taget (bara i solona och varv 2). På "Snurra runt!" går ringen ett varv.
function stjarnregn(xs, ym, rx, ry, t) {
  const vr = 2 * Math.PI * sm((NU - SNURR[0] - 0.1) / 1.4); let h = '';
  for (let i = 0; i < 5; i++) {
    const v = i / 5 * 2 * Math.PI + 0.4 + vr, g = Math.max(0, Math.sin(2 * Math.PI * (t / 1.8 + i * 0.37))) ** 2; if (g < 0.03) continue;
    const x = xs + rx * Math.cos(v), y = ym + ry * Math.sin(v) - 30 * Math.sin(v * 2 + t);
    h += `<path d="${stjFyra(9 + (i % 3) * 4)}" fill="#fff" opacity="0.75" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(25 * g)}) scale(${g.toFixed(3)})"/>`; }
  return h;
}

// glitterdamm vid fötterna på "Stampa med foten!": varje stamp (på slaget) puffar upp några silverkorn som sjunker igen
function damm() {
  const x = takt(NU); let h = '';
  for (const n0 of [Math.floor(x), Math.floor(x) - 1]) { const q = (x - n0) * DB; if (q < 0 || q > 0.7 || n0 * DB + D0 < 112.0) continue;
    const sida = n0 & 1 ? 1 : -1;
    for (const n of ['katt', 'hund', 'uggla']) for (let i = 0; i < 5; i++) {
      const fx = FX[n] + sida * 55 + (slump(i * 3.1 + n0) - 0.5) * 70, v = 140 + 90 * slump(i * 1.7 + n0), y = GOLV - v * q + 260 * q * q, o = 0.8 * (1 - q / 0.7);
      h += `<circle cx="${f1(fx + (slump(i * 5.3 + n0) - 0.5) * 60 * q)}" cy="${f1(y)}" r="${f1(3 + 3 * slump(i + n0))}" fill="#fff" opacity="${f1(o)}"/>`; } }
  return h;
}

// --- seek ---------------------------------------------------------------------------------------------------------------------------
let F;
// Hoppet vid ny sångtid 110,7 (ny-sang.js: från Silverracets 106,0 tillbaka till 88,6, samma helbild): figurerna glider från sista
// vinkens läge in i dansen på 1,1 s (två slag) i stället för att hoppa, ljuset och takten fortsätter i den nya klockan.
// Sanna 2026-12-03 15:10, 1:59 "jagged cut here fix": 0,5 s var för kort, figurerna ryckte till när blandningen tog slut.
const HOPP = [110.7, 106.0 - 0.001, 1.1];
function lageH(n) {
  const nyt = NU + OFF, k = nyt >= HOPP[0] && nyt < HOPP[0] + HOPP[2] && NU < 95 ? sm((nyt - HOPP[0]) / HOPP[2]) : 1;
  if (k >= 1) return lage(n);
  const [f1, p1] = lage(n), nu = NU, off = OFF; NU = HOPP[1]; OFF = nyt - NU; const [f0, p0] = lage(n); NU = nu; OFF = off;
  const L = F[n].L; return [blandaF(L, f0, f1, k), { ...p1, ...L.blandaPose(p0, p1, k) }];
}
window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001); OFF = (window.NYT ?? NU) - NU;
  const kl0 = KLIPP.findLast(k => k[0] <= NU), K = kl0[1] || utdragning();
  const solo = SOLO = kl0[1] === SOLOK;
  // fasta utsnitt; helbilden får en långsam inåkning över hela bilden (QA 2026-12-03 21:28: 1:39–1:48 och 1:51–2:07 stod helt still),
  // 1,006 → 1,07 mot dansarna, utan takt-pulser (lugn rörelse, inte studsig)
  // Räknas i den nya sångtiden (NYT), eftersom discots klocka hoppar tillbaka 110,7 → 88,6 mitt i den andra helbilden: [94,0–101,4] och [107,24–118,8].
  const nyt = NU + OFF, seg = [[94.0, 101.4], [107.24, 118.8]].find(([a, b]) => nyt >= a && nyt < b), helbild = kl0[1] === HEL || (!kl0[1] && NU > 87.3);
  if (seg && helbild) { const q = sm(kl((nyt - seg[0]) / (seg[1] - seg[0]))); kamera(K[0] + 0.064 * q, K[1], K[2] + 40 * q); }
  else kamera(K[0], K[1], K[2]);
  ljus(); kula();
  let regn = '';
  for (const n of ['katt', 'hund', 'uggla']) {
    const syns = kl0[2].includes(n[0]); F[n].vis(syns); if (!syns) continue;
    const [f, p] = lageH(n), x = solo ? 960 : FX[n];
    F[n].stall(x, GOLV, SK[n]); F[n].rita({ ...f, glad: f.glad.map(v => +(v >= 0.5)) }, p);   // ögonen hela eller inga: riggens klappansikte tonar glad 0→1 och gav dubbla ögon
    $('ljus').insertAdjacentHTML('beforeend', ljuspol(x + (p.x || 0) * SK[n], del(86.1, 87.1, NU)));
    if (n === 'katt') medaljPa(F[n], 2 * GUNG(takt(NU) - 0.4));   // mindre sväng (Sanna 2026-12-03 feedback 1:49 "reduce swing of necklace"; förut 6)   // medaljen från månen (bara katten vann, Sanna 2026-12-03), svänger efter i takten
    if (solo) regn += stjarnregn(x + (p.x || 0) * SK[n], GOLV + (p.lyft || 0) * SK[n] - HOJD * 0.55, HOJD * 0.62, HOJD * 0.5, NU + n.length * 0.7);
  }
  $('gnistor').innerHTML = regn;
  $('marken').innerHTML = dansmarke(NU);
  $('over').innerHTML = TON + mork();
  boil(NU); window.kant?.uppdatera();
};

const E = 'assets/ljud/effekter/';
// nivåerna (granskningen 3): varje effekt toppar runt −22 dB i discot-effekter.wav. tindra-1 och -2 är nästan tomma filer (ett klick), inte med.
// Ingen effekt på klappen (kören klappar).
window.LJUD = [['pling/pling-2', 86.0, 0.3, 1.2], ['disco-skimmer/disco-skimmer-1', 86.05, 0.45, 2.5], ['tindra/tindra-4', 91.45, 0.28, 1.6], ['glitter/glitter-1', 96.75, 0.35, 2.5],
  ['tindra/tindra-4', 104.9, 0.28, 1.1]].map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol, langd }));

document.querySelector('defs').insertAdjacentHTML('beforeend', `<filter id="ljusoskarpa" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="30"/></filter><filter id="flackoskarpa" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="16"/></filter><filter id="golvoskarpa" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="7"/></filter><radialGradient id="ljuspol"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9"/><stop offset="0.55" stop-color="#E4ECFF" stop-opacity="0.35"/><stop offset="1" stop-color="#E4ECFF" stop-opacity="0"/></radialGradient><filter id="kaglaoskarpa" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="9"/></filter>
  <linearGradient id="kagla" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1150"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.5"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>
  <radialGradient id="klippmork" gradientUnits="userSpaceOnUse" cx="960" cy="520" r="900"><stop offset="0.36" stop-color="#141B45" stop-opacity="0"/><stop offset="0.6" stop-color="#141B45" stop-opacity="0.85"/><stop offset="1" stop-color="#141B45" stop-opacity="1"/></radialGradient><radialGradient id="vinjett" cx="50%" cy="48%" r="75%"><stop offset="0.55" stop-color="#101a40" stop-opacity="0"/><stop offset="1" stop-color="#101a40" stop-opacity="1"/></radialGradient>
  <filter id="ikonkant" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter><filter id="dekalskugga" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="markkorn" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="9" result="v"/><feDisplacementMap in="SourceGraphic" in2="v" scale="4" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -6 2.3" result="p"/><feComposite in="p" in2="d" operator="in" result="pk"/><feMerge><feMergeNode in="d"/><feMergeNode in="pk"/></feMerge></filter>`);
// varm ton och vinjett över allt (013), dansmärket under
// matchklippet: mörk kant runt kulan de första 0,35 s, så att ljusheten inte hoppar från månbildens marinblå (Sanna 2026-12-02)
const mork = () => { const k = 1 - ease((NU - 86.0) / 0.35); return k > 0.001 ? `<rect width="1920" height="1080" fill="url(#klippmork)" opacity="${f1(k)}"/>` : ''; };
const TON = `<rect width="1920" height="1080" fill="#FFB27A" opacity="0.07" style="mix-blend-mode:soft-light"/><rect width="1920" height="1080" fill="url(#vinjett)" opacity="0.13"/>`;

// Rummet (Sanna 2026-12-03 1:41 "look at blue song and make more similar composition and styling but keep silver"): 012 Blå sångens
// disco-bla.png (en ton, slät vägg, rutigt golv, horisonten y 688) färgat till silver i kod: ljusheten görs om till en kall silverskala
// (väggen ljust silver ca #CDD3DC, golvet mellansilver med ljusare rutor). Ovanför rummet (syns i utdragningen) är väggen speglad uppåt.
const BILD = '/avsnitt/012-bla-mopeden/storyboard-v2/lager/disco-bla.png', LUM = '<feColorMatrix type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0"/>';
const skala = (id, [r, g, b]) => `<filter id="${id}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">${LUM}<feComponentTransfer><feFuncR type="linear" slope="${r[0]}" intercept="${r[1]}"/><feFuncG type="linear" slope="${g[0]}" intercept="${g[1]}"/><feFuncB type="linear" slope="${b[0]}" intercept="${b[1]}"/></feComponentTransfer></filter>`;
document.querySelector('defs').insertAdjacentHTML('beforeend', skala('silverrum', [[0.89, 0.304], [0.85, 0.357], [0.73, 0.464]])
  + '<clipPath id="vaggklipp"><rect x="-10" y="-1100" width="1940" height="1789"/></clipPath>');
$('rum').innerHTML = `<g filter="url(#silverrum)"><g clip-path="url(#vaggklipp)"><image href="${BILD}" width="1920" height="1080" transform="translate(0 3) scale(1 -1)"/></g><image href="${BILD}" width="1920" height="1080"/></g>`;

window.ready = (async () => {
  await laddaRiggar();
  F = { katt: ny('katt', $('figurer')), hund: ny('hund', $('figurer')), uggla: ny('uggla', $('figurer')) };
  await bilderKlara(); window.seek(0); return true;
})();
