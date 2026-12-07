// 075 Leoparden matar djuren i boken: storyboardens rader, en stillbild per rad i manus.md, med de sex uppslagen och sidvändningarna
// ur omtag-uppslag.md (grind 5). bygg.mjs räknar starttiderna, ritar stillbilderna (scen.html + scen.js), skriver tabellen i
// storyboard.md, index.html och animatiken.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol?]].
// s = bildens läge i boken (scen.js). Varje rad ändrar bara det som är nytt, resten ärvs från raden före.
export const TITEL = 'Leoparden matar djuren i boken';
export const ROSTMAPP = 'leoparden-matar-djuren-i-boken';
export const MATTA = ['skog-lugn/skog-lugn-3', 0.2];   // grind 4
export const UPPSKATTAD = false;
// Malins repliker: [fil, längd i s, text], uppmätta ur röstfilerna (grind 3, 2026-12-06). "Hör du?" (09) och "Mumsa, mumsa …" (17) används för alla fyra djuren
export const ROST = [
  ['01-titta-en-bok', 1.76, 'Titta! En bok.'],
  ['02-bondgard-i-boken', 2.45, 'Oj! Det är bondgård i boken.'],
  ['03-var-ar-ladan', 1.68, 'Men var är ladan?'],
  ['04-kritan-ritar-stort', 2.57, 'Titta, kritan ritar något stort.'],
  ['05-vad-blir-det', 1.05, 'Vad blir det nu?'],
  ['06-rod-lada', 1.55, 'En röd lada!'],
  ['07-hej-leoparden', 3.70, 'Titta, där är leoparden! Hej, leoparden! Hej, hej!'],
  ['08-hjalpa-till', 2.38, 'Ska du hjälpa till på bondgården, leoparden?'],
  ['09-hor-du', 0.65, 'Hör du?'],
  ['10-vem-sager-mu', 1.27, 'Vem säger mu?'],
  ['11-en-ko', 1.80, 'En ko! Hej, kon!'],
  ['12-kon-ar-hungrig', 1.34, 'Kon är hungrig.'],
  ['13-ingen-mat', 2.07, 'Men leoparden har ingen mat.'],
  ['14-ritar-med-hjul', 2.86, 'Kritan ritar något med ett hjul. Vad blir det?'],
  ['15-skottkarra', 3.55, 'En skottkärra full med mat! Varsågod, leoparden.'],
  ['16-tack-kritan', 1.12, 'Tack, kritan!'],
  ['17-mumsa-mumsa', 1.29, 'Mumsa, mumsa …'],
  ['18-kon-ater-ho', 1.22, 'Kon äter hö.'],
  ['20-vem-sager-noff', 1.39, 'Vem säger nöff?'],
  ['21-en-gris', 1.91, 'En gris! Hej, grisen!'],
  ['23-grisen-ater-apple', 1.63, 'Grisen äter ett äpple.'],
  ['25-vem-sager-ba', 1.36, 'Vem säger bä?'],
  ['26-ett-lamm', 1.80, 'Ett lamm! Hej, lammet!'],
  ['28-lammet-ater-morot', 1.75, 'Lammet äter en morot.'],
  ['30-vem-sager-kluck', 1.59, 'Vem säger kluck-kluck?'],
  ['31-en-hona', 1.89, 'En höna! Hej, hönan!'],
  ['32-oj-korn', 1.36, 'Oj! Korn!'],
  ['33-honan-ater-korn', 1.42, 'Hönan äter korn.'],
  ['34-oj-ett-agg', 1.38, 'Oj! Ett ägg!'],
  ['35-vi-raknar', 5.18, 'Vi räknar djuren! En, två, tre, fyra. Fyra djur!'],
  ['36-fin-dag', 2.53, 'Åh, vilken fin dag på bondgården!'],
  ['37-ocksa-ata', 2.57, 'Vad sa du, leoparden? Ska du också äta nu?'],
  ['38-smaklig-maltid', 1.62, 'Ja, smaklig måltid!'],
  ['39-da-sager-vi-hej-da', 1.16, 'Då säger vi hej då.'],
  ['40-hej-da-ladan', 1.28, 'Hej då, ladan!'],
  ['41-hej-da-kon-grisen', 2.14, 'Hej då, kon! Hej då, grisen!'],
  ['42-hej-da-lammet-honan', 2.10, 'Hej då, lammet! Hej då, hönan!'],
  ['43-hej-da-leoparden', 2.28, 'Och hej då, leoparden! Vi ses!'],
  // tagning 2 (2026-12-07, Sanna "clarify att leo ska mata djuren", "malin comment on new scene")
  ['44-ska-du-mata-djuren', 2.79, 'Ska du mata djuren på bondgården, leoparden?'],
  ['45-nu-ska-leoparden-mata', 2.51, 'Nu ska leoparden mata djuren. Kom!'],
  ['46-en-hostack', 2.51, 'Titta, en stor höstack!'],
  ['47-en-lerpol', 1.82, 'Oj, en lerpöl!'],
  ['48-en-stor-hage', 2.40, 'Titta, en stor hage!'],
  ['49-ett-litet-hus', 1.76, 'Titta, ett litet hus!'],
  ['50-tillbaka-pa-garden', 1.76, 'Nu är vi tillbaka på gården!'],
  // tagning 3 (2026-12-07, Sanna "add more lines overall like oo du var hungrig. här kommer leo med mat", "add line like vidare till nästa djur som ska matas")
  ['51-har-kommer-maten', 2.15, 'Här kommer leoparden med maten!'],
  ['52-hungrig-grisen', 1.74, 'Är du också hungrig, grisen?'],
  ['53-hungrig-lammet', 1.74, 'Är du också hungrig, lammet?'],
  ['54-du-var-hungrig', 1.78, 'Oj, du var hungrig!'],
  ['55-grisen-ar-glad', 1.98, 'Titta, grisen är glad!'],
  ['56-lammet-ar-matt', 1.62, 'Nu är lammet mätt.'],
  ['57-nasta-djur', 1.63, 'Kom, vi går till nästa djur!'],
  ['58-vem-far-mat-nu', 1.39, 'Vem ska få mat nu?'],
  ['59-vidare', 1.57, 'Vidare till nästa djur!'],
  ['60-alla-fatt-mat', 2.11, 'Nu har alla djuren fått mat!'],
  ['61-hungrig-honan', 1.37, 'Är du hungrig, hönan?'],
];
export const N = id => ROST.findIndex(r => r[0].startsWith(id + '-')) + 1;
export const L = id => ROST[N(id) - 1][1];
const GLES = 1.7, GISS = 3.0;   // 7/12: lugnare takt, fler reaktioner (Sanna "more slow pacing with more ractions"); 1,7 efter "feels a bit rushed overall"
//   // luft i radens slut, gisspausen, sidvändningen
const M = (id, s) => [N(id), s];
// "Hör du?": 0,6 s tyst, gissljudet två gånger med 0,8 s mellan (ljudet ca 1,4 s)
const HOR = 0.3 + L('09') + 0.9, LJ = 1.4, HORD = HOR + LJ + 1.1 + LJ + 0.8;
const hor = (id, upp, ljud, namn, gom) => ({ id, d: HORD, plats: `Uppslag ${upp}, gräset, halvbild`, malin: [M('09', 0.3)], ljud: [[ljud, HOR], [ljud, HOR + LJ + 1.1]],
  bild: `Djuret är gömt ${gom}, och inget rör sig. *"Hör du?"*, 0,6 s tyst, sedan *${namn}* två gånger; små ljudkrumelurer i krita stiger upp bakom gömstället på varje ljud`,
  ljudtext: `${ljud.split('/')[1]} × 2`, s: { vy: 'gom', djur: 'gomd' } });
