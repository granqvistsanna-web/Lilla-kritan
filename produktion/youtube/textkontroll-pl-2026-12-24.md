# Textkontroll polska, 24 december 2026

**Kontrollen är gjord av Claude. Ingen som har polska som modersmål har läst texterna.** Den gäller det tittaren läser (extrakontrollen, punkt 3): miniatyrtext, titel, beskrivning, kapitel och taggar för 28 filmer på Mała Kredka. Kontrollen ändrade inga texter.

**Öppna flaggor: 0 av 23.** Omkontroll av Claude samma dag: 20 är rättade och 3 är kvar med flit. Rättningarna är riktig polska och har inte fört in nya fel.

Grader: **Fel** (måste rättas), **Översatt** (rätt men så säger ingen), **Regel** (bryter mot en regel), **Smak** (tycke). "Osäker" står där Claude inte vet.

## Alla flaggor

| film | rad | grad | nu (första kontrollen) | förslag | betyder | varför | status |
|---|---|---|---|---|---|---|---|
| 091 | deltagandestycket | Fel | Rysowana książeczka pop-up dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Rysowana bajka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, … (resten lika) | Tecknad saga för små barn, ca 1–3 år: korta meningar … | Filmen har ingen bok: repliken om boken saknas i `pl/rost.txt` och kontaktarket till `film/avsnitt-091-en.mp4` visar bara ängen. | rättad |
| 098 | deltagandestycket + tagg | Fel | Rysowana książeczka pop-up dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. Tagg: książeczka pop-up | Rysowana bajka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, … (resten lika) Ta bort taggen. | Tecknad saga för små barn, ca 1–3 år: korta meningar … | Manuset säger "Utan bok", och kontaktarket till den svenska filmen visar ingen bok. | rättad |
| 099 | deltagandestycket + tagg | Fel | Rysowana książeczka pop-up dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. Tagg: książeczka pop-up | Rysowana bajka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, … (resten lika) Ta bort taggen. | Tecknad saga för små barn, ca 1–3 år: korta meningar … | Filmen gjordes om "utan bok", och kontaktarket till den polska filmen visar dinodalen, ingen bok. | rättad |
| 068 | miniatyr | Fel | Sadzimy marchewki | Siejemy marchewkę | Vi sår morötter | Morötter sår man (siać); sadzić är att sätta plantor. Filmen säger "Posiejemy marchewkę?" (rad 07). | rättad |
| 068, 078, 099 | miniatyr, gula märket | Fel | wiosnę, jesień, się liczyć (ę, ń, ę, ć) | Rendera om märket med samma typsnittsfil som stora titeln | (ingen ändring av texten) | Bokstäverna ę, ń och ć i det gula märket ritas i ett annat, smalare typsnitt än resten. Stavningen är rätt. Stora titeln och de andra miniatyrerna är hela. | rättad |
| 104 | berättelsen, stycke 2 | Fel | Zgadnij, jakie zwierzątka zobaczy miś, i rób to samo co one: wyciągnij szyję, ziewnij i klaszcz w łapki. | Zgadnij, jakie zwierzątka zobaczy miś, i rób to samo co on: wyciągnij szyję, ziewnij i klaśnij w łapki. | Gissa vilka djur nallen får se, och gör som nallen: sträck på halsen, gäspa och klappa händerna. | "co one" är djuren, men i filmen är det nallen som sträcker på halsen och klappar (rad 08, 32); zebran springer. "klaszcz" har dessutom annan aspekt än de två andra verben. | rättad |
| 091 | [rad 36] | Fel | Jeden, dwa, trzy, cztery maszyny | Cztery maszyny: jeden, dwa, trzy, cztery! | Fyra maskiner: ett, två, tre, fyra! | Maszyna är femininum: ihop med ordet heter det jedna, dwie. Som ren räkning, som i filmen, är jeden, dwa rätt. | rättad |
| Dinoland 1 | berättelsen, stycke 2 | Fel | A co się stanie, kiedy mały dinozaurek też chce spróbować? | A co się stanie, kiedy mały dinozaurek też będzie chciał spróbować? | Och vad händer när den lilla dinon också vill smaka? | Efter "co się stanie" (futurum) ska bisatsen också stå i futurum. | rättad |
| 060 | ljudkrediten | Fel | Plastic ball rolling 2 – giddster (freesound.org), CC BY 4.0. | Plastic ball rolling 2 – giddster (freesound.org), CC BY. | (licensen utan versionsnummer) | Ljudlistan (`assets/ljud/effekter/README.md`), den svenska, engelska och tyska 060-texten och de polska 098 och 099 skriver bara CC BY. 4.0 har inget stöd i filerna. Osäker på vilken version som gäller. | rättad |
| 099 | berättelsen | Översatt | W gniazdku jajko zaczyna się ruszać i już niedługo za dinozaurkiem idzie pięć małych dinozaurów. | W gniazdku jajko zaczyna się ruszać i po chwili za dinozaurkiem idzie pięć małych dinozaurów. | I boet börjar ägget röra sig, och strax går fem små dinosaurier efter dinon. | "już niedługo" pekar framåt och skaver mot presens "idzie"; ordagrant av "snart". | rättad |
| 104, 106 | sista berättelseraden | Översatt | Mała podróż dla małych dzieci: zwierzątka do poznania i dużo zgadywania. | Krótka wycieczka dla maluchów: poznajemy zwierzątka i dużo zgadujemy. | En kort utflykt för småbarn: vi lär känna djur och gissar mycket. | Ordagrant av "en liten resa … djur att lära sig". Filmerna säger själva "wycieczka". | rättad |
| Dinoland 1 | berättelsen, stycke 1 | Översatt | I jeszcze ogromny! | A potem ogromny! | Och sedan en jättestor! | Meningen hänger i luften. Filmen säger "A teraz ogromny kamień!" (rad p02). | rättad |
| Dinoland 1 | berättelsen, stycke 3 | Översatt | Mała historia dla małych dzieci: próbujemy jeszcze raz, pomagamy sobie i dzielimy się. | Krótka bajka dla małych dzieci o tym, jak próbować jeszcze raz, pomagać sobie i dzielić się. | En kort saga för små barn om att försöka igen, hjälpas åt och dela med sig. | "Mała historia" är ordagrant av "en liten berättelse". | rättad |
| Dinoland 1 | serieraden | Översatt | Dinoland to nowa seria kanału Mała Kredka: dinozaury, kredka i małe przygody. | Dinoland to nowa seria na kanale Mała Kredka: dinozaury, kredka i małe przygody. | Dinoland är en ny serie på kanalen Mała Kredka: dinosaurier, kritan och små äventyr. | Man säger "seria na kanale". | rättad |
| 068 | berättelsen | Regel | Kopiemy: jedna, dwie, trzy dziurki. | Kopiemy: jeden, dwa, trzy dołki. | Vi gräver: en, två, tre gropar. | Filmen säger dołek, dołki (rad 48–50). Samma ord ska användas. | rättad |
| 068 | [rad 47] | Regel | Łopatka! Kopiemy trzy dziurki | Łopatka! Kopiemy trzy dołki | En spade! Vi gräver tre gropar | Samma sak. | rättad |
| 067 | berättelsen | Regel | Kredka rysuje źdźbło trawy. | Kredka rysuje długą trawkę. | Kritan ritar ett långt grässtrå. | Filmen säger "Długa trawka!" (rad 38), och ordlistan har trawka. | rättad |
| Dinoland 1 | titel | Regel | Bajka o dinozaurach 🦕🍒 Dinozaur chce owoce \| Dinoland 1 \| Mała Kredka | Bajka o dinozaurach 🦕🍒 Dinozaur chce owoce \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om dinosaurier, Dinosaurien vill ha frukt \| Lugna sagor för småbarn \| Mała Kredka | Mönstrets mittdel saknas. Med båda delarna blir titeln 99 tecken, 101 om emojin räknas dubbelt, så en får väljas. Osäker: serienamnet kan vara ett medvetet val. | rättad: … \| Dinoland 1 \| Spokojne bajki \| Mała Kredka (86 tecken) |
| 056, 093 | titel | Regel | Bajka do snu … / Bajka na dobranoc … | Behåll | Saga före sömnen / Godnattsaga | Formellt avsteg från "Bajka o X", och filmerna hör inte till de undantag som räknas upp. Osäker: båda är vanlig, riktig polska. | kvar med flit |

### Smak

| film | rad | grad | nu (första kontrollen) | förslag | betyder | varför | status |
|---|---|---|---|---|---|---|---|
| 092 | berättelsen | Smak | Jakiego będzie koloru? | Jakiego koloru będzie? | Vilken färg blir det? | Filmens ordföljd är "Jakiego koloru będzie …?". | rättad |
| 103 | miniatyr, gula märket | Smak | Poznaj 10 czasowników | Poznaj 10 słówek | Lär dig 10 ord | Czasownik (verb) är en skolterm. Rätt i sak, och svenskan säger också "10 verb". | kvar med flit |
| Dinoland 1 | titel, miniatyr | Smak | Dinozaur chce owoce | Dinozaur ma ochotę na owoce | Dinosaurien är sugen på frukt | Osäker: "chce owoce" går att säga; genitiv "chce owoców" förekommer också. Filmen säger "Masz ochotę na owoce". | kvar med flit |
| 046, Dinoland 1 | berättelsen, [rad n13] | Smak | obaj dostają naklejki / Obaj na samej górze! | oba zwierzątka dostają naklejki / Oba dinozaury na samej górze! | båda djuren får klistermärken / båda dinosaurierna högst upp | Osäker: "obaj" är strikt för män och pojkar, men vanligt om förmänskligade sagodjur. | rättad |

## Kontrollerat i alla 28 filer

- **Maskinellt:** titlarna är högst 100 tecken och taggarna högst 500. Alla kapitel börjar på 0:00, alla mätta tider stiger med minst 10 s, och alla `[rad NN]` finns i `pl/rost.txt`. Prenumerera-raden står sist före hashtaggarna. Ingen "·", inget "bez reklam", inget "niemowlęta" eller "bobasy", inget "Krecik".
- **Läst:** inga egna djurnamn och inga kända serier eller figurer.
- **Kapitelordningen** följer replikerna och de svenska kapitlen. I 091 kommer `[rad 25]` före `[rad 23]`, och det är rätt: raden om den tunga rutschkanan ligger efter kranen i filmens raddata.
- **Miniatyrerna:** alla 25 på arket har samma ord som i filerna, även efter rättningen, och rätt polska tecken. Typsnittet i det gula märket i 068, 078 och 099 är omritat, och ę, ń och ć ser nu ut som resten.

## Att veta

- **068, mullvaden:** avgjort av Sanna 24/12: *kret* används både i beskrivningen och i repliken. Manuset är ändrat, rösten tas om den 28 december.
- **`[rad NN]` pekar ofta på första repliken i ett block,** medan kapiteltexten sägs en till fem rader senare (till exempel 078 `[rad 08]` och 092 `[rad 20]`). Det är samma mönster i ungefär 40 kapitel och inget är flaggat, men sätt tiden där blocket börjar i bild.
- **Kapiteltiderna** är inte avlyssnade här. Kapitlen med `[rad NN]` måste kontrolleras mot 10 s när filmerna är klara. Raderna 22 och 23 i 068 och 36 och 37 i 067 ligger intill varandra.
- **Inte läst i sin helhet:** långa rader i `manus.md` för 091, 092, 098 och 106 (mest statusrader) är lästa till de första 600–900 tecknen. I de svenska YouTube-texterna för de 16 äldre filmerna är titel, beskrivning och kapitel lästa, inte taggarna.

## Film för film

Prenumerera-raden, hashtaggarna och raden *Mała Kredka: rysowane bajki dla małych dzieci. Jedna rzecz naraz i dużo powtórzeń.* (tecknade sagor för små barn, en sak i taget och mycket upprepning) är lika i alla filer och OK. De står inte i tabellerna. Taggarna är OK där inget annat står bland flaggorna.

