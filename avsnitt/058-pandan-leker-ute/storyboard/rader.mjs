// Storyboardens rader för 058 Pandan leker ute (förlaga för formen: 061): en stillbild per uppslag i ../manus.md (01, 4, 14, 21,
// 22 och 24 är delade, för att bilden byts mitt i uppslaget). bygg.mjs räknar starttiderna, ritar stillbilderna ur scen.html,
// skriver tabellen i storyboard.md, index.html och animatiken.
// d = radens längd i s. malin = [[replikens nr i ROST, s in i raden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, volym (0,7)]].
//
// Malins repliker: tagning v2 2026-12-08 (tre hela tagningar, eleven_v4, verktyg/eleven-tagning.py + dela-tagning.py), −3 dBFS. Filnamn och text ur ../rost.txt, längderna mätta.
// Sanna 8/12: "pacing is a bit too fast overall": PAUS och SLAG gäller nu också svenskan (rösten saktas aldrig ner).
export const UPPSKATTAD = false;
// EN=1 (node) eller ?en (webbläsaren): engelska versionen, Shannys repliker ur rostdata-en.mjs (verktyg/rostdata.mjs), 2026-12-04 (som 059).
// Shanny är snabbare än Malin (Sanna 4/12): rösten saktas inte ner; i stället PAUS efter varje replik (räknas in i längden, så att bild,
// ljud och scenens ML() följer med) och SLAG, ett reaktionsslag i slutet av raden efter frågor och händelser (längst ner).
export const EN = globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
// PL=1 eller ?pl: polska versionen (Julia, rostdata-pl.mjs), samma PAUS och SLAG som EN (2026-12-16).
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
// DE=1 eller ?de: tyska versionen (Mama, rostdata-de.mjs), 2026-12-24. Raderna och händelserna som den svenska v2 (34b och 35b finns), inte som en/pl.
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
const PAUS = 0.6;
export const ROST = ((EN || PL || DE) ? (await import(DE ? './rostdata-de.mjs' : PL ? './rostdata-pl.mjs' : './rostdata-en.mjs')).ROST : [
  ['01-kritan-ritar', 1.78, 'Kritan ritar …'],
  ['02-vad-blir-det', 2.25, 'Hm … vad blir det nu?'],
  ['03-oj-en-gungand', 1.77, 'Oj! En gungand!'],
  ['03b-vilken-farg-gunganden', 1.72, 'Vilken färg har gunganden?'],
  ['03c-gul-gungand', 2.19, 'Gul! En gul gungand.'],
  ['04-hej-pandan', 2.19, 'Hej, pandan! Hej, hej!'],
  ['04b-roligt-att-du-kom-ut', 2.32, 'Vad roligt att du kom ut, pandan!'],
  ['05-vill-du-leka-ute', 1.53, 'Vill du leka ute, pandan?'],
  ['06-vad-kul-nu-leker-vi', 2.26, 'Ja, vad kul! Nu leker vi!'],
  ['07-vad-sager-du', 1.22, 'Vad säger du, pandan?'],
  ['08-inget-att-leka-med', 1.49, 'Har du inget att leka med?'],
  ['09-massor-av-saker', 3.24, 'Hm … det finns ju massor av saker på lekplatsen.'],
  ['09b-vill-du-gunga', 1.46, 'Vill du gunga på gunganden?'],
  ['09c-inte-nu-okej', 1.58, 'Inte nu? Okej.'],
  ['09d-vill-du-leka-i-sandladan', 1.48, 'Vill du leka i sandlådan?'],
  ['09e-inte-det-heller', 1.21, 'Inte det heller.'],
  ['10-naha-oj-da', 1.59, 'Nähä. Oj då.'],
  ['11-vad-ska-pandan-leka-med', 2.52, 'Hm … vad ska pandan leka med?'],
  ['12-kritan-ritar-nagot', 2.77, 'Titta! Kritan ritar något på marken.'],
  ['13-en-boll', 1.75, 'En boll! Varsågod!'],
  ['14-tack-kritan', 1.57, 'Tack, kritan!'],
  ['14b-vilken-farg-bollen', 1.49, 'Vilken färg har bollen?'],
  ['14c-rod-boll', 1.93, 'Röd! En röd boll.'],
  ['15-puffar-pa-bollen', 2.33, 'Oj! Pandan puffar på bollen!'],
  ['16-bollen-gungar', 3.20, 'Oj! Bollen gungar på gunganden!'],
  ['16b-gung-gung-bollen', 1.37, 'Gung, gung, bollen!'],
  ['17-ska-bollen-rulla', 1.68, 'Ska bollen rulla nu, pandan?'],
  ['18-ja-bra-ide', 1.50, 'Ja, bra idé!'],
  ['19-i-sandladan', 4.71, 'Bollen rullar. Rulla, rulla … där! I sandlådan.'],
  ['19b-full-av-sand', 3.29, 'Oj, bollen är full av sand!'],
  ['20-bakom-gunganden', 3.44, 'Rulla, rulla … där! Bakom gunganden.'],
  ['20b-ser-du-bollen', 2.91, 'Ser du bollen, pandan? Ja, där är den!'],
  ['21-bollen-ar-borta', 4.11, 'Oj, nu är bollen borta. Pandan vet inte var bollen är.'],
  ['22-kan-du-hjalpa', 2.90, 'Kan du hjälpa pandan? Kan du se var bollen är?'],
  ['23-bakom-tradet', 2.22, 'Ja, där! Bakom trädet!'],
  ['24-bollen-rullar-fram', 3.40, 'Bollen rullar fram. Rulla, rulla … där!'],
  ['25-bollen-ar-tillbaka', 3.22, 'Bollen är tillbaka! Nu är pandan glad.'],
  ['26-puffade-hogt', 2.69, 'Oj! Pandan puffade bollen högt!'],
  ['27-fastnade-i-tradet', 2.73, 'Oj! Bollen fastnade uppe i trädet!'],
  ['28-kan-du-na-bollen', 1.52, 'Kan du nå bollen, pandan?'],
  ['29-tradet-ar-for-hogt', 2.07, 'Nej, trädet är för högt.'],
  ['31-ett-apple', 2.01, 'Oj! Ett äpple ramlade ner!'],
  ['32-applet-rullade-ivag', 2.31, 'Oj då. Äpplet rullade iväg.'],
  ['33-vilken-farg', 1.60, 'Vilken färg har äpplet?'],
  ['34-ar-det-gront', 0.70, 'Är det grönt?'],
  ['34b-nej', 0.62, 'Nej.'],
  ['35-ar-det-gult', 0.66, 'Är det gult?'],
  ['35b-nej', 0.55, 'Nej.'],   // 34/35 delade vid pausen före "Nej" (samma tagning), Sanna 8/12: pandan skakar på huvudet, mer paus
  ['36-det-ar-rott', 2.42, 'Det är rött! Precis som bollen.'],
  ['37-rott-apple-rod-boll', 2.50, 'Ett rött äpple och en röd boll.'],
  ['39-kritan-ritar-under-tradet', 2.51, 'Titta! Kritan ritar något igen.'],
  ['40-en-hink', 2.86, 'En hink! Då landar bollen i hinken.'],
  ['41-tack-for-hinken', 1.11, 'Tack, kritan!'],
  ['42-puffa-en-gang-till', 1.75, 'Puffa på trädet en gång till!'],
  ['43-rakt-ner-i-hinken', 2.72, 'Där kommer bollen! Rakt ner i hinken!'],
  ['44-ska-du-smaka', 1.80, 'Ska du smaka på äpplet, pandan?'],
  ['45-mums-vad-gott', 1.90, 'Mums! Vad gott!'],
  ['45b-nu-far-pandan-gunga', 1.67, 'Och nu vill pandan gunga!'],
  ['46-nu-gungar-pandan', 3.53, 'Nu gungar pandan. Gung … gung …'],
  ['46c-vad-mysigt', 1.35, 'Vad mysigt!'],
  ['47-var-det-roligt', 1.59, 'Var det roligt att leka ute?'],
  ['48-ja-det-tyckte-jag', 1.68, 'Ja, det tyckte jag också!'],
  ['49-hej-da-pandan', 2.03, 'Hej då, pandan! Hej då, bollen!'],
  ['49b-hej-da-gunganden', 1.29, 'Hej då, gunganden!'],
  ['50-vi-ses-snart', 2.53, 'Hej då! Vi ses snart!'],
]).map(([n, l, t]) => [n, l ? +(l + PAUS).toFixed(2) : 0, t]);
const NR = k => { const i = ROST.findIndex(r => r[0].split('-')[0] === k); if (i < 0) throw new Error('ingen replik ' + k); return i + 1; };
export const L = k => ROST[NR(k) - 1][1];
const M = (k, o) => [NR(k), o];

