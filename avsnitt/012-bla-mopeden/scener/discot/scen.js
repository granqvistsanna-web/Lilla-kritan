// 012 Blå sången, scen discot (09a–11b, sångtid 96–138,03). Orden: ../../rader.txt, mätt med whisper 2026-12-01.
const S0 = 96, SLUT = 138.03, D = '../../storyboard-v2/lager/', DX = { tilda: 430, rav: 960, pim: 1490 }, GOLV = 985;
window.DURATION = SLUT - S0; window.SANG = [S0, SLUT]; window.LJUD = [[111.95], [113.95], [115.95], [118.5]].map(([t]) => ({ fil: 'assets/ljud/effekter/plupp/plupp-2.m4a', t: t - S0, vol: 0.3, langd: 1 })).concat([{ fil: 'assets/ljud/effekter/tuta-tut/tuta-tut-1.m4a', t: 130.0 - S0, vol: 0.3, langd: 1.6 }]);
document.querySelector('defs').insertAdjacentHTML('beforeend', `<linearGradient id="kagla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="flack"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`);
$('platta').innerHTML = `<image href="${D}disco-bla.png" width="1920" height="1080"/>`;
$('ljus').innerHTML = `<g id="kaglor"></g><path d="M960 -40V60" stroke="#fff" stroke-width="5"/><image href="${D}discokula-bla.png" x="875" y="-8" width="170" height="222"/><g id="glimt"></g>`;
const tag = byggTag(grupp($('tag'), '', 'tagbild'), 0);
let F;
const KL = [96, 97.4, 99.6, 101.5, 103.7, 105.2, 106.8, 108.95, 111.8, 117.3, 119.0, 123.0, 125.9, 129.7, 134.0], ID = ['09a', '09b', '09c', '09d', '09e', '09f', '09g', '09h', '10a', '10d', '10e', '10f', '10g', '11a', '11b'];
const MARK = [[111.95, 'f'], [113.95, 's'], [115.95, 'b'], [118.5, 't']], PL = [[494, 178], [716, 134], [1204, 134], [1426, 178]];
const SAK = { f: r => fagel(4, r * .52, r * 1.35, { t: 0 }), s: r => strumpa(0, 0, r * 1.15, 8), b: r => [[-.32, .24], [.32, .24], [0, -.26]].map(([a, b]) => bar(a * r, b * r, r * .31)).join(''),
  t: r => `<g transform="scale(${r / 110})"><path d="M-46 -62H46V24A46 46 0 0 1 -46 24Z" fill="#3E7BDE" stroke="#fff" stroke-width="14" paint-order="stroke" stroke-linejoin="round"/><path d="M0 -50V22" stroke="#27529e" stroke-width="7" stroke-linecap="round"/></g>` };
const marke = (x, y, r, u, inne) => `<g transform="translate(${f1(x)} ${f1(y + u.dy * r / 80)}) rotate(${f1(u.rot)}) translate(0 ${f1(r)}) scale(${f1(u.sx)} ${f1(u.sy)}) translate(0 ${f1(-r)})"><circle r="${f1(r + 3 + r * .06)}" fill="#fff" filter="url(#vax)"/><circle r="${f1(r - r * .04)}" fill="#E3EEFD"/>${inne}</g>`;
const ST = 'fill="none" stroke="#24509e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"';
const TECK = { not: `<g ${ST}><path d="M-30 30V-34L34 -46V18"/></g><ellipse cx="-44" cy="32" rx="17" ry="13" fill="#24509e"/><ellipse cx="20" cy="20" rx="17" ry="13" fill="#24509e"/>`, rulla: `<g ${ST}><path d="M-40 4A42 42 0 0 1 34 -26M40 -4A42 42 0 0 1 -34 26M34 -50V-24H8M-34 50V24H-8"/></g>`,
  gom: `<g ${ST}><path d="M-54 -4Q-32 22 -10 -4M10 -4Q32 22 54 -4M-48 12l-8 12M-32 18v13M32 18v13M48 12l8 12"/></g>`, hopp: `<g ${ST}><path d="M-46 36Q0 -84 46 36" stroke-dasharray="2 20"/><path d="M-60 48H-30M30 48H60"/></g><circle cx="0" cy="-26" r="15" fill="#24509e"/>` };
