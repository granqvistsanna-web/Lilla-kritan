// 109 Vad gör älgen?, grind 6: älgens lager. Körs inne i assets/karaktarer/algen-ella/premium/uttryck.html (läggs in av index.html),
// så att riggen och rörelserna är riggsidans egna (ROR, steg, rita …) och ser ut som i animatiken. Här finns världen (marklinjen, tuvorna,
// äpplet, rutschkanan, gungan, sandlådan), älgen rad för rad, kameran och effekternas tider.
//   lage(t)  → läget i filmens sekund t (ren uträkning: figur, ansikte, pose, plats, kamera)      bild(t) ritar det
// Fem älgar, en visas åt gången: fri (går, står, hoppar, sover), apple (speglad, med äpplet), spade, kana och gunga (riggsidans egna scener).
// #figurer flyttas till figurens plats, så att line boil-filtrets ruta följer med; kameran är svg:ns viewBox i världens px.
{
const S = parent.S, RADER = parent.RADER, $ = s => document.querySelector(s), svg = $('svg'), FIGURER = $('#figurer'), MARK = 900, W = 270, STEG = 112.5;   // W gångfart px/s, STEG px per steg (2,4 steg/s)
const e = (x, a, b) => mjuk(kl(0, 1, (x - a) / (b - a))), stund = (x, a, b, d = 0.3) => e(x, a, a + d) * (1 - e(x, b - d, b));
const rad = id => RADER.find(r => r.id === id), T0 = id => rad(id).t, D = id => rad(id).d, LANGD = RADER.at(-1).t + RADER.at(-1).d;
window.stilla = true;
document.documentElement.style.background = 'transparent'; document.body.style.cssText = 'margin:0;background:transparent;display:block;overflow:hidden';
svg.style.cssText = 'display:block;width:100vw;height:100vh';
svg.querySelector(':scope > rect').remove(); $('#etiketter').remove(); FIGURER.innerHTML = ''; $('#scen').innerHTML = ''; $('#forgrund').innerHTML = '';

// ---- figurerna ----
const FIG = Object.fromEntries(['fri', 'apple', 'spade', 'kana', 'gunga'].map(n => [n, figur(960, 1000, 0.75)])), NEU = NEUTRAL.armar;
const APPLE = PROVSAKER.apple(); APPLE.bett = [...APPLE.bett, [364, 418, 700]];   // tredje tuggan tar resten av äpplet
sakIn(FIG.apple, APPLE); sakIn(FIG.spade, PROVSAKER.spade()); jordIn(FIG.spade);
FIG.spade.querySelectorAll('.jord-bak,.jord-hog,.jord-flyg,.jord-fram').forEach(x => x.remove()); FIG.spade.jord = false;   // sand, inte jord: högen och kornen ritas i världen
const SANDY = parent.SANDY, K = 1.5, L = LEK, G = GUNGA;
const PLATS = { fri: (x, y = MARK) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) translate(-960 -1000)`, apple: `translate(${S.apple} ${MARK}) scale(-1 1) translate(-960 -1000)`,   // speglad: äpplet ligger framför älgen när den kommer från vänster
  spade: `translate(${S.sand - 425} ${SANDY - 24}) translate(-960 -1000)`, kana: `translate(${S.kana} ${MARK}) scale(${K}) translate(-960 ${-L.golv})`, gunga: `translate(${S.gunga} ${MARK}) translate(-960 -1000)` };
const STEGE = S.kana + (L.start - 960) * K;   // stegens mitt i världen

// ---- världen ----
const R = '/assets/rekvisita/', LINJE = '#D9CDB6', slump = n => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };
const UTOM = [[S.kana - 1250, S.kana + 1250], [S.gunga - 800, S.gunga + 800], [S.sand - 880, S.sand + 860]];   // inga tuvor bakom sakerna
// marklinjen och tuvorna (animatikens): ljus krita, fasta i världen. Ritas i bitar, bara bitarna nära kameran visas.
const markBit = x0 => { let d = '', h = ''; for (let x = x0; x <= x0 + 1920; x += 60) d += `${d ? 'L' : 'M'}${x} ${(MARK + 4 * (slump(x) - 0.5)).toFixed(1)}`;
  h += `<path d="${d}" fill="none" stroke="${LINJE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (let i = Math.floor(x0 / 430) - 1; i * 430 < x0 + 2350; i++) { const x = i * 430 + 170 * slump(i + 3), k = 0.8 + 0.5 * slump(i + 9);
    if (x < x0 || x >= x0 + 1920 || UTOM.some(([a, b]) => x > a && x < b)) continue;
    h += [-26, -9, 9, 27].map((dx, j) => `<path d="M${x + dx * 0.5 * k} ${MARK} Q${x + dx * 0.6 * k} ${MARK - 24 * k} ${x + dx * 1.25 * k} ${MARK - (j % 3 ? 52 : 36) * k}" fill="none" stroke="${LINJE}" stroke-width="7" stroke-linecap="round"/>`).join(''); }
  return `<g class="markbit" data-x="${x0}" filter="url(#krita)">${h}</g>`; };
