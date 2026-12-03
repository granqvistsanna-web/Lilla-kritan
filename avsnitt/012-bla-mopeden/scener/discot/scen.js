// 012 Blå sången, scen discot (09a–11b, sångtid 88,9–117,4, nya sången 2026-12-01). Orden: ../../rader.txt.
const S0 = 88.9, SLUT = 117.4, D = '../../storyboard-v2/lager/', DX = { tilda: 400, rav: 960, pim: 1520 }, GOLV = 985;
window.DURATION = SLUT - S0; window.SANG = [S0, SLUT]; window.LJUD = [[112.2], [113.3], [114.3], [115.6]].map(([t]) => ({ fil: 'assets/ljud/effekter/plupp/plupp-2.m4a', t: t - S0, vol: 0.3, langd: 1 }));
document.querySelector('defs').insertAdjacentHTML('beforeend', `<linearGradient id="kagla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="flack"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`);
$('platta').innerHTML = `<image href="${D}disco-bla.png" width="1920" height="1080"/>`;
$('ljus').innerHTML = `<g id="kaglor"></g><path d="M960 -40V60" stroke="#fff" stroke-width="5"/><image href="${D}discokula-bla.png" x="875" y="-8" width="170" height="222"/><g id="glimt"></g>`;
const tag = byggTag(grupp($('tag'), '', 'tagbild'), 0);
let F;
const KL = [88.9, 91.9, 94.0, 96.1, 101.2, 102.7, 105.2, 110.2, 111.9, 115.1, 116.35], ID = ['09a', '09b', '09c', '09d', '09e', '09f', '09g', '09h', '10a', '10d', '10e'];
const MARK = [[112.2, 'f'], [113.3, 's'], [114.3, 'b'], [115.6, 't']], PL = [[494, 178], [716, 134], [1204, 134], [1426, 178]];
const SAK = { f: r => fagel(4, r * .52, r * 1.35, { t: 0 }), s: r => strumpa(-r * .38, -r * .04, r * 1.02, 0) + strumpa(r * .3, r * .06, r * 1.02, 6, 1), b: r => [[-.32, .24], [.32, .24], [0, -.26]].map(([a, b]) => bar(a * r, b * r, r * .31)).join(''),
  t: r => `<g transform="scale(${r / 110})"><path d="M-46 -62H46V24A46 46 0 0 1 -46 24Z" fill="#3E7BDE" stroke="#fff" stroke-width="14" paint-order="stroke" stroke-linejoin="round"/><path d="M0 -50V22" stroke="#27529e" stroke-width="7" stroke-linecap="round"/></g>` };