const TID = [[96.4, 'not'], [97.4, 'rulla'], [99.6, 'gom'], [101.5, 'hopp'], [103.7, 'not'], [105.2, 'rulla'], [106.8, 'gom'], [108.95, 'hopp'], [111.7, null]];
const stj = (s, t0, pts) => pts.map(([x, y, r], i) => stjarna(x, y, 30 * r * markePoppa(s - t0 - i * 0.06, 0.9))).join('');
const vrid = s => -1 + 2 * ((Math.sin(s * 0.45) + 1) / 2);
function ljus(s) {
  $('kaglor').innerHTML = [-62, -36, -12, 12, 36, 62].map((a, i) => `<path d="M-14 0L14 0L190 1150L-190 1150Z" fill="url(#kagla)" transform="translate(960 128) rotate(${f1(a + 8 * Math.sin(2 * Math.PI * s / 14 + i * 1.7))})"/>`).join('')
    + [[250, 320, 130, 13], [1520, 240, 150, 16], [620, 930, 220, 11], [1330, 960, 240, 14]].map(([x, y, r, p], i) => `<circle cx="${f1(x + 160 * Math.sin(2 * Math.PI * s / p + i * 2))}" cy="${f1(y + 40 * Math.cos(2 * Math.PI * s / p + i))}" r="${r}" fill="url(#flack)"/>`).join('');
  $('glimt').innerHTML = [[925, 100, 0], [985, 140, 0.35], [1000, 95, 0.7]].map(([x, y, f]) => { const k = ((s / 1.0 + f) % 1), r = 16 * Math.sin(Math.PI * k) ** 2; return `<path d="M${x} ${y - r}L${x + r * .25} ${y - r * .25}L${x + r} ${y}L${x + r * .25} ${y + r * .25}L${x} ${y + r}L${x - r * .25} ${y + r * .25}L${x - r} ${y}L${x - r * .25} ${y - r * .25}Z" fill="#fff" opacity=".9"/>`; }).join('');
}
// rulla armar: klapp-kopiorna framför magen, tassarna går runt varandra, ett varv per slag
const rulla = (s, k = 1) => { const v = 2 * Math.PI * s / BEAT / 2; return { fram: [1, 1], hand: 1, armar: [-137 + 15 * Math.sin(v), -137 - 15 * Math.sin(v)], klapp: 106 + 10 * Math.cos(v), armY: -24 }; };
const hopp = (s, ts, h) => { let q = { lyft: 0, strack: 0, bred: 0 }; for (const t of ts) { const l = bump(t - 0.06, t + 0.4, s), n = Math.max(bump(t - 0.28, t - 0.04, s), bump(t + 0.38, t + 0.58, s)); q.lyft -= h * l; q.strack += 0.03 * l - 0.06 * n; q.bred += 0.04 * n; } return q; };
const fig = (n, s, f, p, x = DX[n], y = GOLV, k = 0.68, l = dans(s)) => { const q = F[n]; q.vis(true); q.stall(x, y, k); q.rita(s, f, pos(q.L, p, l)); };
const U = (n, a, b, k) => ans(F[n].L, a, b, k);
const AL = ['tilda', 'pim', 'rav'];
// munnen öppnas på slaget (0,72)
const sjung = (n, s, a = 'glad') => U(n, a, 'jatteglad', 0.25 + 0.75 * Math.pow(Math.abs(Math.cos(Math.PI * s / (2 * BEAT))), 2) > 0.6 ? 1 : 0);
const tittut = (s, ts) => Math.max(...ts.map(([a, b]) => puls(a - 0.04, a + 0.22, b, b + 0.28, s)));   // 1 = uppe
const nara = (n, s, upp, x, k, dy, ner) => fig(n, s, U(n, 'fnissig', 'jatteglad', 1.4 * upp), { armar: [8 + 92 * upp, 8 + 92 * upp], strack: 0.03 * bump(0.5, 1, upp) }, x, lerp(ner, dy, upp), k, dans(s, 0.3));