const halva = (id, x0, x1) => `<clipPath id="${id}"><rect x="${x0}" y="0" width="${x1 - x0}" height="1158"/></clipPath><g transform="translate(${L.x + L.bredd * L.K} ${L.golv - L.fot * L.K}) scale(${-L.K} ${L.K})" clip-path="url(#${id})"><image href="${R}rutschkana-gul-v2/cut/rutschkana-gul-v2.png" width="1863" height="1158"/></g>`;
const Q = 0.86, GPL = `translate(${960 - 906 * Q} ${1000 - 1175 * Q}) scale(${Q})`, stl = `<image href="${R}gungstallning/cut/gungstallning.png" width="1818" height="1187"/>`, u0 = 634;
const KUDDE = 900, KUDDLYFT = 132;   // den stora kudden älgen sover på (rekvisita/golvkudde): bredd i världen, och hur högt över marken älgen sitter och ligger på den
const LADW = 1640, LADX = S.sand - 10, AS = 0.19 * 0.75, bitar = []; for (let x = -2 * 1920; x < S.slut + 1920; x += 1920) bitar.push(markBit(x));
$('defs').insertAdjacentHTML('beforeend', `<filter id="krita" x="-5%" y="-50%" width="110%" height="200%"><feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.6 2.1" result="m"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d"/><feComposite in="d" in2="m" operator="in"/></filter>`);
$('#scen').innerHTML = `${bitar.join('')}
  <image id="markapple" href="${R}applet-rott/cut/applet-rott-v3-tunn.png" x="${S.apple + 271 - 729 * AS / 2}" y="${MARK + 30 * AS - 836 * AS}" width="${729 * AS}" height="${836 * AS}"/>
  <g transform="${PLATS.kana}">${halva('stegen', L.w - 1, 1863)}</g><g id="rannabak"></g>
  <g transform="${PLATS.gunga}"><filter id="smalkant" x="0" y="0" width="1" height="1"><feMorphology in="SourceAlpha" operator="erode" radius="12" result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/></filter>
    <clipPath id="rep-l"><rect x="459" y="170" width="60" height="631"/></clipPath><clipPath id="rep-r"><rect x="751" y="170" width="60" height="631"/></clipPath><clipPath id="sits"><rect x="419" y="800" width="430" height="210"/></clipPath>
    <clipPath id="ram"><path clip-rule="evenodd" d="M0 0H1818V1187H0Z M417 188H1400V1010H417Z"/></clipPath>
    <g transform="${GPL}"><g clip-path="url(#ram)">${stl}</g>${[489, 781, 1035, 1327].map(x => `<rect x="${x - 12}" y="169" width="24" height="20" fill="#fffdf5"/>`).join('')}${['rep-l', 'rep-r', 'sits'].map(i => `<g class="${i}"><g clip-path="url(#${i})"><g filter="url(#smalkant)">${stl}</g></g></g>`).join('')}</g></g>
  <image id="lada" href="${R}sandlada/cut/sandlada-lag.png" x="${LADX - LADW / 2}" y="${912 - 640 * LADW / 1858}" width="${LADW}" height="${LADW * 658 / 1858}"/>
  <image id="kudde" href="${R}golvkudde/cut/golvkudde.png" x="${S.slut - 20 - KUDDE / 2}" y="${MARK + 6 - KUDDE * 681 / 1763}" width="${KUDDE}" height="${KUDDE * 681 / 1763}"/>`;
$('#forgrund').innerHTML = `<g id="ranna" transform="${PLATS.kana}">${halva('rannan', 0, L.w)}</g><g id="korn"></g>`;
const RANNA = $('#ranna'), BITAR = [...document.querySelectorAll('.markbit')]; let rannaBak = false;
// gungan (riggsidans): repen och sitsen ur repets vinkel vn (−1 … 1 av GUNGA.max, + = mot tittaren)
const gl = vn => { const r = vn * G.max * Math.PI / 180; return { k: 1 / (1 - Math.sin(r) / 4), y: G.sits - G.L * (1 - Math.cos(r)) }; };
const gungRita = vn => { const { k, y } = gl(vn), B = G.B * k, BY = G.BY * k, yR = y + (800 - 906) * BY;
  [['rep-l', 489], ['rep-r', 781]].forEach(([i, x]) => { const sy = (yR - G.y0) / (800 - G.y0), x0 = G.x + (x - u0) * G.B, sh = (x - u0) * (B - G.B) / (yR - G.y0) * sy; $('.' + i).setAttribute('transform', `translate(${x0} ${G.y0}) matrix(1.7 0 ${sh} ${sy} 0 0) translate(${-x} ${-G.y0})`); });
  $('.sits').setAttribute('transform', `translate(${G.x} ${y}) scale(${B} ${BY}) translate(${-u0} -906)`);
  FIG.gunga.setAttribute('transform', `${GPL} translate(${G.x} ${y + 6}) scale(${G.S * k}) translate(-512 ${-G.bas})`); };
const gungPose = (v, ut, t) => { const fr = Math.max(0, v), ba = Math.max(0, -v);   // riggsidans gungSlinga, med egen vinkel och styrka
  return [blinka(blanda('glad', 'jatteglad', kl(0, 1, (ut - 0.75) / 0.2) * kl(0, 1, (v + 0.2) * 2.5)), t), P({ svans: 20, armar: [86, 86], golv: [0, 0, 0], upp: 0.35 * fr - 0.3 * ba, ben: [4 + 10 * fr, 4 + 10 * fr], benY: [14 - 20 * fr, 14 - 20 * fr], benS: [0.1 * fr - 0.25 * ba, 0.1 * fr - 0.25 * ba], strack: 0.02 * fr - 0.02 * ba, oron: [-7 * v, -7 * v] })]; };

// ---- byggstenar ----
const kam = (x, z = 1, fot = 930) => ({ x, y: MARK - (fot - 540) / z, z }), HEL = 0.78;   // z zoom, foten på skärmens y
const ror = (n, T) => { const [f, p] = ROR[n](T); return [{ ...f, armar: NEU }, p]; };
const star = (u = 'glad', pose = 'neutral', mer = {}, fm = {}) => [{ ...blanda('neutral', u, 1), ...fm }, { ...blandaPose('neutral', pose, 1), ...mer }];
const bl = (A, B, k) => k <= 0 ? A : k >= 1 ? B : [blanda(A[0], B[0], k), blandaPose(A[1], B[1], k)];
const lev = ([f, p], t) => { [f, p] = vila(f, p, t); return [blinka(f, t), p]; };   // står och väntar: ser sig om, blinkar
const lin = (s, N) => { let i = 0; while (i < N.length - 2 && s >= N[i + 1][0]) i++; const [a, A] = N[i], [b, B] = N[i + 1]; return A + (B - A) * kl(0, 1, (s - a) / (b - a)); };   // nycklar [s, värde]
const SER = star('glad', 'neutral', { rikt: 0.55 }, { titt: [12, 1] }), GLAD = t => lev(star('glad'), t), TILL = star('glad', 'neutral', { rikt: 0.3 }, { titt: [9, 0] });   // ser åt höger · tittar på kaninen
// sträckan x0 → x1 på T s, med mjuk start (in_ s) och mjukt stopp (ut s)
const fard = (s, x0, x1, T, in_ = 0, ut = 0) => { const V = (x1 - x0) / (T - in_ / 2 - ut / 2), u = kl(0, T, s), r = Math.max(0, u - (T - ut));
  return x0 + V * ((in_ ? Math.min(u, in_) ** 2 / (2 * in_) : 0) + kl(0, T - in_ - ut, u - in_) + (ut ? r - r * r / (2 * ut) : 0)); };
