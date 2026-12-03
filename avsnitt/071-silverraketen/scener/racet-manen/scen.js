// 071 Silverracet: månen (plan-silverracet.md, Sanna 2026-12-03). Två delar ur samma kod, window.DEL i index.html:
//   DEL 1 (racet-manen/)        sångtid 36,3–56,0  vers 2: raketerna landar sida vid sida, katten och hunden i hjälm. "Titta, en sked!" 39,9: skeden
//                               på marken, katten tar upp den. "Titta, ett mynt!" 45,0: skattkistan reser sig ur kratern och öppnas. "Titta, en medalj!" 49,5:
//                               en stjärna från mållinjen singlar ner och hänger en silvermedalj på var och en. Glädjehopp till 56,0 (kritövergång till refräng 2).
//   DEL 2 (racet-manen/mellan/) sångtid 67,4–86,0  mellanspelet: katten och hunden hoppar av glädje, dunsen skakar kistan och ett mynt hoppar ur och
//                               rullar ner i hålet, båda ledsna. Hålet bubblar, en liten maskformad rymdvarelse (i kod, den fjärde figuren: Sanna 2026-12-03
//                               "Alien, allow 4th figure") tittar upp med myntet på huvudet, hälsar och knyckar upp det i kistan; myntet blinkar tack.
//                               Matchzoom in i myntet (mitt (960, 520), radie 300 på 86,0) till discokulan.
// Tiderna ur ../../rader.txt (whisper, ±0,3 s). Figurerna 327 px (KS 0,46) som i kullen; raketerna RS 0,72.
const DEL = window.DEL || 1;
// Katten ensam på månen (Sanna 2026-12-03: "one character mostly", "maybe just cat on the moon", "only cat gets medal"; vald: katten vinner
// med en nos, hunden vinkar och flyger hem och är tillbaka i discot och på kullen). Hundens raket, hunden och dess medalj ritas inte här.
const ENSAM = true;
const [T0, T1] = { 1: [36.3, 56.0], 2: [67.4, 86.0] }[DEL];
window.DURATION = T1 - T0; window.SANG = [T0, T1];
const KS = 0.46, KH = 711 * KS, GOLV = 905, RS = 0.72;
const RF = { k: [300, 905], h: [720, 905] };                     // raketernas fötter: silverraketen till vänster, hundens bredvid
const KR = [1730, 930], HAL = [2080, 948];                        // kratern med kistan; hålet som myntet rullar ner i (DEL 2)
const X = DEL === 1 ? { k: 1060, h: 1475 } : { k: 1470, h: 1140 };   // DEL 2: hjälmarna rör inte varandra // var katten och hunden står
const SKED_L = 105;
let F, RK, RH, K, SKED0, BS = 1;

// --- tiderna ----------------------------------------------------------------------------------------------------------------------
const ID1 = [['7a', 36.3], ['7b', 38.4], ['7c', 39.6], ['7d', 43.0], ['7e', 44.8], ['7f', 47.5], ['7g', 49.3], ['7h', 51.6], ['7i', 53.4]];
const LAND = { k: 37.45, h: 37.65 }, SKED = 39.9, BOJ = [40.25, 40.7], GREPP = 40.7, UPP = [40.8, 41.3], BLANK = 42.1;
const GLIMT = 44.0, MYNT = 45.0, MYNT2 = 46.5, STJ_IN = [47.9, 49.3], MEDALJ = 49.5, MED = { k: [49.6, 50.1], h: [50.15, 50.65] }, MED2 = 51.9, STJ_UT = [51.0, 52.2];
const HOPP = [53.95, 55.05];
const UPPM = [MYNT + 0.55, MYNT + 1.0], NERM = [47.35, 47.7], MYNT_R = 44, MYNT_TOPP = 620;   // hjältemyntet: hoppar upp ur kistan, svävar och blänker på "silvermynt", faller tillbaka
const ID2 = [['8a', 67.4], ['8b', 71.2], ['8c', 73.6], ['8d', 76.1], ['8e', 78.6], ['8f', 79.9], ['8g', 81.6], ['8h', 84.9]];
const UR = [68.2, 68.8], RULL = [68.8, 70.0], NED = [70.0, 70.35], MATCH = [84.9, 86.0];
// rymdvarelsen: hålet bubblar (RUMMEL), antennerna tittar upp, den reser sig (UPP2) med myntet på huvudet, hälsar (HEJ), knyckar upp myntet i kistan (KAST),
// myntet blinkar tack, den gungar med i hoppen och sjunker ner igen och vinkar med antennerna (SJUNK)
const RUMMEL = 76.3, UPP2 = [77.0, 77.6], HEJ = 78.1, KAST = [80.3, 80.75], TACK = 80.95, SJUNK = [83.7, 84.4];
const FIRA = [67.5, 68.0], DUNS = 68.0;   // båda hoppar av glädje tillsammans; när de landar skakar marken, kistan gungar till och ett mynt hoppar ur (Sanna 2026-12-03)
const firaHopp = () => 120 * bump(FIRA[0], FIRA[1], NU), firaArmar = () => 70 * puls(FIRA[0] - 0.1, FIRA[0] + 0.1, FIRA[1] - 0.05, FIRA[1] + 0.2, NU);