const marke = (x, y, r, u, inne) => `<g transform="translate(${f1(x)} ${f1(y + u.dy * r / 80)}) rotate(${f1(u.rot)}) translate(0 ${f1(r)}) scale(${f1(u.sx)} ${f1(u.sy)}) translate(0 ${f1(-r)})"><circle r="${f1(r + 3 + r * .06)}" fill="#fff" filter="url(#vax)"/><circle r="${f1(r - r * .04)}" fill="#E3EEFD"/>${inne}</g>`;
// Danshjälpen uppe till höger: Röda sångens rörelsesymboler (013), bruna tassar på ljusblå platta, i takt med orden (Sanna 2026-12-01: "dance helper should be symbols like red song").
const MX = 1735, MY = 150, MR = 104, BRUN = '#8A5A3B';
const tass = (x, y, rx, ry, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})"><ellipse rx="${rx}" ry="${ry}" fill="${BRUN}" stroke="#fff" stroke-width="5"/><ellipse cy="${f1(ry * 0.25)}" rx="${f1(rx * 0.45)}" ry="${f1(ry * 0.32)}" fill="#E9B9A4"/>${[-0.5, 0, 0.5].map(k => `<circle cx="${f1(k * rx * 0.9)}" cy="${f1(-ry * 0.42 + Math.abs(k) * ry * 0.12)}" r="${f1(rx * 0.17)}" fill="#E9B9A4"/>`).join('')}</g>`;
function motiv(typ, s, q) {
  const n = Math.floor(SLAGNR(s)), p = SLAGNR(s) - n;
  if (typ === 'klapp') { const ihop = Math.max(...KLAPPORD.map(t => bump(t - 0.2, t + 0.2, s))), g = 8 + 26 * (1 - ihop); return tass(-g - 14, 0, 20, 30, 12) + tass(g + 14, 0, 20, 30, -12); }
  if (typ === 'stampa') { const j = Math.max(0, STTID.findIndex(t => t > s)), l = STTID[j] > s ? Math.sin(Math.PI / 2 * kl((s - STTID[j] + 0.28) / 0.28)) * (s > STTID[j] - 0.05 ? (STTID[j] - s) / 0.05 : 1) : 0, x = 16 * STV[STTID[j] > s ? j : 3];
    return `<path d="M-46 36H46" stroke="${BRUN}" stroke-width="7" stroke-linecap="round"/>${tass(x, 18 - 34 * l, 26, 17, x * l * 0.6)}`; }
  if (typ === 'vinka') return `<g transform="rotate(${f1(28 * Math.sin(2 * Math.PI * (s - 102.8) / 0.62))} 0 40)"><path d="M0 44V0" stroke="${BRUN}" stroke-width="20" stroke-linecap="round"/>${tass(0, -18, 27, 29)}</g>`;
  if (typ === 'hopp') { const ts = s < 104 ? HOPP1 : HOPP2, j = ts.findIndex(t => s < t + 0.4), i = j < 0 ? 2 : j, u = sm((s - ts[i] + 0.06) / 0.46), f = i % 2 ? 1 - u : u, x = lerp(-48, 48, f), y = 30 - 248 * f * (1 - f);
    return Array.from({ length: 9 }, (_, k) => { const g = k / 8; return `<circle cx="${f1(lerp(-48, 48, g))}" cy="${f1(30 - 248 * g * (1 - g))}" r="4.5" fill="#6E8FC4"/>`; }).join('') + `<path d="M-62 40H-34M34 40H62" stroke="${BRUN}" stroke-width="6" stroke-linecap="round"/><circle cx="${f1(x)}" cy="${f1(y - 12)}" r="13" fill="#2F6FD6" stroke="#fff" stroke-width="4"/>`; }
  // gömma: två ögon bakom tassarna, som åker isär på "Tittut!"
  const upp = Math.max(tittut(s, [[0, q[0] + 0.5], [s < 104 ? 100.55 : 109.55, 120]]), 0.8 * (s < 104 ? puls(98, 98.25, 98.6, 98.9, s) : puls(107, 107.25, 108.5, 108.8, s)));   // kikar fram när djuren kikar
  return [-1, 1].map(d => `<circle cx="${d * 24}" cy="-4" r="12" fill="#3A2A22"/><circle cx="${d * 24 + 4}" cy="-9" r="4" fill="#fff"/>`).join('') + [-1, 1].map(d => tass(d * lerp(23, 54, upp), lerp(-2, 18, upp), 19, 25, d * lerp(-6, 16, upp))).join('');
}
function market(s, q) {
  const i = TID.indexOf(q), slut = TID[i + 1][0] - 0.1, u = s - q[0] - 0.1, k = s > slut - 0.2 ? sm((slut - s) / 0.2) : 1, sl = markeSlag(u);
  $('mk').style.display = ''; $('mk').setAttribute('transform', `translate(${MX} ${f1(MY + sl.dy * 0.7)}) rotate(${f1(sl.rot + (k < 1 ? 12 * Math.sin((1 - k) * 9) : 0))}) scale(${f1(k)}) translate(0 ${MR}) scale(${sl.sx.toFixed(3)} ${sl.sy.toFixed(3)}) translate(0 ${-MR})`);
  $('mkex').innerHTML = `<g filter="url(#kritkorn)" transform="scale(1.3)">${motiv(q[1], s, q)}</g>`;
}
const TID = [[91.9, 'klapp'], [94.0, 'stampa'], [96.1, 'gom'], [101.2, 'hopp'], [102.7, 'vinka'], [105.2, 'gom'], [110.2, 'hopp'], [111.8, null]];
const stj = (s, t0, pts) => pts.map(([x, y, r], i) => stjarna(x, y, 30 * r * markePoppa(s - t0 - i * 0.06, 0.9))).join('');
const vrid = s => -1 + 2 * ((Math.sin(s * 0.45) + 1) / 2);
function ljus(s) {
  $('kaglor').innerHTML = [-62, -36, -12, 12, 36, 62].map((a, i) => `<path d="M-14 0L14 0L190 1150L-190 1150Z" fill="url(#kagla)" transform="translate(960 128) rotate(${f1(a + 8 * Math.sin(2 * Math.PI * s / 14 + i * 1.7))})"/>`).join('')
    + [[250, 320, 130, 13], [1520, 240, 150, 16], [620, 930, 220, 11], [1330, 960, 240, 14]].map(([x, y, r, p], i) => `<circle cx="${f1(x + 160 * Math.sin(2 * Math.PI * s / p + i * 2))}" cy="${f1(y + 40 * Math.cos(2 * Math.PI * s / p + i))}" r="${r}" fill="url(#flack)"/>`).join('');
  $('glimt').innerHTML = [[925, 100, 0], [985, 140, 0.35], [1000, 95, 0.7]].map(([x, y, f]) => { const k = ((s / 1.0 + f) % 1), r = 16 * Math.sin(Math.PI * k) ** 2; return `<path d="M${x} ${y - r}L${x + r * .25} ${y - r * .25}L${x + r} ${y}L${x + r * .25} ${y + r * .25}L${x} ${y + r}L${x - r * .25} ${y + r * .25}L${x - r} ${y}L${x - r * .25} ${y - r * .25}Z" fill="#fff" opacity=".9"/>`; }).join('');
}
const hopp = (s, ts, h) => { let q = { lyft: 0, strack: 0, bred: 0 }; for (const t of ts) { const l = bump(t - 0.06, t + 0.4, s), n = Math.max(bump(t - 0.28, t - 0.04, s), bump(t + 0.38, t + 0.58, s)); q.lyft -= h * l; q.strack += 0.03 * l - 0.06 * n; q.bred += 0.04 * n; } return q; };
const fig = (n, s, f, p, x = DX[n], y = GOLV, k = 0.68, l = dans(s)) => { const q = F[n]; q.vis(true); q.stall(x, y, k); q.rita(s, f, pos(q.L, p, l)); };
const U = (n, a, b, k) => ans(F[n].L, a, b, k);
const AL = ['tilda', 'pim', 'rav'];
const tittut = (s, ts) => Math.max(...ts.map(([a, b]) => puls(a - 0.04, a + 0.22, b, b + 0.28, s)));   // 1 = uppe
// medan de gömmer sig: kikar upp med öppna ögon (ki = [från, till]), sjunker igen och fnissar i takt
const nara = (n, s, upp, x, k, dy, ner, ki) => { const kik = puls(ki[0], ki[0] + 0.3, ki[1], ki[1] + 0.35, s), fn = (1 - upp) * Math.max(...[0.5, 1.06, 1.62].map(d => bump(ki[1] + d, ki[1] + d + 0.36, s)));
  fig(n, s, kik > 0.02 ? U(n, 'glad', 'nyfiken', kik) : U(n, 'glad', 'jatteglad', 1.4 * upp), { armar: [8 + 92 * upp, 8 + 92 * upp], strack: 0.03 * bump(0.5, 1, upp) + 0.02 * fn, rikt: 0.5 * kik * Math.sin(Math.PI * (s - ki[0]) / (ki[1] - ki[0] + 0.3) * 1.5) }, x, lerp(ner, dy, upp) - (90 * kik + 16 * fn) * k, k, dans(s, 0.3 + 0.35 * (1 - upp))); };