// går: stegen räknas ur sträckan (n steg), så att fötterna följer farten; där den startar eller stannar vänder den sig mot tittaren
const ga = (s, x0, x1, T, in_ = 0, ut = 0, o = {}) => { const x = fard(s, x0, x1, T, in_, ut), rs = Math.sign(x1 - x0), n = Math.abs(x - x0) / (o.px || STEG);
  const amp = (o.amp || 1) * Math.min(in_ ? e(s, 0, 0.4) : 1, ut ? 1 - e(s, T - 0.4, T - 0.03) : 1), vand = Math.min(in_ ? e(s, 0, 0.5) : 1, ut ? 1 - e(s, T - 0.5, T - 0.05) : 1), [f, p] = steg(n * 0.4167, amp, rs * vand);
  return { fig: 'fri', x, n, amp, fp: [blinka(f, s + 0.01 * x0), { ...p, svans: 8 * Math.sin(n * Math.PI) * amp }] }; };
// rutschkanan: riggens tid T → [ansikte, pose], med ett annat ansikte ovanpå (byt), och kroppens mitt i världen (kameran följer den)
const kfp = (T, fx) => { let [f, p] = ROR.rutschkana(T); f = { ...f, armar: NEU }; return fx ? fx(f, p) : [f, p]; };
const byt = (f, u, k) => k > 0 ? { ...blanda(f, u, k), armar: f.armar, luta: f.luta, strack: f.strack } : f;
const kmitt = T => { const p = rutschSlinga(T)[1], [dx, dy] = rutschSlinga.flytt(T); return [S.kana + (L.start + dx - 960) * K, MARK + (-L.S * (p.golv[0] + L.R) + dy) * K]; };
const medel = (fn, s, lo, hi) => { let x = 0, y = 0; for (let i = 0; i < 15; i++) { const q = fn(kl(lo, hi, s + (i - 7) * 0.1)); x += q[0] / 15; y += q[1] / 15; } return [x, y]; };   // mjuk kamera: medel av platsen 0,7 s före och efter
const kfolj = (s, d, Tfn, z = 1, dx = 120, dy = 0) => { const [x, y] = medel(u => kmitt(Tfn(u)), s, 0, d); return { x: x + dx, y: y + dy, z }; };
const KH = { x: S.kana - 180, y: 350, z: 0.64 };   // helbild på rutschkanan
const BAK = T => -13 * e(T, RT.slut - 0.3, RT.slut + 0.3) * (1 - e(T, RT.res, RT.res + 0.35));   // sitter nere på kanan: kroppen lutar bakåt, så att den hör ihop med klövarna som pekar framåt (Sanna 2026-12-24)
const KLAND = (() => { const [dx] = rutschSlinga.flytt(13.1); return [S.kana + (L.start + dx - 960) * K, MARK + 7 * K]; })();   // där älgen står när den har hoppat av
// gungan: går hela tiden från rad 22, lågt först, högt i rad 25, stannar i 25s
const G0 = T0('22'), gStyrka = t => { const a = t - G0, h = T0('25') - G0, ner = T0('25s') - G0; return mix(mix(0.45, 0.6, e(a, 0, 3)), 1, e(a, h - 0.2, h + 1.5)) * (1 - e(a, ner + 0.1, ner + 2.9)); };
const gVn = t => -gStyrka(t) * Math.sin(2 * Math.PI * (t - G0) / G.T + 0.6);
const gung = (t, fx) => { const vn = gVn(t); let fp = gungPose(vn, gStyrka(t), t); if (fx) fp = [fx(fp[0]), fp[1]]; return { fig: 'gunga', vn, fp }; };
const GH = { x: S.gunga + 200, y: 420, z: 0.92 }, GM = { x: S.gunga, y: 420, z: 0.92 }, GN = { x: S.gunga - 10, y: 500, z: 1.2 };   // GH: gungan till vänster, plats för märket
// sandlådan
const SH = kam(S.sand, 0.8, 960), SN = { x: S.sand + 180, y: SANDY - 165, z: 1.2 }, SB = { x: S.sand - 30, y: SANDY - 145, z: 0.95 }, SV = kam(S.sand - 330, 0.78, 960), VID = S.sand - 1040;
const GR0 = T0('32'), gravT = t => { const a = t - GR0, d1 = D('32'), d2 = D('33'); return a < d1 ? 4.4 * a / d1 : a < d1 + d2 ? 4.4 + 4.39 * (a - d1) / d2 : 8.79; };   // två tag med spaden, ett per rad
const HX = S.sand + 1250, HK = kam(S.sand + 1550, 0.82, 960);   // hoppen bredvid sandlådan
// gäspningen (animatikens): munnen öppen, ögonen kniper fort, öronen ner. m munnen 0–1, q ögonen 0–1
const SOMN = k => blanda('glad', 'somnig', k), gasp = (s, a, b) => [e(s, a, a + 0.35) * (1 - e(s, b - 0.4, b)), e(s, a + 0.1, a + 0.25) * (1 - e(s, b - 0.25, b - 0.1))];
const gaspFp = ([f, p], [m, q]) => [{ ...f, lock: mix(f.lock, [0, 0], q), sov: q, ogonY: mix(f.ogonY, -3, q), streck: mix(f.streck, 0, e(m, 0, 0.3)), mun: mix(f.mun, [24, 30, 0, 472], m), oron: mix(f.oron, [14, 14], m), armar: mix(f.armar, [4, 4], m) },
  { ...p, strack: p.strack + 0.04 * m, upp: p.upp + 0.3 * m }];