### 046 Króliczek u pani doktor

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Króliczek / u pani / doktor | Kaninen / hos / doktorn | OK |
| Titel | Bajka o wizycie u lekarza 🐰🩺 Króliczek u pani doktor \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om ett läkarbesök, Kaninen hos doktorn \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Dziś króliczek jest u pani doktor. | I dag är kaninen hos doktorn. | OK |
| Text | Oj, oj, trochę się wstydzi. | Oj, oj, den är lite blyg. | OK |
| Text | Wtedy kredka rysuje pluszowego lamparcika. | Då ritar kritan en gosedjursleopard. | OK |
| Text | Proszę, króliczku! | Varsågod, kaninen! | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | Lamparcik jest z nim i od razu jest lepiej. | Leoparden är med den och genast känns det bättre. | OK |
| Text | Hop, wskakujemy na leżankę! | Hopp, vi hoppar upp på britsen! | OK |
| Text | Pani doktor ma stetoskop. | Doktorn har ett stetoskop. | OK |
| Text | Najpierw słucha brzuszka lamparcika, a potem króliczka: bum, bum! | Först lyssnar hon på leopardens mage och sedan på kaninens: dunk, dunk! | OK |
| Text | Och, zimny ten stetoskop! | Åh, vad kallt stetoskopet är! | OK |
| Text | I łaskocze! | Och det kittlas! | OK |
| Text | Potem zagląda z lampką do uszek i do buzi. | Sedan tittar hon med en lampa i öronen och i munnen. | OK |
| Text | Buzia szeroko… aaa! | Munnen på vid gavel … aaa! | OK |
| Text | A gdzie jest lamparcik? | Men var är leoparden? | OK |
| Text | Pomożesz króliczkowi go znaleźć? | Hjälper du kaninen att hitta den? | OK |
| Text | Na koniec oba zwierzątka dostają naklejki. | Till sist får båda djuren klistermärken. | OK (rättad) |
| Text | Dziękujemy, pani doktor! | Tack, doktorn! | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–4 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–4 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: gdzie jest twój brzuszek? | Att leka tillsammans: var är din mage? | OK |
| Text | Gdzie są twoje uszka? | Var är dina öron? | OK |
| Text | Otworzysz buzię tak jak króliczek? | Öppnar du munnen som kaninen? | OK |
| Text | To też dobre przygotowanie do wizyty u pediatry albo do bilansu. | Det är också en bra förberedelse för besöket hos barnläkaren eller hälsokontrollen. | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:27 | Cześć, króliczku! Dzień dobry, pani doktor! | Hej, kaninen! God dag, doktorn! | OK |
| 0:45 | Króliczek trochę się wstydzi | Kaninen är lite blyg | OK |
| 1:03 | Kredka rysuje lamparcika | Kritan ritar leoparden | OK |
| 1:33 | Hop na leżankę! | Hopp upp på britsen! | OK |
| 1:50 | Słuchamy, słuchamy… bum, bum! | Vi lyssnar, vi lyssnar … dunk, dunk! | OK |
| 2:04 | Zimny stetoskop. I łaskocze! | Kallt stetoskop. Och det kittlas! | OK |
| 2:23 | Gdzie jest twój brzuszek? Gdzie są uszka? | Var är din mage? Var är öronen? | OK |
| 2:42 | Lampka: zaglądamy do uszek | Lampan: vi tittar i öronen | OK |
| 3:06 | Ojej! Uszko opadło | Oj! Örat föll ner | OK |
| 3:20 | Buzia szeroko… aaa! | Munnen på vid gavel … aaa! | OK |
| 3:55 | Gdzie jest lamparcik? | Var är leoparden? | OK |
| 4:28 | Kredka rysuje gwiazdkę | Kritan ritar en stjärna | OK |
| 4:59 | Dziękujemy, pani doktor! Pa, pa! | Tack, doktorn! Hej då! | OK |

### 078 Lisek i parasol

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Poznaj jesień / Lisek i parasol | Lär känna hösten / Räven och paraplyet | OK (rättad, märket omritat) |
| Titel | Bajka o deszczu 🦊☔ Lisek i parasol \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om regnet, Räven och paraplyet \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Książeczka się otwiera, a w niej jest jesień! | Boken öppnas, och i den är det höst! | OK |
| Text | Lisek idzie na spacer. | Räven går på promenad. | OK |
| Text | Kap, kap, kap… | Dropp, dropp, dropp … | OK |
| Text | Pada deszczyk i uszka są całe mokre! | Det regnar och öronen är alldeles blöta! | OK |
| Text | Kredka rysuje coś okrągłego, jak mały daszek: parasol! | Kritan ritar något runt, som ett litet tak: ett paraply! | OK |
| Text | Potem idzie listek na nóżkach. | Sedan kommer ett löv på ben. | OK |
| Text | Kto jest pod listkiem? | Vem är under lövet? | OK |
| Text | Mała myszka! | En liten mus! | OK |
| Text | Czy zmieści się pod parasolem? | Får den plats under paraplyet? | OK |
| Text | Chodź, chodź! | Kom, kom! | OK |
| Text | A potem przychodzi jeżyk, też cały mokry. | Och sedan kommer igelkotten, också alldeles blöt. | OK |
| Text | Oj, kolce kłują! | Oj, taggarna sticks! | OK |
| Text | A ogonek liska się nie mieści. | Och rävens svans får inte plats. | OK |
| Text | Wtedy kredka rysuje coś wielkiego: domek z liści! | Då ritar kritan något jättestort: en koja av löv! | OK |
| Text | Teraz mieszczą się wszyscy. | Nu får alla plats. | OK |
| Text | Kap, kap na daszek, a potem robi się cicho. | Dropp, dropp på taket, och sedan blir det tyst. | OK |
| Text | Deszczyk przestał padać, świeci słoneczko, a w górze jest tęcza! | Regnet har slutat, solen skiner och däruppe är en regnbåge! | OK |
| Text | Rysowana książeczka pop-up dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad popup-bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co tak kapie? | Att leka tillsammans: vad är det som droppar? | OK |
| Text | Co rysuje kredka? | Vad ritar kritan? | OK |
| Text | Kto jest pod listkiem? | Vem är under lövet? | OK |
| Text | Liczymy przyjaciół w domku: jeden, dwa, trzy. | Vi räknar vännerna i kojan: ett, två, tre. | OK |
| Text | I nazywamy kolory tęczy: czerwony, żółty, zielony i niebieski. | Och vi säger regnbågens färger: röd, gul, grön och blå. | OK |
| 0:00 | Książeczka! W książeczce jest jesień | En bok! I boken är det höst | OK |
| [rad 04] | Cześć, lisku! | Hej, räven! | OK |
| [rad 06] | Kap, kap! Pada deszczyk | Dropp, dropp! Det regnar | OK |
| [rad 08] | Oj, uszka całe mokre | Oj, öronen är alldeles blöta | OK |
| [rad 10] | Kredka rysuje parasol | Kritan ritar ett paraply | OK |
| [rad 13] | Kap, kap na parasol | Dropp, dropp på paraplyet | OK |
| [rad 15a] | Listek na nóżkach! | Ett löv på ben! | OK |
| [rad 17] | Cześć, myszko! | Hej, musen! | OK |
| [rad 22b] | Cześć, jeżyku! | Hej, igelkotten! | OK |
| [rad 27a] | Oj! Kolce kłują | Oj! Taggarna sticks | OK |
| [rad 30] | Ogonek się nie mieści | Svansen får inte plats | OK |
| [rad 33] | Kredka rysuje domek z liści | Kritan ritar en koja av löv | OK |
| [rad 36] | Wchodzimy do domku | Vi går in i kojan | OK |
| [rad 41] | Jeden, dwa, trzy: troje przyjaciół | Ett, två, tre: tre vänner | OK |
| [rad 43] | Kap, kap na daszek, a potem cicho | Dropp, dropp på taket, och sedan tyst | OK |
| [rad 45] | Deszczyk przestał padać | Regnet har slutat | OK |
| [rad 47a] | Tęcza: czerwony, żółty, zielony i niebieski | Regnbåge: röd, gul, grön och blå | OK |
| [rad 53] | Pa, pa, lisku! Do zobaczenia! | Hej då, räven! Vi ses! | OK |

### 090 Lamparcik sprząta stajnię

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Na wsi / Sprzątamy stajnię | På landet / Vi städar stallet | OK |
| Titel | Bajka o stajni 🐆🚜 Lamparcik sprząta stajnię \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om stallet, Leoparden städar stallet \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Książeczka się otwiera, a w niej stoi stajnia. | Boken öppnas, och i den står ett stall. | OK |
| Text | Słyszysz? | Hör du? | OK |
| Text | Kto tam jest? | Vem är där? | OK |
| Text | Konik i osiołek! | Hästen och åsnan! | OK |
| Text | Brum, brum, jedzie lamparcik na traktorze. | Brum, brum, leoparden kommer på traktorn. | OK |
| Text | Ojej, to sianko jest już stare! | Oj, höet är gammalt! | OK |
| Text | Lamparcik chce posprzątać stajnię, ale czym podniesiemy tyle siana? | Leoparden vill städa stallet, men med vad lyfter vi så mycket hö? | OK |
| Text | Kredka rysuje coś z długimi ząbkami: widły! | Kritan ritar något med långa pinnar (tänder): en högaffel! | OK |
| Text | Podnosimy… i hop, na przyczepę! | Vi lyfter … och hopp, upp på släpet! | OK |
| Text | Ups, konik zrobił kupkę! | Hoppsan, hästen bajsade! | OK |
| Text | Kupka też na przyczepę. | Bajset också upp på släpet. | OK |
| Text | Stajnia jest już czysta, ale konik i osiołek są głodne. | Stallet är rent nu, men hästen och åsnan är hungriga. | OK |
| Text | Wtedy kredka rysuje coś dużego i kwadratowego. | Då ritar kritan något stort och fyrkantigt. | OK |
| Text | Rysowana książeczka pop-up dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad popup-bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: kto jest w stajni? | Att leka tillsammans: vem är i stallet? | OK |
| Text | Co rysuje kredka? | Vad ritar kritan? | OK |
| Text | I mówimy razem: podnosimy… i hop, na przyczepę! | Och vi säger tillsammans: vi lyfter … och hopp, upp på släpet! | OK |
| 0:00 | Książeczka! Zobacz, stajnia | En bok! Titta, ett stall | OK |
| 0:14 | Konik i osiołek | Hästen och åsnan | OK |
| 0:26 | Brum, brum! Lamparcik na traktorze | Brum, brum! Leoparden på traktorn | OK |
| 0:53 | Kredka rysuje coś z długimi ząbkami | Kritan ritar något med långa pinnar (tänder) | OK |
| 1:09 | Podnosimy… i hop, na przyczepę! | Vi lyfter … och hopp, upp på släpet! | OK |
| 1:23 | Osiołek zjada stare sianko | Åsnan äter upp det gamla höet | OK |
| 1:46 | Ups! Konik zrobił kupkę | Hoppsan! Hästen bajsade | OK |
| 2:07 | Stajnia jest czysta! Co teraz rysuje kredka? | Stallet är rent! Vad ritar kritan nu? | OK |
| 2:34 | Sianko dla konika, sianko dla osiołka | Hö till hästen, hö till åsnan | OK |
| 2:47 | Och, jak fajnie było w stajni! | Åh, vad roligt det var i stallet! | OK |
| 3:02 | Pa, pa, lamparciku! Do zobaczenia! | Hej då, leoparden! Vi ses! | OK |

### 091 Piesek buduje plac zabaw

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | (finns inte än) | – | – |
| Titel | Bajka o koparce 🐶🏗️ Piesek buduje plac zabaw \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om grävskopan, Hunden bygger en lekplats \| Lugna sagor för småbarn \| Mała Kredka | OK (emojin bytt) |
| Text | Jaka duża zielona łąka! | Vilken stor grön äng! | OK |
| Text | Piesek chce zbudować plac zabaw, z piaskownicą i zjeżdżalnią. | Hunden vill bygga en lekplats, med sandlåda och rutschkana. | OK |
| Text | Ale jak taki mały piesek to wszystko zbuduje? | Men hur ska en så liten hund bygga allt det? | OK |
| Text | Kredka rysuje telefon. | Kritan ritar en telefon. | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | Słyszysz? | Hör du? | OK |
| Text | Kto ma taką wielką łyżkę? | Vem har en så stor skopa? | OK |
| Text | Koparka! | Grävskopan! | OK |
| Text | Koparka kopie duży dół. | Grävskopan gräver en stor grop. | OK |
| Text | Wózek widłowy kładzie ramę dookoła dołu. | Gaffeltrucken lägger ramen runt gropen. | OK |
| Text | Pip, pip, wywrotka wiezie piasek. | Pip, pip, lastbilen (tippbilen) kommer med sand. | OK |
| Text | A ciężka zjeżdżalnia? | Och den tunga rutschkanan? | OK |
| Text | Podnosi ją dźwig! | Den lyfter kranen! | OK |
| Text | Hura, plac zabaw gotowy i piesek może zjechać. | Hurra, lekplatsen är klar och hunden kan åka. | OK |
| Text | Rysowana bajka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad saga för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK (rättad) |
| Text | Do wspólnej zabawy: jaka maszyna nadjeżdża? | Att leka tillsammans: vilken maskin kommer? | OK |
| Text | Kto ma wielką łyżkę, kto długie widły, a kto hak? | Vem har en stor skopa, vem långa gafflar och vem en krok? | OK |
| Text | I liczymy maszyny: jeden, dwa, trzy, cztery! | Och vi räknar maskinerna: ett, två, tre, fyra! | OK |
| 0:00 | Zobacz! Jaka duża zielona łąka | Titta! Vilken stor grön äng | OK |
| [rad 04] | Chcesz coś zbudować, piesku? | Vill du bygga något, hunden? | OK |
| [rad 06] | Plac zabaw! Z piaskownicą i zjeżdżalnią | En lekplats! Med sandlåda och rutschkana | OK |
| [rad t1] | Kredka rysuje telefon | Kritan ritar en telefon | OK |
| [rad 09] | Kto ma taką wielką łyżkę? | Vem har en så stor skopa? | OK |
| [rad g2] | Kto ma takie długie widły? | Vem har så långa gafflar? | OK |
| [rad 16] | Kto robi pip, pip? | Vem låter pip, pip? | OK |
| [rad 18] | Wywrotka wiezie piasek | Lastbilen (tippbilen) kommer med sand | OK |
| [rad 25] | Kto ma długie ramię i hak? | Vem har en lång arm och en krok? | OK |
| [rad 23] | Jaka ciężka zjeżdżalnia! | Vilken tung rutschkana! | OK |
| [rad 32] | Plac zabaw gotowy! | Lekplatsen är klar! | OK |
| [rad 36] | Cztery maszyny: jeden, dwa, trzy, cztery! | Fyra maskiner: ett, två, tre, fyra! | OK (rättad) |
| [rad 40] | Pa, pa, piesku! Do zobaczenia! | Hej då, hunden! Vi ses! | OK |

