// 093 God natt, bondgården, omtaget (Sanna 2026-12-17): "remove the visable book and have full scene so each can have better space",
// "overall its a bit too boring with long pauses", "never say ladugård say lada", fyra stjärnor (traktorn, kon, grisen, lammet).
// Samma repliker som ../../storyboard/rader.mjs utom 01 ("En bok!", borta) och 21, 23–26 (ny tagning 2026-12-17). Vilorna är 2,5–4,5 s
// i stället för 15–25 s, och i varje vila händer något litet. d = radens längd, malin = [[nr i ROST, s in]], ljud = [[fil, s in, vol, { langd, fade }]].
import { ROST as R0, ROSTMAPP as RM } from '../../storyboard/rader.mjs';
export const ROSTMAPP = RM, MATTA = ['syrsor-slinga/syrsor-slinga-1', 0.09];   // 200 s sömlös slinga, lägre (Sanna 2026-12-17: "lower the sound bg", "not seamless")
const NYA = { 2: ['02-solen-gar-ner-pa-garden', 2.92, 'Titta, solen går ner på bondgården.'], 3: ['03-nu-ska-alla-sova', 1.97, 'Nu ska alla på gården sova.'],   // Sanna 2026-12-17: "more like solen går ner på bondgården"; 03 klippt ur förra tagningen
  8: ['08-kritan-slacker-lampan', 1.70, 'Kritan släcker lampan.'],   // "Klick." klippt bort (Sanna 2026-12-18: "remove klick")
  21: ['21-bara-ladan', 2.25, 'Nu är det bara ladan kvar.'],
  23: ['23-god-natt-ladan', 1.38, 'God natt, ladan.'], 24: ['24-stjarnorna-lyser', 2.08, 'Titta, stjärnorna lyser.'],
  25: ['25-atta-stjarnor', 6.74, 'En, två, tre, fyra, fem, sex, sju, åtta. Åtta stjärnor!'], 26: ['26-var-och-en', 2.58, 'En stjärna för var och en som sover.'] };
// hönan och kycklingarna (Sanna 2026-12-17 kväll: "add another animal a höna with chicks and more stars to count"), en tagning (v4) i produktion/ljud-original/roster/god-natt-bondgarden-i-boken/honan/
const HONAN = [['41-hej-honan', 2.80, 'Och där är hönan. Hej, hönan.'], ['42-kycklingarna', 2.20, 'Och där är kycklingarna. Pip, pip!'],
  ['43-under-vingen', 3.97, 'Kycklingarna kryper in under hönans vinge. Så varmt.'], ['44-god-natt-honan', 2.52, 'God natt, hönan. God natt, kycklingarna.']];
