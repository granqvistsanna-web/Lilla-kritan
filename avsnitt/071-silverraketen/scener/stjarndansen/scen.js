// 071 Silversången: stjärndansen i mellanspelet (storyboard 07a–07e, sångtid 75,6–87,2), i rymden vid månen. Som blomdansen i 008:
// fem silverstjärnor med ansikten i kod står på rad framför raketen, en tänds per slag, en våg längs raden (07a). En dansar i otakt,
// tittar sig omkring och tumlar loss (07b). Katten blir ledsen i fönstret; stjärnan flyter upp och landar mjukt mot månens kant, och
// månen ser efter den (07c). Månen blåser en liten puff, stjärnan flyter tillbaka till sin plats i raden, blinkar tack och raden gör en
// sista våg i takt (07d). Ingen uggla i rymden (Sanna 2026-12-02: "no owl in space"). Katten klappar, kameran
// glider in mot månen som ler stort mitt i bild (07e) och står still på matchklippet till discokulan (07f, sångtid 87,2):
// månen i bild mitt (960, 520), radie 300, rot = 40 × (NU − 87,2). Allt räknas ur sångtiden NU.
const T0 = 75.6, T1 = 87.2;
window.DURATION = T1 - T0; window.SANG = [T0, T1];

// takten (samma som discot, librosa 84–121 s; stämmer här inom ca 0,05 s): slagen på 1,6304 + n × 0,54989
const DB = 0.54989, D0 = 1.6304, takt = t => (t - D0) / DB, slag = n => D0 + n * DB;
const GUNG = y => Math.sin(Math.PI / 2 * Math.cos(Math.PI * y));   // ±1 på slaget, mjuk däremellan (lk-figur 3c)
const pop = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.pow(1 - k, 3) * Math.cos(k * 2.2);

// --- platsen: rymden i remsan. Lokala koordinater 1920 × 1080 (helbild), lokal y 0 = remsans y −4950 (rymden börjar över −3400) ------
const OY = -4950;
const FOT = [520, 1010], RS = 0.72;                       // raketen svävar upprätt till vänster (ca 590 px hög)
const MANE_P = [1120, 330], MANE_R = 175;                 // månen uppe i mitten; 07e slutar med den i bild (960, 520), radie 300
const STJ = { f: A + 'bakgrunder/stjarnhimlen-saker/stjarna-2.png', w: 349, h: 347, c: [174, 189], px: 140 };   // Sannas silverstjärna, mitten (174, 189)
const SS = STJ.px / STJ.h, SPETS = 188 * SS;              // skala; från mitten till översta spetsen (ca 76 px)
const RAD = [880, 1060, 1240, 1420, 1600].map((x, i) => [x, 760 + (i % 2) * 12]);   // 180 px isär, 40 px luft mellan spetsarna
const MISS = 3;                                           // stjärnan som dansar i otakt och tumlar loss

// --- tiderna (sångtid) ----------------------------------------------------------------------------------------------------------------
const TAND = i => slag(135 + i);                          // 75,87 76,42 76,97 77,52 78,07: en tänds per slag
const W1 = slag(139), W2 = slag(148);                     // vågorna: 78,07 och 84,67 (0,275 s per stjärna, ett halvt slag)
// granskning-dramatik D3/M8 (Sanna 2026-12-02 "Yes, send all"): stjärnan vinglar i otakt 79,6–80,1, glider mjukt ut ur raden 80,1–80,5
// (tippar högst ±20°, ingen snurr), klippet till katten när den ligger i sin bana; månen fångar den med en liten puff i helbild
const OTAKT = 78.65, KIKA = 79.1, VINGLA = 79.6, TUMLA = 80.1, GLID = 80.5, LANDA = 82.2, PUFF = 82.5, BLAS = 82.7, TILLBAKA = 83.75, BLINKA = 83.85;
const KLAPP = slag(152) - 1.1;                            // kattens klapp på slagen 152–154 (85,22 85,77 86,32)
// granskningen (punkt 7): katten glad i närbild (07e); den ledsna kattnärbilden fick ge plats åt stjärnornas närbilder (2026-12-02);
// katten glad i närbild (07e) och månen i närbild före matchklippet (07e2)
// fler närbilder på stjärnorna när de dansar (Sanna 2026-12-02: "more close cut on stars dancing"): hårda klipp på slagen, minst 1,2 s
// (tre slag), stilla kamera i varje bild. Helbild när stjärnan tumlar loss och landar mot månen; 07e och matchklippet som förut.
// Klippen: på slagen, eller på ett halvt slag där tre slag inte får plats (minst 1,2 s per bild; månen sist 1,16 s, den slutar på 87,2)
const halv = n => slag(n);                                // slag(143.5) osv.: klipp på ett halvt slag
const KATT_GLAD = LANDA + 0.1;                            // katten ledsen tills månen har stjärnan, sedan glad
// färre klipp (granskningen mot receptet: 15,9 klipp/min): fångsten, puffen och tillbakafärden i en bild (07c)
const ID = [['07a', 75.6], ['07a2', slag(137)], ['07b', slag(140)], ['07b3', halv(143.5)], ['07c', slag(146)], ['07e', slag(150)], ['07e2', slag(153)]];