### 092 Nauka kolorów

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | (finns inte än) | – | – |
| Titel | Nauka kolorów 🍎🍌 Jakiego koloru jest jabłko? \| Spokojne bajki dla maluchów \| Mała Kredka | Lär dig färgerna, Vilken färg har äpplet? \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Króliczek robi piknik, ale koszyk jest pusty! | Kaninen ska ha picknick, men korgen är tom! | OK |
| Text | Kredko, pomożesz? | Kritan, hjälper du till? | OK |
| Text | Kredka rysuje jabłko. | Kritan ritar ett äpple. | OK |
| Text | Jakiego koloru będzie? | Vilken färg blir det? | OK (rättad) |
| Text | Czerwone! | Rött! | OK |
| Text | Potem rysuje banana. | Sedan ritar den en banan. | OK |
| Text | Och, niebieski banan? | Åh, en blå banan? | OK |
| Text | Nie, banany są żółte! | Nej, bananer är gula! | OK |
| Text | Hop, jest i zielona żabka. | Hopp, där är grodan också, grön. | OK |
| Text | Jest pomarańczowa marchewka, są niebieskie jagódki, różowe lody, fioletowe winogrona, brązowy miś i białe jajko. | Där är en orange morot, där är blåbär, rosa glass, lila druvor, en brun nalle och ett vitt ägg. | OK |
| Text | A na koniec kredka rysuje wielki łuk przez całą ścianę, we wszystkich kolorach: tęczę! | Och till sist ritar kritan en jättestor båge över hela väggen, i alla färger: en regnbåge! | OK |
| Text | Rysowany film do nauki kolorów dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas na zgadywanie. | Tecknad film för att lära sig färger, för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att gissa. | OK |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Jakiego to będzie koloru? | Vilken färg blir det? | OK |
| Text | Czerwony, żółty, zielony, pomarańczowy, niebieski, różowy, fioletowy, brązowy i biały. | Röd, gul, grön, orange, blå, rosa, lila, brun och vit. | OK |
| 0:00 | Cześć, króliczku! Koszyk jest pusty | Hej, kaninen! Korgen är tom | OK |
| [rad 06] | Co to będzie? Jabłko! | Vad blir det? Ett äpple! | OK |
| [rad 08] | Czerwone jabłko | Rött äpple | OK |
| [rad 13] | Niebieski banan? | En blå banan? | OK |
| [rad 17] | Żółty banan | Gul banan | OK |
| [rad 20] | Czy to piłka? | Är det en boll? | OK |
| [rad 24] | Zielona żabka | Grön groda | OK |
| [rad 29] | Pomarańczowa marchewka | Orange morot | OK |
| [rad 34] | Niebieskie jagódki | Blå bär (blåbär) | OK |
| [rad 38] | Różowe lody | Rosa glass | OK |
| [rad 43] | Fioletowe winogrona | Lila druvor | OK |
| [rad 47] | Brązowy miś | Brun nalle | OK |
| [rad 53] | Białe jajko | Vitt ägg | OK |
| [rad 57] | Pora na piknik! | Dags för picknick! | OK |
| [rad 67] | Wszystkie kolory: tęcza! | Alla färger: en regnbåge! | OK |
| [rad 74] | Pa, pa, króliczku! Do zobaczenia! | Hej då, kaninen! Vi ses! | OK |

### 093 Dobranoc, farmo

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Dobranoc, / farmo! | God natt, / gården! | OK |
| Titel | Bajka na dobranoc 🌙🐮 Dobranoc, farmo \| Spokojne bajki dla maluchów \| Mała Kredka | Godnattsaga, God natt, gården \| Lugna sagor för småbarn \| Mała Kredka | Flagga: Regel, kvar med flit |
| Text | Nad farmą zachodzi słoneczko i wszyscy idą spać. | Solen går ner över gården och alla ska sova. | OK |
| Text | Kredka pomoże nam powiedzieć dobranoc. | Kritan hjälper oss att säga god natt. | OK |
| Text | Traktor wraca do domu, a silnik cichnie. | Traktorn kör hem och motorn tystnar. | OK |
| Text | Krówka ziewa i kładzie się na słomie. | Kon gäspar och lägger sig i halmen. | OK |
| Text | Świnka zwija się w kłębuszek jak mała piłeczka, baranek chce spać przy krówce, a kurczaczki chowają się mamie pod skrzydełko. | Grisen rullar ihop sig som en liten boll, lammet vill sova hos kon och kycklingarna gömmer sig under mammas vinge. | OK |
| Text | Jak cieplutko! | Så varmt och gott! | OK |
| Text | Została już tylko stodoła, a na niebie świeci osiem gwiazdek. | Bara ladan är kvar, och på himlen lyser åtta stjärnor. | OK |
| Text | Dobranoc, farmo. | God natt, gården. | OK |
| Text | Słodkich snów. | Sov gott (söta drömmar). | OK |
| Text | Krótka rysowana bajka na dobranoc dla małych dzieci w wieku około 1–3 lat, do wspólnego oglądania przed snem. | Kort tecknad godnattsaga för små barn i åldern ca 1–3 år, att titta på tillsammans före läggdags. | OK |
| Text | Do wspólnej zabawy: mówimy dobranoc zwierzątkom, jednemu po drugim, ziewamy z barankiem i liczymy gwiazdki. | Att leka tillsammans: vi säger god natt till djuren, ett efter ett, gäspar med lammet och räknar stjärnorna. | OK |
| 0:00 | Słoneczko zachodzi nad farmą | Solen går ner över gården | OK |
| [rad 05] | Traktor wraca do domu | Traktorn kör hem | OK |
| [rad 10] | Dobranoc, krówko | God natt, kon | OK |
| [rad 14] | Dobranoc, świnko | God natt, grisen | OK |
| [rad 17] | Dobranoc, baranku | God natt, lammet | OK |
| [rad 41] | Dobranoc, kurko i kurczaczki | God natt, hönan och kycklingarna | OK |
| [rad 21] | Dobranoc, stodoło | God natt, ladan | OK |
| [rad 24] | Osiem gwiazdek | Åtta stjärnor | OK |
| [rad 27] | Cała farma już śpi | Hela gården sover nu | OK |

### 098 Traktor pomaga konikowi

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | (finns inte än) | – | – |
| Titel | Bajka o traktorze 🚜🐴 Traktor pomaga konikowi \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om traktorn, Traktorn hjälper hästen \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Zobacz, jaka ładna dróżka na wsi! | Titta, vilken fin liten väg på landet! | OK |
| Text | Konik ciągnie cały wóz jabłek. | Hästen drar en hel vagn med äpplen. | OK |
| Text | Ojej, koło utknęło w błocie! | Oj, hjulet fastnade i leran! | OK |
| Text | Konik ciągnie i ciągnie, ale wóz ani drgnie. | Hästen drar och drar, men vagnen rubbas inte. | OK |
| Text | Słyszysz? | Hör du? | OK |
| Text | Kto tak robi: pyr, pyr, pyr? | Vem låter så: puff, puff, puff? | OK |
| Text | Traktor! | Traktorn! | OK |
| Text | I króliczek! | Och kaninen! | OK |
| Text | Bierzemy linę! | Vi tar repet! | OK |
| Text | Ciągniemy, ciągniemy… udało się! | Vi drar, vi drar … det gick! | OK |
| Text | Och, króliczek ma błoto na nosku! | Åh, kaninen har lera på nosen! | OK |
| Text | Ups, spadło jabłko! | Hoppsan, ett äpple ramlade ner! | OK |
| Text | Gdzie się potoczyło? | Vart rullade det? | OK |
| Text | A potem wszyscy wracają do stajni. | Och sedan åker alla tillbaka till stallet. | OK |
| Text | Rysowana bajka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad saga för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK (rättad) |
| Text | Do wspólnej zabawy: kto robi pyr, pyr, pyr? | Att leka tillsammans: vem låter puff, puff, puff? | OK |
| Text | Gdzie jest jabłko? | Var är äpplet? | OK |
| Text | I ciągniemy razem: ciągniemy, ciągniemy! | Och vi drar tillsammans: vi drar, vi drar! | OK |
| 0:00 | Ładna dróżka na wsi | En fin liten väg på landet | OK |
| [rad 03] | Cześć, koniku! | Hej, hästen! | OK |
| [rad 05] | Koło utknęło w błocie | Hjulet fastnade i leran | OK |
| [rad 08] | Kto tak robi: pyr, pyr, pyr? | Vem låter så: puff, puff, puff? | OK |
| [rad 10] | Traktor! I króliczek | Traktorn! Och kaninen | OK |
| [rad 13] | Bierzemy linę! | Vi tar repet! | OK |
| [rad 16] | Ciągniemy, ciągniemy… udało się! | Vi drar, vi drar … det gick! | OK |
| [rad 18] | Błoto na nosku! | Lera på nosen! | OK |
| [rad 04b] | Gdzie jest jabłko? | Var är äpplet? | OK |
| [rad 22] | Dziękujemy, traktorku! | Tack, traktorn! | OK |
| [rad 27] | Pa, pa, króliczku! Do zobaczenia! | Hej då, kaninen! Vi ses! | OK |

### 099 Dinozaur i jajko

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Uczymy się liczyć / Dinozaur i jajko | Vi lär oss räkna / Dinosaurien och ägget | OK (rättad, märket omritat) |
| Titel | Bajka o dinozaurach 🦕🥚 Dinozaur i jajko \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om dinosaurier, Dinosaurien och ägget \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Kredka rysuje coś okrągłego. | Kritan ritar något runt. | OK |
| Text | Jajko! | Ett ägg! | OK |
| Text | Wielkie jajko w kropki! | Ett jättestort prickigt ägg! | OK |
| Text | Fioletowy dinozaurek chce pomóc jajku wrócić do domu, ale gniazdko jest po drugiej stronie jeziora. | Den lila dinon vill hjälpa ägget hem, men boet ligger på andra sidan sjön. | OK |
| Text | Czy dinozaurek umie pływać? | Kan dinon simma? | OK |
| Text | Nie. | Nej. | OK |
| Text | Czy skoczy tak daleko? | Hoppar den så långt? | OK |
| Text | Też nie. | Inte det heller. | OK |
| Text | Wtedy kredka rysuje mostek. | Då ritar kritan en bro. | OK |
| Text | Turlu, turlu, powolutku! | Rulla, rulla, sakta! | OK |
| Text | W gniazdku jajko zaczyna się ruszać i po chwili za dinozaurkiem idzie pięć małych dinozaurów. | I boet börjar ägget röra sig, och strax går fem små dinosaurier efter dinon. | OK (rättad) |
| Text | Są głodne, ale listki rosną wysoko na drzewie. | De är hungriga, men bladen växer högt upp i trädet. | OK |
| Text | Kto sięgnie tak wysoko? | Vem når så högt? | OK |
| Text | Rysowana bajka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad saga för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK (rättad) |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Co jedzą małe dinozaury? | Vad äter små dinosaurier? | OK |
| Text | I liczymy razem: jeden, dwa, trzy, cztery, pięć! | Och vi räknar tillsammans: ett, två, tre, fyra, fem! | OK |
| 0:00 | Wielkie zielone liście i niebieskie jezioro | Stora gröna blad och en blå sjö | OK |
| 0:11 | Kredka rysuje coś okrągłego: jajko! | Kritan ritar något runt: ett ägg! | OK |
| 0:23 | Kto siedzi w krzaczkach? | Vem sitter i buskarna? | OK |
| 0:39 | O nie! Jajko się toczy | Å nej! Ägget rullar | OK |
| 0:55 | Gdzie mieszka jajko? | Var bor ägget? | OK |
| 1:07 | Umiesz pływać, dinozaurku? | Kan du simma, dinon? | OK |
| 1:33 | Kredka rysuje coś długiego | Kritan ritar något långt | OK |
| 1:49 | Turlu, turlu… powolutku | Rulla, rulla … sakta | OK |
| 2:07 | Jajko się rusza! | Ägget rör sig! | OK |
| 2:31 | Ruszają się wszystkie jajka! | Alla äggen rör sig! | OK |
| 2:45 | Liczymy: pięć małych dinozaurów | Vi räknar: fem små dinosaurier | OK |
| 3:03 | Czy dinozaurek to ich mama? | Är dinon deras mamma? | OK |
| 3:14 | Co jedzą małe dinozaury? | Vad äter små dinosaurier? | OK |
| 3:30 | Zielone listki, wysoko na drzewie | Gröna blad, högt upp i trädet | OK |
| 3:52 | Kto idzie? | Vem kommer? | OK |
| 4:12 | Chrup, chrup! Pyszne listki | Knapra, knapra! Goda blad | OK |
| 4:30 | Maluchy ziewają | De små gäspar | OK |
| 4:42 | Pa, pa, dinozaurku! Do zobaczenia! | Hej då, dinon! Vi ses! | OK |