// sidvändningen (7/12 "improve the turning pages"): [fore] en replik medan leoparden går ut, bladet lyfts lite (ansats), stannar,
// vänds (VANDT), och på det nya uppslaget säger Malin vad som finns där medan leoparden kommer in. v0 = när bladet börjar lyftas
// 7/12 (Sanna, ur vand-prov): korten ner (ner), bladet från främre högra hörnet (vand), platt en stund (paus), korten upp bakifrån (upp + 0,45)
export const VANDT = { ner: 0.8, vand: 1.15, paus: 0.25, upp: 0.6 }, VANDL = VANDT.ner + VANDT.vand + VANDT.paus + VANDT.upp + 0.45;
const vand = (id, till, text, kommentar, fore) => { const v0 = fore ? 0.3 + L(fore) + 0.5 : 0.9, k = v0 + VANDL - 0.3;
  return { id, d: k + Math.max(2.6, L(kommentar) + 1.2), v0, plats: `Sidan vänds till uppslag ${till}`,
    malin: [...(fore ? [M(fore, 0.3)] : []), M(kommentar, k)], ljud: [['prassel-tyg/prassel-tyg-1', v0 + VANDT.ner - 0.05], ['pop/pop-1', v0 + VANDT.ner + VANDT.vand + VANDT.paus + 0.15, 0.5]],
    bild: text, ljudtext: 'prassel-tyg', s: { vy: 'vand', upp: till, vand: true, djur: '', mat: '' } }; };
