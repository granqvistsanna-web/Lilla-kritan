// 071 Silversången: sakerna i kod, skeden och ringasken (delas av kullen/scen.js, manen och slutet; inget DEL här).
// Läses in efter varld.js (f1, sm, slump, NS). Klistermärkena: SKED_BILD, RING_BILD.
// --- sakerna i kod: skeden och ringen (ljust kallt silver, mörkare kant, vita blänk; vit kant med kant.js) --------------------------
// skeden: (x, y) = där tassen håller (skaftets ände), v = vinkel mot skålen i grader, l = längd
const skedSvg = (l, blank = 0) => { const sk = l * 0.6, rx = l * 0.2, ry = l * 0.145;
  return `<path d="M0 ${f1(-l * 0.035)} L${f1(sk)} ${f1(-l * 0.028)} L${f1(sk)} ${f1(l * 0.028)} L0 ${f1(l * 0.035)} Q${f1(-l * 0.04)} 0 0 ${f1(-l * 0.035)}Z" fill="#C9CED6" stroke="#9AA2AE" stroke-width="${f1(l * 0.018)}"/>
    <ellipse cx="${f1(sk + rx * 0.92)}" cy="0" rx="${f1(rx)}" ry="${f1(ry)}" fill="#C9CED6" stroke="#9AA2AE" stroke-width="${f1(l * 0.02)}"/>
    <ellipse cx="${f1(sk + rx * 1.0)}" cy="${f1(ry * 0.08)}" rx="${f1(rx * 0.66)}" ry="${f1(ry * 0.6)}" fill="#AEB5C1"/>
    <path d="M${f1(sk + rx * 0.45)} ${f1(-ry * 0.55)} Q${f1(sk + rx * 0.95)} ${f1(-ry * 0.85)} ${f1(sk + rx * 1.45)} ${f1(-ry * 0.5)}" fill="none" stroke="#fff" stroke-width="${f1(l * 0.028)}" stroke-linecap="round" opacity="${f1(0.75 + 0.25 * blank)}"/>
    <path d="M${f1(l * 0.08)} ${f1(-l * 0.012)} L${f1(sk * 0.85)} ${f1(-l * 0.012)}" stroke="#fff" stroke-width="${f1(l * 0.014)}" stroke-linecap="round" opacity="${f1(0.6 + 0.4 * blank)}"/>`; };
