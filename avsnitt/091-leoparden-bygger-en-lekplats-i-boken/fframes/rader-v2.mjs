// 091 v2 (Sannas feedback 2026-12-18 på förhandsvisning 4): raderna finns bara här, i fframes. three.js-scenen och dess rader
// (storyboard/rader.mjs) är kvar som v1. Det som ändrats:
//   · kritan ritar inte lekplatsen på gräset: hunden tänker på den i en tankebubbla (05–07), och kritan ritar en telefon till hunden (t1–t3)
//     ("maybe not kritan ritar, instead a bubble of dog dreaming and then calls fordon on telefon", "maybe kritan ritar en telefon till hunden")
//   · hunden ringer före varje fordon (t3, r2, r3, r4)
//   · Malins stödrepliker är borta: 13, 13b, g5, 19, 20, 28, 30, 34 är tysta ("remove all malin supporting lines such as gräv gräv")
//   · fordonen har egna ljud (assets/ljud/effekter/fordon/, "create better sounds for all fordon, custom sounds")
//   · hunden säger "hej", inte "hello" (vov-babbel-1 och -4 lät som "Hello!")
//   node avsnitt/091-leoparden-bygger-en-lekplats-i-boken/fframes/rader-v2.mjs   → data/rader.json, data/nivaer.json
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const HAR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const langd = f => +(+spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }).stdout).toFixed(2);
// --sprak en: det språkets rost.txt, röster (<ROSTMAPP>-en) och ordtider → data/*-en.json. Utan flaggan skrivs den svenska filmens filer
const SPRAK = process.argv.includes('--sprak') ? process.argv[process.argv.indexOf('--sprak') + 1] : null, X = SPRAK ? `-${SPRAK}` : '';
const ROSTMAPP = 'hunden-bygger-en-lekplats';
// orden som bilden väntar på, s in i ljudfilen (whisper + ansatserna, 2026-12-23): sandlådan och rutschkanan (06), ett–fyra (36), fordonens namn (41)
const ORDTID = { en: { DROM: [1.85, 3.10], TAL: [0.06, 0.68, 1.28, 1.82], HEJDA: [0.4, 2.1, 3.65, 5.1] },
  // Mama: silencedetect −35 dB, whisper och tonande/tonlöst per 30 ms, 2026-12-24.
  de: { DROM: [1.42, 2.60], TAL: [0.07, 0.75, 1.51, 2.05], HEJDA: [0.36, 1.38, 2.76, 4.01] },
  // Julia: samma mätning, 2026-12-28
  pl: { DROM: [1.41, 2.20], TAL: [0.06, 0.74, 1.41, 1.97], HEJDA: [0.29, 1.25, 2.69, 3.89] } };
const DROM = SPRAK ? ORDTID[SPRAK].DROM : [1.41, 2.29];
// hundens ljud som säger ord på svenska (vov-ja hörs som "Yeah!" och står kvar, som 042)
const HUNDLJUD = { en: { 'vov-hej/vov-hej-1': 'vov-hej-en/vov-hej-3', 'vov-hej/vov-hej-4': 'vov-hej-en/vov-hej-3', 'vov-hejda/vov-hejda-1': 'vov-hejda-en/vov-hejda-1' } };
// tyska och polska: inga hundljud som säger "hej", glada pip och babbel i stället
HUNDLJUD.de = HUNDLJUD.pl = { 'vov-hej/vov-hej-1': 'vov-pip/vov-pip-1', 'vov-hej/vov-hej-4': 'vov-babbel/vov-babbel-3', 'vov-hejda/vov-hejda-1': 'vov-pip/vov-pip-3' };
const ROST = readFileSync(HAR + (SPRAK ? `../${SPRAK}/rost.txt` : '../rost.txt'), 'utf8').split('\n').filter(r => r.trim()).map(r => {
  const [fil, ...t] = r.trim().split(/\s+/); return [fil, langd(`${ROT}assets/ljud/roster/${ROSTMAPP}${X}/${fil}.m4a`), t.join(' ').replace(/^\[[a-z]+\] /, '')]; });
