# Plan: alla ABC-filmer efter recept 3

Skriven 2026-11-21. Receptet: `format/abc-recept-3-kompisen-vill.md`. Förlagan: `abc-e-recept-3/`.

A–D (och E i den gamla formen) är gjorda med recept 1. De görs om i nya mappar `abc-x-recept-3/` bredvid de gamla. Den gamla mappen står kvar tills den nya filmen är godkänd (regeln om gamla versioner).

## Steg 0: gör klart E först (förlagan)

Allt som rättas i E följer med när mappen kopieras. Därför görs det före A–D.

1. Lyssna på blandningen, särskilt *"Det är ju E!"*, *"Kan du det, kritan?"*, *"Nu ritar kritan."* och *"E, e, elefant!"*. Klipp om dem som hamnat fel.
2. ~~Hunden i leken~~: borta (Sanna 2026-11-26). Den udda i leken är det kritan ritade fel, som i C.
3. **Muren:** den står fortfarande still ca 12 s. Kolla att `tittaMot()` och den långsamma zoomen räcker, annars lägg till mer liv.
4. Elefantens ljud: sök ett mjukt trumpetande på Openverse i stället för björnens `brum-glad`.
5. Feedbacksidan, Sanna godkänner, slutrendering i molnet (`verktyg/molnrender.sh`).

## Steg 1: gemensamma bilder (en gång för alla bokstäver)

De udda djuren som kritan ritar fel blir vanliga små djur från sidan, med delar som rör sig, mun i kod och kontur ur `kontur-bild.py`. Samma bild kan återanvändas i flera bokstäver.

| Bild | Behövs i | Finns i dag |
|---|---|---|
| Kon från sidan | B | `ko.md`, kolla om den är "från sidan" |
| Grisen från sidan | D | `gris-rosa.md`, kolla stilen |
| Katten | E (klar) | `katt-abc` |

Saker som inte är djur (bil, boll) behöver ingen ny bild, bara en kontur.

**Clownen (C)** är en ny figur i art direction v2: en mjuk tygclown, rund näsa, mjuka färger och ett litet, snällt leende i kod (inget stort målat leende, inget vitt ansikte). Den görs i Flow, riggas med `lk-figur` och får en fil i `karaktarer/` efter `_mall.md`. Sanna godkänner bilden innan den riggas.

## Steg 2: meningen och sakerna per bokstav

Förslagen ur receptet, med vad som saknas. Sanna väljer eller ändrar meningen innan något byggs.

| | Kompisen (rigg) | Viljan | Ritas fel | Ord 2 | Ord 3 | Saknas |
|---|---|---|---|---|---|---|
| **B** | björnen `bjornen-bulle` | vill leka | kon | bollen studsar, björnen hoppar med | ballongen flyger upp | kontroll av kons bild |
| **A** | apan `apan-alfons` | är hungrig | bilen | apelsinen, mums | ananasen: bladen kittlar, atjo! | inget nytt, bara konturer |
| **D** | dinon `dinon-disa` (bestämt 2026-11-21; v2-rigg med uttryck och poser finns) | vill veta vem som bor bakom dörren | grisen | dörren (`dorr-abc`): dinon knackar, knack knack | dockan tittar fram | grisen från sidan. Dinon är stor (SKALA 0,5), mät `KOMPIS`-skalan mot dörren |
| **C** | citronen, en stående citron utan armar (ny rigg `citronen-cilla`, 2026-11-25; var clownen) | vill cykla men har ingen cykel | bollen | cykeln | cirkeln blir hjulet som fattas | riggen gjord ur Sannas två Flow-bilder |

**Ändrat 2026-11-25: C:s kompis är citronen, och clownen går bort.** Med *E:s riktning* säger bokstaven bara sin bokstav, så C kan inte visa det hårda k:et i *clown*. Sanna valde orden **citron, cykel, cirkel**, så att C bara har s-ljudet, och citronen som kompis utan armar (stående, med två korta fötter; riggen `assets/karaktarer/citronen-cilla/`, `karaktarer/citronen-cilla.md`). Berättelsen är densamma: citronen vill cykla, bollen blir fel, cykeln saknar ett hjul och cirkeln blir hjulet. Muren: citron, cykel, cirkel, med bollen som den udda.

~~Bestämt 2026-11-21: C:s kompis är clownen.~~ (historik) Alternativen som vägdes: Svenska djur på C som små barn känner finns knappt (cikada; schimpans och chinchilla låter sj). Två vägar:

- **Kaninen vill cykla (förslaget).** Kompisen är kaninen (`kaninen-kanel`, riggad i v2) och börjar inte på C. Orden är fortfarande tre C-ord: kaninen vill cykla men har ingen cykel. Kritan ritar fel (bollen, hej då!), sedan cykeln (ord 1). Cykeln saknar ett hjul, och kritan ritar en cirkel som blir hjulet (ord 2). Citronen rullar in (ord 3). Kaninen sitter inte på cykeln (receptets *"aldrig sitta i något"*), den hoppar bredvid och cykeln rullar. Muren: cykel, cirkel, citron.
- **Cikadan.** Kompisen börjar på C, men det kräver en ny rigg, och ordet är svårt för små barn.
- **En leksak: clownen** (Sannas idé 2026-11-21, *"eller leksak"*). En mjuk tygclown är en leksak som små barn känner, och den börjar på C. Clownen vill cykla men har ingen cykel. Kritan ritar fel (bollen, hej då!), sedan cykeln (ord 2). Ett hjul fattas, och kritan ritar en cirkel som blir hjulet (ord 3). Muren: clown, cykel, cirkel. Det kräver en ny rigg (`lk-figur`), och clownen måste se mjuk och snäll ut, med rund näsa och utan stort målat leende, så att den inte blir läskig. **Obs:** clown uttalas med k, men cykel och cirkel med s. Filmen lär då ut två ljud för C.

