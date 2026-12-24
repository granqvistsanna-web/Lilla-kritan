// 067 Grodan och badbollen i boken: raderna, en stillbild per rad i manus.md. bygg.mjs räknar tiderna, scenen läser samma rader.
// d = längd i s. malin = [[replikens nr i ROST, s in]]. ljud = [[fil under assets/ljud/effekter/, s in]] (null = saknas än).
// s = läget (scen.js): vy, fig { p, e uttryck, po pose, puff 0–1 }, boll (stallBoll), anka { p, sim, pa pose }, stra, bar (3 platser), siffra.
// Bara det nya skrivs, resten ärvs.
export const TITEL = 'Grodan och badbollen i boken', ROSTMAPP = 'badbollen-i-boken';
export const MATTA = ['skogsljud/skogsljud-1', 0.3];
export const UPPSKATTAD = false;
// EN: engelska versionen (?en i sidan, EN=1 i node), 2026-12-04. Shannys repliker ur ../en/rost.txt, längderna i rostdata-en.mjs (verktyg/rostdata.mjs).
// De fasta ljudtiderna i raderna är gjorda för Malins repliker: R() flyttar dem till de engelska replikerna (inne i en replik i proportion, mellan
// replikerna lika långt), och ord som bilden väntar på står i ORD (sv + en, mätta med whisper). PAUS_EN (0,6 s) läggs i uppslag.js rader().
// DE: tyska (?de, DE=1): Mamas längder i rostdata-de.mjs (node verktyg/rostdata.mjs … --sprak de --mapp badbollen-i-boken), ORD mätta med whisper, 2026-12-15. EN är sann även för tyska.
export const DE = typeof location !== 'undefined' ? new URLSearchParams(location.search).has('de') : process.env.DE === '1';
// PL: polska (?pl, PL=1): Julias längder i rostdata-pl.mjs (node verktyg/rostdata.mjs … --sprak pl --mapp badbollen-i-boken), 2026-12-24. EN är sann även för polska.
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || (typeof location !== 'undefined' ? new URLSearchParams(location.search).has('en') : process.env.EN === '1');
const ROST_SV = [
  ['01-titta-en-bok', 1.86, 'Titta! En bok.'],
  ['02-sommar-i-boken', 1.59, 'Det är sommar i boken.'],
  ['03-solen-skiner', 1.88, 'Solen skiner på dammen.'],
  ['04-hej-grodan', 1.75, 'Hej, grodan! Hej, hej!'],
  ['05-vad-vill-du-gora', 1.76, 'Vad vill du göra i dag, grodan?'],
  ['06-leka-vid-dammen', 2.11, 'Jaså, du vill leka vid dammen.'],
  ['07-inget-att-leka-med', 1.71, 'Men du har inget att leka med.'],
  ['08-kritan-ritar-nagot', 2.2, 'Titta, kritan ritar något.'],
  ['09-vad-blir-det-nu', 1.72, 'Hm … vad blir det nu?'],
  ['10-en-badboll', 2.57, 'En badboll! Varsågod, grodan.'],
  ['11-tack-kritan', 1.03, 'Tack, kritan!'],
  ['12-alldeles-platt', 2.56, 'Titta, bollen blev alldeles platt.'],
  ['13-blasa-upp-bollen', 1.72, 'Ska du blåsa upp badbollen?'],
  ['14-blas-puh', 2.37, 'Blås, blås … puh!'],
  ['15-bollen-ar-liten', 1.73, 'Bollen är liten.'],
  ['16-lite-storre', 1.45, 'Nu är den lite större.'],
  ['17-bollen-ar-stor', 1.63, 'Nu är bollen stor!'],
  ['18-dar-flog-bollen', 2.69, 'Hoppsan! Där flög bollen!'],
  ['19-platt-som-pannkaka', 2.71, 'Platt som en pannkaka … på huvudet!'],
  ['20-bollen-behover-propp', 1.62, 'Bollen behöver sin propp.'],
  ['21-en-gang-till-puh', 3.29, 'En gång till. Blås, blås … puh!'],
  ['22-i-med-proppen', 2.03, 'Och i med proppen. Så där.'],
  ['23-vem-kommer-dar', 1.72, 'Vem kommer där, i vassen?'],
  ['24-en-gul-ankunge', 2.74, 'En liten gul ankunge! Hej, ankungen!'],
  ['25-vill-du-ocksa-leka', 2.48, 'Vill du också leka med bollen, ankungen?'],
  ['26-leka-tillsammans', 1.61, 'Då kan ni leka tillsammans.'],
  ['27-ett-tva-tre-kasta', 2.28, 'Ett, två, tre … kasta!'],
  ['28-plask', 0.86, 'Plask!'],
  ['29-puttar-med-nabben', 2.41, 'Ankungen puttar tillbaka bollen med näbben.'],
  ['30-den-flog-langt', 1.92, 'Oj! Den flög långt!'],
  ['31-var-ar-badbollen', 1.19, 'Var är badbollen?'],
  ['32-dar-bland-bladen', 2.35, 'Ja, där! Bland de gröna bladen.'],
  ['33-hittat-nagot-rott', 1.82, 'Grodan har hittat något rött.'],
  ['34-sma-roda-smultron', 3.02, 'Smultron! Små, röda smultron.'],
  ['35-ska-du-plocka', 1.8, 'Ska du plocka smultron, grodan?'],
  ['36-rullade-ur-handen', 2.69, 'Hoppsan! Smultronen rullade ur handen.'],
  ['37-bara-ett-streck', 2.25, 'Bara ett streck? Vad blir det?'],
  ['38-ett-stra', 2.29, 'Ett strå! Varsågod, grodan.'],
  ['39-tack-for-straet', 1.53, 'Tack för strået, kritan!'],
  ['40-ett-smultron', 1.76, 'Ett smultron … plopp!'],
  ['41-tva-smultron', 1.84, 'Två smultron … plopp!'],
  ['42-tre-smultron', 1.92, 'Tre smultron … plopp!'],
  ['43-till-ankungen', 1.74, 'Ett smultron till ankungen.'],
  ['44-till-grodan-mums', 2.51, 'Och ett till grodan. Mums!'],
  ['45-det-sista-till-dig', 2.41, 'Och det sista smultronet … det är till dig!'],
  ['46-fin-sommardag', 2.88, 'Åh, vilken fin sommardag!'],
  ['47-sova-middag', 3.36, 'Vad sa du, grodan? Ska du sova middag nu?'],
  ['48-bra-ide', 2.16, 'Ja, bra idé!'],
  ['49-da-sager-vi-hej-da', 2.0, 'Då säger vi hej då.'],
  ['50-hej-da-ankungen', 2.16, 'Hej då, ankungen!'],
  ['51-hej-da-badbollen', 2.24, 'Hej då, badbollen!'],
  ['52-hej-da-smultronen', 2.16, 'Hej då, smultronen!'],
  ['53-hej-da-grodan-vi-ses', 2.56, 'Och hej då, grodan! Vi ses!'],
];
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
export const L = n => ROST[n - 1][1];
const LS = n => ROST_SV[n - 1][1];
// ORD: s in i repliken där bilden väntar på ett ord (boken.js läser dem). sv mätt förut, en med whisper + silencedetect på Shannys filer (4/12).
// puh (14, 21), propp (22), kasta: släppet (27), bar: små/röda/smultron (34) och glimtljuden där, stra (38), plopp (40–42), tillg/mums (44),
// dig (45), dag (46), hejda: ankungen/badbollen/smultronen (50–52)
export const ORD = PL   // pl 2026-12-24: silencedetect −35 dB + whisper -ml 1 på Julias filer (puf, zatyczkę, rzucamy, Małe/czerwone/poziomki, trawka/żabko, pyk, jedna/Mniam, ciebie, dzień, kaczuszko/piłko/poziomki)
  ? { puh: [1.60, 2.41], propp: 0.66, kasta: 1.91, bar: [0.98, 1.51, 2.02], barljud: [0.88, 1.41, 1.92], stra: [0.50, 1.94], plopp: [1.41, 1.35, 1.64], tillg: 0.15, mums: 1.46, dig: 1.45, dag: 1.5, hejda: [0.36, 0.40, 0.36] }
  : DE   // de 2026-12-15: whisper -ml 1 + silencedetect −32 dB på Mamas filer (pff, Stöpsel, weg, kleine/rote/Erdbeeren, Grashalm/Frosch, plopp, eine/Mjam, dich, Sommertag, Ente/Wasserball/Erdbeeren)
  ? { puh: [1.47, 2.15], propp: 1.05, kasta: 2.45, bar: [0.85, 1.2, 1.75], barljud: [0.65, 1.0, 1.55], stra: [1.16, 2.15], plopp: [1.32, 1.41, 1.42], tillg: 0.25, mums: 1.68, dig: 1.58, dag: 1.2, hejda: [0.71, 0.44, 0.72] }   // hejda mätt om 2026-12-18 (nya tagningar 49–53)
  : EN
  ? { puh: [1.73, 2.59], propp: 1.05, kasta: 2.16, bar: [2.01, 2.52, 2.95], barljud: [1.8, 2.3, 2.75], stra: [2.2, 3.3], plopp: [1.56, 1.58, 1.84], tillg: 0.3, mums: 1.77, dig: 1.37, dag: 1.48, hejda: [0.7, 0.85, 0.5] }
  : { puh: [1.68, 2.12], propp: 0.6, kasta: 1.6, bar: [0.92, 1.26, 1.64], barljud: [0.1, 0.7, 1.3], stra: [0.75, 1.85], plopp: [1.12, 1.24, 1.31], tillg: 0.35, mums: 1.5, dig: 1.6, dag: 1.3, hejda: [0.95, 1.0, 0.9] };
