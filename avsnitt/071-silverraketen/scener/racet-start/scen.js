// 071 Silverracet: starten på kullen (plan-silverracet.md, Sanna 2026-12-03), sångtid 12,4–21,9.
//   12,4  hålet i papperet öppnas (som ritintrot slutar) mot kullen: silverraketen och hundens raket i stålsilver, katten till vänster,
//         hunden till höger, ugglan längst till höger med startflaggan.
//   13,43 ugglan i halvnära viftar hej med flaggan.
//   15,1  "Kom, nu åker vi!": katten och hunden går in bakom var sin raket (benen göms bakom fenorna) och dyker upp i fönstren och vinkar.
//   19,5 · 20,2 · 21,0  "Tre · två · ett": klistermärken uppe till vänster, ugglan håller flaggan högt och studsar på varje siffra,
//         motorerna tänds på "ett". 21,7–21,9 flaggan svepar ner, klipp till ../resan/ på "Wiii!" 21,9 (raketerna lyfter där).
// Figurerna 327 px (KS 0,46, ugglan US), raketerna RS 0,72 så att två raketer och tre figurer ryms i helbild utan att något överlappar.
// DEL 2 (landning/, window.DEL = 2): hemkomsten 161,0–169,0 (instrumentalt), se seekLand längre ner.
const DEL = window.DEL || 1;
const [T0, T1] = DEL === 2 ? [161.0, 169.0] : DEL === 3 ? [169.0, 172.5] : [12.4, 21.9];   // DEL 3: ../kritiris/ (byter kameran och lägger på irisen)
window.DURATION = T1 - T0; window.SANG = [T0, T1];
const KS = 0.46, US = KS * 711 / 760, KH = 711 * KS, GOLV = 905, RS = 0.72;
const RF = { k: [520, 900], h: [1000, 900] }, UGGLA = 1760;
const START = { k: 150, h: 1370 };
let F, RK, RH, K;

// --- tiderna ----------------------------------------------------------------------------------------------------------------------
const ID = [['1a', 12.4], ['1b', 13.43], ['1c', 14.6], ['1d', 16.95], ['1e', 19.0]];
const GA = { k: [15.25, 16.15], h: [15.35, 16.25] }, POP = { k: [16.45, 16.75], h: [16.6, 16.9] };
const VINK = { k: [17.0, 18.7], h: [17.25, 18.9] };
const RAKNA = [19.5, 20.2, 21.0], HOGT = [19.05, 19.4], NER = [21.68, 21.9], TAND = 21.0;