// --- stjärnans bana ---------------------------------------------------------------------------------------------------------------------
// Landningen mot månen: stjärnan upprätt, mitten snett ner till höger om månen (56°) så långt ut att närmaste spetsen har 5 px luft
const TOPPAR = [-90, -18, 54, 126, 198].map(a => [Math.cos(a * Math.PI / 180) * SPETS, Math.sin(a * Math.PI / 180) * SPETS]);
const LP = (() => { const a = 56 * Math.PI / 180; for (let D = 150; D < 400; D += 0.5) { const p = [MANE_P[0] + D * Math.cos(a), MANE_P[1] + D * Math.sin(a)];
  if (Math.min(...TOPPAR.map(([x, y]) => Math.hypot(p[0] + x - MANE_P[0], p[1] + y - MANE_P[1]))) >= MANE_R + 10) return p; } })();   // 10: stjärnans vita kant (ca 4 px) plus en glipa mot Flow-månens kant, som ligger precis på r
// glider ut ur raden (TUMLA–GLID) upp till G, där den ligger i sin bana när bilden klipper; sedan flyter den mot månen och stannar
// mjukt mot kanten (farten 0 vid landningen)
const G = [1500, 615];
const tumla = t => t < GLID ? [lerp(RAD[MISS][0], G[0], sm((t - TUMLA) / (GLID - TUMLA))), lerp(RAD[MISS][1], G[1], sm((t - TUMLA) / (GLID - TUMLA)))]
  : [lerp(G[0], LP[0], sm((t - GLID) / (LANDA - GLID))), lerp(G[1], LP[1], sm((t - GLID) / (LANDA - GLID))) - 14 * Math.sin(Math.PI * kl((t - GLID) / (LANDA - GLID)))];
// månen blåser: åt höger först (bort från månen), sedan ner i luckan; vickar lite medan den flyter
const flyt = t => [lerp(LP[0], RAD[MISS][0], sm((t - BLAS) / 0.7)), lerp(LP[1], RAD[MISS][1], sm((t - BLAS - 0.3) / 0.75))];
const missPos = t => t < TUMLA ? RAD[MISS] : t < LANDA ? tumla(t) : t < BLAS ? LP : t < TILLBAKA ? flyt(t) : RAD[MISS];

// --- månens snurr: medurs, 4°/s i början, 40°/s från 85,8, vinkeln 0 på klippet (87,2) --------------------------------------------------
const vinkel = (() => { const w = t => 4 + 36 * sm((t - 84.6) / 1.2), dt = 1 / 240, tab = []; let acc = 0;
  for (let t = T1 + 0.5; t >= T0 - 0.5; t -= dt) { tab.push([t, acc]); acc -= w(t) * dt; }
  tab.reverse(); const r = t => { const i = kl((t - tab[0][0]) / dt, 0, tab.length - 1.001), a = Math.floor(i); return lerp(tab[a][1], tab[a + 1][1], i - a); }, r1 = r(T1);
  return t => r(t) - r1; })();
const MROT0 = vinkel(T1);   // ska vara 0