// Dansen (Sanna 2026-12-01 "more fluid character dances", receptet i lk-figur 3c som i 006): alla tre i en enda helbild hela tiden. Tyngden landar på slaget,
// andra foten lyfts, armar, huvud och svans kommer lite efter (riggens dansa). Klapp, stampa, hoppa och vinka läggs ovanpå gunget och glider in över 0,4 s.
const SLAGNR = s => (s - TAKT0) / BEAT, FORS = { tilda: -0.05, rav: 0, pim: 0.05 };
function steg(L, s, amp = 1, hurra = 0) {
  const x = SLAGNR(s), g = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)), ner = (1 + Math.cos(2 * Math.PI * x)) / 2, p = L.ROR.dansa(1 + (((x / 2 + 0.25) % 1) + 1) % 1)[1];
  const e = Math.cos(Math.PI * (x - 0.22)), ee = Math.cos(Math.PI * (x - 0.4));
  return { ...L.POSE0, ...p, x: 34 * amp * g, luta: 4 * amp * g, boj: (p.boj || 0) * amp, lyft: -15 * amp * (1 - ner), strack: -0.028 * amp * ner + 0.008 * amp * (1 - ner), bred: 0.018 * amp * ner, rikt: 0.09 * amp * e, svans: 7 * amp * ee,
    armar: [0, 1].map(i => lerp(8 + 9 * amp * (1 + ee * (i ? -1 : 1)) / 2, 100 + 7 * e * (i ? -1 : 1), hurra)), ben: (p.ben || [0, 0]).map(v => v * amp), benY: [-28 * amp * Math.max(0, g), -28 * amp * Math.max(0, -g)] };
}
// klappar: riggens klapp (armarna in från kanterna, händerna möts) med tiden omräknad så att händerna möts på orden; gunget fortsätter under
const KLTID = [[91.5, 0], [91.93, 0.75], [92.1, 1], [92.66, 1.5], [93.25, 2], [93.251, 1.5], [93.55, 2], [93.62, 2.25], [93.9, 3]];
const KLAPPORD = [92.1, 92.66, 93.25, 93.55];
const klappa = (L, s) => { const i = Math.max(0, Math.min(KLTID.length - 2, KLTID.findLastIndex(q => q[0] <= s))), [a, A] = KLTID[i], [b, B] = KLTID[i + 1], kp = L.ROR.klappa(Math.min(2.999, lerp(A, B, kl((s - a) / (b - a)))))[1], q = steg(L, s, 0.75), in_ = kp.fram[0];
  return { ...q, fram: kp.fram, hand: kp.hand, klapp: kp.klapp, armY: kp.armY, gnista: kp.gnista, armar: kp.armar.map((v, j) => v + q.armar[j] * (1 - in_)), strack: q.strack + kp.strack, bred: q.bred + kp.bred, rikt: q.rikt * (1 - in_) }; };