### 103 Co robią zwierzątka?

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Poznaj 10 czasowników / Co robią zwierzątka? | Lär dig 10 verb / Vad gör djuren? | Flagga: Smak, kvar med flit |
| Titel | Pierwsze słowa 🐰🐥 Co robią zwierzątka? \| Spokojne bajki dla maluchów \| Mała Kredka | Första orden, Vad gör djuren? \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Co dzisiaj robią zwierzątka? | Vad gör djuren i dag? | OK |
| Text | Króliczek skacze, kurczaczek macha, a baranek idzie powolutku. | Kaninen hoppar, kycklingen vinkar och lammet går sakta. | OK |
| Text | Potem króliczek biegnie, bardzo szybko! | Sedan springer kaninen, jättefort! | OK |
| Text | Kredka rysuje radio i baranek tańczy z króliczkiem. | Kritan ritar en radio och lammet dansar med kaninen. | OK |
| Text | Kurczaczek zjeżdża na zjeżdżalni, króliczek kopie w piaskownicy, a baranek chowa się za zjeżdżalnią. | Kycklingen åker rutschkana, kaninen gräver i sandlådan och lammet gömmer sig bakom rutschkanan. | OK |
| Text | Rysowany film z pierwszymi słowami dla małych dzieci w wieku około 1–3 lat: jedno słowo naraz, najpierw pytanie, potem słowo i krótkie zdanie. | Tecknad film med de första orden för små barn i åldern ca 1–3 år: ett ord i taget, först frågan, sedan ordet och en kort mening. | OK |
| Text | Dziesięć słów o tym, co robią zwierzątka: skacze, macha, idzie, biegnie, klaszcze, tańczy, zjeżdża, kopie, chowa się i siedzi. | Tio ord om vad djuren gör: hoppar, vinkar, går, springer, klappar, dansar, åker, gräver, gömmer sig och sitter. | OK |
| Text | Na koniec wszystkie słowa jeszcze raz, do powtarzania. | Till sist alla ord en gång till, att säga efter. | OK |
| 0:00 | Książeczka! Co dzisiaj robią zwierzątka? | En bok! Vad gör djuren i dag? | OK |
| 0:12 | Skacze | Hoppar | OK |
| 0:25 | Macha | Vinkar | OK |
| 0:36 | Idzie | Går | OK |
| 0:48 | Biegnie | Springer | OK |
| 1:03 | Klaszcze | Klappar händerna | OK |
| 1:17 | Kredka coś rysuje | Kritan ritar något | OK |
| 1:28 | Tańczy | Dansar | OK |
| 1:41 | Zjeżdża | Åker (kana) | OK |
| 1:56 | Kopie | Gräver | OK |
| 2:09 | Chowa się | Gömmer sig | OK |
| 2:23 | Siedzi | Sitter | OK |
| 2:37 | I jeszcze raz! | Och en gång till! | OK |
| 3:03 | Pa, pa! Do zobaczenia! | Hej då! Vi ses! | OK |

### 104 Autobusem na sawannę

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Autobusem / na sawannę / Poznaj słówka | Med buss / till savannen / Lär dig ord | OK |
| Titel | Zwierzęta dla dzieci 🚌🦁 Autobusem na sawannę \| Spokojne bajki dla maluchów \| Mała Kredka | Djur för barn, Med buss till savannen \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Tut, tut! | Tut, tut! | OK |
| Text | Miś jedzie autobusem na sawannę i patrzy przez okno. | Nallen åker buss till savannen och tittar ut genom fönstret. | OK |
| Text | Oj! | Oj! | OK |
| Text | A kto to? | Och vem är det? | OK |
| Text | Zgadnij, jakie zwierzątka zobaczy miś, i rób to samo co on: wyciągnij szyję, ziewnij i klaśnij w łapki. | Gissa vilka djur nallen får se, och gör som nallen: sträck på halsen, gäspa och klappa händerna. | OK (rättad) |
| Text | Ale uwaga na słonia, bo pryska wodą! | Men se upp för elefanten, för den sprutar vatten! | OK |
| Text | Po drodze autobus robi przerwę. | På vägen tar bussen en paus. | OK |
| Text | Miś pije ciepłe mleczko, a kredka rysuje. | Nallen dricker varm mjölk och kritan ritar. | OK |
| Text | Co to będzie? | Vad blir det? | OK |
| Text | Krótka wycieczka dla maluchów: poznajemy zwierzątka i dużo zgadujemy. | En kort utflykt för småbarn: vi lär känna djur och gissar mycket. | OK (rättad) |
| 0:00 | Autobus jest na sawannie | Bussen är på savannen | OK |
| [rad 05] | Kto je listki? Żyrafa! | Vem äter blad? Giraffen! | OK |
| [rad 11] | Kto tak ziewa? Lew! | Vem gäspar så? Lejonet! | OK |
| [rad 28] | Kto ma paski? Zebra! | Vem har ränder? Zebran! | OK |
| [rad 17a] | Autobus robi przerwę | Bussen tar en paus | OK |
| [rad 17] | Kredka rysuje słoneczko | Kritan ritar solen | OK |
| [rad 21] | Kredka rysuje drzewo | Kritan ritar ett träd | OK |
| [rad 24] | Kredka rysuje wodę | Kritan ritar vatten | OK |
| [rad 35] | Kto pryska wodą? Słoń! | Vem sprutar vatten? Elefanten! | OK |
| [rad 42] | Ale dużo widzieliśmy! | Så mycket vi har sett! | OK |
| [rad 50] | Jesteśmy na miejscu! Dziękujemy, autobusie! | Vi är framme! Tack, bussen! | OK |
| [rad 53] | Pa, pa, sawanno! | Hej då, savannen! | OK |

### 106 Autobusem na biegun północny

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Autobusem / na biegun północny / Poznaj słówka | Med buss / till Nordpolen / Lär dig ord | OK |
| Titel | Zwierzęta dla dzieci 🚌❄️ Autobusem na biegun północny \| Spokojne bajki dla maluchów \| Mała Kredka | Djur för barn, Med buss till Nordpolen \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Tut, tut! | Tut, tut! | OK |
| Text | Miś jedzie autobusem na biegun północny i patrzy przez okno. | Nallen åker buss till Nordpolen och tittar ut genom fönstret. | OK |
| Text | Oj! | Oj! | OK |
| Text | A kto to? | Och vem är det? | OK |
| Text | Foczka ślizga się na brzuszku, biały lisek wskakuje w śnieg, a wieloryb robi fontannę. | Sälen glider på magen, den vita räven hoppar i snön och valen gör en fontän. | OK |
| Text | A kto przykłada nosek do szyby? | Och vem sätter nosen mot rutan? | OK |
| Text | Po drodze autobus robi przerwę. | På vägen tar bussen en paus. | OK |
| Text | Miś pije ciepłe mleczko, a kredka rysuje. | Nallen dricker varm mjölk och kritan ritar. | OK |
| Text | Co to będzie? | Vad blir det? | OK |
| Text | Krótka wycieczka dla maluchów: poznajemy zwierzątka i dużo zgadujemy. | En kort utflykt för småbarn: vi lär känna djur och gissar mycket. | OK (rättad) |
| 0:00 | Autobus jest na biegunie północnym | Bussen är på Nordpolen | OK |
| [rad 05] | Kto ślizga się na brzuszku? Foczka! | Vem glider på magen? Sälen! | OK |
| [rad 11] | Kto wskakuje w śnieg? Biały lisek! | Vem hoppar i snön? Den vita räven! | OK |
| [rad 28] | Kto robi fontannę? Wieloryb! | Vem gör en fontän? Valen! | OK |
| [rad 17a] | Autobus robi przerwę | Bussen tar en paus | OK |
| [rad 17] | Kredka rysuje płatek śniegu | Kritan ritar en snöflinga | OK |
| [rad 21] | Kredka rysuje górę lodową | Kritan ritar ett isberg | OK |
| [rad 24] | Kredka rysuje krę lodową | Kritan ritar ett isflak | OK |
| [rad 35] | Nosek do noska: miś polarny! | Nos mot nos: isbjörnen! | OK |
| [rad 43] | Ale dużo widzieliśmy! | Så mycket vi har sett! | OK |
| [rad 51] | Jesteśmy na miejscu! Dziękujemy, autobusie! | Vi är framme! Tack, bussen! | OK |
| [rad 54] | Pa, pa, biegunie północny! | Hej då, Nordpolen! | OK |

### Dinoland 1 Dinozaur chce owoce

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Dinoland / Dinozaur chce owoce | Dinoland / Dinosaurien vill ha frukt | Flagga: Smak, kvar med flit |
| Titel | Bajka o dinozaurach 🦕🍒 Dinozaur chce owoce \| Dinoland 1 \| Spokojne bajki \| Mała Kredka | Saga om dinosaurier, Dinosaurien vill ha frukt \| Dinoland 1 \| Lugna sagor \| Mała Kredka | OK (rättad) |
| Text | Różowy dinozaur ma ochotę na czerwone owoce, ale wiszą bardzo wysoko! | Den rosa dinon är sugen på de röda frukterna, men de hänger jättehögt! | OK |
| Text | Dinozaur skacze i pcha drzewo główką, ale owoce nie spadają. | Dinon hoppar och puttar på trädet med huvudet, men frukterna ramlar inte ner. | OK |
| Text | Wtedy kredka rysuje kamień. | Då ritar kritan en sten. | OK |
| Text | I jeszcze jeden. | Och en till. | OK |
| Text | A potem ogromny! | Och sedan en jättestor! | OK (rättad) |
| Text | Liczymy kamienie razem: jeden, dwa, trzy! | Vi räknar stenarna tillsammans: ett, två, tre! | OK |
| Text | Czy dinozaur teraz dosięgnie? | Når dinon nu? | OK |
| Text | A co się stanie, kiedy mały dinozaurek też będzie chciał spróbować? | Och vad händer när den lilla dinon också vill smaka? | OK (rättad) |
| Text | Krótka bajka dla małych dzieci o tym, jak próbować jeszcze raz, pomagać sobie i dzielić się. | En kort saga för små barn om att försöka igen, hjälpas åt och dela med sig. | OK (rättad) |
| 0:00 | Zobacz! Czerwone owoce! | Titta! Röda frukter! | OK |
| [rad m04b] | Dinozaur pcha drzewo | Dinon puttar på trädet | OK |
| [rad m05] | Och, ważka! | Åh, en trollslända! | OK |
| [rad m07] | Kredka rysuje kamień | Kritan ritar en sten | OK |
| [rad m11] | Większy kamień i ogromny kamień | En större sten och en jättestor sten | OK |
| [rad m15] | Jeden, dwa, trzy! Mniam, mniam! | Ett, två, tre! Mums, mums! | OK |
| [rad l19] | Mały dinozaurek! | Den lilla dinon! | OK |
| [rad p04] | Dinozaur dzieli się owocami | Dinon delar med sig av frukten | OK |
| [rad n16] | A mały dinozaurek też tak potrafi? | Och kan den lilla dinon också? | OK |
| [rad q01] | Kredka rysuje więcej kamieni | Kritan ritar fler stenar | OK |
| [rad r01] | Liczymy do sześciu | Vi räknar till sex | OK |
| [rad n13] | Oba dinozaury na samej górze! | Båda dinosaurierna högst upp! | OK (rättad) |
| Text | Dinoland to nowa seria na kanale Mała Kredka: dinozaury, kredka i małe przygody. | Dinoland är en ny serie på kanalen Mała Kredka: dinosaurier, kritan och små äventyr. | OK (rättad) |

### 022 Króliczek je śniadanko

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Króliczek / je / śniadanko | Kaninen / äter / frukost | OK |
| Titel | Bajka o śniadaniu 🐰🍌 Króliczek je śniadanko \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om frukosten, Kaninen äter frukost \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Dzień dobry, króliczku! | God morgon (god dag), kaninen! | OK |
| Text | Ojej, burczy ci w brzuszku! | Oj, det kurrar i magen på dig! | OK |
| Text | A stół jest pusty. | Men bordet är tomt. | OK |
| Text | I co teraz? | Vad gör vi nu? | OK |
| Text | Patrz, kredka rysuje banana! | Titta, kritan ritar en banan! | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | Potem rysuje kanapkę i szklankę mleka. | Sedan ritar den en smörgås och ett glas mjölk. | OK |
| Text | Ile pyszności! | Så mycket gott! | OK |
| Text | A gdzie jest króliczek? | Men var är kaninen? | OK |
| Text | A kuku! | Tittut! | OK |
| Text | Najpierw banan: am, mniam! | Först bananen: am, mums! | OK |
| Text | Teraz kanapka: am, mniam! | Nu smörgåsen: am, mums! | OK |
| Text | A mleko? | Och mjölken? | OK |
| Text | Hmm, gdzie się podziała szklanka? | Hm, vart tog glaset vägen? | OK |
| Text | Widzisz ją? | Ser du det? | OK |
| Text | Jest! | Där är det! | OK |
| Text | O, tutaj! | Åh, här! | OK |
| Text | Łyk, łyk, łyk. | Klunk, klunk, klunk. | OK |
| Text | Ha, ha, wąsy z mleka! | Ha, ha, en mjölkmustasch! | OK |
| Text | Mmm, jaki pełniutki brzuszek. | Mm, så full och rund mage. | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: gdzie jest króliczek? | Att leka tillsammans: var är kaninen? | OK |
| Text | Gdzie jest szklanka mleka? | Var är mjölkglaset? | OK |
| Text | Przy każdym kęsie mówimy razem: am, mniam! | Vid varje tugga säger vi tillsammans: am, mums! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:28 | Dzień dobry, króliczku! | God morgon (god dag), kaninen! | OK |
| 0:40 | Stół jest pusty | Bordet är tomt | OK |
| 0:52 | Kredka rysuje banana | Kritan ritar en banan | OK |
| 1:17 | Kanapka i szklanka mleka | Smörgås och ett glas mjölk | OK |
| 1:35 | Ile pyszności! A kuku! | Så mycket gott! Tittut! | OK |
| 1:59 | Banan i kanapka. Am, mniam! | Banan och smörgås. Am, mums! | OK |
| 2:12 | Gdzie się podziała szklanka? | Vart tog glaset vägen? | OK |
| 2:27 | Jest! O, tutaj! | Där är det! Åh, här! | OK |
| 2:39 | Łyk, łyk, łyk. Wąsy z mleka! | Klunk, klunk, klunk. Mjölkmustasch! | OK |
| 3:00 | Pa, pa, króliczku! | Hej då, kaninen! | OK |

