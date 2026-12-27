# Kritans matte, korta filmer – sex manus

Sex korta filmer i liggande format (1920 × 1080), ca en minut var, enligt [`format/kritans-matte.md`](../../../format/kritans-matte.md). Sanna 2026-12-27: *"lets plan some short videos od Kritans matte"*, *"Yes, all six"* och *"not shorts just short videos"*. **De är inslag mellan filmerna i mixar** (Sanna samma dag: *"we can use these as fillers for mixes"*). Handlingen, raderna och längden är Claudes förslag.

**Status:** manusen godkända av Sanna 2026-12-27 (*"Approve and queue"*), rösten i inspelningskön till 28/12. Förslagen under *Öppet* gäller tills Sanna säger annat. Inget är inspelat. Film 1 har en animatik, de andra är inte byggda. Avsnittsnummer sätts när en film börjar byggas.

| Film | Fråga | Tal | Djur | Påhittet | Vägg |
|---|---|---|---|---|---|
| 1 Älgens äpplen | Hur många är kvar? | 3 → 2 → 3 | älgen | kastar upp äpplet, fångar det och tar en stor tugga | teal |
| 2 Tåget | Räcker det? | 3 djur, 2 → 3 vagnar | älgen, räven, grisen | grisen står kvar på perrongen | solgul |
| 3 En banan till två | Är det lika? | 1 → 2 halvor | älgen, räven | kritan drar strecket på fel ställe först | lila |
| 4 Glasstornet | Hur många nu? | 0 → 3 | grisen | tornet vajar | ljusblå |
| 5 Lastbilen på guppet | Hur många är kvar? | 3 → 2 → 3 | älgen, räven | en apelsin studsar av | korall |
| 6 Ankungarna | Hur många är kvar? | 4 → 3 → 4 | älgen | ankungen sitter på älgens huvud | grön |

## Gemensamt

- **Formen:** ett enda varv, en vändning, hej då. Ingen dans efter svaret utom i slutet, och inget ark.
- **Som inslag i en mix:** ingen titelbild, inget prenumerera-kort och inget outro i filmen, de hör till mixen. Filmen börjar och slutar på den rena väggen, så att kritövergången kan läggas före och efter. Hej då-slaget är sist och börjar med ett klipp, så att det går att ta bort i mixen.
- **Laddas en film upp för sig** läggs titelbild, prenumerera-kort och outro till utanpå. Själva filmen ändras inte.
- **Högst två räkningar ord för ord**, och alltid av något som just hände i bild. Vändningen säger bara antalet.
- **Siffran** sitter uppe till vänster och är vänd i gisspausen. Pausen är 3 s för ett till tre och 4 s för fyra. I film 6 är svaret tre, men barnet utgår från fyra, så pausen är 4 s.
- **Raka klipp**, kameran står still under frågan. Rörelsen först, Malin 0,4–0,8 s efter.
- **Rader:** `[04]` är raden i [`rost.txt`](rost.txt). `[125:01]` är en rad ur [avsnitt 125](../../../avsnitt/125-algen-dukar-till-fika/rost.txt), som ligger i kön till 28/12 och används igen. ***Ett. Två.*** är de färdiga räkneorden i `assets/ljud/roster/rakna-snogubbens-knappar/`.
- **Längderna är uppskattade** och räknas om ur rösten.

## 1. Älgens äpplen (ca 55 s)

Tre äpplen på ett fat på det låga bordet. Älgen är busig.

**Animatik (grind 3), godkänd av Sanna 2026-12-27. Näst: Malins röst (kön 28/12), sedan tiderna efter rösten och slutfilmen:** `film/1-algens-applen-animatik.mp4` (55 s, `bash fframes/animatik.sh`), utan röst med replikerna som textremsa, med effekter och 125:s musik. Älgen tar två tuggor och bara äppelskrutten är kvar.

**Stillbilder (grind 2), godkända av Sanna 2026-12-27:** [stillbilder-1-algens-applen.jpg](stillbilder-1-algens-applen.jpg), tolv bilder ur `fframes/` (`bash fframes/prov.sh`). Älgen fångar äpplet i klövarna i stället för med munnen: äpplet är mycket större än munnen och hade gått genom ansiktet.