// --- hjälpare -----------------------------------------------------------------------------------------------------------------------
const bojO = b => ({ upp: -0.8 * b, rikt: 0.6 * b, strack: -0.04 * b, bred: 0.03 * b, armar: [8, lerp(8, 0, b)] });
// en punkt i figurens riggpixlar (i .kropp, följer böj och sträck) → världen
const varld = (fig, x, y) => { const m = $('kamera').getCTM().inverse().multiply(kropp(fig).getCTM()), p = new DOMPoint(x, y).matrixTransform(m); return [p.x, p.y]; };
// kattens svans och öron (Sanna 2026-12-03 "polish cat tail and ears"): svansen lutas ut och ner från kroppen, så att den vita spetsen
// inte står upp bredvid tassen som en andra tass eller sticker ut över hjälmens kant; den svänger lugnt i takt och viftar till på saken.
// Öronen spetsas på varje upptäckt (sked, mynt, medalj) och släpar efter, ibland vickar ett öra för sig.
// Nya kodsvansen (2026-12-03, varld.js): ingen förskjutning ner längre (den hängde under kroppen), flyttad 120 px ut och lutad ca 10° (mellanspelet: ingen flytt och lite in, kistan står tätt bredvid), så att den går fri från armen med saken och hjälmen.
function kattSvans(fig, vift = []) {
  const v = 10 + 3 * Math.sin(2 * Math.PI * (NU - TAKT0 - 0.3) / (2 * BEAT)) + vift.reduce((m, a) => m + 9 * bump(a, a + 0.6, NU) * Math.sin(2 * Math.PI * (NU - a) / 0.3), 0);
  fig.g.querySelectorAll('.tail').forEach(e => e.setAttribute('transform', `translate(${DEL === 2 ? 0 : 120} 0) rotate(${f1(DEL === 2 ? v - 16 : v)} 758 730) ` + (e.getAttribute('transform') || '').replace(/^translate[^)]*\) rotate\([^)]*\) /, '')));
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
    stallRaket(R, RF[n][0], DEL === 1 ? y : RF[n][1], 0, RS, DEL === 1 ? studs : 1);
    if (DEL === 1) { const nz = R.tillVarld(RAKET.munstycke); rok += laga(nz[0], nz[1] - 6, 0, 90 * (1 - del(LAND[n] - 0.5, LAND[n], t)), t);
      for (const [k, dx] of [[0, -1], [1, 1], [2, -0.4], [3, 0.5]]) { const q = (t - LAND[n] + 0.1 - 0.1 * k) / 2.0; if (q > 0 && q < 1) rok += puff(RF[n][0] + dx * (50 + 190 * sm(q)), RF[n][1] - 10 - 34 * sm(q), 24 + 40 * sm(q), 1 - sm((q - 0.5) / 0.5)); } }
    glans(R, -1, t);
  }
  $('rok').innerHTML = rok;
}

// hjältemyntets höjd (null = inte ute): hoppar ur högen, svävar och guppar, faller tillbaka ner i kistan
function hjalteY(t) {
  const y0 = KR[1] + 32 - 74 * 1.25 - 20;
  if (t < UPPM[0] || t > NERM[1]) return null;
  if (t < UPPM[1]) { const q = del(UPPM[0], UPPM[1], t); return lerp(y0, MYNT_TOPP, 1 - (1 - q) ** 3); }
  if (t < NERM[0]) return MYNT_TOPP + 10 * Math.sin(2 * Math.PI * (t - UPPM[1]) / 1.2);
  const q = del(NERM[0], NERM[1], t); return lerp(MYNT_TOPP + 10 * Math.sin(2 * Math.PI * (NERM[0] - UPPM[1]) / 1.2), y0 + 30, q * q);
}
// ett lugnt varv på vägen upp (kanten syns ett ögonblick), sedan framifrån
const hjalteVand = t => { const c = Math.cos(2 * Math.PI * del(UPPM[0], UPPM[1] + 0.1, t)); return Math.sign(c || 1) * Math.max(0.08, Math.abs(c)); };

