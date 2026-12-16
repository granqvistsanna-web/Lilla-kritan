// 075 Leoparden matar djuren i boken: storyboardens rader, en stillbild per rad i manus.md, med de sex uppslagen och sidvändningarna
// ur omtag-uppslag.md (grind 5). bygg.mjs räknar starttiderna, ritar stillbilderna (scen.html + scen.js), skriver tabellen i
// storyboard.md, index.html och animatiken.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol?]].
// s = bildens läge i boken (scen.js). Varje rad ändrar bara det som är nytt, resten ärvs från raden före.
export const TITEL = 'Leoparden matar djuren i boken';
export const ROSTMAPP = 'leoparden-matar-djuren-i-boken';
export const MATTA = ['skog-lugn/skog-lugn-3', 0.3];   // grind 4; fix 16: 0,3 (förut 0,2: ljudet föll till ca −40 LUFS mellan replikerna)
export const UPPSKATTAD = false;
// Malins repliker: [fil, längd i s, text], uppmätta ur röstfilerna (grind 3, 2026-12-06). "Hör du?" (09) och "Mumsa, mumsa …" (17) används för alla fyra djuren
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys längder i rostdata-en.mjs (verktyg/rostdata.mjs), 2026-12-12
// PL: polska (?pl, PL=1): Julias längder i rostdata-pl.mjs, samma upplägg som 077; EN är sann även för polska (samma pauser och nickar), 2026-12-15
// DE: tyska (?de, DE=1): Mamas längder i rostdata-de.mjs (verktyg/rostdata.mjs --sprak de), samma upplägg som 077, 2026-12-16
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
const ROST_SV = [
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
  // tagning 4 (2026-12-07 kväll, Sanna "improve intro", "extended fun scene where pig want lots of apples", "counting eggs … three eggs, and then bigger anticipation when chicks show up")
  ['62-en-bok', 1.15, 'En bok!'],
  ['63-en-bondgard', 1.89, 'Titta, en bondgård!'],
  ['64-ett-apple-till', 1.71, 'Vill du ha ett äpple till, grisen?'],
  ['65-applen-i-tradet', 2.11, 'Titta, äpplen i trädet!'],
  ['66-vill-du-ha-fler', 0.95, 'Vill du ha fler?'],
  ['67-annu-fler', 1.01, 'Ännu fler?'],
  ['68-vad-manga-applen', 2.77, 'Oj, oj, oj! Vad många äpplen!'],
  ['69-proppmatt', 1.98, 'Nu är grisen proppmätt!'],
  ['70-tva-agg', 1.10, 'Två ägg!'],
  ['71-tre-agg', 1.05, 'Tre ägg!'],
  ['72-agget-ror-sig', 1.91, 'Oj! Ägget rör sig!'],
  ['73-vem-sager-pip', 1.18, 'Vem säger pip?'],
  ['74-en-kyckling', 2.09, 'En kyckling! Hej, kycklingen!'],
  ['75-en-till', 0.83, 'En till!'],
  ['76-och-en-till', 0.90, 'Och en till!'],
  ['77-tre-sma-kycklingar', 1.82, 'Tre små kycklingar!'],
  ['78-alla-djuren', 2.16, 'Titta, alla djuren!'],   // fix 6 (7/12 kväll): slutet utan räkning, äggen är filmens enda räkning
  // tagning 6 (fix 7, 7/12 natt, rost-5.txt): "change up malin from kluckkluck to bababa", lammet vill inte ha hö, ansats före ägget,
  // äggen räknas om ("1 2 3 ägg ja"), "åh vad söta"
  ['79-vem-sager-bababa', 2.23, 'Vem säger ba-ba-ba?'],
  ['80-inte-ho', 2.38, 'Inte hö? Vill du ha en morot?'],
  ['81-oj-vad-hander', 1.35, 'Oj, vad händer?'],
  ['82-titta', 0.58, 'Titta!'],
  ['83-ett-tva-tre-agg', 3.02, 'Ett, två, tre ägg! Ja!'],
  ['84-ah-vad-sota', 1.93, 'Åh, vad söta!'],
  // tagning 7 (fix 8, 8/12, rost-6.txt): lammet (Sanna "här får du lite hö lammet. surprised leo. vad vill du ha då? morot. har du morot leo. nickar")
  ['85-har-far-du-ho', 1.79, 'Här får du lite hö, lammet.'],
  ['86-vad-vill-du-ha', 1.44, 'Vad vill du ha då?'],
  ['87-har-du-morot', 2.24, 'Har du en morot, leoparden?'],
  // fix 15 (8/12, "count again" 5:32): "Ett, två," klippt ur 83 före "tre" (whisper), sedan 77 "Tre små kycklingar!", ingen ny röst
  ['88-ett-tva', 0.95, 'Ett, två,'],
  // fix 17 (9/12, "maybe malin says men var är maten?" 0:40): ersätter 13 i rad 13 (rost-7.txt, ElevenLabs v4, −19 LUFS)
  ['89-var-ar-maten', 1.99, 'Men var är maten?'],
  // tagning 8 (2026-12-10, fix 18, rost-8.txt, take b): äpplena räknas, kycklingarna i en hel replik (88 var avklippt efter "två"), "Bra jobbat"
  ['90-ett-apple', 1.33, 'Ett äpple!'],
  ['91-tva-applen', 2.14, 'Ett, två! Två äpplen!'],
  ['92-tre-kycklingar', 2.95, 'Ett, två, tre! Tre små kycklingar!'],
  ['93-bra-jobbat', 2.17, 'Bra jobbat, leoparden!'],
];
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
// ordtider inne i repliker (s från replikens start, whisper): a90/a91 äpplena, r83 äggen, r92 kycklingarna, hej07 "Hej, leoparden"/"Hi there",
// hej41 "Hej då, grisen"/"Bye, pig" (kons mu och nick före), r91 när repliken 91 börjar i rad 23d (EN tidigare: "Two apples" är längre)
// PL (whisper -l pl -ml 1 + silencedetect −35 dB, 2026-12-15, Julias filer): "Jedno jabłko!", "Jedno, dwa! Dwa jabłka!", "Jedno, dwa, trzy jajka!",
// "Jeden, dwa, trzy! Trzy małe kurczaczki!"; talens starter efter tystnaden före ordet; hej07 = "Cześć" 1,64, hej41 = "krówko" (0,42–0,84);
// r91 4,17 så att andra räkneordet ("dwa", 0,73 in) hamnar på 4,9 s som i EN och SV
// DE (whisper -ml 1 + silencedetect −35 dB på Mamas filer, 2026-12-16): talen efter tystnaden före ordet; hej07 = "Hallo" 1,59;
// hej41 = slutet på "Tschüss, liebe Kuh!" 1,05; r91 4,11 så att "zwei" (0,79 in) hamnar på 4,9 s
export const ORD = DE ? { a90: [0.05], a91: [0.05, 0.79], r91: 4.11, r83: [0.05, 0.66, 1.27], r92: [0.06, 0.65, 1.23], hej07: 1.59, hej41: 1.05 }
  : PL ? { a90: [0.05], a91: [0.05, 0.73], r91: 4.17, r83: [0.05, 0.72, 1.26], r92: [0.05, 0.66, 1.25], hej07: 1.64, hej41: 0.65 }
  : EN ? { a90: [0.08], a91: [0.15, 0.85], r91: 4.05, r83: [0.07, 0.5, 0.98], r92: [0.1, 0.7, 1.25], hej07: 2.1, hej41: 0.65 }
  : { a90: [0.08], a91: [0.1, 0.57], r91: 4.35, r83: [0.05, 0.55, 1.07], r92: [0.08, 0.47, 0.76], hej07: 1.4, hej41: 1.0 };