if (SPRAK && !ORDTID[SPRAK]) throw new Error('ordtider saknas för ' + SPRAK);
globalThis.SPRAKET = SPRAK ? { langd: Object.fromEntries(ROST.map(r => [r[0], r[1]])), ...ORDTID[SPRAK] } : undefined;
const { RADER: V1, ROST: V1ROST, MATTA, LUCKA, VID_RUTSCH } = await import('../storyboard/rader.mjs');
const N = nr => { const i = ROST.findIndex(r => r[0].startsWith(nr + '-')); if (i < 0) throw new Error('ingen replik ' + nr); return i + 1; };
const L = nr => ROST[N(nr) - 1][1], M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0, FX = (n, i = 1) => `${n}/${n}-${i}`, F = n => `fordon/${n}-1`;
// v1:s ljud → fordonens egna ljud
const BYT = { 'buss/buss-brum-2': F('gravskopa-motor'), 'brum/brum-4': F('gaffeltruck-motor'), 'brandbil-motor/brandbil-motor-1': F('lastbil-motor'), 'brum/brum-2': F('kran-motor'),
  'grav/grav-1': F('gravskopa-grav'), 'kran/kran-1': F('kran-vinsch'), 'klonk/klonk-1': F('gaffeltruck-lyft'), 'vov-babbel/vov-babbel-1': 'vov-hej/vov-hej-4', 'vov-babbel/vov-babbel-4': 'vov-babbel/vov-babbel-3' };
const byt = l => l.map(x => BYT[x[0]] && existsSync(`${ROT}assets/ljud/effekter/${BYT[x[0]]}.m4a`) ? [BYT[x[0]], ...x.slice(1)] : x);
// en rad ur v1: replikerna pekas om till v2:s lista; `o` byter d, malin, ljud eller lägger till i st
const SANDPLATS = [-0.5, 0.111, 0.02];   // samma som tider.rs
const v1 = (id, o = {}) => { const r = V1.find(r => r.id === id);
  return { id, d: o.d ?? r.d, malin: o.malin ?? (r.malin || []).map(([n, s]) => [ROST.findIndex(q => q[0] === V1ROST[n - 1][0]) + 1, s]), ljud: byt(o.ljud ?? r.ljud ?? []), st: { ...r.s, ritning: 0, sand: null, ...o.st } }; };
// en tyst v1-rad (stödrepliken borta) med ny längd och nya ljud
const tyst = (id, d, ljud, st) => v1(id, { d, malin: [], ljud, st });
const hund = (n, [x, z] = LUCKA, y = 0) => [n, x, z, y];
const stat = id => V1.find(r => r.id === id).s;
// hunden ringer: knapparna, tonen, ett kort svar i luren
const RING = s0 => [['telefon/telefon-knapp-1', s0, 0.4], ['telefon/telefon-ton-1', s0 + 0.65, 0.35]];
// 3,2 s (förut 2,5): han hinner lägga telefonen bakom ryggen efter svaret (Sanna 2026-12-18 0:54)
const ring = (id, efter, plats) => ({ id, d: 3.2, malin: [], ljud: [...RING(0.55), ['vov-ja/vov-ja-3', 1.75, 0.6]], st: { ...stat(efter), ritning: 0, sand: null, vy: 'halv', leo: hund('ringer', plats) } });
// grävtaget: skopan ner (0,35), upp full (1,15), tömmer (2,0), räknat från radens början + 0,25 (Rader::m för tysta rader)
export const GRAV = [0.35, 1.15, 2.0], NER = [0.2, 0.9, 1.9], SANDEN = 1.75;
const GRAVTAG = [[F('gravskopa-grav'), 0.25 + GRAV[0] - 0.15, 0.55], [F('gravskopa-tom'), 0.25 + GRAV[2] + 0.05, 0.5]];
// "Vem har …?": fordonet rullar in till kanten på 1,5 s; Malin frågar först när delen syns (Sanna 2026-12-18 0:59 "malin comments on skopa before it shows")
const KIK = 1.5, kik = id => { const r = v1(id); return { ...r, d: r.d + KIK, malin: r.malin.map(([n, s]) => [n, s + KIK]), ljud: r.ljud.map(([f, s, ...x]) => [f, s + KIK, ...x]) }; };
const pip = (s0, n, v = 0.3) => Array.from({ length: n }, (_, i) => ['backpip/backpip-1', s0 + 0.5 * i, v]);