### 023 Miś myje łapki

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Miś / myje łapki | Björnen / tvättar tassarna | OK |
| Titel | Bajka o myciu rąk 🐻🧼 Miś myje łapki \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om att tvätta händerna, Björnen tvättar tassarna \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | O, to miś! | Åh, det är björnen! | OK |
| Text | Cześć, misiu! | Hej, björnen! | OK |
| Text | O rety, cały się lepisz! | Oj då, du är alldeles kladdig! | OK |
| Text | Zobacz, miód na podłodze. | Titta, honung på golvet. | OK |
| Text | Umyjemy łapki? | Ska vi tvätta tassarna? | OK |
| Text | Oj, a gdzie się podziały? | Oj, vart tog de vägen? | OK |
| Text | Kredka rysuje mydełko. | Kritan ritar en tvål. | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | Ojej, jakie śliskie! | Oj, så hal! | OK |
| Text | Znowu uciekło! | Den smet iväg igen! | OK |
| Text | Myju, myju, najpierw jedna łapka, potem druga. | Tvätta, tvätta, först den ena tassen, sedan den andra. | OK |
| Text | Ale gdzieś jeszcze został miód. | Men någonstans finns det honung kvar. | OK |
| Text | Widzisz go? | Ser du den? | OK |
| Text | Tu jest, na nosku! | Här är den, på nosen! | OK |
| Text | O, bańki mydlane! | Åh, såpbubblor! | OK |
| Text | Klap, klap, klap, łapki są czyste, tylko mokre. | Klapp, klapp, klapp, tassarna är rena, bara blöta. | OK |
| Text | Kap, kap. | Dropp, dropp. | OK |
| Text | A gdzie jest ręcznik? | Men var är handduken? | OK |
| Text | Kredka znowu rysuje. | Kritan ritar igen. | OK |
| Text | Mmm, jaki mięciutki! | Mm, så mjuk! | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: gdzie jeszcze został miód? | Att leka tillsammans: var finns det honung kvar? | OK |
| Text | Co rysuje kredka? | Vad ritar kritan? | OK |
| Text | Przy myciu mówimy razem: myju, myju! | När vi tvättar säger vi tillsammans: tvätta, tvätta! | OK |
| Text | I klaszczemy: klap, klap, klap! | Och vi klappar: klapp, klapp, klapp! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:19 | To miś! Cześć, misiu! | Det är björnen! Hej, björnen! | OK |
| 0:29 | Cały się lepisz! | Du är alldeles kladdig! | OK |
| 0:42 | Umyjemy łapki? | Ska vi tvätta tassarna? | OK |
| 0:57 | Kredka rysuje mydełko! Dziękujemy, kredko! | Kritan ritar en tvål! Tack, kritan! | OK |
| 1:22 | Jakie śliskie mydełko! | Vilken hal tvål! | OK |
| 1:35 | Teraz zmywamy miód | Nu tvättar vi bort honungen | OK |
| 1:53 | Gdzie jeszcze został miód? | Var finns det honung kvar? | OK |
| 2:08 | Tu jest! Na nosku! | Här är den! På nosen! | OK |
| 2:22 | Bańki mydlane! Ale czyste łapki | Såpbubblor! Så rena tassar | OK |
| 2:35 | Klap, klap, klap! | Klapp, klapp, klapp! | OK |
| 2:51 | Kredka rysuje ręcznik | Kritan ritar en handduk | OK |
| 3:11 | Pa, pa, misiu! | Hej då, björnen! | OK |

### 029 Lamparcik zbiera jabłka

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Lamparcik / zbiera / jabłka | Leoparden / plockar / äpplen | OK |
| Titel | Bajka o jabłkach 🐆🍎 Lamparcik zbiera jabłka \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om äpplen, Leoparden plockar äpplen \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Och, lamparcik! | Åh, leoparden! | OK |
| Text | Cześć, lamparciku! | Hej, leoparden! | OK |
| Text | Zobacz, ile jabłek! | Titta, så många äpplen! | OK |
| Text | Oj, jedno ucieka. | Oj, ett smiter iväg. | OK |
| Text | Ojej, drugie też! | Oj, det andra också! | OK |
| Text | Kredka rysuje koszyk. | Kritan ritar en korg. | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | Ups, jabłko na główce… i do koszyka! | Hoppsan, ett äpple på huvudet … och i korgen! | OK |
| Text | Zbieramy jabłka? | Ska vi plocka äpplen? | OK |
| Text | Och, ale wysoko! | Åh, så högt upp! | OK |
| Text | Kredka znowu rysuje: schodki! | Kritan ritar igen: en pall! | OK |
| Text | Wchodzimy, hop, hop! | Vi kliver upp, hopp, hopp! | OK |
| Text | Najpierw jedno jabłko… pyk! | Först ett äpple … plopp! | OK |
| Text | I jeszcze jedno… pyk! | Och ett till … plopp! | OK |
| Text | A gdzie jest ostatnie jabłko? | Men var är det sista äpplet? | OK |
| Text | Pomożesz lamparcikowi? | Hjälper du leoparden? | OK |
| Text | Jest, za drzewem! | Där är det, bakom trädet! | OK |
| Text | Hura, koszyk jest pełny! | Hurra, korgen är full! | OK |
| Text | A lamparcik hop na drzewo! | Och leoparden, hopp upp i trädet! | OK |
| Text | Gdzie jest lamparcik? | Var är leoparden? | OK |
| Text | A kuku! | Tittut! | OK |
| Text | Tu jesteś! | Här är du! | OK |
| Text | Smacznego, lamparciku! | Smaklig måltid, leoparden! | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Gdzie jest ostatnie jabłko? | Var är det sista äpplet? | OK |
| Text | Bawimy się razem: a kuku! | Vi leker tillsammans: tittut! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:19 | Lamparcik! Cześć, lamparciku! | Leoparden! Hej, leoparden! | OK |
| 0:31 | Zobacz, ile jabłek! Oj, uciekają! | Titta, så många äpplen! Oj, de smiter! | OK |
| 0:56 | Kredka coś rysuje | Kritan ritar något | OK |
| 1:08 | Koszyk! Dziękujemy, kredko! | En korg! Tack, kritan! | OK |
| 1:23 | Jabłko na główce! | Ett äpple på huvudet! | OK |
| 1:37 | Zbieramy jabłka? Ale wysoko! | Ska vi plocka äpplen? Så högt upp! | OK |
| 1:53 | Kredka znowu rysuje: schodki! | Kritan ritar igen: en pall! | OK |
| 2:16 | Hop, hop! Jabłka do koszyka… pyk! | Hopp, hopp! Äpplena i korgen … plopp! | OK |
| 2:44 | Gdzie jest ostatnie jabłko? | Var är det sista äpplet? | OK |
| 3:01 | Jest! Za drzewem! | Där är det! Bakom trädet! | OK |
| 3:21 | Koszyk jest pełny! A lamparcik hop na drzewo! | Korgen är full! Och leoparden, hopp upp i trädet! | OK |
| 3:35 | Gdzie jest lamparcik? A kuku! | Var är leoparden? Tittut! | OK |
| 4:01 | Pa, pa, lamparciku! | Hej då, leoparden! | OK |

### 052 Zebra się ubiera

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Zebra / się ubiera | Zebran / klär på sig | OK |
| Titel | Bajka o ubieraniu się 🦓🧣 Zebra się ubiera \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om att klä på sig, Zebran klär på sig \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Zobacz, pada śnieg! | Titta, det snöar! | OK |
| Text | Zebra chce się pobawić na śniegu, ale najpierw trzeba się ubrać. | Zebran vill leka i snön, men först måste man klä på sig. | OK |
| Text | Od czego zaczniemy? | Vad börjar vi med? | OK |
| Text | Od skarpetek! | Med strumporna! | OK |
| Text | Ojej, a gdzie jest druga? | Oj, men var är den andra? | OK |
| Text | Pod ławeczką? | Under bänken? | OK |
| Text | Nie! | Nej! | OK |
| Text | W koszyku? | I korgen? | OK |
| Text | Też nie! | Nej, inte där heller! | OK |
| Text | Pomożesz zebrze szukać? | Hjälper du zebran att leta? | OK |
| Text | A co na główkę? | Och vad ska vi ha på huvudet? | OK |
| Text | Kredka rysuje czapkę. | Kritan ritar en mössa. | OK |
| Text | Oj, za mała! | Oj, för liten! | OK |
| Text | Ojej, za duża! | Oj, för stor! | OK |
| Text | A teraz w sam raz. | Och nu lagom. | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | Jeszcze czerwony szalik, zielona kurtka i żółte kalosze. | Och så den röda halsduken, den gröna jackan och de gula stövlarna. | OK |
| Text | Gotowe! | Klart! | OK |
| Text | No to na śnieg! | Då går vi ut i snön! | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: gdzie jest niebieska skarpetka? | Att leka tillsammans: var är den blå strumpan? | OK |
| Text | Co zakładamy na główkę, a co na nóżki? | Vad tar vi på huvudet, och vad på fötterna? | OK |
| Text | Na koniec mówimy razem: skarpetki, czapka, szalik, kurtka i kalosze! | Till sist säger vi tillsammans: strumpor, mössa, halsduk, jacka och stövlar! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:23 | O, zebra! Cześć! | Åh, zebran! Hej! | OK |
| 0:34 | Zobacz, pada śnieg! | Titta, det snöar! | OK |
| 0:47 | Ubieramy się. Najpierw skarpetki | Vi klär på oss. Först strumporna | OK |
| 1:07 | A gdzie jest druga skarpetka? | Men var är den andra strumpan? | OK |
| 1:33 | Pomożesz zebrze szukać? | Hjälper du zebran att leta? | OK |
| 1:55 | A co na główkę? | Och vad ska vi ha på huvudet? | OK |
| 2:12 | Za mała! Za duża! | För liten! För stor! | OK |
| 2:35 | W sam raz! Żółta czapka | Lagom! Gul mössa | OK |
| 2:54 | Czerwony szalik | Röd halsduk | OK |
| 3:10 | Zielona kurtka. A co na nóżki? Kalosze! | Grön jacka. Och på fötterna? Stövlar! | OK |
| 3:38 | Skarpetki, czapka, szalik, kurtka i kalosze | Strumpor, mössa, halsduk, jacka och stövlar | OK |
| 3:55 | Pa, pa! Do zobaczenia! | Hej då! Vi ses! | OK |

### 053 Lamparcik sprząta klocki

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Lamparcik / sprząta / klocki | Leoparden / städar undan / klossarna | OK |
| Titel | Bajka o kształtach 🐆🔺 Lamparcik sprząta klocki \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om former, Leoparden städar undan klossarna \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Och, trójkąt! | Åh, en trekant! | OK |
| Text | Cześć, lamparciku! | Hej, leoparden! | OK |
| Text | Bawiłeś się klockami? | Har du lekt med klossarna? | OK |
| Text | Ojej, wszędzie klocki: kółko, kwadrat i trójkąt. | Oj, klossar överallt: en cirkel, en fyrkant och en trekant. | OK |
| Text | Posprzątamy? | Ska vi städa undan? | OK |
| Text | Dobry pomysł! | Bra idé! | OK |
| Text | Ale koszyk jest już pełny i klocki się nie mieszczą. | Men korgen är redan full och klossarna får inte plats. | OK |
| Text | Gdzie je schowamy? | Var ska vi lägga dem? | OK |
| Text | Kredka rysuje pudełko z trzema dziurkami. | Kritan ritar en låda med tre hål. | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | A trójkąt? | Och trekanten? | OK |
| Text | To spiczasta czapka! | Den är en spetsig hatt! | OK |
| Text | Ups, czapka spadła! | Hoppsan, hatten ramlade av! | OK |
| Text | Sprzątamy! | Vi städar! | OK |
| Text | Kółko do okrągłej dziurki… pyk! | Cirkeln i det runda hålet … plopp! | OK |
| Text | Kwadrat do kwadratowej… pyk! | Fyrkanten i det fyrkantiga … plopp! | OK |
| Text | A gdzie jest trójkąt? | Men var är trekanten? | OK |
| Text | Pomożesz lamparcikowi? | Hjälper du leoparden? | OK |
| Text | Jest, za kaktusem! | Där är den, bakom kaktusen! | OK |
| Text | Posprzątane! | Städat och klart! | OK |
| Text | Wszystko w pudełku. | Allt i lådan. | OK |
| Text | Słyszysz? | Hör du? | OK |
| Text | Stuk, stuk! | Skrammel, skrammel (klonk, klonk)! | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Gdzie się schował trójkąt? | Var gömde sig trekanten? | OK |
| Text | Nazywamy kształty: kółko, kwadrat, trójkąt! | Vi säger formerna: cirkel, fyrkant, trekant! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:22 | Cześć, lamparciku! | Hej, leoparden! | OK |
| 0:33 | Wszędzie klocki! | Klossar överallt! | OK |
| 0:44 | Posprzątamy klocki? | Ska vi städa undan klossarna? | OK |
| 0:57 | Oj! Kółko spadło! Koszyk jest pełny | Oj! Cirkeln ramlade! Korgen är full | OK |
| 1:17 | Gdzie schowamy klocki? Kredka rysuje pudełko | Var ska vi lägga klossarna? Kritan ritar en låda | OK |
| 1:38 | Podoba ci się pudełko? | Tycker du om lådan? | OK |
| 1:50 | Spiczasta czapka z trójkąta! | Spetsig hatt av trekanten! | OK |
| 2:10 | Sprzątamy! Kółko… pyk! | Vi städar! Cirkeln … plopp! | OK |
| 2:29 | Teraz kwadrat… pyk! | Nu fyrkanten … plopp! | OK |
| 2:41 | Gdzie jest trójkąt? | Var är trekanten? | OK |
| 3:00 | Jest! Za kaktusem! | Där är den! Bakom kaktusen! | OK |
| 3:11 | Posprzątane! Stuk, stuk! | Städat och klart! Klonk, klonk! | OK |
| 3:34 | Pa, pa, lamparciku! | Hej då, leoparden! | OK |

