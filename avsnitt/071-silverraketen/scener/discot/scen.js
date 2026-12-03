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
const DB = 0.55928, D0 = 84.146, takt = t => (t - D0) / DB;
const GUNG = y => Math.sin(Math.PI / 2 * Math.cos(Math.PI * y));   // ±1 på slaget, mjuk däremellan
const ease = sm;

// --- platsen ------------------------------------------------------------------------------------------------------------------------
const HOJD = 530, GOLV = 985, FX = { katt: 560, uggla: 1360 };   // utan hunden (Sanna 2026-12-03: "skip the dog"): katten och ugglan, 800 isär   // större djur (Sanna 2026-12-02: "bigger animals"); 530 och 660 isär så att kattens svans aldrig når hundens arm   // 013: fötterna på 985, tre på rad. Katten, hunden och ugglan är bredare än 013:s djur, så 460 px höga och 610 isär: svansar och armar når aldrig grannen
const SK = { katt: HOJD / 711, hund: HOJD / 717, uggla: HOJD / 760 };   // lika stora: kroppsbilden fötter–hjässa 711 / 717 / 760 px i riggen
const KULA = [960, 128, 76];         // 013:s kula: liten, överst i mitten

// --- kameran som 013: gruppen i helbild (1,012, en aning in), solot som egen bild med djuret ensamt mitt i bild (lika stort som 013:s) ---
const HEL = [1.012, 960, 540], SOLOK = [1.4, 960, 690];   // solot: djuret ca 73 % av bildhöjden (Sanna 2026-12-02: "bigger animals")   // solot 1,45 (013: 1,3 på 574 px höga djur; här 460 px, så djuret blir lika stort i bild)
// 87,2: matchklippet. Kameran står nära kulan (kulan har månens plats och storlek i bild) och drar ut till helbild på "Nu ska vi dansa!"
const ZK = 300 / KULA[2], START = [ZK, KULA[0], KULA[1] - (520 - 540) / ZK];
// Utdragningen 87,35–88,35, en rörelse på 1 s med mjuk start och stopp (granskning-dramatik M11: ingen tom dimma), zoomen och
// tippningen samtidigt. Huvudena kommer in i bildens underkant först när zoomen är under ca 1,6 (granskningen 12: inget jättestort
// hundansikte förbi kameran), sedan glider gruppen upp på plats.
function utdragning() {
  const u = ease((NU - 86.15) / 1.0), z = Math.exp(lerp(Math.log(ZK), Math.log(HEL[0]), u));
  const tak = GOLV - HOJD - 540 / z + 640 * kl((1.6 - z) / 0.6);   // bildens underkant högst så här långt ner i figurerna
  return [z, 960, Math.min(lerp(START[2], HEL[2], u), tak)];
}
// varv 2 (granskning-dramatik D11): "Snurra runt!" närbild på kulan som snurrar, "Stampa med foten!" lite närmare och lägre, fötterna
// mot golvet med glitterdamm i stampen (alla tre hela i bild), "Hoppa högt!" och "Vinka till månen!" i helbild (kulan syns)
const NARA = [1.15, 960, 600];   // gruppen lite närmare (huvud till knän) på andra klapp-raden, alla tre hela i bredd
// [från, kamera, vilka syns]: varv 1 i grupp, varv 2 ett solo per rad (djuret ensamt mitt i bild), sista vinken i grupp
const KLIPP = [[86.0, null, 'ku'], [89.3, HEL, 'ku'], [93.56, NARA, 'ku'], [95.54, HEL, 'ku'],
  [96.7, SOLOK, 'k'], [100.04, SOLOK, 'u'], [102.54, NARA, 'ku'], [104.83, HEL, 'ku']];   // utan hunden: ugglans solo vinkar, klappa tillsammans

// --- rörelserna (sångtid), en lista per figur. Byten glider över 0,4 s ------------------------------------------------------------
const V1 = [[89.3, 'klapp'], [91.4, 'vinka'], [93.56, 'klapp'], [95.54, 'vinka']];
const TUR = {
  katt: [[86.0, 'dans'], ...V1, [96.7, 'klapp'], [100.04, 'titta'], [102.54, 'klapp'], [104.83, 'vinka']],
  uggla: [[86.0, 'dans'], ...V1, [96.7, 'titta'], [100.04, 'vinka'], [102.54, 'klapp'], [104.83, 'vinka']] };
