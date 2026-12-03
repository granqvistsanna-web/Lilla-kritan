// 071 Silverracet, refräng 2: ärevarvet (plan-silverracet.md), sångtid 56,0–67,4. In från månscenen med en kritövergång i silver.
// Båda raketerna med medaljerna på: 9a de lyfter från månen sida vid sida · 9b "glittrar så": närbild på fönstren, medaljerna glittrar
// · 9c "Upp till månen, dit ska vi åka": ett varv runt månen, hunden en bit efter · 9d "Hej, hej": de vinkar till varandra mellan fönstren
// · 9e "månen, här kommer vi!": ner mot den glada månen (kritövergång till mellanspelet på marken 67,4). Allt räknas ur sångtiden NU.
// Ordtider (whisper-cli, ±0,3 s): glittrar 57,8 · Upp 58,85 · åka 62,9 · Hej 63,44 · hej 64,3 · månen 64,8 · här kommer vi 66,0–67,4.
const T0 = 56.0, T1 = 67.4;
// ENSAM (Sanna 2026-12-03, katten vann racet och fick medaljen, hunden flög hem): bara silverraketen, mitt i bild. I 9d vinkar katten till månen
// uppe till höger (månen är alltid uppe till höger om raketen).
const ENSAM = true;
window.DURATION = T1 - T0; window.SANG = [T0, T1];

const RS = 1.05, C = [960, -4300], MR = 230, DX = 330;   // rymden högst upp i remsan; månens mitt och radie i 9c och 9e; raketerna DX åt var sitt håll
const MITT = RAKET.fot - RAKET.mitt[1];
const ID = [['9a', T0], ['9b', 57.7], ['9c', 58.85], ['9d', 62.9], ['9e', 64.85]];
const GLITTRAR = 57.8, LOV = [58.95, 62.75], HEJ = [63.44, 64.3], SKRATT = 64.9, NER = [64.85, 67.4];
// Dramatik 2026-12-03 (../../drama-forslag.md 9): ett stjärnfall på sista "hej" (ny sångtid ca 75,5–76,45, här i Silverracets klocka) drar
// snett ner över himlen och försvinner bakom månen, i skärmens mått (SF) så att det aldrig går framför raketen eller månens ansikte. Katten följer det med blicken.
const STJF = [64.02, 64.81], SF = [[1040, 95], [1440, 265]];
const stjU = t => kl((t - STJF[0]) / (STJF[1] - STJF[0])), stjP = u => { const p = 0.35 * u + 0.65 * sm(u); return [lerp(SF[0][0], SF[1][0], p), lerp(SF[0][1], SF[1][1], p)]; };
function stjarnfall(K) { const u = stjU(NU); if (u <= 0 || u >= 1) return '';
  const a = Math.sin(Math.PI * u), [sx, sy] = stjP(u), dx = SF[1][0] - SF[0][0], dy = SF[1][1] - SF[0][1], n = Math.hypot(dx, dy), w = (x, y) => [K.cx + (x - 960) / K.z, K.cy + (y - 540) / K.z];
  const [hx, hy] = w(sx, sy);
  return [[230, 0.18, 8], [150, 0.3, 5.5], [75, 0.5, 3.5]].map(([l, o, b]) => { const [tx, ty] = w(sx - dx / n * l * a, sy - dy / n * l * a);
    return `<line x1="${f1(tx)}" y1="${f1(ty)}" x2="${f1(hx)}" y2="${f1(hy)}" stroke="#FFF4D6" stroke-width="${f1(b / K.z)}" stroke-linecap="round" opacity="${f1(o * a)}"/>`; }).join('')
    + silverGnista(hx, hy, 15 * a / K.z, 60 * u); }

