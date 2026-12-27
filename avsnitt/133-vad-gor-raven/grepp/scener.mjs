const M = 930, R = 'raven-rut', L = 'lammet-ludde', S = 0.78;   // marken och figurernas skala
const armar = { bara: ['arm-l', 'arm-r', 'arm-l2', 'arm-r2'], utanSkugga: 1 };   // bara armarna en gång till, framför saken
const STUBBE = 'stubbe/cut/stubbe.png', STOCK = 'stock-abc/cut/stock-abc.png', KOTTE = 'kotte/cut/kotte-v2-premium.png', BAK = 'tunnelkulle/cut/tunnel-bak.png', FRAM = 'tunnelkulle/cut/tunnel-fram.png';
// kullen: bilderna är 2752 × 1536 med botten på 1250. w = bildens bredd i världen
const kulle = (bild, x, w) => ['svg', `<image href="../../../assets/rekvisita/${bild}" x="${x - w / 2}" y="${M - 1250 * w / 2752}" width="${w}"/>`];
const bage = (x1, y1, x2, y2, h) => ['svg', `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${h} ${x2} ${y2}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 26"/>`];
// kryper: låg och bred, ansiktet rakt, armarna fram
const KRYP = { strack: -0.3, bred: 0.16, sank: 26, rikt: -1, bada: 1, luta: -9, ben: [30, 62], benY: [-40, -64], armar: [-14, -14], upp: 0.2 };
export const SCENER = {
  'smyger': { text: '1 · Räven smyger', lager: [['fig', R, 960, M, S, ['busig'], ['huka', { rikt: 1, bada: 1, strack: -0.16, luta: 5, ben: [4, 40], benY: [0, -44], armar: [0, 0], oron: [16, 16] }]]] },
  'gomd': { text: '2a · Räven gömmer sig före kiket', lager: [['fig', R, 960, M, S, ['nyfiken'], ['huka', { strack: -0.34, bred: 0.04 }]], ['sak', STUBBE, 960, M + 14, 700]] },
  'kikar': { text: '2b · Räven kikar', lager: [['fig', R, 600, M, S, ['nyfiken'], ['huka', { strack: -0.2, bred: 0.02, luta: -9, rikt: -0.6 }]], ['sak', STUBBE, 960, M + 14, 700]] },
  'balanserar': { text: '3 · Räven balanserar', kam: [960, 0.86], lager: [['sak', STOCK, 960, M + 10, 640], ['fig', R, 900, M - 332, S, ['klurig'], ['neutral', { armar: [84, 84], luta: -6, ben: [0, 10], benY: [0, -26], svans: -10 }], { utanSkugga: 1 }]] },
  'ramlar': { text: '4 · Räven ramlar på rumpan', kam: [960, 0.9], lager: [['sak', STOCK, 560, M + 10, 640], ['fig', R, 1250, M, S, ['skrattar'], ['sitter', { ben: [46, 46], benY: [-36, -36], sank: 48, benS: [0.3, 0.3], armar: [14, 14] }]]] },
  'kastar': { text: '5 · Räven kastar', kam: [1010, 0.66], lager: [kulle(BAK, 1850, 2300), kulle(FRAM, 1850, 2300), ['fig', R, 260, M, S, ['jatteglad'], ['nar', { bada: 0, luta: 4 }]], bage(560, 560, 1180, -60, 20), ['sak', KOTTE, 1240, 0, 165, { skugga: 0, rot: 30 }], ['sak', KOTTE, 640, M, 165]] },
  'fangar': { text: '6 · Räven fångar', lager: [['fig', R, 960, M, S, ['jatteglad'], ['magen', { klapp: 112 }]], ['sak', KOTTE, 960, 862, 165, { skugga: 0 }], ['fig', R, 960, M, S, ['jatteglad'], ['magen', { klapp: 112 }], armar]] },
  'kryper-ut': { text: '7a · Lammet kryper ut', kam: [620, 0.74], lager: [['fig', R, -190, M, S, ['jatteglad'], ['hoger', { bada: 0 }]], kulle(BAK, 1500, 2300), ['fig', L, 560, M, S, ['glad'], ['neutral', KRYP]], kulle(FRAM, 1500, 2300)] },
  'kryper-in': { text: '7b · Räven kryper in, svansen sticker ut', kam: [1880, 0.74], lager: [kulle(BAK, 1100, 2300), ['fig', R, 1800, M, S, ['glad'], ['neutral', { ...KRYP, svans: -14 }]], kulle(FRAM, 1100, 2300), ['fig', L, 2620, M, S, ['fnissig'], ['vanster', { bada: 0 }]]] },
  'kryper-fram': { text: '7c · Räven kommer ut', kam: [620, 0.74], lager: [kulle(BAK, 1500, 2300), ['fig', R, 480, M, S, ['jatteglad'], ['neutral', KRYP]], kulle(FRAM, 1500, 2300)] },
  'skakar': { text: '8 · Räven skakar på sig', lager: [['fig', R, 960, M, S, ['fnissig'], ['neutral', { luta: 7, boj: 6, bred: 0.03, svans: -22, oron: [-8, 16] }]], ['svg', [[610, 420, 40], [690, 300, 70], [1290, 330, -60], [1370, 470, -20], [560, 610, 10], [1240, 230, 20]].map(([x, y, v]) => `<path d="M0 0 Q14 -22 6 -46" transform="translate(${x} ${y}) rotate(${v})" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M0 0 Q14 -22 6 -46" transform="translate(${x} ${y}) rotate(${v})" fill="none" stroke="#6BA651" stroke-width="10" stroke-linecap="round"/>`).join('')]] },
  'viftar': { text: '9 · De viftar', lager: [['fig', R, 560, M, S, ['glad'], ['neutral', { svans: -16 }]], ['fig', L, 1380, M, S, ['glad'], ['neutral']]] },
};
