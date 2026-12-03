// 071 Silversången 03d: inne i silverraketen på "Tre, två, ett" (Sanna 2026-12-02: "we see inside the rocket the cat and control
// panel on takeoff, then the fire of engine"). Allt i kod: mellangrå silvervägg, en
// kontrollpanel med tre lampor och en stor gul knapp. Inget fönster (Sanna 2026-12-02: "remove window"). Katten sitter bakom panelen, lamporna tänds och klistermärkena 3 · 2 · 1 slås upp
// Klistermärkena 3 · 2 · 1 neutrala: ljus platta #ECEAE5, skiffergrå siffror (Sanna 2026-12-03 0:30, som discots dansmärke).
// på orden, på "ett" trycker katten på knappen och allt skakar till. Sångtid 22,3–23,8; sedan resan (närbild på motorn).
// Silverracet (2026-12-03): tillbaka i filmen på nya sångens "Tre (19,5), två (20,2), ett (21,0)", från klippet 19,27 (på slaget) till 21,3; sedan resan.
// Supersnabba Silver Raket (2026-12-03): "Tre (20,8), två (21,4), ett (22,0)", från klippet 20,57 till 22,3; sedan resan ("Wiii!" 22,5).
const T0 = 20.57, T1 = 22.3, ORD = [20.8, 21.4, 22.0], TRYCK = 22.0;
window.DURATION = T1 - T0; window.SANG = [T0, T1];
const VAGG = '#9AA3B1', RING = '#7C8595', PANEL = '#B9C1CD', LAMPA_AV = '#6F7786', GUL = '#FFD23F';
const KNAPP = [1250, 716],   // knappen står på panelens överkant, så att tassen når den ovanifrån
      LAMPOR = [[430, 880], [560, 880], [690, 880]];
let F, FT;

// väggen: platt mellangrå silver med några ljusare sneda kritdrag (bestämda, samma varje rendering)
const drag = Array.from({ length: 70 }, (_, i) => { const x = -100 + 2100 * slump(i * 1.3), y = -80 + 1200 * slump(i * 2.9), l = 120 + 220 * slump(i * 4.1);
  return `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + l * 0.87)}" y2="${f1(y - l * 0.5)}" stroke="#AEB6C3" stroke-width="${f1(8 + 8 * slump(i))}" stroke-linecap="round" opacity="0.45"/>`; }).join('');
// polerat rum (Sanna 2026-12-03 feedback 0:29 "polish interior"): rundat skrov (mörkare mot kanterna, varmt takljus bakom katten),
// skarvar med nitar, en liten skärm med stjärnor och månen och en mätare till höger (klistermärkena står till vänster), varm ton
const nitar = (x0, y0, x1, y1, n) => Array.from({ length: n }, (_, i) => { const x = lerp(x0, x1, i / (n - 1)), y = lerp(y0, y1, i / (n - 1));
  return `<circle cx="${f1(x)}" cy="${f1(y + 3)}" r="9" fill="#7C8595" opacity="0.5"/><circle cx="${f1(x)}" cy="${f1(y)}" r="8" fill="#C3CAD5"/><circle cx="${f1(x - 2.5)}" cy="${f1(y - 2.5)}" r="3" fill="#fff" opacity="0.6"/>`; }).join('');
const skarv = d => `<path d="${d}" fill="none" stroke="#838C9B" stroke-width="7" stroke-linecap="round" opacity="0.7"/><path d="${d}" fill="none" stroke="#C3CAD5" stroke-width="3" stroke-linecap="round" opacity="0.7" transform="translate(4 3)"/>`;
$('vagg').innerHTML = `<defs><radialGradient id="skrov" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#B3BBC8"/><stop offset="0.55" stop-color="${VAGG}"/><stop offset="1" stop-color="#6E7686"/></radialGradient>
  <radialGradient id="taklampa" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFE9B8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFE9B8" stop-opacity="0"/></radialGradient>
  <linearGradient id="panelfram" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C6CDD8"/><stop offset="1" stop-color="#A2AAB8"/></linearGradient>
  <linearGradient id="panelskugga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E6676" stop-opacity="0.45"/><stop offset="1" stop-color="#5E6676" stop-opacity="0"/></linearGradient></defs>
  <rect x="-200" y="-200" width="2320" height="1480" fill="url(#skrov)"/>${drag}
  <ellipse cx="900" cy="230" rx="720" ry="420" fill="url(#taklampa)"/>
  ${skarv('M-100 150 Q960 60 2020 150')}${nitar(120, 132, 1800, 132, 12)}
  ${skarv('M330 150 Q300 450 330 760')}${skarv('M1620 150 Q1650 450 1620 760')}${nitar(318, 230, 318, 660, 4)}${nitar(1632, 230, 1632, 660, 4)}
  <rect x="-200" y="-200" width="2320" height="1480" fill="none"/>`;