### 054 Baranek się kąpie

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Baranek / się kąpie | Lammet / badar | OK |
| Titel | Bajka o kąpieli 🐑🛁 Baranek się kąpie \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om badet, Lammet badar \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Cześć, baranku! | Hej, lammet! | OK |
| Text | Chcesz się wykąpać? | Vill du bada? | OK |
| Text | Gumowa kaczuszka już czeka w wannie. | Gummiankan väntar redan i badkaret. | OK |
| Text | Hop, hop i chlup! | Hopp, hopp och plask! | OK |
| Text | Mmm, cieplutka woda. | Mm, så varmt och skönt vatten. | OK |
| Text | Ojej, czapka z piany! | Oj, en skumhatt! | OK |
| Text | Kredka rysuje stateczek, tut, tut! | Kritan ritar en liten båt, tut, tut! | OK |
| Text | A potem wychodzimy z wanny. | Och sedan kliver vi upp ur badkaret. | OK |
| Text | Wełenka jest cała mokra i oklapła. | Ullen är alldeles blöt och platt. | OK |
| Text | Brrr! | Brrr! | OK |
| Text | Kredka rysuje duży ręcznik. | Kritan ritar en stor handduk. | OK |
| Text | Szur, szur: uszka, brzuszek i cały baranek. | Torka, torka: öronen, magen och hela lammet. | OK |
| Text | Och, jaki puszysty, jak chmurka! | Åh, så fluffig, som ett moln! | OK |
| Text | Przyda się szczotka, ale gdzie ona jest? | En borste vore bra, men var är den? | OK |
| Text | Pomożesz barankowi? | Hjälper du lammet? | OK |
| Text | Jest, za schodkami! | Där är den, bakom pallen! | OK |
| Text | Czeszemy, czeszemy i gotowe. | Vi borstar, vi borstar, och klart. | OK |
| Text | Ale śliczny baranek! | Vilket fint lamm! | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co mówi kaczuszka? | Att leka tillsammans: vad säger ankan? | OK |
| Text | Gdzie schowała się szczotka? | Var gömde sig borsten? | OK |
| Text | Pokazujemy razem uszka i brzuszek. | Vi pekar tillsammans på öronen och magen. | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:16 | Gumowa kaczuszka! Cześć, baranku! Chcesz się wykąpać? | En gummianka! Hej, lammet! Vill du bada? | OK |
| 0:39 | Hop, hop i chlup! | Hopp, hopp och plask! | OK |
| 0:55 | A co mówi kaczuszka? | Och vad säger ankan? | OK |
| 1:08 | Czapka z piany | Skumhatt | OK |
| 1:30 | O, stateczek! Tut, tut! | Åh, en liten båt! Tut, tut! | OK |
| 1:40 | Wychodzimy z wanny. Wełenka jest mokra | Vi kliver upp ur badkaret. Ullen är blöt | OK |
| 2:09 | Jak wysuszymy wełenkę? | Hur ska vi torka ullen? | OK |
| 2:23 | Duży ręcznik | Stor handduk | OK |
| 2:37 | Szur, szur: uszka, brzuszek, cały baranek | Torka, torka: öronen, magen, hela lammet | OK |
| 2:58 | Puszysty jak chmurka | Fluffig som ett moln | OK |
| 3:21 | A gdzie jest szczotka? | Men var är borsten? | OK |
| 3:36 | Tu jest! Czeszemy, czeszemy | Här är den! Vi borstar, vi borstar | OK |
| 4:04 | Ale jesteś śliczny! Pa, pa, baranku! | Vad fin du är! Hej då, lammet! | OK |

### 055 Lisek myje ząbki

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Lisek / myje / ząbki | Räven / borstar / tänderna | OK |
| Titel | Bajka o myciu zębów 🦊🪥 Lisek myje ząbki \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om tandborstning, Räven borstar tänderna \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Cześć, lisku! | Hej, räven! | OK |
| Text | Ojej, masz niebieskie ząbki! | Oj, du har blå tänder! | OK |
| Text | Jadłeś jagody? | Har du ätit blåbär? | OK |
| Text | Mniam, pycha! | Mums, så gott! | OK |
| Text | To co, myjemy ząbki? | Ska vi borsta tänderna då? | OK |
| Text | Ale szczoteczka jest malutka, a ząbków tyle! | Men tandborsten är pytteliten, och så många tänder! | OK |
| Text | Kredka rysuje nową. | Kritan ritar en ny. | OK |
| Text | O rety, jaka wielka! | Oj då, så jättestor! | OK |
| Text | Nie mieści się w buzi. | Den får inte plats i munnen. | OK |
| Text | Kredka rysuje jeszcze jedną i ta jest w sam raz. | Kritan ritar en till, och den är lagom. | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | A gdzie jest pasta? | Men var är tandkrämen? | OK |
| Text | Pomożesz liskowi ją znaleźć? | Hjälper du räven att hitta den? | OK |
| Text | Jest, za kubkiem! | Där är den, bakom muggen! | OK |
| Text | Szoru, szoru: górne ząbki, dolne ząbki i te z przodu. | Borsta, borsta: tänderna uppe, tänderna nere och de längst fram. | OK |
| Text | Raz, dwa, trzy! | Ett, två, tre! | OK |
| Text | Zobacz, jak błyszczą! | Titta, vad de glänser! | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: za mała, za duża czy w sam raz? | Att leka tillsammans: för liten, för stor eller lagom? | OK |
| Text | Gdzie schowała się pasta do zębów? | Var gömde sig tandkrämen? | OK |
| Text | Przy myciu liczymy razem: raz, dwa, trzy! | När vi borstar räknar vi tillsammans: ett, två, tre! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:21 | Cześć, lisku! | Hej, räven! | OK |
| 0:33 | Ojej, niebieskie ząbki! | Oj, blå tänder! | OK |
| 0:45 | Umyjemy ząbki? | Ska vi borsta tänderna? | OK |
| 0:59 | Malutka szczoteczka, a tyle ząbków! | Pytteliten tandborste, och så många tänder! | OK |
| 1:18 | Kredka coś rysuje | Kritan ritar något | OK |
| 1:29 | Jaka wielka szczoteczka! Za duża! | Vilken jättestor tandborste! För stor! | OK |
| 1:41 | Kredka rysuje jeszcze jedną | Kritan ritar en till | OK |
| 2:01 | W sam raz! | Lagom! | OK |
| 2:23 | A gdzie jest pasta? | Men var är tandkrämen? | OK |
| 2:42 | Jest! Za kubkiem | Där är den! Bakom muggen | OK |
| 2:53 | Szoru, szoru: raz, dwa, trzy! | Borsta, borsta: ett, två, tre! | OK |
| 3:14 | Zobacz, jak ząbki błyszczą! | Titta, vad tänderna glänser! | OK |
| 3:31 | Miłej zabawy! Pa, pa, lisku! | Ha så roligt! Hej då, räven! | OK |

### 056 Dobranoc, lisku!

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Dobranoc, / lisku! | God natt, / räven! | OK |
| Titel | Bajka do snu 🦊🧸 Dobranoc, lisku! \| Spokojne bajki dla maluchów \| Mała Kredka | Saga före sömnen, God natt, räven! \| Lugna sagor för småbarn \| Mała Kredka | Flagga: Regel, kvar med flit |
| Text | Cześć, lisku! | Hej, räven! | OK |
| Text | Ząbki już umyte? | Är tänderna borstade? | OK |
| Text | Super! | Toppen! | OK |
| Text | Na niebie świecą gwiazdki, to już noc. | Stjärnorna lyser på himlen, det är natt. | OK |
| Text | Hop, do łóżka, razem z misiem! | Hopp, i säng, tillsammans med nallen! | OK |
| Text | Gasimy światło. | Vi släcker ljuset. | OK |
| Text | Ojej, ale ciemno! | Oj, så mörkt! | OK |
| Text | Kredka rysuje lampkę. | Kritan ritar en liten lampa. | OK |
| Text | Pstryk, za mała! | Klick, för liten! | OK |
| Text | Pstryk, za duża! | Klick, för stor! | OK |
| Text | Pstryk, w sam raz! | Klick, lagom! | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | Zobacz, cień na ścianie: wielki lis i malutki lisek! | Titta, en skugga på väggen: en jättestor räv och en pytteliten räv! | OK |
| Text | A gdzie się schował miś? | Men var gömde sig nallen? | OK |
| Text | Pomożesz liskowi go znaleźć? | Hjälper du räven att hitta den? | OK |
| Text | Jest, pod łóżkiem! | Där är den, under sängen! | OK |
| Text | Mała lampka będzie dla misia, a lampki mogą świecić całą noc. | Den lilla lampan blir nallens, och lamporna kan lysa hela natten. | OK |
| Text | Dobranoc, lisku! | God natt, räven! | OK |
| Text | Dobranoc, misiu! | God natt, nallen! | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: za mała, za duża czy w sam raz? | Att leka tillsammans: för liten, för stor eller lagom? | OK |
| Text | Gdzie schował się miś? | Var gömde sig nallen? | OK |
| Text | Który cień jest wielki, a który malutki? | Vilken skugga är jättestor, och vilken är pytteliten? | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:19 | Cześć, lisku! Ząbki już umyte? | Hej, räven! Är tänderna borstade? | OK |
| 0:31 | O, gwiazdki! To już noc | Åh, stjärnor! Det är natt | OK |
| 0:47 | Hop! Do łóżka! | Hopp! I säng! | OK |
| 1:01 | Gasimy światło. Ale ciemno! | Vi släcker ljuset. Så mörkt! | OK |
| 1:11 | Nie lubisz, jak jest ciemno? | Tycker du inte om när det är mörkt? | OK |
| 1:22 | Kredka coś rysuje. Pstryk! Za mała! | Kritan ritar något. Klick! För liten! | OK |
| 1:42 | Pstryk! Za duża! | Klick! För stor! | OK |
| 1:57 | Pstryk! W sam raz! | Klick! Lagom! | OK |
| 2:16 | Cień na ścianie | Skugga på väggen | OK |
| 2:36 | A gdzie jest miś? | Men var är nallen? | OK |
| 2:50 | Jest! Pod łóżkiem! Mała lampka dla misia | Där är den! Under sängen! En liten lampa till nallen | OK |
| 3:20 | Dobranoc, lisku! Dobranoc, misiu! | God natt, räven! God natt, nallen! | OK |

### 057 Kotek myje łapki

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Kotek / myje łapki | Katten / tvättar tassarna | OK |
| Titel | Bajka o myciu rąk 🐱🧼 Kotek myje łapki \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om att tvätta händerna, Katten tvättar tassarna \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Cześć, kotku! | Hej, katten! | OK |
| Text | Ojej, czerwona łapka i żółta łapka! | Oj, en röd tass och en gul tass! | OK |
| Text | Malowałeś łapkami? | Har du målat med tassarna? | OK |
| Text | Ale fajna zabawa! | Vilken rolig lek! | OK |
| Text | Wszędzie są ślady łapek. | Överallt är det tassavtryck. | OK |
| Text | To co, myjemy? | Ska vi tvätta då? | OK |
| Text | Łapki pod kran, chlup, chlup! | Tassarna under kranen, plask, plask! | OK |
| Text | Hmm, farba nie chce zejść. | Hm, färgen vill inte gå bort. | OK |
| Text | Kredka rysuje mydełko. | Kritan ritar en tvål. | OK |
| Text | Mmm, jak ładnie pachnie! | Mm, vad gott den luktar! | OK |
| Text | Ojej, ile piany! | Oj, så mycket skum! | OK |
| Text | Ha, ha, broda z piany! | Ha, ha, ett skumskägg! | OK |
| Text | Myju, myju i łapki są czyste. | Tvätta, tvätta, och tassarna är rena. | OK |
| Text | Ale gdzieś została niebieska plamka. | Men någonstans finns en blå fläck kvar. | OK |
| Text | Widzisz ją? | Ser du det? | OK |
| Text | Jest, na uszku! | Där är den, på örat! | OK |
| Text | A co namalował kotek? | Och vad har katten målat? | OK |
| Text | Kredka rysuje jego obrazek. | Kritan ritar dess bild. | OK |
| Text | Ślady łapek: czerwony, żółty i niebieski! | Tassavtryck: rött, gult och blått! | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: gdzie jest niebieska plamka? | Att leka tillsammans: var är den blå fläcken? | OK |
| Text | Jakiego koloru są bańki? | Vilken färg har bubblorna? | OK |
| Text | Przy myciu mówimy razem: myju, myju! | När vi tvättar säger vi tillsammans: tvätta, tvätta! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:24 | Cześć, kotku! | Hej, katten! | OK |
| 0:35 | Czerwona łapka i żółta łapka | Röd tass och gul tass | OK |
| 0:52 | Wszędzie ślady łapek! | Överallt tassavtryck! | OK |
| 1:09 | Łapki pod kran. Chlup, chlup! | Tassarna under kranen. Plask, plask! | OK |
| 1:20 | Farba nie chce zejść | Färgen vill inte gå bort | OK |
| 1:35 | Kredka rysuje mydełko | Kritan ritar en tvål | OK |
| 2:01 | Ile piany! Broda z piany | Så mycket skum! Ett skumskägg | OK |
| 2:19 | Myju, myju, czerwona łapka czysta! | Tvätta, tvätta, röda tassen ren! | OK |
| 2:41 | Gdzieś została niebieska plamka | Någonstans finns en blå fläck kvar | OK |
| 2:56 | Jest! Na uszku! | Där är den! På örat! | OK |
| 3:07 | Bańki: czerwona, żółta i niebieska | Bubblor: röd, gul och blå | OK |
| 3:18 | Wycieramy łapki. A co namalowałeś? | Vi torkar tassarna. Och vad har du målat? | OK |
| 3:36 | Kredka rysuje obrazek kotka | Kritan ritar kattens bild | OK |
| 3:50 | Jaki piękny obrazek! | Vilken fin bild! | OK |
| 4:06 | Pa, pa, kotku! | Hej då, katten! | OK |