const RADER = [
  v1('01'), v1('02'), v1('03'), v1('04'),
  // tankebubblan: tre små bubblor och ett moln över hunden, med lekplatsen som kritteckning. Gisspaus 3 s
  { id: '05', d: 1.7 + L('05') + GISS, malin: [M('05', 1.7)], ljud: [[FX('pop', 2), 0.3, 0.3], [FX('pop', 3), 0.55, 0.3], [FX('moln-puff', 1), 0.8, 0.4]],
    st: { ...stat('05'), ritning: 0, sand: null, kritan: 0, vy: 'drom', leo: hund('tanker') } },
  // teckningarna i bubblan blir riktiga på orden (sandlåda 1,41, rutschkana 2,29 in i repliken)
  v1('06', { ljud: [[FX('pop', 1), 0.8 + DROM[0], 0.4], [FX('pop', 4), 0.8 + DROM[1], 0.4], ['vov-pip/vov-pip-1', 0.8 + L('06') + 0.1, 0.7]], st: { vy: 'drom', leo: hund('glad'), kritan: 0 } }),
  v1('07', { ljud: [[FX('pop', 2), 0.05, 0.3], ['vov-gullig/vov-gullig-5', 0.3, 0.7]], st: { vy: 'nara', leo: hund('undrar') } }),
  // kritan ritar en telefon bredvid hunden (ritljudet läggs av Rust, i loop under ritandet)
  { id: 't1', d: 0.5 + L('t1') + 3.3, malin: [M('t1', 0.5)], ljud: [], st: { ...stat('07'), ritning: 0, sand: null, vy: 'telefon', leo: hund('tittar'), kritan: 1 } },
  { id: 't2', d: 0.9 + L('t2') + 1.5, malin: [M('t2', 0.9)], ljud: [[FX('tindra', 3), 0.15, 0.5], ['vov-pip/vov-pip-1', 0.9 + L('t2') + 0.15, 0.7], [FX('hopp-mjuk', 2), 0.9 + L('t2') + 0.45, 0.35]],
    st: { ...stat('07'), ritning: 0, sand: null, vy: 'telefon', leo: hund('glad'), kritan: 0 } },
  { id: 't3', d: 0.4 + L('t3') + 3.2, malin: [M('t3', 0.4)], ljud: [...RING(0.4 + L('t3') + 0.3), ['vov-babbel/vov-babbel-3', 0.4 + L('t3') + 1.45, 0.7]],
    st: { ...stat('07'), ritning: 0, sand: null, vy: 'halv', leo: hund('ringer') } },
  // ---- grävskopan ----
  v1('08'), kik('09'), v1('10'), v1('11'), v1('12'),
  tyst('13', 3.0, GRAVTAG), tyst('13b', 3.0, GRAVTAG),
  // sista taget utan jordklumpen på hjälmen (Sanna 2026-12-18 1:23 "remove getting dirt at head"): han ser på och blir glad när skopan töms
  v1('14', { ljud: [[F('gravskopa-grav'), 0.0, 0.5], [F('gravskopa-tom'), 0.55, 0.5], ['vov-pip/vov-pip-2', 0.85, 0.7]], st: { leo: hund('star') } }),
  v1('15'),
  // ---- gaffeltrucken ----
  ring('r2', '15', LUCKA), v1('g1'), kik('g2'), v1('g3'), v1('g4'),
  tyst('g5', 3.0, [[F('gaffeltruck-lyft'), 0.25 + NER[0], 0.45], ['duns/duns-2', 0.25 + NER[2] + 0.05, 0.4]]),
  v1('g6'),
  // ---- lastbilen ----
  ring('r3', 'g6', LUCKA), v1('16'), kik('17'), v1('18'),
  tyst('19', 2.7, pip(0.3, 4)),
  tyst('20', 3.5, [[F('lastbil-tipp'), 0.3, 0.5], ['sand/sand-1', 0.8, 0.55], ['sand/sand-2', 1.7, 0.55]]),
  v1('21'), v1('22'),
  // ---- kranen ----
  // kranen bär in rutschkanan i kroken (Sanna 2026-12-18 2:38 "have kran fordon lyft in rutchkana"): den syns först när kranen kikar in (25),
  // kör in med den (26) och sänker ner den på gräset, där Malin säger "Rutschkanan är så tung" (23, flyttad hit). Förut stod den redan på gräset i 23.
  // Hunden står kvar vid lastbilen medan han ringer (r4) och går till rutschkanan i 24
  ring('r4', '22', VID_RUTSCH), v1('24'), kik('25'), v1('26'),
  v1('23', { d: 1.7 + L('23') + 1.6, malin: [M('23', 1.7)], ljud: [[F('kran-vinsch'), 0.1, 0.4, { langd: 1.0, fade: 0.3 }], ['duns/duns-2', 1.05, 0.4], ['vov-gullig/vov-gullig-5', 1.3, 0.7]] }),
  v1('27', { ljud: [] }),
  tyst('28', 2.7, [[F('kran-vinsch'), 0.3, 0.45, { langd: 2.2, fade: 0.5 }]]),
  v1('29'),
  tyst('30', 2.6, [[F('kran-vinsch'), 0.2, 0.4, { langd: 1.0, fade: 0.3 }], ['duns/duns-2', 1.15, 0.45], ['glitter/glitter-1', 1.4, 0.5]]),
  v1('31'),
  // ---- lekplatsen ----
  v1('32'), v1('33'),
  // han sätter sig, tar sats, åker (1,2 s), flyger ett skutt och landar i sanden på 0,25 + SANDEN
  tyst('34', 3.6, [['wiii/wiii-1', 0.85, 0.5], ['sand/sand-3', 0.25 + SANDEN, 0.55], [FX('duns', 1), 0.25 + SANDEN, 0.3]]),
  v1('35', { d: 2.6, ljud: [['vov-fniss/vov-fniss-3', 0.5, 0.7], ['vov-fniss/vov-fniss-5', 1.5, 0.6]] }),
  v1('36'), v1('37'), v1('38'), v1('39'), v1('40'), v1('41'), v1('42'),
  // slutet (Sanna 2026-12-18 3:07 "need much improvement"): hunden åker en gång till, som Malin frågade i rad 38, och landar i sanden.
  // Kritringen stängs om honom där (förut stod han kvar uppe på rutschkanan)
  v1('43', { d: 5.2, ljud: [['wiii/wiii-1', 0.7, 0.5], ['sand/sand-3', 1.85, 0.55], [FX('duns', 1), 1.85, 0.3], ['vov-fniss/vov-fniss-3', 2.3, 0.6], [FX('glimt', 1), 2.9, 0.25]],
    st: { vy: 'rutsch', leo: ['glad', ...SANDPLATS] } }),
];
// hundens platser (v2): vid lastbilen 0,42 (förut 0,52, halva hunden utanför bilden i tippvyn) och vid rutschkanan på gräset 0,30, i luckan mellan lastbilen och rutschkanan
// (förut 0,42: den större rutschkanan stod bakom honom)
// i sandlådan: mitt i lådan och framför kortet, framkanten (video.rs) skymmer fötterna (Sanna 2026-12-18 091-sandlada "dog is behind the sandlåda, should be inside it")
for (const r of RADER) { const l = r.st.leo; if (l && l[1] === -0.42 && l[2] === 0.095) r.st = { ...r.st, leo: [l[0], ...SANDPLATS] }; }
for (const r of RADER) { const l = r.st.leo; if (l && l[1] === 0.52) r.st = { ...r.st, leo: [l[0], 0.42, ...l.slice(2)] }; else if (l && l[1] === 0.42 && r.id > '22' && r.id !== 'r4') r.st = { ...r.st, leo: [l[0], 0.3, ...l.slice(2)] }; }
if (SPRAK) for (const r of RADER) r.ljud = r.ljud.map(([f, ...x]) => [HUNDLJUD[SPRAK]?.[f] ?? f, ...x]);
let acc = 0; const RAD = RADER.map(r => { const s = acc; acc += r.d; return { id: r.id, s, d: r.d, malin: r.malin, ljud: r.ljud, vy: r.st.vy ?? null, st: r.st }; });
const DURATION = acc;
const v1data = JSON.parse(readFileSync(HAR + 'data/rader-v1.json', 'utf8'));
writeFileSync(HAR + `data/rader${X}.json`, JSON.stringify({ RAD, ROST, ORD: {}, ROSTMAPP, MATTA, DURATION, RM: { ...v1data.RM, GRAV, NER, SANDEN, ...ORDTID[SPRAK] } }));

// ljudnivåerna (som scener/boken/nivaer.mjs: −6 dBFS topp vid vol 1)
const niv = {};
for (const f of new Set(RADER.flatMap(r => r.ljud.map(l => l[0])))) {
  const s = spawnSync('ffmpeg', ['-hide_banner', '-i', `${ROT}assets/ljud/effekter/${f}.m4a`, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const m = /max_volume: ([-0-9.]+)/.exec(s); if (!m) { console.log('saknas:', f); continue; }
  niv[f] = +(10 ** ((-6 - parseFloat(m[1])) / 20)).toFixed(3); }
writeFileSync(HAR + `data/nivaer${X}.json`, JSON.stringify(niv, null, 1));
console.log(`${RAD.length} rader, ${ROST.length} repliker, ${Math.floor(DURATION / 60)}:${(DURATION % 60).toFixed(1).padStart(4, '0')}`);
for (const r of RAD) console.log(r.id.padEnd(4), r.s.toFixed(2).padStart(7), r.d.toFixed(2).padStart(6), (r.vy ?? '').padEnd(9), r.malin.map(m => ROST[m[0] - 1][0]).join(' '));