// --- världen -----------------------------------------------------------------------------------------------------------------------
$('himmel').innerHTML = `<image href="${REMSA.f}" x="${REMSA.x}" y="${REMSA.y - OY}" width="${REMSA.w}" height="${REMSA.h}"/>`;
let F, R, S = [];
function byggStjarnor() {
  S = RAD.map(() => { const g = grupp($('stjarnor'), `<g class="t"><image href="${STJ.f}" width="${STJ.w}" height="${STJ.h}"/><g class="a"></g></g>`);
    window.kant?.lagg(g); return { g, t: g.querySelector('.t'), a: g.querySelector('.a') }; });
}
// ansiktet i stjärnans egna pixlar (349 × 347): ögon (opp, glad, blund, blinka), kinder, mun (le, skratt, o), titt i px
const M = '#3c4254';
function ansikte({ ogon = 'opp', titt = [0, 0], mun = 'le' }) {
  const [tx, ty] = titt, oga = (x, typ) => typ === 'glad' ? `<path d="M${x - 15} 172Q${x} 154 ${x + 15} 172" fill="none" stroke="${M}" stroke-width="8" stroke-linecap="round"/>`
    : typ === 'blund' ? `<path d="M${x - 15} 166Q${x} 181 ${x + 15} 166" fill="none" stroke="${M}" stroke-width="8" stroke-linecap="round"/>`
    : `<ellipse cx="${f1(x + tx)}" cy="${f1(168 + ty)}" rx="12" ry="16" fill="${M}"/><circle cx="${f1(x + tx + 4)}" cy="${f1(162 + ty)}" r="5" fill="#fff"/>`;
  const [ov, oh] = ogon === 'blinka' ? ['opp', 'glad'] : [ogon, ogon];
  const m = mun === 'skratt' ? `<path d="M154 196Q174 200 194 196Q192 226 174 227Q156 226 154 196Z" fill="#6b4a5a" stroke="${M}" stroke-width="6" stroke-linejoin="round"/>`
    : mun === 'o' ? `<ellipse cx="174" cy="208" rx="10" ry="13" fill="#6b4a5a" stroke="${M}" stroke-width="6"/>`
    : `<path d="M158 198Q174 215 190 198" fill="none" stroke="${M}" stroke-width="8" stroke-linecap="round"/>`;
  return `<g fill="#e9a3b4" opacity="0.7"><ellipse cx="114" cy="196" rx="17" ry="11"/><ellipse cx="234" cy="196" rx="17" ry="11"/></g>${oga(140, ov)}${oga(208, oh)}${m}`;
}
function rita(i, { x, y, v = 0, k = 1, tryck = 0, o = 1, ...a }) {
  // flytten på gruppen som har kanten: kant.js låter filterrutan växa bara när bboxen ändrar storlek, så en flytt inuti klipptes av
  const s = S[i]; s.g.setAttribute('opacity', f1(o)); s.g.setAttribute('transform', `translate(${f1(x)} ${f1(y)})`);
  s.t.setAttribute('transform', `rotate(${f1(v)}) scale(${(SS * k * (1 + 0.5 * tryck)).toFixed(4)} ${(SS * k * (1 - tryck)).toFixed(4)}) translate(${-STJ.c[0]} ${-STJ.c[1]})`);
  s.a.innerHTML = ansikte(a);
}