Ordning: **B, A, D, C**. B, A och D har riggade kompisar. C väntar på clownens nya rigg.

## Steg 2b: F till Ö (bestämt 2026-11-21: alla bokstäver görs i recept 3)

De nya bokstäverna börjar efter A–E, en i taget i alfabetisk ordning, samma steg som nedan. Kompisen ska helst vara en figur som redan har en v2-rigg; det sparar en hel figur per bokstav. Meningen (viljan, ord 2 och ord 3) skrivs när bokstaven är på tur, och Sanna godkänner den.

| | Kompis med rigg i dag | Kompis att göra | Anmärkning |
|---|---|---|---|
| F | fjärilen `fjarilen-fia` ✅ | | |
| G | grisen `grisen-greta` ✅, grodan `grodan-gurra` | | |
| H | hästen `hasten-hulda`, humlan, hunden `hunden-hugo` | | ingen har referensark än; välj en och gör den klar |
| I | igelkotten `igelkotten-igge` | | I-scenen byggd 30/11 på Sannas ”bra, ta bort glöden och bygg filmen”. Igelkott, is, igloo; pottan ritas fel. 68 röstklipp inlagda, godkända bilder med rena formklipp. Browserkontroll och klosskrockar utan fel. Förhandsvisning renderad och filmkontrollerad (4:26), för feedbacksidan som `ABC-i3`; befintlig instrumental disco tills I-sång finns. Se `abc-i-recept-3/`. |
| J | – | förslag: jordgubben som leksak? | inget vanligt djur på J. Orden valda av Sanna 30/11: **jordgubbe, jacka, juice**. Olivias nio klipp är inspelade och delade (`abc-j-recept-3/olivia-j-recept-3.txt`; *juice* ur en egen tagning). Utkast 30/11 i `abc-j-recept-3/manus.md`: jordgubben fryser, glassen ritas fel. Malin inspelad och delad 30/11. Bilderna gjorda och urklippta 30/11, jordgubben riggad (godkänd). Scenen byggd fram till danssången 30/11, limegrön. Danssången `hej-j` inlagd 30/11, förhandsvisning på feedbacksidan som `ABC-j3` |
| K | kaninen ✅, kon ✅, katten, kycklingen | | välj en; kon är redan udda i B |
| L | lammet ✅, lejonet ✅, leoparden ✅ | | |
| M | musen `musen-mille` ✅ | | |
| N | nyckelpigan `nyckelpigan-nicke` ✅ | | Orden godkända av Sanna 5/12: **nyckelpiga, nyckel, nalle**. Nyckelpigan vill öppna en låst låda (ny kista), bilen ritas fel, nyckeln öppnar, nallen tittar upp. Rosa, `UDDA` 1. Utkast i `abc-n-recept-3/manus.md`, väntar på godkännande |
| O | ormen `ormen-olle` ✅ | | Orden godkända av Sanna 5/12 ("Ja, skriv O"): **orm, ost, oxe**, ormen bjuder på fika, katten ritas fel. Olivgrön, `UDDA` 3. Byggd i `abc-o-recept-3/`, godkänd av Sanna 5/12 ("Godkänt, committa ABC O") |
| P | pandan `pandan-pim` ✅ | | Förslag 5/12: **panda, paraply, pingvin**, det regnar på pandan, grisen ritas fel. `UDDA` 2, gömleken slutar i mitten. Godkänt 5/12, manus i `abc-p-recept-3/` |
| R | räven `raven-rut` ✅ | | Förslag 5/12: **räv, rockring, ren**, räven vill snurra rockring, bollen ritas fel (rund, men inget hål), renen kommer med ringen på hornet. Terrakotta `#B5532E`, `UDDA` 3, gömleken slutar till höger. Nytt: rockringen, renen (från sidan). Utkast 5/12 i `abc-r-recept-3/manus.md`. Godkänd av Sanna 6/12, bilderna gjorda; läget står i manusets statusrad |
| S | – | ny: sälen (v2-figur, riggas som pandan) | **säl, sol, svan**, sälen vill sola, månen ritas fel (det blir natt), svanens långa hals tittar in först. Smaragdgrön `#1E9E6A`, `UDDA` 2, gömleken slutar i mitten. Godkänd av Sanna 6/12; snigeln gick bort samma dag ("no snail please") och svanen kom in som ord 3, del 6 och svanens bild väntar på godkännande. Solen finns (`sol-gul`). Manus i `abc-s-recept-3/manus.md` |
| T | tvättbjörnen `tvattbjornen-tilda` ✅ | | Förslag 5/12: **tvättbjörn, trumma, tupp**, tvättbjörnen vill spela musik, grodan ritas fel (kvack), tuppen hörde trumman. Chokladbrun `#8A5A3C`, `UDDA` 1, gömleken slutar till vänster. Nytt: trumman, tuppen (från sidan), spegelvänd groda. Traktorn och tigern föll bort: tvättbjörnen har färdig rigg. Utkast 5/12 i `abc-t-recept-3/manus.md`. Godkänd av Sanna 6/12, bilderna gjorda; läget står i manusets statusrad |
| U | ugglan `ugglan-ulla` ✅ | | Förslag 5/12: **uggla, ugn, utter**, ugglan bakar bullar, solen ritas fel (varm, men kan inte baka), uttern känner doften. Ultramarin `#2F4BB8` (nära B och P, jämför), `UDDA` 3, gömleken slutar till höger. Nytt: ugnen (två bilder), uttern (från sidan). Utkast 5/12 i `abc-u-recept-3/manus.md`. Godkänd av Sanna 6/12, bilderna gjorda; läget står i manusets statusrad |
| V | – | ny: valen (v2-figur, står på stjärtfenan, riggas som quokkan) | Förslag 5/12: **val, vattenkanna, vattenmelon**, valen vattnar sitt frö, badankan ritas fel, rankan växer till en vattenmelon. Vinröd `#9E2F4F`, `UDDA` 2, gömleken slutar i mitten. Nytt: valens rigg, krukan, vattenmelonen; vattenkannan finns. Utkast 5/12 i `abc-v-recept-3/manus.md`. Godkänd av Sanna 6/12, bilderna gjorda; läget står i manusets statusrad |
| W | – | ny: wapitin (v2-figur, riggas som quokkan) | **2026-12-23, godkänt av Sanna, byggs i fframes: wienerbrödet som kompis (en figur med ansikte, utan armar), wienerbröd/wok/walkie-talkie, `abc-w-recept-3/manus-wienerbrodet.md`.** *Windsurfing* föll bort: det stavas *vindsurfing* på svenska. Förut: Som Q (filmen lär ut att W låter som V och ser ut som två V): **wapiti, wok, wallaby**. Orden och bilderna godkända av Sanna 6/12, i recept 3. **Ny handling 6/12:** wapitin lagar soppa men har ingen panna, vanten ritas fel (*duff*, börjar på Ve), morötterna i woken, wallabyn känner doften. Den förra (dansa till musik) krockade med T. Skifferblå `#5F7A8C`, `UDDA` 1, gömleken slutar till vänster. Den nya meningen väntar på Sannas ja, `abc-w-recept-3/manus.md` |
| X | – | ny: taxen (från sidan, riggas enkelt som ormen) | Förslag 5/12: **tax, vaxkrita, kex**. X står inne i och sist i orden, inte först, och filmen säger det. Taxen vill rita, pottan ritas fel, vaxkritan ritar ett kryss (som bokstaven), taxen ritar ett kex som blir på riktigt. Cerise `#C7308A`, `UDDA` 3, gömleken slutar till höger. Nytt: taxens rigg, vaxkritan, kexet. Utkast 5/12 i `abc-x-recept-3/manus.md`. Godkänd av Sanna 6/12, bilderna gjorda; läget står i manusets statusrad |
| Y | – | **2026-12-23: ersatt av leoparden, yoga/yoghurt/yllefilt (`abc-y-recept-3/manus-yoga.md`).** Förut: yllenystanet (en sak med ansikte, riggas som citronen) | Förslag 5/12: **yllenystan, yllemössa, yllevantar**, nystanet vill göra snögubben fin, glassen ritas fel (hamnar på huvudet), mössan och sedan vantarna så att snögubben kan vinka. Mint `#4FBF9F`, `UDDA` 2, gömleken slutar i mitten. Nytt: nystanets rigg, mössan, vantarna, snögubbe med pinnarmar. Utkast 5/12 i `abc-y-recept-3/manus.md`. Godkänd av Sanna 6/12, bilderna gjorda; läget står i manusets statusrad |
| Z | zebran `zebran-zebbe` ✅ | | **zebra, zeppelinare, zucchini**, bilderna valda och klippta. **Ny handling 6/12:** zebran vill ha ett paket som ligger på ett moln, såpbubblan ritas fel (låter som Säta, börjar på Ess), zeppelinaren hämtar paketet, och i det ligger en zucchini. Den förra (få något att växa, i `aldre/manus-vaxa.md`) krockade med V. Syrén `#A58BD6`, `UDDA` 1, gömleken slutar till vänster. Den nya meningen väntar på Sannas ja, `abc-z-recept-3/manus.md` |
| Å | – | ny: åsnan (v2-figur, riggas som kaninen) | Förslag 5/12: **åsna, åra, ål** (långt å), åsnans båt har glidit ut på dammen, bilen ritas fel (kan inte åka på vatten), åran ror hem båten, ålen tittar upp. Marinblå `#24467A`, `UDDA` 3, gömleken slutar till höger. Mappen heter `abc-aa-recept-3/`. Nytt: åsnans rigg, åran, ålen (från sidan). Utkast 5/12 i `abc-aa-recept-3/manus.md`. Godkänd av Sanna 6/12, bilderna gjorda; läget står i manusets statusrad |
| Ä | – | ny: älgen (v2-figur, riggas som hunden) | **älg, ägg, äpple** (kort ä), älgens bild vald. **Ny handling 6/12:** älgen vill åka rutschkana men är för stor, ballongen ritas fel (flyger iväg), ägget åker ner, äpplet rullar in och åker också. Den förra (baka, i `aldre/manus-baka.md`) krockade med U; äppelkakan behövs inte längre. Äppelgrön `#6BBF3A` (nära J, jämför), `UDDA` 2, gömleken slutar i mitten. Mappen heter `abc-ae-recept-3/`. Den nya meningen väntar på Sannas ja |
| Ö | – | ny: ödlan (v2-figur, riggas som grodan) | **ödla, ö, örn** (*örn* har öppnare ö före r), ödlans och öns bilder valda; örnen finns (`orn-abc`). **Ny handling 6/12:** ödlan leker att golvet är havet, grisen ritas fel (simmar, är ingen ö), ödlan hoppar upp på ön, örnen landar. Den förra (sola, i `aldre/manus-sola.md`) krockade med S. Ockra `#C9872B`, `UDDA` 1, gömleken slutar till vänster. Mappen heter `abc-oe-recept-3/`. Sista filmen i serien. Den nya meningen väntar på Sannas ja |
| Q | – (ny: quokkan) | | **2026-12-23, godkänt av Sanna, byggs i fframes: quichen som kompis (en figur med ansikte, utan armar), quiche/quilt/quinoa, `abc-q-recept-3/manus-picknick.md`.** Förut: Förslag 5/12: **quokka, quilt, quetzal**, quokkan vill sitta mjukt, kon ritas fel (*ko* låter som *Q*). `UDDA` 1, gömleken slutar till vänster. Godkänt 5/12 ("Ja, skriv Q"), utkast i `abc-q-recept-3/manus.md` |

