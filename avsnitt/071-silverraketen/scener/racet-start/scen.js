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
const [T0, T1] = DEL === 2 ? [161.0, 169.1] : DEL === 3 ? [169.1, 171.1] : [12.4, 21.9];   // DEL 3: ../kritiris/ (byter kameran och lägger på irisen)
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
const FLAGGA = { stang: '#9A6A3C', duk: '#F06A5A', dukM: '#D9514A', stjarna: '#FFF6E0', knopp: '#C9CED6', krita: '#FFC83D', kritaM: '#E9A92A', papper: '#FFF6E0' };
// en liten krita (Sanna 2026-12-03 2:48 "add krita to flag not star", även i starten): gul vaxkrita med ljust pappersomslag och spetsen snett upp åt höger, mitt på duken
function kritaPaFlagga(x, y) { return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(-30)"><path d="M-32 -9 H20 L34 -2 Q37 0 34 2 L20 9 H-32 Q-36 0 -32 -9Z" fill="${FLAGGA.krita}"/>`
  + `<path d="M20 -9 L34 -2 Q37 0 34 2 L20 9Z" fill="${FLAGGA.kritaM}"/><path d="M-20 -9 H8 V9 H-20Z" fill="${FLAGGA.papper}"/><path d="M-16 -9 H-12 V9 H-16Z M0 -9 H4 V9 H0Z" fill="${FLAGGA.kritaM}"/></g>`; }
function flaggaSvg(x, y, v, s, t, upp = 0) {   // upp: stången glider upp genom vingen (ugglans vinge är kort, så den håller flaggan högt så)
  const L = 200, B = 128, H = 84, w = k => 10 * Math.sin(2 * Math.PI * (t * 1.6 - k * 0.9));   // duken fladdrar lugnt
  const top = -L + 6, d = `M0 ${top} Q${B * 0.5} ${f1(top + w(0.5) - 8)} ${B} ${f1(top + w(1))} L${B} ${f1(top + H + w(1))} Q${B * 0.5} ${f1(top + H + w(0.5) - 8)} 0 ${top + H} Z`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(v)}) scale(${(-s).toFixed(3)} ${s.toFixed(3)}) translate(0 ${f1(-upp)})">
    <path d="${d}" fill="${FLAGGA.duk}"/><path d="M0 ${top + H - 16} Q${B * 0.5} ${f1(top + H + w(0.5) - 24)} ${B} ${f1(top + H + w(1) - 16)} L${B} ${f1(top + H + w(1))} Q${B * 0.5} ${f1(top + H + w(0.5) - 8)} 0 ${top + H} Z" fill="${FLAGGA.dukM}"/>
    ${kritaPaFlagga(B * 0.52, top + H / 2 + w(0.52) * 0.9)}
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