const ROST_SV = [...R0.map(r => NYA[+r[0].slice(0, 2)] ?? r), ...HONAN];
// EN: engelska (?en i sidan, EN=1 i node): Shannys längder i rostdata-en.mjs (samma ordning, ur en/rost.txt), 2026-12-23
// DE/PL: tyska (?de, DE=1) och polska (?pl, PL=1): Mamas och Julias längder i rostdata-de/-pl.mjs, samma luft som engelskan, 2026-12-24
const pa = l => globalThis.process?.env[l.toUpperCase()] === '1' || new URLSearchParams(globalThis.location?.search).has(l);
const DE = pa('de'), PL = pa('pl'), EN = DE || PL || pa('en');
export const ROST = DE ? (await import('./rostdata-de.mjs')).ROST : PL ? (await import('./rostdata-pl.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
const LUFT = nr => EN && L(nr) < ROST_SV[N(nr) - 1][1] ? 0.3 : 0;   // lite mer luft där Shanny är kortare än Malin (0,3: godnattsagan ska inte få långa pauser)
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1, L = nr => ROST[N(nr) - 1][1];
export const ENG = EN, TITLAR = DE ? ['Gute Nacht,', 'Bauernhof'] : PL ? ['Dobranoc,', 'farmo'] : EN ? ['Good Night,', 'Farm'] : ['God natt,', 'bondgården'];   // inte EN: uppslag.js lägger annars på sin egen luft (PAUS_EN) en gång till
// DE och PL: silencedetect −35 dB (0,06 s) på Mamas och Julias filer, ordstart = tystnadens slut, 2026-12-24
export const TAL = DE ? [0.07, 1.04, 2.15, 3.06, 4.02, 4.96, 5.80, 6.75] : PL ? [0.04, 0.86, 1.72, 2.46, 3.30, 4.03, 4.79, 5.64] : EN ? [0.05, 0.84, 1.70, 2.65, 3.57, 4.25, 4.80, 5.50] : [0.34, 0.66, 1.50, 2.06, 2.70, 3.30, 3.90, 4.46];   // en … åtta i 25-atta-stjarnor (teckentiderna i honan/tagning-1.json)
// rad(id, replikens start, luften efter, ljud, nr): längden följer repliken
const rad = (id, s, luft, ljud = [], nr = id) => ({ id, d: s + L(nr) + luft + LUFT(nr), malin: [[N(nr), s]], ljud });
const tyst = (id, d, ljud = []) => ({ id, d, ljud });
// inget klickljud när lampan släcks, och Malin säger inte "Klick." (Sanna 2026-12-18: "remove klick")
const TINDRA = ['tindra/tindra-2', 0.2, 0.4];
// tal = false: bara klicket, Malin säger inte "Kritan släcker lampan. Klick." igen (Sanna 2026-12-17: "remove klick malin line"; repliken bara vid traktorn)
// 08b behåller längden från repliken med "Klick." (2,36 s), så att bilden efter den inte flyttas (Sanna 2026-12-18)
const slack = (a, b, c, nr, tal = true) => [tyst(a, 1.4, [['glimt/glimt-2', 0, 0.25]]), tal ? rad(b, 0.4, 0.5, [], '08') : tyst(b, 1.7), rad(c, 0.9, 0.8, [TINDRA], nr)];
export const RADER = [
  // solnedgången: titeln i himlen, kameran åker ner till gården
  tyst('01', 3.6, [['glimt/glimt-1', 0.1, 0.35], ['fagelkvitter/fagelkvitter-1', 0.2, 0.12, { langd: 12, fade: 5 }]]),
  rad('02', 1.5, 0.7), rad('03', 0.6, 0.6), rad('04', 0.9, 0.6, [['glimt/glimt-2', 0.2, 0.4]]),
  // traktorn
  rad('05', 2.4, 0.3, [['tuff-tuff/tuff-tuff-1', 1.4, 0.22, { langd: 4.0, fade: 0.6 }]]),
  rad('06', 1.5, 0.7, [['tuff-tuff/tuff-tuff-2', 0, 0.35, { langd: 4.8, fade: 0.4 }]]),
  rad('07', 1.7, 0.6, [['MOTORSTOPP', 0, 0.4]]),
  ...slack('08', '08b', '09', '09').map(r => r.id === '08b' ? { ...r, d: r.d + 2.36 - L('08') } : r), tyst('09v', 2.6, [['puff/puff-1', 0.3, 0.25]]),
  // kon
  rad('10', 3.5, 0.6, [['mu/mu-15', 2.2, 0.35]]), rad('11', 1.6, 0.5, [['GASP_KO', 0.2, 0.45]]), rad('12', 1.7, 0.6, [['prassel-ho/prassel-ho-1', 0.3, 0.3]]),
  ...slack('13a', '13b', '13', '13', false), tyst('13v', 4.2, [['tindra/tindra-1', 1.0, 0.14], ['fnys/fnys-1', 2.3, 0.2]]),
  // grisen
  rad('14', 3.4, 0.5, [['noff-sot/noff-sot-1', 2.2, 0.3]]), rad('15', 1.7, 0.6, [['prassel-gras/prassel-gras-1', 0.3, 0.3]]),
  ...slack('16a', '16b', '16', '16', false), tyst('16v', 4.4, [['snark-pip/snark-pip-1', 0.4, 0.24], ['pop/pop-2', 3.5, 0.16]]),
  // lammet
  rad('17', 3.7, 0.5, [['ba-gullig/ba-gullig-1', 2.5, 0.3]]), rad('18', 1.3, 0.5, [['GASP_LAMM', 0.2, 0.4]]),
  rad('19', 4.0, 0.7, [['smasteg/smasteg-1', 0.3, 0.2, { langd: 2.6, fade: 0.4 }], ['lamm-aah/lamm-aah-1', 3.0, 0.3]]),
  ...slack('20a', '20b', '20', '20', false), tyst('20v', 3.2, [['uggla/uggla-1', 0.6, 0.18]]),
  // hönan vid hönshuset: kluck först, kycklingarna piper, hönan lägger sig och kycklingarna kryper in under vingen. Fyra stjärnor: hönan och de tre kycklingarna
  rad('41', 3.0, 0.5, [['kluck/kluck-2', 1.7, 0.3]]), rad('42', 1.5, 0.5, [['fagelunge-pip/fagelunge-pip-1', 0.2, 0.28]]),
  rad('43', 2.0, 0.7, [['prassel-ho/prassel-ho-1', 0.2, 0.2], ['smasteg/smasteg-1', 1.0, 0.15, { langd: 1.8, fade: 0.4 }]]),
  ...slack('44a', '44b', '44', '44', false).map((r, i) => i < 2 ? r : { ...r, d: r.d + 0.3, ljud: [...r.ljud, ...[0.55, 0.85, 1.15].map(o => ['tindra/tindra-1', o, 0.16])] }),
  tyst('44v', 3.6, [['fagelunge-pip/fagelunge-pip-2', 1.2, 0.14], ['kluck/kluck-5', 2.4, 0.16]]),
  // ladan: ingen stjärna, månen lyser upp i stället. Bara klicket, Malin säger inte "Kritan släcker den sista lampan. Klick." (Sanna 2026-12-18: "remove the klick line at the barn")
  rad('21', 2.7, 0.5), tyst('22', 1.4, [['glimt/glimt-2', 0, 0.25]]), tyst('22b', 1.7), rad('23', 1.3, 0.9, [['tindra/tindra-1', 0.1, 0.3]]),
  // stjärnorna
  rad('24', 2.0, 0.5),
  { id: '25a', d: 0.3 + L('25') + 0.8, malin: [[N('25'), 0.3]], ljud: TAL.map(t => ['pop/pop-2', 0.3 + t, 0.3]) },
  rad('26', 0.9, 0.8), rad('27', 1.7, 0.9), rad('28', 1.5, 0.9, [['stjarnfall/stjarnfall-1', 0.3, 0.2]]),
  rad('29', 1.7, 0.6), rad('30', 1.5, 0.8), tyst('30v', 2.6), tyst('31', 2.6),
];