const HANDEN = { ...ROR.apple(4.5)[1], armar: [-146, 0], klapp: 128, armY: -58, sakBett: 0, sakMun: 0, strack: 0.03, upp: 0.25 };   // handen mot mulen (armen ur äpplets väg till munnen)
// sover: lägger sig 0,3 s in i rad 43 och ligger sedan och andas till filmens slut
const SOV0 = T0('43') + 0.3, LIGGBEN = sittBen(58, -22), LIGGV = 0.84;   // benen pekar snett ner och vilar mot kudden i stället för rakt ut i luften, kroppen ligger lite upprest (Sanna 2026-12-24)
const sovY = t => { const k = e(t - SOV0, 0.15, 0.75); return MARK - KUDDLYFT * k - 46 * Math.sin(Math.PI * k); };   // ett litet hopp upp på kudden, sedan sätter den sig
const sover = t => { const [f, p] = laggaSig(SOMN(1), P(), t - SOV0, 4), k = p.ligg / -90; return [f, { ...p, ligg: p.ligg * LIGGV, ben: mix(p.ben, LIGGBEN.ben, k), benX: mix(p.benX, LIGGBEN.benX, k), benY: mix(p.benY, LIGGBEN.benY, k) }]; };
const ATA3 = tl => { const [f, p] = ataDel('bit', tl, 4.6, { bett: 2 }); return [{ ...f, armar: NEU }, p]; };   // tredje tuggan
const X03 = W * (D('03') - 0.25), X04 = X03 + W * D('04'), X05 = X04 + W * D('05'), X06 = X05 + 82 * D('06');   // gången i rad 03–06 hänger ihop
const UPP = 1500, kHel = kam(S.slut, HEL), arkKam = k => ({ ...kHel, y: kHel.y - UPP * k, ark: k });   // arket: kameran glider upp till tomt papper