// ringasken (Sanna 2026-12-02: "ring looks clipped, i was thinking a ring like a diamond ring in a box"): en rundad ask i mjukt rosa
// med en silverring och en stor gnistrande sten. Bara fyllda former (inga tjocka strokes): kant.js lägger filtret på sakens getBBox + 10 %,
// som inte räknar med linjebredden, så den gamla ringen (en tjock stroke på en cirkel) och dess vita kant klipptes av i en fyrkant.
// Origo = askens nederkant i mitten, mått i världens px. a: locket 0 stängt … 1 öppet; ringen reser sig ur sammetsspringan; g: stenens blink.
const ASK = { kropp: '#E9A0B4', mork: '#CF7E97', ljus: '#F7C6D3', insida: '#FBDCE4', sammet: '#A8536F', sammetM: '#87405A' };
const rundRekt = (x0, y0, x1, y1, r) => `M${f1(x0 + r)} ${f1(y0)}H${f1(x1 - r)}Q${f1(x1)} ${f1(y0)} ${f1(x1)} ${f1(y0 + r)}V${f1(y1 - r)}Q${f1(x1)} ${f1(y1)} ${f1(x1 - r)} ${f1(y1)}H${f1(x0 + r)}Q${f1(x0)} ${f1(y1)} ${f1(x0)} ${f1(y1 - r)}V${f1(y0 + r)}Q${f1(x0)} ${f1(y0)} ${f1(x0 + r)} ${f1(y0)}Z`;
const ellD = (cx, cy, rx, ry) => `M${f1(cx - rx)} ${f1(cy)}a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(2 * rx)} 0a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(-2 * rx)} 0Z`;
function ringasken(a, g = 0, id = 'ak', medRing = true) {   // medRing false: katten har tagit ringen
  const W = 62, T = -66, oppen = sm((a - 0.5) / 0.5), stang = 1 - sm(a / 0.5), upp = 40 * (1 - sm((a - 0.35) / 0.65));
  const korn = `<filter id="${id}-korn" x="-0.2" y="-0.2" width="1.4" height="1.4"><feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="2" seed="5"/>
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.6 0.72"/><feComposite in2="SourceAlpha" operator="in" result="k"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="k"/></feMerge></filter>`;
  // kritdrag: några ljusa sneda streck i fyllningen (fyllda smala former, inte strokes)
  const drag = (x0, y0, n, l) => Array.from({ length: n }, (_, k) => { const x = x0 + k * 13 + 4 * slump(k * 2.1), y = y0 + 6 * slump(k * 3.7); return `<path d="M${f1(x)} ${f1(y)}l${f1(l * 0.5)} ${f1(-l * 0.86)}l2.4 1.4l${f1(-l * 0.5)} ${f1(l * 0.86)}Z" fill="#fff" opacity="0.22"/>`; }).join('');
  // locket öppet: insidan står upp bakom (gångjärnet i bakkanten)
  const lockIn = oppen > 0.01 ? `<path d="${rundRekt(-W + 3, T - 64 * oppen, W - 3, T + 2, 16 * oppen + 2)}" fill="${ASK.kropp}"/><path d="${rundRekt(-W + 11, T - 56 * oppen, W - 11, T, 11 * oppen + 1)}" fill="${ASK.insida}"/>` : '';
  // ringen: silverband (ellips minus ellips, fyllt) och stenen ovanpå, reser sig ur springan
  const ry = T - 28 + upp, ring = `<path d="${ellD(0, ry, 23, 27)} ${ellD(0, ry + 1, 14.5, 18.5)}" fill="#C9CED6" fill-rule="evenodd"/>
    <path d="M-21 ${f1(ry - 4)}Q-19 ${f1(ry - 24)} -4 ${f1(ry - 27)}L-3 ${f1(ry - 22)}Q-14 ${f1(ry - 19)} -15 ${f1(ry - 4)}Z" fill="#fff" opacity="0.8"/>
    <path d="${ellD(0, ry, 23, 27)} ${ellD(-2.5, ry - 1, 18, 22.5)}" fill="#AEB5C1" fill-rule="evenodd" opacity="0.55"/>
    <path d="M-7 ${f1(ry - 26)}L7 ${f1(ry - 26)}L9 ${f1(ry - 33)}L-9 ${f1(ry - 33)}Z" fill="#AEB5C1"/>`;
  const gy = ry - 33, sten = `<path d="M-19 ${f1(gy - 12)}L-11 ${f1(gy - 22)}H11L19 ${f1(gy - 12)}L0 ${f1(gy + 4)}Z" fill="#CFEAFB"/>
    <path d="M-19 ${f1(gy - 12)}H19L0 ${f1(gy + 4)}Z" fill="#A8D3F0"/><path d="M-6 ${f1(gy - 12)}L0 ${f1(gy + 4)}L6 ${f1(gy - 12)}Z" fill="#E6F5FE"/>
    <path d="M-11 ${f1(gy - 22)}L-6 ${f1(gy - 12)}H6L11 ${f1(gy - 22)}Z" fill="#F4FBFF"/><path d="M-9 ${f1(gy - 19)}L-5 ${f1(gy - 14)}L-3 ${f1(gy - 19)}Z" fill="#fff" opacity="${f1(0.7 + 0.3 * g)}"/>`;
  const sammet = `<path d="${rundRekt(-W + 6, T - 8, W - 6, T + 10, 9)}" fill="${ASK.sammet}"/><path d="M-30 ${T - 1}H30V${T + 3}H-30Z" fill="${ASK.sammetM}"/>`;
  const front = `<path d="${rundRekt(-W, T, W, 0, 15)}" fill="${ASK.kropp}"/><path d="${rundRekt(-W, -20, W, 0, 15)}" fill="${ASK.mork}"/><path d="M${-W + 8} ${T + 2}H${W - 8}V${T + 9}H${-W + 8}Z" fill="${ASK.ljus}"/>
    ${drag(-W + 8, -26, 9, 24)}<path d="M-9 ${T + 14}H9V${T + 26}Q0 ${T + 31} -9 ${T + 26}Z" fill="#C9CED6"/>`;   // låset i silver
  // locket stängt: kupigt lock ovanpå, plattas till mot gångjärnet när det öppnas
  const lockUt = stang > 0.01 ? `<path d="${rundRekt(-W - 2, T - 26 * stang, W + 2, T + 6, 14 * stang + 3)}" fill="${ASK.kropp}"/><path d="M${-W + 10} ${f1(T - 20 * stang)}H${W - 10}V${f1(T - 14 * stang)}H${-W + 10}Z" fill="${ASK.ljus}" opacity="0.8"/>` : '';
  return `<defs>${korn}</defs><g filter="url(#${id}-korn)">${lockIn}${sammet}${a > 0.3 && medRing ? ring + sten : ''}${front}${lockUt}</g>`;
}
// ringen på kattens högra tass (Sanna 2026-12-02: "cat putting ring on tass"): ett silverband runt handleden på den synliga arm-r,
// ritat i armbildens egna koordinater (kaj-arm-r.png, 1024-riggen), så att det följer armen, ligger utanpå tassen och får figurens vita kant.
// Anropas efter fig.rita(...) varje bildruta. m 0 = upprätt ring där tassen tog den (L0 i armens koordinater), 1 = bandet runt handleden.
// glans 0–1 = en mjuk glimt i stenen. Samma katt-rigg i alla scener: ringTass(F.katt) räcker där tassen syns efter månen.
const RT = { led: [866, 615], axel: 28.4, rx: 38, ry: 12 };   // ytterst på den ljusa tassen, så att ringen syns också när armen vinkar bakom kroppen (06d, 10a)
function ringTass(fig, m = 1, L0 = null, glans = 0) {
  fig.g.querySelectorAll('.ringtass').forEach(e => e.remove());
  const el = [...fig.g.querySelectorAll('image.arm-r')].find(e => +e.getAttribute('opacity') > 0.5) || fig.g.querySelector('image.arm-r');
  if (!el) return;
  const cm = document.getElementById('kamera').getCTM().inverse().multiply(el.getCTM()), sk = Math.hypot(cm.a, cm.b), phi = Math.atan2(cm.b, cm.a) * 57.2958;
  const [lx, ly] = L0 && m < 1 ? [lerp(L0[0], RT.led[0], m), lerp(L0[1], RT.led[1], m)] : RT.led;
  let mal = RT.axel + 90; while (mal - -phi > 90) mal -= 180; while (mal - -phi < -90) mal += 180;   // ellipsen är symmetrisk: vrid den kortaste vägen
  const rx = lerp(23 / sk, RT.rx, m), ry = lerp(27 / sk, RT.ry, m), rot = lerp(-phi, mal, m), ix = rx * lerp(0.63, 0.86, m), iy = ry * lerp(0.685, 0.35, m);
  // stenen på bandets övre ände i bild, eller den ände som är längst från kroppen när bandet ligger ner, så att den aldrig hamnar mot hjälmen när armen vinkar
  const kam = document.getElementById('kamera').getCTM().inverse(), vp = (M, x, y) => [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f];
  const [bx] = vp(kam.multiply(el.parentNode.getCTM()), 512, 470), mr = mal / 57.2958;
  const [p1, p0] = [1, -1].map(sg => vp(cm, RT.led[0] + sg * (rx + 3) * Math.cos(mr), RT.led[1] + sg * (rx + 3) * Math.sin(mr)));
  const sida = Math.abs(p1[1] - p0[1]) > Math.abs(p1[0] - p0[0]) ? (p1[1] < p0[1] ? 1 : -1) : (Math.abs(p1[0] - bx) > Math.abs(p0[0] - bx) ? 1 : -1);   // stående band: övre änden; liggande: bort från kroppen
  const st = lerp(19 / sk, 22, m), [sx, sy] = [lerp(0, sida * (rx + 3), m), lerp(-ry - 4 / sk, 0, m)], sv = lerp(0, sida * 90, m);
  const sten = `<g transform="translate(${f1(sx)} ${f1(sy)}) rotate(${f1(sv)}) scale(${f1(st / 19)})"><path d="M-19 -12L-11 -22H11L19 -12L0 4Z" fill="#CFEAFB"/><path d="M-19 -12H19L0 4Z" fill="#A8D3F0"/><path d="M-6 -12L0 4L6 -12Z" fill="#E6F5FE"/></g>`;
  const ring = `<path d="${ellD(0, 0, rx, ry)} ${ellD(0, ry * 0.04, ix, iy)}" fill="#C9CED6" fill-rule="evenodd" stroke="#7F889A" stroke-width="${f1(lerp(3 / sk, 5, m))}"/><path d="${ellD(0, 0, rx, ry)} ${ellD(-rx * 0.1, -ry * 0.04, rx * 0.8, ry * 0.8)}" fill="#AEB5C1" fill-rule="evenodd" opacity="0.55"/>`;
  const g = glans > 0.01 ? silverGnista(sx, sy - 10, 26 * glans, 40 * glans) : '';
  el.insertAdjacentHTML('afterend', `<g class="ringtass" transform="${el.getAttribute('transform') || ''}"><g transform="translate(${f1(lx)} ${f1(ly)}) rotate(${f1(rot)})">${ring}${sten}${g}</g></g>`);
}
// --- Silverracet (Sanna 2026-12-03): skattkistan med silvermynt och silvermedaljen. Bara fyllda former (kant.js, se ringasken). -------
const stjD = (cx, cy, R, r, n = 5) => 'M' + Array.from({ length: 2 * n }, (_, k) => { const v = Math.PI * k / n - Math.PI / 2, q = k % 2 ? r : R; return `${f1(cx + q * Math.cos(v))} ${f1(cy + q * Math.sin(v))}`; }).join('L') + 'Z';
// silvermyntet: (0, 0) = mitten, r = radie, blank 0–1 = glansen, platt 0 = framifrån … 1 = liggande (sett snett ovanifrån)
const myntSvg = (r, blank = 0, platt = 0) => { const ry = r * (1 - 0.62 * platt), t = r * 0.16 * (0.4 + 0.6 * platt);
  return `<ellipse cy="${f1(t)}" rx="${f1(r)}" ry="${f1(ry)}" fill="#8E97A5"/><ellipse rx="${f1(r)}" ry="${f1(ry)}" fill="#C9CED6"/>
    <path d="${ellD(0, 0, r * 0.8, ry * 0.8)} ${ellD(0, 0, r * 0.68, ry * 0.68)}" fill="#AEB5C1" fill-rule="evenodd"/>
    <g transform="scale(1 ${f1(ry / r)})"><path d="${stjD(0, r * 0.03, r * 0.42, r * 0.18)}" fill="#AEB5C1"/></g>
    <path d="M${f1(-r * 0.78)} ${f1(-ry * 0.1)} Q${f1(-r * 0.7)} ${f1(-ry * 0.74)} ${f1(-r * 0.12)} ${f1(-ry * 0.86)} L${f1(-r * 0.1)} ${f1(-ry * 0.7)} Q${f1(-r * 0.56)} ${f1(-ry * 0.6)} ${f1(-r * 0.62)} ${f1(-ry * 0.08)} Z" fill="#fff" opacity="${f1(0.55 + 0.45 * blank)}"/>`; };