// en våg längs raden: en puckel per stjärna, 0,275 s isär
const vag = (W, i, sen = 0) => { const q = (NU - W - sen) / 0.275 - i; return q < -3 || q > 3 ? 0 : Math.exp(-q * q / 0.9); };
// dansen (lk-figur 3c, lugn): tyngden på slaget (sjunker och trycks ihop lite), lutningen gungar åt sidan, ansiktet efter i fas
function stjarna(i) {
  const lit = sm((NU - TAND(i)) / 0.2), uppk = pop((NU - TAND(i)) / 0.45), x = takt(NU);
  const titta = puls(BLAS - 0.2, BLAS + 0.2, 84.2, 84.6, NU);              // de andra står nästan still och tittar när den flyter tillbaka
  let amp = lit * (1 - 0.7 * titta), fas = 0;
  if (i === MISS) fas = 0.5 * del(OTAKT - 0.05, OTAKT + 0.3, NU) * (1 - del(TILLBAKA, TILLBAKA + 0.4, NU));   // i otakt: ett halvt slag efter
  const s = GUNG(x - fas), ner = (1 + Math.cos(2 * Math.PI * (x - fas))) / 2;
  const w = Math.max(vag(W1, i, i === MISS ? 0.35 : 0), i === MISS ? 0 : vag(W2, i));   // i sista vågen blinkar otaktsstjärnan i stället      // otakts-stjärnan kommer för sent i vågen
  let [px, py] = RAD[i], d = { v: 8 * amp * s * (1 - w), dy: (7 * ner - 4) * amp - 34 * w, tryck: 0.05 * amp * (ner - 0.5) - 0.16 * w };
  let ogon = NU < TAND(i) ? 'blund' : NU < TAND(i) + 0.7 ? 'glad' : 'opp', mun = NU < TAND(i) + 0.7 ? 'skratt' : 'le', titt = [0, 0];
  if (((NU + i * 0.83) % 3.4) > 3.27 && ogon === 'opp') ogon = 'blund';
  if (w > 0.5) { ogon = 'glad'; mun = 'skratt'; }
  if (titta > 0.3 && i !== MISS) titt = [Math.sign(missPos(NU)[0] - px) * 7, -6 * titta];   // tittar mot stjärnan som flyter tillbaka
  let v = d.v, tryck = d.tryck;
  if (i === MISS && NU > KIKA - 0.15) {
    // tittar sig omkring (stannar), vinglar, glider ut ur raden och tippar lite (ingen snurr), landar upprätt mot månen, flyter tillbaka, blinkar tack
    const st = 1 - del(KIKA - 0.15, KIKA + 0.15, NU) * (1 - del(TILLBAKA + 0.2, TILLBAKA + 0.6, NU));
    const vingel = 13 * Math.sin(2 * Math.PI * (NU - VINGLA) / 0.5) * puls(VINGLA, VINGLA + 0.15, TUMLA - 0.1, TUMLA + 0.1, NU);
    const tipp = -18 * Math.sin(Math.PI * kl((NU - TUMLA) / (LANDA - TUMLA))) * (0.75 + 0.25 * Math.sin(2 * Math.PI * (NU - TUMLA) / 1.1));   // högst ±20°, upprätt vid landningen
    v = v * st + vingel + (NU < LANDA ? tipp : 0) + 9 * Math.sin(Math.PI * kl((NU - BLAS) / (TILLBAKA - BLAS)));
    tryck = tryck * st + 0.06 * bump(LANDA - 0.05, LANDA + 0.35, NU);   // trycks ihop lite när den landar mot månen
    d.dy *= st; [px, py] = missPos(NU);
    if (NU < TUMLA) { titt = [NU < KIKA + 0.25 ? -9 : 9, -3]; mun = 'o'; ogon = 'opp'; }
    else if (NU < LANDA + 0.15) { mun = 'o'; ogon = 'opp'; titt = [0, 4]; }
    else if (NU < BLAS) { mun = 'le'; ogon = NU < LANDA + 0.8 ? 'glad' : 'opp'; titt = [-8, -7]; }   // tittar upp på månen
    else if (NU < TILLBAKA) { mun = 'skratt'; ogon = 'glad'; }
    else if (NU < BLINKA + 0.5) { mun = 'skratt'; ogon = NU > BLINKA ? 'blinka' : 'opp'; titt = [-6, 0]; }
  }
  rita(i, { x: px, y: py + d.dy, v, k: 0.85 + 0.15 * uppk, tryck, o: 0.32 + 0.68 * lit, ogon, mun, titt });
  return { x: px, y: py + d.dy, lit, w };
}