// stampar: tyngden glider över till ena foten, den andra lyfts och sätts ner på ordet, kroppen fjädrar
const STTID = [94.1, 94.9, 95.5, 95.8], STV = [1, -1, 1, -1];
const stampa = (L, s) => { const i1 = STTID.findIndex(t => t > s - 0.02), i = i1 < 0 ? 3 : i1, i0 = Math.max(0, i - 1), v = i === 0 ? STV[0] : lerp(STV[i0], STV[i], del(STTID[i0] + 0.05, STTID[i] - 0.12, s));
  let l = 0, n = 0, lv = [0, 0]; STTID.forEach((t, j) => { const fore = j ? Math.max(STTID[j - 1] + 0.06, t - 0.5) : t - 0.4, h = kl((s - fore) / (t - fore)), u = s > fore && s < t ? Math.sin(Math.PI * Math.pow(h, 1.5)) : 0; l += u; lv[STV[j] > 0 ? 0 : 1] = Math.max(lv[STV[j] > 0 ? 0 : 1], u); n += bump(t - 0.04, t + 0.34, s); });
  const slut = del(95.95, 96.2, s); return { ...L.POSE0, x: 34 * v * (1 - slut), luta: 5 * v * (1 - slut), lyft: -14 * l, strack: 0.018 * l - 0.055 * n, bred: -0.008 * l + 0.036 * n, rikt: 0.06 * v, svans: -8 * v * l, armar: [8 + 10 * lv[0], 8 + 10 * lv[1]], benY: [-52 * lv[0], -52 * lv[1]] }; };
// hoppar: böjer knäna före, armarna upp på vägen upp, mjuk landning med fjädring, gunget är lågt
const hoppa = (L, s, ts, h) => { const g = steg(L, s, 0.3); let up = 0, n = 0, f = 0; for (const t of ts) { up = Math.max(up, bump(t - 0.06, t + 0.4, s)); n = Math.max(n, bump(t - 0.3, t - 0.02, s), bump(t + 0.36, t + 0.6, s)); f = Math.max(f, bump(t + 0.56, t + 0.8, s)); }
  const a = Math.max(...ts.map(t => puls(t - 0.12, t + 0.1, t + 0.3, t + 0.55, s))); return { ...g, x: g.x * (1 - up), luta: g.luta * (1 - up), lyft: -h * up, strack: 0.034 * up - 0.06 * n + 0.012 * f, bred: -0.014 * up + 0.04 * n, benY: [0, 0], armar: [8 + 92 * a, 8 + 92 * a], svans: 10 * up }; };