// --- raketerna: { mitt x, y, lutning v, skala s, bak } per sångtid, n 0 katten, 1 hunden ---------------------------------------
const lovTh = t => Math.PI + 0.25 - (2 * Math.PI + 0.5) * ((u) => 0.45 * u + 0.55 * sm(u))(kl((t - LOV[0]) / (LOV[1] - LOV[0])));   // vänster → under (framför) → höger → över (bakom)
function rk(t, n) {
  const sg = ENSAM ? 0 : n ? 1 : -1, gung = 10 * Math.sin(t * 1.3 + 1.7 * n);
  if (t < 58.85) { const u = sm((t - T0) / 2.85); return { x: C[0] + sg * DX, y: C[1] + lerp(520, -60, u) + gung, v: 3 * Math.sin(t * 1.1 + n), s: RS }; }   // 9a–9b: stiger sida vid sida
  if (t < 62.9 && ENSAM) { const th = lovTh(t), rx = 225, ry = 200, vx = rx * Math.sin(th), vy = -ry * Math.cos(th);   // ensam: en loop till vänster om månen (månen alltid på samma sida, Sanna 2026-12-03)
    return { x: C[0] - 670 + rx * Math.cos(th), y: C[1] + 40 + ry * Math.sin(th), v: Math.atan2(vx, -vy) * 180 / Math.PI, s: RS * 0.36, bak: false }; }
  if (t < 62.9) { const th = lovTh(t) + 1.6 * n, rx = 520 + 100 * n, ry = 190 + 90 * n, vx = rx * Math.sin(th), vy = -ry * Math.cos(th);   // hunden en bit efter, på ett lite större varv (minst ca 340 px mellan raketerna, uträknat; aldrig genom katten)
    return { x: C[0] + rx * Math.cos(th), y: C[1] + ry * Math.sin(th), v: Math.atan2(vx, -vy) * 180 / Math.PI, s: RS * (0.34 + 0.03 * Math.sin(th)), bak: Math.sin(th) < 0 }; }
  if (t < 64.85) return { x: C[0] + sg * DX, y: C[1] - 620 + gung, v: sg * -4 + 2 * Math.sin(t * 1.1 + n), s: RS };   // 9d: sida vid sida, lutar lite mot varandra
  const u = 1 - Math.pow(1 - kl((t - NER[0]) / (NER[1] - NER[0])), 2), s = RS * 0.36;   // 9e: ner mot månen, bromsar in ovanför den
  return { x: C[0] + sg * 150, y: C[1] - MR - 30 - MITT * s + lerp(-560, 0, u) + 0.4 * gung, v: sg * 3, s };
}
const fot = r => [r.x - MITT * r.s * Math.sin(r.v * Math.PI / 180), r.y + MITT * r.s * Math.cos(r.v * Math.PI / 180)];
const nos = (r, [px, py]) => { const c = Math.cos(r.v * Math.PI / 180), si = Math.sin(r.v * Math.PI / 180), [fx, fy] = fot(r), dx = (px - RAKET.mitt[0]) * r.s, dy = (py - RAKET.fot) * r.s; return [fx + dx * c - dy * si, fy + dx * si + dy * c]; };

$('himmel').innerHTML = remsaBild();
let F, R, RH, K9d = { z: 1, cx: 960, cy: 540 };

// --- röken, lågan, fartstrecken (per raket) ---------------------------------------------------------------------------------------
function rok(id, n) { let h = '', hb = '';
  const r = rk(NU, n), ny = nos(r, RAKET.munstycke), k = r.s / RS;
  if (id !== '9c') {   // en puff per slag ur munstycket, de stannar i världen
    const t00 = { '9a': T0, '9b': T0, '9d': 62.9, '9e': NER[0] }[id];
    for (let i = Math.ceil((NU - 1.5 - TAKT0) / BEAT); i * BEAT + TAKT0 <= NU; i++) { const t0 = i * BEAT + TAKT0 + 0.13 * n, u = (NU - t0) / 1.5; if (u < 0 || u >= 1 || t0 < t00) continue;
      const [x, y] = nos(rk(t0, n), RAKET.munstycke), q = rk(t0, n).s / RS; h += puff(x - 30 * u * Math.sin(i + n), y + q * (40 + 60 * sm(u)), q * (34 + 56 * Math.sqrt(u)), 1 - sm((u - 0.45) / 0.55)); }
    if (id === '9a' && n === 0) for (let i = 0; i < 12; i++) { const sida = i % 2 ? 1 : -1, dx = sida * (560 + 300 * slump(i * 1.9)), fas = ((slump(i * 3.7) * 1700 + 700 * NU) % 1700) / 1700, y0 = r.y - 800 + fas * 1700, l = 220 + 260 * slump(i * 5.3);
      h += fartStreck(C[0] + dx, y0, l, slump(i), 0.5 * Math.sin(Math.PI * fas)); }
  } else {   // varvet: ett spår av små silverpuffar och gnistor; spåret bakom månen ritas bakom den
    for (let i = Math.ceil((NU - 1.0 - LOV[0]) / 0.12); LOV[0] + i * 0.12 <= NU; i++) { const t0 = LOV[0] + i * 0.12, u = (NU - t0) / 1.0; if (u < 0 || u >= 1 || i < 0) continue;   // inga puffar från lyftet (9a) under månen
      const r0 = rk(t0, n), [x, y] = nos(r0, RAKET.munstycke), q = r0.s / RS;
      const p = i % 5 === 0 ? silverGnista(x, y, 16 * q * Math.sin(Math.PI * u), 90 * u) : puff(x, y, q * (20 + 34 * Math.sqrt(u)), 0.9 * (1 - sm(u)));
      if (r0.bak) hb += p; else h += p; }
  }
  const laga1 = `<g transform="translate(${f1(ny[0])} ${f1(ny[1])}) scale(${k.toFixed(3)}) translate(${f1(-ny[0])} ${f1(-ny[1])})">${laga(ny[0], ny[1] - 6, r.v, id === '9b' || id === '9d' || id === '9e' ? 170 : 230, NU + 0.4 * n)}</g>`;
  if (r.bak) hb += laga1; else h += laga1;
  return [h, hb]; }