| | Bild | Malin |
|---|---|---|
| a | Älgen står bakom bordet och vinkar, ser ner på fatet och blir jätteglad | [125:01] Hej, älgen! · [01] Älgen har äpplen! |
| b | Äpplena hoppar på sitt ord, siffran slås upp: 3 | ***Ett. Två. Tre.*** · [02] Tre äpplen! |
| c | **Närbild.** Älgen ser in i kameran, ser på äpplet, kastar upp det ovanför hornen, fångar det i klövarna och tar två tuggor. *Krasch*, tugg, bara skrutten är kvar, 1 s nöjd min | [03] Älgen åt ett äpple! |
| d | **Uppifrån.** Två äpplen och en svag röd siluett. Siffran är vänd. **Gisspaus 3 s** | [04] Hur många är kvar? |
| e | Äpplena hoppar, siffran slås upp: 2 | ***Ett. Två.*** · [05] Två kvar! |
| f | Från sidan. Älgen ser på den tomma platsen. Kritan kommer in och ritar, 2 s utan ord | [06] Vad ritar kritan? |
| g | Äpplet fylls i och ligger på fatet. Siffran byts till 3. Älgens glada dans | [07] Ett äpple till! · [125:35] Tack, kritan! · [08] Nu är det tre igen! |
| h | **Ekot:** älgen vinkar, ser på äpplena, ser in i kameran och fnissar | [125:42] Hej då, älgen! |

**Bilder:** `applet-rott-v3-tunn`, `appelskrutt`. Fatet, bordet och siluetten ritas i kod.

## 2. Tåget (ca 70 s)

Tre djur ska åka tåg, men tåget har bara två vagnar. Grisen blir utan, och kritan löser det.

| | Bild | Malin |
|---|---|---|
| a | Älgen, räven och grisen står på rad vid spåret, grisen längst till vänster | [10] Älgen, räven och grisen ska åka tåg. |
| b | Djuren hoppar på sitt ord, siffran slås upp: 3 | ***Ett. Två. Tre.*** · [125:06] Tre djur! |
| c | Tåget rullar in från vänster bakom djuren och stannar, *tjoff, tut*: loket och **två** vagnar | [09] Här kommer tåget! |
| d | Älgen hoppar i den första vagnen, räven i den andra. Grisen ser efter en vagn och står kvar | [11] Älgen får en vagn. Räven får en vagn. |
| e | **Rakt från sidan, hela tåget.** Den undre siffran är vänd. **Gisspaus 3 s** | [12] Räcker vagnarna? |
| f | Vagnarna guppar på sitt ord, siffran slås upp: 2. Kritan drar ett streck från varje vagn till sitt djur. Grisen har inget streck och vickar | ***Ett. Två.*** · [13] Två vagnar. · [125:12] Nej! Det räcker inte. |
| g | **Närbild** på grisen, som ser ner. 1,5 s | [14] Grisen har ingen vagn. |
| h | Kritan ritar en vagn sist i tåget. Den fylls i, *klink* när den kopplas på | [15] En vagn till! · [125:35] Tack, kritan! |
| i | Grisen hoppar i, jätteglad. Det tredje strecket dras. Siffrorna står bredvid varandra: 3 och 3 | [16] Tre djur. Tre vagnar. · [125:23] Ja! En till var och en! |
| j | *Tut!* Tåget tuffar ut åt höger, alla vinkar | [17] Hej då, tåget! |

**Bilder:** `taget-blatt` (`lok-hel`, `vagn-bak`, `vagn-fram`). Djuret sitter mellan vagnens bakre och främre lager och hoppar över kanten, aldrig genom sidan. Tåget är sett från sidan också i frågan: uppifrån syns inte att det är ett tåg. Undantag från receptet.

## 3. En banan till två (ca 65 s)

Två djur och en banan. Kritan drar strecket på fel ställe först, så att barnet får säga nej.