const KLAPP_C = [D0 + 11 * DB, D0 + 19 * DB, D0 + 27 * DB, D0 + 35.5 * DB];   // första "klapp" i varje klapprad (90,30 · 94,77 · 99,25 · 104,00)
const OGON = { katt: 0, hund: 3, uggla: 6 };   // ögonens fas: blundar aldrig alla samtidigt
const VINK0 = { katt: 0.1, hund: 0.35, uggla: 0.6 };   // vinkningarna 0,25 s isär
const VINK = [[91.4, 93.56], [95.54, 96.7], [100.04, 102.54], [104.83, 106.6]];   // sista vinkningen klipps mitt i (106,0)
const VARM = { katt: 0, hund: 0, uggla: 1 }, VSIDA = { katt: 1, hund: 0, uggla: -1 };   // ytterarmen vinkar (0 = bildens vänstra), aldrig in mot grannen; blicken och vridningen mot kulan

// 006 v2:s dans (lk-figur 3c): riggens dansa (mittdelen) satt på slagen, ett steg åt sidan per slag, kroppen sjunker på slaget,
// huvudet 0,22 slag efter, svans och öron 0,4 slag efter; armarna turas om i fyra slag och är uppe i fyra (56° ± 6°). amp < 1: de som tittar på.
function dans(L, amp = 1, armUpp = true) {
  const x = takt(NU), s = GUNG(x), e = GUNG(x - 0.22), ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  const [, p] = L.ROR.dansa(1 + (((x / 2 + 0.25) % 1) + 1) % 1), c = ((x % 8) + 8) % 8, upp = armUpp && amp >= 1 ? del(4, 5, c) * (1 - del(7, 8, c)) : 0;
  return { ...p, x: 36 * amp * s, luta: 4 * amp * s, boj: (p.boj || 0) * amp, lyft: -16 * amp * (1 - ner), strack: -0.028 * amp * ner, bred: 0.018 * amp * ner,
    rikt: 0.1 * amp * e, upp: 0.12 * amp * (0.5 - ner), armar: p.armar.map((a, i) => lerp(a * amp, 56 + 6 * s * (i ? -1 : 1), upp)),
    ben: p.ben.map(a => a * amp), benY: [-30 * amp * Math.max(0, s), -30 * amp * Math.max(0, -s)] };
}
// vinkningen (006 v2 kit.js, Sanna 2026-11-26): dipp, lyft, svängar 1,25/s som saktar in i ändarna, kroppen gungar emot, ner på slutet.
// Bildens vänstra arm (mot fönstret), bakom kroppen snett ut förbi kanten (minnet "vinkande arm bakom kroppen"), aldrig ARMROR.vinka.
const pop = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.pow(1 - k, 3) * Math.cos(k * 2.2);
const sving = u => { const x = Math.sin(2 * Math.PI * 1.25 * u); return Math.sign(x) * Math.pow(Math.abs(x), 0.7); };
function vinkV(u, W, bas = 62, amp = 14) {
  const upp = pop(Math.max(0, u - 0.12) * 1.1) * (1 - del(W - 0.5, W, u)), dipp = -6 * Math.sin(Math.PI * kl(u / 0.14));
  const env = del(0.3, 0.6, u) * (1 - del(W - 0.6, W - 0.3, u)), sv = sving(Math.max(0, u - 0.4)) * env;
  return { arm: upp * (bas + amp * sv) + dipp, luta: 3 * sv * upp, rikt: -0.3 * upp, upp: 0.25 * upp };
}
function rorelse(n, typ, t0) {
  const L = F[n].L, x = takt(NU), s = GUNG(x), e = GUNG(x - 0.22), ee = GUNG(x - 0.4), ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  const P = o => ({ ...L.POSE0, ...o }), c8 = ((x + OGON[n]) % 8 + 8) % 8, glad = ans(L, 'glad', 'jatteglad', c8 >= 5 ? 1 : 0);   // hårt byte på slaget: aldrig halva ögon
  if (typ === 'dans') return [glad, P(dans(L, NU < 86.7 ? 0.75 : 1, NU >= 87.7))];
  if (typ === 'titta') return [ans(L, 'glad', 'jatteglad', 0), P({ ...dans(L, 0.55, false), rikt: 0.05 * e })];   // syns inte (solot är en egen bild), dansar lugnt
  if (typ === 'vicka') {   // "Vicka på rumpan!": stora mjuka svängar på slagen, överkroppen emot, svansen efter
    const [, p] = L.ROR.dansa(1 + (((x / 2 + 0.25) % 1) + 1) % 1);
    return [glad, P({ ...p, x: 44 * s, luta: 6 * s, boj: -4 * e, lyft: -10 * (1 - ner), strack: -0.024 * ner, bred: 0.02 * ner, rikt: 0.12 * e, svans: 16 * ee,
      armar: p.armar.map(a => 0.6 * a), oron: [6 * e, 6 * e], benY: [-26 * Math.max(0, s), -26 * Math.max(0, -s)], ben: [5 * Math.max(0, s), 5 * Math.max(0, -s)] })]; }
  if (typ === 'klapp') {   // riggens klapp (händerna möts på 1,0 · 1,5 · 2,0 i dess 3 s-loop) utdragen så att tassarna möts på "klapp, klapp, klapp"
    // (halvslagen KLAPP_C, + DB/2, + DB); före loopen dansar de lugnt på "Klappa händerna" och glider in i klappen, kroppen gungar med
    const c1 = KLAPP_C.find(c => c > t0), T = 1 + (NU - c1) / (DB / 2) * 0.5, k = sm(T / 0.4);
    const [fk, pk] = L.ROR.klappa(kl(T, 0, 2.999)), d = P(dans(L, 0.55, false)), pk2 = { ...pk, x: 14 * s, luta: 2 * s, rikt: 0.06 * e, lyft: (pk.lyft || 0) - 8 * (1 - ner) };
    return k >= 1 ? [fk, pk2] : [L.blanda(glad, fk, k), { ...pk2, ...L.blandaPose(d, pk2, k) }]; }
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
    const [a, b] = VINK.find(([a, b]) => NU >= a - 0.5 && NU < b + 0.5) || VINK[0], u = Math.max(0, NU - a - VINK0[n]), v = vinkV(u, b - a - VINK0[n], 76), d = dans(L, 0.4, false), j = VARM[n], sd = VSIDA[n];
    const armar = d.armar.map((x, i) => i === j ? x * (1 - del(0, 0.3, u)) + v.arm : x);
    const sa = j ? 1 : -1;
    return [{ ...ans(L, 'glad', 'jatteglad', 1), titt: [10 * sd, -12] }, P({ ...d, armar, luta: d.luta - sa * v.luta, rikt: -sd * v.rikt + d.rikt * 0.3, upp: v.upp })]; }
  return [glad, P({})];
}
// läget just nu: rörelsen på raden, med 0,4 s mjuk övergång från förra raden (blandar ansikte och pose)
function lage(n) {
  const T = TUR[n]; let i = 0; while (i + 1 < T.length && NU >= T[i + 1][0]) i++;
  const [f1, p1] = rorelse(n, T[i][1], T[i][0]), k = i ? sm((NU - T[i][0]) / 0.4) : 1;
  if (k >= 1) return [f1, p1];
  const [f0, p0] = rorelse(n, T[i - 1][1], T[i - 1][0]), L = F[n].L;
  return [L.blanda(f0, f1, k), { ...p1, ...L.blandaPose(p0, p1, k) }];
}