// gnistor: när en stjärna tänds (fyra ut från mitten), på blinkningen, på fångsten och i sista vågen
function gnistor(pos) { let h = '';
  const sprak = (x, y, t0, n, R0, R1, r) => { const u = (NU - t0) / 0.7; if (u <= 0 || u >= 1) return '';
    return Array.from({ length: n }, (_, j) => { const a = (j / n + 0.12) * 2 * Math.PI, rr = lerp(R0, R1, sm(u)); return silverGnista(x + rr * Math.cos(a), y + rr * Math.sin(a), r * Math.sin(Math.PI * u), 90 * u + j * 20); }).join(''); };
  // ljuseffekterna lägre (071-storyboard, 2026-12-02): mindre gnistor, svagare sken
  pos.forEach((p, i) => { h += sprak(p.x, p.y, TAND(i), 3, 50, 100, 10); h += sprak(p.x, p.y, W2 + 0.275 * i, 1, 75, 95, 7); });   // bara på slagen: tänds, sista vågen
  const m = pos[MISS]; h += sprak(m.x, m.y, BLINKA, 2, 60, 100, 9);
  // månens puff: tre små moln ur munnen mot stjärnan, de når den när den börjar flyta (BLAS)
  const mun = [MANE_P[0], MANE_P[1] + 0.16 * MANE_R];
  for (let j = 0; j < 3; j++) { const u = (NU - PUFF - 0.08 * j) / 0.6; if (u > 0 && u < 1) {
    const q = sm(u * 1.15), x = lerp(mun[0] + 30, LP[0] - 20, q) + 14 * (j - 1), y = lerp(mun[1] + 10, LP[1] - 30, q) + 10 * Math.sin(j * 2.1);
    h += puff(x, y, 12 + 16 * Math.sqrt(u) - 3 * j, 0.85 * (1 - sm((u - 0.55) / 0.45))); } }
  // D3: fångsten, en liten puff mellan månens kant och stjärnan när den landar
  { const u = (NU - LANDA + 0.08) / 0.55, k = [MANE_P[0] + (MANE_R + 4) * Math.cos(56 * Math.PI / 180), MANE_P[1] + (MANE_R + 4) * Math.sin(56 * Math.PI / 180)];
    if (u > 0 && u < 1) for (let j = 0; j < 3; j++) h += puff(k[0] + 22 * (j - 1), k[1] + 6 * Math.abs(j - 1) - 10 * u, 8 + 12 * Math.sqrt(u), 0.8 * (1 - sm((u - 0.4) / 0.6))); }
  // D10: ett skimmer stiger runt månen 86,6–87,2 före matchklippet (silvergnistor som flyter uppåt och tonas)
  for (let j = 0; j < 9; j++) { const u = (NU - 86.6 - 0.05 * j) / 0.75; if (u > 0 && u < 1) {
    const a = (j / 9) * 2 * Math.PI + 0.4, rr = MANE_R * (1.08 + 0.12 * (j % 3) / 2);
    h += silverGnista(MANE_P[0] + rr * Math.cos(a), MANE_P[1] + rr * Math.sin(a) * 0.95 - 60 * u, 7 * Math.sin(Math.PI * u), 120 * u + 40 * j); } }
  $('gnistor').innerHTML = h;
  // mjukt silversken bakom de tända stjärnorna, starkare på slaget
  const ner = (1 + Math.cos(2 * Math.PI * takt(NU))) / 2;
  $('sken').innerHTML = `<defs><radialGradient id="skenR"><stop offset="0" stop-color="#EEF2F8" stop-opacity="1"/><stop offset="0.45" stop-color="#EEF2F8" stop-opacity="0.45"/><stop offset="1" stop-color="#EEF2F8" stop-opacity="0"/></radialGradient></defs>`
    + pos.map((p, i) => p.lit < 0.01 || (i === MISS && NU > TUMLA && NU < TILLBAKA) ? '' :   // inget sken vid månen (ingen gloria, Sanna 2026-12-02)
       `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(110 + 15 * p.w)}" fill="url(#skenR)" opacity="${f1(p.lit * (0.04 + 0.02 * ner + 0.04 * p.w))}"/>`).join('');
}

// katten i fönstret: glad och tittar på raden, förvånad och ledsen när stjärnan tumlar, hoppfull när månen har den, glad och klappar i takt
function katt() {
  const L = F.katt.L, l = liv(0.5); let f, p = { rikt: 0.45, upp: 0.1 }, lyft = 0;
  if (NU < TUMLA) f = ans(L, 'glad', 'jatteglad', 0.5 * puls(TAND(0), TAND(0) + 0.3, 78.4, 78.8, NU));
  else if (NU < TUMLA + 0.35) { f = ans(L, 'glad', 'forvanad', del(TUMLA, TUMLA + 0.25, NU)); p = { rikt: 0.5, upp: -0.2 }; }
  else if (NU < KATT_GLAD) { f = ans(L, 'forvanad', 'ledsen', del(TUMLA + 0.4, TUMLA + 0.7, NU)); p = { rikt: 0.5, upp: -0.6, luta: 3 }; }   // riggens 'ledsen': öronen ner, liten mun, tittar ner
  else if (NU < TILLBAKA) { f = ans(L, 'nyfiken', 'glad', del(KATT_GLAD, KATT_GLAD + 0.35, NU)); p = { rikt: 0.5, upp: 0.4 }; }
  else if (NU < KLAPP) f = ans(L, 'glad', 'jatteglad', del(TILLBAKA, TILLBAKA + 0.3, NU));
  if (NU >= KLAPP) {   // ROR.klappa: klappen på T = 1,0 / 1,5 / 2,0, utdragen så att den hamnar på slagen; katten lyfts så att tassarna syns i fönstret
    const [kf, kp] = L.ROR.klappa((NU - KLAPP) * 0.5 / DB); lyft = -16 * del(KLAPP, KLAPP + 0.3, NU);
    stallKatt(F.katt, lyft, 0); F.katt.rita(kf, { ...kp, rikt: 0.2, luta: (kp.luta || 0) + l.luta }, false); return; }
  stallKatt(F.katt, lyft, 0); F.katt.rita(f, pos(L, p, l), false);
}