// ljudtid i raden som följer ett ord (flyttas inte av R()): [fil, s, ...]
const PA = (f, s, ...x) => ({ pa: [f, s, ...x] });
export const GLES = 1.0, PAUS = 0.6, GISS = 3.0;   // reaktionsslaget i radens slut, luften mellan repliker, gisspausen

const Y = 0.075;   // sidan (SIDA)
export const HEM = [0.5, 0.46], BORT = [-0.3, 0.56];
// bollen i händerna: grodan vänd åt vänster med båda armarna ut, bollen ovanpå händerna, till vänster om ansiktet
export const HAND = { rikt: -1, bada: 1 }, famn = (g, d, dy = 0) => [g[0] - 0.205, Y + 0.095 + d / 2 + dy, g[1] - 0.006];
// blåser: munstycket vid munnen (x −0,032, höjd 0,222), bollen växer bort från munnen, neråt åt vänster
export const MUNV = 0.35, blas = (d, g = HEM, typ = 'rund') => ({ typ, d, v: -0.2, m: { v: MUNV }, p: [g[0] - 0.02 - Math.cos(MUNV) * (d * 0.47 + 0.035), Y + 0.232 - Math.sin(MUNV) * (d * 0.47 + 0.035), g[1] + 0.02] });
const START = { vy: 'bord', parm: 0, kort: 0, fig: null, boll: null, kontur: 0, anka: null, stra: null, bar: ['p', 'p', 'p'], kritan: null, siffra: 0, tofs: 0 };
const F = (o = {}) => ({ p: HEM, e: 'glad', po: {}, ...o });
// en rad: rep = [replik, luft före]; d räknas ur replikerna + svans
function R(id, plats, rep, svans, bild, s = {}, ljud = [], opt = {}) {
  let t = 0, ts = 0; const K = [[0, 0]];   // K: [svensk tid, tid] vid varje replikstart och -slut
  const malin = rep.map(([n, fore]) => { t += fore; ts += fore; K.push([ts, t]); const m = [n, +t.toFixed(2)]; t += L(n); ts += LS(n); K.push([ts, t]); return m; });
  const flytta = x => { let i = 1; while (i < K.length && K[i][0] < x) i++; if (i === K.length) return x - K.at(-1)[0] + K.at(-1)[1];
    const [a, b] = [K[i - 1], K[i]]; return b[0] === a[0] ? b[1] : a[1] + (x - a[0]) * (b[1] - a[1]) / (b[0] - a[0]); };
  ljud = ljud.map(l => l.pa ? [l.pa[0], +l.pa[1].toFixed(2), ...l.pa.slice(2)] : EN ? [l[0], +flytta(l[1]).toFixed(2), ...l.slice(2)] : l);
  return { id, plats, bild, malin, ljud, ljudtext: ljud.map(l => l[0] || l[2]).join(', ') || '–', d: +(t + svans).toFixed(2), s, ...opt };
}
export const RADER = [
  { id: '00', d: 1.0, plats: 'Logga', bild: 'Lilla Kritans logotyp, 1 s', ljudtext: '–', s: { ...START } },
  R('01', 'Skrivbordet', [[1, 0.5]], 0.6, 'Den orange boken med badbollen på pärmen', { ...START }, [['glimt/glimt-1', 0.2]]),
  R('02', 'Kameran glider in', [[2, 0.9]], 1.8, 'Pärmen slås upp, korten fälls upp bakifrån', { vy: 'in', parm: 1, kort: 1 }, [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6]]),
  R('03', 'Solen ner till dammen', [], 2.41, 'Kameran glider från solen ner till dammen, vattnet glittrar. Ingen replik (Sanna 1/12)', { vy: 'damm' }, [['tindra/tindra-1', 0.3]]),
  R('04', 'Entrén, halvbild', [[4, 2.2]], 2.0, 'Grodan går in från höger, ser oss, vinkar', { vy: 'entre', fig: F({ e: 'jatteglad', po: { armar: [62, 0] } }) }, [['groda-hej/groda-hej-1', 3.9]]),
  R('05', 'Halvbild', [[5, 0.4], [6, 1.6]], GLES, 'Svaret i pausen, två små skutt', { vy: 'halv', fig: F({ e: 'jatteglad', po: { armar: [26, 26], strack: 0.02 } }) }, [['groda-fortjust/groda-fortjust-1', 2.6]]),
  R('06', 'Halvbild', [[7, 1.6]], GLES, 'Grodan tittar åt båda håll, tomma händer, sedan Malin', { fig: F({ e: 'tanker', po: { armar: [30, 30] } }) }, [['groda-nyfiken/groda-nyfiken-1', 0.5]]),
  R('07', 'Bollen, grodan bredvid', [[8, 0.6], [9, 3.2]], GISS, 'Gissa 1: kritan ritar cirkeln och fälten, svajar', { vy: 'boll', fig: F({ e: 'nyfiken', po: { rikt: -0.5 } }), kontur: 1, kritan: 'boll' }, [['krita-ritar/krita-ritar-1', 1]]),
  R('08', 'Bollen, grodan bredvid', [[10, 1.0], [11, 1.4]], GLES, 'Bollen fylls, rund och fin. Stora ögon, sedan nick', { kontur: 0, kritan: null, fig: F({ e: 'kawaii', po: { rikt: -0.3 } }), boll: { d: 0.16, p: [0.24, Y + 0.08, 0.54], m: { v: 0.6 } } }, [['glitter/glitter-1', 0.1], EN ? PA('groda-fortjust/groda-fortjust-1', 1.0 + L(10) + 0.15) : ['groda-fortjust/groda-fortjust-1', 4.2]]),
  R('09', 'Bollen, grodan bredvid', [[12, 1.8]], 0.4 + GLES, 'Bollen suckar ihop till en pannkaka. Paus 1 s, sedan Malin', { fig: F({ e: 'forvanad', po: { rikt: -0.4, luta: -3 } }), boll: { typ: 'platt', d: 0.19, p: [0.24, Y + 0.034, 0.54], m: { v: 0.9 } } }, [['puff/puff-1', 0.2], ['groda-nyfiken/groda-nyfiken-1', 1.0]]),
  R('10', 'Halvbild', [[13, 1.4]], 1.6 + GLES * 0.5, 'Grodan lyfter munstycket mot munnen före frågan, nick i pausen', { vy: 'halv', fig: F({ e: 'glad', po: { ...HAND, armar: [20, 0] } }), boll: blas(0.14, HEM, 'platt') }, [['groda-prat/groda-prat-1', 3.6]]),
  R('11', 'Närbild', [[14, 0.8], [15, 1.0]], GLES, 'Kinderna fylls, bollen växer på puh', { vy: 'nara', fig: F({ e: 'neutral', po: { ...HAND, armar: [10, 0] }, puff: 1 }), boll: blas(0.075) }, [[null, 0.4, 'andas in (saknas)']]),
  R('11b', 'Närbild', [[14, 0.8], [16, 1.0]], GLES, 'Samma, rosigare kinder', { boll: blas(0.115) }, [[null, 0.4, 'andas in (saknas)']]),
  R('11c', 'Halvbild', [[14, 0.8], [17, EN ? 1.4 : 1.0]], GLES, 'Samma, högsta blåset', { vy: 'halv', boll: { d: 0.16, p: famn(HEM, 0.16), v: -0.2, m: { v: 0.9 } }, fig: F({ e: 'jatteglad', po: { ...HAND, armar: [10, 0] } }) }, [EN ? PA('groda-fortjust/groda-fortjust-1', 0.8 + L(14) + 0.15) : ['groda-fortjust/groda-fortjust-1', 4]]),
  R('12', 'Över dammen', [[18, 1.0]], 2.4, 'Grodan släpper för att klappa. Darr, två lugna öglor över dammen', { vy: 'ogla', fig: F({ e: 'forvanad', po: { armar: [34, 34], upp: 0.6 } }), boll: { d: 0.12, p: [0.02, Y + 0.42, 0.1], v: 0.6, m: { v: 3.6 } } }, [[null, 0.5, 'luft ur bollen (saknas)'], ['wiii/wiii-1', 0.8]]),
  R('12b', 'Närbild', [[19, 1.8]], GLES, 'Landar platt på huvudet. Tittar i kors upp. Paus 1,2 s', { vy: 'halv-topp', fig: F({ e: 'neutral', kors: 1, po: { upp: 0.5 } }), boll: { typ: 'platt', d: 0.2, p: [HEM[0] + 0.012, Y + 0.35, HEM[1] + 0.004], m: { v: -0.25 } } }, [['landa-mjuk/landa-mjuk-1', 0.3], ['groda-fniss/groda-fniss-1', 4.6]]),
  R('13', 'Närbild', [[20, 1.2]], GLES, 'Proppen dinglar i snöret, grodan ser den', { vy: 'nara-topp', fig: F({ e: 'nyfiken', po: { upp: 0.5 } }) }, [['groda-nyfiken/groda-nyfiken-1', 0.4]]),
  R('14', 'Halvbild', [[21, 1.0]], GLES, 'Ett svep, bollen blir stor på puh', { vy: 'halv', fig: F({ e: 'neutral', po: { ...HAND, armar: [10, 0] }, puff: 1 }), boll: blas(0.16) }, []),
  R('14b', 'Närbild', [[22, 1.0]], GLES, 'Handen trycker i proppen, klapp på bollen', { vy: 'nara', fig: F({ e: 'glad', po: { ...HAND, armar: [14, 0] } }), boll: { d: 0.16, p: famn(HEM, 0.16), m: { v: 0.9, i: 1 } } }, [PA('pop/pop-1', 1.0 + ORD.propp + 0.05), ['groda-mysig-suck/groda-mysig-suck-1', 3.2]]),
  R('15', 'Vassen, halvnära', [[23, 1.2]], GISS, 'Gissa 2: vassen vajar, en gul tofs syns', { vy: 'vass', anka: { p: [-0.425, 0.14], sim: 1, pa: { huvud: 16 } } }, [['prassel-gras/prassel-gras-1', 0.2], EN ? PA('kvack/kvack-1', 0.5) : ['kvack/kvack-1', 1.0]]),
  R('16', 'Vassen, halvnära', [[24, 1.4]], GLES, 'Ankungen simmar fram', { anka: { p: [-0.3, 0.15], sim: 1, pa: { nabb: 0.8, vinge: -14 } } }, [['kvack-glad/kvack-glad-1', 0.5], ['groda-hej/groda-hej-1', 4]]),
  R('17', 'Dammen, båda i bild', [[25, 0.6], [26, 2.0]], GLES, 'Ankungen svarar, vickar på stjärten, grodan skuttar', { vy: 'lek', anka: { p: [-0.02, 0.14], sim: 1, pa: { nabb: 1, vinge: -24 } }, fig: F({ e: 'jatteglad', po: { ...HAND, armar: [14, 0] } }) }, [['kvack-glad/kvack-glad-1', 3.9]]),
  R('18', 'Dammen, båda i bild', [[27, 1.0], [28, 1.0]], 1.2, 'Ansats på ett, två, tre. Bollen i båge över vattnet, plask bredvid ankungen', { boll: { d: 0.16, p: [0.2, Y + 0.34, 0.28], v: 0.8, m: { v: 1.6, i: 1 } }, fig: F({ e: 'jatteglad', po: { ...HAND, armar: [55, 20], strack: 0.03 } }), anka: { p: [-0.02, 0.14], sim: 1, pa: { huvud: -14 } } }, [PA('swoosh/swoosh-1', 1.0 + ORD.kasta - 0.1), PA('plask/plask-1', 1.0 + ORD.kasta + 0.95)]),
  R('18b', 'Ankungen', [[29, 2.2]], GLES, 'Näbben mot bollen, den glider över vattnet och rullar tillbaka', { vy: 'anka', boll: { d: 0.16, p: [0.145, Y + 0.056, 0.15], v: 1.2, m: { v: 2.0, i: 1 } }, anka: { p: [-0.02, 0.14], sim: 1, pa: { huvud: 10 } } }, [['kvack/kvack-1', 0.6]]),
  R('19', 'Dammen, båda i bild', [[27, 0.8], [28, 1.0]], 3.6, 'Ett kast till. Plask! Båda skrattar', { vy: 'lek', boll: { d: 0.16, p: [0.22, Y + 0.056, 0.2], v: 0.4, m: { v: 1.2, i: 1 } }, fig: F({ e: 'skrattar' }), anka: { p: [-0.06, 0.14], sim: 1, pa: { nabb: 1, vinge: -30 } } }, [PA('swoosh/swoosh-1', 0.8 + ORD.kasta - 0.1), PA('plask/plask-1', 0.8 + ORD.kasta + 0.95), ['fniss-anka/fniss-anka-1', 4.9], ['groda-fniss/groda-fniss-1', 5.2]]),
  R('20', 'Hela uppslaget', [[27, 0.8], [30, 2.2]], GLES, 'Större ansats. Bollen går högt över ankungen och vassen. Paus 1 s', { vy: 'uppslag', boll: { d: 0.16, p: [-0.3, Y + 0.5, 0.34], v: 2, m: { v: 3, i: 1 } }, fig: F({ e: 'forvanad', po: { ...HAND, armar: [60, 20] } }), anka: { p: [-0.02, 0.14], sim: 1, pa: { huvud: -14 } } }, [PA('swoosh/swoosh-1', 0.8 + ORD.kasta - 0.1), PA('prassel-buske/prassel-buske-1', 0.8 + ORD.kasta + 1.65)]),
  R('21', 'Hela uppslaget', [[31, 0.6]], GISS, 'Stilla. Båda letar med blicken. Barnet tittar', { boll: { d: 0.16, p: [-0.65, Y + 0.095, 0.475], v: 0.5, m: { v: 2.4, i: 1 } }, fig: F({ e: 'tanker', po: {} }), anka: { p: [-0.02, 0.14], sim: 1, pa: {} } }),
  R('22', 'Hela uppslaget', [[32, 0.4]], GLES, 'Bollen studsar, glimtar', { boll: { d: 0.16, p: [-0.65, Y + 0.14, 0.475], v: 0.5, m: { v: 2.4, i: 1 } }, fig: F({ e: 'jatteglad' }) }, [['glimt/glimt-1', 0.6]]),
  R('23', 'Plantan, grodan', [[33, 3.4]], GLES, 'Grodan går dit, rullar undan bollen, stannar med stora ögon. Ankungen tultar efter', { vy: 'planta', fig: F({ p: BORT, e: 'kawaii', po: { rikt: -0.5 } }), boll: { d: 0.16, p: [-0.92, Y + 0.08, 0.42], v: -0.5, m: { v: 2.4, i: 1 } }, anka: { p: [-0.02, 0.5], pa: { ben: [12, -12] } } }, [['smasteg/smasteg-1', 0.3], ['groda-nyfiken/groda-nyfiken-1', 2.6]]),
  R('24', 'Plantan, närbild', [[34, 0.6]], GLES + 0.6, 'Ett bär i taget glimtar', { vy: 'planta-nara', glimt: 1 }, [PA('glimt/glimt-1', 0.6 + ORD.barljud[0]), PA('glimt/glimt-2', 0.6 + ORD.barljud[1]), PA('glimt/glimt-1', 0.6 + ORD.barljud[2]), ['groda-fortjust/groda-fortjust-1', 3.4]]),
  R('25', 'Plantan, grodan', [[35, 0.4]], 4.6, 'Nick, plockar tre bär utan ord', { vy: 'planta', fig: F({ p: BORT, e: 'glad', po: { ...HAND, armar: [12, 0] } }), bar: ['p', 'h', 'h'] }, [['groda-prat/groda-prat-1', 2.6], ['pick/pick-1', 3.2], ['pick/pick-1', 4.1], ['pick/pick-1', 5.0]]),
  R('26', 'Plantan, grodan', [[36, 2.2]], GLES, 'Bären rullar ur handen och stannar i gräset. Paus 1 s', { fig: F({ p: BORT, e: 'forvanad', po: { ...HAND, armar: [-20, 0] } }), bar: [[-0.54, 0.64], [-0.5, 0.7], [-0.44, 0.68]] }, [['plupp/plupp-1', 0.8], ['groda-nyfiken/groda-nyfiken-1', 1.4]]),
  R('27', 'Strået', [[37, 3.0]], GISS, 'Gissa 3: kritan ritar ett enda långsamt streck och väntar nöjt', { vy: 'stra', fig: F({ p: BORT, e: 'nyfiken', po: { rikt: 0.4 } }), stra: 'kontur', kritan: 'stra', anka: { p: [0.27, 0.42], pa: { huvud: 8 } } }, [['krita-ritar/krita-ritar-1', 0.6]]),
  R('28', 'Strået', [[38, 0.8], [39, 1.6]], GLES, 'Strecket blir grönt, vajar. Grodan tar det, nick', { vy: 'stra', fig: F({ p: BORT, e: 'jatteglad', po: { armar: [0, 30] } }), stra: 'hand', kritan: null }, [['glitter/glitter-1', 0.1], EN ? PA('groda-fortjust/groda-fortjust-1', 0.8 + L(38) + 0.15) : ['groda-fortjust/groda-fortjust-1', 4.6]]),
  R('29', 'Strået, närbild', [[40, 0.8]], GLES + 0.2, 'Ett bär, siffran 1. Ankungen följer bäret, skuttar till på plopp', { vy: 'stra-nara', fig: F({ p: BORT, e: 'glad', po: { armar: [0, 20] } }), bar: [0, [-0.5, 0.7], [-0.44, 0.68]], siffra: 1 }, [PA('plopp/plopp-1', 0.8 + ORD.plopp[0]), ['kvack/kvack-1', 2.7]]),
  R('29b', 'Strået, närbild', [[41, 0.8]], GLES + 0.2, 'Två, siffran 2. Ankungen trampar, två skutt', { bar: [0, 1, [-0.44, 0.68]], siffra: 2 }, [PA('plopp/plopp-1', 0.8 + ORD.plopp[1]), ['kvack/kvack-1', 2.8]]),
  R('29c', 'Strået, närbild', [[42, 0.8]], GLES + 0.6, 'Tre, siffran 3, grodan stolt, ankungen jublar med vingen', { bar: [0, 1, 2], siffra: 3, fig: F({ p: BORT, e: 'stolt', po: { armar: [0, 20], strack: 0.03, upp: 0.4 } }) }, [PA('plopp/plopp-1', 0.79 + ORD.plopp[2]), ['kvack-glad/kvack-glad-1', 2.8], ['groda-fortjust/groda-fortjust-1', 3.5]]),
  R('30', 'Båda', [[43, 2.0]], GLES, 'Grodan sänker strået, ankungen tar ett bär med näbben, sedan Malin', { vy: 'ge', siffra: 0, fig: F({ p: BORT, e: 'glad', po: { luta: 4, rikt: 0.5, armar: [0, 6] } }), bar: [0, 1, 'n'], anka: { p: [0.02, 0.6], pa: { nabb: 0.55, huvud: -8 } } }, [['nom/nom-1', 1.4], ['kvack-glad/kvack-glad-1', 3.6]]),
  R('31', 'Båda', [[44, 1.0]], GLES, 'Grodan äter ett, blundar. Bäret borta på Mums', { fig: F({ p: BORT, e: 'mums', po: { armar: [0, 34] } }), bar: [0, null, null], anka: { p: [0.02, 0.6], pa: { nabb: 0, blink: 1 } } }, [PA('nom/nom-2', 1.0 + ORD.mums - 0.1), ['groda-mysig-suck/groda-mysig-suck-1', 3.5]]),
  R('32', 'Till dig', [[45, 1.2]], 1.5 + GLES, 'Grodan sträcker strået mot oss, ler. Paus 1,5 s', { fig: F({ p: BORT, e: 'kawaii', po: { armar: [0, 26] } }), vy: 'dig', stra: 'dig', anka: { p: [0.02, 0.6], pa: { vinge: -10 } } }, [['tindra/tindra-1', 1.0], ['groda-fniss/groda-fniss-1', 5]]),
  // hej då efter det gemensamma receptet (Sanna 2/12, format/kritans-bok.md): dagen, frågan och svaret, reaktionen, en bild per sak, sist grodan
  R('33', 'Hela uppslaget', [[46, 0.6]], GLES, 'Kameran glider ut över hela uppslaget, solen glimtar, båda tittar upp mot solen', { vy: 'uppslag', stra: null, bar: [null, null, null], fig: F({ p: BORT, e: 'glad' }), anka: { p: [0.02, 0.6], pa: {} } }, [['tindra/tindra-1', 1.2]]),
  R('34', 'Grodan, halvbild', [[47, 0.4]], 2.2, 'Grodan lyssnar, svarar med ett lågt sömnigt kväk och nickar', { vy: 'hejda', fig: F({ p: BORT, e: 'glad' }) }, [['groda-mysig-suck/groda-mysig-suck-2', 4.15]]),
  R('35', 'Grodan, halvbild', [[48, 0.5], [49, EN ? PAUS + 0.5 : PAUS]], 0.6, 'Grodan ler sömnigt, ankungen kvackar med', {}, [EN ? PA('kvack-glad/kvack-glad-1', 0.5 + L(48) + 0.1) : ['kvack-glad/kvack-glad-1', 2.85]]),
  R('36', 'Ankungen', [[50, 0.4]], 1.0, 'Ankungen skuttar och slår med vingen på sitt ord', { vy: 'ankhej', anka: { p: [0.02, 0.6], pa: { nabb: 1, vinge: -34 } } }, [['kvack-glad/kvack-glad-1', 2.25]]),
  R('36b', 'Bollen', [[51, 0.4]], 1.0, 'Bollen studsar och glimtar på sitt ord', { vy: 'bollhej', boll: { d: 0.16, p: [-0.92, Y + 0.13, 0.42], v: 0, m: { v: 2.4, i: 1 } } }, [PA('glimt/glimt-1', 0.4 + ORD.hejda[1])]),
  R('36c', 'Plantan', [[52, 0.4]], 1.0, 'Plantan gungar och glimtar på sitt ord', { vy: 'planta-nara', boll: { d: 0.16, p: [-0.92, Y + 0.08, 0.42], v: 0, m: { v: 2.4, i: 1 } } }, [PA('glimt/glimt-2', 0.4 + ORD.hejda[2])]),
  R('37', 'Grodan, halvbild', [[53, 0.4]], 4.6, 'Grodan vinkar stort, sätter sig, blundar och lägger sig på sidan och sover', { vy: 'hejda', fig: F({ p: BORT, e: 'sover', po: { ligg: -78 } }), anka: { p: [0.02, 0.6], pa: { vinge: -34, nabb: 0.6 } } }, [['groda-hejda/groda-hejda-1', 3.05], ['groda-mysig-suck/groda-mysig-suck-3', 6.4]]),
  R('38', 'Skrivbordet', [], 3.65, 'Kameran ut, korten ner, pärmen stängs, kritiris', { ...START }, [['prassel-tyg/prassel-tyg-1', 1.0], ['landa-mjuk/landa-mjuk-1', 1.7]]),
];
// läget ärvs från raden före
{ let s = {}; for (const r of RADER) r.s = s = { ...s, ...r.s }; }
// EN-QA 2026-12-05: grodans och ankungens svar i 08, 11c, 15, 28 och 35 ligger i pausen med minst 0,4 s luft före Shannys nästa replik (EN ? PA(…)).
// EN (Sanna 4/12 "in between lines need pauses"): uppslag.js lägger PAUS_EN 0,6 s efter varje rad med replik, för att Shanny var snabbare än Malin.
// I 067 är hon långsammare (34 av 53 repliker längre än Malins, 120,6 s mot 110,6 s), så som i 068 får bara rader där en replik blev kortare de 0,6 s.
// Öppningen (01, 02) får ingen extra luft.
if (EN) for (const r of RADER) r.enPaus = !['01', '02'].includes(r.id) && (r.malin || []).some(([n]) => L(n) < LS(n)) ? 0.6 : 0;
