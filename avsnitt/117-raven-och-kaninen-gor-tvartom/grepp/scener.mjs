const M = 930, R = 'raven-rut', K = 'kaninen-kanel', S = 0.78;   // marken och figurernas skala
const mark = ['svg', `<path d="M-20 ${M + 4} Q480 ${M - 2} 960 ${M + 4} T1940 ${M + 3}" fill="none" stroke="#D9CDB6" stroke-width="5" stroke-linecap="round"/>`];
const MOSSA = 'mossa-oronhal/cut/mossa-oronhal-rund.png', KROPP = 'kista/cut/kista-kropp.png', LOCK = 'kista/cut/kista-lock.png', FYR = 'klossar/cut/kloss-fyrkant.png', TRE = 'klossar/cut/kloss-trekant.png', VAGN = 'bokstavsvagn/cut/vagn.png';
const fram = { utan: ['tail'], utanSkugga: 1 }, framH = fram;   // figuren en gång till framför saken, utan svans: tassen tar på saken, svansen är bakom
// vagnen med vänsterkanten i x: dragstången klipps kort och ett snöre går från stången till tassen
const vagn = (x, hand) => [['sak', FYR, x + 170, 770, 150, { skugga: 0 }], ['sak', TRE, x + 335, 770, 150, { skugga: 0 }], ['sak', VAGN, x + 450, M + 12, 900, { klipp: 0.6, skugga: 0 }],
  ['svg', `<ellipse cx="${x + 250}" cy="${M + 6}" rx="250" ry="13" fill="#000" opacity=".09"/>` + (hand ? `<path d="M${x + 536} 846 Q${(x + 536 + hand[0]) / 2} ${hand[1] + 70} ${hand[0]} ${hand[1]}" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M${x + 536} 846 Q${(x + 536 + hand[0]) / 2} ${hand[1] + 70} ${hand[0]} ${hand[1]}" fill="none" stroke="#E9A93A" stroke-width="10" stroke-linecap="round"/>` : '')]];
const kista = oppen => oppen ? [['sak', LOCK, 960, M - 28, 440, { skugga: 0, mork: 0.8 }], ['svg', `<path d="M750 760 V704 Q750 692 762 692 H1160 Q1171 692 1171 704 V760Z" fill="#2f5674"/>`], ['sak', MOSSA, 960, 830, 250, { skugga: 0 }], ['sak', KROPP, 960, M, 460]] : [['sak', KROPP, 960, M, 460], ['sak', LOCK, 960, M, 460, { skugga: 0 }]];
// Mössan på räven: öronen ritas framför mössan och kommer upp ur hålen (rävens egna öron göms). Allt i mössans egna px (934 × 704).
// Hålen är snedställda ovaler: örat klipps mot hålets nedre halva, så att roten ser ut att vara inne i hålet. v: örats vridning, k: storleken
const ORA = { l: { hal: [231, 315], rot: [362, 275], v: 6 }, r: { hal: [705, 315], rot: [654, 275], v: -6 } };
const mossaPa = (x, y, w, k = 1.62) => { const s = w / 934;
  const inne = ['l', 'r'].map((n, i) => `<ellipse cx="${ORA[n].hal[0]}" cy="${ORA[n].hal[1]}" rx="92" ry="40" transform="rotate(${i ? 28 : -28} ${ORA[n].hal})" fill="#1d5230"/>`).join('');
  const ora = n => { const o = ORA[n], sg = n === 'l' ? 1 : -1, [hx, hy] = o.hal;
    return `<clipPath id="hal-${n}"><path transform="translate(${hx} ${hy}) rotate(${sg * -28})" d="M-600 -900 H600 L122 -34 V0 A122 42 0 0 1 -122 0 V-34Z"/></clipPath><g clip-path="url(#hal-${n})"><image href="../../../assets/karaktarer/raven-rut/premium/cut-krita/rut-ear-${n}.png" width="1024" height="1024" transform="translate(${hx} ${hy}) rotate(${o.v}) scale(${k}) translate(${-o.rot[0]} ${-o.rot[1]})"/></g>`; };
  return ['svg', `<g transform="translate(${x - w / 2} ${y - 704 * s}) scale(${s})"><path d="M70 640 Q467 800 864 640 V600 H70Z" fill="#7a2f0a" opacity=".22"/>${inne}<image href="../../../assets/rekvisita/${MOSSA}" width="934" height="704"/>${ora('l')}${ora('r')}</g>`]; };