| | Bild | Malin |
|---|---|---|
| a | Älgen står bakom bordet, bananen ligger framför | [125:01] Hej, älgen! · [18] Älgen har en banan! |
| b | Räven kommer in från vänster, ser på bananen, ser på älgen, stora ögon | [19] Hej, räven! · [20] Räven vill också ha. |
| c | Halvnära. Älgen ser på bananen, på räven och på bananen igen | [21] Två djur. En banan. |
| d | **Uppifrån.** Bananen ligger mitt på bordet. Kritan drar ett streck tvärs över den, **långt ut mot ena änden** | [22] Kritan delar bananen. |
| e | Strecket sitter kvar. **Gisspaus 3 s** | [23] Är det lika? |
| f | Den stora delen hoppar på *stor*, den lilla på *liten* | [24] Nej! En stor och en liten. |
| g | Strecket tonas bort och kritan drar ett nytt i mitten. **Gisspaus 3 s** | [25] Är det lika nu? |
| h | Båda delarna hoppar. *Knak*, bananen går av längs strecket och bitarna glider isär | [26] Ja! Lika stora! |
| i | Kritan drar ett streck från varje bit till sitt djur, och bitarna glider dit | [27] En halv till räven. En halv till älgen. |
| j | Från sidan. Båda äter och tuggar med stängda ögon | [125:37] Mums! |
| k | Båda vinkar | [125:42] Hej då, älgen! · [28] Hej då, räven! |

**Bilder:** `banan-ligger`, delad i kod. Mät snittet så att bitarna blir lika långa (i skissen låg det vid 58 % av bredden) och rita en ljus snittyta. Ingen siffra i hörnet, för här räknas inget.

## 4. Glasstornet (ca 60 s)

Grisen har en strut utan glass. Kritan ritar en kula i taget, och tornet växer.

| | Bild | Malin |
|---|---|---|
| a | Grisen vinkar och håller upp en tom strut, ser ner i den | [29] Hej, grisen! · [30] Grisen har en strut. Men ingen glass! |
| b | Kritan ritar en kula ovanpå struten. Den fylls i röd, *plopp*. Siffran: 1. Grisen blir glad | [31] En kula! |
| c | Grisen ser på kulan, ser in i kameran och håller upp struten igen. Kritan ritar en gul, *plopp*. Siffran: 2 | [32] Två kulor! |
| d | Grisen håller upp struten en gång till. Kritan ritar en grön, *plopp*. Siffran är vänd | |
| e | **Närbild på glassen**, rakt från sidan och stilla. **Gisspaus 3 s** | [33] Hur många kulor nu? |
| f | Kulorna lyser upp på sitt ord, **nerifrån och upp**, siffran slås upp: 3 | ***Ett. Två. Tre.*** · [34] Tre kulor! |
| g | Från sidan. Tornet vajar åt ena hållet, åt det andra … grisen håller andan … och det står still. 2 s | [35] Oj, vad högt! |
| h | Grisen slickar på den översta kulan och får glass på nosen. Glad dans på stället | [125:35] Tack, kritan! |
| i | Grisen vinkar med den fria klöven | [36] Hej då, grisen! |

**Bilder:** struten ur `glass-v2/cut/glass-strut`, kulorna klipps ur `glass-hallon`, `glass-gul` och `glass-gron` och görs lika stora. Struten hålls högt i handen med armen bakom kroppen, så att tornet står bredvid huvudet. Kulorna räknas sett från sidan, eftersom höjden är poängen. Undantag från receptet.

## 5. Lastbilen på guppet (ca 65 s)

Älgen kör tre apelsiner. Ett gupp i vägen, och en studsar av.