✅ = referensark klart. Utan ✅ finns riggen men den är inte godkänd, så Sanna godkänner den innan den blir kompis.

**R–Ö planerades 2026-12-05 i fyra sessioner samtidigt, och fyra handlingar blev dubbla** (baka i U och Ä, sola i S och Ö, vattna i V och Z, spela musik i T och W). Sanna 2026-12-06 ("Ja, skriv om dem"): U, S, V och T behåller sina, och W, Z, Ä och Ö har fått nya (laga soppa, hämta ett paket med luften, åka rutschkana, golvet är havet). Solen ritas fel bara i U och är ord 2 i S; bollen ritas fel bara i R. Vid nya bokstäver eller omskrivningar: läs den här tabellen först, så att handlingen och det som ritas fel inte finns redan.

**Det som ritas fel, godkänt av Sanna 2026-12-23 (*"Swap all six"*), byggt samma dag.** Sex av Q–Ö hade ett fel som redan finns i en annan bokstav. Alla nya har bild och kontur i `rekvisita/` och fanns inte i någon annan ABC-film.

| | Förut | Nu | Varför det är fel |
|---|---|---|---|
| Q | ko | kudde | mjuk, men för liten; låter som *Ku* men börjar på Kå |
| R | boll | halsduk | går runt magen men snurrar inte |
| X | potta | pensel | taxen vill rita, men penseln har inget Eks |
| Y | glass | hink | på golvet, leoparden tittar ner i den, tom |
| Å | bil | pulka | kan inte åka på vattnet |
| Ö | gris | badboll | guppar iväg, är ingen ö |