// skattkistan: origo = nederkanten i mitten (världens px). a: locket 0 stängt … 1 öppet, mynten reser sig ur kistan; g: glansen på mynten.
// Varmt trä med mörka band och ett silverlås. Inget annat på kistan är silver, så att mynten blänker mest.
const KISTA = { tra: '#C17C3E', traM: '#A2622C', traL: '#D9995A', band: '#6E4424', insida: '#4A2C17' };
const KISTA_MYNT = [[-46, -4, 0.9], [-24, -14, 1], [0, -19, 1.05], [24, -13, 0.95], [46, -3, 0.9], [-34, 4, 1], [-11, 2, 1.05], [12, 3, 1], [35, 5, 0.95], [-12, -32, 1], [12, -31, 0.95]];
function skattkista(a, g = 0, id = 'ki', medMynt = true) {
  const W = 78, T = -74, oppen = sm((a - 0.15) / 0.5), stang = 1 - sm(a / 0.45), upp = 30 * (1 - sm((a - 0.3) / 0.7));   // locken överlappar, så att det aldrig saknas
  const korn = `<filter id="${id}-korn" x="-0.2" y="-0.3" width="1.4" height="1.6"><feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="2" seed="7"/>
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.6 0.48"/><feComposite in2="SourceAlpha" operator="in" result="k"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="k"/></feMerge></filter>`;
  const plankor = (y0, y1) => [0.33, 0.66].map(k => `<path d="M${-W + 4} ${f1(lerp(y0, y1, k) - 1.5)}H${W - 4}V${f1(lerp(y0, y1, k) + 1.5)}H${-W + 4}Z" fill="${KISTA.traM}" opacity="0.7"/>`).join('');
  const band = (y0, y1) => [-0.62, 0.62].map(k => `<path d="M${f1(k * W - 8)} ${f1(y0)}H${f1(k * W + 8)}V${f1(y1)}H${f1(k * W - 8)}Z" fill="${KISTA.band}"/>`).join('');
  // locket öppet: insidan av locket står upp bakom (gångjärnet i bakkanten)
  const lh = 62 * oppen, lockIn = oppen > 0.01 ? `<path d="${rundRekt(-W, T - lh - 4, W, T + 4, Math.min(24, lh / 2 + 4))}" fill="${KISTA.tra}"/>
    <path d="${rundRekt(-W + 9, T - lh + 5, W - 9, T, Math.min(16, lh / 2 + 1))}" fill="${KISTA.traM}"/>${band(T - lh - 2, T + 2)}` : '';
  const ins = `<path d="${rundRekt(-W + 6, T - 6, W - 6, T + 14, 8)}" fill="${KISTA.insida}"/>`;
  const hog = medMynt && a > 0.25 ? KISTA_MYNT.map(([x, y, s], k) => `<g transform="translate(${x} ${f1(T + y + upp)})">${myntSvg(21 * s, g * (0.5 + 0.5 * Math.sin(k * 2.3 + g * 6)), 0.75)}</g>`).join('') : '';
  const front = `<path d="${rundRekt(-W, T, W, 0, 10)}" fill="${KISTA.tra}"/><path d="${rundRekt(-W, -16, W, 0, 10)}" fill="${KISTA.traM}"/>${plankor(T, 0)}
    <path d="M${-W + 6} ${T + 2}H${W - 6}V${T + 8}H${-W + 6}Z" fill="${KISTA.traL}"/>${band(T, 0)}
    <path d="${rundRekt(-13, T - 4, 13, T + 24, 5)}" fill="#C9CED6"/><path d="${rundRekt(-13, T + 16, 13, T + 24, 4)}" fill="#9AA2AE"/><circle cx="0" cy="${T + 9}" r="4" fill="#6E7685"/><path d="M-1.6 ${T + 10}H1.6V${T + 17}H-1.6Z" fill="#6E7685"/>`;
  // locket stängt: kupigt lock ovanpå
  const lockUt = stang > 0.01 ? `<path d="${rundRekt(-W - 3, T - 40 * stang, W + 3, T + 6, 30 * stang + 4)}" fill="${KISTA.tra}"/>
    <path d="M${-W + 14} ${f1(T - 33 * stang)}H${W - 14}V${f1(T - 26 * stang)}H${-W + 14}Z" fill="${KISTA.traL}" opacity="0.8"/>${band(T - 38 * stang, T + 6)}` : '';
  return `<defs>${korn}</defs><g filter="url(#${id}-korn)">${lockIn}${ins}${hog}${front}${lockUt}</g>`;
}
// silvermedaljen: origo = där bandet möts bakom nacken (mitt överst), l = hela längden. Bandet i kobolt (refrängens himmel), skivan i silver
// med en upphöjd stjärna. blank 0–1 = glansen.
const medaljSvg = (l, blank = 0, hals = false) => { const bw = l * 0.2, by = l * (hals ? 0.5 : 0.6), r = l * 0.24, cy = by + r * 0.95;
  // bandet runt halsen (Sanna 2026-12-03: "make medals hang around neck better"): två böjda remsor från halsens sidor, som följer kroppens
  // runda form ut och ner och möts över skivan; överst går de in under hjälmens krage (medaljPa lägger medaljen under kragen)
  // hals: på figuren (medaljPa) går banden ut vidare runt halsen, kommer fram under kragens sidor och böjer in mot bröstet som ett U,
  // så att skivan hänger högt på bröstet i stället för nere på magen (Sanna 2026-12-03: "place medals better around neck of animals")
  const strip = (sg, w, c) => { const sx = sg * l * (hals ? 0.68 : 0.5), bx = sg * bw * 0.3, kx = sg * l * (hals ? 0.62 : 0.47), ky = by * (hals ? 0.62 : 0.45), y0 = -l * (hals ? 0.03 : 0.06);
    return `<path d="M${f1(sx - sg * w / 2)} ${f1(y0)} Q${f1(kx - sg * w / 2)} ${f1(ky)} ${f1(bx - sg * w / 2)} ${f1(by)} L${f1(bx + sg * w / 2)} ${f1(by)} Q${f1(kx + sg * w / 2)} ${f1(ky)} ${f1(sx + sg * w / 2)} ${f1(y0)} Z" fill="${c}"/>`; };
  // hals (Sanna 2026-12-03: "polish medal so it really goes all around animal neck. dont show necklace back and much wider"): ett brett band
  // som ett U över bröstet från kroppens ena kant till den andra (ändarna vid siluetten, där bandet viker runt halsen och mörknar),
  // ingen båge bakom halsen. Mittlinjen är en kvadratisk kurva per sida, bredden smalnar lite mot kanten (bandet vänder bort).
  const krage = sg => { const A = [sg * l * 1.3, -l * 0.5], C = [sg * l * 0.95, by * 1.05], B = [sg * bw * 0.25, by], n = 14, W = bw * 1.45;
    const pt = t => [(1 - t) ** 2 * A[0] + 2 * t * (1 - t) * C[0] + t * t * B[0], (1 - t) ** 2 * A[1] + 2 * t * (1 - t) * C[1] + t * t * B[1]];
    const nv = t => { const dx = 2 * (1 - t) * (C[0] - A[0]) + 2 * t * (B[0] - C[0]), dy = 2 * (1 - t) * (C[1] - A[1]) + 2 * t * (B[1] - C[1]), d = Math.hypot(dx, dy); return [-dy / d, dx / d]; };
    const band = (t0, t1, w0, w1, off, c) => { const a = [], b = [];
      for (let i = 0; i <= n; i++) { const t = lerp(t0, t1, i / n), w = lerp(w0, w1, i / n) * W * (0.8 + 0.2 * sm(t / 0.3)), [x, y] = pt(t), [nx, ny] = nv(t);
        a.push(`${f1(x + nx * (off + w / 2))} ${f1(y + ny * (off + w / 2))}`); b.unshift(`${f1(x + nx * (off - w / 2))} ${f1(y + ny * (off - w / 2))}`); }
      return `<path d="M${a.join('L')}L${b.join('L')}Z" fill="${c}"/>`; };
    return band(0, 1, 1, 1, 0, sg < 0 ? '#2E4BB8' : '#2741A3') + band(0, 1, 0.26, 0.26, -sg * W * 0.12, '#7C95EA') + band(0, 0.16, 1.02, 1.02, 0, '#1E2F78'); };
  // Supersnabba Silver Raket (2026-12-03): "Titta, smycken!" – medaljen är nu ett silversmycke: ett halsband av silverpärlor längs samma båge
  // (runt halsen på figuren, från kroppens kant till hänget) med den runda stjärnskivan som hänge. Bandet i kobolt används inte längre.
  // pärlorna ljusare med större blänk (Sanna 2026-12-03 12:28, 1:35 "add more shine to silver things")
  const parlor = (A, C, B, n, rr) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), x = (1 - t) ** 2 * A[0] + 2 * t * (1 - t) * C[0] + t * t * B[0], y = (1 - t) ** 2 * A[1] + 2 * t * (1 - t) * C[1] + t * t * B[1];
    return `<circle cx="${f1(x)}" cy="${f1(y + rr * 0.18)}" r="${f1(rr)}" fill="#8E97A5"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="#E1E5EB"/><circle cx="${f1(x - rr * 0.32)}" cy="${f1(y - rr * 0.35)}" r="${f1(rr * 0.42)}" fill="#fff" opacity="${f1(0.7 + 0.3 * blank)}"/>`; }).join('');
  const remsa = sg => hals ? parlor([sg * l * 1.3, -l * 0.5], [sg * l * 0.95, by * 1.05], [sg * bw * 0.25, by], 12, bw * 0.4)
    : parlor([sg * l * 0.5, -l * 0.06], [sg * l * 0.47, by * 0.45], [sg * bw * 0.3, by], 8, bw * 0.4);
  const bak = '';
  return `${bak}${remsa(-1)}${remsa(1)}<path d="${rundRekt(-r * 0.32, by - r * 0.22, r * 0.32, by + r * 0.2, r * 0.08)}" fill="#AEB5C1"/>
    <circle cx="0" cy="${f1(cy + r * 0.07)}" r="${f1(r)}" fill="#8E97A5"/><circle cx="0" cy="${f1(cy)}" r="${f1(r)}" fill="#C9CED6"/>
    <path d="${ellD(0, cy, r * 0.82, r * 0.82)} ${ellD(0, cy, r * 0.72, r * 0.72)}" fill="#AEB5C1" fill-rule="evenodd"/>
    <path d="${stjD(0, cy + r * 0.04, r * 0.5, r * 0.22)}" fill="#AEB5C1"/><path d="${stjD(-r * 0.03, cy, r * 0.44, r * 0.19)}" fill="#DCE0E6"/>
    <path d="M${f1(-r * 0.8)} ${f1(cy - r * 0.1)} Q${f1(-r * 0.72)} ${f1(cy - r * 0.74)} ${f1(-r * 0.12)} ${f1(cy - r * 0.86)} L${f1(-r * 0.1)} ${f1(cy - r * 0.7)} Q${f1(-r * 0.56)} ${f1(cy - r * 0.6)} ${f1(-r * 0.62)} ${f1(cy - r * 0.08)} Z" fill="#fff" opacity="${f1(0.55 + 0.45 * blank)}"/>`; };