// --- DEL 2: hemkomsten på kullen, i Silverracets sångtid 161,0–169,1 (../../ny-sang.js gör om den: 158,8–165,9 i den nya sången) ------------
// Feedback 2:48 och 2:54 (Sanna 2026-12-03 12:28): hunden står på kullen när raketen landar, kritan på flaggan i stället för stjärnan,
// djuren vinkar hej då i landningen, sedan kritirisen runt dem (../../kritiris/, DEL 3, samma bild) och prenumerera-kortet sist (inget outro).
//   2a 161,0  silverraketen sjunker ner och landar 163,2 i helbild; hunden (HUND_X) och ugglan (UGGLA2) tittar upp, hunden hoppar till.
//   2b 163,85 kattens fönster: katten vinkar (vinkMjuk) med medaljen.
//   2c 165,0  gruppbilden: katten sjunker ur fönstret, går ut bakom raketen (benen bakom fenorna) till höger om den, och alla tre
//             vinkar hej då 166,45 (hunden 0,25 s efter, ugglan viftar med flaggan) in i kritirisen 169,1–171,1.
const LANDA = { k: 163.2 }, NED = { k: 161.0 };
const FVINK = [163.95, 165.2], UT = [165.1, 165.35], UTGA = [165.4, 166.3];
const HEJ = { k: [166.45, 171.3], h: [166.7, 171.3] }, FLAGGVIFT = [[163.4, 164.7], [166.6, 171.3]], BLANK2 = 167.2;
const HUND_X = 1355, UGGLA2 = 1745, UTE2 = RF.k[0] + 400;   // katten ute till höger om raketen (kanten 520 + 220), hunden och ugglan bredvid
// nedfärden: börjar stilla (slutet stannar i himlen), störst fart i mitten, saktar in mjukt mot marken
const landKurva = u => u < 0.5 ? 2 * u * u : 1 - Math.pow(2 - 2 * u, 3) / 4;
const ID2 = [['2a', 161.0], ['2b', 163.85], ['2c', 165.0]];
// Sanna 2026-12-03 17:25, 2:55 "jump joy": alla tre hoppar av glädje två gånger medan de vinkar, in i kritirisen (ugglan 0,08 s efter hunden,
// hunden 0,08 s efter katten); parabel 46 px, en liten huk före och studs i landningen
const GLADHOPP = [168.85, 169.4];
function gladHopp(d) { let lyft = 0, sq = 0;
  for (const a of GLADHOPP) { const t = NU - a - d, f = t / 0.48; if (f > 0 && f < 1) lyft += 46 * 4 * f * (1 - f); sq += bump(-0.12, 0.05, t) + bump(0.46, 0.66, t); }
  return { lyft, strack: -0.06 * sq, bred: 0.045 * sq }; }