export const N = id => ROST.findIndex(r => r[0].startsWith(id + '-')) + 1;
export const L = id => ROST[N(id) - 1][1];
const GLES = 1.7, GISS = 3.0;   // 7/12: lugnare takt, fler reaktioner (Sanna "more slow pacing with more ractions"); 1,7 efter "feels a bit rushed overall"
//   // luft i radens slut, gisspausen, sidvändningen
const M = (id, s) => [N(id), s];
// "Hör du?": 0,6 s tyst, gissljudet två gånger med 0,8 s mellan (ljudet ca 1,4 s)
const HOR = 0.3 + L('09') + 0.9, LJ = 1.4, HORD = HOR + LJ + 1.1 + LJ + 0.8;
// fix 7 ("add moo sound before malin say hör du"): fore = ett ljud först, sedan "Hör du?" (allt annat FORE s senare)
export const FORE = 1.7;
const hor = (id, upp, ljud, namn, gom, fore) => { const [l1, l2 = l1] = [].concat(ljud), f = fore ? FORE : 0;
  return { id, d: HORD + f, plats: `Uppslag ${upp}, gräset, halvbild`, malin: [M('09', 0.3 + f)], ljud: [...(fore ? [[fore, 0.25, VOLD[fore]]] : []), [l1, HOR + f, VOLD[l1]], [l2, HOR + f + LJ + 1.1, VOLD[l2]]],
  bild: `Djuret är gömt ${gom}, och inget rör sig. ${fore ? `*${namn}* först, sedan ` : ''}*"Hör du?"*, 0,6 s tyst, sedan *${namn}* två gånger; små ljudkrumelurer i krita stiger upp bakom gömstället på varje ljud`,
  ljudtext: `${l1.split('/')[1]} × ${fore ? 3 : 2}`, s: { vy: 'gom', djur: 'gomd' } }; };
// fix 6: bää-ljuden som hörs som "bää" (whisper) är starkare än de andra djurens; sänks hit
const VOLD = { 'mu/mu-1': 1.0, 'ba-gullig/ba-gullig-5b': 0.4, 'ba/ba-7': 0.65, 'ba/ba-8': 0.65 };
// sidvändningen (7/12 "improve the turning pages"): [fore] en replik medan leoparden går ut, bladet lyfts lite (ansats), stannar,
// vänds (VANDT), och på det nya uppslaget säger Malin vad som finns där medan leoparden kommer in. v0 = när bladet börjar lyftas
// 7/12 (Sanna, ur vand-prov): korten ner (ner), bladet från främre högra hörnet (vand), platt en stund (paus), korten upp bakifrån (upp + 0,45)
// fix 8 ("faster page transitions, more like book turning pages. everything do need to go down before turning page?"): som i en riktig
// popupbok viks varje kort ner först när bladet under det börjar lyftas (från höger), och det nya uppslagets kort reser sig så fort bladet
// har passerat dem (framifrån), medan bladet ännu vänds. Ingen paus. 1,8 s i stället för 3,25
// fix 9 ("doesn't look like page is turning, looks like another page come from the side and sweep"; skissen 8/12, Sanna valde "Dra ut och vänd"):
// kameran glider ut till hela boken medan leoparden har gått (ner 0,8 s, korten viks ner precis före bladet som förut), bladet lyfts i hörnet,
// stannar och vänds sedan lugnare (vand 1,8 s med ansatsen, ANSATS i boken.js), och kameran glider in medan korten fälls upp
// fix 10 ("still look bad, make it more simple", "a bit too slow transition"): bladet fälls rakt bakåt, ner 0,4 s och vand 1,1 s, kameran still
export const VANDT = { ner: 0.4, vand: 1.1, paus: 0, upp: 0 }, VANDL = VANDT.ner + VANDT.vand + VANDT.paus + VANDT.upp + 0.45;
// fix 6 (7/12 kväll, "slower walk out", "slower walk"): bladet lyfts 0,9 s senare, så att leoparden hinner gå ut lugnt med kärran,
// och raden räcker tills hon har gått in (ING s)
// fix 7 ("position wheelbarrow in front of leo", "improve animation leo and wheelbarrow"): leoparden skjuter kärran framför sig, så hon går
// först runt kärran till handtagen (UTG längre) och efter vändningen runt den till sin plats (ING)
export const UTG = 2.6, ING = 3.4;
// fix 16 ("utgångarna är språng"): leoparden går ut med jämn fart på UTD s (förut mjuk start och slut, mitten ett språng på ca 1,5 s).
// UTR0: när hon tar handtagen, s in i raden (boken.js: 0,3 + runt kärran + 0,25; uppslag 1 längre väg). Bladet lyfts när hon nyss gått ut
// fix 18 (5:33 "show leo face and nodd. bra jobbat leoparden"): i v5 står leoparden kvar efter "Nu har alla djuren fått mat!": närbild, hon nickar,
// Malin "Bra jobbat, leoparden!", hon blir jätteglad; sedan går hon runt kärran (V5, s in i raden; ut = när hon börjar gå)
export const V5 = (() => { const nick = 0.3 + L('60') + 0.35, bra = nick + 0.6; return { nick, bra, glad: bra + 1.0, ut: bra + L('93') + 0.5 }; })();
export const UTD = 3.25, UTR0 = { v1: 1.93, v: 1.8, v5: 1.8 + V5.ut - 0.3 };
const vand = (id, till, text, kommentar, fore, extra = []) => { const v0 = fore ? Math.max(0.3 + L(fore) + 0.6, (UTR0[id] ?? UTR0.v) + UTD) : 0.9, k = v0 + VANDL - 0.3;
  return { id, d: k + Math.max(ING + 0.5, L(kommentar) + 1.2), v0, plats: `Sidan vänds till uppslag ${till}`,
    malin: [...(fore ? [M(fore, 0.3)] : []), ...extra.map(([n, o]) => M(n, o)), M(kommentar, k)], ljud: [['prassel-tyg/prassel-tyg-1', v0 + VANDT.ner - 0.05], ['pop/pop-1', k - 0.4, 0.5]],   // fix 16: poppet 0,4 s före Malins första ord (förut samtidigt)
    bild: text, ljudtext: 'prassel-tyg', s: { vy: 'vand', upp: till, vand: true, djur: '', mat: '' } }; };