const svgUrl = s => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="${NS}" viewBox="0 0 200 200">${s}</svg>`);
const SKED_BILD = svgUrl(`<g transform="translate(40 150) rotate(-52)">${skedSvg(180, 1)}</g>`), RING_BILD = svgUrl(`<g transform="translate(100 184) scale(1.12)">${ringasken(1, 1, 'mk')}</g>`);
const MYNT_BILD = svgUrl(`<g transform="translate(100 100)">${myntSvg(80, 1)}</g>`), MEDALJ_BILD = svgUrl(`<g transform="translate(100 6)">${medaljSvg(176, 1)}</g>`);

// hjälmen: en klar bubbla runt huvudet och öronen med ett silverband vid halsen, i .kropp (följer böjen och sträckningen), bara fyllda
// former (kant.js). Bubblans mitt (510, 390), radie 350 i riggen: öronspetsarna (ca 266, 172) ligger innanför, bandet över axlarna (y 545–595).
const HJALM = (() => { const C = [510, 390], r = 350, ri = 334, y = 560, h = r2 => Math.sqrt(r2 * r2 - (y - C[1]) ** 2);
  const bub = (rr) => `M${f1(C[0] - h(rr))} ${y} A${rr} ${rr} 0 1 1 ${f1(C[0] + h(rr))} ${y} Z`;
  return `<g class="hjalm"><path d="${bub(r)}" fill="#D6EBFF" opacity="0.17"/><path d="${bub(r)} ${bub(ri)}" fill="#EEF5FC" fill-rule="evenodd" opacity="0.92"/>
    <path d="M250 250 Q320 120 470 92 L474 122 Q350 148 282 262 Z" fill="#fff" opacity="0.7"/><circle cx="292" cy="300" r="14" fill="#fff" opacity="0.65"/>
    <path d="M720 140 Q770 170 800 215 L782 226 Q755 188 712 160 Z" fill="#fff" opacity="0.45"/>
    <path d="M196 540 Q510 640 824 540 L824 572 Q510 676 196 572 Z" fill="#C9CED6"/><path d="M204 543 Q510 640 816 543 L816 552 Q510 650 204 552 Z" fill="#EEF1F5"/>
    <path d="M204 563 Q510 662 816 563 L816 570 Q510 670 204 570 Z" fill="#A9B0BC"/>${[300, 405, 510, 615, 720].map(x => { const k = (x - 510) / 314; return `<circle cx="${x}" cy="${f1(556 + 50 * (1 - k * k))}" r="7" fill="#AEB5C1"/>`; }).join('')}</g>`; })();
const hjalm = fig => fig.g.querySelector('.kropp').insertAdjacentHTML('beforeend', HJALM);
// medaljen på figuren (flyttat från racet-manen 2026-12-03, så att refräng 2 kan hänga den på figurerna i fönstren)
const kropp = fig => fig.g.querySelector('.kropp');
const MED_P = [512, 572], MED_L = 230;                            // medaljbandet möts vid halsen (under hjälmens band)
// lägg något i figurens .kropp (tas bort och ritas om varje bildruta)
function iKropp(fig, klass, svg, under) { fig.g.querySelectorAll('.' + klass).forEach(e => e.remove()); if (!svg) return; const h = `<g class="${klass}">${svg}</g>`, u = under && kropp(fig).querySelector(under);
  u ? u.insertAdjacentHTML('beforebegin', h) : kropp(fig).insertAdjacentHTML('beforeend', h); }
// under hjälmens krage; bandet klipps till kroppens egen form (kroppsbildens alfa som mask), så att ändarna försvinner vid siluetten
// och bandet ser ut att gå runt halsen (Sanna 2026-12-03)
let MED_N = 0;
function medaljPa(fig, sving, blank = 0) {
  const b = kropp(fig).querySelector('image[href*="-body"]') || kropp(fig).querySelector('image:not([class])'), id = fig.g.dataset.medmask || (fig.g.dataset.medmask = 'medmask' + MED_N++);
  const at = ['x', 'y', 'width', 'height', 'transform', 'href'].filter(k => b.getAttribute(k) != null).map(k => `${k}="${b.getAttribute(k)}"`).join(' ');
  iKropp(fig, 'medalj', `<defs><filter id="${id}-f"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter><mask id="${id}" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000"><image ${at} filter="url(#${id}-f)"/></mask></defs>
    <g mask="url(#${id})"><g transform="translate(${MED_P[0]} ${MED_P[1]}) rotate(${f1(sving)})">${medaljSvg(MED_L, blank, true)}</g></g>`, '.hjalm');
}

// --- flyttat från kullen/scen.js (2026-12-03), så att racet-manen kan använda samma månyta, krater, tass och böj -----------------
// tassens spets i världen (kamerans koordinater), mätt ur den synliga armbilden: kaj-arm-r.png tassen (879, 632)
function tass(fig) { const el = [...fig.g.querySelectorAll('image.arm-r')].find(e => +e.getAttribute('opacity') > 0.5) || fig.g.querySelector('image.arm-r');
  const m = $('kamera').getCTM().inverse().multiply(el.getCTM()), p = new DOMPoint(879, 632).matrixTransform(m); return [p.x, p.y]; }

// Böjen som kaninens i 064 (bojOverkropp, Sanna 2026-12-02 "look at bunny snögubbe how bunny bend down"): överkroppen (kropp, öron,
// armar, svans) vrids runt höften (512, 800) och sjunker, benen och fötterna står kvar; benet på den lyfta sidan följer med en bit,
// så att roten ligger bakom kroppen. Samma transform på alla delar behåller fästena. v > 0 = mot höger (mot skeden).
function bojKatt(fig, b) { const v = 30 * b, k = Math.abs(v) / 30; if (k < 1e-4) return;
  fig.g.querySelectorAll(':is(.katt, .figuren) > .kropp, :is(.katt, .figuren) > [class^="ear-"], :is(.katt, .figuren) > [class^="arm-"], :is(.katt, .figuren) > .tail')
    .forEach(e => e.getAttribute('opacity') !== '0' && e.setAttribute('transform', `translate(0 ${(40 * k).toFixed(3)}) rotate(${v.toFixed(3)} 512 800) ${e.getAttribute('transform') || ''}`));
  fig.g.querySelectorAll(`:is(.katt, .figuren) > .leg-${v < 0 ? 'r' : 'l'}`)
    .forEach(e => e.setAttribute('transform', `translate(${(14 * Math.sign(v) * k).toFixed(3)} ${(-32 * k).toFixed(3)}) ${e.getAttribute('transform') || ''}`)); }

const KRATER = [1600, 925];                            // kraterns mitt (gamla månscenen): asken står på botten, främre kanten ritas framför askens fot

// månytan: horisont med mjuka kullar, några stora mjuka kratrar, jorden i himlen. Allt fyllda former med kritkorn.
function manytan() {   // varmare, lite gul månyta (Sanna 2026-12-03: "moon and star can be a bit more yellowish")
  const korn = `<filter id="mankorn" x="-0.05" y="-0.05" width="1.1" height="1.1"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9"/>
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.4 0.62"/><feComposite in2="SourceAlpha" operator="in" result="k"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="k"/></feMerge></filter>
    <clipPath id="jordklipp"><circle cx="1560" cy="140" r="70"/></clipPath>`;
  const hor = (y0, a, f, ff) => `M-400 1300 L-400 ${y0} ` + Array.from({ length: 33 }, (_, i) => { const x = -400 + i * 90; return `L${x} ${f1(y0 + a * Math.sin(x * f + ff) + 0.5 * a * Math.sin(x * f * 2.3 + 1))}`; }).join(' ') + ' L2520 1300 Z';
  const krater = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx * 1.12}" ry="${ry * 1.25}" fill="#E3DAB6"/><ellipse cx="${x}" cy="${y + ry * 0.1}" rx="${rx}" ry="${ry}" fill="#BBAF85"/>
    <path d="M${x - rx} ${y + ry * 0.1} A${rx} ${ry} 0 0 0 ${x + rx} ${y + ry * 0.1} L${x + rx * 0.9} ${y + ry * 0.25} A${rx * 0.9} ${ry * 0.8} 0 0 1 ${x - rx * 0.9} ${y + ry * 0.25} Z" fill="#EFE8CE"/>`;
  const streck = Array.from({ length: 70 }, (_, k) => { const x = -300 + slump(k * 1.7) * 2500, y = 660 + slump(k * 2.9) * 420, l = 30 + 40 * slump(k * 5.3); return `<path d="M${f1(x)} ${f1(y)}l${f1(l)} ${f1(-l * 0.28)}l1 4l${f1(-l)} ${f1(l * 0.28)}Z" fill="#fff" opacity="0.16"/>`; }).join('');
  const jorden = `<circle cx="1560" cy="140" r="77" fill="#fff"/><g clip-path="url(#jordklipp)"><circle cx="1560" cy="140" r="70" fill="#4C9BE6"/>
    <path d="M1505 90 Q1540 75 1560 100 Q1575 125 1545 140 Q1520 155 1500 135 Z" fill="#6CC66B"/><path d="M1575 155 Q1610 140 1625 165 Q1615 200 1585 195 Q1565 180 1575 155 Z" fill="#6CC66B"/>
    <path d="M1590 80 Q1610 75 1620 90 Q1605 100 1590 92 Z" fill="#6CC66B"/><ellipse cx="1545" cy="185" rx="30" ry="7" fill="#fff" opacity="0.7"/><ellipse cx="1600" cy="115" rx="22" ry="5" fill="#fff" opacity="0.6"/>
    <path d="M1500 140 A62 62 0 0 1 1560 78 L1560 86 A54 54 0 0 0 1508 140 Z" fill="#fff" opacity="0.35"/></g>`;
  return `<defs>${korn}</defs><image href="/assets/bakgrunder/stjarnhimlen/kod-rymd.jpg" x="-260" y="-230" width="2440" height="1362" preserveAspectRatio="none"/>${jorden}
    <g filter="url(#mankorn)"><path d="${hor(640, 14, 0.004, 0.5)}" fill="#EAE2C4"/><path d="${hor(690, 10, 0.006, 2.1)}" fill="#DBD0A9"/>
    ${krater(250, 760, 170, 26)}${krater(1240, 712, 110, 16)}${krater(1900, 780, 150, 24)}${krater(720, 1040, 200, 32)}${streck}</g>`;
}
const KR_BAK = ([x, y] = KRATER) => { return `<g filter="url(#mankorn)"><ellipse cx="${x}" cy="${y}" rx="205" ry="56" fill="#E3DAB6"/><ellipse cx="${x}" cy="${y + 4}" rx="180" ry="42" fill="#BBAF85"/></g>`; };
const KR_FRAM = ([x, y] = KRATER) => { return `<g filter="url(#mankorn)"><path d="M${x - 205} ${y + 2} Q${x} ${y - 30} ${x + 205} ${y + 2} A205 56 0 0 1 ${x - 205} ${y + 2} Z" fill="#EFE8CE"/>
  <path d="M${x - 190} ${y + 4} Q${x} ${y - 26} ${x + 190} ${y + 4} L${x + 190} ${y + 10} Q${x} ${y - 18} ${x - 190} ${y + 10} Z" fill="#fff" opacity="0.45"/></g>`; };   // främre kanten höjer sig: täcker askens nedre halva