const vinkar = (L, s, hoger, f) => { const v = puls(102.75 + f, 103.2 + f, 104.8, 105.2, s), i = hoger ? 1 : 0, g = steg(L, s, 0.75), armar = [...g.armar]; armar[i] = lerp(armar[i], 96 + 14 * Math.sin(2 * Math.PI * (s - 102.8 - f) / 0.62), v); return { ...g, armar, luta: g.luta + (hoger ? -1.5 : 1.5) * v }; };
const HOPP1 = [101.4, 101.95, 102.4], HOPP2 = [110.4, 110.95, 111.45], DEL = [88.9, 91.45, 93.85, 96.0, 102.65, 105.1, 111.9, 112.0];
function lage(n, s) { const L = F[n].L, t = s - FORS[n];
  if (s < DEL[1]) return steg(L, t, 1, puls(89.7, 90.2, 91.0, 91.45, s)); if (s < DEL[2]) return klappa(L, s); if (s < DEL[3]) return stampa(L, s); if (s < DEL[4]) return hoppa(L, t, HOPP1, 120); if (s < DEL[5]) return vinkar(L, t, n !== 'tilda', n === 'rav' ? 0 : n === 'pim' ? 0.2 : 0.1);
  if (s < DEL[6]) return hoppa(L, t, HOPP2, 110); return steg(L, t, 0.6); }
function lageMjuk(n, s) { const b = DEL.findLast(d => d > 89 && s >= d && s < d + 0.4), nu = lage(n, s); if (b === undefined) return nu;
  return { ...nu, ...F[n].L.blandaPose(lage(n, b - 0.001), nu, sm((s - b) / 0.4)) }; }