// månen med puffmun: samma mane() som i resan, men munnen byts mot en liten rund blåsmun (o 0–1)
const maneO = (x, y, r, o, blas) => { const h = mane(x, y, r, o); if (blas < 0.01) return h;
  const mun = `<ellipse cx="${f1(x + r * 0.02)}" cy="${f1(y + r * 0.2)}" rx="${f1(r * (0.05 + 0.03 * blas))}" ry="${f1(r * (0.05 + 0.04 * blas))}" fill="#6b4a5a" stroke="#5b6478" stroke-width="${f1(r * 0.04)}"/>`;
  return h.replace(/<path d="M[^"]*" fill="none" stroke="#5b6478" stroke-width="[^"]*" stroke-linecap="round"\/><\/g>$/, mun + '</g>'); };

window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001); const id = ID.findLast(k => k[1] <= NU)[0];
  // raketen svävar, lätt gungning, liten låga
  const fy = FOT[1] + 5 * Math.sin(NU * 1.4), v = 2 + 0.8 * Math.sin(NU * 0.9);
  stallRaket(R, FOT[0], fy, v, RS); glans(R, -1, NU); katt();
  const nz = R.tillVarld(RAKET.munstycke); $('rok').innerHTML = laga(nz[0], nz[1] - 6, v, 55, NU);
  // månen: ler, oroar sig när stjärnan tumlar (tittar mot den), ler stort i 07e; snurrar medurs, 0° på klippet
  // månen: ler, oroar sig när stjärnan tumlar och ser efter den, ler när den landar mot kanten, puffar (PUFF), ler stort i 07e
  const oro = puls(TUMLA, TUMLA + 0.3, LANDA - 0.1, LANDA + 0.2, NU), har = puls(LANDA, LANDA + 0.3, BLAS + 0.3, BLAS + 0.7, NU), stort = del(85.4, 86.3, NU);
  const blas = puls(PUFF - 0.3, PUFF, BLAS + 0.15, BLAS + 0.4, NU), mb = Math.max(bump(77.2, 77.4, NU), bump(83.3, 83.5, NU), bump(86.55, 86.75, NU));   // 86,6: månen blinkar före matchklippet (D10)
  const sp = missPos(NU), mt = [kl((sp[0] - MANE_P[0]) / 40, -1, 1), kl((sp[1] - MANE_P[1]) / 40, -1, 1)], ser = Math.max(oro, har);   // tittar efter stjärnan
  $('mane').innerHTML = maneO(MANE_P[0], MANE_P[1], MANE_R, { rot: vinkel(NU), sken: 0.55 + 0.1 * Math.sin(NU * 2.4), le: 1 - 0.75 * oro + 0.3 * har + 1.3 * stort, blink: mb,
    titt: [lerp(-4, 10 * mt[0], ser) * (1 - stort), lerp(5, 10 * mt[1], ser) * (1 - stort)] }, blas);
  const pos = RAD.map((_, i) => stjarna(i)); gnistor(pos);
  // kameran (hårda klipp; 07e glider in mot månen och står still på klippet)
  // fasta utsnitt, stilla kamera i varje bild (granskningen punkt 11); bara 07e2 (månen växer till klippet) rör sig.
  // Närbilderna: två stjärnor ca 47 % av bildhöjden, grannarna till hälften i kanten.
  const fv = R.tillVarld(RAKET.fonster);
  if (id === '07a') kamera(3.8, 1000, 762);                  // närbild stjärna 1 och 2: tänds på slag 135 och 136
  else if (id === '07a2') kamera(3.6, 1330, 766);             // närbild stjärna 3 och 4: tänds på slag 137 och 138 och dansar
  else if (id === '07b') kamera(2.0, 1250, 782);              // halvnära raden: vågen sveper längs raden, stjärna 4 i otakt och tittar sig omkring
  else if (id === '07b3') kamera(2.8, fv[0] - 70, fv[1] + 10);  // närbild: katten ledsen i fönstret, "oj"
  else if (id === '07c') kamera(1.47, 1330, 560);             // halvnära månen och raden: månen fångar stjärnan med en liten puff (82,2), puffar tillbaka den, den landar i luckan, blinkar tack, raden vinkar
  else if (id === '07e') kamera(2.8, fv[0] - 70, fv[1] - 4);  // närbild: katten glad och klappar
  else { const z = lerp(1.6, 300 / MANE_R, sm((NU - ID[7][1]) / 0.8));                                                               // månen ler stort: växer till radie 300 och står still,
    kamera(z, MANE_P[0], MANE_P[1] + 20 / z); }                                                                                  // mitten hela tiden på (960, 520) i bild
  // M9: raketen helt ur bild i 07e2 (den skulle annars kapas i nedre vänstra hörnet, och matchklippets cirkel ska stå ensam)
  for (const g of ['raket', 'rok']) $(g).style.display = id === '07e2' ? 'none' : '';
  boil(NU); window.kant?.uppdatera();
};