// --- stjärnan med ansikte (mållinjen i ../resan/, medaljerna i ../racet-manen/; flyttad hit 2026-12-03). Kräver filtret #gulare i defs (scenens ready).
// stjärnan från mållinjen (Sannas stjarna-2.png) med ansikte i kod (som stjärndansen); (x, y) = mitten, r = radie i världen
const STJ_BILD = { f: A + 'bakgrunder/stjarnhimlen-saker/stjarna-2.png', w: 349, h: 347, c: [174, 189] }, STJ_M = '#3c4254';
function stjarna(x, y, r, v = 0, glad = 0) {
  const s = r / 160, oga = xx => glad > 0.5 ? `<path d="M${xx - 15} 172Q${xx} 154 ${xx + 15} 172" fill="none" stroke="${STJ_M}" stroke-width="8" stroke-linecap="round"/>`
    : `<ellipse cx="${xx}" cy="168" rx="12" ry="16" fill="${STJ_M}"/><circle cx="${xx + 4}" cy="162" r="5" fill="#fff"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(v)}) scale(${s.toFixed(4)}) translate(${-STJ_BILD.c[0]} ${-STJ_BILD.c[1]})"><image href="${STJ_BILD.f}" width="${STJ_BILD.w}" height="${STJ_BILD.h}" filter="url(#gulare)"/>
    <g fill="#e9a3b4" opacity="0.7"><ellipse cx="114" cy="196" rx="17" ry="11"/><ellipse cx="234" cy="196" rx="17" ry="11"/></g>${oga(140)}${oga(208)}<path d="M158 198Q174 215 190 198" fill="none" stroke="${STJ_M}" stroke-width="8" stroke-linecap="round"/></g>`;
}