// matningen (7/12 "more anticipation", "apple gets bits"): leoparden tittar ner i kärran, lutar sig och tar maten, går fram, djuret
// tittar på maten och öppnar munnen, tre bett (en bit ur maten och smulor på varje), "Mumsa, mumsa …" efter första bettet
export const MT = { ta: [0.15, 0.95], ga: [1.05, 2.15], ner: 2.3, bett: [2.75, 3.35, 3.95], upp: 4.25, mumsa: 3.25 };
const BETTLJUD = { 'en tuss hö': ['nom/nom-2', 'nom/nom-2', 'nom/nom-2'], 'ett äpple': ['knaper-morot/knaper-morot-1', 'knaper-morot/knaper-morot-2', 'knaper-morot/knaper-morot-3'],
  'en morot': ['knaper-morot/knaper-morot-2', 'knaper-morot/knaper-morot-3', 'knaper-morot/knaper-morot-1'] };
// 7/12: "Är du också hungrig?", djuret svarar med sitt ljud, "Här kommer leoparden med maten!" (leoparden nickar)
const hungrig = (id, fraga, ljud, plats) => ({ id, d: 0.4 + L(fraga) + 1.3 + L('51') + GLES, plats, malin: [M(fraga, 0.4), M('51', 0.4 + L(fraga) + 1.3)],
  ljud: [[ljud, 0.4 + L(fraga) + 0.2]], bild: 'Djuret tittar på leoparden och svarar med sitt ljud, leoparden nickar mot kärran', ljudtext: ljud.split('/')[1], s: { vy: 'halv' } });
const mata = (id, upp, mat, ljud, glad, plats) => ({ id, d: MT.mumsa + L('17') + 2.6, plats, malin: [M('17', MT.mumsa)],
  ljud: [...MT.bett.map((b, i) => [BETTLJUD[mat][i], b - 0.05, 0.85]), ...MT.bett.map(b => ['nom/nom-2', b + 0.1, 0.5]), [glad, MT.mumsa + L('17') + 0.25]],
  bild: `Leoparden tar ${mat} ur kärran, går fram och håller fram det. Djuret tuggar två gånger, maten blir mindre på varje tugg`, ljudtext: `${ljud.split('/')[1]} × 2, ${glad.split('/')[1]}`,
  s: { vy: 'mata', mat: { 'en tuss hö': 'ho', 'ett äpple': 'apple', 'en morot': 'morot' }[mat] } });