// ---- raderna ---- (s sekunder in i raden, d radens längd, t filmens tid)
const A = {
  '00': () => ({ kam: kam(0) }),
  '01': (s, d, t) => { if (s < 3.3) return { ...ga(s, -1200, 0, 3.3, 0, 0.6, { px: 150 }), kam: kam(0) };   // går in, stannar, vinkar på "Hej, älgen!"
    const k = ARMROR.inUt(s - 3.8, 2.3, 0.4), [f, p] = bl([blanda('neutral', 'glad', 0.6), P()], GLAD(t), e(s, 3.3, 3.6));
    return { fig: 'fri', x: 0, fp: ARMROR.vinka(blanda(f, 'jatteglad', stund(s, 3.9, 5.1, 0.15)), p, s - 3.8, k), kam: kam(0) }; },
  '02': s => ({ fig: 'fri', x: 0, fp: ror('klurig', 0.3 + 1.3 * s), kam: kam(0, 1.25, 1035) }),
  // 1 går
  '03': (s, d) => { const g = ga(s, 0, X03, d, 0.5); return { ...g, kam: kam(g.x + 160) }; },
  '04': (s, d) => { const g = ga(s, X03, X04, d); return { ...g, kam: kam(g.x + 100, HEL) }; },
  '05': (s, d) => { const g = ga(s, X04, X05, d); return { ...g, kam: kam(g.x, 2.9, 900) }; },
  '06': (s, d) => { const g = ga(s, X05, X06, d, 0, 0, { px: 70, amp: 1.3 }); return { ...g, tyst: 1, kam: kam(g.x + 40) }; },   // långsamma, höga steg
  '06s': (s, d, t) => { const s0 = 3.6, kx = mix(X06 + 40, S.apple - 280, e(s, 2.6, 3.6));   // mallig, ser äpplet (kameran glider dit), går fram till det
    if (s < s0) return { fig: 'fri', x: X06, fp: bl(ror('mallig', 0.4 + 1.6 * Math.min(s, 2.6)), SER, e(s, 2.6, 3.0)), kam: kam(kx) };
    const g = ga(s - s0, X06, S.apple, d - s0, 0.4, 0.5); return { ...g, fp: bl(SER, g.fp, e(s - s0, 0, 0.3)), kam: kam(mix(S.apple - 280, S.apple, e(s - s0, 0.3, d - s0))) }; },
  // 2 äter: plockar upp äpplet (lite fortare), tuggan vid 3,85 s
  '07': s => ({ fig: 'apple', fp: ror('apple', s < 2.4 ? s * 3.2 / 2.4 : 0.8 + s), kam: kam(S.apple) }),
  '08': (s, d) => ({ fig: 'apple', fp: ror('apple', 6.4 + 1.4 * s / d), kam: kam(S.apple + 60, 0.95) }),
  '09': s => ({ fig: 'apple', fp: ror('apple', 8.85 + s), kam: { x: S.apple, y: 500, z: 2 } }),   // närbild, andra tuggan vid 0,4 s
  '10': s => ({ fig: 'apple', fp: ATA3(s), kam: kam(S.apple) }),                                   // resten av äpplet
  '10s': (s, d, t) => { const s0 = 3.1;   // klappar magen, ser rutschkanan (kameran glider dit, stegen syns i kanten) och går hela vägen fram till stegen, utan klipp (Sanna 2026-12-24)
    if (s < s0) { const o = { sakBett: 3 }, fp = bl(bl(ATA3(D('10')), star('mallig', 'magen', o), e(s, 0, 0.5)), star('glad', 'neutral', { ...o, rikt: -0.55 }, { titt: [-12, 1] }), e(s, 2.1, 2.5));   // speglad figur: − är höger i bild
      return { fig: 'apple', fp: [blinka(fp[0], t), { ...fp[1], strack: fp[1].strack + 0.012 * Math.sin(2 * Math.PI * 1.6 * s) * stund(s, 0.5, 2.0) }], kam: kam(S.apple + 420 * e(s, 2.1, 3.0)) }; }
    const g = ga(s - s0, S.apple, STEGE, d - s0, 0.4, 0.5, { px: 140 }); return { ...g, fp: bl(SER, g.fp, e(s - s0, 0, 0.3)), kam: kam(g.x + mix(420, 250, e(s - s0, 0, d - s0))) }; },
  // 3 klättrar: en pinne i taget (T 0,6 + 1,1 k), stannar på pinne 2
  '11': (s, d) => { const Tf = u => lin(u, [[0, 0.25], [0.4, 0.6], [1.5, 1.7], [1.9, 1.7], [3.0, 2.8], [99, 2.8]]); return { fig: 'kana', fp: kfp(Tf(s)), T: Tf(s), klipp: s < 1.7 ? 0 : 1, kam: s < 1.7 ? KH : kfolj(s, d, Tf, 0.95, 220) }; },
  '12': (s, d) => ({ fig: 'kana', T: 2.8, fp: kfp(2.8, (f, p) => [byt(f, { ...param('neutral'), titt: [0, 0] }, e(s, 0, 0.3)), p]), kam: kfolj(s, d, () => 2.8, 1, 120) }),   // tittar på barnet
  '13': (s, d) => ({ fig: 'kana', T: 2.8, kam: kfolj(s, d, () => 2.8, 1.15, 100), fp: kfp(2.8, (f, p) => { f = byt(byt(f, { ...param('neutral'), titt: [0, 0] }, 1), 'skeptisk', stund(s, 0, 2.35, 0.2));   // skeptisk, skakar på huvudet, fnissar
    if (s > 0.35 && s < 1.6) [f, p] = skakaHuvud(f, p, s - 0.35, 1.25, 1.5); return [byt(f, 'fnissig', e(s, 2.3, 2.45)), { ...p, strack: p.strack + 0.014 * Math.sin(2 * Math.PI * 3 * s) * stund(s, 2.4, 3.4) }]; }) }),
  '14': s => { const T = lin(s, [[0, 2.8], [0.2, 2.8], [1.3, 3.9], [99, 3.9]]); return { fig: 'kana', T, fp: kfp(T), kam: KH }; },
  '15': (s, d) => { const Tf = u => lin(u, [[0, 3.9], [0.3, 3.9], [1.9, 5.0], [99, 5.0]]); return { fig: 'kana', T: Tf(s), fp: kfp(Tf(s)), kam: kfolj(s, d, Tf, 1.7, 0, 130) }; },   // närbild klövarna
  '16': (s, d) => { const Tf = u => lin(u, [[0, 5.0], [0.2, 5.0], [1.3, 6.1], [2.6, 7.4], [99, 7.4]]); return { fig: 'kana', T: Tf(s), fp: kfp(Tf(s), (f, p) => [byt(f, 'jatteglad', e(s, 2.6, 2.75)), p]), kam: kfolj(s, d, Tf) }; },   // upp på toppen
  // 4 åker: sätter sig (lite fortare), åker 1,0–3,5 s, sitter nere och ler
  '17': (s, d) => { const Tf = u => lin(u, [[0, 7.4], [1.0, 8.7], [3.5, 11.2], [3.9, 11.6], [99, 11.6]]); return { fig: 'kana', T: Tf(s), fp: kfp(Tf(s), (f, p) => [byt(f, 'jatteglad', mix(1 - e(s, 0, 0.15), 1, e(s, 3.55, 3.7))), p]), kam: kfolj(s, d, Tf) }; },
  '18': () => ({ fig: 'kana', T: 11.6, fp: kfp(11.6, (f, p) => [byt(f, 'jatteglad', 1), p]), kam: KH }),
  '19': (s, d) => ({ fig: 'kana', T: 11.6, fp: kfp(11.6, (f, p) => [byt(f, 'glad', 1), p]), kam: kfolj(s, d, () => 11.6, 1.15, -60, -30) }),
  '20': (s, d) => { if (s < 1.5) return { fig: 'kana', T: 11.6 + s, fp: kfp(11.6 + s), kam: KH };   // reser sig, hoppar av och går tillbaka mot stegen
    const g = ga(s - 1.5, KLAND[0], KLAND[0] - W * (d - 1.7), d - 1.5, 0.4); return { ...g, y: mix(KLAND[1], MARK, e(s, 1.5, 2.3)), kam: KH }; },
  '21': (s, d) => { const Tf = u => lin(u, [[0, 8.3], [0.4, 8.7], [2.9, 11.2], [3.3, 11.6], [99, 11.6]]); return { fig: 'kana', T: Tf(s), fp: kfp(Tf(s), (f, p) => [byt(f, 'jatteglad', e(s, 2.95, 3.1)), p]), kam: kfolj(s, d, Tf) }; },   // klipp: toppen, en gång till
  '21s': (s, d, t) => { const s1 = 1.5, s2 = 3.3, s3 = 4.4;   // reser sig och hoppar av, glada hoppet, ser gungan (kameran glider dit och backar lite) och går dit, utan klipp (Sanna 2026-12-24)
    if (s >= s3) { const g = ga(s - s3, KLAND[0], S.gunga - 1050, d - s3, 0.4, 0.5); return { ...g, fp: bl(SER, g.fp, e(s - s3, 0, 0.3)), kam: kam(g.x + mix(500, 380, e(s - s3, 0, d - s3)), 0.92) }; }
    const ser = e(s, s2 + 0.1, s3), z = mix(1, 0.92, ser), [cx, cy] = medel(u => u < s1 ? kmitt(11.6 + u) : [KLAND[0], MARK - L.S * L.R * K], s, 0, s3), k = { x: cx + mix(120, 500, ser), y: mix(cy, MARK - 390 / z, e(s, 0.6, 2.0)), z };
    if (s < s1) return { fig: 'kana', T: 11.6 + s, fp: kfp(11.6 + s), kam: k };
    return { fig: 'fri', x: KLAND[0], y: mix(KLAND[1], MARK, e(s, s1, s1 + 0.8)), fp: bl(ror('gladhopp', 0.25 + s - s1), SER, e(s, s2, s2 + 0.35)), hopp: 1, kam: k }; },
  // 5 gungar
  '22': (s, d, t) => ({ ...gung(t), kam: GH }),
  '23': (s, d, t) => ({ ...gung(t), kam: GH }),
  '24': (s, d, t) => ({ ...gung(t), kam: GN }),
  '25': (s, d, t) => ({ ...gung(t), kam: GM }),
  '25s': (s, d, t) => { const s0 = 3.8;   // gungan stannar, älgen fnissar, hör något till höger; klipp: går till sandlådan där kaninen gräver
    if (s < s0) return { ...gung(t, f => byt(byt(f, 'fnissig', stund(s, 0.2, 2.6, 0.2)), { ...param('overraskad'), titt: [11, 0] }, e(s, 2.6, 2.8))), kam: GN };
    const g = ga(s - s0, VID - 900, VID, d - s0, 0, 0.5); return { ...g, klipp: 1, kam: kam(g.x + 630, 0.78, 960) }; },
  // 6 gräver: älgen står vid sandlådans kant och tittar på, sedan gräver den själv
  '26': (s, d, t) => { let fp = bl(bl(GLAD(t), star('overraskad', 'neutral', { rikt: 0.4 }, { titt: [11, 0] }), e(s, 0, 0.3)), TILL, e(s, 1.9, 2.3)); const k = ARMROR.inUt(s - 2.3, 2.1, 0.4);
    if (k > 0) fp = ARMROR.vinka(fp[0], fp[1], s - 2.3, k); return { fig: 'fri', x: VID, fp: [blinka(fp[0], t), fp[1]], kam: SV }; },
  '27': (s, d, t) => ({ fig: 'fri', x: VID, fp: lev(TILL, t), kam: SN }),
  '28': (s, d, t) => ({ fig: 'fri', x: VID, fp: lev(TILL, t), kam: SN }),
  '29': (s, d, t) => s < 2.17 ? { fig: 'fri', x: VID, fp: lev(TILL, t), kam: SN }   // klipp ut: älgen fnissar med händerna på magen
    : { fig: 'fri', x: VID, klipp: 1, kam: SV, fp: (([f, p]) => [f, { ...p, strack: p.strack + 0.014 * Math.sin(2 * Math.PI * 3 * s) }])(star('fnissig', 'magen', { rikt: 0.3 })) },
  '30': (s, d, t) => ({ fig: 'fri', x: VID, fp: lev(TILL, t), kam: kam(S.sand - 130, 0.8, 960) }),   // lite åt vänster, så att älgen får plats
  '31': (s, d, t) => ({ fig: 'fri', x: VID, fp: lev(TILL, t), kam: { x: S.sand + 300, y: SANDY - 115, z: 2 } }),
  '32': (s, d, t) => ({ fig: 'spade', fp: ror('grava', gravT(t)), kam: SB }),
  '33': (s, d, t) => ({ fig: 'spade', fp: ror('grava', gravT(t)), kam: SH }),
  '33s': (s, d, t) => { const [f, p] = ror('grava', 8.79), k = e(s, 0.15, 0.3); return { fig: 'spade', fp: [blinka({ ...blanda(f, 'jatteglad', k), titt: [9 * e(s, 0, 0.25), 0], armar: NEU }, t), { ...p, boj: (p.boj || 0) + 2 * k }], kam: SB }; },   // tittar på kaninen och ler
  // 7 hoppar
  '34': (s, d) => ({ fig: 'fri', x: HX, fp: ror('gladhopp', 0.1 + 4.7 * s / d), hopp: 1, kam: HK }),
  '35': s => ({ fig: 'fri', x: HX, fp: ror('gladhopp', 0.3 + s), hopp: 1, kam: HK }),
  '36': s => ({ fig: 'fri', x: HX, fp: ror('gladhopp', 0.45 + s), hopp: 1, kam: kam(HX, 2.6, 920) }),   // närbild klövarna
  '37': (s, d, t) => { const [a, b] = parent.HOPP37, del = tau => ror('gladhopp', kl(0.3, 2.0, 0.8 + (s - tau) * 1.1));   // två hopp i takt med kaninen: 1 s i luften, lämnar marken samtidigt
    return { fig: 'fri', x: HX, fp: bl(bl(del(a), del(b), e(s, a + 1.12, b - 0.47)), lev(star('jatteglad'), t), e(s, b + 1.1, b + 1.35)), hopp: 1, kam: HK }; },
  '38': (s, d, t) => { const c = 2.92;   // vinkar hej då; klipp: går vidare
    if (s < c) { const k = ARMROR.inUt(s - 0.3, 2.45, 0.4), [f, p] = lev(TILL, t); return { fig: 'fri', x: HX, fp: ARMROR.vinka(f, p, s - 0.3, k), kam: HK }; }
    const g = ga(s - c, S.slut - 176 - W * (d - c), S.slut - 176, d - c); return { ...g, klipp: 1, kam: kam(g.x + 160) }; },
  // 8 gäspar: går långsammare, stannar, gäspar; frågan; en gäspning till
  '39': (s, d, t) => { if (s < 1.3) { const g = ga(s, S.slut - 176, S.slut, 1.3, 0, 1.3); g.fp = [byt(g.fp[0], 'somnig', 0.5 * e(s, 0, 0.9)), g.fp[1]]; return { ...g, tyst: 1, kam: kam(g.x + 160 * (1 - e(s, 0, 1.3))) }; }
    return { fig: 'fri', x: S.slut, fp: gaspFp([blinka(SOMN(mix(0.5, 1, e(s, 1.3, 3.2))), t), P()], gasp(s, 1.35, 2.85).map((v, i) => v + gasp(s, 3.85, 5.3)[i])), kam: kam(S.slut) }; },
  '40': (s, d, t) => ({ fig: 'fri', x: S.slut, fp: gaspFp([blinka(SOMN(1), t), P()], gasp(s, 0.55, 2.35)), kam: kam(S.slut + 60, 0.95) }),
  '41': (s, d, t) => ({ fig: 'fri', x: S.slut, fp: gaspFp([{ ...blinka(SOMN(1), t), armar: NEU }, HANDEN], gasp(s, 1.2, 2.6)), kam: { x: S.slut, y: 490, z: 1.9 } }),   // närbild, handen framför mulen
  '42': (s, d, t) => ({ fig: 'fri', x: S.slut, fp: bl([blinka(SOMN(1), t), P()], [blinka(SOMN(1), t), blandaPose('neutral', 'huka', 1)], e(s, 0.2, 1.5)), kam: kam(S.slut) }),   // sjunker ihop lite
  // 9 sover
  '43': (s, d, t) => ({ fig: 'fri', x: S.slut, y: sovY(t), fp: bl([SOMN(1), blandaPose('neutral', 'huka', 1)], sover(t), e(s, 0, 0.5)), kam: kam(S.slut) }),
  '44': (s, d, t) => ({ fig: 'fri', x: S.slut, y: sovY(t), fp: sover(t), kam: { x: SOVMITT[0], y: SOVMITT[1] - 60, z: 1.2 } }),
  '45': (s, d, t) => { const [f, p] = sover(t), r = puls(s, 0.9, 1.3); return { fig: 'fri', x: S.slut, y: sovY(t), fp: [f, { ...p, oron: [p.oron[0] + 14 * r, p.oron[1] - 4 * r] }], kam: { x: SOVMITT[0], y: SOVMITT[1] - 60, z: 1.2 } }; },   // ett öra rycker
  '46': (s, d, t) => ({ fig: 'fri', x: S.slut, y: sovY(t), fp: sover(t), kam: kam(S.slut) }),
  '47': (s, d, t) => ({ fig: 'fri', x: S.slut, y: sovY(t), fp: sover(t), kam: { x: SOVMITT[0] - 130, y: SOVMITT[1], z: 1.8 } }),
  '48': (s, d, t) => ({ fig: 'fri', x: S.slut, y: sovY(t), fp: sover(t), kam: kHel }),
  '49': (s, d, t) => ({ fig: 'fri', x: S.slut, y: sovY(t), fp: sover(t), kam: arkKam(e(s, 0, 0.9)) }),
  '59': (s, d, t) => ({ fig: 'fri', x: S.slut, y: sovY(t), fp: sover(t), kam: arkKam(1 - e(s, 0.2, 1.9)) }),
};
const radVid = t => { let i = RADER.length - 1; while (RADER[i].t > t + 1e-9) i--; return RADER[i]; };
const lage = t => { const r = radVid(t), fn = A[r.id] || ((s, d, t) => ({ fig: 'fri', x: S.slut, y: sovY(t), fp: sover(t), kam: arkKam(1) })); return { rad: r.id, ...fn(t - r.t, r.d, t) }; };   // rad 50–58: arket