// --- katten och hunden i fönstren: medaljerna på, glittrar på "glittrar", vinkar till varandra på "Hej, hej" -----------------------
const varld = (fig, x, y) => { const m = $('kamera').getCTM().inverse().multiply(kropp(fig).getCTM()), p = new DOMPoint(x, y).matrixTransform(m); return [p.x, p.y]; };
const MED_SKIVA = [MED_P[0], MED_P[1] + MED_L * 0.728];   // skivans mitt i riggen (medaljSvg med hals)
function figur(id, n) {
  const fig = n ? F.hund : F.katt, L = fig.L, sg = n ? 1 : ENSAM ? -0.7 : -1;   // ensam: sg −0,7, katten vinkar och tittar upp åt höger mot månen   // sg: den andra raketen ligger åt −sg (katten tittar åt höger, hunden åt vänster)
  const gl = puls(GLITTRAR - 0.1, GLITTRAR + 0.15, GLITTRAR + 0.9, GLITTRAR + 1.2, NU), hej = HEJ[n];
  let f, p = { rikt: 0 }, vk = 0, vs = 0;
  if (id === '9a') { const j = puls(T0 + 0.05, T0 + 0.35, T0 + 1.4, T0 + 1.8, NU); f = ans(L, 'glad', 'jatteglad', Math.max(j, 0.4)); p = { armar: [8 + 60 * j, 8 + 60 * j], upp: 0.3 }; }
  else if (id === '9b') { f = ans(L, 'glad', 'jatteglad', Math.max(0.5, gl)); p = { upp: -0.35 * gl, rikt: 0 }; }   // tittar ner på medaljen när den glittrar
  else if (id === '9c') f = ans(L, 'glad', 'jatteglad', 0.6 + 0.4 * Math.sin(NU * 2.2 + n) ** 2);
  else if (id === '9d') { const m = del(62.95, 63.3, NU);   // vänder sig mot den andra raketen och vinkar; den andra vinkar tillbaka på nästa "hej"
    f = { ...ans(L, 'glad', 'jatteglad', 0.4 + 0.6 * puls(hej - 0.2, hej, 64.6, 64.85, NU)), titt: [-sg * 10 * m, -2 * m] }; p = { rikt: -sg * 0.6 * m, upp: 0.2 };
    const sf = n ? 0 : puls(STJF[0] - 0.05, STJF[0] + 0.15, STJF[1] - 0.05, STJF[1] + 0.1, NU);   // stjärnfallet: öppna ögon, blicken följer det (katten i fönstret ca 544, 604 i bild)
    if (sf) { const [sx, sy] = stjP(stjU(NU)), dx = sx - 544, dy = sy - 604, d = Math.hypot(dx, dy);
      f = { ...ans(L, 'glad', 'jatteglad', 0.4 * (1 - sf)), titt: [lerp(f.titt[0], 10 * dx / d, sf), lerp(f.titt[1], 10 * dy / d, sf)] }; }
    vk = puls(hej - 0.4, hej, 64.45, 64.85, NU); vs = NU < hej ? 0 : Math.sin(2 * Math.PI * 1.25 * (NU - hej)) * del(hej, hej + 0.25, NU); }
  else { f = ans(L, 'glad', 'jatteglad', 0.5 + 0.5 * puls(SKRATT, SKRATT + 0.3, 66.2, 66.6, NU)); p = { upp: -0.4, rikt: 0.15 * sg }; }   // tittar ner mot månen
  let P = pos(L, p, liv(0.6 + 0.1 * n));
  // vinken som i förra refräng 2 (06d, godkänd): kroppen lutar bort och glider lite åt sidan, armen mot den andra raketen kommer upp bredvid
  // huvudet inne i fönstret (bakom kroppen) och vinkar 1,25 gånger/s; hunden spegelvänt. Kattens armvila −40,8° (kaj-arm-r.png).
  if (vk) { const a = 82 + 16 * vs + 40.8;   // högre än 06d (82° som i racets vink), tassen syns över kragen
    P = { ...P, armar: n ? [lerp(P.armar[0], a, vk), P.armar[1]] : [P.armar[0], lerp(P.armar[1], a, vk)], luta: (P.luta || 0) + vk * sg * (9 - 1.5 * vs) }; }
  stallKatt(fig, -14 * vk, 22 * sg * vk); fig.rita(f, P, false);
  medaljPa(fig, 5 * Math.sin(2 * Math.PI * (NU - 0.2 * n) / (2 * BEAT)), Math.max(gl, 0.3 * bump(hej, hej + 0.6, NU)));
}
// glitter på medaljerna: gnistor runt skivan på "glittrar" (i världen, så att de inte klipps av fönstret)
function glitter(id) { if (id !== '9b') return ''; let h = '';
  for (const fig of ENSAM ? [F.katt] : [F.katt, F.hund]) { const [mx, my] = varld(fig, ...MED_SKIVA);
    for (let i = 0; i < 4; i++) { const t0 = GLITTRAR + 0.12 * i + 0.05 * (fig === F.hund), u = (NU - t0) / 0.7; if (u < 0 || u >= 1) continue;
      const a = 2.1 * i + 0.7, d = 26 + 18 * u; h += silverGnista(mx + d * Math.cos(a), my + d * Math.sin(a) - 6, 18 * Math.sin(Math.PI * u), 60 * u); } }
  return h; }