### 059 Lisek zbiera jagody

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Lisek / zbiera / jagody | Räven / plockar / blåbär | OK |
| Titel | Bajka o jagodach 🦊🫐 Lisek zbiera jagody \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om blåbär, Räven plockar blåbär \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Cześć, lisku! | Hej, räven! | OK |
| Text | Zbierasz jagody? | Plockar du blåbär? | OK |
| Text | Pyk, pyk, pyk, prosto do łapek! | Plopp, plopp, plopp, rakt i tassarna! | OK |
| Text | Ojej, łapki są pełne i jagódka ucieka! | Oj, tassarna är fulla och ett blåbär smiter iväg! | OK |
| Text | Kredka rysuje koszyk. | Kritan ritar en korg. | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | Mniam, jaka słodziutka jagódka! | Mums, vilket sött litet blåbär! | OK |
| Text | Ha, ha, lisek ma niebieski języczek! | Ha, ha, räven har blå tunga! | OK |
| Text | Ale na dużym krzaczku jagody rosną bardzo wysoko. | Men på den stora busken sitter blåbären väldigt högt. | OK |
| Text | Kredka rysuje schodki. | Kritan ritar en pall. | OK |
| Text | Wchodzimy na górę: raz, dwa! | Vi kliver upp: ett, två! | OK |
| Text | Są jeszcze jakieś jagody? | Finns det fler blåbär? | OK |
| Text | Pomożesz liskowi je znaleźć? | Hjälper du räven att hitta dem? | OK |
| Text | Są, za pieńkiem! | Där är de, bakom stubben! | OK |
| Text | Tadam, cały koszyk jagód! | Tada, en hel korg blåbär! | OK |
| Text | A lisek ma niebieski nosek, niebieski języczek i niebieskie ząbki. | Och räven har blå nos, blå tunga och blå tänder. | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Gdzie jeszcze rosną jagody? | Var växer det fler blåbär? | OK |
| Text | Zbieramy razem: pyk, pyk, do koszyka! | Vi plockar tillsammans: plopp, plopp, i korgen! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:20 | Cześć, lisku! Co robisz w lesie? | Hej, räven! Vad gör du i skogen? | OK |
| 0:32 | Ile jagód na krzaczku! | Så många blåbär på busken! | OK |
| 0:43 | Ojej, jagódka ucieka! | Oj, ett blåbär smiter iväg! | OK |
| 1:03 | Gdzie włożymy jagody? | Var ska vi lägga blåbären? | OK |
| 1:15 | Koszyk! Dziękujemy, kredko! | En korg! Tack, kritan! | OK |
| 1:28 | Spróbujesz jagódki? | Smakar du ett blåbär? | OK |
| 1:41 | Ha, ha! Niebieski języczek! | Ha, ha! Blå tunga! | OK |
| 2:03 | Jak wysoko rosną te jagody! | Så högt upp de här blåbären växer! | OK |
| 2:17 | Kredka znowu rysuje | Kritan ritar igen | OK |
| 2:32 | Wchodzimy na górę: raz, dwa! | Vi kliver upp: ett, två! | OK |
| 2:55 | Widzisz jeszcze jakieś jagody? | Ser du några fler blåbär? | OK |
| 3:09 | I jeszcze jeden krzaczek! | Och en buske till! | OK |
| 3:20 | Mniam, mniam! Niebieski nosek! | Mums, mums! Blå nos! | OK |
| 3:38 | Pa, pa, lisku! Pa, pa, koszyku! | Hej då, räven! Hej då, korgen! | OK |

### 060 Króliczek siada na nocniczek

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Króliczek / na / nocniczku | Kaninen / på / pottan | OK |
| Titel | Bajka o nocniku 🐰🚽 Króliczek siada na nocniczek \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om pottan, Kaninen sätter sig på pottan \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Cześć, króliczku! | Hej, kaninen! | OK |
| Text | Bawisz się piłką! | Du leker med bollen! | OK |
| Text | Ojej, ale się wiercisz! | Oj, vad du skruvar på dig! | OK |
| Text | Chce ci się siusiu? | Behöver du kissa? | OK |
| Text | Idziemy na nocniczek, a piłka poczeka obok. | Vi går till pottan, och bollen väntar bredvid. | OK |
| Text | Hmm, trudno tak siedzieć, więc kredka rysuje książeczkę z obrazkami. | Hm, det är svårt att sitta så, så kritan ritar en bok med bilder. | OK |
| Text | O, marchewka! | Åh, en morot! | OK |
| Text | A tu króliczek na nocniczku, zupełnie jak ty! | Och här är en kanin på pottan, precis som du! | OK |
| Text | Czekamy i czekamy… | Vi väntar och väntar … | OK |
| Text | Hura, siusiu w nocniczku! | Hurra, kiss i pottan! | OK |
| Text | Tylko gdzie się schował papier toaletowy? | Men var gömde sig toapappret? | OK |
| Text | Jest, za toaletą! | Där är det, bakom toaletten! | OK |
| Text | Wycieramy się, wylewamy siusiu do toalety i naciskamy guzik. | Vi torkar oss, häller kisset i toaletten och trycker på knappen. | OK |
| Text | Pa, pa, siusiu! | Hej då, kisset! | OK |
| Text | A potem myjemy łapki. | Och sedan tvättar vi tassarna. | OK |
| Text | Na koniec kredka rysuje gwiazdkę. | Till sist ritar kritan en stjärna. | OK |
| Text | Gdzie przyklei ją króliczek? | Var klistrar kaninen fast den? | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: gdzie jest papier toaletowy? | Att leka tillsammans: var är toapappret? | OK |
| Text | Co kredka narysuje na koniec? | Vad ritar kritan till sist? | OK |
| Text | Przy myciu łapek mówimy razem: myju, myju! | När vi tvättar tassarna säger vi tillsammans: tvätta, tvätta! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:18 | Cześć, króliczku! | Hej, kaninen! | OK |
| 0:45 | Króliczek znowu się wierci | Kaninen skruvar på sig igen | OK |
| 1:01 | Piłka poczeka obok nocniczka | Bollen väntar bredvid pottan | OK |
| 1:22 | Kredka rysuje książeczkę | Kritan ritar en bok | OK |
| 1:47 | O! Marchewka! | Åh! En morot! | OK |
| 2:05 | Króliczek na nocniczku | Kaninen på pottan | OK |
| 2:16 | Czekamy… Hura, jest siusiu! | Vi väntar … Hurra, där kom kisset! | OK |
| 2:33 | Gdzie się schował papier toaletowy? | Var gömde sig toapappret? | OK |
| 2:49 | Jest! Za toaletą! | Där är det! Bakom toaletten! | OK |
| 2:59 | Wycieramy się. Pa, pa, siusiu! | Vi torkar oss. Hej då, kisset! | OK |
| 3:27 | Łapki pod kran. Myju, myju! | Tassarna under kranen. Tvätta, tvätta! | OK |
| 3:41 | Kredka rysuje gwiazdkę | Kritan ritar en stjärna | OK |
| 4:06 | Piłka czekała na króliczka. Pa, pa! | Bollen har väntat på kaninen. Hej då! | OK |
| Ljudkredit | Plastic ball rolling 2 – giddster (freesound.org), CC BY. | (kredit) | OK (rättad) |

### 061 Szop bawi się w piasku

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Szop / bawi się / w piasku | Tvättbjörnen / leker / i sanden | OK |
| Titel | Bajka o plaży 🦝🏖️ Szop bawi się w piasku \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om stranden, Tvättbjörnen leker i sanden \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | O, łopatka! | Åh, en spade! | OK |
| Text | Cześć, szopiku! | Hej, tvättbjörnen! | OK |
| Text | Na plaży jest super. | På stranden är det toppen. | OK |
| Text | Kopiemy, kopiemy, kopiemy! | Vi gräver, vi gräver, vi gräver! | OK |
| Text | O rety, jaki głęboki dołek, a w nim mała kałuża. | Oj då, vilken djup grop, och i den en liten pöl. | OK |
| Text | Myju, myju, myjemy łapki. | Tvätta, tvätta, vi tvättar tassarna. | OK |
| Text | Prawdziwy szop pracz! | En riktig tvättbjörn! | OK |
| Text | Dolejemy wody? | Ska vi hälla på mer vatten? | OK |
| Text | Nabieramy jej w łapki… | Vi tar lite i tassarna … | OK |
| Text | Ojej, uciekła! | Oj, det rann bort! | OK |
| Text | Jak zanieść wodę do dołka? | Hur får vi vattnet till gropen? | OK |
| Text | Kredka rysuje na piasku żółte wiaderko. | Kritan ritar en gul hink på sanden. | OK |
| Text | Dziękujemy, kredko! | Tack, kritan! | OK |
| Text | Idzie fala i wiaderko jest pełne. | En våg kommer och hinken är full. | OK |
| Text | Chlup! | Plask! | OK |
| Text | I jeszcze raz! | Och en gång till! | OK |
| Text | A gdzie jest wiaderko? | Men var är hinken? | OK |
| Text | Tam, na falach! | Där, på vågorna! | OK |
| Text | Na koniec dołek jest pełen wody i mamy jeziorko. | Till sist är gropen full med vatten och vi har en liten sjö. | OK |
| Text | Rysowana książeczka dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Dokąd odpłynęło wiaderko? | Vart flöt hinken? | OK |
| Text | Mówimy razem: kopiemy, kopiemy, kopiemy! | Vi säger tillsammans: vi gräver, vi gräver, vi gräver! | OK |
| 0:00 | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| 0:18 | Łopatka! Cześć, szopiku! | En spade! Hej, tvättbjörnen! | OK |
| 0:36 | Łopatka w piasku | Spaden i sanden | OK |
| 0:50 | Kopiemy, kopiemy, kopiemy! | Vi gräver, vi gräver, vi gräver! | OK |
| 1:02 | Mała kałuża. Myjemy łapki! | En liten pöl. Vi tvättar tassarna! | OK |
| 1:17 | Dolejemy wody? | Ska vi hälla på mer vatten? | OK |
| 1:30 | Ojej! Woda uciekła! | Oj! Vattnet rann bort! | OK |
| 1:51 | Jak zanieść wodę do dołka? | Hur får vi vattnet till gropen? | OK |
| 2:04 | Wiaderko! Dziękujemy, kredko! | En hink! Tack, kritan! | OK |
| 2:25 | Wiaderko pełne. Chlup! | Hinken full. Plask! | OK |
| 2:40 | I jeszcze raz! Chlup! | Och en gång till! Plask! | OK |
| 2:55 | A gdzie jest wiaderko? | Men var är hinken? | OK |
| 3:08 | Tam jest! Na falach! | Där är den! På vågorna! | OK |
| 3:23 | Mamy jeziorko! | Vi har en liten sjö! | OK |
| 3:34 | Chlup, chlup! Oj, chlapie! | Plask, plask! Oj, vad det stänker! | OK |
| 3:50 | Pa, pa, szopiku! | Hej då, tvättbjörnen! | OK |

### 062 Lato w książeczce

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Pory roku / Lato | Årstiderna / Sommar | OK |
| Titel | Bajka o lecie ☀️🐸 Lato w książeczce \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om sommaren, Sommaren i boken \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Zobacz, książeczka! | Titta, en bok! | OK |
| Text | W środku jest lato. | Inuti är det sommar. | OK |
| Text | Kredka rysuje słoneczko. | Kritan ritar solen. | OK |
| Text | Hura! | Hurra! | OK |
| Text | Cześć, żabko! | Hej, grodan! | OK |
| Text | Uff, jak gorąco! | Uff, vad varmt! | OK |
| Text | Przydałoby się coś zimnego. | Något kallt skulle vara bra. | OK |
| Text | Kredka rysuje lody. | Kritan ritar en glass. | OK |
| Text | Mniam, zimne i pyszne! | Mums, kall och god! | OK |
| Text | Ojej, lody na nosku! | Oj, glass på nosen! | OK |
| Text | A potem hop i chlup do wody! | Och sedan hopp och plask i vattnet! | OK |
| Text | Pływamy sobie w stawku. | Vi simmar i dammen. | OK |
| Text | Co jeszcze mamy latem? | Vad har vi mer på sommaren? | OK |
| Text | Kwiatki: czerwony, żółty, fioletowy i różowy. | Blommor: röd, gul, lila och rosa. | OK |
| Text | Który podoba ci się najbardziej? | Vilken tycker du bäst om? | OK |
| Text | Jest też piasek, wiaderko i łopatka. | Det finns också sand, hink och spade. | OK |
| Text | Kopiemy, odwracamy i w górę. | Vi gräver, vänder och lyfter. | OK |
| Text | Wieża! | Ett torn! | OK |
| Text | I jeszcze jedna. | Och ett till. | OK |
| Text | Tadam, zamek z piasku! | Tada, ett sandslott! | OK |
| Text | Rysowana książeczka pop-up dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad popup-bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Który kwiatek jest najładniejszy? | Vilken blomma är finast? | OK |
| Text | Ile wież ma zamek? | Hur många torn har slottet? | OK |
| Text | Szukamy też czterech kolorów. | Vi letar också efter fyra färger. | OK |
| 0:00 | Książeczka! W środku jest lato | En bok! Inuti är det sommar | OK |
| [rad 04] | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| [rad 07] | Cześć, żabko! | Hej, grodan! | OK |
| [rad 67] | Uff, ale gorąco! | Uff, så varmt! | OK |
| [rad 14] | Kredka rysuje coś zimnego | Kritan ritar något kallt | OK |
| [rad 17] | Próbujemy lodów. Mniam! | Vi smakar på glassen. Mums! | OK |
| [rad 20] | Ojej! Lody na nosku | Oj! Glass på nosen | OK |
| [rad 23] | Do wody: hop, chlup! | I vattnet: hopp, plask! | OK |
| [rad 47] | Pływamy sobie w stawku | Vi simmar i dammen | OK |
| [rad 28] | Co jeszcze mamy latem? Kwiatki! | Vad har vi mer på sommaren? Blommor! | OK |
| [rad 41] | Czerwony, żółty, fioletowy i różowy | Röd, gul, lila och rosa | OK |
| [rad 70] | Który ci się najbardziej podoba? | Vilken tycker du bäst om? | OK |
| [rad 35] | Piasek, wiaderko i łopatka | Sand, hink och spade | OK |
| [rad 53] | Kopiemy, odwracamy… Wieża! | Vi gräver, vänder … Ett torn! | OK |
| [rad 56] | Dwie wieże! Zamek z piasku | Två torn! Ett sandslott | OK |
| [rad 76] | Ale to był piękny letni dzień! | Vilken fin sommardag det var! | OK |
| [rad 79] | Pa, pa, żabko! | Hej då, grodan! | OK |