// Pandan låter som björnen (Sanna 2026-11-27): brum-gullig. 1c/1d hej, 2/2b förtjust, 3/3b fniss, 4/4b mysig suck, 5/5b nyfiken,
// 6/6b trumpen, 7/7b ljust "mm-hm?" (förvånad, pratar), 8/8b hej då, 1e glad.
// fart = tonhöjden (1 = som den är), så att samma brum inte låter likadant varje gång; 1e och 5b används inte (de väser, Sanna 30/11, 3:31).
// FN = björnens korta fniss (brum-fniss 4–6), langd = ljudet kortas till så många sekunder.
// EN: hej (1c, hörs som "Hey!") byts mot björnens engelska tagning 1 ("Hello!"); hej då 8/8b är redan brum utan ord.
// PL: hej 1c ("Hej!") byts mot 4 ("Mmmm", mysig suck) och brum-fniss-5 ("Hej hej!", "Dzięki") mot 4 (tyst i whisper): inga ord (whisper-cli, 2026-12-16).
// DE: hej 1c byts mot björnens tyska "Hallo!" (brum-gullig-de/1), brum-fniss-5 ("Hej hej!") mot 4.
const BR = (n, o, v) => DE && n === '1c' ? ['brum-gullig-de/brum-gullig-1', o, v] : [`brum-gullig/brum-gullig-${PL && n === '1c' ? '4' : EN && n === '1c' ? '1' : n === '7' || n === '7b' ? '5' : n}`, o, v];   // ingen fart (tonhöjd), 7/7b → 5 (Sanna 8/12: "odd sound effects")
const FN = (n, o, v) => [`brum-fniss/brum-fniss-${(PL || DE) && n === 5 ? 4 : n}`, o, v];
const E = (f, o, v, langd) => [f, o, v, langd];