const figD = (n, s, f, p, x = DX[n], y = GOLV, k = 0.68) => { const q = F[n]; q.vis(true); q.stall(x, y, k); q.rita(s, f, { ...q.L.POSE0, ...p }); };
// jätteglad på orden; ögonen är öppna utom en kort stund per åtta slag (blundar i ../varld.js), inte alla på en gång
const min_ = (n, s, extra = 0) => { const c = (((SLAGNR(s) + { tilda: 0, rav: 3, pim: 6 }[n]) % 8) + 8) % 8; return U(n, 'glad', 'jatteglad', Math.max(extra, del(4.6, 5, c) * (1 - del(7.6, 8, c)))); };
const ALLA = (s, extra = 0) => { for (const n of AL) figD(n, s, min_(n, s, extra), lageMjuk(n, s)); kamera(1.02 + 0.02 * Math.sin(2 * Math.PI * (s - 90) / 11), 960, 548); };
const SPEL = {
  '09a': s => ALLA(s, puls(89.7, 90.1, 91.0, 91.4, s)),
  '09b': s => { ALLA(s, 1); $('over').innerHTML += stj(s, 93.25, [[700, 330, .7], [1220, 330, .7]]); },
  '09c': s => { ALLA(s, 1); $('over').innerHTML += stj(s, 95.5, [[240, 900, .8], [1690, 900, .8]]); },
  '09d': s => { const upp = tittut(s, [[96, 96.5], [100.55, 110]]); nara('tilda', s, upp, 960, 1.15, 1180, 1580, [98.0, 98.8]); kamera(lerp(1.12, 1.2, del(96.1, 100.4, s)), 960, lerp(601, 624, del(96.1, 100.4, s))); $('over').innerHTML += stj(s, 100.6, [[440, 420, 1], [1450, 380, 1], [380, 700, .7]]); },
  '09e': s => { ALLA(s, 1); $('over').innerHTML += stj(s, 101.6, [[695, 560, .8], [1225, 560, .8]]); },
  '09f': s => ALLA(s, 1),
  '09g': s => { const upp = tittut(s, [[96, 105.6], [109.55, 120]]); for (const n of AL) nara(n, s, upp, lerp(960, DX[n], 0.94), 0.92, 1230, 1480, { tilda: [107.0, 107.6], rav: [107.6, 108.2], pim: [108.2, 108.8] }[n]); kamera(lerp(1.12, 1.18, del(105.2, 109.4, s)), 960, lerp(602, 618, del(105.2, 109.4, s))); },
  '09h': s => ALLA(s, 1),
  '10a': s => { for (const n of AL) { const gl = Math.max(...MARK.slice(0, 3).map(([t]) => puls(t + 0.2, t + 0.4, t + 0.8, t + 1.0, s))); fig(n, s, U(n, 'nyfiken', 'jatteglad', gl), { upp: 0.9 * (1 - 0.5 * gl) }, DX[n], 1330, 0.68, dans(s - FORS[n], 0.7)); } kamera(1, 960, 540); },
  '10d': s => { const t = puls(115.3, 115.55, 116.3, 116.6, s); fig('rav', s, { ...U('rav', 'glad', 'jatteglad', 1), ...TUNGA(t) }, {}, 960, 1250, 1.15, dans(s, 0.3)); kamera(1, 960, 540); $('over').innerHTML += stj(s, 115.7, [[480, 480, .9], [1430, 420, 1]]); },
  // Oj! alla har blå tunga
  '10e': s => { const t = puls(116.45, 116.7, 117.3, 117.6, s); for (const n of AL) fig(n, s, { ...U(n, 'glad', 'jatteglad', 1), ...TUNGA(t) }, {}, DX[n], 1250, 0.92, dans(s, 0.3)); kamera(1.15, 960, 590); },
};
window.seek = t => {
  const s = NU = Math.min(S0 + t, SLUT), i = KL.findLastIndex(k => k <= s), id = ID[Math.max(0, i)];
  $('over').innerHTML = ''; for (const f of Object.values(F)) f.vis(false); $('tagbild').style.display = 'none';
  ljus(s); SPEL[id](s);
  // danstecknet: slås upp på sin rad
  const q = TID.findLast(k => k[0] <= s + 0.1); let h = '';
  $('mk').style.display = 'none'; if (q && q[1]) market(s, q);
  // samlingen: stort på ordet, flyger till bågen efter 1,2 s
  if (s > 111.5) MARK.forEach(([t0, n], k) => { const u = s - t0; if (u < -0.18) return; const g = n === 't' ? 1 : sm((u - 0.62) / 0.4), x = lerp(960, PL[k][0], g), y = lerp(470, PL[k][1], g) - 60 * Math.sin(Math.PI * g) * (n === 't' ? 0 : 1), r = lerp(205, 84, g), sl = markeSlag(n === 't' ? u : Math.min(u, 0.6));
    h += marke(x, y, r, { ...sl, rot: sl.rot + (u > 0 ? 1.5 * Math.sin(1.9 * s + k) : 0) }, SAK[n](r)); if (n !== 't') h += stj(s, t0, [[690, 350, .9], [1240, 330, .8], [1260, 600, .7]]); });
  $('over').innerHTML += h + moln(Math.max(1 - del(88.9, 89.65, s), del(116.75, 117.4, s)));
  boil(NU); window.kant?.uppdatera();
};
document.querySelector('defs').insertAdjacentHTML('beforeend', `<filter id="kritkorn" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="9" result="v"/><feDisplacementMap in="SourceGraphic" in2="v" scale="5" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -6 2.3" result="p"/><feComposite in="p" in2="d" operator="in" result="pk"/><feMerge><feMergeNode in="d"/><feMergeNode in="pk"/></feMerge></filter>`);
const mk = grupp($('over').parentNode, `<circle cx="5" cy="9" r="${MR}" fill="#17376f" opacity=".28"/><circle r="${MR}" fill="#fff" filter="url(#vax)"/><circle r="${MR - 14}" fill="#E3EEFD"/><g id="mkex"></g>`, 'mk'); $('over').parentNode.insertBefore(mk, $('over'));
window.ready = (async () => { await laddaRiggar(); F = { kor: ny('rav', tag.v[0].inne) }; for (const n of AL) F[n] = ny(n, $('fig')); await bilderKlara(); window.seek(0); return true; })();