// --- discokulan i kod: rutor på ett klot som snurrar (longituden vandrar), i silver med blänk och glimtar ---------------------------
const KTON = ['#EEF2F8', '#CBD3DF', '#B5BFCD', '#F8FAFD', '#A3AEBF', '#DCE2EB'];
const hexrgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
function kulan(cx, cy, r, vinkel, fas) {
  const N = 9, M = 18, rad = Math.PI / 180; let h = '';
  for (let i = 0; i < N; i++) { const a = -90 + 180 * i / N, b = a + 180 / N;
    for (let j = 0; j < M; j++) { let c = ((j * 360 / M + fas) % 360 + 360) % 360 - 180, d = c + 360 / M; if (d <= -90 || c >= 90) continue; c = Math.max(c, -90); d = Math.min(d, 90);
      const pt = (la, lo) => [cx + r * Math.sin(lo * rad) * Math.cos(la * rad), cy - r * Math.sin(la * rad)];
      const q = [pt(a, c), pt(a, d), pt(b, d), pt(b, c)], mitt = (c + d) / 2, ljus = 0.62 + 0.38 * Math.cos((mitt + 25) * rad) * Math.cos(((a + b) / 2 - 25) * rad);
      const ton = hexrgb(KTON[(i * 7 + j * 5) % KTON.length]).map(v => Math.round(Math.min(255, v * (0.55 + 0.5 * ljus))));
      h += `<path d="M${q.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}Z" fill="rgb(${ton})"/>`; } }
  return `<g transform="rotate(${f1(vinkel)} ${f1(cx)} ${f1(cy)})"><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="#7C879A"/><g stroke="#7C879A" stroke-width="${f1(r * 0.018)}" stroke-linejoin="round">${h}</g>
    <ellipse cx="${f1(cx - r * 0.34)}" cy="${f1(cy - r * 0.38)}" rx="${f1(r * 0.3)}" ry="${f1(r * 0.2)}" transform="rotate(-35 ${f1(cx - r * 0.34)} ${f1(cy - r * 0.38)})" fill="#fff" opacity="0.32"/>
    <path d="M${f1(cx + r * 0.62)} ${f1(cy - r * 0.55)} A${f1(r * 0.93)} ${f1(r * 0.93)} 0 0 1 ${f1(cx + r * 0.55)} ${f1(cy + r * 0.66)}" fill="none" stroke="#5d6677" stroke-width="${f1(r * 0.1)}" stroke-linecap="round" opacity="0.16"/></g>`;
}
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
const DL = ['#FFFFFF', '#C9D6FF', '#FFEBC2', '#B4C6FF', '#F2F5FA', '#DCD2FF'];
const FLACK = [[460, 900, 210, 66, 360, 40, 13, 0], [1250, 980, 240, 76, 420, 36, 16, 2.1], [890, 840, 180, 56, 530, 25, 11, 4.0],
  [350, 420, 98, 98, 220, 120, 14, 1.0], [1560, 360, 90, 90, 240, 140, 12, 3.2], [980, 280, 106, 106, 460, 56, 17, 5.1]];