// --- DEL 1: vers 2 ------------------------------------------------------------------------------------------------------------------
function del1(id) {
  raketer(NU);
  const inne = id === '7a', Lk = F.k.L, Lh = F.h.L;
  [F.ki, F.hi].forEach(f => f.vis(inne)); [F.k, F.h].forEach(f => f.vis(!inne)); if (ENSAM) { F.hi.vis(false); F.h.vis(false); }
  if (inne) {   // i fönstren: glada, tittar ut
    stallKatt(F.ki); F.ki.rita(ans(F.ki.L, 'glad', 'jatteglad', 0.6), pos(F.ki.L, { rikt: 0.3, oron: [-3, -3] }, liv(0.5)), false);
    stallKatt(F.hi); F.hi.rita(ans(F.hi.L, 'glad', 'jatteglad', 0.6), pos(F.hi.L, { rikt: -0.3 }, liv(0.5)), false);
  }
  // katten: tittar runt (7b), ser skeden, böjer sig, tar den, håller upp den; tittar mot kratern; medaljen; glädjehopp
  const runt = (fas, a = 0.5) => a * Math.sin(2 * Math.PI * (NU - 38.4) / (4 * BEAT) + fas);
  const b = BS * puls(BOJ[0], BOJ[1], GREPP + 0.05, GREPP + 0.45, NU), upp = del(UPP[0], UPP[1], NU);
  const tKr = del(GLIMT, GLIMT + 0.35, NU) * (1 - del(STJ_IN[0] + 0.2, STJ_IN[0] + 0.6, NU)), tStj = del(STJ_IN[0] + 0.2, STJ_IN[0] + 0.6, NU) * (1 - del(MED.k[1] + 0.3, MED.k[1] + 0.6, NU));
  const hopp = (a, c) => 70 * bump(a, a + 0.5, NU) + 70 * bump(c, c + 0.5, NU);
  let fk = ans(Lk, 'nyfiken', 'jatteglad', Math.max(upp, del(MYNT + 0.2, MYNT + 0.5, NU)));
  if (NU >= MED.k[0] - 0.4 && NU < MED.k[1] + 0.2) fk = ans(Lk, 'forvanad', 'jatteglad', del(MED.k[1] - 0.1, MED.k[1] + 0.2, NU));
  if (id === '7h') fk = kawaii(ans(Lk, 'glad', 'jatteglad', 1), puls(51.7, 52.0, 53.0, 53.3, NU));
  fk = { ...fk, titt: [8 * tKr + 6 * del(SKED - 0.1, SKED + 0.3, NU) * (1 - upp), -12 * tStj + 6 * del(SKED - 0.1, SKED + 0.3, NU) * (1 - upp)] };
  const armUpp = upp * (1 - del(44.4, 44.8, NU)), Pk = b > 0.01 ? pos(Lk, bojO(b))
    : pos(Lk, { rikt: (id === '7b' ? runt(0) : 0.3) + 0.3 * tKr, upp: 0.6 * tStj, armar: [8 + 40 * del(HOPP[0] - 0.2, HOPP[0], NU), lerp(8, 100, armUpp) + 40 * del(HOPP[0] - 0.2, HOPP[0], NU)], oron: kattOron([SKED, MYNT, MED.k[1]]),
      lyft: -hopp(HOPP[0], HOPP[1]) }, liv(0.5));
  if (!inne) { F.k.stall(X.k, GOLV, KS); F.k.rita(fk, Pk); bojKatt(F.k, b); kattSvans(F.k, [SKED + 0.1, MYNT + 0.2, MED.k[1]]); }
  // hunden: tittar runt, pekar på kratern, tittar upp på stjärnan, medaljen, glädjehopp (en halv takt efter katten)
  const pek = puls(GLIMT + 0.2, GLIMT + 0.5, MYNT + 0.6, MYNT + 1.0, NU);
  let fh = ans(Lh, 'nyfiken', 'jatteglad', Math.max(del(SKED + 0.6, SKED + 1.0, NU), del(MYNT + 0.7, MYNT + 1.0, NU)));
  if (NU >= MYNT && NU < MYNT + 0.8) fh = ans(Lh, 'nyfiken', 'forvanad', puls(MYNT, MYNT + 0.2, MYNT + 0.55, MYNT + 0.8, NU));   // locket öppnas: förvånad, sedan jätteglad
  const svav = del(UPPM[0], UPPM[1], NU) * (1 - del(NERM[0], NERM[1], NU));   // hunden följer hjältemyntet med blicken
  if (NU >= MED.h[0] - 0.4 && NU < MED.h[1] + 0.2) fh = ans(Lh, 'forvanad', 'jatteglad', del(MED.h[1] - 0.1, MED.h[1] + 0.2, NU));
  fh = { ...fh, titt: [-6 * del(SKED, SKED + 0.3, NU) * (1 - tKr) + 8 * tKr, -12 * tStj - 10 * svav] };
  const Ph = pos(Lh, { rikt: id === '7b' ? runt(2.1, 0.6) : -0.4 * (1 - tKr) + 0.5 * tKr, upp: 0.6 * tStj, armar: [8 + 40 * del(HOPP[0], HOPP[0] + 0.2, NU), 8 + 62 * pek + 40 * del(HOPP[0], HOPP[0] + 0.2, NU)],
    oron: [-6 * svav, -6 * svav], lyft: -hopp(HOPP[0] + 0.27, HOPP[1] + 0.27) - 45 * bump(MYNT + 0.75, MYNT + 1.15, NU) }, liv(0.5));
  if (!inne && !ENSAM) { F.h.stall(X.h, GOLV, KS); F.h.rita(fh, Ph); }
  // medaljerna: faller från stjärnan till halsen, sitter sedan kvar och svänger
  let flyg = '';
  const [sx, sy] = [lerp(1420, 1220, sm(del(STJ_IN[0], STJ_IN[1], NU))) + 260 * sm(del(STJ_UT[0], STJ_UT[1], NU)), lerp(-180, 360, sm(del(STJ_IN[0], STJ_IN[1], NU))) - 640 * sm(del(STJ_UT[0], STJ_UT[1], NU)) + 14 * Math.sin(NU * 3)];
  for (const [n, fig] of ENSAM ? [['k', F.k]] : [['k', F.k], ['h', F.h]]) {
    const [a, c] = MED[n], q = del(a, c, NU);
    if (inne || NU < a) { iKropp(fig, 'medalj', ''); if (!inne && NU >= STJ_IN[0]) flyg += `<g transform="translate(${f1(sx + (n === 'k' && !ENSAM ? -60 : n === 'k' ? 0 : 60))} ${f1(sy + 120)}) scale(${KS})">${medaljSvg(MED_L, 0.3)}</g>`; continue; }
    if (q < 1) { iKropp(fig, 'medalj', ''); const [mx, my] = varld(fig, ...MED_P), bx = sx + (ENSAM ? 0 : n === 'k' ? -60 : 60), by = sy + 120;
      flyg += `<g transform="translate(${f1(lerp(bx, mx, q))} ${f1(lerp(by, my, q) - 90 * Math.sin(Math.PI * q))}) scale(${KS})">${medaljSvg(MED_L, 0.3, true)}</g>`; }
    else medaljPa(fig, 8 * Math.exp(-(NU - c) * 2) * Math.sin((NU - c) * 9) + 4 * vaggar(NU, del(HOPP[0] - 0.3, HOPP[0], NU)), bump(MED2 - 0.2, MED2 + 0.8, NU) + bump(c, c + 0.6, NU));
  }
  $('flyg').innerHTML = (!inne && NU >= STJ_IN[0] && NU < STJ_UT[1]) ? flyg + stjarna(sx, sy, 95, 8 * Math.sin(NU * 2.4), NU > MED[ENSAM ? 'k' : 'h'][1] ? 1 : 0) : flyg;
  // skeden: ligger på marken tills tassen tar den, följer sedan tassen, skålen uppåt
  const hall = NU >= GREPP, sp = hall ? tass(F.k) : SKED0, sv = hall ? lerp(0, -70 + 5 * Math.sin(NU * 2.2), del(GREPP, GREPP + 0.5, NU)) : 0;
  $('sked').innerHTML = inne ? '' : `<g transform="translate(${f1(sp[0])} ${f1(sp[1])}) rotate(${f1(sv)})">${skedSvg(SKED_L, bump(BLANK - 0.3, BLANK + 0.8, NU) + bump(SKED - 0.1, SKED + 0.7, NU))}</g>`;
  // kistan: nere i kratern tills "Titta, ett mynt!", reser sig, locket öppnas, mynten blänker på "silvermynt"
  const fram = 1 - (1 - del(MYNT - 0.25, MYNT + 0.3, NU)) ** 3, lock = del(MYNT + 0.1, MYNT + 0.75, NU), mg = bump(MYNT2 - 0.3, MYNT2 + 0.9, NU) + 0.4 * bump(MYNT + 0.5, MYNT + 1.2, NU);
  const sq = 0.07 * bump(MYNT + 0.28, MYNT + 0.5, NU) - 0.03 * bump(MYNT + 0.5, MYNT + 0.75, NU);   // landar uppe på kanten: liten tryckning
  const [hm, hmy] = [KR[0], hjalteY(NU)], KF = KR[1] + 32 - 74 * 1.25;   // KF = kistans framkant överst: myntet går bakom den när det faller tillbaka
  const hjalte = hmy === null ? '' : `<clipPath id="kistkant"><rect x="${KR[0] - 400}" y="-2000" width="800" height="${f1(KF + 2000)}"/></clipPath><g clip-path="url(#kistkant)">
    <g transform="translate(${hm} ${f1(hmy)}) rotate(${f1(7 * Math.sin(NU * 2.6) * svav)}) scale(${f1(hjalteVand(NU))} 1)">${myntSvg(MYNT_R, 0.3 + 0.7 * bump(MYNT2 - 0.3, MYNT2 + 0.9, NU), 0)}</g></g>`;
  $('kista').innerHTML = `<clipPath id="kraterklipp"><rect x="${KR[0] - 205}" y="-2000" width="410" height="${KR[1] + 2032}"/></clipPath>
    <g clip-path="url(#kraterklipp)"><g transform="translate(${KR[0]} ${f1(KR[1] + 32 + 260 * (1 - fram))}) scale(${(1.25 * (1 + sq)).toFixed(4)} ${(1.25 * (1 - sq)).toFixed(4)})">${skattkista(lock, mg)}</g></g>${hjalte}`;
  // ett mjukt silverskimmer ur den öppna kistan (bakom allt i kistan, inget strålknippe)
  if ($('glod')) $('glod').innerHTML = `<ellipse cx="${KR[0]}" cy="${f1(KF - 40)}" rx="190" ry="150" fill="url(#kistglod)" opacity="${f1(lock * (0.55 + 0.35 * bump(MYNT2 - 0.3, MYNT2 + 0.9, NU)))}"/>`;
  // gnistor: skeden på "sked" och "silversked", kraterkanten på glimten, mynten på "mynt" och "silvermynt", medaljerna
  const [gx, gy] = hall ? [sp[0] + SKED_L * 0.75 * Math.cos(sv / 57.3), sp[1] + SKED_L * 0.75 * Math.sin(sv / 57.3)] : [SKED0[0] + SKED_L * 0.75, SKED0[1]];
  const g = (x, y, r, a, d = 0.8) => silverGnista(x, y, r * bump(a, a + d, NU), 30 * NU);
  let gn = g(gx - 30, gy - 26, 11, SKED) + g(gx + 34, gy - 8, 9, SKED + 0.15) + g(gx - 30, gy - 26, 11, BLANK) + g(gx + 36, gy - 10, 9, BLANK + 0.15)
    + g(KR[0] - 150, KR[1] - 20, 22, GLIMT) + g(KR[0] + 140, KR[1] - 30, 18, GLIMT + 0.3)
    + g(KR[0] - 50, KR[1] - 150, 18, MYNT + 0.5) + g(KR[0] + 60, KR[1] - 140, 14, MYNT + 0.7) + g(KR[0] - 20, KR[1] - 160, 20, MYNT2) + g(KR[0] + 70, KR[1] - 130, 16, MYNT2 + 0.2);
  if (hmy !== null) gn += g(hm - 62, hmy - 40, 16, MYNT2) + g(hm + 60, hmy - 20, 13, MYNT2 + 0.15) + g(hm + 10, hmy - 70, 11, MYNT2 + 0.3) + g(hm - 50, hmy + 30, 10, UPPM[1] - 0.1);
  if (!inne) for (const [n, fig] of ENSAM ? [['k', F.k]] : [['k', F.k], ['h', F.h]]) if (NU >= MED[n][1]) { const [mx, my] = varld(fig, 512, MED_P[1] + 166); gn += g(mx - 40, my - 30, 12, MED[n][1]) + g(mx + 38, my + 10, 9, MED[n][1] + 0.15) + (n === 'k' ? g(mx - 40, my - 30, 14, MED2) + g(mx + 40, my + 12, 10, MED2 + 0.2) : ''); }
  $('gnistor').innerHTML = `<g opacity="0.8">${gn}</g>`;
  // kameran: fasta utsnitt, högst en åkning per bild
  const T = NU;
  if (id === '7a') K = kamera(1, 960, 540);
  else if (id === '7b') K = kamera(1.1, 1010, 600);
  else if (id === '7c') K = kamera(1.9 * zTopp(T, [[SKED, 0.06], [BLANK, 0.06]]), X.k + 90, 740);
  else if (id === '7d') K = kamera(1.05, 1340, 600);
  else if (id === '7e') K = ENSAM ? kamera(1.45 * zTopp(T, [[MYNT2, 0.08]]), (X.k + KR[0]) / 2 + 40, KR[1] - 230) : kamera(1.75 * zTopp(T, [[MYNT2, 0.08]]), KR[0] - 80, KR[1] - 200);   // kistan och katten som reagerar (ensam); förut hunden till vänster
  else if (id === '7f') K = kamera(1.05 * zSkott(T, 47.5, 49.3, 0.04), 1340, 560);
  else if (id === '7g') K = kamera(1.3, 1230, 640);
  else if (id === '7h') { const [mx, my] = varld(F.k, 512, 520); K = kamera(2.7 * zTopp(T, [[MED2, 0.06]]), mx, my - 20); }
  else { const [z, cx, cy] = utsnitt('halv', { x: ENSAM ? X.k : (X.k + X.h) / 2, golv: GOLV, kropp: KH }, 0.5); K = kamera(z * (ENSAM ? 1 : 0.82), cx, cy - 40); }
}