// rad 22: "Vilken färg har äpplet?", 3 s paus på äpplet, sedan klipp till pandan: fråga, pandan skakar på huvudet (scenens SKAK), "Nej." (Sanna 8/12)
// PL/EN (EN kraschade här sedan v2): svaret "Nie!" ligger i samma tagning som frågan (ingen 34b/35b), så bara frågan läggs ut, med 1,0 s för pandans skakning efter.
const R22 = (() => { let o = 0.4 + L('33') + 3.0; const malin = [M('33', 0.4)];
  if (PL || EN) for (const q of ['34', '35']) { malin.push(M(q, o + 0.3)); o += 0.3 + L(q) + 1.0; }
  else for (const [q, n] of [['34', '34b'], ['35', '35b']]) { malin.push(M(q, o + 0.3), M(n, o + 0.3 + L(q) + 1.4)); o += 0.3 + L(q) + 1.4 + L(n); }
  return { malin, slut: o + 0.4 }; })();
export const RADER = [
  { id: '00', d: 3.3, plats: 'Intro', bild: 'Seriens standardintro *Djuren hittar på!* (3,3 s). ⚠ Platshållare: introt läggs in i filmen', ljudtext: 'introts jingel och röst', ansikte: '–' },

  { id: '01a', d: 6.0, plats: 'Papperet, helbild', malin: [M('01', 3.0)], ljud: [E('skogsljud/skogsljud-1', 0, 0.35), E('krita-ritar/krita-ritar-1', 0.3)],
    bild: 'Kritan ritar gungandens kontur i ett drag (ca 2,8 s), sedan näbben, ögat, vingen och fjädern', ljudtext: 'kritan ritar, skogsljud', ansikte: '–' },
  { id: '01b', d: 7.0, plats: 'Papperet, helbild', malin: [M('02', 0.3)], ljud: [E('skogsljud/skogsljud-1', 0, 0.35)],
    bild: 'Konturen är klar. Kritan svävar bredvid och svajar: gisspaus 3 s', ljudtext: 'skogsljud', ansikte: '–' },
  { id: '01c', d: 0.6 + L('03') + 0.6, plats: 'Papperet', malin: [M('03', 0.6)], ljud: [E('glitter/glitter-1', 0)],
    bild: 'Den riktiga gunganden fylls i inifrån', ljudtext: '`glitter`', ansikte: '–' },
  { id: '01d', d: 0.4 + L('03b') + 3.0 + L('03c') + 0.8, plats: 'Papperet → zoom in', malin: [M('03b', 0.4), M('03c', 0.4 + L('03b') + 3.0)],
    bild: 'Gunganden på papperet. Paus 3 s: barnet säger färgen. Sista 0,8 s: zoom in i teckningen, in på lekplatsen', ljudtext: '–', ansikte: '–' },

  { id: '1', d: 5.35 + L('04') + 1.35, plats: 'Lekplatsen, helbild → inzoomning till närbild', malin: [M('04', 5.35)],
    ljud: [E('lekplatsljud/lekplatsljud-1', 0, 0.25), E('smasteg/smasteg-2', 0.6, 1.0), E('hopp-mjuk/hopp-mjuk-1', 4.85, 0.4), BR('1c', 5.6 + L('04'))],
    bild: 'Äppelträdet, gunganden, sandlådan. Pandan går lugnt in från vänster (4,6 s), stannar, ett glatt skutt; kameran zoomar in till närbild och pandan vinkar (Sanna 30/11: "more slow walk", "zoom in on panda")', ljudtext: '`smasteg`, `hopp-mjuk`, hej', ansikte: 'jätteglad' },
  { id: '1b', d: 0.4 + L('04b') + 1.6, plats: 'Närbild', malin: [M('04b', 0.4)], ljud: [E('smasteg/smasteg-2', 0.6, 0.35), E('hopp-mjuk/hopp-mjuk-4', 0.4 + L('04b') + 0.2, 0.4), BR('2b', 0.6 + L('04b') + 0.5, undefined, 1.1)],
    bild: 'Pandan trampar glatt på stället medan Malin pratar, sedan ett skutt med armarna upp, öronen upp (Sanna 28/11: "more movement maybe jump or stomping happy")', ljudtext: '`smasteg`, `hopp-mjuk`, glad', ansikte: 'jätteglad' },
  { id: '2', d: 0.5 + L('05') + 1.7 + L('06') + 0.8, plats: 'Närbild', malin: [M('05', 0.5), M('06', 0.5 + L('05') + 1.7)], ljud: [BR('2', 0.7 + L('05'))],
    bild: 'Pandan tittar på oss. **Pausen:** förtjust brum, öronen upp, en nick', ljudtext: 'förtjust i pausen', ansikte: 'nyfiken → jätteglad' },
  { id: '3', d: 4.2 + L('07') + 1.8 + L('08') + 0.8, plats: 'Halvbild → närbild', malin: [M('07', 4.2), M('08', 4.2 + L('07') + 1.8)], ljud: [BR('6b', 4.4 + L('07'), undefined, 1.08)],
    bild: 'Pandan ser sig om åt vänster och åt höger. Klipp till närbild: trumpen min och trumpet brum. Malin frågar "Vad säger du, pandan?", pandan svarar trumpet, Malin tolkar (Sanna 30/11)', ljudtext: 'trumpen ×2', ansikte: 'nyfiken → lite ledsen' },
  { id: '4', d: 0.4 + L('09') + 0.8 + L('09b') + 1.6 + L('09c') + 0.6, plats: 'Helbild', malin: [M('09', 0.4), M('09b', 0.4 + L('09') + 0.8), M('09c', 0.4 + L('09') + 0.8 + L('09b') + 1.6)],
    ljud: [BR('6b', 0.6 + L('09') + 0.8 + L('09b'), 0.6, 0.95)],
    bild: 'Pandan tittar på gunganden och skakar på huvudet', ljudtext: 'trumpet brum i pausen', ansikte: 'nyfiken → trumpen' },
  { id: '4b', d: 0.3 + L('09d') + 1.6 + L('09e') + 0.8 + L('10') + 1.0, plats: 'Helbild', malin: [M('09d', 0.3), M('09e', 0.3 + L('09d') + 1.6), M('10', 0.3 + L('09d') + 1.6 + L('09e') + 0.8)],
    ljud: [BR('6', 0.5 + L('09d'), 0.6, 1.1)],
    bild: 'Pandan tittar på sandlådan och skakar på huvudet. Sedan **närbild:** öronen faller, kroppen sjunker lite', ljudtext: 'trumpet brum i pausen', ansikte: 'lite ledsen' },
  { id: '4c', d: 1.0 + L('11') + 1.0, plats: 'Närbild', malin: [M('11', 1.0)], ljud: [BR('7', 1.2 + L('11'))],
    bild: 'Paus 1 s. Pandan tittar upp på oss', ljudtext: 'nyfiken', ansikte: 'ledsen → nyfiken' },
  { id: '5', d: 0.8 + L('12') + 3.0, plats: 'Marken framför pandan, nära bild', malin: [M('12', 0.8)], ljud: [E('krita-ritar/krita-ritar-2', 0.9)],
    bild: 'Kritan flyger in och ritar bollens kontur: cirkeln, sedan ränderna. Gisspaus 3 s, kritan svävar', ljudtext: 'kritan ritar', ansikte: 'nyfiken' },
  { id: '6', d: 0.6 + L('13') + 1.2, plats: 'Detalj → närbild', malin: [M('13', 0.6)], ljud: [E('glitter/glitter-2', 0), BR('2b', 0.9 + L('13'))],
    bild: 'Bollen fylls i och guppar. Klipp: kawaii-ögon, öronen upp. Kritan flyger ut', ljudtext: '`glitter`, förtjust', ansikte: 'kawaii' },
  { id: '6c', d: 0.4 + L('14') + 1.0, plats: 'Halvbild', malin: [M('14', 0.4)], ljud: [FN(5, 0.6 + L('14'))],
    bild: 'Pandan tittar på bollen och nickar', ljudtext: 'glad', ansikte: 'jätteglad' },
  { id: '6d', d: 0.4 + L('14b') + 3.0 + L('14c') + 0.8, plats: 'Detalj bollen', malin: [M('14b', 0.4), M('14c', 0.4 + L('14b') + 3.0)], ljud: [E('tass/tass-2', 2.35), E('swoosh/swoosh-1', 2.5, 0.3), E('boing/boing-3', 3.2), BR('3', 3.45, 0.6), E('boing/boing-2', 3.8, 0.5), E('boing/boing-4', 4.95, 0.4)],   // tiderna = HUV.t i scenen (8/12: lugnare kast)
    bild: 'Bollen. **Paus 3 s** (klipp till halvbild): pandan kastar upp bollen, den studsar två gånger på huvudet och faller ner på marken igen (Sanna 28/11: "throw up ball bounce on head"). Bollen guppar på "Röd!" i samma bild (inget klipp tillbaka, 8/12)', ljudtext: '`tass`, `boing`, fniss', ansikte: 'förvånad → skrattar' },
  { id: '7', d: 1.5 + L('15') + 1.0, plats: 'Halvbild (samma som 6d och 8)', malin: [M('15', 1.5)],
    ljud: [E('tass/tass-1', 0.2), E('boing/boing-2', 0.9), E('boing/boing-3', 1.3, 0.5), BR('3b', 1.7 + L('15'))],
    bild: 'Pandan lutar sig fram, tassen ligger på bollen och puffar den, den far i en liten båge, landar och studsar två gånger', ljudtext: '`tass`, `boing`, fniss', ansikte: 'fnissig' },
  { id: '8', d: 6.9, plats: 'Halvbild (samma som 6d och 7)', ljud: [E('smasteg/smasteg-1', 0.2, 0.35), E('tass/tass-1', 1.5, 0.5), E('boing/boing-4', 1.7, 0.4), E('tass/tass-2', 2.2, 0.5), E('boing/boing-2', 2.7, 0.4), E('tass/tass-3', 3.2, 0.5), E('boing/boing-1', 3.7, 0.4), E('boing/boing-3', 4.7, 0.3), E('hopp-mjuk/hopp-mjuk-2', 5.65, 0.3), BR('3b', 5.9)],   // DRIB i scenen: start 1,7, period 1,0 (8/12, lugnare)
    bild: 'Tyst: pandan går fram till bollen, lägger tassen på den och dribblar: bollen studsar upp i tassen, tassen trycker ner den, tre gånger. Skutt och fniss (Sanna 30/11: "make pandas hand touch ball, polish animation")', ljudtext: 'brum, `tass`, `boing`, fniss', ansikte: 'nyfiken → fnissig' },
  { id: '9', d: 1.7 + L('16') + 0.4 + L('16b') + 1.0, plats: 'Vidare bild (pandan och gunganden)', malin: [M('16', 1.7), M('16b', 1.7 + L('16') + 0.4)],
    ljud: [E('tass/tass-2', 0.2), E('gung-knarr/gung-knarr-1', 1.15, 0.5), BR('7', 1.8 + L('16') + 0.4 + L('16b'))],
    bild: 'Pandan lägger tassen på bollen och puffar upp den: bollen landar i gungandens sadel och gungar med på fjädern', ljudtext: '`tass`, `gung-knarr`, förvånad', ansikte: 'förvånad → fnissig' },
  { id: '9b', d: 3.4, plats: 'Närbild', ljud: [BR('2', 0.5)],
    bild: 'Tyst slag: pandan tittar på den gungande anden och nickar ivrigt. Sist hoppar bollen ner ur sadeln (Malins "Vill du också gunga? Sen!" struken, Sanna 8/12)', ljudtext: 'förtjust', ansikte: 'jätteglad' },
  { id: '10', d: 0.3 + L('17') + 2.4 + L('18') + 0.8, plats: 'Helbild → närbild', malin: [M('17', 0.3), M('18', 0.3 + L('17') + 2.4)], ljud: [BR('7b', 0.5 + L('17'), undefined, 0.95)],
    bild: 'Bollen ligger framför pandan. **Pausen:** pandan pratar och nickar', ljudtext: 'pratar', ansikte: 'glad' },
  { id: '11', d: 0.5 + L('19') + 2.6, plats: 'Helbild → detalj sandlådan', malin: [M('19', 0.5)],
    ljud: [E('rull/rull-1', 0.5), E('sand/sand-1', 0.5 + L('19') - 1.0), E('hopp-mjuk/hopp-mjuk-2', 4.35, 0.4), E('smasteg/smasteg-2', 1.0 + L('19'), 0.4)],
    bild: 'Bollen rullar åt höger, studsar över sandlådans kant och stannar i sanden **på "där"**: bara toppen syns. Pandan går dit', ljudtext: '`rull`, `sand`, glad, `smasteg`', ansikte: 'glad' },
  { id: '11b', d: 0.4 + L('19b') + 1.0, plats: 'Detalj sandlådan', malin: [M('19b', 0.4)], ljud: [BR('3b', 0.6 + L('19b'))],
    bild: 'Bollen med sand på sig, pandan kikar ner', ljudtext: 'fniss', ansikte: 'fnissig' },
  { id: '12', d: 0.6 + L('20') + 1.3, plats: 'Helbild → detalj gunganden', malin: [M('20', 0.6)],
    ljud: [E('sand/sand-2', 0.1), E('rull/rull-1', 0.4), BR('2', 0.9 + L('20'), undefined, 1.1), E('smasteg/smasteg-1', 1.1 + L('20'), 0.4)],
    bild: 'Pandan puffar ut bollen ur sanden, den rullar åt vänster och stannar bakom gunganden **på "där"**: en röd bit vid fjädern', ljudtext: '`sand`, `rull`, förtjust', ansikte: 'jätteglad' },
  { id: '13', d: 1.6 + L('21') + 1.0, plats: 'Halvbild → närbild', malin: [M('21', 1.6)], ljud: [E('rull/rull-1', 0.1), BR('7b', 1.8 + L('21'), undefined, 0.92)],
    bild: 'Bollen rullar bakom trädet och ut på dess vänstra sida, utom synhåll för pandan (Sanna 30/11). Förvånad (0,3 s stilla), tittar åt vänster och åt höger', ljudtext: '`rull`, förvånad, frågande', ansikte: 'förvånad → nyfiken' },
  { id: '14', d: 0.3 + L('22') + 3.0, plats: 'Närbild → helbild', malin: [M('22', 0.3)], ljud: [],
    bild: '**Kan du hjälpa pandan?** Helbild med alla gömställen, en röd kant till vänster om äppelträdets stam. Paus 5 s', ljudtext: 'tyst', ansikte: 'nyfiken' },
  { id: '14b', d: 2.0, plats: 'Detalj stammen (klipp)', ljud: [E('glimt/glimt-2', 0, 0.35)],
    bild: 'Bollen vid stammen skimrar svagt, glider mycket sakta inåt', ljudtext: '`glimt` svagt', ansikte: '–' },
  { id: '15', d: 0.4 + L('23') + 1.2, plats: 'Detalj → närbild', malin: [M('23', 0.4)], ljud: [E('tindra/tindra-3', 0.2), BR('2b', 0.7 + L('23'), undefined, 1.06)],
    bild: 'Bollen skimrar tydligt. Klipp: pandan jätteglad, öronen upp', ljudtext: '`tindra`, förtjust', ansikte: 'jätteglad' },
  { id: '16', d: 0.6 + L('24') + 1.0, plats: 'Helbild vid trädet', malin: [M('24', 0.6)], ljud: [E('rull/rull-1', 0.6), BR('3', 0.8 + L('24'))],
    bild: 'Bollen rullar fram på stammens vänstra sida, förbi framför trädet och stannar framför pandan **på "där"**', ljudtext: '`rull`, fniss', ansikte: 'fnissig' },
  { id: '17', d: 1.2 + L('25') + 1.0, plats: 'Halvbild', malin: [M('25', 1.2)], ljud: [E('hopp-mjuk/hopp-mjuk-2', 0.2, 0.4), E('hopp-mjuk/hopp-mjuk-3', 0.7, 0.4), FN(5, 1.4 + L('25'), undefined, 1.08)],
    bild: 'Två små glada skutt med bollen bredvid', ljudtext: '`hopp-mjuk` ×2, glad', ansikte: 'jätteglad' },
  { id: '18', d: 0.8 + L('26') + 0.8, plats: 'Helbild', malin: [M('26', 0.8)], ljud: [E('tass/tass-3', 0.1), E('swoosh/swoosh-1', 0.4, 0.5)],
    bild: 'Pandan puffar bollen uppåt, en hög båge mot trädkronan, ögonen följer', ljudtext: '`tass`, `swoosh`', ansikte: 'förvånad' },
  { id: '19', d: 0.9 + L('27') + 1.2, plats: 'Trädets utsnitt → närbild', malin: [M('27', 0.9)], ljud: [E('prassel-lov/prassel-lov-1', 0.2), E('vick/vick-1', 0.6), BR('7', 1.1 + L('27'), undefined, 0.94)],
    bild: 'Bollen landar i en klyka bland äpplena, vickar och ligger still', ljudtext: '`prassel-lov`, `vick`, förvånad', ansikte: 'förvånad' },
  { id: '20', d: 11.5, plats: 'Trädets utsnitt, sakta inåt → närbild', malin: [M('28', EN || PL ? 1.2 : 1.5), M('29', 8.1)],   // EN: Shannys 28 är 1,94 s, börjar 1,2 så att den slutar före pandans brum på 3,3 (29 och 31 i rad 21 ryms på sina tider)
   
    ljud: [E('smasteg/smasteg-2', 0.2, 1.0), E('hopp-mjuk/hopp-mjuk-4', 3.75, 0.4), E('hopp-mjuk/hopp-mjuk-5', 4.95, 0.5), E('prassel-lov/prassel-lov-1', 5.2, 0.4), E('duns/duns-1', 6.1, 0.3), BR('6', 6.75, undefined, 0.9)],
    bild: 'Pandan går dit, tittar upp, sträcker armen och skuttar, tar sats och skuttar högt: löven prasslar, men den når inte. Sätter sig, duns. **Närbild:** öronen faller, djup suck. "Nej, trädet är för högt." Sedan tittar den upp, öronen upp: en idé, och reser sig (Sanna 30/11: "a bit more drama")', ljudtext: '`smasteg`, `hopp-mjuk` ×2, `prassel-lov`, `duns`, trumpen suck, nyfiken', ansikte: 'nyfiken → arg/bestämd → ledsen → nyfiken' },
  { id: '21', d: 4.76667, plats: 'Trädets utsnitt', malin: [M('31', 2.1)],
    ljud: [E('tass/tass-4', 0.2), E('prassel-lov/prassel-lov-1', 0.5), E('vind-host/vind-host-1', 0.4, 0.45, 3.2), E('apple-studs/apple-studs-1', 1.7), E('rull/rull-1', 1.8)],
    bild: 'Pandan puffar på stammen, trädet svajar och en vindpust blåser löv åt höger. Ett äpple lossnar, ramlar ner och rullar iväg direkt med vinden (Sanna 28/11; repliken om att puffa på trädet struken, 28/11 kväll)', ljudtext: '`tass`, `prassel-lov`, `apple-studs`', ansikte: 'förvånad' },
  { id: '21b', d: 2.6, plats: 'Samma', ljud: [BR('7', 1.5)],
    bild: 'Äpplet rullar klart och stannar. Bollen sitter kvar (Malins "Oj då. Äpplet rullade iväg." struken, Sanna 8/12)', ljudtext: 'nyfiken', ansikte: 'förvånad' },
  { id: '22', d: R22.slut, plats: 'Detalj äpplet → närbild pandan', malin: R22.malin,
    bild: 'Äpplet på marken. Paus 3 s. Klipp till pandan: "Är det grönt?", pandan skakar på huvudet, "Nej." Samma för gult (Sanna 8/12: "add panda shaking head and a bit more pauses")', ljudtext: '–', ansikte: 'nyfiken' },
  { id: '22b', d: 0.3 + L('36') + 0.4 + L('37') + 0.8, plats: 'Detalj bollen i kronan', malin: [M('36', 0.3), M('37', 0.3 + L('36') + 0.4)], ljud: [BR('2', 0.5 + L('36') + 0.4 + L('37'), 0.6)],
    bild: 'På *"Precis som bollen"*: klipp till bollen uppe bland äpplena', ljudtext: 'glad', ansikte: '–' },
  { id: '23', d: 2.6, plats: 'Närbild', ljud: [BR('7b', 1.1, undefined, 0.95)],
    bild: 'Pandan tittar upp mot bollen, sedan på oss, frågande brum (Malins "om bollen ramlar ner, då rullar den också iväg" är struken, Sanna 28/11)', ljudtext: 'frågande', ansikte: 'nyfiken' },
  { id: '24', d: 0.6 + L('39') + 3.6, plats: 'Trädets utsnitt', malin: [M('39', 0.6)], ljud: [E('swoosh/swoosh-2', 0.1, 0.4), E('krita-ritar/krita-ritar-3', 0.8)],
    bild: 'Kritan flyger in och ritar en hink på en lång pinne, pinnen står på marken och hinken rakt under bollen: konturen, handtaget, kanten, pinnen. Konturen står 1 s', ljudtext: '`swoosh`, kritan ritar', ansikte: 'nyfiken' },
  { id: '24a', d: 0.4 + L('40') + 1.2, plats: 'Samma → närbild', malin: [M('40', 0.4)], ljud: [E('pling/pling-1', 0, 0.5), E('glitter/glitter-3', 0.1), BR('2b', 0.6 + L('40'), undefined, 1.06)],
    bild: 'Hinken fylls i med gnistor. Klipp: kawaii-ögon. Kritan flyger ut', ljudtext: '`pling`, `glitter`, förtjust', ansikte: 'kawaii' },
  { id: '24b', d: 0.4 + L('41') + 1.0, plats: 'Halvbild', malin: [M('41', 0.4)], ljud: [BR('7', 0.6 + L('41'), undefined, 1.1)],
    bild: 'Pandan nickar', ljudtext: 'glad', ansikte: 'glad' },
  { id: '24c', d: 0.3 + L('42') + 1.2 + L('43') + 1.0, plats: 'Trädets utsnitt → detalj hinken', malin: [M('42', 0.3), M('43', 0.3 + L('42') + 1.2)],
    ljud: [E('tass/tass-5', 0.4 + L('42')), E('prassel-lov/prassel-lov-1', 0.6 + L('42')), E('hink-dunk/hink-dunk-1', 1.1 + L('42')), BR('2', 0.5 + L('42') + 1.2 + L('43'))],
    bild: 'Pandan puffar på stammen igen. Bollen ramlar rakt ner i hinken: övre halvan ovanför kanten', ljudtext: '`tass`, `prassel-lov`, `hink-dunk`, förtjust', ansikte: 'jätteglad' },
  { id: '24d', d: 6.1, plats: 'Trädets utsnitt, marken syns', ljud: [E('gung-knarr/gung-knarr-1', 0.4, 0.25), E('hink-dunk/hink-dunk-1', 2.48), BR('3', 2.75), E('hopp-mjuk/hopp-mjuk-2', 3.2, 0.4), E('smasteg/smasteg-1', 3.8, 0.35), E('tass/tass-1', 5.25, 0.4)],
    bild: 'Pandan lutar ner hinken på pinnen och ställer den på marken, skrattar och skuttar, får syn på äpplet, går dit, böjer sig och tar upp det (Sanna 28/11: "lift ball down in bucket", "polish transition")', ljudtext: '`gung-knarr`, `hink-dunk`, skratt, `smasteg`', ansikte: 'nyfiken → skrattar' },
  { id: '25', d: 0.4 + L('44') + 2.0 + L('45') + 0.8, plats: 'Halvbild', malin: [M('44', 0.4), M('45', 0.4 + L('44') + 2.0)], ljud: [BR('2b', 0.6 + L('44'), undefined, 1.08), E('mums/mums-5', 1.2 + L('44'), 0.35), E('mums/mums-7', 1.8 + L('44'), 0.2)],
    bild: 'Pandan har hämtat äpplet, håller det vid tassens spets. **Pausen:** nickar, tar en tugga', ljudtext: 'glad, `mums`', ansikte: 'mums' },
  { id: '25b', d: 3.0, plats: 'Trädets utsnitt, marken syns', ljud: [E('tass/tass-1', 0.85), E('swoosh/swoosh-2', 0.95, 0.3), E('boing/boing-3', 1.55, 0.4), E('hopp-mjuk/hopp-mjuk-3', 2.2, 0.4)],
    bild: 'Pandan står vid hinken, puffar upp bollen ur hinken med tassen, fångar den mot magen och skuttar glatt (Sanna 28/11: "panda hold ball while gunga")', ljudtext: 'nyfiken, `tass`, `boing`, glad', ansikte: 'nyfiken → strålar' },
  { id: '26', d: 0.4 + L('45b') + 2.0 + L('46') + 1.0, plats: 'Helbild', malin: [M('45b', 0.4), M('46', 0.4 + L('45b') + 2.0)],
    ljud: [E('smasteg/smasteg-2', 0.2, 0.35), E('hopp-mjuk/hopp-mjuk-5', 0.6 + L('45b'), 0.4), E('gung-knarr/gung-knarr-1', 1.4 + L('45b'), 0.4), BR('2', 0.6 + L('45b') + 2.0 + L('46'), 0.6, 1.08)],
    bild: 'Pandan går till gunganden med bollen i famnen, skuttar upp i sadeln och gungar lugnt fram och tillbaka med bollen i knät. Hinken tom, äpplet bredvid', ljudtext: '`hopp-mjuk`, `gung-knarr` lågt, förtjust', ansikte: 'glad' },
  { id: '26b', d: 2.0 + L('46c') + 0.8, plats: 'Närbild', malin: [M('46c', 2.0)], ljud: [BR('3', 0.4)],
    bild: 'Pandan gungar och fnissar, öronen vippar. Sedan "Vad mysigt!" ("Är det kul att gunga?" struken, Sanna 8/12)', ljudtext: 'fniss', ansikte: 'fnissig' },
  { id: '27', d: 0.3 + L('47') + 1.8 + L('48') + 0.8, plats: 'Närbild', malin: [M('47', 0.3), M('48', 0.3 + L('47') + 1.8)], ljud: [BR('4', 0.5 + L('47'))],
    bild: 'Pandan tittar på oss. **Pausen:** mysig suck, nickar', ljudtext: 'mysig suck', ansikte: 'blundar, ler' },
  { id: '28', d: 0.7 + L('49') + 0.3 + L('49b') + 1.3, plats: 'Halvbild', malin: [M('49', 0.7), M('49b', 0.7 + L('49') + 0.3)], ljud: [BR('8', 0.9 + L('49') + 0.3 + L('49b'))],
    bild: 'Pandan vinkar från gunganden (armen bakom kroppen, snett ut). **Hej då med vinkning**', ljudtext: 'hej då', ansikte: 'jätteglad' },
  { id: '29', d: 0.6 + L('50') + 1.4, plats: 'Närbild', malin: [M('50', 0.6)], ljud: [BR('8b', 0.8 + L('50'))],
    bild: 'Pandan vinkar klart', ljudtext: 'hej då', ansikte: 'glad' },
  { id: '30', d: 2.5, plats: 'Lekplatsen → kritirisen', bild: 'Kritirisen drar ihop sig runt pandan på gunganden. Sedan prenumerera-kortet och outrot', ljudtext: '–', ansikte: 'glad' },
];