// vinkningen (006 v2 kit.js vink(), minnet "vinkande arm bakom kroppen"): en arm snett ut förbi kroppens kant (bas 62° ± 14°),
// en liten dipp före lyftet, mjukt lyft med lite översväng, svängar 1,25/s som saktar in i ändarna, kroppen gungar lugnt emot, mjukt ner
const svingE = x => { const s = Math.sin(x); return Math.sign(s) * Math.pow(Math.abs(s), 0.7); };
function vinkMjuk([a, b], { bas = 62, amp = 14 } = {}) {
  const u = NU - a, W = b - a; if (u <= 0 || u >= W) return { arm: 0, luta: 0 };
  const upp = (sm(del(0.1, 0.45, u)) + 0.08 * bump(0.3, 0.7, u)) * (1 - sm(del(W - 0.45, W, u))), dipp = -5 * bump(0, 0.18, u);
  const env = del(0.35, 0.7, u) * (1 - del(W - 0.7, W - 0.35, u)), sv = svingE(2 * Math.PI * 1.25 * Math.max(0, u - 0.45)) * env;
  return { arm: upp * (bas + amp * sv) + dipp, luta: -2.5 * sv * upp };
}
function seekLand() {
  const id = ID2.findLast(k => k[1] <= NU)[0];
  // silverraketen: sjunker ner ovanifrån, saktar in, landar mjukt och studsar en gång på fenorna. Hundens raket finns inte (hunden väntar på kullen).
  RH.g.style.display = 'none';
  const u = kl((NU - NED.k) / (LANDA.k - NED.k)), y = lerp(-560, RF.k[1], landKurva(u)), L = LANDA.k;
  const studs = 1 - 0.05 * bump(L, L + 0.25, NU) + 0.025 * bump(L + 0.25, L + 0.55, NU), v = 4 * (1 - sm(u));
  stallRaket(RK, RF.k[0] + 30 * (1 - u), y, v, RS, studs); glans(RK, -1, NU);
  const nz = RK.tillVarld(RAKET.munstycke); let rok = laga(nz[0], nz[1] - 6, v, 80 * (1 - del(L - 0.5, L, NU)), NU);
  for (const [k, dx] of [[0, -1], [1, 1], [2, -0.4], [3, 0.5]]) { const q = (NU - L + 0.1 - 0.1 * k) / 2.0; if (q > 0 && q < 1) rok += puff(RF.k[0] + dx * (50 + 170 * sm(q)), RF.k[1] - 10 - 30 * sm(q), 22 + 36 * sm(q), 1 - sm((q - 0.5) / 0.5)); }
  $('rok').innerHTML = rok;
  // katten: i fönstret (vinkar), huvudet sjunker ner, går ut bakom raketen och vinkar ute; medaljen sitter på
  const Lk = F.k.L, sving = 4 * Math.sin(NU * 3.4), blank = 0.8 * bump(BLANK2 - 0.2, BLANK2 + 0.6, NU);
  const glad = ans(Lk, 'glad', 'jatteglad', Math.max(del(LANDA.k, LANDA.k + 0.4, NU), del(HEJ.k[0], HEJ.k[0] + 0.3, NU)));
  const inne = NU < UTGA[0];
  F.hi.vis(false); F.ki.vis(inne); F.k.vis(!inne);
  if (inne) { const w = vinkMjuk(FVINK, { bas: 92, amp: 16 }), res = 28 * puls(FVINK[0] - 0.1, FVINK[0] + 0.3, UT[0] - 0.2, UT[0], NU);   // i fönstret: reser sig lite, tassen upp bredvid huvudet (fönsterkanten skymmer annars armen)
    stallKatt(F.ki, 230 * sm(del(UT[0], UT[1], NU)) - 10 * bump(LANDA.k, LANDA.k + 0.3, NU) - res);
    F.ki.rita(kawaii(glad, 0.6 * del(LANDA.k, LANDA.k + 0.4, NU) * (1 - del(UT[0], UT[1], NU))), pos(Lk, { rikt: 0.2, armar: [8 + w.arm, 8], luta: -w.luta }, liv(0.5)), false); medaljPa(F.ki, sving); }
  else {   // bakom raketen (figbak, benen klipps under fenorna) hela vägen; ute står den bredvid raketen och överlappar den inte
    if (F.k.g.parentNode !== $('figbak')) $('figbak').appendChild(F.k.g);
    const [t0, t1] = UTGA, q = kl((NU - t0) / (t1 - t0)), steg = q > 0 && q < 1 ? Math.abs(Math.sin(3 * Math.PI * q)) : 0, w = vinkMjuk(HEJ.k, { bas: 76, amp: 16 });
    F.k.stall(lerp(RF.k[0], UTE2, sm(q)), GOLV, KS);
    const rikt = q < 1 ? 0.5 : lerp(0.5, 0.1, del(t1, t1 + 0.4, NU));   // vänder sig mot tittaren när den kommit ut (vänds aldrig runt)
    const jk = gladHopp(0);
    F.k.rita(glad, pos(Lk, { rikt, upp: 0.2, lyft: -18 * steg - jk.lyft, strack: jk.strack, bred: jk.bred, armar: [8 + w.arm, 8], luta: -w.luta, oron: [-5 - 6 * Math.sign(jk.lyft), -5 - 6 * Math.sign(jk.lyft)] }, liv(0.5)));
    medaljPa(F.k, sving, blank);
  }
  // hunden (Sanna 2026-12-03 2:48 "add dog here"): väntar på kullen, tittar upp mot raketen, hoppar till när den landar, tittar på katten, vinkar hej då
  const Lh = F.h.L, hopp = bump(LANDA.k + 0.05, LANDA.k + 0.45, NU), wh = vinkMjuk(HEJ.h, { bas: 52, amp: 14 }), uppH = 1 - sm(del(162.6, LANDA.k + 0.2, NU));
  const fh = ans(Lh, 'glad', 'jatteglad', Math.max(del(LANDA.k, LANDA.k + 0.4, NU) * (1 - 0.5 * del(LANDA.k + 1.2, LANDA.k + 1.6, NU)), del(HEJ.h[0], HEJ.h[0] + 0.3, NU)));
  F.h.vis(true); iKropp(F.h, 'medalj', '');
  if (F.h.g.parentNode !== $('figurer')) $('figurer').appendChild(F.h.g);
  F.h.stall(HUND_X, GOLV, KS);
  const jh = gladHopp(0.08);
  F.h.rita({ ...fh, titt: [-10, -12 * uppH] }, pos(Lh, { rikt: lerp(-0.35, 0.05, del(HEJ.h[0] - 0.4, HEJ.h[0], NU)), lyft: -26 * hopp - jh.lyft, strack: jh.strack, bred: jh.bred, armar: [8, 8 + wh.arm], luta: wh.luta }, liv(0.5)));
  // ugglan: tittar upp mot raketen, vinkar med vingen när den landat och när alla vinkar (ingen flagga, Sanna 14:20 2:55)
  const Lu = F.u.L, vift = Math.max(...FLAGGVIFT.map(([a, b]) => puls(a, a + 0.3, b - 0.3, b, NU))), upp = 1 - sm(del(162.4, LANDA.k, NU));
  const fu = ans(Lu, 'glad', 'jatteglad', Math.max(del(LANDA.k, LANDA.k + 0.4, NU), vift));
  // Sanna 2026-12-03 17:25, 2:54 "make sure owl arm show": ugglan vände sig mot raketen (rikt −0,45) och vinkade med vingen in mot hunden, så att
  // kroppen skymde den. Nu vinkar den med ytterVINGEN (bildens högra, bort från hunden) med vinkMjuk som de andra, snett ut förbi kroppens kant
  // (bas 66° ± 16°), och vänder sig mot tittaren medan den vinkar; vid landningen lyfts samma vinge kort
  const wu = vinkMjuk(FLAGGVIFT[1], { bas: 66, amp: 16 }), wl = vinkMjuk(FLAGGVIFT[0], { bas: 60, amp: 14 }), ju = gladHopp(0.16), mot = del(FLAGGVIFT[1][0] - 0.4, FLAGGVIFT[1][0], NU);
  F.u.stall(UGGLA2, GOLV, US); F.u.rita({ ...fu, titt: [lerp(-8, -3, mot), -10 * upp] }, pos(Lu, { rikt: lerp(-0.45, -0.05, mot), armar: [8, 8 + wu.arm + wl.arm], luta: -(wu.luta + wl.luta),
    lyft: -18 * bump(LANDA.k + 0.1, LANDA.k + 0.45, NU) - ju.lyft, strack: ju.strack, bred: ju.bred }, liv(0.5)));
  $('flagga').innerHTML = '';   // ingen flagga i landningen och kritirisen (Sanna 2026-12-03 14:20, 2:55 "remove flag"): ugglan vinkar med vingen
  // glimten på kattens medalj när alla vinkar
  $('gnistor').innerHTML = '';
  if (id === '2c' && !inne && F.k.g.querySelector('.medalj')) { const m = $('kamera').getCTM().inverse().multiply(F.k.g.querySelector('.medalj').getCTM()), p = new DOMPoint(MED_P[0], MED_P[1] + MED_L * 0.5).matrixTransform(m);
    $('gnistor').innerHTML = silverGnista(p.x + 14, p.y - 18, 20 * bump(BLANK2, BLANK2 + 0.8, NU), 30 * NU); }
  // kameran
  if (id === '2a') {   // samma bild som slutets sista: raketen mitt i himlen; kameran följer den ner och lägger sig i helbild när den landar
    // QA 3 (2026-12-03): kameran följde raketen och tiltade ner på ca 0,3 s, så raketen såg ut att åka uppåt. Nu glider kameran i en egen
    // mjuk kurva på 1,4 s i den nya sångtiden (filmens tid) från slutets bild till gruppbilden, och raketen sjunker genom bilden och landar.
    const k = del(158.85, 160.25, nyTid(NU)), y0 = -560 - (RAKET.fot - RAKET.mitt[1]) * RS + 82;
    K = kamera(lerp(1, GRUPP.z, k), lerp(RF.k[0] + 30, GRUPP.x, k), lerp(y0, GRUPP.y, k)); }
  else if (id === '2b') K = kamera(2.0 * zSkott(NU, 163.85, 165.0, 0.04), RF.k[0] + 60, 560);   // kattens fönster
  else K = kamera(GRUPP.z * zSkott(NU, 165.0, 171.1, 0.03), GRUPP.x, GRUPP.y);   // gruppbilden, fortsätter i kritirisen
  $('over').innerHTML = '';
  boil(NU); window.kant?.uppdatera();
}
const GRUPP = { z: 1.05, x: 1097, y: 625 };   // QA 4: utzoomad så att raketen och ugglans vinge har minst 5 % marginal även efter skjutsen (× 1,03)
// Silverracets sångtid (NU) → den nya sångtiden (samma karta som ../../ny-sang.js 'racet-start/landning'), för rörelser som ska vara jämna i filmen
const NY_KARTA = [[161.0, 158.8], [163.2, 160.0], [163.85, 160.6], [165.0, 161.8], [169.1, 165.9]];
const nyTid = g => { const i = Math.max(0, Math.min(NY_KARTA.length - 2, NY_KARTA.findIndex(p => p[0] > g) - 1)), [a, b] = [NY_KARTA[i], NY_KARTA[i + 1]];
  return a[1] + (g - a[0]) * (b[1] - a[1]) / (b[0] - a[0]); };