const KAGLA = [-58, -22, 22, 58];
function ljus() {
  const on = del(86.1, 87.1, NU), x = takt(NU), n = Math.floor(x / 4), ov = kl((x / 4 - n) * 4 * DB / 0.6), k = NU - T0;
  const ton = j => { const a = hexrgb(DL[(j + 600) % 6]), b = hexrgb(DL[(j + 601) % 6]); return `rgb(${a.map((v, q) => Math.round(lerp(v, b[q], ov)))})`; };
  const { x: kx, y: ky } = kulLage(), sn = SNURR_FAS(NU) / 40, snurr = puls(SNURR[0], SNURR[0] + 0.3, SNURR[1], SNURR[1] + 0.6, NU);
  if (on < 0.01) { $('ljus').innerHTML = ''; return; }
  const flackar = FLACK.map(([X, Y, rx, ry, ax, ay, p, fa], i) => { const v = 2 * Math.PI * k / p + fa; return `<ellipse cx="${f1(X + ax * Math.sin(v))}" cy="${f1(Y + ay * Math.sin(2 * v + 1))}" rx="${rx}" ry="${ry}" fill="${ton(n - 1 + i)}"/>`; }).join('');
  const kaglor = KAGLA.map((a, i) => `<path d="M-16 0L16 0L230 1150L-230 1150Z" fill="url(#kagla)" transform="translate(${f1(kx)} ${f1(ky)}) rotate(${f1(a + 10 * Math.sin(2 * Math.PI * k / 14 + i * 1.7) + 40 * Math.sin(sn * 0.6 + i) * snurr)})"/>`).join('');
  $('ljus').innerHTML = `<g opacity="${f1(0.26 * on)}" filter="url(#ljusoskarpa)">${flackar}</g><g opacity="${f1(0.7 * on)}" filter="url(#kaglaoskarpa)">${kaglor}</g>`;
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
    for (const n of ['katt', 'uggla']) for (let i = 0; i < 5; i++) {
      const fx = FX[n] + sida * 55 + (slump(i * 3.1 + n0) - 0.5) * 70, v = 140 + 90 * slump(i * 1.7 + n0), y = GOLV - v * q + 260 * q * q, o = 0.8 * (1 - q / 0.7);
      h += `<circle cx="${f1(fx + (slump(i * 5.3 + n0) - 0.5) * 60 * q)}" cy="${f1(y)}" r="${f1(3 + 3 * slump(i + n0))}" fill="#fff" opacity="${f1(o)}"/>`; } }
  return h;
}