export const SCENER = {
  'lock-upp': { text: '1a · Räven öppnar kistan', lager: [mark, ['fig', R, 520, M, S, ['glad'], ['hoger']], ...kista(1), ['fig', R, 520, M, S, ['glad'], ['hoger'], framH],
    ['fig', K, 1500, M, S, ['nyfiken'], ['vanster', { bada: 0 }]]] },
  'lock-ner': { text: '1b · Kaninen stänger kistan', lager: [mark, ['fig', R, 440, M, S, ['forvanad'], ['hoger', { bada: 0 }]], ...kista(0),
    ['fig', K, 1405, M, S, ['fnissig'], ['vanster']]] },
  'mossa-pa': { text: '2a · Räven tar på mössan', lager: [mark,
    ['fig', R, 620, M, S, ['glad'], ['neutral'], { utan: ['ear-l', 'ear-r'] }],
    mossaPa(620, 504, 392),
    ['fig', K, 1260, M, S, ['nyfiken'], ['vanster', { bada: 0 }]]] },
  'mossa-av': { text: '2b · Kaninen tar av mössan', lager: [mark,
    ['fig', R, 480, M, S, ['forvanad'], ['hoger', { bada: 0 }]],
    ['fig', K, 1290, M, S, ['fnissig'], ['vanster']],
    ['sak', MOSSA, 925, 720, 330, { skugga: 0, rot: -8 }],
    ['fig', K, 1290, M, S, ['fnissig'], ['vanster'], { ...fram }]] },
  'drar': { text: '3a · Räven drar vagnen', lager: [mark,
    ...vagn(330, [1105, 690]),
    ['fig', R, 1400, M, S, ['glad'], ['vanster', { luta: 3 }]]] },
  'puttar': { text: '3b · Kaninen stoppar vagnen', lager: [mark,
    ...vagn(820), ['fig', K, 510, M, S, ['glad'], ['hoger', { luta: 3 }]]] },
  'bygger': { text: '4a · Räven bygger ett torn', lager: [mark,
    ['fig', R, 520, M, S, ['glad'], ['nar', { bada: 0, luta: 3 }]],
    ['sak', FYR, 960, M, 210], ['sak', FYR, 960, 738, 210, { skugga: 0 }], ['sak', TRE, 925, 560, 210, { skugga: 0, rot: -6 }],
    ['fig', R, 520, M, S, ['glad'], ['nar', { bada: 0, luta: 3 }], framH],
    ['fig', K, 1450, M, S, ['nyfiken'], ['vanster', { bada: 0 }]]] },
  'river': { text: '4b · Kaninen river tornet', lager: [mark,
    ['fig', R, 290, M, S, ['ledsen', { le: -1.15, leBred: 1, brynV: 42, brynY: [-2, -2], titt: [3, 9], lock: [0.18, 0.18] }], ['neutral', { rikt: 0.5, bada: 0, oron: [-8, -8], strack: -0.05, bred: 0.03, armar: [-14, -14] }]],
    ['sak', FYR, 1000, M, 210], ['sak', FYR, 918, 748, 210, { skugga: 0, rot: -20 }], ['sak', TRE, 742, 640, 210, { skugga: 0, rot: -58 }],
    ['fig', K, 1362, M, S, ['skrattar'], ['vanster', { luta: 3 }]]] },
  'sover': { text: '5 · Räven sover på golvkudden', lager: [mark,
    ['sak', 'golvkudde/cut/golvkudde.png', 680, M + 25, 980],
    ['sak', '../karaktarer/raven-rut/premium/cut-tunn/rut-sover.png', 680, 905, 1024 * 0.68, { skugga: 0 }],
    ['fig', K, 1540, M, S, ['nyfiken'], ['vanster', { bada: 0 }]]] },
};
