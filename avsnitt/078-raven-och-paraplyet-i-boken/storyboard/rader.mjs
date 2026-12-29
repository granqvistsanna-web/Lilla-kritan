// 078 Räven och paraplyet i boken: raderna, en stillbild per rad i manus.md. bygg.mjs räknar tiderna, scenen läser samma rader.
// d = längd i s. malin = [[replikens nr i ROST, s in]]. ljud = [[fil under assets/ljud/effekter/, s in, volym, { langd, fade, fadeIn, loop }]].
// s = läget (scen.js). Bara det nya skrivs, resten ärvs. Malins fart ändras aldrig.
import { HEM, KOJA, UNDER, INNE, UTE } from './matt.js';
export const TITEL = 'Räven och paraplyet i boken', ROSTMAPP = 'raven-och-paraplyet-i-boken', UPPSKATTAD = false;
// språken: ?en, ?de, ?pl i sidan, EN=1, DE=1, PL=1 i node. Rösternas längder i rostdata-<språk>.mjs (verktyg/rostdata.mjs ur <språk>/rost.txt), 2026-12-23
// EN är sant på alla tre (samma pauser och omräknade tider)
const pa = l => globalThis.process?.env[l.toUpperCase()] === '1' || new URLSearchParams(globalThis.location?.search).has(l);
export const DE = pa('de'), PL = pa('pl'), EN = pa('en') || DE || PL;
export const MATTA = ['skog-lugn/skog-lugn-1', 0.06];   // knappt hörbar, så att det aldrig blir helt digitalt tyst
// 59–63 är andra halvan av 15, 27, 39, 44 och 47: samma tagning, delad i tystnaden så att svaret kan vänta
const ROST_SV = [
  ['01-titta-en-bok', 1.84, 'Titta! En bok.'],
  ['02-host-i-boken', 2.22, 'Oj! Det är höst i boken!'],
  ['03-roda-och-gula-lov', 2.83, 'Löven på träden är röda och gula.'],
  ['04-hej-raven', 1.63, 'Hej, räven! Hej, hej!'],
  ['05-pa-promenad', 1.93, 'Ska du gå på promenad, räven?'],
  ['06-hor-du', 2.83, 'Hör du? Dropp, dropp. Vad är det?'],
  ['07-det-regnar', 1.90, 'Jaha! Det regnar!'],
  ['08-blota-oron', 2.87, 'Oj! Vad hände, räven? Blev du blöt?'],
  ['09-alldeles-blota', 2.04, 'Öronen är alldeles blöta.'],
  ['10-kritan-ritar-tak', 4.55, 'Titta, kritan ritar något runt, som ett litet tak. Vad blir det?'],
  ['11-ett-paraply', 2.32, 'Ett paraply! Varsågod, räven.'],
  ['12-tack-kritan', 1.17, 'Tack, kritan!'],
  ['13-dropp-pa-paraplyet', 2.26, 'Dropp, dropp, dropp på paraplyet.'],
  ['14-oronen-ar-torra', 2.38, 'Så, ja! Nu är öronen torra.'],
  ['15a-ett-lov-som-gar', 1.50, 'Oj! Vad är det?'],
  ['16-vem-ar-under-lovet', 1.55, 'Vem är det under lövet?'],
  ['17-hej-musen', 2.86, 'Jaha, en liten mus! Hej, musen!'],
  ['18-fryser-du', 1.26, 'Fryser du, musen?'],
  ['19-far-musen-plats', 2.32, 'Får musen plats under paraplyet, räven?'],
  ['20-kom-in-1', 1.89, 'Kom in, kom in … så där!'],
  ['21-vad-skont', 1.41, 'Åh, vad skönt!'],
  ['22b-vad-ar-det-som-later', 1.13, 'Vad är det som låter?'],
  ['23-hej-igelkotten', 3.08, 'Jaha, en igelkott! Hej, igelkotten!'],
  ['24-vad-blot-du-ar', 1.84, 'Oj, oj, vad blöt du är!'],
  ['25-far-igelkotten-plats', 1.75, 'Får igelkotten plats, räven?'],
  ['26-kom-in-2', 1.90, 'Kom in, kom in … så där!'],
  ['27a-taggarna-sticks', 1.70, 'Oj! Vad hände?'],
  ['28-flyttar-sig-lite', 2.44, 'Igelkotten flyttar sig lite. Så, ja!'],
  ['29-alla-under-paraplyet', 2.13, 'Nu står alla under paraplyet.'],
  ['30-vad-ar-det-som-droppar', 2.28, 'Men oj! Vad är det som droppar?'],
  ['31-svansen-far-inte-plats', 3.42, 'Jaha! Rävens svans! Den får inte plats.'],
  ['32-for-litet', 3.41, 'Hm … paraplyet är för litet. Vad gör vi nu?'],
  ['33-kritan-ritar-stort', 3.33, 'Titta, kritan ritar något stort. Vad blir det?'],
  ['34-en-koja', 2.91, 'Wow, en koja! Varsågod, räven.'],
  ['35-tack-for-kojan', 1.50, 'Tack för kojan, kritan!'],
  ['36-musen-gar-in', 1.37, 'Först går musen in.'],
  ['37-igelkotten-gar-in', 1.64, 'Sedan går igelkotten in.'],
  ['38-kom-in-raven', 1.36, 'Kom in, kom in, räven!'],
  ['39a-far-svansen-plats', 1.26, 'Men svansen, då?'],
  ['40-hela-svansen', 2.40, 'Ja! Hela svansen får plats!'],
  ['41-tre-djur', 2.91, 'Ett … två … tre djur i kojan.'],
  ['42-torrt-och-varmt', 2.98, 'Ute regnar det. Men i kojan är det varmt.'],
  ['43-dropp-pa-taket', 3.17, 'Dropp, dropp, dropp på taket. Vad mysigt!'],
  ['44a-nu-ar-det-tyst', 0.72, 'Hör du?'],
  ['45-regnet-har-slutat', 3.32, 'Jaha! Regnet har slutat! Där är solen!'],
  ['46-alla-gar-ut', 1.64, 'Nu kan alla gå ut igen.'],
  ['47a-en-regnbage', 1.86, 'Men titta! Vad är det?'],
  ['48-sol-och-regn', 3.10, 'Regnbågen kommer när solen lyser på regnet.'],
  ['49-fargerna', 3.08, 'Röd … gul … grön … och blå.'],
  ['50-mysig-hostdag', 2.13, 'Åh, vilken mysig höstdag!'],
  ['51-torka-svansen', 2.47, 'Vad sa du, räven? Ska du gå hem och torka svansen?'],
  ['52-bra-ide', 1.69, 'Ja, bra idé!'],
  ['53-da-sager-vi-hej-da', 1.20, 'Då säger vi hej då.'],
  ['54-hej-da-musen', 0.99, 'Hej då, musen!'],
  ['55-hej-da-igelkotten', 1.30, 'Hej då, igelkotten!'],
  ['56-hej-da-kojan', 1.08, 'Hej då, kojan!'],
  ['57-hej-da-regnbagen', 1.41, 'Hej då, regnbågen!'],
  ['58-hej-da-raven', 2.15, 'Och hej då, räven! Vi ses!'],
  ['15b-ett-lov-som-gar', 1.54, 'Ett löv som går!'],
  ['27b-taggarna-sticks', 2.07, 'Jaha, taggarna sticks!'],
  ['39b-far-svansen-plats', 1.00, 'Får den plats?'],
  ['44b-nu-ar-det-tyst', 2.27, 'Vad hände? Det är alldeles tyst.'],
  ['47b-en-regnbage', 1.40, 'En regnbåge!'],
];
export const ROST = EN ? (await import(`./rostdata-${DE ? 'de' : PL ? 'pl' : 'en'}.mjs`)).ROST : ROST_SV;
export const L = n => ROST[n - 1][1], LSV = n => ROST_SV[n - 1][1];
// ordens tider inne i replikerna (whisper + silencedetect): talen i 41, färgerna i 49, "i kojan"/"in the fort" i 42
export const ORD = DE || PL ? { de: { tal: [0, 0.82, 1.63], farg: [0.09, 0.94, 1.72, 2.79], kojan: 1.51 }, pl: { tal: [0.07, 0.85, 1.54], farg: [0.06, 0.97, 1.84, 2.85], kojan: 1.58 } }[DE ? 'de' : 'pl'] : EN ? { tal: [0.03, 0.97, 1.83], farg: [0, 0.99, 2.13, 3.67], kojan: 2.23 } : { tal: null, farg: [0, 0.86, 1.59, 2.41], kojan: 1.0 };
// EN: tiderna i en rad är skrivna efter Malins längder. Före repliken ligger de kvar, inne i den flyttas de i proportion, efter den med skillnaden.
// TID(id, x): Malins tid i raden -> den här versionens; TILLBAKA(id, x) åt andra hållet. På svenska ändras inget.
const KARTA = {};
const flytta = (k, x) => { let d = 0; for (const [a, b, c, e] of k ?? []) { if (x < a) break; if (x < b) return c + (x - a) * (e - c) / (b - a); d = e - b; } return x + d; };
export const TID = (id, x) => EN ? flytta(KARTA[id], x) : x;
export const TILLBAKA = (id, x) => EN ? flytta(KARTA[id]?.map(([a, b, c, e]) => [c, e, a, b]), x) : x;
// de engelska hej-tagningarna är starkare än de svenska: ner till samma nivå (räven som i 069, musen mätt med volumedetect)
// DE: räven som i 069, musens Hallo!/Tschüss! mätta med volumedetect. PL: som 069, inget ändrat
const EN_VOL = DE ? { 'rav-gullig/rav-gullig-1': 0.4, 'rav-gullig/rav-gullig-8': 0.36, 'mus-hej/mus-hej-1': 0.73, 'mus-hejda/mus-hejda-3': 0.75 } : PL ? {} : { 'rav-gullig/rav-gullig-1': 0.47, 'rav-gullig/rav-gullig-8': 0.27, 'mus-hej/mus-hej-1': 0.67, 'mus-hejda/mus-hejda-1': 0.72 };
export const GLES = 1.0, GISS = 3.0, SVAR = 1.0;   // luften i radens slut, gisspausen, pausen före Malins eget svar
const START = { vy: 'bord', parm: 0, kort: 0, fig: null, gra: 0, regn: 0, sol: true, bage: 0, para: null, koja: false, mus: null, ig: null, lov: null, droppar: null, kontur: null, siffra: null, glimt: null };
const ENG = { droppar: null, siffra: null, glimt: null };   // gäller bara sin rad
const ORDLJUD = { 41: x => 1.0 + ORD.tal[[1.0, 1.45, 2.4].indexOf(x)], 49: x => x };   // ljuden på orden: egna tider
const TIDIGARE = { 15: 0.68, 39: 0.78 };   // tyska: "Oh!" och "Hm…" låg i raden före, nu först i 15a och 39a. Bara rösten börjar tidigare, bilden och allt annat ligger kvar (2026-12-29)
function R(id, plats, rep, svans, bild, s = {}, ljud = []) {
  let t = 0, ts = 0; KARTA[id] = [];
  const malin = rep.map(([n, fore]) => { t += fore; ts += fore; const m = [n, +(t - (DE ? TIDIGARE[n] ?? 0 : 0)).toFixed(2)]; KARTA[id].push([ts, ts + LSV(n), t, t + L(n)]); t += L(n); ts += LSV(n); return m; });
  if (EN) ljud = ljud.map(([f, x, v, o]) => [f, +(ORDLJUD[id]?.(x) ?? TID(id, x)).toFixed(2), +((v ?? 0.5) * (EN_VOL[f] ?? 1)).toFixed(3), ...(o ? [{ ...o, langd: +(TID(id, x + o.langd) - TID(id, x)).toFixed(2) }] : [])]);
  const enPaus = rep.some(([n]) => L(n) < LSV(n)) ? 0.6 : 0;   // extra luft bara där rösten är kortare än Malin (som 069)
  return { id, plats, bild, malin, ljud, ljudtext: ljud.map(l => l[0].split('/').pop()).filter((x, i, a) => a.indexOf(x) === i).join(', ') || '–', d: +(t + svans).toFixed(2), s: { ...ENG, ...s }, enPaus };
}
const F = (p, e = 'glad', po = {}) => ({ p, e, po }), HALL = { armar: [92, 0] }, H = (e, po = {}) => F(HEM, e, { ...HALL, ...po });   // H: räven håller paraplyet
const rav = n => `rav-gullig/rav-gullig-${n}`, fniss = n => `rav-fniss/rav-fniss-${n}`, tass = (t, n, v = 0.2) => Array.from({ length: n }, (_, i) => [`tass/tass-${1 + i % 6}`, +(t + 0.45 * i).toFixed(2), v]);
const PARA = { p: HEM }, STAR = { p: [-0.42, 0.2], star: true, lut: 0 }, [hx, hz] = HEM, sv = [hx + 0.15, hz + 0.03];   // sv: ovanför svansen
export const RADER = [
  R('01', 'Skrivbordet', [[1, 0.6]], 0.6, 'Den bruna boken med paraplyet på pärmen', { ...START }, [['glimt/glimt-1', 0.2, 0.4]]),
  R('02', 'Kameran glider in', [[2, 1.4]], 1.4, 'Pärmen slås upp, korten fälls upp bakifrån', { vy: 'in', parm: 1, kort: 1 }, [['prassel-tyg/prassel-tyg-1', 0, 0.5], ['pop/pop-1', 0.7, 0.3]]),
  R('03', 'Lövträden', [[3, 1.2]], GLES, 'Kameran glider förbi träden, ett löv faller först', { vy: 'traden' }, [['prassel-lov/prassel-lov-1', 0.2, 0.35]]),
  R('04', 'Entrén, helbild', [[4, 2.4]], 1.6, 'Räven går in från höger, stannar, vinkar. Malin efter stoppet', { vy: 'entre', fig: F(HEM, 'jatteglad', { armar: [100, 0] }) }, [...tass(0.3, 4), [rav('1'), 4.2, 0.75]]),
  R('05', 'Halvbild', [[5, 0.9]], 2.2, 'Glad, nickar i pausen', { vy: 'halv', fig: F(HEM, 'glad') }, [[rav('2'), 3.0, 0.8]]),
  R('06', 'Halvbild', [[6, 1.8]], GISS, 'Gissa 1: molnen blir gråa, två droppar hörs först, öronen vrider sig. En droppe faller på slutet', { vy: 'halv', gra: 0.7, sol: false, fig: F(HEM, 'lyssnar'), droppar: [[0.02, 0.3, 0.3]] }, [['regn-borjan/regn-borjan-1', 0, 0.8]]),
  R('07', 'Hela uppslaget', [[7, 1.2]], 1.4, 'Regnet faller, små ringar på marken. Kameran glider från träden till räven', { vy: 'regn', gra: 1, regn: 1, fig: F(HEM, 'forvanad') }),
  R('08', 'Närbild', [[8, 1.2]], 2.2, 'Droppar på öronen först, öronen sjunker. Trumpen, nickar', { vy: 'oron', fig: F(HEM, 'ledsen'), droppar: [[hx - 0.07, 0.345, hz + 0.02], [hx + 0.06, 0.35, hz + 0.02], [hx - 0.04, 0.37, hz + 0.02], [hx + 0.085, 0.325, hz + 0.02]] }, [['droppar/droppar-1', 0.2, 0.5], ['droppar/droppar-1', 0.6, 0.4], [rav('6d'), 4.2, 0.75]]),
  R('09', 'Närbild', [[9, 0.6]], 1.6, 'Vickar på öronen, droppar rinner av', { fig: F(HEM, 'ledsen', { oron: [6, -6] }), droppar: [[hx - 0.12, 0.27, hz + 0.02], [hx + 0.12, 0.26, hz + 0.02]] }, [[rav('6b'), 2.7, 0.75]]),
  R('10', 'Kritan ritar', [[10, 1.2]], GISS, 'Gissa 2: kupolen först, sedan skaftet. Kritan svajar', { vy: 'ritpara', kontur: 'paraply', para: PARA, fig: F(HEM, 'nyfiken', { rikt: -0.5, upp: 0.5 }) }, [['krita-ritar/krita-ritar-2', 0.2, 0.9, { langd: 4.6, fade: 0.4, loop: true }]]),
  R('11', 'Kritan ritar', [[11, 1.0]], 1.8, 'Paraplyet fylls i och glider ner i tassen', { vy: 'para', kontur: null, fig: H('jatteglad') }, [['glitter/glitter-1', 0.1, 0.45], [rav('2b'), 3.5, 0.8]]),
  R('12', 'Halvbild', [[12, 0.5]], 1.8, 'Räven nickar', { vy: 'para-h', fig: H('glad') }, [[rav('7'), 1.8, 0.75]]),
  R('13', 'Duken, närbild', [[13, 1.2]], 1.6, 'Dropparna studsar på duken och rinner av vid kanten', { vy: 'duk', fig: H('glad', { upp: 0.5 }), droppar: [[-0.47, 0.5, hz + 0.02], [-0.4, 0.57, hz + 0.02], [-0.3, 0.58, hz + 0.02], [-0.2, 0.52, hz + 0.02]] }, [['regn-paraply/regn-paraply-1', 0, 0.9, { langd: 5, fadeIn: 0.3, fade: 1 }]]),
  R('14', 'Halvbild', [[14, 0.8]], 1.8, 'Öronen reser sig. En droppe landar på svansen, den rycker till', { vy: 'para-h', fig: H('jatteglad'), droppar: [[sv[0], 0.22, sv[1]]] }, [[rav('3'), 3.3, 0.8], ['droppar/droppar-1', 2.6, 0.35]]),
  R('15', 'Marken till vänster', [[15, 1.6], [59, SVAR]], GLES, 'Ett gult löv går över marken, stannar, går igen', { vy: 'lov', lov: [-0.7, 0.36, 0.118, 0.1], mus: { p: [-0.7, 0.34], mun: 'le' } }, [['prassel-lov/prassel-lov-1', 0.2, 0.3], ...tass(0.3, 3, 0.1), ...tass(4.2, 2, 0.1)]),
  R('16', 'Lövet, närbild', [[16, 0.8]], GISS + 0.4, 'Gissa 3: små fötter under lövet, ett pip på slutet', { vy: 'lov-nara' }, [['mus-pip/mus-pip-6', 4.8, 0.6]]),
  R('17', 'Musen, närbild', [[17, 0.9]], 1.6, 'Lövet glider av, musen tittar upp', { vy: 'musen', lov: [-0.89, 0.365, 0.083, 1.4], mus: { p: [-0.7, 0.34], oga: 'stor', mun: 'glad', hg: 4 } }, [['pop/pop-1', 0.2, 0.3], ['mus-hej/mus-hej-1', 3.9, 0.28]]),
  R('18', 'Musen, närbild', [[18, 1.2]], 2.0, 'Musen huttrar först. Piper och nickar', { mus: { p: [-0.7, 0.34], mun: 'sur', oron: [-8, 8] } }, [['huttra/huttra-1', 0.1, 0.4], ['mus-pip/mus-pip-6', 2.9, 0.5]]),
  R('19', 'Räven och musen', [[19, 0.6]], 2.4, 'Musen tittar på räven. Räven nickar', { vy: 'kant', lov: null, fig: H('glad', { rikt: -0.6 }), mus: { p: [-0.64, 0.34] } }, [[rav('7c'), 3.3, 0.75]]),
  R('20', 'Under paraplyet', [[20, 0.6]], 1.4, 'Musen tassar in, framme på "så där"', { vy: 'under', fig: H('glad', { ner: 0.4 }), mus: { p: UNDER.mus, mun: 'glad' } }, [...tass(0.3, 4, 0.12), ['mus-fortjust/mus-fortjust-1', 2.7, 0.85]]),
  R('21', 'Under paraplyet', [[21, 0.5]], 1.8, 'Musen tittar upp på duken och pustar ut', { mus: { p: UNDER.mus, oga: 'glad', mun: 'glad', hg: 6 } }, [['mus-suck/mus-suck-1', 2.1, 0.28]]),
  R('22', 'Vänsterkanten', [[22, 1.4]], 1.6, 'En nos och några taggar i bildens kant, snusar först', { vy: 'kant', fig: H('lyssnar', { rikt: -0.6 }), ig: { p: [-1.06, 0.34], nos: 10 } }, [['nos/nos-2', 0.1, 0.75]]),
  R('23', 'Igelkotten, närbild', [[23, 1.2]], GLES, 'Igelkotten går in i bild', { vy: 'igel', ig: { p: [-0.78, 0.34], mun: 'glad', ben: [0.4, 0] } }, tass(0.1, 3)),
  R('24', 'Igelkotten, närbild', [[24, 1.8]], GLES, 'Igelkotten skakar av sig droppar först', { ig: { p: [-0.78, 0.34], oga: 'blund', svans: 10 }, droppar: [[-0.9, 0.11, 0.36, 0.9], [-0.65, 0.12, 0.36, -0.9], [-0.86, 0.15, 0.36, 0.5], [-0.69, 0.165, 0.36, -0.5]] }, [['skaka-vatten/skaka-vatten-1', 0.1, 0.65]]),
  R('25', 'Räven och igelkotten', [[25, 0.6]], 2.4, 'Räven tittar på den lilla platsen, nickar', { vy: 'kant', fig: H('tanker', { rikt: -0.4, ner: 0.3 }), ig: { p: [-0.72, 0.34] } }, [[rav('7'), 2.8, 0.75]]),
  R('26', 'Under paraplyet', [[26, 0.6]], 1.0, 'Igelkotten går in, framme på "så där"', { vy: 'under', fig: H('glad', { rikt: -0.3 }), ig: { p: UNDER.igNara, mun: 'glad' } }, tass(0.3, 4, 0.15)),
  R('27', 'Under paraplyet', [[27, 0.9], [60, SVAR]], 1.2, 'Taggarna nuddar räven: stora ögon, ett litet skutt på stället', { fig: H('forvanad'), ig: { p: UNDER.igNara, oga: 'stor', mun: 'o' }, mus: { p: UNDER.mus, oga: 'stor', mun: 'o' } }, [[rav('5c'), 0.1, 0.75]]),
  R('28', 'Under paraplyet', [[28, 1.0]], 2.0, 'Igelkotten backar ett steg först, räven fnissar', { fig: H('fnissig'), ig: { p: UNDER.ig, mun: 'le' }, mus: { p: UNDER.mus, mun: 'glad' } }, [...tass(0.1, 2), [fniss('1'), 3.6, 0.7]]),
  R('29', 'Halvbild', [[29, 0.6]], 1.4, 'Var och en gungar till', { vy: 'para', fig: H('jatteglad'), ig: { p: UNDER.ig, mun: 'glad' } }, [['glimt/glimt-2', 0.2, 0.4]]),
  R('30', 'Glid åt höger', [[30, 1.6]], 1.2, 'En rad droppar faller på svansen, räven tittar dit', { vy: 'para-h', fig: H('forvanad', { rikt: 0.6 }), droppar: [[sv[0], 0.2, sv[1]], [sv[0] + 0.02, 0.28, sv[1]], [sv[0] - 0.01, 0.36, sv[1]]] }, [['droppar/droppar-1', 0.2, 0.45], ['droppar/droppar-1', 0.7, 0.45], ['droppar/droppar-1', 1.2, 0.45]]),
  R('31', 'Svansen, närbild', [[31, 0.8]], 1.8, 'Den blöta svansen sticker ut i regnet och rycker till', { vy: 'svans', fig: H('ledsen', { rikt: 0.5 }), droppar: [[sv[0] + 0.01, 0.21, sv[1]], [sv[0] + 0.05, 0.15, sv[1]], [sv[0] - 0.02, 0.28, sv[1]]] }, [['droppar/droppar-1', 0.1, 0.45], [rav('6b'), 4.4, 0.75]]),
  R('32', 'Halvbild', [[32, 0.8]], 1.8, 'Alla tittar på svansen, sedan på oss', { vy: 'para', fig: H('tanker') , mus: { p: UNDER.mus }, ig: { p: UNDER.ig } }, [[rav('5'), 4.3, 0.7]]),
  R('33', 'Kritan ritar', [[33, 1.2]], GISS, 'Gissa 4: en stor båge, sedan öppningen och löven. Kritan svajar', { vy: 'ritkoja', kontur: 'koja', fig: H('nyfiken', { rikt: 0.6 }) }, [['krita-ritar/krita-ritar-2', 0.2, 0.9, { langd: 4.6, fade: 0.4, loop: true }]]),
  R('34', 'Kojan', [[34, 1.0]], 1.6, 'Kojan fylls i, klar före namnet', { vy: 'ritkoja', kontur: null, koja: true, fig: H('jatteglad', { rikt: 0.5 }) }, [['glitter/glitter-1', 0.1, 0.45], [rav('2c'), 4.0, 0.8]]),
  R('35', 'Halvbild', [[35, 0.5]], 2.0, 'Räven nickar, djuren skuttar till', { vy: 'para', fig: H('glad'), mus: { p: UNDER.mus, oga: 'glad', mun: 'glad' }, ig: { p: UNDER.ig, mun: 'glad' } }, [[rav('2b'), 2.2, 0.8], ['mus-pip/mus-pip-7', 3.0, 0.5]]),
  R('36', 'Kojan', [[36, 0.8]], 1.6, 'Musen tassar in i kojan', { vy: 'koja-bred', mus: { p: INNE.mus, mun: 'glad' }, fig: H('glad', { rikt: 0.5 }) }, tass(0.4, 5, 0.12)),
  R('37', 'Kojan', [[37, 0.8]], 1.6, 'Igelkotten går in', { ig: { p: INNE.ig, mun: 'glad' } }, tass(0.4, 5, 0.16)),
  R('38', 'Kojan', [[38, 0.8]], 1.8, 'Paraplyet får stå kvar. Räven går in sist', { para: STAR, fig: F([INNE.rav[0] + 0.1, INNE.rav[1]], 'glad', { rikt: -0.3 }) }, tass(0.4, 6)),
  R('39', 'Svansen, närbild', [[39, 1.0], [61, SVAR]], GISS, 'Gissa 5: svansen hänger kvar utanför öppningen, en droppe landar på den', { vy: 'koja-svans', fig: F([INNE.rav[0] + 0.1, INNE.rav[1]], 'forvanad', { rikt: 0.6 }), droppar: [[INNE.rav[0] + 0.25, 0.2, 0.12]] }, [['droppar/droppar-1', 0.3, 0.45], ['droppar/droppar-1', 4.8, 0.4]]),
  R('40', 'Kojan, halvbild', [[40, 1.2]], 2.0, 'Svansspetsen glider in först. Räven fnissar nöjt', { vy: 'koja-in', fig: F(INNE.rav, 'jatteglad') }, [['pop/pop-1', 0.8, 0.3], [fniss('4'), 3.8, 0.7]]),
  R('41', 'Kojan rakt framifrån', [[41, 1.0]], GLES, 'Varje djur gungar till på sitt tal', { vy: 'koja-in', fig: F(INNE.rav, 'glad'), siffra: [[1, [INNE.ig[0] - 0.05, 0.22, 0.12]], [2, [INNE.mus[0] + 0.14, 0.13, 0.17]], [3, [INNE.rav[0] + 0.17, 0.33, 0.1]]] }, [['glimt/glimt-2', 1.0, 0.4], ['glimt/glimt-2', 1.45, 0.4], ['glimt/glimt-2', 2.4, 0.4]]),
  R('42', 'Regnet, sedan in i kojan', [[42, 1.2]], 1.4, 'Regnet framför kojan, kameran glider in till djuren på "i kojan"', { vy: 'koja', fig: F(INNE.rav, 'glad') }),
  R('43', 'Lövtaket', [[43, 1.2]], 1.4, 'Dropparna studsar på lövtaket, alla tittar upp', { vy: 'tak', fig: F(INNE.rav, 'glad', { upp: 0.7 }), droppar: [[KOJA[0] - 0.2, 0.6, 0.06], [KOJA[0] - 0.04, 0.68, 0.06], [KOJA[0] + 0.12, 0.66, 0.06], [KOJA[0] + 0.24, 0.57, 0.06]] }, [['regn-lovtak/regn-lovtak-1', 0, 0.9, { langd: 5.6, fadeIn: 0.3, fade: 1.2 }]]),
  R('44', 'Kojan', [[44, 2.8], [62, 1.4]], GLES, 'Regnet tunnas ut och slutar först. Helt tyst, öronen upp', { vy: 'koja-in', regn: 0, gra: 0.6, fig: F(INNE.rav, 'lyssnar'), mus: { p: INNE.mus, oga: 'stor' }, ig: { p: INNE.ig } }),
  R('45', 'Hela uppslaget', [[45, 1.4]], 1.2, 'Molnen blir vita, solen kommer fram, ljuset blir varmt', { vy: 'ute', gra: 0, sol: true, fig: F(INNE.rav, 'jatteglad') }, [['glitter/glitter-2', 0.3, 0.45], ['fagelkvitter/fagelkvitter-1-stark', 0.8, 0.3, { langd: 60, fadeIn: 1.5, fade: 2.5, loop: true }]]),
  R('46', 'Hela uppslaget', [[46, 0.6]], 2.4, 'Djuren går ut, räven sist', { vy: 'ute', fig: F(UTE.rav), mus: { p: UTE.mus, mun: 'glad', hoger: false }, ig: { p: UTE.ig, mun: 'glad', hoger: false } }, tass(0.3, 7, 0.16)),
  R('47', 'Himlen', [[47, 1.2]], SVAR, 'Kameran glider upp mot kullen, bågen börjar växa', { vy: 'himmel', bage: 1, fig: F(UTE.rav, 'forvanad', { upp: 0.7 }) }),
  R('47b', 'Himlen', [[63, 0]], 1.8, 'Hela bågen på ordet', { bage: 4, fig: F(UTE.rav, 'jatteglad', { upp: 0.7 }) }, [['tindra/tindra-3', 0, 0.35], [rav('2d'), 1.9, 0.8]]),
  R('48', 'Hela uppslaget', [[48, 0.8]], GLES, 'Solen och de sista dropparna i luften, bågen mitt emot', { vy: 'himmel', regn: 0.25, fig: F(UTE.rav) }, [['glimt/glimt-1', 0.3, 0.4]]),
  R('49', 'Regnbågen, närbild', [[49, 0.8]], 1.4, 'Varje band glimtar på sitt ord', { vy: 'bage', regn: 0, glimt: [[0.3, 1.17, -0.8]] }, ORD.farg.map(x => ['glimt/glimt-1', 0.8 + x, 0.4])),
  R('50', 'Alla under regnbågen', [[50, 0.8]], 1.6, 'Alla tre under regnbågen', { vy: 'alla', fig: F(UTE.rav, 'jatteglad') }),
  R('51', 'Halvbild', [[51, 2.2]], 2.2, 'Räven tittar på sin blöta svans och skakar den först. Nickar', { vy: 'halv', fig: F(UTE.rav, 'forvanad', { rikt: 0.6 }), droppar: [[UTE.rav[0] + 0.23, 0.09, 0.44, -0.9], [UTE.rav[0] + 0.21, 0.14, 0.44, -0.5], [UTE.rav[0] + 0.15, 0.15, 0.44, 0.2]] }, [['skaka-vatten/skaka-vatten-1', 0.1, 0.5], [rav('7c'), 4.9, 0.75]]),
  R('52', 'Halvbild', [[52, 0.5]], GLES, 'Räven nickar', { fig: F(UTE.rav, 'glad') }),
  R('53', 'Hela uppslaget', [[53, 0.6]], 1.2, 'Kameran glider ut lite', { vy: 'alla' }),
  R('54', 'Musen', [[54, 0.6]], 1.6, 'Musen med sitt löv', { vy: 'mus2', lov: [UTE.mus[0] + 0.09, UTE.mus[1] - 0.03, 0.075, -0.25], ig: { p: [UTE.ig[0] - 0.03, UTE.ig[1]], mun: 'glad', hoger: false } }, [[`mus-hejda/mus-hejda-${DE || PL ? 3 : 1}`, 1.7, 0.3]]),
  R('55', 'Igelkotten', [[55, 0.6]], 1.6, 'Igelkotten nosar', { vy: 'ig2', lov: null, ig: { p: UTE.ig, oga: 'glad', mun: 'glad', hoger: false } }, [['nos/nos-3', 2.0, 0.65]]),
  R('56', 'Kojan', [[56, 0.6]], 1.4, 'Löven på kojan prasslar', { vy: 'koja-hej' }, [['prassel-lov/prassel-lov-1', 0.2, 0.35]]),
  R('57', 'Regnbågen', [[57, 0.6]], 1.4, 'Regnbågen glimtar', { vy: 'bage', glimt: [[0.3, 1.17, -0.8], [-0.1, 0.98, -0.8], [0.7, 0.98, -0.8]] }, [['glimt/glimt-2', 0.3, 0.4]]),
  R('58', 'Halvbild', [[58, 0.8]], 2.2, 'Räven vinkar', { vy: 'slut', fig: F(UTE.rav, 'jatteglad', { armar: [100, 0] }) }, [[rav('8'), 3.1, 0.75]]),
  R('59', 'Skrivbordet', [], 3.05, 'Kameran ut, korten ner, pärmen stängs, kritiris', { ...START }, [['prassel-tyg/prassel-tyg-1', 0.8, 0.5], ['landa-mjuk/landa-mjuk-1', 1.3, 0.5]]),
];
{ let s = {}, t = 0; for (const r of RADER) { r.s = s = { ...s, ...r.s }; r.t0 = t; t += r.d + (EN ? r.enPaus : 0); }   // läget ärvs från raden före
  const A = id => RADER.find(r => r.id === id);
  A('07').ljud.push(['regn/regn-4', 0, 1.8, { langd: +(A('44').t0 + 1.3 - A('07').t0).toFixed(2), fadeIn: 2, fade: 1.3, loop: true }]); A('07').ljudtext = 'regn-4 (till rad 44)';   // regnmattan, sedan 1,5 s helt tyst
  A('45').ljud[1][3].langd = +(A('59').t0 - A('45').t0 + 1).toFixed(2); }