// --- månen --------------------------------------------------------------------------------------------------------------------------
function manen(id) {
  if (id === '9b') return '';
  if (id === '9d') return ENSAM ? mane(K9d.cx + (1560 - 960) / K9d.z, K9d.cy + (300 - 540) / K9d.z + 5 * Math.sin(NU * 1.2) / K9d.z, 150 / K9d.z, { le: 1.3 + 0.5 * puls(64.3, 64.5, 64.7, 64.85, NU), blink: bump(64.35, 64.6, NU), titt: [-8, 6] }) : '';   // ensam: månen uppe till höger vinkar tillbaka med en blinkning
  // Supersnabba Silver Raket (2026-12-03): de lyfter från silverplaneten (9a) och åker ner mot den på "Till en silver planet!" (9e); 9c och 9d är månen ("Upp till månen", "Förbi månen, hej")
  if (id === '9a') { const u = sm((NU - T0) / 1.7); return planet(C[0] + 60, C[1] + 1150 + 500 * u, 260 * (1 - 0.3 * u), { rot: -30 * u, titt: [0, -8], le: 1.3 }); }   // sjunker bort under raketerna
  const [ax, ay] = fot(rk(NU, 0)), [bx, by] = fot(rk(NU, ENSAM ? 0 : 1)), mx = (ax + bx) / 2, my = (ay + by) / 2, d = Math.hypot(mx - C[0], my - C[1]) || 1;
  const skratt = id === '9e' ? puls(SKRATT, SKRATT + 0.25, 66.0, 66.3, NU) : 0;
  return (id === '9e' ? planet : mane)(C[0], C[1] + 6 * Math.sin(NU * 1.2) - 10 * skratt * Math.abs(Math.sin(NU * 13)), MR, { rot: 4 * Math.sin(NU * 0.8), le: 1.4 + 0.9 * skratt + 0.4 * del(66.0, 66.6, NU), blink: Math.max(bump(61.2, 61.4, NU), skratt * 0.85), titt: [9 * (mx - C[0]) / d, 7 * (my - C[1]) / d] });
}

