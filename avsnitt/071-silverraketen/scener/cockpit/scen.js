// 071 Silversången 03d: inne i silverraketen på "Tre, två, ett" (Sanna 2026-12-02: "we see inside the rocket the cat and control
// panel on takeoff, then the fire of engine"). Allt i kod: mellangrå silvervägg, ett runt fönster med den koboltblå himlen, en
// kontrollpanel med tre lampor och en stor gul knapp. Katten sitter bakom panelen, lamporna tänds och klistermärkena 3 · 2 · 1 slås upp
// på orden, på "ett" trycker katten på knappen och allt skakar till. Sångtid 22,3–23,8; sedan resan (närbild på motorn).
const T0 = 22.3, T1 = 23.89, ORD = [22.3, 22.9, 23.5], TRYCK = 23.5;
window.DURATION = T1 - T0; window.SANG = [T0, T1];
const VAGG = '#9AA3B1', RING = '#7C8595', PANEL = '#B9C1CD', LAMPA_AV = '#6F7786', GUL = '#FFD23F', HIMMEL = '#86CFF0'   /* ljusblå himmel, som remsans botten (bilddesign 05, Sanna 2026-12-02; förut den gröna väggen) */;
const KNAPP = [1250, 716],   // knappen står på panelens överkant, så att tassen når den ovanifrån
      LAMPOR = [[430, 880], [560, 880], [690, 880]], FONSTER = [1520, 330, 165];
let F, FT;

// väggen: platt mellangrå silver med några ljusare sneda kritdrag (bestämda, samma varje rendering)
const drag = Array.from({ length: 70 }, (_, i) => { const x = -100 + 2100 * slump(i * 1.3), y = -80 + 1200 * slump(i * 2.9), l = 120 + 220 * slump(i * 4.1);
  return `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + l * 0.87)}" y2="${f1(y - l * 0.5)}" stroke="#AEB6C3" stroke-width="${f1(8 + 8 * slump(i))}" stroke-linecap="round" opacity="0.45"/>`; }).join('');
const fonsterMoln = (x, y, b) => [0, 1, 2, 3, 4].map(i => { const f = i / 4, r = b * (0.16 + 0.1 * Math.sin(f * Math.PI)); return `<circle cx="${f1(x - b / 2 + f * b)}" cy="${f1(y - r * 0.55)}" r="${f1(r)}"/>`; }).join('') + `<rect x="${f1(x - b * 0.62)}" y="${f1(y - b * 0.1)}" width="${f1(b * 1.24)}" height="${f1(b * 0.17)}" rx="${f1(b * 0.09)}"/>`;
$('vagg').innerHTML = `<rect x="-200" y="-200" width="2320" height="1480" fill="${VAGG}"/>${drag}
  <defs><clipPath id="fonsterhal"><circle cx="${FONSTER[0]}" cy="${FONSTER[1]}" r="${FONSTER[2]}"/></clipPath></defs>
  <g clip-path="url(#fonsterhal)"><rect x="${FONSTER[0] - 200}" y="${FONSTER[1] - 200}" width="400" height="400" fill="${HIMMEL}"/><g fill="#FAF3E0">${fonsterMoln(FONSTER[0] - 40, FONSTER[1] + 60, 220)}${fonsterMoln(FONSTER[0] + 110, FONSTER[1] - 40, 140)}</g></g>
  <circle cx="${FONSTER[0]}" cy="${FONSTER[1]}" r="${FONSTER[2] + 18}" fill="none" stroke="${RING}" stroke-width="40"/><circle cx="${FONSTER[0]}" cy="${FONSTER[1]}" r="${FONSTER[2] + 36}" fill="none" stroke="#AEB6C3" stroke-width="8"/>`;