// --- startflaggan (i kod, bara fyllda former för kant.js): (x, y) = greppet i världen, v = stångens lutning (0 = rakt upp), s = skala
const FLAGGA = { stang: '#9A6A3C', duk: '#F06A5A', dukM: '#D9514A', stjarna: '#FFF6E0', knopp: '#C9CED6' };
function flaggaSvg(x, y, v, s, t, upp = 0) {   // upp: stången glider upp genom vingen (ugglans vinge är kort, så den håller flaggan högt så)
  const L = 200, B = 128, H = 84, w = k => 10 * Math.sin(2 * Math.PI * (t * 1.6 - k * 0.9));   // duken fladdrar lugnt
  const top = -L + 6, d = `M0 ${top} Q${B * 0.5} ${f1(top + w(0.5) - 8)} ${B} ${f1(top + w(1))} L${B} ${f1(top + H + w(1))} Q${B * 0.5} ${f1(top + H + w(0.5) - 8)} 0 ${top + H} Z`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(v)}) scale(${(-s).toFixed(3)} ${s.toFixed(3)}) translate(0 ${f1(-upp)})">
    <path d="${d}" fill="${FLAGGA.duk}"/><path d="M0 ${top + H - 16} Q${B * 0.5} ${f1(top + H + w(0.5) - 24)} ${B} ${f1(top + H + w(1) - 16)} L${B} ${f1(top + H + w(1))} Q${B * 0.5} ${f1(top + H + w(0.5) - 8)} 0 ${top + H} Z" fill="${FLAGGA.dukM}"/>
    <path d="${stjD(B * 0.52, top + H / 2 + w(0.52) * 0.9, 27, 12)}" fill="${FLAGGA.stjarna}"/>
    <path d="M-7 ${-L} H7 V${f1(26 + upp)} H-7 Z" fill="${FLAGGA.stang}"/><circle cx="0" cy="${-L - 6}" r="14" fill="${FLAGGA.knopp}"/></g>`;
}
// ugglans vingspets i världen (som tass()): flaggan sitter där
// vänstervingen (mot raketerna): spetsen (167, 660) i riggen
function vingspets(fig) { const el = [...fig.g.querySelectorAll('image.arm-l')].find(e => +e.getAttribute('opacity') > 0.5) || fig.g.querySelector('image.arm-l');
  const m = $('kamera').getCTM().inverse().multiply(el.getCTM()), p = new DOMPoint(167, 660).matrixTransform(m); return [p.x, p.y]; }

// --- katten och hunden: står bredvid raketen, går in bakom den, dyker upp i fönstret -------------------------------------------------
function gar(n, fig, L, ga, f) {
  const [t0, t1] = ga, q = kl((NU - t0) / (t1 - t0)), steg = q > 0 && q < 1 ? Math.abs(Math.sin(3 * Math.PI * q)) : 0, x0 = START[n], x1 = RF[n][0], sid = Math.sign(x1 - x0);
  const bak = NU >= t0;   // bakom raketen från första steget (står bredvid den, inget överlapp när lagret byts)
  const lager = bak ? $('figbak') : $('figurer'); if (fig.g.parentNode !== lager) lager.appendChild(fig.g);
  fig.vis(NU < t1 + 0.1); fig.stall(lerp(x0, x1, sm(q)), GOLV, KS);
  fig.rita(f, pos(L, { rikt: (NU < t0 ? 0.3 : 0.5) * sid, upp: 0.2 * (NU >= t0 ? 1 : 0), lyft: -18 * steg, oron: n === 'k' ? [-5, -5] : [0, 0] }, liv(0.5)));
}
function iFonstret(fig, L, pop, vk, f, studs) {
  const p = del(pop[0], pop[1], NU), lyft = 230 * (1 - p) - 10 * bump(pop[1] - 0.1, pop[1] + 0.15, NU) - studs;
  fig.vis(NU >= pop[0]); stallKatt(fig, lyft); fig.rita(f, pos(L, { rikt: 0.2, armar: [8, 8 + vink(vk[0], vk[1])] }, liv(0.5)), false);
}

window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001); if (DEL >= 2) return seekLand(); const id = ID.findLast(k => k[1] <= NU)[0];
  // raketerna: står still, mullrar lätt när motorerna tänds, hukar till inför lyftet
  const darr = del(TAND, TAND + 0.3, NU), sy = 1 - 0.05 * del(21.35, 21.75, NU);
  for (const [n, R] of [['k', RK], ['h', RH]]) { const d = n === 'k' ? 0 : 1.7; stallRaket(R, RF[n][0] + 2.5 * Math.sin(NU * 57 + d) * darr, RF[n][1], 0.6 * Math.sin(NU * 43 + d) * darr, RS, sy); glans(R, -1, NU); }
  let rok = '';
  for (const [n, R] of [['k', RK], ['h', RH]]) { const nz = R.tillVarld(RAKET.munstycke); rok += laga(nz[0], nz[1] - 6, 0, 50 * del(TAND, TAND + 0.25, NU) + 60 * del(21.5, 21.8, NU), NU);
    for (const [k, dx] of [[0, -1], [1, 1]]) { const q = (NU - TAND - 0.2 - 0.15 * k) / 1.6; if (q > 0 && q < 1) rok += puff(RF[n][0] + dx * (40 + 120 * sm(q)), RF[n][1] - 8 - 22 * sm(q), 20 + 30 * sm(q), 1 - sm((q - 0.5) / 0.5)); } }
  $('rok').innerHTML = rok;
  // räkningen: glada, studsar lite på varje siffra
  const rStuds = RAKNA.reduce((m, a) => m + 14 * bump(a, a + 0.3, NU), 0);
  // katten
  const Lk = F.k.L, Lh = F.h.L;
  const fkUte = ans(Lk, 'glad', 'jatteglad', del(15.0, 15.3, NU)), fhUte = ans(Lh, 'glad', 'jatteglad', del(15.05, 15.35, NU));
  gar('k', F.k, Lk, GA.k, fkUte); gar('h', F.h, Lh, GA.h, fhUte);
  const ivrig = del(RAKNA[0] - 0.2, RAKNA[0], NU);
  iFonstret(F.ki, Lk, POP.k, VINK.k, kawaii(ans(Lk, 'glad', 'jatteglad', Math.max(del(POP.k[1], POP.k[1] + 0.3, NU) * (1 - ivrig * 0.3), ivrig)), puls(21.7, 21.85, 22, 22.1, NU)), rStuds);
  iFonstret(F.hi, Lh, POP.h, VINK.h, ans(Lh, 'glad', 'jatteglad', Math.max(del(POP.h[1], POP.h[1] + 0.3, NU), ivrig)), rStuds);
  // ugglan: tittar på raketerna, viftar hej med flaggan i 1b, håller den högt i räkningen, sveper ner den på "Wiii!"
  const Lu = F.u.L, hej = puls(13.6, 13.9, 14.4, 14.7, NU), hog = del(HOGT[0], HOGT[1], NU), ner = sm(del(NER[0], NER[1], NU));
  const arm = 30 + 35 * hej * (0.6 + 0.4 * Math.sin(2 * Math.PI * (NU - 13.6) / 0.55)) + 80 * hog - 60 * ner;
  const uStuds = RAKNA.reduce((m, a) => m + 22 * bump(a - 0.05, a + 0.3, NU), 0) + 40 * bump(NER[0], NER[1] + 0.3, NU);
  const fu = ans(Lu, 'glad', 'jatteglad', Math.max(hej, del(NER[0], NER[1], NU), 0.4 * hog));
  F.u.stall(UGGLA, GOLV, US); F.u.rita({ ...fu, titt: [-8, -2 * hog] }, pos(Lu, { rikt: -0.45 + 0.25 * hej, armar: [arm, 8], lyft: -uStuds, luta: -3 * ner }, liv(0.5)));
  const [vx, vy] = vingspets(F.u);   // stången lutar lite bort från ugglan, viftar med vingen; sveper ner mot raketerna på "Wiii!"
  $('flagga').innerHTML = flaggaSvg(vx, vy, -8 - 10 * hej * Math.sin(2 * Math.PI * (NU - 13.6) / 0.55) - 85 * ner, 0.8, NU, 110 * hog * (1 - ner) + 25 * hej);
  // gnistor: silverraketen blänker när hålet öppnats (en gång), ingen annan ljuseffekt
  const g = (x, y, r, a, dd = 0.8) => silverGnista(x, y, r * bump(a, a + dd, NU), 30 * NU);
  const [mx, my] = RK.tillVarld(RAKET.mitt);
  $('gnistor').innerHTML = `<g opacity="0.75">${g(mx - 200, my - 230, 18, 13.0) + g(mx + 190, my - 120, 14, 13.15)}</g>`;
  // kameran: fasta utsnitt, högst en åkning per bild
  // 1a: silverraketen exakt där ritintrots raket var (papper.js RP: mitten (960, 560), skala 0,9), sedan glider kameran ut till helbild
  if (id === '1a') { const z0 = RP.s / RS, e = sm(del(12.95, 13.43, NU)); K = kamera(lerp(z0, 1, e), lerp(RF.k[0], 960, e), lerp(RF.k[1] - (RP.y + (RP.fot - RP.mitt[1]) * RP.s - 540) / z0, 540, e)); }
  else if (id === '1b') K = kamera(1.9 * zSkott(NU, 13.43, 14.6, 0.05), UGGLA - 90, 690);   // ugglan och flaggan
  else if (id === '1c') K = kamera(1, 960, 540);
  else if (id === '1d') K = kamera(1.6 * zSkott(NU, 16.95, 19.0, 0.05), (RF.k[0] + RF.h[0]) / 2, 600);   // båda fönstren
  else K = kamera(1.0, 960, 530);
  // klistermärkena 3 · 2 · 1 i en rad i himlen till höger om raketerna (de skymmer ingen nos), hålet i papperet i början
  $('over').innerHTML = papperHal((NU - T0) / HAL_T) + (NU >= RAKNA[0] - 0.5 ? RAKNA.map((t0, i) => klistermarke(NU, { x: 1290 + 200 * i, y: 190, d: 180, t0, siffra: String(3 - i), tilt: [-5, 4, -4][i], gung: true })).join('') : '');
  boil(NU); window.kant?.uppdatera();
};

// --- ljudet (nivåerna som i ../racet-manen/scen.js) --------------------------------------------------------------------------------
const E = 'assets/ljud/effekter/';
const TOPP = { 'tass/tass-1': -9.1, 'tass/tass-3': -9.0, 'pop/pop-1': -1.3, 'klistra/klistra-1': -16.2, 'klistra/klistra-2': -6.1, 'tindra/tindra-1': -3.1,
  'mjau-gullig/mjau-gullig-1': -5.4, 'swoosh/swoosh-1': -12, 'zipp/zipp-1': -3.3 };
const niva = (n, vol) => n in TOPP ? Math.min(40, 10 ** (((vol >= 0.45 ? -21 : -23) - TOPP[n]) / 20) / 0.4) : vol;
const steg = (t0, t1, n) => Array.from({ length: n }, (_, k) => [`tass/tass-${k % 2 ? 3 : 1}`, t0 + (k + 1) / n * (t1 - t0) - 0.03, 0.3, 0.3]);
const LJUD1 = [['tindra/tindra-1', 13.0, 0.3, 1.4], ['zipp/zipp-1', 13.65, 0.3, 0.6], ...steg(GA.k[0], GA.k[1], 3), ...steg(GA.h[0], GA.h[1], 3),
  ['pop/pop-1', POP.k[1] - 0.05, 0.4, 0.6], ['pop/pop-1', POP.h[1] - 0.05, 0.35, 0.6], ['mjau-gullig/mjau-gullig-1', 17.1, 0.4, 1.2], ['zipp/zipp-1', HOGT[0], 0.3, 0.6],
  ['klistra/klistra-1', RAKNA[0], 0.45, 0.8], ['klistra/klistra-2', RAKNA[1], 0.45, 0.8], ['klistra/klistra-1', RAKNA[2], 0.45, 0.8]]
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol: niva(n, vol), langd, fadeIn: 0.003 }))
  .concat([{ fil: `${E}raket-start/raket-start-2.m4a`, t: TAND - T0, ss: 0.45, vol: 0.5, langd: T1 - TAND, fade: 0.02, fadeIn: 0.15 }]);   // mullret fortsätter i ../resan/ (ss räknas vidare där)

// --- DEL 2: hemkomsten på kullen, sångtid 161,0–169,0 (instrumentalt efter "Nu åker vi hem igen!") ------------------------------------
//   161,0  silverspåret (../slutet/silverspar.js) öppnar sig från vänster över kullen, samma bild som slutet täckte med. Ugglan står
//          med flaggan och tittar upp. Raketerna sjunker ner ovanifrån och saktar in: silverraketen landar 163,2, hundens 163,45.
//   163,9  båda fönstren: katten och hunden vinkar till ugglan (medaljerna på), ugglan viftar med flaggan.
//   165,3  helbild: huvudena sjunker ur fönstren, de går ut bakom var sin raket (benen bakom fenorna, som starten baklänges) till sina
//          startplatser, medaljerna blänker. 166,9 alla tre vinkar, 0,25 s isär, ugglan med flaggan.
//   167,8  halvnära katten med medaljen, glimt 168,3. Kritirisen tar vid 169,0.
const LANDA = { k: 163.2, h: 163.45 }, NED = { k: 161.0, h: 161.25 };
// ENSAM (Sanna 2026-12-03: katten vann och fick medaljen, hunden flög hem efter racet): bara silverraketen landar; hunden väntar på kullen
// bredvid ugglan (HUND_X), tittar upp, hoppar och vinkar när katten landar, och vinkar igen när alla vinkar. Ingen medalj på hunden.
const ENSAM2 = true, HUND_X = 1250;
const FVINK = { k: [164.0, 165.15], h: [164.2, 165.3] }, UT = { k: [165.3, 165.55], h: [165.45, 165.7] }, UTGA = { k: [165.65, 166.6], h: [165.8, 166.75] };
const HEJ = { k: [166.9, 168.9], h: [167.15, 168.9] }, FLAGGVIFT = [[163.4, 164.7], [167.4, 168.9]], BLANK2 = 168.3;
const UTE = { k: START.k, h: 1320 };   // hunden lite närmare sin raket än i starten: flaggan viftar mellan hunden och ugglan
const ID2 = [['2a', 161.0], ['2b', 163.9], ['2c', 165.3], ['2d', 167.8]];
function seekLand() {
  const id = ID2.findLast(k => k[1] <= NU)[0];
  // raketerna: sjunker ner ovanifrån, saktar in, landar mjukt och studsar en gång på fenorna (som kullens gamla landning)
  let rok = '';
  RH.g.style.display = ENSAM2 ? 'none' : '';
  for (const [n, R] of ENSAM2 ? [['k', RK]] : [['k', RK], ['h', RH]]) {
    const u = kl((NU - NED[n]) / (LANDA[n] - NED[n])), y = lerp(-560, RF[n][1], 1 - Math.pow(1 - u, 3)), L = LANDA[n];
    const studs = 1 - 0.05 * bump(L, L + 0.25, NU) + 0.025 * bump(L + 0.25, L + 0.55, NU), v = (n === 'k' ? 4 : -4) * (1 - sm(u));
    stallRaket(R, RF[n][0] + (n === 'k' ? 30 : -30) * (1 - u), y, v, RS, studs); glans(R, -1, NU);
    const nz = R.tillVarld(RAKET.munstycke); rok += laga(nz[0], nz[1] - 6, v, 80 * (1 - del(L - 0.5, L, NU)), NU);
    for (const [k, dx] of [[0, -1], [1, 1], [2, -0.4], [3, 0.5]]) { const q = (NU - L + 0.1 - 0.1 * k) / 2.0; if (q > 0 && q < 1) rok += puff(RF[n][0] + dx * (50 + 170 * sm(q)), RF[n][1] - 10 - 30 * sm(q), 22 + 36 * sm(q), 1 - sm((q - 0.5) / 0.5)); }
  }
  $('rok').innerHTML = rok;
  // katten och hunden: i fönstren (glada, vinkar), huvudet sjunker ner, går ut bakom raketen, vinkar ute; medaljerna sitter på
  const sving = n => 4 * Math.sin(NU * 3.4 + (n === 'k' ? 0 : 1)), blank = 0.8 * bump(BLANK2 - 0.2, BLANK2 + 0.6, NU);
  if (ENSAM2) { F.hi.vis(false); F.h.vis(false); iKropp(F.h, 'medalj', ''); }   // ingen hund alls (Sanna 2026-12-03 "skip the dog and second rocket overall"): ugglan väntar ensam
  for (const [n, fi, fu, L] of ENSAM2 ? [['k', F.ki, F.k, F.k.L]] : [['k', F.ki, F.k, F.k.L], ['h', F.hi, F.h, F.h.L]]) {
    const glad = ans(L, 'glad', 'jatteglad', Math.max(del(LANDA[n], LANDA[n] + 0.4, NU), del(HEJ[n][0], HEJ[n][0] + 0.3, NU)));
    const inne = NU < UTGA[n][0];
    fi.vis(inne);
    if (inne) { stallKatt(fi, 230 * sm(del(UT[n][0], UT[n][1], NU)) - 10 * bump(LANDA[n], LANDA[n] + 0.3, NU));
      fi.rita(n === 'k' ? kawaii(glad, 0.6 * del(LANDA.k, LANDA.k + 0.4, NU) * (1 - del(UT.k[0], UT.k[1], NU))) : glad, pos(L, { rikt: 0.2, armar: [8, 8 + vink(...FVINK[n])] }, liv(0.5)), false); medaljPa(fi, sving(n)); }
    fu.vis(!inne);
    if (!inne) {   // bakom raketen (figbak, benen klipps under fenorna) hela vägen; ute står den bredvid raketen och överlappar den inte
      if (fu.g.parentNode !== $('figbak')) $('figbak').appendChild(fu.g);
      const [t0, t1] = UTGA[n], q = kl((NU - t0) / (t1 - t0)), steg = q > 0 && q < 1 ? Math.abs(Math.sin(3 * Math.PI * q)) : 0, x0 = RF[n][0], x1 = UTE[n], sid = Math.sign(x1 - x0);
      fu.stall(lerp(x0, x1, sm(q)), GOLV, KS);
      const rikt = (q < 1 ? 0.5 * sid : lerp(0.5 * sid, 0.3 * -sid, del(t1, t1 + 0.4, NU))) * (1 - del(169.1, 169.6, NU));   // vänder sig mot mitten när den kommit ut, och mot tittaren före kritirisen
      fu.rita(glad, pos(L, { rikt, upp: 0.2, lyft: -18 * steg, armar: [8, 8 + vink(...HEJ[n])], oron: n === 'k' ? [-5, -5] : [0, 0] }, liv(0.5)));
      medaljPa(fu, sving(n), n === 'k' ? blank : 0);
    }
  }
  // ugglan: tittar upp mot raketerna, viftar med flaggan när de landat och när alla vinkar
  const Lu = F.u.L, vift = Math.max(...FLAGGVIFT.map(([a, b]) => puls(a, a + 0.3, b - 0.3, b, NU))), upp = 1 - sm(del(162.4, ENSAM2 ? LANDA.k : LANDA.h, NU));
  const fu = ans(Lu, 'glad', 'jatteglad', Math.max(del(LANDA.k, LANDA.k + 0.4, NU), vift));
  F.u.stall(UGGLA, GOLV, US); F.u.rita({ ...fu, titt: [-8, -10 * upp] }, pos(Lu, { rikt: -0.45 + 0.2 * vift, armar: [30 + 35 * vift * (0.6 + 0.4 * Math.sin(2 * Math.PI * NU / 0.55)), 8], lyft: -18 * bump(LANDA.h, LANDA.h + 0.35, NU) }, liv(0.5)));
  const [vx, vy] = vingspets(F.u);
  $('flagga').innerHTML = flaggaSvg(vx, vy, -8 - 10 * vift * Math.sin(2 * Math.PI * NU / 0.55), 0.8, NU, 25 * vift);
  // glimten på kattens medalj i halvnära
  $('gnistor').innerHTML = '';
  if (id === '2d' && F.k.g.querySelector('.medalj')) { const m = $('kamera').getCTM().inverse().multiply(F.k.g.querySelector('.medalj').getCTM()), p = new DOMPoint(MED_P[0], MED_P[1] + MED_L * 0.5).matrixTransform(m);
    $('gnistor').innerHTML = silverGnista(p.x + 14, p.y - 18, 20 * bump(BLANK2, BLANK2 + 0.8, NU), 30 * NU); }
  // kameran
  if (id === '2a') K = kamera(1, 960, 530);
  else if (id === '2b') K = ENSAM2 ? kamera(2.0 * zSkott(NU, 163.9, 165.3, 0.04), RF.k[0] + 60, 560) : kamera(1.6 * zSkott(NU, 163.9, 165.3, 0.04), (RF.k[0] + RF.h[0]) / 2, 600);   // båda fönstren (ensam: kattens fönster)
  else if (id === '2c') K = kamera(1, 960, 530);
  else K = kamera(2.0 * zSkott(NU, 167.8, 169.0, 0.04), UTE.k + 200, 650);   // halvnära: katten med medaljen och silverraketens kant
  $('over').innerHTML = NU < 161.95 && window.silverspar ? silverspar(NU - 161.0) : '';
  boil(NU); window.kant?.uppdatera();
}
const LJUD2 = [['raket-start/raket-start-1', 161.0, 0.25, 2.4], ['landa-mjuk/landa-mjuk-2', LANDA.k, 0.6, 1.0], ...(ENSAM2 ? [] : [['landa-mjuk/landa-mjuk-2', LANDA.h, 0.45, 1.0]]), ['moln-puff/moln-puff-3', LANDA.k + 0.05, 0.3, 1.4],
  ['zipp/zipp-1', FLAGGVIFT[0][0], 0.3, 0.6], ...steg(UTGA.k[0], UTGA.k[1], 3), ...(ENSAM2 ? [] : steg(UTGA.h[0], UTGA.h[1], 3)), ['mjau-gullig/mjau-gullig-2', HEJ.k[0] + 0.1, 0.45, 1.2], ['tindra/tindra-1', BLANK2, 0.3, 1.4]]
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol: niva(n, vol), langd, fadeIn: 0.003 }));
window.LJUD = DEL === 2 ? LJUD2 : LJUD1;

window.ready = (async () => {
  await laddaRiggar();
  $('himmel').innerHTML = remsaBild();
  RK = byggRaket($('raketer')); RH = byggRaket($('raketer'), HUNDRAKET, '-h');
  // bakom raketerna: benen göms under fenornas överkant inom raketens bredd (som kullens bakklipp, i världen)
  const fen = RF.k[1] + (705 - RAKET.fot) * RS, bred = (RAKET.w / 2 + 20) * RS;
  $('figbak').insertAdjacentHTML('beforebegin', `<clipPath id="finklipp" clipPathUnits="userSpaceOnUse"><path clip-rule="evenodd" d="M-3000 -3000H5000V4000H-3000Z ${['k', 'h'].map(n => `M${f1(RF[n][0] - bred)} ${f1(fen)}H${f1(RF[n][0] + bred)}V2000H${f1(RF[n][0] - bred)}Z`).join(' ')}"/></clipPath>`);
  $('figbak').setAttribute('clip-path', 'url(#finklipp)');
  F = { k: ny('katt', $('figurer')), h: ny('hund', $('figurer')), u: ny('uggla', $('figurer')), ki: ny('katt', RK.inne), hi: ny('hund', RH.inne) };
  F.ki.g.classList.add('i-fonstret'); F.hi.g.classList.add('i-fonstret');
  window.kant?.lagg($('flagga'), { andel: 0.01 });
  stallRaket(RK, ...RF.k, 0, RS); stallRaket(RH, ...RF.h, 0, RS); K = kamera(1, 960, 540);
  await bilderKlara(); window.seek(0); return true;
})();