**F, G och H (Sanna 2026-11-28: "Looks good, start F").** Den felritade är ett djur som redan finns (kon ur B, katten ur E, grisen ur D), så bara ord 2 och 3 kan behöva nya bilder. Olika viljor i varje bokstav.

| | Kompisen | Viljan | Ritas fel | Ord 2 | Ord 3 | Mur | Nya bilder |
|---|---|---|---|---|---|---|---|
| **F** | fjärilen `fjarilen-fia` ✅ | vill flyga ikapp | kon (*"Kon kan inte flyga!"*) | fågeln (`fagel-orange-v2`), de flyger tillsammans | flaggan, målet de flyger till | fjäril, fågel, flagga | flaggan. Filten gick bort (Sanna 2026-11-28: svår att animera på fjärilen). Manus: `abc-f-recept-3/manus.md` |
| **G** | grisen `grisen-greta` ✅ | vill hoppa, roligast med en kompis (29/11; förut *vill leka, har ingen kompis*, som i E). Manus: `abc-g-recept-3/manus.md`, förhandsvisning 29/11 på feedbacksidan (ABC-g3) | katten | grodan, de hoppar tillsammans | glassen, de är varma efter leken | gris, groda, glass | grodan från sidan, glassen |
| **H** | hunden `hunden-hugo` (befintligt v2-utseende godkänt för H 29/11) | hunden är varm och vill ha skugga på huvudet | grisen | hatten landar på hundens huvud | humlan surrar in och landar på hattens blomma | hund, hatt, humla | förslag att återanvända valda `solhatt-gul` från 011; humlebilden godkänd 30/11 och delad i kropp/vingpar. Manus och 65 repliker i `abc-h-recept-3/` godkända 29/11 (Sanna: ”bra”), liksom hundens visade utseende. Hattprov i `granskning/hunden-med-hatt-0.png`; humleprompt i `bildunderlag.md`. Malins tagning mottagen, 65 klipp delade och nivåjusterade (29/11); 62 Malin-repliker används vidare; de tre H-ljudningsraderna ska ersättas senare med annan röst enligt Sanna. H-förhandsvisningen klar (4:20) 30/11, för feedbacksidan som `ABC-h3`. H-märkets toner återstår. |

## K, L och M (godkänt 2026-12-05: "Yes, start K and L")

Läget: A–J ligger alla på feedbacksidan som `granska` (ABC-a3 … ABC-j3). Nästa tre är K, L, M. Varje film kopierar G (eller J) och tar F:s fyra delar, enligt receptet.

**Ramar som redan är givna:**
- **Den uddas plats** (`UDDA`): K = 1 (nere till höger), L = 3 (uppe till höger), M = 2 (uppe till vänster).
- **Den som ritas fel** är ett djur som redan finns, och den får inte börja på bokstaven: K kan inte ta kon eller katten.
- **K bara med hårt k** (ka, ko, ku, kå, kr): inga ord som *kyckling*, *kex* eller *kjol*, där K låter tj. Samma regel som C:s s-ljud.
- **Inga upprepade viljor:** leka (B, E), hungrig (A), cykla (C), knacka (D), flyga ikapp (F), hoppa (G), skugga (H), fryser (J) är tagna.
- **Leoparden aldrig** (`angen-leopard-aldrig-i-mix`): ABC-filmerna kan hamna i en mix, så L tar inte leoparden.
- **Färger** (A–J: röd, blå, lila, orange, grön, turkos, solgul, rosa, korall, limegrön): förslag K plommon, L himmelsblå, M persika.
- **Danssången** per bokstav är Sannas egen tagning, som `hej-j` (ingen Suno).