| | Bild | Malin |
|---|---|---|
| a | Lastbilen kör in från vänster och stannar, *tut*. Älgen sitter vid ratten | [37] Här kommer lastbilen! · [38] Älgen kör apelsiner. |
| b | **Närbild på flaket.** Apelsinerna hoppar på sitt ord, siffran slås upp: 3 | ***Ett. Två. Tre.*** · [39] Tre apelsiner! |
| c | Lastbilen kör, bakgrunden rullar. *Gupp!* Alla tre studsar upp, två landar på flaket och en trillar av bak och rullar ut åt vänster. Lastbilen bromsar | [40] Oj! Ett gupp! |
| d | **Flaket uppifrån.** Två apelsiner och en svag orange siluett. Siffran är vänd. **Gisspaus 3 s** | [04] Hur många är kvar? |
| e | Apelsinerna hoppar, siffran slås upp: 2 | ***Ett. Två.*** · [05] Två kvar! |
| f | Älgen ser bakåt. Räven kommer gående från vänster med apelsinen framför magen | [41] Räven hittade apelsinen! |
| g | Räven lyfter apelsinen över flakets kant och släpper ner den, *duns*. Siffran byts till 3. Älgens och rävens glada hopp | [42] Tack, räven! · [08] Nu är det tre igen! |
| h | **Ekot:** lastbilen kör iväg över ett gupp till. Alla tre studsar upp … och landar på flaket. Räven vinkar | [43] Hej då, lastbilen! |

**Bilder:** `lastbil-brun-v6` (öppen, så att älgen sitter fritt) och `apelsin-v2`. Apelsinerna ligger bakom flakets främre kant, så kanten behöver ett eget lager. Flaket uppifrån ritas i kod i samma bruna ton.

## 6. Ankungarna (ca 65 s)

Fyra ankungar på rad. En gömmer sig, och barnet ser den före älgen.

| | Bild | Malin |
|---|---|---|
| a | Älgen vinkar. Fyra ankungar tultar in från vänster på rad och stannar framför älgen | [125:01] Hej, älgen! · [44] Titta! Ankungar! |
| b | Ankungarna hoppar på sitt ord, siffran slås upp: 4 | ***Ett. Två. Tre. Fyra.*** · [45] Fyra ankungar! |
| c | Den sista ankungen ser in i kameran och smyger in bakom älgen. Älgen ser åt andra hållet | [46] En ankunge gömmer sig! |
| d | **Närbild på raden**, rakt från sidan. Tre ankungar och en svag gul siluett. Siffran är vänd. **Gisspaus 4 s** | [04] Hur många är kvar? |
| e | Ankungarna hoppar, siffran slås upp: 3 | ***Ett. Två. Tre.*** · [47] Tre kvar! |
| f | Från sidan. Älgen letar till vänster, till höger. Ankungen tittar upp mellan hornen. **3 s utan ord**, barnet ser den först | [48] Var är ankungen? |
| g | *Pip!* Älgen ser uppåt och blir förvånad, sedan jätteglad | [49] Där! På älgens huvud! |
| h | Ankungen hoppar ner i en båge och landar på sin plats i raden. Siffran byts till 4. Alla hoppar | [50] Nu är det fyra igen! |
| i | Ankungarna tultar ut åt höger på rad, älgen vinkar | [51] Hej då, ankungarna! |

**Bilder:** `ankunge-gul` (benen är egna delar). Ankungarna är små djur som räknas, inte figurer.

## Rösten

- 51 nya rader i [`rost.txt`](rost.txt) för alla sex filmerna, i en tagning. Raderna `[04]`, `[05]` och `[08]` används i två eller flera filmer.
- Sju rader kommer ur avsnitt 125 (01, 06, 12, 23, 35, 37 och 42), som redan är godkänt för inspelning.
- Inspelningen är godkänd (Sanna 2026-12-27) och ligger sist i `produktion/youtube/inspelning-2026-12-28/alla.py`, en gång. Omtagningar kräver ett nytt ja.

## Öppet (väntar på Sanna)

1. **Hej då i mixen:** ska varje inslag ha sitt hej då, eller bara det sista? Förslag: bara det sista. Alla hej då spelas in, så båda går att bygga.
2. **Halv** i film 3: ordet är svårt för de minsta. Alternativet är *"En bit till räven. En bit till älgen."* Förslag: behåll *halv*, som är det som spelas in.
3. **Överlapp:** alla sex har samma idéer som längre filmer i receptets lista. Ersätter de korta filmerna de långa, eller är de prov inför dem?
4. **Ordningen.** Förslag: Älgens äpplen först (enklast att bygga), sedan Tåget.