window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001); const id = ID.findLast(k => k[1] <= NU)[0];
  RH.g.style.display = ENSAM ? 'none' : '';
  (ENSAM ? [R] : [R, RH]).forEach((r0, n) => { const r = rk(NU, n), [fx, fy] = fot(r); stallRaket(r0, fx, fy, r.v, r.s); glans(r0, (NU - GLITTRAR + 0.2 + 0.15 * n) / 0.9, NU);
    const lag = r.bak && id === '9c' ? $('bakom') : $('raket'); if (r0.g.parentNode !== lag) lag.appendChild(r0.g); });   // bakom månen: raketen flyttas bakom skivan (aldrig genom den)
  figur(id, 0); if (!ENSAM) figur(id, 1);
  const vf = R.tillVarld(RAKET.fonster), vh = ENSAM ? vf : RH.tillVarld(RAKET.fonster);
  let K;
  if (id === '9a') { const b = ENSAM ? 0 : 1, m = [(rk(NU, 0).x + rk(NU, b).x) / 2, (rk(NU, 0).y + rk(NU, b).y) / 2]; K = kamera(ENSAM ? 1.15 : 0.95, m[0], m[1] - 40); }   // helbild, följer raketerna uppåt
  else if (id === '9b') K = kamera(lerp(1.75, 1.85, sm((NU - 57.7) / 1.1)), (vf[0] + vh[0]) / 2, (vf[1] + vh[1]) / 2 + 40);   // båda fönstren, medaljerna
  else if (id === '9c') K = kamera(1.15, ENSAM ? C[0] - 330 : C[0], C[1] + 20);   // månen och varvet, kameran står still
  else if (id === '9d') K = ENSAM ? kamera(1.6, vf[0] + 200, vf[1] - 120) : kamera(1.45, (vf[0] + vh[0]) / 2, (vf[1] + vh[1]) / 2 + 30);   // båda fönstren: vinkarna; ensam: katten till vänster, månen uppe till höger
  else { const u = sm((NU - NER[0]) / 2.4); K = kamera(lerp(1.05, 1.2, u), C[0], C[1] - lerp(260, 171, u)); }   // QA 2026-12-03 kväll: planeten hel i bild hela vägen (förut halvt under nederkanten), raketen kommer in uppifrån och landar ovanför den   // ner mot månen, drar in lite
  K9d = K; $('mane').innerHTML = manen(id);
  const [r0, rb0] = rok(id, 0), [r1, rb1] = ENSAM ? ['', ''] : rok(id, 1);
  $('rok').innerHTML = r0 + r1; $('rokbak').innerHTML = rb0 + rb1 + (id === '9d' ? stjarnfall(K) : '');   // stjärnfallet bakom månen
  $('gnistor').innerHTML = glitter(id);
  boil(NU); window.kant?.uppdatera();
};
const E = 'assets/ljud/effekter/';
window.LJUD = [['sus/sus-1', T0, 0.7, 2.2], ['tindra/tindra-1', GLITTRAR, 0.3, 1.6], ['glitter/glitter-2', GLITTRAR + 0.1, 0.4, 1.6], ['maansken/maansken-2', 58.9, 0.3, 3.0],
  ['swoosh/swoosh-3', 59.6, 3.5, 1.2], ['swoosh/swoosh-4', 61.1, 3.7, 1.2], ['tindra/tindra-2', STJF[0] + 0.1, 0.2, 1.0], ['fniss/fniss-6', SKRATT + 0.05, 1.0, 1.6], ['sus/sus-1', 65.6, 0.5, 1.8]]   // nivåerna som i förra refräng 2 (ca −20 till −24 dB)
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol, langd, fadeIn: 0.002 }));
window.ready = (async () => {
  await laddaRiggar();
  R = byggRaket($('raket')); RH = byggRaket($('raket'), HUNDRAKET, '-h');
  F = { katt: ny('katt', R.inne, { kant: false }), hund: ny('hund', RH.inne, { kant: false }) };
  stallKatt(F.katt); stallKatt(F.hund);   // ingen hjälm inne i raketen (Sanna 2026-12-03 1:20)
  await bilderKlara(); window.seek(0); return true;
})();
