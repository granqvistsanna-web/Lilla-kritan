// Ubåten med alpackan och nallen, delad av komposition.html och revet.html.
const T = { ljus: '#33CBBC', mork: '#1D9A8E', gul: '#FFCF3A', glas: '#CDEBFA', inne: new URLSearchParams(location.search).get('inne') ? '#' + new URLSearchParams(location.search).get('inne') : '#8E4A6E' };
// Alpackan sitter i det stora fönstret (rigg och ansikte ur assets/karaktarer/alpackan-alma/premium/uttryck.html).
const A = '../../../assets/karaktarer/alpackan-alma/premium/cut/';
const alpacka = (x, y) => `
  <g transform="translate(${x - 215} ${y - 172}) scale(.42)">
    <image href="${A}alma-ear-l.png" width="1024" height="1024"/>
    <image href="${A}alma-ear-r.png" width="1024" height="1024"/>
    <image href="${A}alma-arm-l.png" width="1024" height="1024"/>
    <image href="${A}alma-arm-r.png" width="1024" height="1024"/>
    <image href="${A}alma-body.png" width="1024" height="1024"/>
    <ellipse cx="511" cy="463" rx="71" ry="68" fill="#f6eddb"/>
    <ellipse cx="418" cy="402" rx="18" ry="26" fill="#2a1d1a"/><ellipse cx="601" cy="401" rx="18" ry="26" fill="#2a1d1a"/>
    <circle cx="424" cy="392" r="6" fill="#fff"/><circle cx="607" cy="391" r="6" fill="#fff"/>
    <ellipse cx="379" cy="453" rx="28" ry="17" fill="#ec8f96" opacity=".75"/><ellipse cx="639" cy="452" rx="28" ry="17" fill="#ec8f96" opacity=".75"/>
    <path d="M488 431 Q488 423 511 423 Q534 423 534 431 Q532 442 511 452 Q490 442 488 431Z" fill="#4a2a1c"/>
    <path d="M486 472 Q511 490 536 472" fill="none" stroke="#3a2a22" stroke-width="6" stroke-linecap="round"/>
    <path d="M500 482 h10 v8 a5 5 0 0 1 -10 0 Z M512 482 h10 v8 a5 5 0 0 1 -10 0 Z" fill="#fff" stroke="#b9a48c" stroke-width="2"/>
  </g>`;