// matningen (7/12 "more anticipation", "apple gets bits"): leoparden tittar ner i kärran, lutar sig och tar maten, går fram, djuret
// tittar på maten och öppnar munnen, tre bett (en bit ur maten och smulor på varje), "Mumsa, mumsa …" efter första bettet
// fix 7 ("have leo walk up to wheelbarrow grab food and feed better, more fluid", "give 3 apples", "first give hay but sheep want carrot"):
// matningen i varv. Varje varv: leoparden går till kärrans sida (till), lutar sig in och tar maten (grip), går till djuret (ga),
// djuret sänker huvudet (ner) och tar bett. nej: djuret nosar, skakar på huvudet (skak), och nästa varv byter leoparden saken i kärran.
// i = vilken sak i kärran (uppslaget.js ILADAN). Tider i s från radens början.
// fix 8 ("give just one apple and make appelskrutt"): grisen får ett äpple, tre bett, kvar blir skruttet i leopardens tass; hon tittar på det och släpper det.
// fix 8 ("more time for reactions and more clear"): lammet. Leoparden håller fram höet ("Här får du lite hö, lammet."), lammet nosar och skakar på
// huvudet, leoparden blir förvånad, "Vad vill du ha då?", lammet tittar mot moroten i kärran och bräker, "Har du en morot, leoparden?", hon nickar
const VARVD = { '17': [{ mat: 'ho', i: 0, bett: 5, mellan: 0.75 }], '22': [{ mat: 'apple', i: 3, bett: 3, skrutt: true }],
  '27': [{ mat: 'ho', i: 7, nej: true }, { mat: 'morot', i: 1, bett: 3 }] };
// fix 16 ("stilla tvåbild medan Malin säger Här kommer leoparden med maten!"): första varvet börjar i raden före, på repliken 51: leoparden
// går till kärran 0,3 s in i repliken, tar maten och kommer med den till djuret. H51: hur långt före matraden repliken 51 börjar.
// C0: första varvets start (s in i matraden, negativt = i raden före); lammet 0,15 s senare, så att "Här får du lite hö" får luft
export const H51 = 1.95, C0 = { '17': -1.65, '22': -1.65, '27': -1.5 };
export const VARV = Object.fromEntries(Object.entries(VARVD).map(([id, vs]) => { let c = C0[id];
  return [id, vs.map(v => { const o = { ...v, c, till: [c, c + 0.75], grip: c + 1.15, ta: [c + 0.75, c + 1.4], ga: [c + 1.45, c + 2.45], ner: c + 2.55 };
    if (v.nej) { o.m85 = Math.max(c + 2.2, 0.75); o.nos = o.m85 + L('85') + 0.15; o.skak = [o.nos + 0.35, o.nos + 1.25]; o.m86 = o.skak[1] + 0.8; o.titta = o.m86 + L('86') + 0.1;
      o.m87 = o.titta + 1.2; o.nick = o.m87 + L('87') + 0.1; o.slut = o.nick + 0.9; }
    else { o.bett = [...Array(v.bett)].map((_, j) => c + 3.0 + (v.mellan || 0.6) * j); o.upp = o.bett.at(-1) + 0.35; o.slut = o.upp + 0.25; if (v.skrutt) o.slapp = o.upp + 1.1; }
    c = o.slut; return o; })]; }));
const BETTLJUD = { ho: ['nom/nom-2', 'nom/nom-2', 'nom/nom-2'], apple: ['knaper-morot/knaper-morot-1', 'knaper-morot/knaper-morot-2', 'knaper-morot/knaper-morot-3'], morot: ['knaper-morot/knaper-morot-2', 'knaper-morot/knaper-morot-3', 'knaper-morot/knaper-morot-1'] };
const MATNAMN = { ho: 'en tuss hö', apple: 'ett äpple', morot: 'en morot' };
// 7/12: "Är du också hungrig?", djuret svarar med sitt ljud, "Här kommer leoparden med maten!" (leoparden nickar)
const hungrig = (id, fraga, ljud, plats) => ({ id, d: 0.4 + L(fraga) + 1.3 + H51, plats, malin: [M(fraga, 0.4), M('51', 0.4 + L(fraga) + 1.3)],
  ljud: [[ljud, 0.4 + L(fraga) + 0.2, VOLD[ljud]]], bild: 'Djuret tittar på leoparden och svarar med sitt ljud. På "Här kommer leoparden med maten!" går hon till kärran, tar maten och kommer med den', ljudtext: ljud.split('/')[1], s: { vy: 'halv' } });
// malin: [[replik, varv, s efter varvets första bett (eller efter varvets tid nyckel)]]; glad: djurets glada ljud efter sista bettet; nej: ljudet när djuret skakar på huvudet
const mata = (id, glad, plats, malin, { nej, efter = [], gladO = 0.3 } = {}) => { const V = VARV[id], sista = V.at(-1);
  return { id, d: sista.upp + 2.5, plats, malin: malin.map(([r, v, o, k]) => M(r, (k ? V[v][k] : V[v].nej ? V[v].skak[0] : V[v].bett[0]) + o)),
    ljud: [...V.flatMap(v => v.nej ? [[nej, v.skak[0], VOLD[nej]]] : v.bett.flatMap((b, j) => [[BETTLJUD[v.mat][j % 3], b - 0.05, 0.85], ['nom/nom-2', b + 0.1, 0.5]])),
      [glad, sista.upp + gladO], ...efter],
    bild: V.map(v => `Leoparden går till kärran och tar ${MATNAMN[v.mat]}, går till djuret och håller fram det. ` + (v.nej ? 'Djuret nosar och skakar på huvudet.' : `Djuret tar ${v.bett.length} bett.`)).join(' '),
    ljudtext: `knaper, nom, ${glad.split('/')[1]}`, s: { vy: 'mata' } }; };

// grisens äpplen (7/12 kväll, "extended fun scene where pig want lots of apples"): leoparden knuffar äppelträdet tre gånger (ett, två,
// många äpplen). Tider i s från radens början. ga: leoparden går till trädet, vand: grisen vänder sig mot trädet i ett hopp, knuff:
// knuffen (trädet vickar), slapp: äpplena släpper (faller FALL s), bett: grisens bett (två per äpple i 23c och 23d, ett per äpple i 23e),
// hem: leoparden går tillbaka till kärran
// fix 18 (2:27 "count number of apples"): Malin räknar äpplena när de har landat ("Ett äpple!", "Ett, två! Två äpplen!"), ett klistermärke på varje
// ord (RAKNAA: [replik, s in i raden, orden s in i repliken]); bitarna 0,5 resp. 1,5 s senare så att räkningen hinns med
export const AT = { FALL: 0.42, '23c': { ga: [1.0, 3.0], vand: 2.0, knuff: 3.5, slapp: [3.8], bett: [6.2, 6.8] },
  '23d': { knuff: 2.9, slapp: [3.15, 3.35], bett: [6.7, 7.2, 7.8, 8.3] },
  '23e': { knuff: 3.1, slapp: [3.3, 3.45, 3.6, 3.8, 4.0], bett: [6.0, 6.5, 7.0, 7.5, 8.0], hem: [6.0, 8.3] } };