const SPEL = {
  '09a': s => { for (const n of AL) { const h = puls(96.7, 97, 97.3, 97.6, s); fig(n, s, U(n, 'glad', 'jatteglad', del(96.6, 96.9, s)), { armar: [8 + 92 * h, 8 + 92 * h] }); } kamera(1, 960, 540); },
  '09b': s => { fig('rav', s, U('rav', 'glad', 'jatteglad', 1), rulla(s), 960, 1015, 0.88, dans(s, 0.6)); kamera(1, 960, 540); $('over').innerHTML += stj(s, 97.6, [[480, 480, .9], [1430, 420, 1], [1560, 720, .7], [370, 760, .7]]) + stj(s, 98.7, [[560, 360, .8], [1480, 600, .8]]); },
  '09c': s => { const upp = tittut(s, [[96, 99.85], [100.95, 110]]); nara('tilda', s, upp, 960, 1.15, 1180, 1580); kamera(1.15, 960, 605); $('over').innerHTML += stj(s, 101.0, [[440, 420, 1], [1450, 380, 1], [380, 700, .7]]); },
  '09d': s => { const ts = [101.65, 102.15, 102.8, 103.3], h = hopp(s, ts, 190); fig('pim', s, U('pim', 'glad', 'jatteglad', 1), { ...h, armar: [8 + 92 * Math.min(1, -h.lyft / 100), 8 + 92 * Math.min(1, -h.lyft / 100)] }, 960, 1015, 0.84, dans(s, 0.2)); kamera(1, 960, 540); $('over').innerHTML += ts.map((t, i) => stj(s, t + 0.2, i % 2 ? [[520, 420, .9], [1400, 480, .9]] : [[430, 640, .9], [1500, 660, .9]])).join(''); },
  '09e': s => { for (const n of AL) fig(n, s, sjung(n, s), { armar: [20 + 14 * Math.sin(Math.PI * s), 20 - 14 * Math.sin(Math.PI * s)] }); kamera(1, 960, 540); },
  '09f': s => { for (const n of AL) fig(n, s, U(n, 'glad', 'jatteglad', 1), rulla(s)); kamera(1, 960, 540); },
  '09g': s => { const upp = tittut(s, [[96, 107.0], [108.2, 120]]); for (const n of AL) nara(n, s, upp, DX[n], 0.92, 1230, 1480); kamera(1.25, 960, 648); },
  '09h': s => { const h = hopp(s, [109.15, 109.8, 110.45, 111.1], 100); for (const n of AL) fig(n, s, U(n, 'glad', 'jatteglad', 1), { ...h, armar: [8 + 92 * Math.min(1, -h.lyft / 60), 8 + 92 * Math.min(1, -h.lyft / 60)] }, DX[n], GOLV, 0.68, dans(s, 0.25)); kamera(1, 960, 540); },
  '10a': s => { for (const n of AL) { const y = 1330, gl = Math.max(...MARK.slice(0, 3).map(([t]) => puls(t + 0.5, t + 0.7, t + 1.3, t + 1.5, s))); fig(n, s, U(n, 'nyfiken', 'jatteglad', gl), { upp: 0.9 * (1 - 0.5 * gl) }, DX[n], y, 0.68, dans(s, 0.5)); } kamera(1, 960, 540); },
  '10d': s => { const t = puls(117.5, 117.75, 118.6, 118.9, s); fig('rav', s, { ...U('rav', 'glad', 'jatteglad', 1), ...TUNGA(t) }, {}, 960, 1250, 1.15, dans(s, 0.3)); kamera(1, 960, 540); $('over').innerHTML += stj(s, 117.7, [[480, 480, .9], [1430, 420, 1]]); },
  '10e': s => { const h = hopp(s, [119.2, 120.05, 120.85, 121.95, 122.4], 70); for (const n of AL) fig(n, s, U(n, 'glad', 'jatteglad', 1), { ...h, armar: [100, 100] }, DX[n], GOLV, 0.68, dans(s, 0.4)); kamera(1, 960, 540); },
  '10f': s => { const upp = tittut(s, [[123.28, 123.65], [124.05, 124.9], [125.5, 130]]); for (const n of AL) nara(n, s, upp, DX[n], 0.92, 1230, 1480); kamera(1.25, 960, 648); },
  '10g': s => { const ner = tittut(s, [[96, 126.0], [126.4, 127.4], [128.0, 140]]), v = del(128.8, 129.2, s); for (const n of AL) fig(n, s, U(n, 'glad', 'jatteglad', ner), { armar: [8 + 92 * ner * (1 - v), 8 + 92 * ner * (1 - v)], strack: -0.11 * (1 - ner), bred: 0.07 * (1 - ner), rikt: -0.8 * v }, DX[n], GOLV, 0.68, dans(s, 0.6)); kamera(1, 960, 540); },
  '11a': s => hejda(s), '11b': s => hejda(s),
};
function hejda(s) {                // räven kör in från vänster bakom tvättbjörnen, stannar mitt i bild; de andra vinkar 0,25 s isär
  const k = kl((s - 129.6) / 2.6), x = lerp(-620, 0, 1 - Math.pow(1 - k, 2.2)), hand = (t0, f) => puls(t0, t0 + 0.35, 136.6, 137, s) * (84 + 12 * Math.sin(2 * Math.PI * (s - t0) / 0.6));
  $('tagbild').setAttribute('transform', 'translate(555 -425) scale(1.6)'); $('tagbild').style.display = ''; stallTag(tag, x, s, 1 - k, 0);
  F.kor.vis(true); F.kor.stall(438, 631, FS); F.kor.rita(s, ans(F.kor.L, 'glad', 'jatteglad', del(130.4, 130.8, s)), pos(F.kor.L, { armar: [8, 8 + hand(132.0)] }, liv(s, 0.8)), false);
  F.rav.vis(false);
  fig('tilda', s, U('tilda', 'glad', 'jatteglad', del(130.6, 131, s)), { armar: [8, 8 + hand(130.2)], rikt: 0.5 * del(130, 131, s) }, 330, 1000, 0.58, dans(s, 0.5));
  fig('pim', s, U('pim', 'glad', 'jatteglad', del(130.8, 131.2, s)), { armar: [8 + hand(130.45), 8], rikt: -0.6 * del(129.7, 130.3, s) }, 1690, 1000, 0.58, dans(s, 0.5));
  const z = s < 134 ? 0 : 1; if (z) { F.tilda.vis(false); F.pim.vis(false); } kamera(z ? 2.1 : 1, z ? 975 : 960, z ? 600 : 540);
}
window.seek = t => {
  const s = Math.min(S0 + t, SLUT), i = KL.findLastIndex(k => k <= s), id = ID[Math.max(0, i)];
  $('over').innerHTML = ''; for (const f of Object.values(F)) f.vis(false); $('tagbild').style.display = 'none';
  ljus(s); SPEL[id](s);
  // danstecknet: slås upp på sin rad
  const q = TID.findLast(k => k[0] <= s + 0.1); let h = '';
  if (q && q[1]) h += marke(1735, 148, 96, markeSlag(s - q[0] - 0.1), `<g transform="scale(1.15)">${TECK[q[1]]}</g>`);
  // samlingen: stort på ordet, flyger till bågen efter 1,2 s
  if (s > 111.5) MARK.forEach(([t0, n], k) => { const u = s - t0; if (u < -0.18 || id === '11b') return; const g = n === 't' ? 1 : sm((u - 1.15) / 0.55), x = lerp(960, PL[k][0], g), y = lerp(470, PL[k][1], g) - 60 * Math.sin(Math.PI * g) * (n === 't' ? 0 : 1), r = lerp(205, 84, g), sl = markeSlag(n === 't' ? u : Math.min(u, 1.1));
    h += marke(x, y, r, { ...sl, rot: sl.rot + (u > 0 ? 1.5 * Math.sin(1.9 * s + k) : 0) }, SAK[n](r)); if (n !== 't') h += stj(s, t0, [[690, 350, .9], [1240, 330, .8], [1260, 600, .7]]); });
  if (id === '10e' || id === '10g') h += stj(s, 119.2, [[300, 360, .9], [700, 300, .7], [1210, 290, .8], [1640, 350, .9]]) + stj(s, 122.0, [[240, 420, .9], [1700, 420, .9]]);
  $('over').innerHTML += h + moln(1 - del(96.0, 96.75, s));
  if (s > 134.6) { const k = del(135.2, 137.6, s), rx = lerp(1350, 0, Math.pow(k, 0.75)), ry = rx * 0.9; $('over').innerHTML += `<path fill-rule="evenodd" d="M-60 -60H1980V1140H-60Z M${f1(960 - rx)} 540a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(2 * rx)} 0a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(-2 * rx)} 0Z" fill="#17376f" filter="url(#vax)"/>`; }
  boil(s); window.kant?.uppdatera();
};
window.ready = (async () => { await laddaRiggar(); F = { kor: ny('rav', tag.v[0].inne) }; for (const n of AL) F[n] = ny(n, $('fig')); await bilderKlara(); window.seek(0); return true; })();
