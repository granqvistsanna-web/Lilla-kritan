// Älgens lekar (godkända av Sanna 2026-12-23) för alla figurer i nya stilen: äta ett äpple, gräva, stege och rutschkana, gunga. Kräver rigg-nystil.js före.
//   const K = await v2riggNy('lammet-ludde'), L = riggLek(K)      lägger K.ROR.apple | grava | rutschkana | gunga (t) → [f, p]
//   L.scen('rutschkana') → { bak, fram }     svg för bakom och framför figuren (scenens 1920 × 1080)
//   L.saker('grava', fig)                    lägger äpplet eller spaden i figuren
//   L.rita('gunga', t, fig, rot)             ritar figuren, ställer den på plats och flyttar sakerna i rot (elementet med scenen)
//   L.kamera('rutschkana', t) → [x, y, b, h]  viewBox · L.LANGD.rutschkana  längden i sekunder
// Allt räknas ur figurens egna mått: kroppens ellips (RORELSE.lagga.kropp), HAND, RIGG och FOTTER. Det som inte går att räkna ut står i nystil.json:
//   egna.lek { S figurens skala i rutschkanan, gungB gungans bredd, gungS figurens skala i gungan, armStege högsta armhöjd på stegen, stegeIn händernas väg in mot stolparna, ut hur långt fötterna sticker ut i rännan, apple äpplets tal }
function riggLek(K) {
  const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => mix(v, b[i], k)) : a + (b - a) * k, kl = (a, b, x) => Math.max(a, Math.min(b, x)), mjuk = k => k * k * (3 - 2 * k), GR = Math.PI / 180;
  const puls = (u, a, b) => Math.sin(Math.PI * kl(0, 1, (u - a) / (b - a))), P = o => ({ ...K.POSE0, ...o }), ram = T => (a, b) => mjuk(kl(0, 1, (T - a) / (b - a)));
  const { blanda, blinka, FOTTER, RIGG, HAND, sattaSig, plockaDel, sakFramVag, ataDel, sakBild, sakKod, sakIn } = K, NEUTRAL = K.NEUTRAL, REK = '/assets/rekvisita/', T0 = K.NY.lek || {};
  Object.assign(HAND, { utanpa: true, ...T0.hand });   // saker går framför kroppen hela vägen och göms aldrig
  for (const [n, v] of Object.entries({ jord: 0, kast: 0, hog: 0 })) K.POSE0[n] ??= v;
  const [CX, CY, RX, RY] = K.RORELSE.lagga.kropp, BOTTEN = CY + RY, nr = riggLek.nr = (riggLek.nr || 0) + 1;

  // Benen ut ur kroppens kant i vinkeln v och h (grader från rakt ner): foten sticker alltid ut lika långt, så att den syns
  const sittBen = (v, h, ut = T0.ut || 44) => { const g = [v, h], hoft = g.map((a, i) => { const n = i ? 'r' : 'l', ben = FOTTER - RIGG['leg-' + n][1], r = 1 / Math.hypot(Math.sin(a * GR) / RX, Math.cos(a * GR) / RY) + ut - ben;
      return [CX + (i ? 1 : -1) * r * Math.sin(a * GR) - RIGG['leg-' + n][0], CY + r * Math.cos(a * GR) - RIGG['leg-' + n][1]]; });
    return { ben: g, benX: hoft.map(q => q[0]), benY: hoft.map(q => q[1]) }; };

  // ---- Äpplet: plockar upp det från marken, tar det framför magen, två tuggor ----
  const apple = t => { const T = t % 13.6, o = { fri: [T0.applex || 150, FOTTER, 0], boj: HAND.golv };
    if (T < 2.2) return plockaDel('upp', T, 2.2, o);
    if (T < 3.2) { const v = sakFramVag(T - 2.2), [f] = plockaDel('upp', 2.2, 2.2, o); return [{ ...f, titt: mix(f.titt, [-6, 9], mjuk(T - 2.2)) }, P({ hall: [1, 0], armar: [v.armar, 0], fram: [v.fram, 0], hand: 1, klapp: v.klapp, armY: v.armY, sakGrepp: v.sakGrepp })]; }
    return T < 7.8 ? ataDel('bit', T - 3.2, 4.6, { bett: 0 }) : ataDel('bit', Math.min(T - 7.8, 4.6), 4.6, { bett: 1 }); };

  // ---- Gräva (4,4 s per tag) ---- lyfter spaden, trycker ner den med knäna, bänder loss, lyfter med jord, svänger åt höger och tippar av, tittar glatt
  // grepp: armen så att handen hamnar i [x, y] och armen pekar åt grader (0 = höger, 90 = ner)
  const grepp = (n, [x, y], v) => { const [px, py] = RIGG['arm-' + n], a = [HAND[n][0] - px, HAND[n][1] - py], l = Math.hypot(...a); let d = v - Math.atan2(a[1], a[0]) / GR; d = (d + 540) % 360 - 180;
    return { vrid: (n === 'l' ? 1 : -1) * d - NEUTRAL.armar[0], dx: x - px - l * Math.cos(v * GR), dy: y - py - 20 - l * Math.sin(v * GR) }; };
  const HY = FOTTER - 323, NER = T0.graNer || 40, JORD = { x: 512, y: FOTTER + 43, hog: [T0.hogx || CX + RX + 126, FOTTER + 29] };
  const grava = t => { const n = Math.floor(t / 4.4) % 3, T = t % 4.4, e = ram(T);
    const lyft = e(0.1, 0.65) * (1 - e(0.7, 0.98)), ner = e(0.7, 0.98) * (1 - e(1.75, 2.3)), band = puls(T, 1.15, 1.75), upp = e(1.75, 2.3) * (1 - e(3.2, 3.8)), sv = e(2.15, 2.75) * (1 - e(3.2, 3.8)), tipp = e(2.75, 2.98) * (1 - e(3.2, 3.7));
    const kast = kl(0, 1, (T - 2.88) / 0.36), glad = e(3.1, 3.4) * (1 - e(4.1, 4.4)), sakV = 7 * band - 46 * sv - 22 * tipp;
    const f = blanda(blanda('neutral', 'glad', 0.45), 'jatteglad', glad > 0.5 ? kl(0, 1, (glad - 0.5) * 4) : 0);
    // hand: 2 = kopian med bara handen hela tiden. Vänster hand om greppet, höger längre ner på skaftet. klapp skjuter in båda armarna lika mycket, resten av högerhandens väg är hand2
    const V = grepp('l', [486, HY], 28), H = grepp('r', [514 - NER * Math.sin(sakV * GR), HY - 3 + NER * Math.cos(sakV * GR)], 117);
    return [{ ...f, titt: mix(mix([0, 12], [11, 8], sv), [0, 0], glad), armar: NEUTRAL.armar }, P({ hall: [1, 0], fram: [1, 1], hand: 2, armar: [V.vrid, H.vrid], klapp: V.dx, hand2: [H.dx + V.dx, H.dy - V.dy],
      armY: V.dy - 16 * lyft - 4 * ner - 8 * upp, sakV, strack: 0.025 * lyft - 0.095 * ner + 0.02 * upp, bred: 0.035 * ner, upp: -0.35 * ner, boj: -1.5 * band + 4 * sv, luta: 1.5 * sv, rikt: 0.35 * sv,
      oron: [5 * ner - 4 * upp, 5 * ner - 4 * upp], jord: T > 1.7 && T < 2.88 ? 1 : 0, kast, hog: (n + (T > 3.2 ? mjuk(kl(0, 1, (T - 3.2) / 0.25)) : 0)) / 3 })]; };
  // Jord ritad i kod: en ojämn rund klump med några mörka och ljusa kritstreck
  const jordSvg = (cx, cy, rx, ry, fro, platt = 0) => { let s = fro * 7919 % 233280; const sl = () => (s = (s * 9301 + 49297) % 233280) / 233280, N = 14, pt = [];
    for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, k = 0.93 + 0.14 * sl(), y = Math.sin(a) * ry * k; pt.push([cx + Math.cos(a) * rx * k, cy + (platt && y > 0 ? y * 0.35 : y)]); }
    const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = `M${m(pt[N - 1], pt[0])} ` + pt.map((p, i) => `Q${p} ${m(p, pt[(i + 1) % N])}`).join(' ') + 'Z';
    return `<path d="${d}" fill="#6f4630"/>` + Array.from({ length: 12 }, (_, i) => { const a = sl() * 2 * Math.PI, k = 0.7 * Math.sqrt(sl()), x = cx + Math.cos(a) * rx * k, y0 = Math.sin(a) * ry * k, y = cy + (platt && y0 > 0 ? y0 * 0.3 : y0), l = rx * (0.1 + 0.12 * sl());
      return `<path d="M${x - l} ${y + l * 0.35} L${x + l} ${y - l * 0.35}" stroke="${i % 3 ? '#4f3020' : '#a87650'}" stroke-width="${rx * 0.045}" stroke-linecap="round" opacity="0.6"/>`; }).join(''); };
  // Marken runt spaden: gropen bakom, kanten av jord framför (döljer bladets spets), högen åt höger och klumpen som flyger
  const jordIn = fig => { const inre = fig.querySelector(':scope > .figuren') || fig.querySelector(':scope > g'), kant = s => `<g stroke="#fff" stroke-width="18" stroke-linejoin="round" paint-order="stroke">${s.split('/>')[0]}/></g>${s}`, id = `lekjord-${nr}-${riggLek.klipp = (riggLek.klipp || 0) + 1}`;
    inre.insertAdjacentHTML('beforebegin', `<g class="jord-bak"><ellipse cx="${JORD.x}" cy="${JORD.y - 8}" rx="118" ry="24" fill="#3d2519"/></g>`);
    inre.insertAdjacentHTML('afterend', `<g class="jord-hog">${kant(jordSvg(0, 0, 120, 78, 9, 1))}</g><g class="jord-flyg">${kant(jordSvg(0, 0, 52, 36, 4))}</g><g class="jord-fram">${kant(jordSvg(JORD.x, JORD.y + 14, 138, 34, 6, 1))}</g>`);
    inre.insertAdjacentHTML('afterbegin', `<clipPath id="${id}"><rect x="-1000" y="-1000" width="3000" height="${1000 + JORD.y + 8}"/></clipPath>`);   // det av bladet som är nere i jorden syns inte
    fig.querySelectorAll('.sak-plats').forEach(e => e.setAttribute('clip-path', `url(#${id})`)); };
  const jordRita = (fig, p) => { fig.querySelectorAll('.jordklump').forEach(e => e.setAttribute('opacity', p.jord > 0.5 ? 1 : 0));
    const h = fig.querySelector('.jord-hog'), f = fig.querySelector('.jord-flyg'), k = p.kast, a = [760, FOTTER - 159], b = JORD.hog;
    h.setAttribute('transform', `translate(${b}) scale(${0.45 + 0.55 * Math.min(1, p.hog)})`); h.setAttribute('opacity', p.hog > 0 ? 1 : 0); f.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0);
    f.setAttribute('transform', `translate(${a[0] + (b[0] - a[0]) * k} ${a[1] + (b[1] - 30 - a[1]) * k * k - 100 * k * (1 - k)}) rotate(${40 * k})`); };

  // ---- Rutschkanan med stegen ---- hela rekvisita/rutschkana-gul-v2, speglad (stegen till vänster). Mått i bildens px: pinnar = stegpinnarnas
  // överkant nerifrån och plattformen, mitt = stegens mitt, w = skarven ränna/plattform. R: den sittande magens radie (figurens px)
  const M = { S: T0.S || 0.5, K: 0.62, zoom: 1.6, x: 150, golv: 1045, R: 0.978 * RX, takt: 1.1, fram: 50, w: 1340, bredd: 1863, fot: 1133, mitt: 1582, pinnar: [951, 775, 601, 426, 236], sid: 85 };
  const MX = x => M.x + (M.bredd - x) * M.K, MY = y => M.golv - (M.fot - y) * M.K; M.steg = [-M.fram, ...M.pinnar.map(y => (M.fot - y) * M.K / M.S - 6)]; M.H = M.steg[5]; M.start = MX(M.mitt);
  { // rännans överkant uppmätt i bilden; baken ligger 16 px bakom kanten. Magen är en cirkel som rullar längs rännan, alltid ovanpå botten, i lika långa bitar
    const bad = [[1255, 138], [1140, 161], [1040, 209], [940, 287], [840, 405], [740, 555], [640, 704], [540, 819], [440, 893], [340, 929], [240, 939], [140, 942]].map(([x, y]) => [MX(x), MY(y) + 16]), r = M.S * M.R;
    let c = bad.map((p, i) => { const a = bad[Math.max(0, i - 1)], b = bad[Math.min(bad.length - 1, i + 1)], v = Math.atan2(b[1] - a[1], b[0] - a[0]); return [p[0] + Math.sin(v) * r, p[1] - Math.cos(v) * r, v / GR]; });
    for (let n = 0; n < 4; n++) c = c.flatMap((p, i) => i ? [mix(c[i - 1], p, 0.25), mix(c[i - 1], p, 0.75)] : [p]).concat([c[c.length - 1]]);
    const s = [0]; for (let i = 1; i < c.length; i++) s.push(s[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]));
    M.vag = u => { const S1 = u * s[s.length - 1], i = Math.max(1, s.findIndex(v => v >= S1)); return mix(c[i - 1], c[i], (S1 - s[i - 1]) / ((s[i] - s[i - 1]) || 1)); }; }
  const RT = (() => { const upp = 0.6 + 5 * M.takt, ga = upp + 0.3, sitt = ga + 1, ak = sitt + 1.3, slut = ak + 2.5, res = slut + 0.5, hopp = res + 0.4; return { upp, ga, sitt, ak, slut, res, hopp, LANGD: hopp + 2.2 }; })();
  // Klättrar, en pinne per takt: ena handen sträcks upp längs stolpen, motsatta foten kliver ut åt sidan och upp på nästa pinne, kroppen dras upp, andra foten följer
  const klattraUpp = (f, p, tl) => { const n = 5, T = kl(0, n * M.takt, tl), k = Math.min(n - 1, Math.floor(T / M.takt)), u = T / M.takt - k, e = ram(u), hog = 112, lag = 84;
    const a = M.steg[k], b = M.steg[k + 1], s = k % 2, Y = mix(a, b, e(0.24, 0.86)), hF = mix(a, b, e(0.1, 0.56)), hB = Math.max(mix(a, b, e(0.46, 0.94)), Y - 40), by = [0, 0], sid = s ? 1 : -1; by[1 - s] = Y - hF; by[s] = Y - hB;
    const lyft = by.map(v => kl(0, 1, -v / 160)), ner = k === n - 1 ? 1 - e(0.7, 1) : 1, in0 = k ? 1 : e(0, 0.3), arm = [0, 1].map(j => (j === s ? mix(k ? lag : 0, hog, e(0, 0.3)) : k ? mix(hog, lag, e(0.2, 0.8)) : lag * in0) * ner);
    const sd = mix(k ? -sid : 0, sid, e(0, 0.35)) * ner, res = puls(u, 0.24, 0.86);
    return [{ ...f, titt: [3 * sd, -8 * ner] }, { ...p, golv: [Y, M.steg[0], 1 - mjuk(kl(0, 1, (Y - M.steg[0]) / 200))], benY: by, benX: [-(T0.klivUt || 125) * lyft[0], (T0.klivUt || 125) * lyft[1]], ben: lyft.map(v => 30 * v), armar: arm, klapp: Math.max(0.01, (T0.stegeIn ?? 46) * in0 * ner), armMax: T0.armStege || 0,
      strack: 0.014 * res - 0.018 * puls(u, 0.12, 0.34), boj: 1.5 * sd, oron: [5 * res, 5 * res] }]; };
  const rutschBen = lut => sittBen(-46 + 0.0072 * lut * lut, 67 - 0.13 * lut), rutschU = T => 1 - (1 - kl(0, 1, (T - RT.ak) / 2.5) ** 1.9) ** 1.7;   // båda benen framåt, nerför backen
  const SANK = FOTTER - BOTTEN - 10, sitt = q => ({ ...q, sank: q.sank * SANK / (K.POSER.sitter.sank || SANK) });   // sittande: magen ligger mot rännan
  const rutsch = t => { const T = t % RT.LANGD, e = ram(T), f0 = blanda('neutral', 'glad', 0.5), b = P({ golv: [M.steg[0], M.steg[0], 1] }), topp = P({ golv: [M.H, M.H, 0] });
    if (T < 0.6) return [blinka({ ...f0, titt: [0, -8 * e(0.15, 0.45)] }, t), b];
    if (T < RT.upp) { const [f, p] = klattraUpp(f0, b, T - 0.6); return [blinka(f, t), p]; }
    if (T < RT.ak) { const f = { ...blanda(f0, 'jatteglad', puls(T, RT.sitt + 0.5, RT.ak - 0.1)), titt: [10 * e(RT.upp, RT.upp + 0.3), 6 * e(RT.upp, RT.upp + 0.3)] }, [g, q0] = sattaSig(f, topp, T - RT.sitt, 0.9), q = sitt(q0), st = i => 34 * puls(T, RT.ga + 0.4 * i, RT.ga + 0.4 + 0.4 * i);
      const s = e(RT.sitt + 0.1, RT.sitt + 0.6), sb = rutschBen(0);
      return [blinka(g, t), { ...q, ben: mix(q.ben, sb.ben, s), benX: mix(q.benX, sb.benX, s), benY: mix([q.benY[0] - st(1), q.benY[1] - st(0)], sb.benY, s), strack: q.strack - 0.04 * puls(T, RT.sitt - 0.18, RT.sitt + 0.12) - 0.03 * puls(T, RT.sitt + 0.55, RT.sitt + 0.95) }]; }
    if (T < RT.res) { const k = e(RT.ak + 0.35, RT.ak + 0.75) * (1 - e(RT.slut, RT.slut + 0.45)), [g, q0] = sattaSig({ ...f0, titt: mix([10, 8], [0, 0], e(RT.ak + 0.4, RT.ak + 0.8)) }, topp, 9, 1.4), q = sitt(q0), fart = puls(T, RT.ak, RT.ak + 2.5), lut = M.vag(rutschU(T))[2];
      return [blanda(g, 'jatteglad', k), { ...q, ...rutschBen(Math.min(lut, M.vag(Math.min(1, rutschU(T) + 0.12))[2]) * e(RT.ak, RT.ak + 0.4)), armar: mix(q.armar, [80 + 0.75 * lut, 80], k), oron: [-10 * fart, -10 * fart], boj: -3 * fart, strack: q.strack - 0.02 * puls(T, RT.slut - 0.35, RT.slut + 0.3) }]; }
    const [g, q0] = sattaSig(f0, topp, T - RT.res, 1.1, true), q = sitt(q0), lu = kl(0, 1, (T - RT.hopp) / 0.6), land = puls(T, RT.hopp + 0.55, RT.hopp + 0.95), huk = puls(T, RT.hopp - 0.25, RT.hopp + 0.1), ut = 1 - e(RT.hopp, RT.hopp + 0.35), sb = rutschBen(M.vag(1)[2]);
    return [blinka(blanda(g, 'jatteglad', e(RT.hopp + 0.3, RT.hopp + 0.6)), t), { ...q, ben: mix(q.ben, sb.ben, ut), benY: mix(q.benY, sb.benY, ut), benX: mix(q.benX, sb.benX, ut), golv: [M.H, M.H, e(RT.hopp + 0.4, RT.hopp + 0.6)], strack: q.strack - 0.05 * huk - 0.06 * land + 0.03 * Math.sin(Math.PI * lu), bred: q.bred + 0.035 * land }]; };
  const rutschkana = t => { const [f, p] = rutsch(t), T = t % RT.LANGD, k = mjuk(kl(0, 1, (T - RT.sitt) / 0.5)) * (1 - mjuk(kl(0, 1, (T - RT.hopp - 0.5) / 0.5))); return [f, { ...p, svansV: k, svans: p.svans - 18 * k }]; };   // svansen uppför backen, bort från foten
  // hur hela figuren flyttas: [dx, dy, grader] i scenens px
  const flytt = t => { const T = t % RT.LANGD, hem = [M.start, M.golv - M.S * (M.H + M.R)]; if (T < RT.ga) return [0, 0, 0];
    const gick = M.sid * (mjuk(kl(0, 1, (T - RT.ga) / 0.4)) + mjuk(kl(0, 1, (T - RT.ga - 0.4) / 0.4))) / 2, upp = kl(0, 1, (T - RT.sitt) / 0.65), v0 = M.vag(0);
    if (T < RT.ak) return [mix(gick, v0[0] - hem[0], mjuk(upp)), mix(0, v0[1] - hem[1], mjuk(upp)) - 26 * Math.sin(Math.PI * upp), 0.35 * v0[2] * mjuk(upp)];
    const c = M.vag(rutschU(T)), hu = kl(0, 1, (T - RT.hopp) / 0.6), h = mjuk(hu);
    return [c[0] - hem[0] + 215 * h, mix(c[1] - hem[1], M.S * (M.H + 14), h) - 75 * Math.sin(Math.PI * hu), 0.35 * c[2] * (1 - mjuk(kl(0, 1, (T - RT.slut + 0.4) / 0.5)))]; };

  // ---- Gungan framifrån ---- (rekvisita/gungstallning, den röda gungan, B gånger så bred) gungar mot tittaren (större, benen fram) och bort. Allt räknas ur repets vinkel.
  const G = { x: 909, B: T0.gungB || 2.07, BY: 1.5, y0: 170, sits: 985, L: 815, S: T0.gungS || 0.84, bas: BOTTEN + 5, max: 30, T: 2.6, u0: 634, Q: 0.86 };
  const gungaLage = t => { const T = t % 15.6, ut = mjuk(kl(0, 1, (T - 0.6) / 5)) * (1 - mjuk(kl(0, 1, (T - 11.4) / 4))), v = -G.max * ut * Math.sin(2 * Math.PI * (T - 0.6) / G.T), r = v * GR;
    return { v: v / G.max, ut, k: 1 / (1 - Math.sin(r) / 4), y: G.sits - G.L * (1 - Math.cos(r)) }; };
  const gunga = t => { const { v, ut } = gungaLage(t), fr = Math.max(0, v), ba = Math.max(0, -v);
    return [blinka(blanda('glad', 'jatteglad', kl(0, 1, (ut - 0.75) / 0.2) * kl(0, 1, (v + 0.2) * 2.5)), t), P({ svans: 20, armar: [T0.gungArm || 86, T0.gungArm || 86], golv: [0, 0, 0], upp: 0.35 * fr - 0.3 * ba, ben: [4 + 10 * fr, 4 + 10 * fr], benY: [14 - 20 * fr, 14 - 20 * fr], benS: [0.1 * fr - 0.25 * ba, 0.1 * fr - 0.25 * ba],
      strack: 0.02 * fr - 0.02 * ba, oron: [-7 * v, -7 * v] })]; };

  // ---- Scenen ----
  const bild = (fil, w, h) => `<image href="${REK}${fil}" width="${w}" height="${h}"/>`, mark = (y, h) => `<rect y="${y}" width="1920" height="${h}" fill="#e6dcc6"/>`, GP = `translate(${960 - 906 * G.Q} ${1000 - 1175 * G.Q}) scale(${G.Q})`, I = 'lek' + nr;
  const scen = namn => { if (namn === 'rutschkana') { const halva = (id, x0, x1) => `<clipPath id="${id}"><rect x="${x0}" y="0" width="${x1 - x0}" height="1158"/></clipPath><g transform="translate(${M.x + M.bredd * M.K} ${M.golv - M.fot * M.K}) scale(${-M.K} ${M.K})" clip-path="url(#${id})">${bild('rutschkana-gul-v2/cut/rutschkana-gul-v2.png', 1863, 1158)}</g>`;
      return { bak: mark(930, 150) + halva(I + 'stege', M.w - 1, 1863), fram: halva(I + 'ranna', 0, M.w) }; }   // stegen och plattformen bakom figuren, rännan framför
    if (namn === 'gunga') { const stl = bild('gungstallning/cut/gungstallning.png', 1818, 1187), kl2 = (n, x, y, w, h) => `<clipPath id="${I}${n}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;
      return { fram: '', bak: `${mark(870, 210)}<filter id="${I}smal" x="0" y="0" width="1" height="1"><feMorphology in="SourceAlpha" operator="erode" radius="12" result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/></filter>${kl2('rep-l', 459, 170, 60, 631)}${kl2('rep-r', 751, 170, 60, 631)}${kl2('sits', 419, 800, 430, 210)}
        <clipPath id="${I}ram"><path clip-rule="evenodd" d="M0 0H1818V1187H0Z M417 188H1400V1010H417Z"/></clipPath><g transform="${GP}"><g clip-path="url(#${I}ram)">${stl}</g>${[489, 781, 1035, 1327].map(x => `<rect x="${x - 12}" y="169" width="24" height="20" fill="#fffdf5"/>`).join('')}${['rep-l', 'rep-r', 'sits'].map(i => `<g class="lek-${i}"><g clip-path="url(#${I}${i})"><g filter="url(#${I}smal)">${stl}</g></g></g>`).join('')}</g>` }; }
    return { bak: mark(900, 180), fram: '' }; };
  const saker = (namn, fig) => { if (namn === 'apple') sakIn(fig, sakBild(REK + 'applet-rott/cut/applet-rott-v3-tunn.png', 729, 836, { grepp: [430, 330], greppFram: [110, 600], fot: [360, 805], skala: 0.19, folj: 0, kant: 13, mat: true, mun: [560, 330], bett: [[690, 330, 165], [660, 580, 165]], ...T0.apple }));
    if (namn === 'grava') { sakIn(fig, sakKod(`${bild('spade/cut/spade.png', 1024, 1371)}<g class="jordklump" opacity="0">${jordSvg(512, 1085, 190, 130, 4)}</g>`, { grepp: [505, 200], fot: [511, 1257], skala: 0.36, folj: 0, kant: 12 })); jordIn(fig); } };
  const rita = (namn, t, fig, rot = document) => { const [f, p] = K.ROR[namn](t); K.rita(fig, f, p); const satt = (s, v) => rot.querySelector(s).setAttribute('transform', v);
    if (namn === 'grava') jordRita(fig, p);
    if (namn === 'rutschkana') { const [dx, dy, v] = flytt(t); fig.setAttribute('transform', `translate(${dx} ${dy}) rotate(${v} ${M.start} ${M.golv - M.S * (p.golv[0] + M.R)}) translate(${M.start} ${M.golv}) scale(${M.S}) translate(${-CX} ${-FOTTER})`); }
    else if (namn === 'gunga') { const { k, y } = gungaLage(t), B = G.B * k, BY = G.BY * k, yR = y + (800 - 906) * BY, sy = (yR - G.y0) / (800 - G.y0);
      [['rep-l', 489], ['rep-r', 781]].forEach(([i, x]) => satt('.lek-' + i, `translate(${G.x + (x - G.u0) * G.B} ${G.y0}) matrix(1.7 0 ${(x - G.u0) * (B - G.B) / (yR - G.y0) * sy} ${sy} 0 0) translate(${-x} ${-G.y0})`));
      satt('.lek-sits', `translate(${G.x} ${y}) scale(${B} ${BY}) translate(${-G.u0} -906)`); fig.setAttribute('transform', `${GP} translate(${G.x} ${y + 6}) scale(${G.S * k}) translate(${-CX} ${-G.bas})`); }
    else fig.setAttribute('transform', `translate(960 960) scale(0.82) translate(-512 ${-FOTTER})`); };
  // Kameran följer figuren mjukt i rutschkanan (medelvärdet av dess plats 0,7 s före och efter) och stannar inom bilden
  const plats = t => { const p = rutsch(t)[1], [dx, dy] = flytt(t); return [M.start + dx, M.golv - M.S * (p.golv[0] + M.R) + dy]; };
  const kamera = (namn, t) => { if (namn === 'gunga') return [960 - 1920 / 2.3, 560 - 1080 / 2.3, 1920 / 1.15, 1080 / 1.15]; if (namn !== 'rutschkana') return [0, 0, 1920, 1080];
    const B = 1920 / M.zoom, H = 1080 / M.zoom; let x = 0, y = 0; t %= RT.LANGD; for (let i = 0; i < 15; i++) { const q = plats(kl(0, RT.LANGD - 0.01, t + (i - 7) * 0.1)); x += q[0] / 15; y += q[1] / 15; } return [kl(0, 1920 - B, x + 90 - B / 2), kl(0, 1080 - H, y - H * 0.52), B, H]; };
  for (const [n, fn] of Object.entries({ apple, grava, rutschkana, gunga })) K.ROR[n] = K.NY.svans || K.NY.ora ? K.lev(fn) : fn;
  return { scen, saker, rita, kamera, sittBen, RT, LANGD: { apple: 13.6, grava: 13.2, rutschkana: RT.LANGD, gunga: 15.6 } };
}