// Malin efter handlingen: rörelsen först, repliken 0,4–0,8 s in eller när det landar; frågor före.
// 0,15 s extra luft på varje rad med en replik (som 061), inte i ritintrot och inte före klippet i 14.
export const GLES = 0.15;
for (const r of RADER) if (r.malin && !['01a', '01b', '14'].includes(r.id)) r.d += GLES;
// Engelska reaktionsslag (s) efter frågor och händelser: pandans svar, öronen, skuttet eller leendet hinner synas före nästa replik.
// Inte i raderna med fast längd (8, 14b, 20, 21, 23, 24d, 25b, 30) eller i ritintrot.
const SLAG = { '1': 0.4, '1b': 0.4, '2': 0.6, '3': 0.6, '4': 0.6, '4b': 0.6, '4c': 0.6, '6': 0.6, '6c': 0.4, '6d': 0.4, '7': 0.6, '9': 0.6, '9b': 0.6,
  '10': 0.6, '11': 0.4, '11b': 0.6, '12': 0.4, '12b': 0.6, '13': 0.8, '15': 0.6, '16': 0.4, '17': 0.6, '18': 0.4, '19': 0.6, '21b': 0.6, '22': 0.4,
  '22b': 0.6, '24a': 0.6, '24b': 0.6, '24c': 0.6, '25': 0.6, '26': 0.4, '26b': 0.6, '27': 0.6, '28': 0.4 };