| | Kompisen | Viljan (förslag) | Ritas fel | Ord 2 | Ord 3 | Mur | Nya bilder |
|---|---|---|---|---|---|---|---|
| **K** | kaninen `kaninen-kanel` ✅ | **har kalas** och vill ha något gott | grisen | kakan (med ett ljus, kaninen blåser) | kronan landar på kaninens huvud (som H:s hatt, men på kalas) | kanin, kaka, krona | kakan, kronan |
| **L** | lammet `lammet-ludde` ✅ | **vill leka tittut**, gömma sig | kon | lådan: lammet kryper bakom, tittar fram, tittut! | löven: en lövhög, lammet hoppar i, bara öronen syns, löven yr upp | lamm, låda, löv | lådan, löven Manus, 58 Malin-repliker, Olivias 9 klipp och Flow-prompterna (`rekvisita/lada-abc.md`, `lovhog-abc.md`) godkända 2026-12-05, se `abc-l-recept-3/manus.md`. Bilderna gjorda och urklippta, Malin och Olivia inspelade och delade 5/12. Gömleken slutar till höger (K vänster). Scenen byggd 5/12 (befintlig disco tills `hej-l` finns), förhandsvisning på feedbacksidan som ABC-l3. |
| **M** | musen `musen-mille` ✅ | **är sömnig** men kan inte somna | katten | månen går upp och lyser mjukt, som en nattlampa | mössan, musen drar den över öronen och somnar (liggande, *sova-liggande*) | mus, måne, mössa | inga: månen (073) och mössan (024) finns, musens liggande sovbild finns. Manus och repliker godkända 2026-12-05 (`abc-m-recept-3/manus.md`); Malin (54 klipp) och Olivia (9) inspelade och delade samma dag. Scenen byggd 5/12 (befintlig disco tills `hej-m` finns), förhandsvisning på feedbacksidan som ABC-m3. |

**Andra val om Sanna vill byta:**
- K: kaninen är törstig → koppen, kakan (men J har juicen). Kon som kompis går, men den har varit udda i B och F.
- L: lejonet `lejonet-lage` ✅ vill åka → lastbilen rullar, lejonet springer bredvid (sitter aldrig i), lampan tänds.
- M: musen vill ha mellanmål → moroten (krunch), melonen rullar in (men A har hunger).

**Sanna godkände tabellen 2026-12-05. K och L startas, M när en är klar.** Färgerna enligt förslaget och befintlig disco tills danssången finns (som I), om Sanna inte säger annat. Frågorna nedan är öppna:

**Frågor före manus:**
1. Kompis, vilja och de tre orden per bokstav: ja, eller byt?
2. Färgerna K plommon, L himmelsblå, M persika?
3. Danssångerna `hej-k`, `hej-l`, `hej-m`: spelar Sanna in dem nu, eller byggs filmen först med befintlig disco som I?
4. Malin och Olivia: Sannas egna tagningar som i J, eller ElevenLabs (krediter)?

**Ordning när det är godkänt:** en session per bokstav (K och L samtidigt, M när en är klar; högst två tunga jobb, `rendera-plats.sh`). Steg 3 nedan, från manus till förhandsvisning med `--snabb`, slutrendering i molnet.

## O (förslag 2026-12-05, godkänt samma dag: "Ja, skriv O")

O-ord som små barn känner och som börjar med samma o-ljud (som i *orm*) är få: **orm, ost, oxe** (de klassiska), och *oliv*, *orange*, *orangutang*. *Ollon*, *overall* och *omelett* låter å och tas inte med (samma regel som K:s hårda k och C:s s).

| | Kompisen | Viljan | Ritas fel | Ord 2 | Ord 3 | Mur | Nya bilder |
|---|---|---|---|---|---|---|---|
| **O** | **ormen**, ny figur i v2: en snäll, rund orm som står i en ring med huvudet uppe, inga armar (riggas som citronen: kroppen, huvudet som nickar och lutar, svansspetsen som viftar, ansiktet i kod) | **vill bjuda på fika**: en duk är framlagd med en tom tallrik, någon ska komma på besök | katten (inte kon: kon och oxen är för lika, barnet ser inte varför den ena är fel) | **osten**, en gul ost med hål, landar på tallriken | **oxen**: nosen och hornen tittar in vid kanten (gissningen), sedan kliver den in. Det var gästen! De äter ost tillsammans | orm, ost, oxe | ormen (Flow, sedan `lk-figur`), osten, oxen (vanligt djur från sidan som emun, munnen i kod) |

**Ramarna:** `UDDA` 3 (K 1, L 3, M 2, N 1), gömleken slutar till höger (N vänster), färg förslag **olivgrön** (O som i oliv; ligger nära E:s grön och J:s limegrön, annars **ockra**). Befintlig disco tills `hej-o` finns. Max tre figurer: ormen, katten (en stund) och oxen.

**Kort berättelse:** Kritan ritar ormen, som slingrar till vänster. En duk och en tom tallrik. *"Ormen väntar på besök. Men det finns inget att bjuda på!"* Ormen viskar: det ska börja på O. Kritan ritar fel, en katt (mjau, hej då!). Kritan ritar osten, som hoppar upp på tallriken. Det knackar … oxen kliver in, nosar, *mmm*. Gissningen sker på oxens nos och horn som tittar in vid kanten, som nallens öron i N. Ormen och oxen äter ost, *mums*.