function panel() {
  const lampor = LAMPOR.map(([x, y], i) => { const k = del(ORD[i], ORD[i] + 0.12, NU), g = 1 + 0.12 * bump(ORD[i], ORD[i] + 0.3, NU);
    return `${k > 0 ? `<circle cx="${x}" cy="${y}" r="${f1(56 * g)}" fill="${GUL}" opacity="${f1(0.28 * k)}"/>` : ''}<circle cx="${x}" cy="${y}" r="42" fill="${RING}"/><circle cx="${x}" cy="${y}" r="${f1(32 * g)}" fill="${k > 0.5 ? GUL : LAMPA_AV}"/><circle cx="${x - 10}" cy="${y - 11}" r="8" fill="#fff" opacity="${f1(0.25 + 0.45 * k)}"/>`; }).join('');
  const ner = 9 * puls(TRYCK, TRYCK + 0.08, TRYCK + 0.25, TRYCK + 0.4, NU), sken = bump(TRYCK, TRYCK + 0.6, NU), [kx, ky] = KNAPP;
  $('panel').innerHTML = `<path d="M90 1200 L90 790 Q90 730 160 725 L1760 725 Q1830 730 1830 790 L1830 1200 Z" fill="${PANEL}"/><path d="M110 742 L1810 742" stroke="#D3D9E1" stroke-width="16" stroke-linecap="round"/>
    ${lampor}<rect x="860" y="850" width="210" height="60" rx="30" fill="${RING}"/><rect x="878" y="864" width="174" height="32" rx="16" fill="#C9D0DA"/>
`;
  $('knapp').innerHTML = `${sken > 0 ? `<circle cx="${kx}" cy="${ky - 10}" r="${f1(90 + 50 * sken)}" fill="${GUL}" opacity="${f1(0.35 * sken)}"/>` : ''}<ellipse cx="${kx}" cy="${ky + 8}" rx="100" ry="24" fill="${RING}"/><path d="M${kx - 82} ${ky + 4 + ner} Q${kx - 82} ${ky - 58 + ner} ${kx} ${ky - 60 + ner} Q${kx + 82} ${ky - 58 + ner} ${kx + 82} ${ky + 4 + ner} Z" fill="${GUL}"/><path d="M${kx - 82} ${ky + 4 + ner} Q${kx} ${ky + 22 + ner} ${kx + 82} ${ky + 4 + ner}" fill="#E8B51F"/><ellipse cx="${kx - 30}" cy="${ky - 36 + ner}" rx="20" ry="9" fill="#fff" opacity="0.6"/>`;
}

// katten bakom panelen, tittar på lamporna. På "ett" lyfts högertassen över panelens kant och trycker ner den gula knappen ovanifrån.
// Armen ritas en gång till framför panelen (F.tass, bara armen), med samma axel, så att tassen ligger på knappen och inte bakom den.
// Axeln i bild (1166, 653); tassen vid armens vila (−40,8°, mätt ur kaj-arm-r.png) landar på knappen (1222, 700).
function katt() {
  const L = F.L, l = liv(0.6), titta = del(22.2, 22.5, NU) * (1 - del(23.05, 23.25, NU)), mot = del(23.05, 23.3, NU), glad = del(TRYCK + 0.12, TRYCK + 0.35, NU);
  const f = { ...ans(L, 'nyfiken', 'jatteglad', glad), titt: [lerp(-10 * titta, 9, mot) * (1 - glad), 9 * mot * (1 - glad)] };
  const upp = del(23.1, 23.3, NU), ner = del(TRYCK - 0.1, TRYCK, NU), tryck = 7 * puls(TRYCK, TRYCK + 0.08, TRYCK + 0.25, TRYCK + 0.4, NU);
  const ah = lerp(lerp(-70, 40, upp), 0, ner) - tryck;
  const P = pos(L, { rikt: 0.2 * mot, luta: -2.5 * mot, armar: [-70, ah] }, l);
  F.rita(f, P, false); FT.rita(f, P, false); FT.vis(upp > 0.05);
}

window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001);
  panel(); katt();
  const sk = puls(TRYCK + 0.05, TRYCK + 0.1, TRYCK + 0.12, TRYCK + 0.17, NU), z = 1.04 + 0.08 * del(TRYCK - 0.15, TRYCK + 0.15, NU);   // ett kort skak och en kort åkning på "ett", sedan helt stilla 23,67–23,89 före lyftet (granskningen D1, p. 11)
  kamera(z, 960 + 4 * Math.sin(NU * 53) * sk, 540 + 3 * Math.sin(NU * 47) * sk);
  $('over').innerHTML = ORD.map((t0, i) => klistermarke(NU, { x: 200, y: 260 + 205 * i, d: 200, t0, siffra: String(3 - i), tilt: [-5, 4, -4][i], gung: true })).join('');
  boil(NU); window.kant?.uppdatera();
};
const E = 'assets/ljud/effekter/';
window.LJUD = [...ORD.map((s, i) => ({ fil: `${E}lampa-klick/lampa-klick-${i + 1}.m4a`, t: s - T0, vol: 0.6, langd: 0.6, fadeIn: 0.002 })), { fil: `${E}klonk/klonk-1.m4a`, t: TRYCK + 0.05 - T0, vol: 0.32, langd: 0.8, fadeIn: 0.002 }];
window.ready = (async () => {
  await laddaRiggar(['katt']);
  F = ny('katt', $('figurer')); F.stall(880, 1000, 0.95);
  FT = ny('katt', $('tass')); FT.stall(880, 1000, 0.95); FT.g.classList.add('bara-arm');
  await bilderKlara(); window.seek(0); return true;
})();