// Lägena: upp: uppslaget (1–6). vand: sidan vänds (det nya uppslaget står redan under bladet, inget fälls upp). lad: 'nej' | 'kontur' | 'ja'.
// djur: '' | 'gomd' | 'upp' (uppslagets djur, gömt bakom sin sak eller framme). leo: leoparden uppe. karra: 'nej' | 'kontur' | 'full' | 'tom'. lada: maten som ligger kvar i kärran.
// mat: det leoparden håller fram ('ho' | 'apple' | 'morot'). korn, agg: hönans uppslag. siffror: hur många siffror (uppslag 6). kritan: kritan i bild.
const START = { vy: 'bord', parm: 0, kort: 0, upp: 1, vand: false, lad: 'nej', djur: '', leo: false, karra: 'nej', lada: [0, 1, 2, 3, 4], mat: '', korn: false, agg: false, siffror: 0, kritan: false };
export const RADER = [
  // ---- uppslag 1: gården ----
  { id: '01', d: 0.3 + L('01') + 0.6, plats: 'Skrivbordet, helbild', malin: [M('01', 0.3)], ljud: [['glimt/glimt-1', 0.2]],
    bild: 'Den stängda gröna boken med ladugården i siluett på pärmen. Kameran driver lugnt mot boken', ljudtext: 'matta lågt, glimt, musik E', s: { ...START } },
  { id: '02', d: 0.5 + L('02') + 2.0, plats: 'Uppslag 1, kameran glider in', malin: [M('02', 0.5)], ljud: [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6, 0.5]],
    bild: 'Pärmen slås upp, korten fälls upp (den enda gången): kullarna, staketet, två träd. Mitt bak är det tomt', ljudtext: 'prassel-tyg, pop mjukt', s: { vy: 'in', parm: 1, kort: 1 } },
  { id: '03', d: 0.3 + L('03') + 1.2, plats: 'Uppslag 1, den tomma platsen', malin: [M('03', 0.3)],
    bild: 'Kameran glider till den tomma platsen mellan staketen', ljudtext: '–', s: { vy: 'tom' } },
  { id: '04', d: 0.5 + L('04') + 1.5, plats: 'Uppslag 1, ladugårdens plats', malin: [M('04', 0.5)], ljud: [['krita-ritar/krita-ritar-1', 0]],
    bild: 'Kritan kommer in och ritar en stor kontur: väggar och tak. Repliken 0,5 s in', ljudtext: 'krita-ritar', s: { vy: 'lad', lad: 'kontur', kritan: true } },
  { id: '05', d: 0.3 + L('05') + GISS, plats: 'Uppslag 1, ladugårdens plats', malin: [M('05', 0.3)], ljud: [['krita-ritar/krita-ritar-2', 0]],
    bild: 'Dörrens kryss och taknocken. Kritan svajar. **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: {} },
  { id: '06', d: 0.8 + L('06') + GLES, plats: 'Uppslag 1, ladugården', malin: [M('06', 0.8)], ljud: [['glitter/glitter-1', 0.1]],
    bild: 'Ladugården fylls i rött, kritan flyger ut', ljudtext: 'glitter', s: { lad: 'ja', kritan: false } },
  { id: '07', d: 1.3 + L('07') + 1.0 + GLES, plats: 'Uppslag 1, ladugården och leoparden', malin: [M('07', 1.3)], ljud: [['spinn-gullig/spinn-gullig-2', 1.3 + L('07') + 0.4]],
    bild: 'Leoparden (v2 i hängselbyxor och halmhatt) kliver in från vänster och ställer sig framför ladugården, hon vinkar', ljudtext: 'pop, spinn-gullig-2', s: { vy: 'gard', leo: true } },
  { id: '08', d: 0.8 + L('44') + 1.4 + GLES, plats: 'Uppslag 1, leoparden, halvbild', malin: [M('44', 0.8)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.8 + L('44') + 0.3]],
    bild: 'Leoparden tittar ut över gården **först**. *Pausen:* nick, spinn', ljudtext: 'spinn-gullig-2b', s: { vy: 'halv1' } },
  { id: '13', d: 0.6 + L('13') + GLES, plats: 'Uppslag 1, leoparden, halvbild', malin: [M('13', 0.6)], ljud: [['spinn-gullig/spinn-gullig-3', 0.1]],
    bild: 'Leoparden tittar sig omkring med tomma tassar, armarna ut (repliken flyttad hit: kärran ritas på gården innan hon går till djuren)', ljudtext: 'spinn-gullig-3', s: {} },
  { id: '14', d: 0.5 + L('14') + GISS, plats: 'Uppslag 1, bredvid leoparden', malin: [M('14', 0.5)], ljud: [['krita-ritar/krita-ritar-3', 0]],
    bild: 'Kritan ritar en kontur med ett hjul och två handtag bredvid leoparden, sedan höstrån och tre runda äpplen. **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: { vy: 'karra1', karra: 'kontur', kritan: true } },
  { id: '15', d: 0.6 + L('15') + GLES, plats: 'Uppslag 1, kärran', malin: [M('15', 0.6)], ljud: [['glitter/glitter-1', 0.1], ['pop/pop-1', 0.5]],
    bild: 'Skottkärran fylls i: hö, äpplen och morötter', ljudtext: 'glitter, pop', s: { karra: 'full', kritan: false } },
  { id: '16', d: 0.4 + L('16') + GLES, plats: 'Uppslag 1, leoparden, närbild', malin: [M('16', 0.4)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.4 + L('16') + 0.1]],
    bild: 'Leoparden nickar', ljudtext: 'spinn-gullig-2b', s: { vy: 'nara1' } },
  vand('v1', 2, 'Leoparden går ut till höger med kärran, bladet lyfts och vänds, hon kommer in från vänster på nästa uppslag', '46', '45'),
  // ---- uppslag 2: hagen, kon ----
  { ...hor('09', 2, 'mu/mu-2', 'mu', 'bakom höstacken'), s: { vy: 'gom', djur: 'gomd', leo: true, karra: 'full', vand: false } },
  { id: '10', d: 0.3 + L('10') + GISS, plats: 'Uppslag 2, gräset', malin: [M('10', 0.3)], bild: 'Samma, stilla. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '11', d: 0.4 + L('11') + GLES, plats: 'Uppslag 2, kon', malin: [M('11', 0.4)], ljud: [['pop/pop-1', 0.1], ['mu/mu-1', 0.4 + L('11') + 0.1]],
    bild: 'Kon kliver fram bakom höstacken (benen lyfts i diagonala par), stannar, blinkar och nickar', ljudtext: 'pop, mu', s: { vy: 'djur', djur: 'upp' } },
  { id: '12', d: 1.6 + L('12') + 0.7 + L('51') + GLES, plats: 'Uppslag 2, kon och leoparden', malin: [M('12', 1.6), M('51', 1.6 + L('12') + 0.7)], ljud: [['mu/mu-3', 0.2, 0.8]],
    bild: 'Kon tittar på leoparden och öppnar munnen **först**, ett litet *mu*', ljudtext: 'mu mjukt', s: { vy: 'halv' } },
  mata('17', 2, 'en tuss hö', 'nom/nom-1', 'mu/mu-4', 'Uppslag 2, leoparden matar kon'),
  { id: '18', d: 0.4 + L('18') + 1.3 + L('54') + GLES, plats: 'Uppslag 2, kon, närbild', malin: [M('18', 0.4), M('54', 0.4 + L('18') + 1.3)], ljud: [['mums/mums-8', 0.15, 0.8], ['mu/mu-4', 0.4 + L('18') + 0.2]],
    bild: 'Kon tuggar klart', ljudtext: 'mums', s: { vy: 'nara', mat: '', lada: [1, 2, 3, 4] } },
  vand('v2', 3, 'Bladet vänds, lerpölen och äppelträdet fälls upp när bladet har passerat', '47', '57'),
  // ---- uppslag 3: leran, grisen ----
  { ...hor('19', 3, 'noff/noff-2', 'nöff', 'bakom äppelträdet'), s: { vy: 'gom', djur: 'gomd', vand: false } },
  { id: '20', d: 0.3 + L('20') + GISS, plats: 'Uppslag 3, lerpölen', malin: [M('20', 0.3)], bild: 'Samma. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '21', d: 0.4 + L('21') + GLES, plats: 'Uppslag 3, grisen', malin: [M('21', 0.4)], ljud: [['pop/pop-1', 0.1], ['noff-glad/noff-glad-1', 0.4 + L('21') + 0.1]],
    bild: 'Grisen kliver fram bakom äppelträdet och ställer sig i lerpölen, blinkar och nickar', ljudtext: 'pop, noff-glad', s: { vy: 'djur', djur: 'upp' } },
  hungrig('21b', '52', 'noff-glad/noff-glad-1', 'Uppslag 3, grisen och leoparden'),
  mata('22', 3, 'ett äpple', 'nom/nom-2', 'noff-mums/noff-mums-1', 'Uppslag 3, leoparden matar grisen'),
  { id: '23', d: 0.4 + L('23') + 1.0 + L('55') + GLES, plats: 'Uppslag 3, grisen, närbild', malin: [M('23', 0.4), M('55', 0.4 + L('23') + 1.0)], ljud: [['noff-fniss/noff-fniss-1', 0.4 + L('23') + 0.1]],
    bild: 'Grisen tuggar klart', ljudtext: 'noff-fniss', s: { vy: 'nara', mat: '', lada: [1, 2, 4] } },
  vand('v3', 4, 'Bladet vänds, hagen med staket och grind fälls upp', '48', '58'),
  // ---- uppslag 4: ängen, lammet ----
  { ...hor('24', 4, 'ba-gullig/ba-gullig-1', 'bä', 'bakom den stora busken'), s: { vy: 'gom', djur: 'gomd', vand: false } },
  { id: '25', d: 0.3 + L('25') + GISS, plats: 'Uppslag 4, ängen', malin: [M('25', 0.3)], bild: 'Samma. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '26', d: 0.4 + L('26') + GLES, plats: 'Uppslag 4, lammet', malin: [M('26', 0.4)], ljud: [['pop/pop-1', 0.1], ['lamm-ja/lamm-ja-1', 0.4 + L('26') + 0.1]],
    bild: 'Lammet kliver fram bakom busken, blinkar och nickar', ljudtext: 'pop, lamm-ja', s: { vy: 'djur', djur: 'upp' } },
  hungrig('26b', '53', 'ba-gullig/ba-gullig-1b', 'Uppslag 4, lammet och leoparden'),
  mata('27', 4, 'en morot', 'nom/nom-1', 'ba-gullig/ba-gullig-2', 'Uppslag 4, leoparden matar lammet'),
  { id: '28', d: 0.4 + L('28') + 1.0 + L('56') + GLES, plats: 'Uppslag 4, lammet, närbild', malin: [M('28', 0.4), M('56', 0.4 + L('28') + 1.0)], ljud: [['lamm-hihi/lamm-hihi-1', 0.4 + L('28') + 0.1]],
    bild: 'Lammet tuggar klart', ljudtext: 'lamm-hihi', s: { vy: 'nara', mat: '', lada: [4] } },
  vand('v4', 5, 'Bladet vänds, hönshuset fälls upp', '49', '59'),
  // ---- uppslag 5: hönsgården, hönan ----
  { ...hor('29', 5, 'kluck/kluck-1', 'kluck-kluck', 'i hönshuset'), s: { vy: 'gom', djur: 'gomd', vand: false } },
  { id: '30', d: 0.3 + L('30') + GISS, plats: 'Uppslag 5, hönshuset', malin: [M('30', 0.3)], bild: 'Samma. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '31', d: 0.4 + L('31') + GLES, plats: 'Uppslag 5, hönan', malin: [M('31', 0.4)], ljud: [['pop/pop-1', 0.1], ['kluck/kluck-1', 0.4 + L('31') + 0.1]],
    bild: 'Hönan kliver ut genom hönshusets dörr och ner för stegen, blinkar, och fem små kycklingar trippar ut efter henne (pip)', ljudtext: 'pop, kluck', s: { vy: 'djur', djur: 'upp' } },
  { id: '31b', d: 0.4 + L('61') + 1.4 + GLES, plats: 'Uppslag 5, hönan och leoparden', malin: [M('61', 0.4)], ljud: [['kluck/kluck-1', 0.4 + L('61') + 0.2]],
    bild: 'Hönan tittar på leoparden och kluckar', ljudtext: 'kluck', s: { vy: 'halv' } },
  { id: '32', d: 2.4 + L('32') + GLES, plats: 'Uppslag 5, leoparden och kärran', malin: [M('32', 2.4)], ljud: [['skottkarra/skottkarra-1', 0.4], ['fro-prassel/fro-prassel-1', 1.4], ['spinn-gullig/spinn-gullig-4', 2.4 + L('32') + 0.1]],
    bild: 'Leoparden tittar ner i kärran: bara ett äpple kvar. Hon lyfter handtagen, hukar och skakar kärran två gånger, och korn rinner ut', ljudtext: 'skottkarra, fro-prassel, spinn-gullig-4', s: { vy: 'halv', korn: true } },
  { id: '33', d: 1.6 + L('33') + GLES, plats: 'Uppslag 5, hönan pickar', malin: [M('33', 1.6)], ljud: [['kluck/kluck-1', 0.2]],
    bild: 'Hönan och kycklingarna går fram och pickar kornen', ljudtext: 'kluck', s: { vy: 'mata' } },
  { id: '34', d: 2.2 + L('34') + GLES, plats: 'Uppslag 5, hönan och ägget', malin: [M('34', 2.2)], ljud: [['plopp/plopp-1', 1.2], ['kluck/kluck-1', 2.2 + L('34') + 0.1]],
    bild: 'Hönan sätter sig. **Paus 1 s.** *plopp*, hon reser sig, ett ägg ligger under henne. Leoparden stora ögon', ljudtext: 'plopp, kluck', s: { vy: 'djur', agg: true } },
  vand('v5', 6, 'Bladet vänds tillbaka till gården: ladugården och alla fyra djuren fälls upp', '50', '60'),
  // ---- uppslag 6: gården igen ----
  { id: '35', d: 0.4 + L('35') + GLES, plats: 'Uppslag 6, helbild', malin: [M('35', 0.4)], ljud: [1.65, 2.2, 2.75, 3.3].map(t => ['glimt/glimt-1', 0.4 + t, 0.6]),
    bild: 'Alla fyra djuren (kycklingarna runt hönan). Ett i taget studsar med siffran i krita (1–4)', ljudtext: 'glimt × 4', s: { vy: 'alla', vand: false, lad: 'ja', siffror: 4, lada: [4] } },
  { id: '36', d: 0.4 + L('36') + GLES, plats: 'Uppslag 6, helbild', malin: [M('36', 0.4)], ljud: [['mu/mu-2', 0.4 + L('36') + 0.2, 0.6], ['pip/pip-1', 0.4 + L('36') + 0.9, 0.4]], bild: 'Alla djuren och leoparden, solen och ladugården', ljudtext: '–', s: { siffror: 0, vy: 'uppslag' } },
  { id: '37', d: 0.6 + L('37') + 1.4 + GLES, plats: 'Uppslag 6, leoparden, halvbild', malin: [M('37', 0.6)], ljud: [['spinn-gullig/spinn-gullig-5b', 0.6 + L('37') + 0.3]],
    bild: 'Leoparden tittar på det sista äpplet. *Pausen:* nick, spinn', ljudtext: 'spinn-gullig-5b', s: { vy: 'leo6' } },
  { id: '38', d: 1.6 + L('38') + GLES, plats: 'Uppslag 6, leoparden äter', malin: [M('38', 1.6)], ljud: [['nom/nom-2', 0.4], ['nom/nom-2', 1.0], ['spinn-fniss/spinn-fniss-1', 1.6 + L('38') + 0.1]],
    bild: 'Leoparden tar äpplet och tuggar, öronen vickar', ljudtext: 'nom × 2, spinn-fniss', s: { mat: 'apple', lada: [] } },
  { id: '39', d: 0.4 + L('39') + 0.6, plats: 'Uppslag 6, kameran glider ut', malin: [M('39', 0.4)], bild: 'Kameran glider ut till hela uppslaget', ljudtext: '–', s: { vy: 'uppslag', mat: '' } },
  { id: '40', d: 0.3 + L('40') + 0.6, plats: 'Uppslag 6, ladugården', malin: [M('40', 0.3)], ljud: [['glimt/glimt-1', 0.1]], bild: 'Ladugården, glimt', ljudtext: 'glimt', s: { vy: 'lad' } },
  { id: '41', d: 0.3 + L('41') + 0.6, plats: 'Uppslag 6, kon och grisen', malin: [M('41', 0.3)], ljud: [['mu/mu-1', 0.3 + 1.0, 0.5], ['noff/noff-2', 0.3 + L('41'), 0.5]],
    bild: 'Kon och grisen, var sin nick', ljudtext: 'mu, noff', s: { vy: 'hej-ko-gris' } },
  { id: '42', d: 0.3 + L('42') + 0.6, plats: 'Uppslag 6, lammet och hönan', malin: [M('42', 0.3)], ljud: [['ba-gullig/ba-gullig-1b', 0.3 + 1.0, 0.5], ['kluck/kluck-1', 0.3 + L('42'), 0.5]],
    bild: 'Lammet och hönan, var sin nick', ljudtext: 'ba-gullig-1b, kluck', s: { vy: 'hej-lamm-hona' } },
  { id: '43', d: 0.3 + L('43') + 1.2, plats: 'Uppslag 6, leoparden, halvbild', malin: [M('43', 0.3)], ljud: [['spinn-gullig/spinn-gullig-7', 0.3 + L('43') + 0.1]],
    bild: 'Leoparden vinkar', ljudtext: 'spinn-gullig-7', s: { vy: 'leo6' } },
  // slutet utanför boken (Sanna 2026-12-07, som 062:s prov ?slut=ut): pärmen slår igen, kameran sänks till bordet, leoparden skuttar
  // in framför den stängda boken i tre små hopp, vinkar hej då, och kritirisen sluter sig runt henne. Tider i UT_T, s från radens början
  { id: '44', d: 7.75, plats: 'Kameran glider ut, boken stängs, leoparden vinkar framför boken', ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3],
    ...[1.8, 2.25, 2.7].map((a, i) => [`hopp-mjuk/hopp-mjuk-${i + 1}`, a + 0.45]), ['spinn-gullig/spinn-gullig-7', 3.7]],
    bild: 'Korten fälls ner, pärmen slår igen, kameran sänks till bordet, leoparden skuttar in framför boken och vinkar, kritirisen sluter sig runt henne', ljudtext: 'prassel-tyg, landa-mjuk, hopp-mjuk × 3, spinn-gullig-7, musik E', s: { vy: 'bord', parm: 0, kort: 0 } },
];
export const UT_T = { ner: 1.35, landa: 2.6, hopp: [1.8, 2.25, 2.7], vink: 3.5, vinkD: 3.0, iris: 6.7 };
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