**Andra val:**
- **Ord 3 = oliven** i stället för oxen: ingen ny djurbild, men små barn känner oliver sämre och slutet blir svagare (ingen gäst).
- **Kompisen = oxen** och ormen som ord 3: oxen bjuder, ormen kommer på besök. Samma bilder, men en stor oxe som kompis i 430 px gör ormen mycket liten.

**Frågor:** 1) Orm, ost, oxe och fika: ja, eller byt? 2) Ormen är en ny figur: Flow-bild först, Sanna väljer innan den riggas. 3) Olivgrön eller ockra?

## P (förslag 2026-12-05, godkänt samma dag: "Ja, skriv P")

P-ord som små barn känner: **panda**, **paraply**, **pingvin**, papegoja, päron, pumpa, paket, pussel, potatis, penna, pöl, pall, pulka. Pandan (`pandan-pim`, v2, referensark klart) är kompisen, så ingen ny rigg behövs.

| | Kompisen | Viljan | Ritas fel | Ord 2 | Ord 3 | Mur | Nya bilder |
|---|---|---|---|---|---|---|---|
| **P** | **pandan** `pandan-pim` | **vill inte bli blöt**: ett litet regnmoln glider in över pandan och det börjar regna | **grisen** (den älskar regn och pölar, *"Grisen tycker om regnet!"*, och tassar glad ut) | **paraplyet** landar i pandans tass och fälls upp: torrt! | **pingvinen**: näbben och fötterna tittar in vid kanten (gissningen, ritas inte), sedan vaggar den in, blöt. *"Plats för två!"* Den får komma under paraplyet | panda, paraply, pingvin | paraplyet och pingvinen (Flow, 0 krediter; pingvinen ett vanligt djur från sidan som oxen, **vänd åt vänster**, ögat och munnen i kod) |

**Handlingen** är *Regn* (skydda sig), som ingen bokstav har haft (A hungrig, B och E leka, C cykla, D knacka, F flyga, G hoppa, H skugga, I och L gömma sig, J frysa, K kalas, M somna, N öppna, O bjuda).

**Ramarna:** `UDDA` 2, uppe till vänster (M 2, N 1, O 3). Gömleken slutar **i mitten** (N vänster, O höger). Färg, förslag: **indigo** `#5B5FC7` (ingen bokstav har haft den; B var klarblå, C lila). Befintlig disco tills `hej-p` finns. Max tre figurer: pandan, grisen (en stund) och pingvinen. Två platser behövs inte: allt händer i samma rum.

**Finns redan:** molnet (`rekvisita/moln`), grisen från sidan (D, H, K), regnljuden (`regn`, `regn-droppar`, `droppar`, `plask`, `plask-stor`). Regndropparna ritas i kod: korta streck som faller under molnet och bara där.

**Kort berättelse:** Kritan ritar pandan, som tassar till vänster och vinkar. Ett litet grått moln glider in och stannar över pandan: dropp, dropp, det regnar! *"Oj! Pandan blir blöt."* Pandan huttrar. *"Kritan, kan du rita något, så att pandan inte blir blöt?"* Pandan viskar: det ska börja på P. Kritan ritar fel, en gris. Grisen tittar upp i regnet och hoppar glad (*"Grisen tycker om regnet!"*), men gris börjar inte på P, hej då. Kritan ritar ett paraply, som svävar ner till pandan och fälls upp: dropparna studsar på det. *"Nu är pandan torr!"* Sedan plask, plask utanför bild: en orange näbb och två fötter tittar in vid kanten. Vem är det? En pingvin, och den är blöt! *"Plats för två!"* Pingvinen vaggar in under paraplyet. Molnet glider bort, regnet slutar, och pingvinen hoppar i pölen som blev kvar: plask!

**Att lösa i bygget:** paraplyet i pandans tass (armen uppe bakom kroppen, tassen på handtaget, enligt *Gripping* i `lk-figur`). Går det inte snyggt svävar paraplyet ovanför pandan som ett tak. Regnet faller aldrig genom paraplyet: dropparna stannar på duken och rinner av vid kanten. Pölen är en platt blå form i kod som växer under regnet.

**Andra val:**
- **Utan nya bilder: pandan vill ge en present** (panda, paket, pepparkaksgubbe). Paketet och locket finns (`rekvisita/paket`, `paketlock`), och pepparkaksgubben tittar upp ur paketet. Men det liknar N:s kista mycket (en låda med något i).
- **Ord 3 = papegojan** i stället för pingvinen: den flyger in och landar under paraplyet. Också en ny bild, och flygande är svårare att göra lugnt.

**Frågor:** 1) Panda, paraply, pingvin och regnet: ja, eller byt? 2) Paraplyet och pingvinen görs i Flow, Sanna väljer. 3) Indigo, eller en annan färg?

## Q (förslag 2026-12-05, godkänt samma dag: "Ja, skriv Q")

Q har nästan inga ord som små barn känner. Förslaget är ändå recept 3, men med det som Q faktiskt lär ut: **Q låter som K** (*"Ku!"*). Därför ritar kritan fel med **kon**: *"Ko låter nästan som Q, men ko börjar på K."* De tre Q-orden är nya för barnet, så bilden får bära dem: ett djur som ler, ett färgglatt täcke och en grön fågel med lång stjärt. Malin säger orden tydligt och upprepar dem, som alltid.