### 063 Jesień w książeczce

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Pory roku / Jesień | Årstiderna / Höst | OK |
| Titel | Bajka o jesieni 🍂🦊 Jesień w książeczce \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om hösten, Hösten i boken \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Zobacz, książeczka! | Titta, en bok! | OK |
| Text | W środku jest jesień. | Inuti är det höst. | OK |
| Text | Kredka rysuje listek, a potem listków jest już mnóstwo: czerwonych i żółtych! | Kritan ritar ett löv, och sedan är löven massor: röda och gula! | OK |
| Text | Cześć, lisku! | Hej, räven! | OK |
| Text | Oj, ale wieje! | Oj, vad det blåser! | OK |
| Text | Brrr, jak zimno! | Brrr, så kallt! | OK |
| Text | Kredka rysuje ciepły szalik. | Kritan ritar en varm halsduk. | OK |
| Text | A teraz hop w wielką górę listków! | Och nu hopp i den stora lövhögen! | OK |
| Text | Liczymy żołędzie i machamy do wiewiórki. | Vi räknar ekollonen och vinkar till ekorren. | OK |
| Text | Patrz, grzybek, czerwony w białe kropki! | Titta, en svamp, röd med vita prickar! | OK |
| Text | To muchomor, więc tylko sobie patrzymy. | Det är en flugsvamp, så vi bara tittar på den. | OK |
| Text | Kap, kap, pada deszczyk. | Dropp, dropp, det regnar. | OK |
| Text | Kredka rysuje żółte kaloszki. | Kritan ritar gula stövlar. | OK |
| Text | Hop, chlup, prosto do kałuży! | Hopp, plask, rakt i pölen! | OK |
| Text | A na koniec lisek układa się do snu w listkach. | Och till sist lägger sig räven att sova i löven. | OK |
| Text | Rysowana książeczka pop-up dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad popup-bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Gdzie są żołędzie? | Var är ekollonen? | OK |
| Text | Liczymy do trzech i szukamy czerwonego, żółtego i brązowego listka. | Vi räknar till tre och letar efter ett rött, ett gult och ett brunt löv. | OK |
| 0:00 | Książeczka! W środku jest jesień | En bok! Inuti är det höst | OK |
| [rad 04] | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| [rad 06] | Listek! Ale dużo listków! | Ett löv! Så många löv! | OK |
| [rad 10] | Cześć, lisku! | Hej, räven! | OK |
| [rad 12] | Oj, ale wieje! Jak zimno! | Oj, vad det blåser! Så kallt! | OK |
| [rad 15] | Kredka rysuje coś ciepłego | Kritan ritar något varmt | OK |
| [rad 19] | Miękki i ciepły szalik | Mjuk och varm halsduk | OK |
| [rad 22] | Wielka góra listków! Hop! | En stor lövhög! Hopp! | OK |
| [rad 30] | Czerwony, żółty i brązowy listek | Ett rött, ett gult och ett brunt löv | OK |
| [rad 33] | Liczymy żołędzie | Vi räknar ekollonen | OK |
| [rad 38] | Patrz, wiewiórka! | Titta, en ekorre! | OK |
| [rad 40] | Grzybek, czerwony w białe kropki | En svamp, röd med vita prickar | OK |
| [rad 50] | Kropelka na nosku! Pada deszczyk | En droppe på nosen! Det regnar | OK |
| [rad 54] | Kredka rysuje żółte kaloszki | Kritan ritar gula stövlar | OK |
| [rad 57] | Kałuża! Hop, chlup! | En pöl! Hopp, plask! | OK |
| [rad 61] | Przestaje padać. Patrz, słoneczko! | Det slutar regna. Titta, solen! | OK |
| [rad 65] | Lisek jest śpiący. Hop w listki! | Räven är sömnig. Hopp i löven! | OK |
| [rad 67] | Pa, pa, lisku! | Hej då, räven! | OK |

### 067 Piłka plażowa w książeczce

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Poznaj lato / Piłka plażowa | Lär känna sommaren / Badbollen | OK |
| Titel | Bajka o żabce 🏖️🐸 Piłka plażowa w książeczce \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om grodan, Badbollen i boken \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Zobacz, książeczka! | Titta, en bok! | OK |
| Text | W środku jest lato. | Inuti är det sommar. | OK |
| Text | Żabka chce się pobawić nad stawkiem, ale nie ma się czym bawić. | Grodan vill leka vid dammen men har inget att leka med. | OK |
| Text | Kredka rysuje piłkę plażową. | Kritan ritar en badboll. | OK |
| Text | Ojej, jest całkiem płaska! | Oj, den är alldeles platt! | OK |
| Text | Dmuch, dmuch… puf! | Blås, blås … puff! | OK |
| Text | Hop, piłka odleciała! | Hopp, bollen flög iväg! | OK |
| Text | Potrzebna jest zatyczka. | Det behövs en propp. | OK |
| Text | A kto tam jest w trzcinach? | Men vem är där i vassen? | OK |
| Text | Mała żółta kaczuszka! | En liten gul ankunge! | OK |
| Text | Raz, dwa, trzy, rzucamy. | Ett, två, tre, vi kastar. | OK |
| Text | Chlup! | Plask! | OK |
| Text | Gdzie jest piłka? | Var är bollen? | OK |
| Text | W zielonych listkach, a obok rosną poziomki. | Bland de gröna bladen, och bredvid växer smultron. | OK |
| Text | Ojej, wszystkie się poturlały! | Oj, alla rullade iväg! | OK |
| Text | Kredka rysuje długą trawkę. | Kritan ritar ett långt grässtrå. | OK (rättad) |
| Text | Jedna, dwie, trzy poziomki: dla kaczuszki, dla żabki, a ostatnia dla ciebie! | Ett, två, tre smultron: till ankungen, till grodan, och det sista till dig! | OK |
| Text | Rysowana książeczka pop-up dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad popup-bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Kto siedzi w trzcinach? | Vem sitter i vassen? | OK |
| Text | Gdzie jest piłka? | Var är bollen? | OK |
| Text | Liczymy też do trzech. | Vi räknar också till tre. | OK |
| 0:00 | Książeczka! W środku jest lato | En bok! Inuti är det sommar | OK |
| [rad 04] | Cześć, żabko! | Hej, grodan! | OK |
| [rad 08] | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| [rad 10] | Piłka plażowa! | En badboll! | OK |
| [rad 13] | Nadmuchamy ją? Dmuch, dmuch… puf! | Ska vi blåsa upp den? Blås, blås … puff! | OK |
| [rad 18] | Hop! Piłka odleciała! | Hopp! Bollen flög iväg! | OK |
| [rad 20] | Potrzebna jest zatyczka | Det behövs en propp | OK |
| [rad 23] | A kto tam jest w trzcinach? | Men vem är där i vassen? | OK |
| [rad 25] | Bawimy się razem: raz, dwa, trzy! | Vi leker tillsammans: ett, två, tre! | OK |
| [rad 30] | Ale daleko! Gdzie jest piłka? | Så långt! Var är bollen? | OK |
| [rad 33] | Coś czerwonego! Poziomki | Något rött! Smultron | OK |
| [rad 36] | Ojej! Wszystkie się poturlały | Oj! Alla rullade iväg | OK |
| [rad 37] | Tylko jedna kreska? Co to będzie? | Bara ett streck? Vad blir det? | OK |
| [rad 40] | Jedna, dwie, trzy poziomki | Ett, två, tre smultron | OK |
| [rad 43] | Dla kaczuszki, dla żabki i dla ciebie | Till ankungen, till grodan och till dig | OK |
| [rad 46] | Ale to był piękny letni dzień! | Vilken fin sommardag det var! | OK |
| [rad 49] | Pa, pa, żabko! | Hej då, grodan! | OK |

### 068 Marchewka w książeczce

| del | text | betyder (svenska) | utfall |
|---|---|---|---|
| Miniatyr | Poznaj wiosnę / Siejemy marchewkę | Lär känna våren / Vi sår morötter | OK (rättad) |
| Titel | Bajka o myszce 🥕🐭 Marchewka w książeczce \| Spokojne bajki dla maluchów \| Mała Kredka | Saga om musen, Moroten i boken \| Lugna sagor för småbarn \| Mała Kredka | OK |
| Text | Zobacz, książeczka! | Titta, en bok! | OK |
| Text | W środku jest wiosna, a grządka jest pusta. | Inuti är det vår, och odlingslådan är tom. | OK |
| Text | Co tu urośnie? | Vad ska växa här? | OK |
| Text | Kredka rysuje torebkę z nasionkami marchewki. | Kritan ritar en påse med morotsfrön. | OK |
| Text | Cześć, myszko! | Hej, musen! | OK |
| Text | Kopiemy: jeden, dwa, trzy dołki. | Vi gräver: en, två, tre gropar. | OK (rättad) |
| Text | Jedno nasionko… pyk! | Ett frö … plopp! | OK |
| Text | Nasionkom chce się pić, więc kredka rysuje chmurkę. | Fröna är törstiga, så kritan ritar ett moln. | OK |
| Text | Kap, kap. | Dropp, dropp. | OK |
| Text | Oj, mokry nosek! | Oj, blöt nos! | OK |
| Text | Dobranoc, myszko! | God natt, musen! | OK |
| Text | Dzień dobry! | God morgon (god dag)! | OK |
| Text | Są już zielone listki. | Nu finns det gröna blad. | OK |
| Text | Ciągniemy, ciągniemy… hop! | Vi drar, vi drar … hopp! | OK |
| Text | Malutka marchewka, potem większa. | En pytteliten morot, sedan en större. | OK |
| Text | Ale ostatnia nie chce wyjść! | Men den sista vill inte komma upp! | OK |
| Text | A kto tam kopie? | Men vem gräver där? | OK |
| Text | To mały kret! | Det är en liten mullvad! | OK |
| Text | Myszka ciągnie, kret pcha. | Musen drar, mullvaden knuffar. | OK |
| Text | Och, jaka wielka marchewka! | Åh, vilken jättestor morot! | OK |
| Text | Chrup, chrup… mniam! | Knapra, knapra … mums! | OK |
| Text | Rysowana książeczka pop-up dla małych dzieci w wieku około 1–3 lat: krótkie zdania, dużo powtórzeń i czas, żeby wszystkiemu się przyjrzeć. | Tecknad popup-bok för små barn i åldern ca 1–3 år: korta meningar, mycket upprepning och tid att titta på allt. | OK |
| Text | Do wspólnej zabawy: co rysuje kredka? | Att leka tillsammans: vad ritar kritan? | OK |
| Text | Która marchewka jest największa? | Vilken morot är störst? | OK |
| Text | Kto kopie pod ziemią? | Vem gräver under jorden? | OK |
| Text | Liczymy też do trzech. | Vi räknar också till tre. | OK |
| 0:00 | Książeczka! W środku jest wiosna | En bok! Inuti är det vår | OK |
| [rad 04] | Kredka rysuje. Co to będzie? | Kritan ritar. Vad blir det? | OK |
| [rad 06] | Cześć, myszko! | Hej, musen! | OK |
| [rad 47] | Łopatka! Kopiemy trzy dołki | En spade! Vi gräver tre gropar | OK (rättad) |
| [rad 10] | Jedno nasionko… pyk! | Ett frö … plopp! | OK |
| [rad 14] | Nasionkom chce się pić. Kredka rysuje chmurkę | Fröna är törstiga. Kritan ritar ett moln | OK |
| [rad 17] | Kap, kap. Mokry nosek! | Dropp, dropp. Blöt nos! | OK |
| [rad 19] | Zajrzymy pod ziemię? | Ska vi titta under jorden? | OK |
| [rad 22] | Dobranoc, myszko! | God natt, musen! | OK |
| [rad 23] | Dzień dobry! Zielone listki | God morgon! Gröna blad | OK |
| [rad 25] | Która marchewka jest największa? | Vilken morot är störst? | OK |
| [rad 27] | Ciągniemy, ciągniemy… hop! | Vi drar, vi drar … hopp! | OK |
| [rad 32] | Oj! Marchewka nie chce wyjść | Oj! Moroten vill inte komma upp | OK |
| [rad 34] | A kto tam kopie? | Men vem gräver där? | OK |
| [rad 38] | Jaka wielka marchewka! Chrup, chrup | Vilken jättestor morot! Knapra, knapra | OK |
| [rad 41] | Pa, pa, myszko! | Hej då, musen! | OK |