// ---- rita ----
const rit = (g, [f, p], t) => { p = liv(f, p, t); g.ansikte = f; g.pose = p; rita(g, f, p); };
// den sovande älgens mitt i världen (kameran i rad 44, 45 och 47), mätt en gång
FIGURER.setAttribute('transform', PLATS.fri(S.slut, sovY(SOV0 + 8))); rit(FIG.fri, sover(SOV0 + 8), 0);
const SOVMITT = (() => { const k = FIG.fri.querySelector('.kropp').getBoundingClientRect(), p = new DOMPoint(k.x + k.width / 2, k.y + k.height / 2).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; })();
// sandkornen när älgen tippar spaden (posens kast 0–1)
const kornL = k => k > 0 && k < 1 ? Array.from({ length: 8 }, (_, i) => { const a = -0.5 - i * 0.3, r = (40 + 70 * ((i * 0.618) % 1)) * (0.3 + 0.7 * k); return [+(S.sand - 240 + Math.cos(a) * r * 1.2).toFixed(1), +(SANDY - 150 + Math.sin(a) * r + 150 * k * k).toFixed(1), 6 + (i % 3) * 3, +(1 - k * k).toFixed(2)]; }) : [];   // [x, y, r, täckning]
const kornH = L => L.map(([x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E8C77E" stroke="#FFFDF6" stroke-width="2" opacity="${o}"/>`).join(''), korn = k => kornH(kornL(k));
window.bild = t => { const st = lage(t), k = st.kam, B = 960 / k.z; let sc = 1;
  for (const n in FIG) FIG[n].setAttribute('display', n === st.fig ? 'inline' : 'none');
  if (st.fig === 'fri') FIGURER.setAttribute('transform', PLATS.fri(st.x, st.y ?? MARK)); else if (st.fig) FIGURER.setAttribute('transform', PLATS[st.fig]);
  if (st.fig) rit(FIG[st.fig], st.fp, t);
  if (st.fig === 'kana') { sc = K; const [dx, dy, v] = rutschSlinga.flytt(st.T);
    FIG.kana.setAttribute('transform', `translate(${dx} ${dy}) rotate(${v + BAK(st.T)} ${L.start} ${L.golv - L.S * (FIG.kana.pose.golv[0] + L.R)}) translate(${L.start} ${L.golv}) scale(${L.S}) translate(-512 ${-FOTTER})`); }
  gungRita(st.fig === 'gunga' ? st.vn : 0);
  const bak = st.fig !== 'kana'; if (bak !== rannaBak) { (bak ? $('#rannabak') : $('#forgrund')).prepend(RANNA); rannaBak = bak; }   // rännan framför älgen bara när den åker
  $('#markapple').setAttribute('display', t < T0('07') ? 'inline' : 'none');   // sedan ligger äpplet i äppel-älgens egen bild
  $('#korn').innerHTML = st.fig === 'spade' ? korn(st.fp[1].kast) : '';
  for (const b of BITAR) { const x = +b.dataset.x; b.setAttribute('display', x + 1920 > k.x - B - 60 && x < k.x + B + 60 ? 'inline' : 'none'); }
  svg.setAttribute('viewBox', `${(k.x - B).toFixed(2)} ${(k.y - 540 / k.z).toFixed(2)} ${(2 * B).toFixed(2)} ${(1080 / k.z).toFixed(2)}`); boil(t, k.z * sc);
  return { kam: k, nyckel: `${st.rad}|${st.fig}|${st.klipp || 0}`, arkDy: k.ark != null ? (1 - k.ark) * UPP * k.z : 0 }; };

// ---- effekterna ---- [fil under assets/ljud/effekter/ utan .m4a, filmens s, vol, langd]
// LJ ersätter radens lista där ljudet ska ligga på rörelsen (s in i raden). Övriga rader behåller animatikens, utom stegen och hoppen:
// de räknas ur rörelsen (ett steg varje gång en klöv sätts ner, hopp och landning när älgen lämnar och når marken).
const POP = (o, v = 0.32) => ['pop/pop-2', o, v];
const LJ = { '01': [['brum-glad/brum-glad-2', 5.05, 0.3]], '06s': [['brum-glad/brum-glad-4', 0.3, 0.3]],
  '07': [['bett-saftigt/bett-saftigt-1', 3.8, 0.35], ['mums/mums-6', 4.6, 0.3]], '09': [['bett-saftigt/bett-saftigt-2', 0.35, 0.35], ['mums/mums-5', 1.7, 0.25]],
  '10': [['bett-saftigt/bett-saftigt-1', 1.4, 0.35], ['mums/mums-7', 2.35, 0.28]], '10s': [['brum-gullig/brum-gullig-4', 0.3, 0.32]],
  '11': [['tra-knarr/tra-knarr-1', 0.7, 0.18], ['tra-knarr/tra-knarr-2', 2.2, 0.18]], '14': [POP(0.42), ['tra-knarr/tra-knarr-1', 0.5, 0.18]], '15': [['tra-knarr/tra-knarr-2', 0.8, 0.2]],
  '16': [['tra-knarr/tra-knarr-2', 0.5, 0.18], ['brum-gullig/brum-gullig-2b', 2.7, 0.3]], '17': [['wiii/wiii-1', 1.05, 0.3], ['landa-mjuk/landa-mjuk-2', 3.45, 0.3]],
  '20': [['hopp-mjuk/hopp-mjuk-2', 0.5, 0.26], ['landa-mjuk/landa-mjuk-3', 1.1, 0.26]], '21': [['wiii/wiii-2', 0.45, 0.28], ['landa-mjuk/landa-mjuk-4', 2.85, 0.3]],
  '21s': [['hopp-mjuk/hopp-mjuk-2', 0.5, 0.26], ['landa-mjuk/landa-mjuk-3', 1.1, 0.26], ['brum-glad/brum-glad-2', 2.1, 0.3]],
  '25s': [['brum-fniss/brum-fniss-1', 0.2, 0.28], ['sand/sand-1', 2.4, 0.25]], '27': [['grav/grav-1', 0.1, 0.25], ['sand/sand-2', 2.1, 0.28]], '32': [['grav/grav-1', 0.5, 0.25], ['sand/sand-2', 2.3, 0.25]], '33': [['grav/grav-1', 0.5, 0.22], ['sand/sand-4', 2.25, 0.25]],
  '39': [['gaspning/gaspning-2', 1.35, 0.3], ['gaspning/gaspning-2', 3.85, 0.28]], '41': [['gaspning/gaspning-2', 1.2, 0.22]], '43': [['lagga-sig/lagga-sig-1', 1.9, 0.2]] };
window.EFFEKTER = () => { const ut = [];
  for (const r of RADER) for (const [f, o, v, x] of LJ[r.id] || r.ljud.filter(l => !/^(steg|hopp-mjuk|landa-mjuk)\//.test(l[0]) || !A[r.id])) ut.push([f, r.t + o, v, x?.langd]);
  let fr = {}, nh = 0;
  for (let t = 0; t < LANGD; t += 1 / 60) { const st = lage(t), luft = !!st.hopp && -st.fp[1].lyft > 15, samma = fr.rad === st.rad && fr.fig === st.fig && (fr.klipp || 0) === (st.klipp || 0);
    if (st.n != null && samma && fr.n != null && st.amp > 0.35 && Math.floor(st.n) > Math.floor(fr.n)) ut.push([`steg/steg-${1 + Math.floor(st.n) % 4}`, t, st.tyst ? 0.2 : 0.22]);
    if (samma && luft && !fr.luft) ut.push([`hopp-mjuk/hopp-mjuk-${1 + nh % 6}`, t, 0.3]);
    if (samma && !luft && fr.luft) ut.push([`landa-mjuk/landa-mjuk-${1 + nh++ % 6}`, t, 0.28]);
    fr = { ...st, luft }; }
  return ut; };
window.lage = lage;
// det fframes behöver för en bildruta (../../fframes/exportera.mjs): kameran, vilken älg som syns, dess ansikte och pose som de ritades, och det som rör sig i världen
window.data = t => { const u = window.bild(t), st = lage(t), g = st.fig ? FIG[st.fig] : null;
  return { kam: u.kam, ark: u.arkDy, nyckel: u.nyckel, fig: st.fig || null, f: g && g.ansikte, p: g && g.pose, plats: g && FIGURER.getAttribute('transform'), tr: g && g.getAttribute('transform'),
    gunga: ['.rep-l', '.rep-r', '.sits'].map(q => $(q).getAttribute('transform')), rannaBak, apple: t < T0('07'), korn: st.fig === 'spade' ? kornL(st.fp[1].kast) : [], boil: [+$('#boilskala').getAttribute('scale'), +$('#brus').getAttribute('seed')] }; };
// världens fasta delar, för fframes: marklinjens bitar (x och banorna), sakernas platser och mått
const ruta = q => ['x', 'y', 'width', 'height'].map(k => +$(q).getAttribute(k));
window.VARLD = { mark: BITAR.map(b => ({ x: +b.dataset.x, d: [...b.querySelectorAll('path')].map(p => p.getAttribute('d')) })), kana: PLATS.kana, gunga: PLATS.gunga, gpl: GPL,
  halva: `translate(${L.x + L.bredd * L.K} ${L.golv - L.fot * L.K}) scale(${-L.K} ${L.K})`, w: L.w, apple: ruta('#markapple'), lada: ruta('#lada'), kudde: ruta('#kudde') };
}