| | Kompisen | Viljan | Ritas fel | Ord 2 | Ord 3 | Mur | Nya bilder |
|---|---|---|---|---|---|---|---|
| **Q** | **quokkan** (ny figur, ett litet brunt djur som alltid ler) | **vill sitta mjukt**: golvet är hårt, quokkan sätter sig, *aj*, och reser sig igen | **kon** (`ko-abc` ur B, *"Ku? Ko?"*): den lägger sig gärna, men ko börjar på K. *"Ko låter nästan som Q!"* | **quilten**: ett lapptäcke i många färger som fladdrar ner och lägger sig på golvet. Mjukt! | **quetzalen**: en grön tofs och näbben tittar in vid kanten (gissningen, ritas inte), sedan kliver den in med sin långa gröna stjärt och sätter sig på quilten också | quokka, quilt, quetzal | quokkan (Flow + rigg med `lk-figur`, som ormen), quilten och quetzalen (Flow, 0 krediter; quetzalen ett vanligt djur från sidan, **vänd åt vänster**, ögat i kod) |

**Handlingen** är *Sitta mjukt* (vila), som ingen bokstav har haft (A hungrig, B och E leka, C cykla, D knacka, F flyga, G hoppa, H skugga, I och L gömma sig, J frysa, K kalas, M somna, N öppna, O bjuda, P regn).

**Ramarna:** `UDDA` 1, nere till höger (N 1, O 3, P 2). Gömleken slutar **till vänster** (O höger, P mitten). Färg, förslag: **petrolblå** `#1F5F7A` (inga andra bokstäver har den; B klarblå, P indigo, och teal `#1C9C9A` finns redan). Befintlig disco tills `hej-q` finns. Max tre figurer: quokkan, kon (en stund) och quetzalen. Ett rum.

**Bokstaven:** Q ritas som ett O och sedan en liten svans snett ut nere till höger, och Malin säger det: *"Q ser ut som ett O med en liten svans!"* Gemenen q: en ring och en stapel ner på höger sida.

**Finns redan:** kon från sidan (`rekvisita/ko-abc`, B), `mu`, fågelljud (`fagel-pip`, `fagelkvitter`). Quokkan låter med små fniss eller brum (ny ljudfil behövs inte).

**Kort berättelse:** Kritan ritar quokkan, som tassar till vänster och vinkar. Den sätter sig på golvet, *duns*, och reser sig: *"Oj, golvet är hårt."* *"Kritan, kan du rita något mjukt?"* Quokkan viskar: det ska börja på Q. Kritan ritar fel, en ko. *"Ku? Ko?"* Kon lägger sig och myser (*"Kon vill också vila!"*), men *"Ko låter nästan som Q, men ko börjar på K."* Hej då, kon. Kritan ritar en quilt, ett lapptäcke i många färger, som fladdrar ner och lägger sig på golvet. Quokkan sätter sig: *"Mjukt!"* Sedan tittar en grön tofs in vid kanten. Vem är det? En quetzal! Den kliver in och sätter sig bredvid. *"Plats för två på quilten."*

**Att tänka på:** quokkan är en ny rigg (Flow-bilder, sedan `lk-figur` och Sannas godkännande, som ormen i O), så Q tar längre tid än P. Inget går genom något: kon ligger bredvid quilten, inte på den. Quetzalen flyger inte, den kliver.

**Andra val:**
- **Utan ny rigg: en kort Q-film** (ca 1,5 min, inte recept 3): Q-klossen säger *"Ku!"*, kritan ritar en ko, Q skakar på sig, och Malin visar att Q är ett O med en svans. Snabb, men inga Q-ord.
- **Ord 3 = quiche** i stället för quetzalen: en paj, lätt att rita, men ingen gissning vid kanten och ett ord som är ännu ovanligare för små barn.
- **Hoppa över Q** (och W, X, Y) i serien, eller samla dem i en gemensam film senare.

**Frågor:** 1) Q i recept 3 med quokka, quilt och quetzal, eller den korta Q-filmen? 2) Quokkan blir en ny figur med rigg: okej? 3) Petrolblå, eller en annan färg?

## Slutet och ljudkartan (samma i varje bokstav, 2026-11-22)

> **Uppdaterat 2026-11-30 (F):** slutet nedan är historik. Filmen slutar på danssången: efter sista tonen säger Malin bara *"Hej då! Vi ses!"* och versalen och gemenen hoppar. De tre orden upprepas inte, ingen outromusik. Se *Danssången* i `format/abc-recept-3-kompisen-vill.md`.

> **Uppdaterat 2026-11-24 (E):** bokstaven säger bara sin bokstav i fem toner (`x-glad`, `x-halsar`, `x-ja`, `x-nej`, `x-undrar`, Olivias röst), aldrig ord som *"b, b, boll!"* eller *"Hej!"*. Den tycker till efter varje ord (`x-ja` / `x-nej`) och Malin säger vad den menar; i slutet `x-ja`, och `x-halsar` samtidigt som Malins *"Hej då!"*. Malins frågor nedan (*"Hur låter C i clown?"*) och märkets ord går bort. Se *E:s riktning* i `format/abc-recept-3-kompisen-vill.md`. Tabellerna nedan är historik.

Sanna 2026-11-22: *"now it ends with sounding letter, is a bit random … where should sounding letters be placed in clip, same in every letter."* Förlagan är B (`abc-b-recept-3`).

**Slutet**, efter discot (klossarna står i slutraden):
1. *"Nu är vi klara för i dag."*
2. De tre orden en gång till, i berättelsens ordning (*"Björn!"*, *"Boll!"*, *"Ballong!"*, kompisens och sakernas egna `lang`-repliker): varje kloss hoppar på sitt ord.
3. Bokstavsmärket hoppar från hörnet till mitten ovanför raden, får ögon och mun och säger *"b, b, B!"* en sista gång. Klossarna hoppar med.
4. *"Tack för att du lekte med B!"* medan kompisen vinkar från sin kloss.
5. *"Hej då! Vi ses!"* Alla hoppar en gång, gnistor.
6. Klossarna rullar ut åt höger. Märket glider ner till mitten, lite större, ler och står kvar medan musiken och bilden tonar ut (bokstaven sist).