export const RAKNAA = { '23c': ['90', 4.75, ORD.a90], '23d': ['91', ORD.r91, ORD.a91] };
// EN (Sanna 2026-12-12, 075-en 2:43 "only use numbers stickers when counting"): inget märke och inget pop på "One apple!", bara när hon räknar
export const MARKTA = id => RAKNAA[id] && !(EN && id === '23c');
const KNAP = i => `knaper-morot/knaper-morot-${i % 3 + 1}`;
const applen = (id, d, malin, fore, efter, bild) => { const a = AT[id];
  return { id, d, plats: 'Uppslag 3, äppelträdet, grisen och leoparden', malin, bild, ljudtext: 'prassel-lov, apple-studs, knaper-morot',
    ljud: [...fore, ...(MARKTA(id) ? RAKNAA[id][2].map(o => ['pop/pop-1', RAKNAA[id][1] + o, 0.4]) : []), ['prassel-lov/prassel-lov-1', a.knuff - 0.05], ...a.slapp.map((s, i) => [`apple-studs/apple-studs-${i % 3 + 1}`, s + AT.FALL, 0.8]),
      ...a.bett.flatMap((b, i) => [[KNAP(i), b - 0.05, 0.85], ['nom/nom-2', b + 0.1, 0.5]]), ...efter], s: { vy: 'trad' } }; };
// hönans tre ägg och kycklingarna (7/12 kväll, "counting eggs … three eggs, and then bigger anticipation when chicks show up"). VARP:
// [rad, ploppet, Malins replik, s in]. KLACK: i vilken ordning äggen kläcks (0 = vänster), och när [rad, sprickan, kycklingen upp]
// fix 6: längre ansats före varje plopp (hönan sätter sig, krystar två gånger), Malin 0,9 s efter ploppet
// fix 7 ("add more anticipation … oj vad händer titta"): det första ägget får lång ansats med Malins "Oj, vad händer?" och "Titta!" före ploppet
export const VARP = [['34', 3.4, '34', 4.3], ['34b', 1.7, '70', 2.6], ['34c', 2.4, '71', 3.3]];
export const KLACK = { ordning: [1, 0, 2], nar: [['34g', 0.2, 1.1], ['34h', 0.2, 0.7], ['34h', 4.4, 4.9]], vicka: { '34d': [1.5, 1.9], '34f': [2.0], '34g': [0.2, 0.8], '34h': [0.2, 2.6, 3.4, 4.4] }, ut: 0.4 };
const PIP = 0.3 + L('09') + 0.9;
export const KR88 = 3.3, RAKNAK = ORD.r92.map(o => KR88 + o);   // fix 15: kycklingarna räknas; fix 18 (5:26 "två is clipped"): en hel replik 92, orden ur whisper
// fix 7 ("improve eating apple holding"): leoparden går till kärrans sida, tar äpplet (ta, grip) och tar tre bett (s in i rad 38)
export const LEO38 = { ta: [0.55, 1.0], grip: 0.85, bett: [1.6, 2.15, 2.7] };
export const RAKNA3 = ORD.r83;   // fix 7: orden "ett", "två", "tre" i replik 83 (whisper), s in i repliken   // "Hör du?", 0,6 s tyst, pip-pip två gånger

// Lägena: upp: uppslaget (1–6). vand: sidan vänds (det nya uppslaget står redan under bladet, inget fälls upp). lad: 'nej' | 'kontur' | 'ja'.
// djur: '' | 'gomd' | 'upp' (uppslagets djur, gömt bakom sin sak eller framme). leo: leoparden uppe. karra: 'nej' | 'kontur' | 'full' | 'tom'. lada: maten som ligger kvar i kärran.
// mat: det leoparden håller fram ('ho' | 'apple' | 'morot'). korn, agg: hönans uppslag. siffror: hur många siffror (uppslag 6). kritan: kritan i bild.
export const FYLL = 0.24;
export const HOPP6 = [0, 1, 2, 3].map(i => 0.4 + L('78') + 0.35 + 0.65 * i);   // fix 6: djurens hopp på uppslag 6 (s in i rad 35)
// fix 6 ("maybe a sack the leopard turns upside down", kornen ur kärran): fröpåsen, s in i rad 32
// fix 7 ("improve animation of sack dont just appear and go away"): påsen ligger i kärran från början. Leoparden går till kärran (till),
// lutar sig in och lyfter upp påsen (ta, i tassen vid grip), går tillbaka (fram), häller, går till kärran igen (bort), lägger ner den (ner, i kärran vid lagd) och går hem
export const KT = { till: [0.05, 0.6], ta: [0.6, 1.1], grip: 0.95, fram: [1.15, 1.65], lyft: [1.65, 2.0], vand: [2.0, 2.4], hall: [2.2, 3.3], skak: [2.7, 3.05], tillbaka: [3.3, 3.65],
  bort: [3.7, 4.2], ner: [4.2, 4.65], lagd: 4.45, hem: [4.7, 5.25], malin: 3.3 };