// Gosedjuren v2 med nallens kodansikte (produktion/youtube/shorts/godnatt/nalle-v2.js, nalleAnsikte).
function nalleAnsikte() {
  const ogon = [[352, 246], [498, 246]], kinder = [[306, 304], [544, 304]], [nx, ny] = [425, 300], [mx, my] = [425, 338];
  return `<ellipse cx="${nx}" cy="${ny + 14}" rx="70" ry="52" fill="#F1DFC1"/><ellipse cx="${nx}" cy="${ny}" rx="20" ry="14" fill="#3a1d12"/>`
    + `<path d="M${nx} ${ny + 12} L${nx} ${ny + 26}" stroke="#3a2a22" stroke-width="5" stroke-linecap="round"/>`
    + kinder.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="28" ry="17" fill="#ec8f96" opacity=".8"/>`).join('')
    + ogon.map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="19" ry="26" fill="#140c08" stroke="#f3e6d6" stroke-width="3"/><circle cx="-6" cy="-10" r="7" fill="#fff"/></g>`).join('')
    + `<path d="M${mx - 22} ${my - 6} Q${mx - 11} ${my + 6} ${mx} ${my - 4} Q${mx + 11} ${my + 6} ${mx + 22} ${my - 6}" fill="none" stroke="#3a2a22" stroke-width="5" stroke-linecap="round"/>`;
}
const R = '../../../assets/rekvisita/';
// Nallen v2 (848 × 856): ansiktets mitt (425, 300).
const nalle = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k}) translate(-425 -300)">
  <image href="${R}nalle/cut/nalle-v2-ljus-tunn.png" width="848" height="856"/>${nalleAnsikte()}</g>`;

// Ubåten i egna koordinater, nosen åt höger, mitten i (0,0).
const form = `
  <ellipse cx="0" cy="0" rx="390" ry="200"/>
  <rect x="-150" y="-275" width="190" height="130" rx="40"/>
  <rect x="-40" y="-345" width="28" height="90" rx="12"/><rect x="-40" y="-350" width="80" height="32" rx="14"/>
  <path d="M-360 -40 L-470 -120 Q-490 -40 -470 40 L-360 40 Z"/>`;
const ubat = (x, y, rot, under) => `
  <g transform="translate(${x} ${y}) rotate(${rot})">
    <g fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round">${form}<ellipse cx="-510" cy="-38" rx="20" ry="46"/><ellipse cx="-510" cy="38" rx="20" ry="46"/></g>
    <!-- propellern -->
    <g fill="${T.gul}"><ellipse cx="-510" cy="-38" rx="20" ry="46"/><ellipse cx="-510" cy="38" rx="20" ry="46"/><circle cx="-500" cy="0" r="18" fill="#E5A91C"/></g>
    <g fill="${T.ljus}">${form}</g>
    <clipPath id="skrov"><ellipse cx="0" cy="0" rx="390" ry="200"/></clipPath>
    <g clip-path="url(#skrov)">
      <ellipse cx="0" cy="170" rx="420" ry="120" fill="${T.mork}"/>
      <rect x="-400" y="40" width="800" height="22" fill="${T.gul}"/>
    </g>
    <path d="M-280 -120 Q-120 -190 60 -175" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" opacity=".45"/>
    <ellipse cx="-55" cy="-275" rx="95" ry="16" fill="${T.mork}"/>
    <!-- lilla fönstret -->
    <circle cx="-215" cy="-15" r="98" fill="${T.gul}"/>
    <clipPath id="litet"><circle cx="-215" cy="-15" r="80"/></clipPath>
    <circle cx="-215" cy="-15" r="80" fill="${T.inne}"/>
    <g clip-path="url(#litet)">${nalle(-215, 5, .28)}
      ${under ? `<circle cx="-215" cy="-15" r="80" fill="#6FA6E8" opacity=".18"/>` : ''}
      <path d="M-268 -60 Q-248 -82 -220 -86" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".75"/></g>
    <!-- stora fönstret med grisen -->
    <circle cx="150" cy="-25" r="178" fill="${T.gul}"/>
    <clipPath id="fonster"><circle cx="150" cy="-25" r="152"/></clipPath>
    <circle cx="150" cy="-25" r="152" fill="${T.inne}"/>
    <g clip-path="url(#fonster)">${alpacka(150, -5)}
      ${under ? `<circle cx="150" cy="-25" r="152" fill="#6FA6E8" opacity=".18"/>` : ''}
      <path d="M60 -130 Q100 -165 150 -170" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".75"/>
    </g>
    <g fill="${T.mork}"><circle cx="150" cy="-189" r="8"/><circle cx="314" cy="-25" r="8"/><circle cx="150" cy="139" r="8"/><circle cx="-14" cy="-25" r="8"/></g>
  </g>`;

const bubblor = (pts) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 4}" fill="#fff" opacity=".8"/>`).join('');

// Sannas Flow-ubåt (scener/lager/ubat/ubat.png, 949 × 743, Sanna 2026-12-02 "use flow ubåt").
// Mitten av bilden i (x, y), 500 px hög. Fönstren mätta i bilden: stora (691, 451) r 117, lilla (331, 455) r 60.
const UF = { w: 949, h: 743, k: 650 / 743, stor: [691 - 474.5, 451 - 371.5, 117], liten: [331 - 474.5, 455 - 371.5, 60], periskop: [612 - 474.5, 42 - 371.5] };
const ubatFlow = (x, y, rot, under) => {
  const [sx, sy, sr] = UF.stor, [lx, ly, lr] = UF.liten;
  const glas = (cx, cy, r, id, inne, b) => `
    <clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r + 4}"/></clipPath>
    <circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="${T.inne}"/>
    <g clip-path="url(#${id})">${inne}
      ${under ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#6FA6E8" opacity=".18"/>` : ''}
      <path d="M${cx - r * .62} ${cy - r * .3} Q${cx - r * .4} ${cy - r * .7} ${cx} ${cy - r * .8}" fill="none" stroke="#fff" stroke-width="${b}" stroke-linecap="round" opacity=".7"/></g>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${UF.k})">
    ${glas(lx, ly, lr, 'uf-liten', (window.lillaFonstret || nalle)(lx, ly + 15, .21), 8)}
    ${glas(sx, sy, sr, 'uf-stor', `<g transform="translate(${sx} ${sy}) scale(${sr / 152}) translate(${-sx} ${-sy})">${(window.storaFonstret || alpacka)(sx, sy + 20)}</g>`, 13)}
    <image href="../scener/lager/ubat/ubat.png" x="${-UF.w / 2}" y="${-UF.h / 2}" width="${UF.w}" height="${UF.h}"/>
  </g>`;
};
// Periskopets öppning i scenen för en ubatFlow i (x, y, rot).
const ufPeriskop = (x, y, rot) => {
  const [px, py] = UF.periskop.map(v => v * UF.k), a = rot * Math.PI / 180;
  return [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)];
};