// mätaren på väggen till höger (skärmen med stjärnor och månen borttagen, Sanna 2026-12-03 12:28 0:31 "no window inside the control panel") (bakom panelen, aldrig bakom katten)
function vaggSaker() {
  const glo = 0.85 + 0.15 * Math.sin(NU * 3.1), tick = del(ORD[0], ORD[2] + 0.2, NU), nal = lerp(-60, 55, tick) + 3 * Math.sin(NU * 17) * del(TRYCK, TRYCK + 0.2, NU);
  const st = [[1440, 330, 7], [1520, 300, 5], [1610, 360, 6], [1470, 430, 4], [1690, 300, 5]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${f1(r * (0.8 + 0.2 * Math.sin(NU * 2.2 + i * 1.7)))}" fill="#fff" opacity="0.85"/>`).join('');
  return `<circle cx="1580" cy="610" r="70" fill="#7C8595"/><circle cx="1580" cy="610" r="58" fill="#F2F4F8"/>
    ${[-60, -30, 0, 30, 60].map(a => `<line x1="1580" y1="560" x2="1580" y2="572" stroke="#7C8595" stroke-width="5" stroke-linecap="round" transform="rotate(${a} 1580 610)"/>`).join('')}
    <line x1="1580" y1="610" x2="1580" y2="568" stroke="#E0533D" stroke-width="7" stroke-linecap="round" transform="rotate(${f1(nal)} 1580 610)"/><circle cx="1580" cy="610" r="9" fill="#7C8595"/>`;
}

function panel() {
  const lampor = LAMPOR.map(([x, y], i) => { const k = del(ORD[i], ORD[i] + 0.12, NU), g = 1 + 0.12 * bump(ORD[i], ORD[i] + 0.3, NU);
    return `${k > 0 ? `<circle cx="${x}" cy="${y}" r="${f1(56 * g)}" fill="${GUL}" opacity="${f1(0.28 * k)}"/>` : ''}<circle cx="${x}" cy="${y}" r="42" fill="${RING}"/><circle cx="${x}" cy="${y}" r="${f1(32 * g)}" fill="${k > 0.5 ? GUL : LAMPA_AV}"/><circle cx="${x - 10}" cy="${y - 11}" r="8" fill="#fff" opacity="${f1(0.25 + 0.45 * k)}"/>`; }).join('');
  const ner = 9 * puls(TRYCK, TRYCK + 0.08, TRYCK + 0.25, TRYCK + 0.4, NU), sken = bump(TRYCK, TRYCK + 0.6, NU), [kx, ky] = KNAPP;
  $('vaggsaker').innerHTML = vaggSaker();
  $('panel').innerHTML = `<path d="M90 1200 L90 790 Q90 730 160 725 L1760 725 Q1830 730 1830 790 L1830 1200 Z" fill="url(#panelfram)"/><rect x="92" y="760" width="1736" height="70" fill="url(#panelskugga)"/><path d="M110 742 L1810 742" stroke="#D3D9E1" stroke-width="16" stroke-linecap="round"/>
    ${nitar(150, 1010, 1770, 1010, 10)}
    ${[1500, 1580, 1660].map((x, i) => { const pa = i === 1 ? del(TRYCK, TRYCK + 0.15, NU) : i === 0 ? 1 : 0; return `<rect x="${x - 22}" y="850" width="44" height="80" rx="22" fill="${RING}"/><circle cx="${x}" cy="${f1(lerp(910, 870, pa))}" r="17" fill="${pa > 0.5 ? '#8FD6A0' : '#E4E8F0'}"/>`; }).join('')}
    ${lampor}<rect x="860" y="850" width="210" height="60" rx="30" fill="${RING}"/><rect x="878" y="864" width="174" height="32" rx="16" fill="#C9D0DA"/>
`;
  $('knapp').innerHTML = `${sken > 0 ? `<circle cx="${kx}" cy="${ky - 10}" r="${f1(90 + 50 * sken)}" fill="${GUL}" opacity="${f1(0.35 * sken)}"/>` : ''}<ellipse cx="${kx}" cy="${ky + 8}" rx="100" ry="24" fill="${RING}"/><path d="M${kx - 82} ${ky + 4 + ner} Q${kx - 82} ${ky - 58 + ner} ${kx} ${ky - 60 + ner} Q${kx + 82} ${ky - 58 + ner} ${kx + 82} ${ky + 4 + ner} Z" fill="${GUL}"/><path d="M${kx - 82} ${ky + 4 + ner} Q${kx} ${ky + 22 + ner} ${kx + 82} ${ky + 4 + ner}" fill="#E8B51F"/><ellipse cx="${kx - 30}" cy="${ky - 36 + ner}" rx="20" ry="9" fill="#fff" opacity="0.6"/>`;
}

// katten bakom panelen, tittar på lamporna. På "ett" lyfts högertassen över panelens kant och trycker ner den gula knappen ovanifrån.
// Armen ritas en gång till framför panelen (F.tass, bara armen), med samma axel, så att tassen ligger på knappen och inte bakom den.
// Axeln i bild (1166, 653); tassen vid armens vila (−40,8°, mätt ur kaj-arm-r.png) landar på knappen (1222, 700).
function katt() {
  const L = F.L, l = liv(0.6), titta = del(T0, T0 + 0.3, NU) * (1 - del(TRYCK - 0.45, TRYCK - 0.25, NU)), mot = del(TRYCK - 0.45, TRYCK - 0.2, NU), glad = del(TRYCK + 0.12, TRYCK + 0.35, NU);
  const f = { ...ans(L, 'nyfiken', 'jatteglad', glad), titt: [lerp(-10 * titta, 9, mot) * (1 - glad), 9 * mot * (1 - glad)] };
  const upp = del(TRYCK - 0.4, TRYCK - 0.2, NU), ner = del(TRYCK - 0.1, TRYCK, NU), tryck = 7 * puls(TRYCK, TRYCK + 0.08, TRYCK + 0.25, TRYCK + 0.4, NU);
  const ah = lerp(lerp(-70, 40, upp), 0, ner) - tryck;
  const P = pos(L, { rikt: 0.2 * mot, luta: -2.5 * mot, armar: [-70, ah] }, l);
  F.rita(f, P, false); FT.rita(f, P, false); FT.vis(upp > 0.05);
}

window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001);
  panel(); katt();
  const sk = puls(TRYCK + 0.05, TRYCK + 0.1, TRYCK + 0.12, TRYCK + 0.17, NU), z = 1.04 + 0.08 * del(TRYCK - 0.15, TRYCK + 0.15, NU);   // ett kort skak och en kort åkning på "ett", sedan helt stilla 23,67–23,89 före lyftet (granskningen D1, p. 11)
  kamera(z, 960 + 4 * Math.sin(NU * 53) * sk, 540 + 3 * Math.sin(NU * 47) * sk);
  $('over').innerHTML = `<rect width="1920" height="1080" fill="#FFB27A" opacity="0.07" style="mix-blend-mode:soft-light"/><rect width="1920" height="1080" fill="url(#vinjettc)" opacity="0.13"/>` + ORD.map((t0, i) => klistermarke(NU, { skiva: '#ECEAE5', linje: '#5E6472', x: 200, y: 260 + 205 * i, d: 200, t0, siffra: String(3 - i), tilt: [-5, 4, -4][i], gung: true })).join('');
  boil(NU); window.kant?.uppdatera();
};
const E = 'assets/ljud/effekter/';
window.LJUD = [...ORD.map((s, i) => ({ fil: `${E}lampa-klick/lampa-klick-${i + 1}.m4a`, t: s - T0, vol: 0.6, langd: 0.6, fadeIn: 0.002 })), { fil: `${E}klonk/klonk-1.m4a`, t: TRYCK + 0.05 - T0, vol: 0.32, langd: 0.8, fadeIn: 0.002 }];
document.querySelector('defs').insertAdjacentHTML('beforeend', `<radialGradient id="vinjettc" cx="50%" cy="48%" r="75%"><stop offset="0.55" stop-color="#101a40" stop-opacity="0"/><stop offset="1" stop-color="#101a40" stop-opacity="1"/></radialGradient>`);
window.ready = (async () => {
  await laddaRiggar(['katt']);
  F = ny('katt', $('figurer')); F.stall(880, 1000, 0.95);
  FT = ny('katt', $('tass')); FT.stall(880, 1000, 0.95); FT.g.classList.add('bara-arm');
  await bilderKlara(); window.seek(0); return true;
})();