// --- rymdvarelsen (i kod, bara fyllda former för kant.js; ansiktet med streck som de andra kodansiktena) -------------------------------
// Mintgrön mask i tre ringar och ett runt huvud, två antenner med gula kulor. Origo = mitten av hålet, y uppåt negativt; AS = skalan.
const ALIEN = { kropp: '#8FD3A0', mork: '#6DB883', mage: '#CDEFD3', kula: '#FFD45C', kind: '#F2A3B5', linje: '#2E3440' }, AS = 0.85, A_TOPP = -339;
function alienSvg(t, { vagga = 1, glad = 0, munO = 0, blick = [0, 0], vink = 0, huk = 0 } = {}) {
  const sv = i => vagga * (6 + 4 * i) * Math.sin(2 * Math.PI * (t - 0.18 * i) / 1.3), hy = -238 + 26 * huk, hx = sv(3);
  const ringar = [[-45, 52, 38], [-108, 47, 35], [-166, 43, 33]].map(([y, rx, ry], i) => `<ellipse cx="${f1(sv(i))}" cy="${f1(y + 8 * huk * i / 2)}" rx="${rx}" ry="${ry}" fill="${ALIEN.kropp}"/>
    <ellipse cx="${f1(sv(i))}" cy="${f1(y + 8 * huk * i / 2 + ry * 0.72)}" rx="${f1(rx * 0.8)}" ry="${f1(ry * 0.3)}" fill="${ALIEN.mork}" opacity="0.55"/>
    <ellipse cx="${f1(sv(i) - rx * 0.1)}" cy="${f1(y + 8 * huk * i / 2 + 2)}" rx="${f1(rx * 0.5)}" ry="${f1(ry * 0.5)}" fill="${ALIEN.mage}"/>`).reverse().join('');
  const ant = s => { const bx = hx + s * 22, by = hy - 58, v = s * (14 + 16 * vink * Math.sin(2 * Math.PI * t / 0.5)) * Math.PI / 180, L = 70, tx = bx + s * 26 + Math.sin(v) * L, ty = by - Math.cos(v) * L;
    return `<path d="M${f1(bx - 5)} ${f1(by + 6)} Q${f1(bx + s * 6)} ${f1(by - 34)} ${f1(tx - 3)} ${f1(ty)} L${f1(tx + 3)} ${f1(ty)} Q${f1(bx + s * 14)} ${f1(by - 30)} ${f1(bx + 5)} ${f1(by + 6)} Z" fill="${ALIEN.mork}"/>
      <circle cx="${f1(tx)}" cy="${f1(ty)}" r="14" fill="${ALIEN.kula}"/><circle cx="${f1(tx - 4)}" cy="${f1(ty - 5)}" r="4" fill="#fff" opacity="0.8"/>`; };
  const blink = (t % 2.9) < 0.12, oga = s => { const x = hx + s * 27 + blick[0], y = hy - 10 + blick[1];
    return glad > 0.5 || blink ? `<path d="M${f1(x - 13)} ${f1(y + 3)} Q${f1(x)} ${f1(y - 13)} ${f1(x + 13)} ${f1(y + 3)}" fill="none" stroke="${ALIEN.linje}" stroke-width="6" stroke-linecap="round"/>`
      : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="13" ry="17" fill="${ALIEN.linje}"/><circle cx="${f1(x - 4)}" cy="${f1(y - 6)}" r="5" fill="#fff"/><circle cx="${f1(x + 4)}" cy="${f1(y + 6)}" r="2" fill="#fff"/>`; };
  const mun = munO > 0.1 ? `<ellipse cx="${f1(hx + blick[0] * 0.5)}" cy="${f1(hy + 26)}" rx="${f1(7 + 3 * munO)}" ry="${f1(6 + 6 * munO)}" fill="#7A3B4A"/>`
    : `<path d="M${f1(hx - 14 + blick[0] * 0.5)} ${f1(hy + 20)} Q${f1(hx + blick[0] * 0.5)} ${f1(hy + 34 + 6 * glad)} ${f1(hx + 14 + blick[0] * 0.5)} ${f1(hy + 20)}" fill="none" stroke="${ALIEN.linje}" stroke-width="5.5" stroke-linecap="round"/>`;
  return `${ringar}${ant(-1)}${ant(1)}<ellipse cx="${f1(hx)}" cy="${f1(hy)}" rx="74" ry="${f1(66 - 6 * huk)}" fill="${ALIEN.kropp}"/>
    <ellipse cx="${f1(hx - 24)}" cy="${f1(hy - 34)}" rx="22" ry="11" fill="#fff" opacity="0.35"/>
    <g fill="${ALIEN.kind}" opacity="0.75"><ellipse cx="${f1(hx - 48)}" cy="${f1(hy + 14)}" rx="13" ry="8"/><ellipse cx="${f1(hx + 48)}" cy="${f1(hy + 14)}" rx="13" ry="8"/></g>${oga(-1)}${oga(1)}${mun}`;
}
// hur högt den är uppe (0 = nere i hålet, 1 = uppe), antennerna tittar upp först
const alienUpp = t => 0.22 * puls(RUMMEL + 0.3, RUMMEL + 0.5, UPP2[0] - 0.05, UPP2[0], t) * (t < UPP2[0] ? 1 : 0) + (t >= UPP2[0] ? (1 - (1 - del(UPP2[0], UPP2[1], t)) ** 3) * (1 + 0.08 * bump(UPP2[1] - 0.1, UPP2[1] + 0.3, t)) : 0) * (1 - sm(del(SJUNK[0], SJUNK[1], t)));
const alienBas = t => [HAL[0], HAL[1] + 24 + (1 - alienUpp(t)) * 330];
const alienHuk = t => bump(KAST[0] - 0.3, KAST[0], t) - 0.4 * bump(KAST[0], KAST[0] + 0.25, t) + 0.6 * bump(82.0, 82.5, t) + 0.6 * bump(82.55, 83.05, t);
// myntets plats på huvudet i världen
const alienMynt = t => { const [bx, by] = alienBas(t), hx = 18 * Math.sin(2 * Math.PI * (t - 0.54) / 1.3); return [bx + hx * AS, by + (A_TOPP + 26 * alienHuk(t)) * AS]; };

// --- DEL 2: mellanspelet ------------------------------------------------------------------------------------------------------------
// myntet som rullar iväg: hoppar ur kistan (båge), landar på kraterkanten, rullar höger till hålet och faller ner; sedan i hundens mun; sist överst i kistan
const KTOPP = () => [KR[0], KR[1] + 32 - 74 * 1.25 - 26];        // överst i den öppna kistan (skattkista T = −74, skala 1,25)
const MR = 30;                                                    // myntets radie i världen
function myntBana(t) {
  const [kx, ky] = KTOPP(), kant = [KR[0] + 250, GOLV - MR + 4];
  if (t < UR[0]) return null;
  if (t < UR[1]) { const q = del(UR[0], UR[1], t); return { x: lerp(kx, kant[0], q), y: lerp(ky, kant[1], q) - 160 * Math.sin(Math.PI * q), v: 300 * q, p: 0 }; }
  if (t < RULL[1]) { const q = kl((t - RULL[0]) / (RULL[1] - RULL[0])), x = lerp(kant[0], HAL[0], q * q * (3 - 2 * q) * 0.6 + 0.4 * q); return { x, y: kant[1] - 10 * bump(RULL[0], RULL[0] + 0.25, t), v: 300 + (x - kant[0]) / MR * 57.3, p: 0 }; }
  if (t < NED[1]) { const q = del(NED[0], NED[1], t); return { x: HAL[0], y: kant[1] + 70 * q, v: 300 + (HAL[0] - kant[0]) / MR * 57.3 + 90 * q, p: 0 }; }
  return null;
}
function del2(id) {
  raketer(NU);
  [F.ki, F.hi].forEach(f => f.vis(false)); [F.k, F.h].forEach(f => f.vis(true)); if (ENSAM) F.h.vis(false);
  const Lk = F.k.L, Lh = F.h.L, m = myntBana(NU);
  // katten: tittar på myntet (förvånad), ledsen när det försvinner, glad när hunden kommer tillbaka, hoppar och dansar
  const ledsen = del(NED[1] + 0.1, NED[1] + 0.6, NU) * (1 - del(UPP2[0] + 0.1, UPP2[0] + 0.5, NU)), glad = del(UPP2[0] + 0.1, UPP2[0] + 0.5, NU);
  let fk = NU < UR[0] ? ans(Lk, 'glad', 'jatteglad', puls(FIRA[0] - 0.1, FIRA[0] + 0.1, DUNS, DUNS + 0.2, NU)) : ans(Lk, 'glad', 'forvanad', del(UR[0], UR[0] + 0.3, NU) * (1 - ledsen));
  if (ledsen > 0) fk = ans(Lk, 'forvanad', 'ledsen', ledsen);
  if (NU >= RUMMEL && NU < UPP2[0] + 0.4) fk = ans(Lk, 'ledsen', 'forvanad', del(RUMMEL, RUMMEL + 0.25, NU));   // hålet bubblar: förvånad
  if (glad > 0) fk = ans(Lk, 'ledsen', 'jatteglad', glad);
  if (NU > TACK) fk = kawaii(ans(Lk, 'glad', 'jatteglad', 1), puls(TACK, TACK + 0.3, TACK + 1.2, TACK + 1.5, NU));
  const mx = m ? m.x : NU < UR[0] ? KR[0] : NU < KAST[0] + 0.2 ? HAL[0] : KR[0];
  fk = { ...fk, titt: [kl((mx - X.k) / 60, -10, 10), ledsen * 6] };
  const dans = del(83.0, 83.3, NU), hk = 60 * bump(82.0, 82.5, NU) + 60 * bump(82.55, 83.05, NU);
  F.k.stall(X.k, GOLV, KS); F.k.rita(fk, pos(Lk, { rikt: 0.5 * kl((mx - X.k) / 300, -1, 1) * (1 - dans), upp: -0.35 * ledsen, oron: kattOron([UR[0], UPP2[0] + 0.1, TACK], ledsen), armar: [8 + 40 * dans + firaArmar(), 8 + 40 * dans + firaArmar()], lyft: -hk - firaHopp() }, liv(0.5 + 0.5 * dans)));
  kattSvans(F.k, [UR[0] + 0.1, UPP2[0] + 0.2, TACK]); medaljPa(F.k, 4 * vaggar(NU, 0.5 + dans), 0);
  // hunden: står kvar bredvid katten, hoppar med, ledsen när myntet försvinner, tittar ner i hålet, förvånad när det bubblar, jublar när rymdvarelsen kommer
  const forv = puls(RUMMEL, RUMMEL + 0.2, UPP2[0] + 0.3, UPP2[0] + 0.6, NU);
  let rikt = NU < 70.4 ? 0.5 * kl((mx - X.h) / 300, -1, 1) : NU < 72.6 ? -0.4 : NU < KAST[1] + 0.2 ? 0.55 + 0.15 * Math.sin(2 * Math.PI * (NU - 72.6) / 1.6) * (NU < RUMMEL ? 1 : 0) : 0.3 * (1 - dans);
  let fh = ans(Lh, 'nyfiken', 'jatteglad', Math.max(glad, puls(FIRA[0] - 0.1, FIRA[0] + 0.1, DUNS, DUNS + 0.2, NU)));
  if (NU >= NED[1] && NU < RUMMEL) fh = ans(Lh, 'nyfiken', 'ledsen', 0.6 * ledsen + 0.3 * del(72.6, 73.0, NU) * 0);
  if (forv > 0 && NU < UPP2[0] + 0.6) fh = ans(Lh, 'nyfiken', 'forvanad', forv);
  const hk2 = 60 * bump(82.25, 82.75, NU) + 60 * bump(82.8, 83.3, NU);
  if (!ENSAM) F.h.stall(X.h, GOLV, KS); if (!ENSAM) F.h.rita({ ...fh, titt: [NU > 72.6 && NU < KAST[1] ? 8 : 0, NU > 72.6 && NU < RUMMEL ? 6 : 0] }, pos(Lh, { rikt, upp: NU > 72.6 && NU < RUMMEL ? -0.3 : -0.25 * forv,
    armar: [8 + 40 * dans + firaArmar(), 8 + 40 * dans + firaArmar()], lyft: -hk2 - firaHopp() }, liv(0.5 + 0.5 * dans)));
  if (!ENSAM) medaljPa(F.h, 4 * vaggar(NU, dans), 0);
  // rymdvarelsen i hålet (klippt vid hålets kant)
  const au = alienUpp(NU), [abx, aby] = alienBas(NU);
  $('alien').innerHTML = au < 0.01 ? '' : `<g transform="translate(${abx} ${f1(aby)}) scale(${AS})">${alienSvg(NU, { vagga: 0.4 + 0.6 * del(UPP2[1], UPP2[1] + 0.4, NU), glad: NU > TACK && NU < SJUNK[0] + 0.3 ? 1 : 0,
    munO: Math.max(bump(HEJ - 0.05, HEJ + 0.6, NU), bump(KAST[0] - 0.25, KAST[0] + 0.3, NU), bump(SJUNK[0] - 0.2, SJUNK[0] + 0.4, NU)), blick: NU < KAST[0] ? [-7, -2] : NU < TACK + 0.3 ? [-9, 3] : [-6, 0],
    vink: Math.max(puls(HEJ, HEJ + 0.15, HEJ + 1.0, HEJ + 1.2, NU), puls(SJUNK[0] - 0.4, SJUNK[0] - 0.2, SJUNK[1], SJUNK[1] + 0.1, NU)), huk: alienHuk(NU) })}</g>`;
  // myntet i luften: rullar iväg (DEL 2 början), eller kastas från munnen överst i kistan
  let flyg = '';
  if (m) flyg = `<g transform="translate(${f1(m.x)} ${f1(m.y)}) rotate(${f1(m.v)})">${myntSvg(MR, 0.3, m.p)}</g>`;
  const [kx, ky] = KTOPP();
  if (NU >= UPP2[0] - 0.1 && NU < KAST[0]) { const [ax, ay] = alienMynt(NU); flyg = `<g transform="translate(${f1(ax)} ${f1(ay)})">${myntSvg(MR, 0.3 + 0.7 * bump(UPP2[1], UPP2[1] + 0.9, NU), 0)}</g>`; }   // på huvudet (klippt av hålet medan den reser sig, se halklipp på flyg)
  if (NU >= KAST[0]) { const q = del(KAST[0], KAST[1], NU), [ax, ay] = alienMynt(KAST[0]);
    flyg = `<g transform="translate(${f1(lerp(ax, kx, q))} ${f1(lerp(ay, ky, q) - 120 * Math.sin(Math.PI * q))})">${myntSvg(MR, bump(TACK - 0.2, TACK + 0.8, NU), 0)}</g>`; }
  $('flyg').innerHTML = flyg;
  // kistan står öppen i kratern hela mellanspelet
  const ryck = bump(DUNS, DUNS + 0.3, NU), lutK = 4 * Math.sin(2 * Math.PI * (NU - DUNS) / 0.3) * bump(DUNS, DUNS + 0.6, NU);
  $('kista').innerHTML = `<g transform="translate(${KR[0]} ${f1(KR[1] + 32 - 16 * ryck)}) rotate(${f1(lutK)}) scale(1.25 ${(1.25 * (1 + 0.04 * ryck)).toFixed(4)})">${skattkista(1, 0.3 + 0.3 * Math.sin(NU * 2))}</g>`;
  $('flyg').setAttribute('clip-path', NU >= UPP2[0] - 0.2 && NU < UPP2[1] + 0.1 ? 'url(#halklipp)' : '');   // myntet på huvudet kommer upp ur hålet
  // gnistor: kistan när myntet hoppar ur, damm ur hålet medan hunden letar, tack-blinket
  const g = (x, y, r, a, d = 0.8) => silverGnista(x, y, r * bump(a, a + d, NU), 30 * NU);
  let gn = g(kx - 30, ky - 20, 14, UR[0] - 0.1) + g(kx + 40, ky - 30, 10, UR[0]) + g(kx - 34, ky - 30, 16, TACK) + g(kx + 36, ky - 6, 12, TACK + 0.15) + g(kx, ky - 50, 10, TACK + 0.3);
  let rok = $('rok').innerHTML;
  for (const x of ENSAM ? [X.k] : [X.k, X.h]) for (const sd of [-1, 1]) { const q = (NU - DUNS) / 0.8; if (q > 0 && q < 1) rok += puff(x + sd * (60 + 70 * sm(q)), GOLV - 8 - 16 * sm(q), 16 + 18 * sm(q), 1 - sm((q - 0.4) / 0.6)); }
  for (const [k, a] of [[0, RUMMEL], [1, RUMMEL + 0.45], [2, UPP2[0] + 0.05]]) { const q = (NU - a) / 0.9; if (q > 0 && q < 1) rok += puff(HAL[0] + (k - 1) * 70, HAL[1] - 20 - 60 * sm(q), 22 + 26 * sm(q), 1 - sm((q - 0.4) / 0.6)); }
  $('rok').innerHTML = rok; $('gnistor').innerHTML = `<g opacity="0.8">${gn}</g>`;
  // kameran
  if (id === '8a') K = kamera(1.3, 1600, 690);   // båda, kistan och hålet i bild: hoppet, dunsen, myntet rullar
  else if (id === '8b') { const [hx2, hy2] = varld(F.k, 512, 520); K = kamera(2.6, hx2, hy2 - 10); }
  else if (id === '8c') { const [z, cx, cy] = utsnitt('halv', { x: ENSAM ? X.k : (X.k + X.h) / 2, golv: GOLV, kropp: KH }, 0.5); K = kamera(z * 0.85, cx, cy - 30); }
  else if (id === '8d') K = kamera(1.0, 1500, 560);   // tittar ner i hålet, det bubblar, rymdvarelsen kommer upp
  else if (id === '8e') K = kamera(2.4 * zSkott(NU, 78.6, 79.9, 0.04), 1965, 770);   // närbild: den hälsar med myntet på huvudet
  else if (id === '8f') K = kamera(1.7, 1810, KR[1] - 170);   // kistan och hålet: myntet flyger tillbaka
  else if (id === '8g') K = kamera(1.1, 1480, 600);
  else {   // matchzoom: myntet överst i kistan växer till discokulans plats (960, 520), radie 300, på 86,0
    const q = sm(del(MATCH[0], MATCH[1] - 0.05, NU)), z = 1.7 * Math.pow(300 / MR / 1.7, q);
    K = kamera(z, lerp(KR[0] + 70, kx, q), lerp(KR[1] - 170, ky + 20 / z, q));
  }
}

window.seek = t => { NU = Math.min(T0 + t, T1 - 0.001); const id = (DEL === 1 ? ID1 : ID2).findLast(k => k[1] <= NU)[0]; (DEL === 1 ? del1 : del2)(id); boil(NU); window.kant?.uppdatera(); };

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
  1: [['landa-mjuk/landa-mjuk-2', LAND.k, 0.5, 1.0], ...(ENSAM ? [] : [['landa-mjuk/landa-mjuk-3', LAND.h, 0.5, 1.0]]), ['moln-puff/moln-puff-3', LAND.k + 0.05, 0.4, 1.4],
    ['tindra/tindra-2', SKED, 0.35, 1.6], ['zipp/zipp-1', UPP[0], 0.3, 0.6], ['tindra/tindra-1', BLANK, 0.35, 1.6], ['pling/pling-4', GLIMT - 0.08, 0.45, 1.6],
    ['klonk/klonk-1', MYNT + 0.1, 0.4, 0.6], ['glitter/glitter-1', MYNT + 0.45, 0.45, 1.0], ['pling/pling-4', UPPM[0] + 0.05, 0.4, 1.2], ['tindra/tindra-3', MYNT2, 0.35, 1.6], ['plopp/plopp-1', NERM[1] - 0.05, 0.3, 0.6], ['glimt/glimt-2', STJ_IN[0] + 0.3, 0.3, 1.2],
    ['pop/pop-1', MED.k[1], 0.4, 0.6], ...(ENSAM ? [] : [['pop/pop-1', MED.h[1], 0.4, 0.6]]), ['glitter/glitter-4', MED2, 0.4, 1.0], ['mjau-gullig/mjau-gullig-1', 52.3, 0.45, 1.2],
    ['hopp-mjuk/hopp-mjuk-1', HOPP[0], 0.4, 0.8], ['hopp-mjuk/hopp-mjuk-2', HOPP[1], 0.4, 0.8]],
  2: [['hopp-mjuk/hopp-mjuk-1', FIRA[0], 0.4, 0.8], ['landa-mjuk/landa-mjuk-1', DUNS, 0.55, 0.8], ['klonk/klonk-1', DUNS + 0.05, 0.3, 0.6], ['pop/pop-1', UR[0], 0.4, 0.6], ['tass/tass-1', UR[1], 0.3, 0.3], ['plopp/plopp-1', NED[0] + 0.1, 0.45, 0.6], ['mjau-gullig/mjau-gullig-2', 71.6, 0.4, 1.2],
    ['blubb/blubb-1', RUMMEL, 0.4, 1.2], ['moln-puff/moln-puff-1', RUMMEL + 0.45, 0.3, 1.2], ['boing/boing-1', UPP2[0] + 0.1, 0.35, 0.9], ['hej-babbel/hej-babbel-1', HEJ, 0.5, 1.4],
    ['ja-babbel/ja-babbel-1', KAST[0] - 0.25, 0.45, 0.9], ['klonk/klonk-1', KAST[1], 0.35, 0.6], ['tindra/tindra-1', TACK, 0.4, 1.6], ['hej-babbel/hej-babbel-3', SJUNK[0] - 0.2, 0.45, 1.4], ['plopp/plopp-1', SJUNK[1] - 0.15, 0.35, 0.6],
    ['mjau-gullig/mjau-gullig-1', 82.0, 0.45, 1.2], ['glitter/glitter-4', MATCH[0] + 0.6, 0.35, 1.0]],
})[DEL].map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol: niva(n, vol), langd, fadeIn: 0.003 }));

window.ready = (async () => {
  await laddaRiggar(['katt', 'hund']);
  $('himmel').innerHTML = manytan().replace('<image', `<image href="/assets/bakgrunder/stjarnhimlen/kod-rymd.jpg" x="-260" y="-230" width="2440" height="1362" preserveAspectRatio="none" transform="translate(4360 0) scale(-1 1)"/><image`);   // himlen speglad åt höger: helbilderna når förbi x 2180
  $('kraterbak').innerHTML = KR_BAK(KR) + (DEL === 2 ? `<g filter="url(#mankorn)"><ellipse cx="${HAL[0]}" cy="${HAL[1]}" rx="175" ry="46" fill="#E3DAB6"/><ellipse cx="${HAL[0]}" cy="${HAL[1] + 4}" rx="160" ry="40" fill="#6F6548"/></g>` : '');
  $('kraterfram').innerHTML = DEL === 1 ? KR_FRAM(KR) : '';
  document.querySelector('defs').insertAdjacentHTML('beforeend', '<radialGradient id="kistglod"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9"/><stop offset="0.45" stop-color="#E8ECF4" stop-opacity="0.45"/><stop offset="1" stop-color="#E8ECF4" stop-opacity="0"/></radialGradient>');   // stjärnan lite gulare (Sanna 2026-12-03)
  RK = byggRaket($('raketer')); RH = byggRaket($('raketer'), HUNDRAKET, '-h');
  $('figurer').innerHTML = `<clipPath id="halklipp" clipPathUnits="userSpaceOnUse"><path d="M-5000 -5000H9000V${HAL[1] - 6}H-5000Z M-5000 -5000H${HAL[0] - 150}V9000H-5000Z M${HAL[0] + 150} -5000H9000V9000H${HAL[0] + 150}Z"/></clipPath><g id="hundram"></g>`;
  $('figurer').insertAdjacentHTML('beforeend', '<g id="alien" clip-path="url(#halklipp)"></g>'); window.kant?.lagg($('alien'), { andel: 0.01 });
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