// flyttad från racet-manen/scen.js (2026-12-03), så att samlingen i slutet kan visa rymdvarelserna som märke
// --- rymdvarelsen (i kod, bara fyllda former för kant.js; ansiktet med streck som de andra kodansiktena) -------------------------------
// Mintgrön mask i tre ringar och ett runt huvud, två antenner med gula kulor. Origo = mitten av hålet, y uppåt negativt; AS = skalan.
// Supersnabba Silver Raket (2026-12-03): kulorna i silver ("Supersnälla silver aliens"); ALIEN2 = den andra, lila, i vers 2 och samlingen.
// Silverkroppar (Sanna 2026-12-03 feedback 1:07 "make aliens silver"): kroppen i silver med krit-glans, mint och lila finns kvar som en
// aning i magen, i antennkulorna och i kinderna, så att de två går att skilja åt.
const ALIEN = { kropp: '#AEB7C6', mork: '#7A8496', mage: '#D4EEDD', kula: '#8EDCA6', kind: '#F2A3B5', linje: '#2E3440', glans: '#FFFFFF' }, AS = 0.85, A_TOPP = -339;
const ALIEN2 = { ...ALIEN, mage: '#E2D8FA', kula: '#BCA6F0', kind: '#E9A6D2' };
// glansen på rymdvarelsernas huvuden (Sanna 2026-12-03 21:28, 1:03 "add shine effect"): ett ljust svep över blänket och en liten glimt var 2,6 s
function glimtHuvud(t, x, y) { const u = ((t % 2.6) + 2.6) % 2.6 / 0.55; if (u >= 1) return ''; const k = Math.sin(Math.PI * u), r = 15 * k;
  return `<path d="M${f1(x - 50)} ${f1(y + 18)} Q${f1(x - 40)} ${f1(y - 14)} ${f1(x - 6)} ${f1(y - 20)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${f1(0.55 * k)}"/>
    <path d="M${f1(x)} ${f1(y - r)}Q${f1(x + r * .15)} ${f1(y - r * .15)} ${f1(x + r)} ${f1(y)}Q${f1(x + r * .15)} ${f1(y + r * .15)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * .15)} ${f1(y + r * .15)} ${f1(x - r)} ${f1(y)}Q${f1(x - r * .15)} ${f1(y - r * .15)} ${f1(x)} ${f1(y - r)}Z" fill="#fff" opacity="${f1(0.9 * k)}" transform="rotate(${f1(25 * u)} ${f1(x)} ${f1(y)})"/>`; }