// --- seek ---------------------------------------------------------------------------------------------------------------------------
let F;
window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001);
  const kl0 = KLIPP.findLast(k => k[0] <= NU), K = kl0[1] || utdragning();
  const solo = kl0[1] === SOLOK;
  // fasta utsnitt, ingen åkning i bilderna (granskningen 11: närmare utsnitt i stället för fler åkningar; rörelsen i figurerna)
  kamera(K[0], K[1], K[2]);
  ljus(); kula();
  let regn = '';
  for (const n of ['katt', 'uggla']) {
    const syns = kl0[2].includes(n[0]); F[n].vis(syns); if (!syns) continue;
    const [f, p] = lage(n), x = solo ? 960 : FX[n];
    F[n].stall(x, GOLV, SK[n]); F[n].rita(f, p);
    if (n === 'katt') medaljPa(F[n], 6 * GUNG(takt(NU) - 0.4));   // medaljen från månen (bara katten vann, Sanna 2026-12-03), svänger efter i takten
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

document.querySelector('defs').insertAdjacentHTML('beforeend', `<filter id="ljusoskarpa" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="30"/></filter><filter id="kaglaoskarpa" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="9"/></filter>
  <linearGradient id="kagla" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1150"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.5"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>
  <radialGradient id="klippmork" gradientUnits="userSpaceOnUse" cx="960" cy="520" r="900"><stop offset="0.36" stop-color="#141B45" stop-opacity="0"/><stop offset="0.6" stop-color="#141B45" stop-opacity="0.85"/><stop offset="1" stop-color="#141B45" stop-opacity="1"/></radialGradient><radialGradient id="vinjett" cx="50%" cy="48%" r="75%"><stop offset="0.55" stop-color="#101a40" stop-opacity="0"/><stop offset="1" stop-color="#101a40" stop-opacity="1"/></radialGradient>
  <filter id="ikonkant" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter><filter id="dekalskugga" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="markkorn" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="9" result="v"/><feDisplacementMap in="SourceGraphic" in2="v" scale="4" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -6 2.3" result="p"/><feComposite in="p" in2="d" operator="in" result="pk"/><feMerge><feMergeNode in="d"/><feMergeNode in="pk"/></feMerge></filter>`);
// varm ton och vinjett över allt (013), dansmärket under
// matchklippet: mörk kant runt kulan de första 0,35 s, så att ljusheten inte hoppar från månbildens marinblå (Sanna 2026-12-02)
const mork = () => { const k = 1 - ease((NU - 86.0) / 0.35); return k > 0.001 ? `<rect width="1920" height="1080" fill="url(#klippmork)" opacity="${f1(k)}"/>` : ''; };
const TON = `<rect width="1920" height="1080" fill="#FFB27A" opacity="0.07" style="mix-blend-mode:soft-light"/><rect width="1920" height="1080" fill="url(#vinjett)" opacity="0.13"/>`;

// ovanför rummet (syns i utdragningen): väggen speglad uppåt, så att blänken fortsätter utan skarv
$('rum').innerHTML = `<image href="/avsnitt/071-silverraketen/lager/disco-silver.jpg" width="1920" height="1080" transform="translate(0 3) scale(1 -1)"/><image href="/avsnitt/071-silverraketen/lager/disco-silver.jpg" width="1920" height="1080"/>`;

window.ready = (async () => {
  await laddaRiggar();
  F = { katt: ny('katt', $('figurer')), uggla: ny('uggla', $('figurer')) };
  await bilderKlara(); window.seek(0); return true;
})();