Inget bokstavsljud efter hej då, och märket pratar inte med i hej då (det är Malins replik).

**Ljudkartan**, bokstavens ljud (*"b, b, B!"*, märket med ögon och mun) på fem fasta ställen och aldrig ovanpå Malin:

| # | Var | Hur |
|---|---|---|
| 1 | Introt, efter *"Bokstaven B."* | stora klossen mitt i bild |
| 2–4 | Efter varje ord, när berömmet (*"Boll börjar också på B!"*) är sagt | märket i hörnet växer lite och säger det en gång (`bLjud()` i `gissning()`) |
| 5 | Slutet, efter de tre orden | märket i mitten ovanför raden (punkt 3 ovan) |

Mellan dem finns minst en replik av Malin, så att ljuden aldrig kommer tätt.

**Malin frågar, bokstaven svarar (C, Sanna gillade riktningen 2026-11-22).** Ljuden kommer aldrig av sig själva: Malin ställer en kort fråga och märket svarar.

| # | Malin | Märket |
|---|---|---|
| 1 | *"Bokstaven C."* → *"Hej, C!"* | *"Hej! C! C!"* (glatt, bokstavsnamnet) |
| 1 | *"Hur låter C?"* | *"c, c, C!"* |
| 1b | bara bokstäver med två ljud: *"Ibland låter C hårt också."* | *"k, k!"* |
| 2 | *"Hur låter C i clown?"* (efter berömmet) | ljudet i ordet + ordet: *"k, k, clown!"* |
| 3 | *"Och i cykel?"* | *"c, c, cykel!"* |
| 4 | ingen fråga (barnet kan mönstret nu) | *"c, c, cirkel!"* |
| 5 | slutet | *"c, c, C!"* som förut |

Ljudet i 2–4 är det ljud bokstaven har **i just det ordet** (clown med k, cykel med s). Bokstavens röst är Louise (`produktion/ljud-original/roster/bokstavsrost/`), samma inställningar. Ett ensamt *"K!"* läses som bokstavsnamnet *kå*: klipp det korta ljudet ur början av en längre rad (`c-kk` ur `c-k-clown`).

## Steg 3: per bokstav (samma steg varje gång)

En session per bokstav (som i feedbackomgångarna), högst två samtidigt så att rösterna och renderingarna inte krockar.

1. **Manus** (Opus): kopiera `abc-e-recept-3/` (den har feedbacken 21–25/11, C:s och E:s riktning: introsamtalet, bokstavens toner, den detaljerade skissen, snabbare teckningar) till `abc-x-recept-3/`, skriv `manus.md` och `malin-x-recept-3.txt` (ca 61 rader, ca 20 nya). Byt bokstavens drag och färg, `SAKER` och `TAL`. Regelkoll: inga djurnamn, inga utdragna ord, *"Vem är det?"* / *"Vad blir det?"*, en v3-tagg per rad, introsamtalet med bokstaven, bokstaven säger bara sin bokstav.
   → **Sanna godkänner replikerna.**
2. **Bilder:** konturer med `kontur-bild.py` för varje sak, ögats plats mätt, kanter mätta (`tunn_kant.py`). Nya Flow-bilder bara om tabellen ovan säger det.
3. **Malins tagning** i ElevenLabs (en tagning, alla rader), delad med `verktyg/dela-tagning.py` och kontrollerad rad för rad.
   → **Fråga Sanna före krediterna.**
4. **Scenen:** delarna 3–6 skrivs nya (`kanner`, `narbild`, `gissning`, `flytta`), delarna 1, 2, 7 och 8 följer med från E. Se receptets *Lärdomar* (skissens ansikte, kontrast i det felritade, `KVISA`/`KNICK`, renderingen). Stillbilder enligt receptets punkt 4.
   Från ABC-b3 (2026-11-22) följer med från B: markskuggorna på golvet, slutet och ljudkartan (ovan), raka klossar i discot och bädden `abc-bad-lang.m4a`. Kör `krock.mjs`.
5. **Förhandsvisning** med `--snabb`, lokalt (020:s `render.mjs`, inte `render-delat.mjs`). Länk till feedbacksidan (`…/feedback/#ep`).
   → **Sanna granskar.**
6. **Slutrendering** i molnet, miniatyr (`miniatyrer`-skillen, färgstrimman), `youtube.md`. Den gamla mappen flyttas till `aldre/` eller tas bort när den nya är godkänd.

## Vad som kostar

- **Malins tagningar:** 4 nya (A–D) à ca 61 rader. Det är den stora kostnaden.
- **Flow:** kanske kon och grisen (Nano Banana, 0 krediter).
- **Musik:** ingen ny, samma tre spår som i dag.
- **Rendering:** molnet för slutfilmerna, ca 4 min film per bokstav.

## Frågor till Sanna innan start

1. ~~C~~: clownen (bestämt 2026-11-21).
2. ~~D~~: dinon knackar på dörren (bestämt 2026-11-21).
3. ~~Publicerade~~: ingen ABC-film ligger ute (Sanna 2026-11-21). Recept 3-filmerna ersätter recept 1-filmerna helt. Recept 1-filmerna publiceras inte.
4. ~~Fler bokstäver~~: alla görs i recept 3 (bestämt 2026-11-21). Kvar: kompisar för J, O, S, T, V, Å–Ö, och vad som görs med Q, W, X, Y.