function alienSvg(t, { vagga = 1, glad = 0, munO = 0, blick = [0, 0], vink = 0, huk = 0, pal = ALIEN } = {}) {
  const sv = i => vagga * (6 + 4 * i) * Math.sin(2 * Math.PI * (t - 0.18 * i) / 1.3), hy = -238 + 26 * huk, hx = sv(3);
  // Sanna 2026-12-03 17:25, 1:33 "polish shapes a bit": ringarna överlappar mer (en mjuk kropp, inte lösa kulor), smalnar av mot huvudet
  const ringar = [[-46, 54, 44], [-106, 48, 41], [-160, 42, 38]].map(([y, rx, ry], i) => `<ellipse cx="${f1(sv(i))}" cy="${f1(y + 8 * huk * i / 2)}" rx="${rx}" ry="${ry}" fill="${pal.kropp}"/>
    <ellipse cx="${f1(sv(i))}" cy="${f1(y + 8 * huk * i / 2 + ry * 0.72)}" rx="${f1(rx * 0.8)}" ry="${f1(ry * 0.3)}" fill="${pal.mork}" opacity="0.55"/>
    <ellipse cx="${f1(sv(i) - rx * 0.1)}" cy="${f1(y + 8 * huk * i / 2 + 2)}" rx="${f1(rx * 0.5)}" ry="${f1(ry * 0.5)}" fill="${pal.mage}"/>
    <path d="M${f1(sv(i) - rx * 0.78)} ${f1(y + 8 * huk * i / 2 - ry * 0.05)} Q${f1(sv(i) - rx * 0.7)} ${f1(y + 8 * huk * i / 2 - ry * 0.72)} ${f1(sv(i) - rx * 0.1)} ${f1(y + 8 * huk * i / 2 - ry * 0.86)}" fill="none" stroke="${pal.glans || '#fff'}" stroke-width="${f1(ry * 0.2)}" stroke-linecap="round" opacity="0.55"/>`).reverse().join('');
  const ant = s => { const bx = hx + s * 22, by = hy - 58, v = s * (14 + 16 * vink * Math.sin(2 * Math.PI * t / 0.5)) * Math.PI / 180, L = 70, tx = bx + s * 26 + Math.sin(v) * L, ty = by - Math.cos(v) * L;
    return `<path d="M${f1(bx - 9)} ${f1(by + 10)} Q${f1(bx + s * 4)} ${f1(by - 34)} ${f1(tx - 4)} ${f1(ty + 4)} L${f1(tx + 4)} ${f1(ty + 4)} Q${f1(bx + s * 16)} ${f1(by - 28)} ${f1(bx + 9)} ${f1(by + 10)} Z" fill="${pal.mork}" stroke="${pal.mork}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="${f1(tx)}" cy="${f1(ty)}" r="16" fill="${pal.kula}"/><path d="M${f1(tx - 13)} ${f1(ty + 6)} A16 16 0 0 0 ${f1(tx + 13)} ${f1(ty + 6)}" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" opacity="0.12"/><circle cx="${f1(tx - 5)}" cy="${f1(ty - 6)}" r="4.5" fill="#fff" opacity="0.85"/>`; };
  const blink = (t % 2.9) < 0.12, oga = s => { const x = hx + s * 27 + blick[0], y = hy - 10 + blick[1];
    return glad > 0.5 || blink ? `<path d="M${f1(x - 13)} ${f1(y + 3)} Q${f1(x)} ${f1(y - 13)} ${f1(x + 13)} ${f1(y + 3)}" fill="none" stroke="${pal.linje}" stroke-width="6" stroke-linecap="round"/>`
      : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="13" ry="17" fill="${pal.linje}"/><circle cx="${f1(x - 4)}" cy="${f1(y - 6)}" r="5" fill="#fff"/><circle cx="${f1(x + 4)}" cy="${f1(y + 6)}" r="2" fill="#fff"/>`; };
  const mun = munO > 0.1 ? `<ellipse cx="${f1(hx + blick[0] * 0.5)}" cy="${f1(hy + 26)}" rx="${f1(7 + 3 * munO)}" ry="${f1(6 + 6 * munO)}" fill="#7A3B4A"/>`
    : `<path d="M${f1(hx - 14 + blick[0] * 0.5)} ${f1(hy + 20)} Q${f1(hx + blick[0] * 0.5)} ${f1(hy + 34 + 6 * glad)} ${f1(hx + 14 + blick[0] * 0.5)} ${f1(hy + 20)}" fill="none" stroke="${pal.linje}" stroke-width="5.5" stroke-linecap="round"/>`;
  return `${ringar}${ant(-1)}${ant(1)}<ellipse cx="${f1(hx)}" cy="${f1(hy)}" rx="74" ry="${f1(66 - 6 * huk)}" fill="${pal.kropp}"/>
    <ellipse cx="${f1(hx)}" cy="${f1(hy + 4)}" rx="58" ry="${f1(48 - 5 * huk)}" fill="${pal.mage}" opacity="0.45"/>
    <path d="M${f1(hx - 58)} ${f1(hy - 12)} Q${f1(hx - 52)} ${f1(hy - 52)} ${f1(hx - 12)} ${f1(hy - 60)}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="0.6"/><circle cx="${f1(hx + 40)}" cy="${f1(hy - 42)}" r="6" fill="#fff" opacity="0.7"/>${glimtHuvud(t, hx + 40, hy - 42)}
    <g fill="${pal.kind}" opacity="0.75"><ellipse cx="${f1(hx - 48)}" cy="${f1(hy + 14)}" rx="13" ry="8"/><ellipse cx="${f1(hx + 48)}" cy="${f1(hy + 14)}" rx="13" ry="8"/></g>${oga(-1)}${oga(1)}${mun}`;
}
const ALIEN_BILD = svgUrl(`<g transform="translate(62 176) scale(0.5)">${alienSvg(0.6, { glad: 1, vagga: 0 })}</g><g transform="translate(140 182) scale(0.5)">${alienSvg(1.1, { glad: 1, vagga: 0, pal: ALIEN2 })}</g>`);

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