for (const r of RADER) r.d = +(r.d + (SLAG[r.id] || 0)).toFixed(3);

// ordtider (whisper ord för ord, 2026-11-27): bollen stannar på "där", gunganden vippar på "gung". Mät om om en tagning byts.
// Engelska (Shanny, 2026-12-04): början av "there" och "rock" ur pauserna i filerna (silencedetect −32 dB), whisper ord för ord som kontroll.
// Polska (Julia, 2026-12-16): början av "o!" ur pauserna i filerna (silencedetect −32 dB, whisper ord för ord som kontroll); "Buju" i 16b och 46 likaså.
export const DAR = DE ? { '19': 3.27, '20': 1.69, '24': 2.73 } : PL ? { '19': 2.25, '20': 1.33, '24': 2.19 } : EN ? { '19': 2.93, '20': 1.69, '24': 3.04 } : { '19': 2.93, '20': 1.51, '24': 2.95 };   // sv: tagning v2 8/12
export const GUNG = DE ? { '16b': [0.07, 0.54], '46': [1.73, 2.90] } : PL ? { '16b': [0.07, 0.65], '46': [0.90, 1.60] } : EN ? { '16b': [0.05, 0.49], '46': [1.42, 2.74] } : { '16b': [0.05, 0.32], '46': [1.80, 2.77] };