const LJUD2 = [['raket-start/raket-start-1', 161.0, 0.25, 2.4], ['landa-mjuk/landa-mjuk-2', LANDA.k, 0.6, 1.0], ['moln-puff/moln-puff-3', LANDA.k + 0.05, 0.3, 1.4],
  ['mjau-gullig/mjau-gullig-1', FVINK[0] + 0.15, 0.4, 1.2], ...steg(UTGA[0], UTGA[1], 3), ['mjau-gullig/mjau-gullig-2', HEJ.k[0] + 0.1, 0.45, 1.2],
  ['vov-hej/vov-hej-1', HEJ.h[0] + 0.15, 0.4, 1.2], ['tindra/tindra-1', BLANK2, 0.3, 1.4]]
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol: niva(n, vol), langd, fadeIn: 0.003 }));
window.LJUD = DEL === 2 ? LJUD2 : LJUD1;

window.ready = (async () => {
  await laddaRiggar();
  $('himmel').innerHTML = remsaBild();
  RK = byggRaket($('raketer')); RH = byggRaket($('raketer'), HUNDRAKET, '-h');
  // bakom raketerna: benen göms under fenornas överkant inom raketens bredd (som kullens bakklipp, i världen)
  const fen = RF.k[1] + (705 - RAKET.fot) * RS, bred = (RAKET.w / 2 + 20) * RS;
  $('figbak').insertAdjacentHTML('beforebegin', `<clipPath id="finklipp" clipPathUnits="userSpaceOnUse"><path clip-rule="evenodd" d="M-3000 -3000H5000V4000H-3000Z ${(DEL >= 2 ? ['k'] : ['k', 'h']).map(n => `M${f1(RF[n][0] - bred)} ${f1(fen)}H${f1(RF[n][0] + bred)}V2000H${f1(RF[n][0] - bred)}Z`).join(' ')}"/></clipPath>`);
  $('figbak').setAttribute('clip-path', 'url(#finklipp)');
  F = { k: ny('katt', $('figurer')), h: ny('hund', $('figurer')), u: ny('uggla', $('figurer')), ki: ny('katt', RK.inne), hi: ny('hund', RH.inne) };
  F.ki.g.classList.add('i-fonstret'); F.hi.g.classList.add('i-fonstret');
  window.kant?.lagg($('flagga'), { andel: 0.01 });
  stallRaket(RK, ...RF.k, 0, RS); stallRaket(RH, ...RF.h, 0, RS); K = kamera(1, 960, 540);
  await bilderKlara(); window.seek(0); return true;
})();