const E = 'assets/ljud/effekter/';
// effekterna toppar ca −20 till −24 dB i stjarndansen-effekter.wav (granskningen punkt 3, mätt 2026-12-02); mjau-glad-filerna i assets/ är trasiga (bara ett klick, −31 till −36 dB), så mjauen tas ur originalet i produktion/ljud-original; 3 ms fadeIn så att toppen i första millisekunderna blir kvar
window.LJUD = [
  ...[0, 1, 2, 3, 4].map(i => [`tindra/tindra-${3 + (i % 2)}`, TAND(i), 0.28, 1.2]),   // tindra-3/4 (1 och 2 är platshållare, README)
  ['glitter/glitter-1', W1, 0.3, 1.6],
  ['glitter/glitter-2', TUMLA - 0.05, 0.3, 1.2],                                   // D3: ett fallande "plingeling" när den glider ut ur raden
  ['mjau-oj/mjau-oj-1', halv(143.5) + 0.2, 0.3, 1.2],                              // D3: kattens "oj" i närbilden
  ['landa-mjuk/landa-mjuk-1', LANDA, 0.35, 0.8], ['moln-puff/moln-puff-1', LANDA - 0.1, 0.3, 1.0],   // D3: månen fångar den med en liten puff
  ['puff/puff-1', PUFF, 0.6, 0.8], ['plopp/plopp-1', TILLBAKA - 0.05, 0.22, 0.8], ['glimt/glimt-1', BLINKA - 0.65, 2.5, 1.2],   // glimt toppar 0,71 s in
  ['glitter/glitter-2', W2, 0.3, 1.6], ['../../../produktion/ljud-original/effekter/mjau-ny/mjau-glad-2', slag(151), 0.23, 1.0],
  ...[152, 153].map(n => ['klapp/klapp-1', slag(n), 0.4, 0.5]),
  ['disco-skimmer/disco-skimmer-1', 86.45, 0.38, 0.75]]                            // D10: skimret sväller upp mot matchklippet (plinget i skarven lägger huvudsessionen)
  .map(([n, s, vol, langd]) => ({ fil: n.startsWith('../') ? `${E}${n}.mp3` : `${E}${n}.m4a`, t: s - T0, vol, langd, fadeIn: 0.003 }));   // 3 ms: klappen, tindra och mjauen har sin topp i första millisekunderna

window.ready = (async () => {
  await laddaRiggar(['katt']);
  R = byggRaket($('raket'));
  F = { katt: ny('katt', R.inne, { kant: false }) };
  byggStjarnor(); stallKatt(F.katt);
  if (Math.abs(MROT0) > 1e-6) console.error('månens vinkel på klippet är inte 0:', MROT0);
  await bilderKlara(); window.seek(0); return true;
})();