// fix 8 ("improve höna eating from ground animation"): hönans hack i kornen, s in i rad 33 (näbben i marken 0,13 s efter)
export const HACK = [1.2, 1.7, 2.3, 2.75, 3.35, 3.8];
export const PLASK = [2.1];   // fix 6: grisens sista steg, ut i lerpölens bakkant (s in i rad 21, ur spelDjur: sista steget vid e = 1); de första stegen är på gräset   // fix 6 ("make the cart filling more visible"): maten poppar upp i kärran med så här långt mellanrum
const START = { vy: 'bord', parm: 0, kort: 0, upp: 1, vand: false, lad: 'nej', djur: '', leo: false, karra: 'nej', lada: [0, 1, 2, 3, 4, 5, 6, 7], mat: '', korn: false, agg: false, siffror: 0, kritan: false };
export const RADER = [
  // ---- uppslag 1: gården ----
  { id: '01', d: 0.3 + L('62') + 0.6, plats: 'Skrivbordet, helbild', malin: [M('62', 0.3)], ljud: [['glimt/glimt-1', 0.2]],
    bild: 'Den stängda gröna boken med ladugården i siluett på pärmen. Kameran driver lugnt mot boken', ljudtext: 'matta lågt, glimt, musik E', s: { ...START } },
  { id: '02', d: 1.5 + L('63') + 1.0, plats: 'Uppslag 1, kameran glider in', malin: [M('63', 1.5)], ljud: [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6, 0.5]],   // 7/12 kväll: "Titta, en bondgård!" när uppslaget står uppe
    bild: 'Pärmen slås upp, korten fälls upp (den enda gången): kullarna, staketet, två träd. Mitt bak är det tomt', ljudtext: 'prassel-tyg, pop mjukt', s: { vy: 'in', parm: 1, kort: 1 } },
  { id: '03', d: 0.3 + L('03') + 1.2, plats: 'Uppslag 1, den tomma platsen', malin: [M('03', 0.3)],
    bild: 'Kameran glider till den tomma platsen mellan staketen', ljudtext: '–', s: { vy: 'tom' } },
  { id: '04', d: 0.5 + L('04') + 1.5, plats: 'Uppslag 1, ladugårdens plats', malin: [M('04', 0.5)], ljud: [['krita-ritar/krita-ritar-1', 0]],
    bild: 'Kritan kommer in och ritar en stor kontur: väggar och tak. Repliken 0,5 s in', ljudtext: 'krita-ritar', s: { vy: 'lad', lad: 'kontur', kritan: true } },
  { id: '05', d: 0.3 + L('05') + GISS, plats: 'Uppslag 1, ladugårdens plats', malin: [M('05', 0.3)], ljud: [['krita-ritar/krita-ritar-2', 0]],
    bild: 'Dörrens kryss och taknocken. Kritan svajar. **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: {} },
  { id: '06', d: 0.8 + L('06') + GLES, plats: 'Uppslag 1, ladugården', malin: [M('06', 0.8)], ljud: [['glitter/glitter-1', 0.1]],
    bild: 'Ladugården fylls i rött, kritan flyger ut', ljudtext: 'glitter', s: { lad: 'ja', kritan: false } },
  { id: '07', d: 1.8 + L('07') + 1.0 + GLES, plats: 'Uppslag 1, ladugården och leoparden', malin: [M('07', 1.8)], ljud: [['spinn-gullig/spinn-gullig-2', 1.8 + L('07') + 0.4]],   // fix 6: entrén 4,0 s ("slower walk in")
    bild: 'Leoparden (v2 i hängselbyxor och halmhatt) kliver in från vänster och ställer sig framför ladugården, hon vinkar', ljudtext: 'pop, spinn-gullig-2', s: { vy: 'gard', leo: true } },
  { id: '08', d: 0.8 + L('44') + 1.4 + GLES, plats: 'Uppslag 1, leoparden, halvbild', malin: [M('44', 0.8)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.8 + L('44') + 0.3]],
    bild: 'Leoparden tittar ut över gården **först**. *Pausen:* nick, spinn', ljudtext: 'spinn-gullig-2b', s: { vy: 'halv1' } },
  { id: '13', d: 0.6 + L('89') + GLES, plats: 'Uppslag 1, leoparden, halvbild', malin: [M('89', 0.6)], ljud: [['spinn-gullig/spinn-gullig-3', 0.1]],
    bild: 'Leoparden tittar sig omkring med tomma tassar, armarna ut (repliken flyttad hit: kärran ritas på gården innan hon går till djuren)', ljudtext: 'spinn-gullig-3', s: {} },
  { id: '14', d: 0.5 + L('14') + GISS, plats: 'Uppslag 1, bredvid leoparden', malin: [M('14', 0.5)], ljud: [['krita-ritar/krita-ritar-3', 0]],
    bild: 'Kritan ritar en kontur med ett hjul och två handtag bredvid leoparden, sedan höstrån och tre runda äpplen. **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: { vy: 'karra1', karra: 'kontur', kritan: true } },
  { id: '15', d: 0.6 + L('15') + GLES, plats: 'Uppslag 1, kärran', malin: [M('15', 0.6)], ljud: [['glitter/glitter-1', 0.1], ...[0, 1, 2, 3, 4].map(i => ['pop/pop-1', 0.5 + FYLL * i, 0.45])],   // fix 6: maten poppar upp en i taget, kameran närmare
    bild: 'Skottkärran fylls i: hö, äpplen och morötter', ljudtext: 'glitter, pop', s: { karra: 'full', kritan: false } },
  { id: '16', d: 0.4 + L('16') + GLES, plats: 'Uppslag 1, leoparden, närbild', malin: [M('16', 0.4)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.4 + L('16') + 0.1]],
    bild: 'Leoparden nickar', ljudtext: 'spinn-gullig-2b', s: { vy: 'nara1' } },
  vand('v1', 2, 'Leoparden går ut till höger med kärran, bladet lyfts och vänds, hon kommer in från vänster på nästa uppslag', '46', '45'),
  // ---- uppslag 2: hagen, kon ----
  { ...hor('09', 2, ['mu/mu-1', 'mu/mu-12'], 'mu', 'bakom höstacken', 'mu/mu-11'), s: { vy: 'gom', djur: 'gomd', leo: true, karra: 'full', vand: false } },
  { id: '10', d: 0.3 + L('10') + GISS, plats: 'Uppslag 2, gräset', malin: [M('10', 0.3)], bild: 'Samma, stilla. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '11', d: 0.4 + L('11') + GLES, plats: 'Uppslag 2, kon', malin: [M('11', 0.4)], ljud: [['pop/pop-1', 0.1], ['mu/mu-13', 0.4 + L('11') + 0.1]],
    bild: 'Kon kliver fram bakom höstacken (benen lyfts i diagonala par), stannar, blinkar och nickar', ljudtext: 'pop, mu', s: { vy: 'djur', djur: 'upp' } },
  { id: '12', d: 1.6 + L('12') + 0.7 + H51, plats: 'Uppslag 2, kon och leoparden', malin: [M('12', 1.6), M('51', 1.6 + L('12') + 0.7)], ljud: [['mu/mu-1', 0.2, 1.0]],   // fix 18 (1:25 "doesn't sound like cow"): det gamla mu-1 (111 Hz) i stället för mu-5 (344 Hz)
    bild: 'Kon tittar på leoparden och öppnar munnen **först**, ett litet *mu*', ljudtext: 'mu mjukt', s: { vy: 'halv' } },
  // fix 15 ("add ko äter hö innan ko äter hö and zoom in on hö"): kameran in på höet vid munnen, och "Kon äter hö." medan hon äter (förut i närbilden efteråt, när höet var borta)
  mata('17', 'mu/mu-15', 'Uppslag 2, leoparden matar kon', [['17', 0, 0.5], ['18', 0, 0.5 + L('17') + 0.5]], { gladO: 0.25 }),   // fix 16: 0,5 s luft (förut 0,11)
  { id: '18', d: 0.4 + L('54') + GLES, plats: 'Uppslag 2, kon, närbild', malin: [M('54', 0.4)], ljud: [['mu/mu-16', 0.4 + L('54') + 0.2, 0.7]],   // fix 17 ("remove the mums sound", 1:39): mums-8 låg över Malin
    bild: 'Kon tuggar klart', ljudtext: 'mums', s: { vy: 'nara', mat: '', lada: [1, 2, 3, 4, 5, 6, 7] } },
  vand('v2', 3, 'Bladet vänds, lerpölen och äppelträdet fälls upp när bladet har passerat', '47', '57'),
  // ---- uppslag 3: leran, grisen ----
  { ...hor('19', 3, 'noff/noff-2', 'nöff', 'bakom äppelträdet'), s: { vy: 'gom', djur: 'gomd', vand: false } },
  { id: '20', d: 0.3 + L('20') + GISS, plats: 'Uppslag 3, lerpölen', malin: [M('20', 0.3)], bild: 'Samma. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '21', d: 0.4 + L('21') + GLES, plats: 'Uppslag 3, grisen', malin: [M('21', 0.4)], ljud: [['pop/pop-1', 0.1], ['noff-glad/noff-glad-1', 0.4 + L('21') + 0.1],
    ...PLASK.map(p => ['plask/plask-3', p, 0.35]), ['plask/plask-1', 0.4 + L('21') + 0.05 + 0.75, 0.5]],   // fix 6 ("splash mud"): ett plask på varje steg och när grisen landar efter sitt glada hopp
    bild: 'Grisen kliver fram bakom äppelträdet och ställer sig i lerpölen, blinkar och nickar', ljudtext: 'pop, noff-glad', s: { vy: 'djur', djur: 'upp' } },
  hungrig('21b', '52', 'noff-glad/noff-glad-1', 'Uppslag 3, grisen och leoparden'),
  // fix 7 ("give 3 apples"): tre äpplen ur kärran, ett i taget; Malin säger vad grisen äter under första äpplet (närbilden 23 är borta)
  { ...mata('22', 'noff-mums/noff-mums-1', 'Uppslag 3, leoparden matar grisen', [['23', 0, 0.3]], { efter: [['spinn-fniss/spinn-fniss-1', VARV['22'][0].upp + 0.4], ['landa-mjuk/landa-mjuk-1', VARV['22'][0].slapp + 0.3, 0.5], ['noff-fniss/noff-fniss-1', VARV['22'][0].slapp + 0.6]] }),
    d: VARV['22'][0].slapp + 2.0 },
  { id: '23b', d: 1.4 + L('64') + 1.7, plats: 'Uppslag 3, grisen och leoparden', malin: [M('64', 1.4)], ljud: [['noff/noff-2', 0.2], ['noff-glad/noff-glad-2', 1.4 + L('64') + 0.2]],
    bild: 'Grisen tittar på leoparden och skuttar till **först**, *nöff!* Efter frågan nickar den', ljudtext: 'noff, noff-glad', s: { vy: 'halv', mat: '', lada: [1, 2, 4, 5, 6, 7] } },
  applen('23c', 8.1, [M('65', 0.6), M('90', RAKNAA['23c'][1])], [], [['noff-mums/noff-mums-1', 7.3]],
    'Leoparden tittar upp i äppelträdet **först**, går dit och knuffar till stammen: trädet vickar, **ett** äpple faller och rullar till grisen, som äter'),
  applen('23d', 9.2, [M('66', 1.1), M('91', RAKNAA['23d'][1])], [['noff/noff-3', 0.2], ['noff-glad/noff-glad-2', 1.1 + L('66') + 0.1]], [['noff-mums/noff-mums-1', 8.5]],
    'Grisen: *nöff!* Leoparden knuffar igen, **två** äpplen faller. Grisen äter'),
  { ...applen('23e', 9.0, [M('67', 1.0), M('68', 4.7)], [['noff/noff-5', 0.2], ['noff-glad/noff-glad-2', 1.0 + L('67') + 0.1], ['prassel-lov/prassel-lov-1', AT['23e'].knuff + 0.5, 0.7]], [['spinn-gullig/spinn-gullig-4b', 4.3]],
    'Grisen skuttar. Leoparden hukar djupt och knuffar: **många** äpplen regnar ner, ett studsar mjukt på grisens rygg. Grisen äter, leoparden fnissar och går tillbaka'), ljudtext: 'prassel-lov, apple-studs × 5, spinn-fniss' },
  // fix 7 ("reduce closeups stills", "clip scene"): ingen närbild; "Nu är grisen proppmätt!" i trädets bild, sedan direkt till sidvändningen
  { id: '23f', d: 0.4 + L('69') + 2.6, plats: 'Uppslag 3, grisen och trädet', malin: [M('69', 0.4)], ljud: [['noff-mums/noff-mums-1', 0.4 + L('69') + 0.05, 0.8]],
    bild: 'Grisen bland äppelskrutten, rund om magen, suckar nöjt', ljudtext: 'noff-mums', s: { vy: 'trad' } },
  vand('v3', 4, 'Bladet vänds, hagen med staket och grind fälls upp', '48', '58'),
  // ---- uppslag 4: ängen, lammet ----
  { ...hor('24', 4, 'ba-gullig/ba-gullig-5b', 'bää', 'bakom den stora busken'), s: { vy: 'gom', djur: 'gomd', vand: false } },
  { id: '25', d: 0.3 + L('25') + GISS, plats: 'Uppslag 4, ängen', malin: [M('25', 0.3)], bild: 'Samma. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '26', d: 0.4 + L('26') + GLES, plats: 'Uppslag 4, lammet', malin: [M('26', 0.4)], ljud: [['pop/pop-1', 0.1], ['lamm-ja/lamm-ja-1', 0.4 + L('26') + 0.1]],
    bild: 'Lammet kliver fram bakom busken, blinkar och nickar', ljudtext: 'pop, lamm-ja', s: { vy: 'djur', djur: 'upp' } },
  hungrig('26b', '53', 'ba/ba-8', 'Uppslag 4, lammet och leoparden'),
  // fix 7 ("maybe first give hay but sheep want carrot"): höet först, lammet skakar på huvudet, sedan moroten; Malin säger vad lammet äter medan det äter
  mata('27', 'ba-gullig/ba-gullig-2', 'Uppslag 4, leoparden matar lammet', [['85', 0, 0, 'm85'], ['86', 0, 0, 'm86'], ['87', 0, 0, 'm87'], ['28', 1, 0.45]],
    { nej: 'ba/ba-7', efter: [['lamm-ja/lamm-ja-1', VARV['27'][0].titta + 0.4, 0.8], ['glimt/glimt-1', VARV['27'][0].titta + 0.25, 0.6], ['spinn-gullig/spinn-gullig-2b', VARV['27'][0].nick + 0.25]] }),
  { id: '28', d: 0.4 + L('56') + GLES, plats: 'Uppslag 4, lammet, närbild', malin: [M('56', 0.4)], ljud: [['lamm-hihi/lamm-hihi-1', 0.4 + L('56') + 0.1]],   // fix 7: "dont say får äter morot när den redan ätit upp"
    bild: 'Lammet tuggar klart', ljudtext: 'lamm-hihi', s: { vy: 'nara', mat: '', lada: [2, 4, 5, 6, 7] } },
  vand('v4', 5, 'Bladet vänds, hönshuset fälls upp', '49', '59'),
  // ---- uppslag 5: hönsgården, hönan ----
  { ...hor('29', 5, ['kluck/kluck-6', 'kluck/kluck-5'], 'kluck-kluck', 'i hönshuset'), s: { vy: 'gom', djur: 'gomd', vand: false } },
  { id: '30', d: 0.3 + L('79') + GISS, plats: 'Uppslag 5, hönshuset', malin: [M('79', 0.3)],   // fix 7: "Vem säger ba-ba-ba?"
    bild: 'Samma. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '31', d: 0.4 + L('31') + GLES, plats: 'Uppslag 5, hönan', malin: [M('31', 0.4)], ljud: [['pop/pop-1', 0.1], ['kluck/kluck-3', 0.4 + L('31') + 0.1]],
    bild: 'Hönan kliver ut genom hönshusets dörr och ner för stegen, blinkar (kycklingarna kläcks först i rad 34g)', ljudtext: 'pop, kluck', s: { vy: 'djur', djur: 'upp' } },
  { id: '31b', d: 0.4 + L('61') + 1.4 + GLES, plats: 'Uppslag 5, hönan och leoparden', malin: [M('61', 0.4)], ljud: [['kluck/kluck-2', 0.4 + L('61') + 0.2]],
    bild: 'Hönan tittar på leoparden och kluckar', ljudtext: 'kluck', s: { vy: 'halv' } },
  { id: '32', d: KT.malin + L('32') + GLES, plats: 'Uppslag 5, leoparden och fröpåsen', malin: [M('32', KT.malin)], ljud: [['fro-prassel/fro-prassel-3', KT.grip - 0.1, 0.6], ['fro-prassel/fro-prassel-3', KT.lagd - 0.05, 0.4], ['fro-prassel/fro-prassel-1', KT.hall[0]], ['fro-prassel/fro-prassel-2', KT.skak[0], 0.8], ['spinn-gullig/spinn-gullig-4', KT.malin + L('32') + 0.1]],
    bild: 'Leoparden tittar ner i kärran och tar upp fröpåsen, håller fram den och vänder den upp och ner: kornen rinner ut och sprids på marken framför hönan. Hon skakar påsen två gånger och lägger tillbaka den', ljudtext: 'fro-prassel × 3, spinn-gullig-4', s: { vy: 'halv', korn: true } },
  { id: '33', d: Math.max(1.6 + L('33'), HACK.at(-1) + 0.5) + GLES, plats: 'Uppslag 5, hönan pickar', malin: [M('33', 1.6)], ljud: [['kluck/kluck-5', 0.2], ...HACK.map(h => ['pick/pick-1', h + 0.13, 0.55])],
    bild: 'Hönan går fram och pickar kornen', ljudtext: 'kluck', s: { vy: 'mata' } },
  { id: '34', d: 4.3 + L('34') + GLES, plats: 'Uppslag 5, hönan och ägget', malin: [M('81', 0.4), M('82', 2.6), M('34', 4.3)], ljud: [['kluck/kluck-2', 0.15, 0.5], ['plopp/plopp-1', 3.4], ['kluck/kluck-4', 4.3 + L('34') + 0.1, 0.8]],
    bild: 'Hönan tittar sig omkring, fluffar och vickar (*"Oj, vad händer?"*), tittar bakåt och sätter sig (*"Titta!"*), *plopp*, hon reser sig, ett ägg ligger under henne. Leoparden stora ögon', ljudtext: 'plopp, kluck', s: { vy: 'djur', agg: true } },
  { id: '34b', d: 2.6 + L('70') + 1.3, plats: 'Uppslag 5, hönan och äggen', malin: [M('70', 2.6)], ljud: [['plopp/plopp-1', 1.7], ['kluck/kluck-3', 2.6 + L('70') + 0.1, 0.7]],
    bild: 'Hon sätter sig igen, *plopp*, och tar ett kliv åt sidan: två ägg i rad', ljudtext: 'plopp, kluck', s: {} },
  { id: '34c', d: 3.3 + L('71') + 1.0, plats: 'Uppslag 5, hönan och äggen', malin: [M('71', 3.3)], ljud: [['plopp/plopp-1', 2.4], ['kluck/kluck-6', 3.3 + L('71') + 0.1, 0.8]],
    bild: 'En gång till, hon vickar på stjärten längre (ansats), *plopp*: tre ägg i rad. Hönan kluckar stolt', ljudtext: 'plopp, kluck', s: {} },
  // fix 7 ("remove stickers and add them on a repeat count. 1 2 3 ägg ja"): klistermärkena bara när Malin räknar om äggen, ett på varje ord
  { id: '34c2', d: 0.3 + L('83') + 1.4, plats: 'Uppslag 5, hönan och äggen', malin: [M('83', 0.3)], ljud: [...RAKNA3.map(o => ['pop/pop-1', 0.3 + o, 0.4]), ['kluck/kluck-3', 0.3 + L('83') + 0.1, 0.7]],
    bild: 'Malin räknar äggen igen: ett klistermärke 1, 2, 3 kommer på varje ägg på hennes ord, äggen skuttar till; *"Ja!"* och hönan kluckar', ljudtext: 'pop × 3, kluck', s: {} },
  { id: '34d', d: 2.4 + L('72') + 1.0, plats: 'Uppslag 5, äggen, detaljbild', malin: [M('72', 2.4)], ljud: KLACK.vicka['34d'].map((v, i) => [`knack/knack-${i + 1}`, v, 0.8]),
    bild: 'De tre äggen. Stilla 1,5 s. Det mellersta ägget vickar till **först**', ljudtext: 'knack × 2', s: { vy: 'agg' } },
  { id: '34e', d: PIP + 2.9, plats: 'Uppslag 5, äggen, detaljbild', malin: [M('09', 0.3)], ljud: [0, 0.35, 1.5, 1.85].map(o => ['pip/pip-1', PIP + o, 0.8]),
    bild: '*"Hör du?"*, 0,6 s tyst, sedan *pip, pip* två gånger inifrån ägget, som vickar på varje pip', ljudtext: 'pip × 4', s: {} },
  { id: '34f', d: 0.3 + L('73') + GISS, plats: 'Uppslag 5, äggen, detaljbild', malin: [M('73', 0.3)], ljud: [['knack/knack-3', KLACK.vicka['34f'][0], 0.6]],
    bild: 'Samma, ägget vickar lite. **Gisspaus 3 s**', ljudtext: 'knack', s: {} },
  { id: '34g', d: 1.6 + L('74') + 1.5, plats: 'Uppslag 5, äggen, detaljbild', malin: [M('74', 1.6)], ljud: [['knack-is/knack-is-1', 0.2], ['knack-is/knack-is-2', 0.8], ['pop/pop-2', 1.1, 0.6], ['pip/pip-1', 1.25], ['pip/pip-1', 1.6 + L('74') + 0.2]],
    bild: 'Skalet spricker, toppen lyfts och en kyckling tittar upp med skalet som hatt, blinkar', ljudtext: 'knack-is × 2, pop, pip × 2', s: {} },
  { id: '34h', d: 5.3 + L('76') + 0.6 + L('84') + 1.0, plats: 'Uppslag 5, äggen, detaljbild', malin: [M('75', 1.1), M('76', 5.3), M('84', 5.3 + L('76') + 0.6)],   // fix 7: "åh vad söta" 
    ljud: [['knack-is/knack-is-2', 0.2], ['pop/pop-3', 0.7, 0.6], ['pip/pip-1', 0.85], ['knack/knack-1', 2.6, 0.8], ['knack/knack-2', 3.4, 0.8], ['knack-is/knack-is-1', 4.4], ['pop/pop-4', 4.9, 0.6], ['pip/pip-1', 5.05]],
    bild: 'Ägg två: vickar, knak, upp. Ägg tre: vickar, stannar, vickar igen (längst väntan), knak, upp', ljudtext: 'knack-is × 2, knack × 2, pop × 2, pip × 2', s: {} },
  // fix 15 ("count again"): när kycklingarna har kommit fram räknar Malin dem, ett klistermärke 1, 2, 3 på varje ord (RAKNAK, s in i raden)
  { id: '34i', d: KR88 + L('92') + GLES, plats: 'Uppslag 5, hönan och kycklingarna', malin: [M('92', KR88)],
    ljud: [['kluck/kluck-2', 0.3], ...[0.5, 0.8, 1.1, KR88 + L('92') + 0.2, KR88 + L('92') + 0.6].map(o => ['pip/pip-1', o, 0.7]), ...RAKNAK.map(o => ['pop/pop-1', o, 0.4])],
    bild: 'Kycklingarna hoppar ur skalen och trippar till hönan, som kluckar. Malin räknar dem: ett klistermärke 1, 2, 3 på varje ord, kycklingen skuttar till', ljudtext: 'kluck, pip × 5, pop × 3', s: { vy: 'djur' } },
  vand('v5', 6, 'Leoparden i närbild nickar, "Bra jobbat, leoparden!", hon blir jätteglad. Bladet vänds tillbaka till gården: ladugården och alla fyra djuren fälls upp', '50', '60', [['93', V5.bra]]),
  // ---- uppslag 6: gården igen ----
  // fix 6 (förbättring 2): ingen räkning här, äggen är filmens räkning. Djuren gör ett litet hopp i tur och ordning och säger sitt ljud
  { id: '35', d: HOPP6[3] + 1.0 + GLES, plats: 'Uppslag 6, helbild', malin: [M('78', 0.4)], ljud: [['mu/mu-13', HOPP6[0] + 0.1, 0.9], ['noff/noff-2', HOPP6[1] + 0.1, 0.6], ['ba/ba-7', HOPP6[2] + 0.1, 0.45], ['kluck/kluck-4', HOPP6[3] + 0.1, 0.7]],
    bild: 'Alla fyra djuren (kycklingarna kommer först på "fin dag"). Ett i taget gör ett litet glatt hopp och säger sitt ljud', ljudtext: 'mu, nöff, bää, kluck', s: { vy: 'alla', vand: false, lad: 'ja', siffror: 0, lada: [2, 4, 5, 6, 7] } },
  { id: '36', d: 0.4 + L('36') + GLES, plats: 'Uppslag 6, helbild', malin: [M('36', 0.4)], ljud: [['mu/mu-12', 0.4 + L('36') + 0.2, 0.6], ['pip/pip-1', 0.4 + L('36') + 0.9, 0.4]], bild: 'Alla djuren och leoparden, solen och ladugården', ljudtext: '–', s: { siffror: 0, vy: 'uppslag' } },
  // fix 15 ("can animals move a bit not just stand still"): helbilden lite längre, kon säger mu och grisen nöff, hönan pickar, lammet betar
  { id: '39', d: 0.4 + L('39') + 2.6, plats: 'Uppslag 6, kameran glider ut', malin: [M('39', 0.4)], ljud: [['mu/mu-1', 0.4 + L('39') + 0.35, 0.8], ['noff/noff-3', 0.4 + L('39') + 1.6, 0.55]],
    bild: 'Kameran glider ut till hela uppslaget. Kon säger mu, grisen nöff, hönan pickar i gräset, lammet betar', ljudtext: 'mu, noff', s: { vy: 'uppslag', mat: '' } },
  { id: '40', d: 0.3 + L('40') + 0.6, plats: 'Uppslag 6, ladugården', malin: [M('40', 0.3)], ljud: [['glimt/glimt-1', 0.1]], bild: 'Ladugården, glimt', ljudtext: 'glimt', s: { vy: 'lad' } },
  { id: '41', d: 0.3 + L('41') + 0.6, plats: 'Uppslag 6, kon och grisen', malin: [M('41', 0.3)], ljud: [['mu/mu-11', 0.3 + ORD.hej41, 0.5], ['noff/noff-2', 0.3 + L('41'), 0.5]],
    bild: 'Kon och grisen, var sin nick', ljudtext: 'mu, noff', s: { vy: 'hej-ko-gris' } },
  { id: '42', d: 0.3 + L('42') + 0.6, plats: 'Uppslag 6, lammet och hönan', malin: [M('42', 0.3)], ljud: [['ba/ba-7', 0.3 + 1.0, 0.45], ['kluck/kluck-3', 0.3 + L('42'), 0.6]],
    bild: 'Lammet och hönan, var sin nick', ljudtext: 'ba-7, kluck-3', s: { vy: 'hej-lamm-hona' } },
  { id: '43', d: 0.3 + L('43') + 1.2, plats: 'Uppslag 6, leoparden, halvbild', malin: [M('43', 0.3)], ljud: [['spinn-gullig/spinn-gullig-7', 0.3 + L('43') + 0.1]],
    bild: 'Leoparden vinkar', ljudtext: 'spinn-gullig-7', s: { vy: 'leo6' } },
  // slutet utanför boken (Sanna 2026-12-07, som 062:s prov ?slut=ut): pärmen slår igen, kameran sänks till bordet, leoparden skuttar
  // in framför den stängda boken i tre små hopp, vinkar hej då, och kritirisen sluter sig runt henne. Tider i UT_T, s från radens början
  // fix 16 ("boken slår igen på ca 0,75 s direkt från närbilden"): kameran glider ut till hela boken (UT_T.ut), står still 1 s, korten fälls
  // och pärmen stängs på ca 2,5 s (UT_T.korten, UT_T.parm), sedan bordet; pärmens ladugård syns bakom leoparden när hon vinkar
  { id: '44', d: 10.35, plats: 'Kameran glider ut, boken stängs, leoparden vinkar framför boken', ljud: [['prassel-tyg/prassel-tyg-1', 2.35], ['landa-mjuk/landa-mjuk-1', 4.55],
    ...[5.0, 5.45, 5.9].map((a, i) => [`hopp-mjuk/hopp-mjuk-${i + 1}`, a + 0.45]), ['spinn-gullig/spinn-gullig-7', 6.7]],
    bild: 'Korten fälls ner, pärmen slår igen, kameran sänks till bordet, leoparden skuttar in framför boken och vinkar, kritirisen sluter sig runt henne', ljudtext: 'prassel-tyg, landa-mjuk, hopp-mjuk × 3, spinn-gullig-7, musik E', s: { vy: 'bord', parm: 0, kort: 0 } },
];
export const UT_T = { ut: 1.2, korten: [2.2, 0.55], parm: [2.95, 4.5], ner: 4.3, landa: 5.6, hopp: [5.0, 5.45, 5.9], vink: 6.5, vinkD: 3.0, iris: 9.3 };   // fix 16 (förut ner 1,35, hopp 1,8, vink 3,5, iris 6,7; rad 7,75 s)
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
// EN: 0,6 s extra i radens slut bara där Shannys replik är kortare än Malins (som 068 och 069), annars 0 (uppslag.js PAUS_EN)
if (EN) for (const r of RADER) r.enPaus = (r.malin || []).some(([n]) => ROST[n - 1][1] < ROST_SV[n - 1][1]) ? 0.6 : 0;
