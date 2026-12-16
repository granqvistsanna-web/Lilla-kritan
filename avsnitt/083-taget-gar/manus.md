# Avsnitt 083 – Tåget går (Kritans musik)

Tredje filmen i **Kritans musik**, efter receptet [`format/kritans-musik.md`](../../format/kritans-musik.md), sorten **vi åker**. Sanna valde tåget 2026-12-13 bland tre idéer. Sångtexten och körprovet är godkända.

## Status

| Grind | Status |
|---|---|
| 0 · Sångtext | ✅ Sanna 2026-12-13 (*"Ja, den är klar"*) |
| 0 · Plan | ✅ Sanna 2026-12-13 (*"Ja, bygg vidare"* på körprovet). Titeln är **Tåget går** (Sanna 2026-12-13), i rött |
| Sången | ✅ Sannas tagning 2, 2026-12-13 kväll (*"use this for lilla tåget"*), `sang.m4a`, 1:50, 102 slag per minut, oförändrad. Samma text. 10 s musik före sången, mellanspelet 9,4 s (0:39–0:48), fyra slag utan ord efter *vad vi ser* och utklang från 1:39 med *"hej hej, vinka till mig"* en gång till. Tagning 1 ligger i `sang-forra.mp3` tills den nya filmen är godkänd |
| 1 · Körprov | ✅ Sanna 2026-12-13 (*"Ja, bygg vidare"*). Ljuset en aning varmare än `DAGSLJUS` (*"light looks a tiny bit cold"*). Musen lyfter en arm på slag 1 och den andra på slag 2 i *tuff, tuff, tuff*, orden ligger för tätt för en arm per *tuff* |
| 2 · Förhandsvisning 1 | Sannas feedback 2026-12-13: *"looks a bit too bright"* (ljuset sänkt ca 8 %, samma värme), *"i need intro music"* (filmen börjar med sångens eget intro från första rutan, `FORE` 0), *"a bit more minimal train stop house"* (bara vägg, tak, dörr och klocka), *"make train 1.40 look more like trains"* (två hela tåg på räls, lok och två vagnar, i stället för fem lösa lok) |
| 2 · Förhandsvisning 2 | Sannas feedback 2026-12-14: *"sky blue is looking a bit pale"* (klarblå himmel, `#4DB2EE`). Stationshuset är nu Flow-bilden i trä (*"build house 3"*, [`stationshus`](../../rekvisita/stationshus.md)) med en klocka som går i takt, och det står nya blommor och grästuvor längs spåret ([`blomgrupper`](../../rekvisita/blomgrupper.md), [`grastuvor`](../../rekvisita/grastuvor.md)). Mjukare kontaktskuggor, som 082 |
| 2 · Förhandsvisning 3 | Sannas feedback 2026-12-14: *"video looks a bit pale"* (mättad himmel `#2FA3EC`, grönare kullar, och `saturate(1.14) contrast(1.06)` på hela bilden i `spar/index.html`), *"polish kerning of letters so they dont touch as much"* (å stod för nära g, parkerningen Tå hamnade på fel bokstav i `titeln()`. Rättat, och bokstäverna har lite mer luft), *"song sings två och två so maybe hjul should be 2 not 3"* (loket har två hjul, `LOKFRAM`; 012:s tågbild är orörd), *"dont animate clock"* (klockan står på tio över tio), *"skip this scene"* om de små tågen på gul botten (borttagna, de dansar på perrongen hela utklangen) |
| 2 · Förhandsvisning 4 | Sannas feedback 2026-12-14: 0:08 *"zoom in on mouse happy kawaii wave"* (närbild `musHej`, musen blundar glatt, vinkar högt och vaggar på slagen, armen som inte vinkar hänger vid sidan, även i slutet), 0:43 *"zoom in"* (kameran går närmare dansen, `dansN`) |
| 2 · Förhandsvisning 5 | Sannas feedback 2026-12-14: 0:38 *"make house larger"* (trästationen 0,62 → 0,84 hög, lammet kikar fram längre ut), 1:09 *"closer view on tupp"* (klipp till närbild `tuppN` på *upp*, sedan glider kameran ut till musen som vinkar), 1:34 *"another house with different look here"* (gult hus med rött tak och klocktorn vid hemstationen, [`stationshus`](../../rekvisita/stationshus.md)) |
| 2 · Förhandsvisning 6 | ✅ Sanna 2026-12-14 (*"083 looks good"*) |
| Miniatyr | ⏳ **väntar på Sanna**: `thumbnail/miniatyr-strimma.png` (hjälten: `thumbnail/hjalte.mjs`, musen i loket och lammet i vagnen; stationstakets gula, eftersom 012 har blå strimma och samma tåg). Omgjord 2026-12-14 med trästationen bakom tåget och den klarblå himlen (Sanna: *"redo the 083 thumbnail with the new station"*). Sanna vill att det ska synas bättre att det är en sång: noten som klistermärke vald (*"A, note sticker"*, skisserna i `thumbnail/skiss/sang-markering.png`), `sang: 1` i `verktyg/miniatyr.html`. Byt `tid` när slutfilmens längd är klar |
| 3 · Slutrendering | ✅ 2026-12-16 i molnet (efter blomändringen 15/12), `film/avsnitt-083.mp4` (satt-ihop-musik.sh), privat på YouTube. `film/slutrender-083.mp4` (14/12) är gammal |

## Kort

| | |
|---|---|
| **Sort** | vi åker |
| **Figur** | musen ([`musen-mille`](../../karaktarer/musen-mille.md)), kör loket |
| **Vän** | lammet ([`lammet-ludde`](../../karaktarer/lammet-ludde.md)), väntar på stationen och åker sedan med i vagnen |
| **Statist** | tuppen (`assets/rekvisita/tupp/`), bara på toppen av backen. Sannas val, tagning 2 (2026-12-06), ögat och den vita kanten i kod |
| **Saken** | blåa tåget (`assets/rekvisita/taget-blatt/`, från 012): öppet lok och öppen vagn, delade i fram och bak, hjulen för sig |
| **Platser** | ängen med rälsen → stationen → backen → hem |
| **Refrängens krok** | *Tuff, tuff, tuff, tåget går* |
| **Det som förändras** | refräng 1 musen ensam, refräng 2 lammet är med, refräng 3 efter backen, hem förbi solrosorna (inget kvällsljus: sången handlar inte om kväll) |
| **Mellanspelet** | musen och lammet dansar på perrongen (9,4 s). Ingen scen med bara tåg (Sanna 2026-12-14: *"skip this scene"*) |
| **Stora ögonblicket** | backen: sakta, sakta upp, stilla ett slag på toppen där tuppen står, och ner med armarna i luften på *"Ner, ner, ner"* |
| **Intro** | titeln **Tåget går** bokstav för bokstav i himlen. En rökpuff stiger upp bredvid den, kameran följer röken ner till loket |
| **Nytt att göra** | **stationen** (en låg perrong och ett enkelt hus med klocka, utan text). Rälsen och röken ritas i kod |

## Skillnaden mot Blå sången (012)

012 har samma tåg, men där är kroken tunneln (*"Var är tåget?" "Tittut!"*) och blåa saker i vagnarna. Här finns **ingen tunnel, inget tittut och inga färger**. Det handlar om att åka, hämta en kompis och ta sig upp för backen.

## Refrängens koreografi

Samma varje gång.

| Rad | Musen | Barnet i soffan |
|---|---|---|
| *Tuff, tuff, tuff* | en arm upp på slag 1, den andra på slag 2 | samma |
| *tåget går* / *på sitt spår* | gungar åt ena sidan, sedan åt andra | samma |
| *Tut, tut, tut* (sista raden) | drar i visslan, ett drag per *tut* | drar i visslan |

I refräng 2 och 3 gör lammet samma sak i vagnen, ett halvt slag efter.

## Bild för bild

Tiderna är uppmätta i `storyboard/takt.mjs`.

| Del | Sången | ✅ Sannas tagning 2, 2026-12-13 kväll (*"use this for lilla tåget"*), `sang.m4a`, 1:50, 102 slag per minut, oförändrad. Samma text. 10 s musik före sången, mellanspelet 9,4 s (0:39–0:48), fyra slag utan ord efter *vad vi ser* och utklang från 1:39 med *"hej hej, vinka till mig"* en gång till. Tagning 1 ligger i `sang-forra.mp3` tills den nya filmen är godkänd |
|---|---|---|
| Intro | musik i 10 s | Himlen, titeln, rökpuffen. Kameran följer röken ner till loket, musen vinkar |
| Vers 1 | Hoppa på, hoppa på | Musen skuttar upp i loket |
| | nu ska lilla tåget gå! | Helbild på tåget, första rökpuffen |
| | Vinka så, vinka så | Musen vinkar, en gång per *vinka* |
| | hjulen rullar, två och två! | Närbild: hjulen börjar rulla |
| **Refräng 1** | Tuff, tuff, tuff, tåget går … | Koreografin. Träd, staket och blommor åker förbi |
| Vers 2 | Sakta in, sakta in | Landskapet saktar in |
| | till stationen, stor och fin! | Stationen kommer in från höger, tåget stannar på *fin* |
| | Lilla lamm, lilla lamm | Lammet kikar fram bakom stationen, en gång på varje sida |
| | kom fram, kom fram, kom fram! | Ett skutt närmare på varje *fram*, stor närbild på det sista |
| Mellanspel | (9,4 s) | De dansar på perrongen |
| Vers 3 | Hoppa på, hoppa på | Musen i loket på första, lammet i vagnen på andra |
| | nu är vi två, nu är vi två! | Närbild på musen, sedan på lammet |
| | Vinka så, vinka så | Båda vinkar |
| | nu ska lilla tåget gå! | Helbild, tåget rullar i väg |
| **Refräng 2** | Tuff, tuff, tuff, tåget går … | Koreografin, båda två. Backen syns längst bort |
| Backen | Upp, upp, upp, backen upp | Tåget lutar uppåt, ett ryck och en stor rökpuff på varje *upp* |
| | upp, upp, upp, hej på dig, tupp! | Långsammare. På toppen står tuppen, tåget stannar ett slag och alla tittar på varandra |
| | Ner, ner, ner, backen ner | Ner i fart, armarna i luften, öronen fladdrar, båda skrattar |
| | ner, ner, ner, vad vi ser! | Helbild, solrosorna kommer in. I de fyra slagen utan ord vinkar båda åt dem |
| **Refräng 3** | Tuff, tuff, tuff, tåget går … | Koreografin, solrosor längs spåret |
| Slut | Tut, tut, tut, nu är det slut | Tre drag i visslan, tåget stannar på *slut* |
| | tut, tut, tut, vi hoppar ut! | De skuttar av på *ut* |
| | Hej, hej, hej, hej då till dig | Lammet vinkar till barnet, nära |
| | hej, hej, hej, vinka till mig! | Musen vinkar, sedan båda |
| Utklang | (10 s) | Dans på perrongen, kameran glider ut så att hela tåget syns och in igen, båda vinkar på *vinka till mig*, mjuk kritring runt musens ansikte till svart |

Backen ska kännas rolig, aldrig läskig: rund, mjuk och kort, och båda är glada hela vägen.

## Sångtexten

Ca 100 slag per minut, ungefär 2:10–2:30. Egen text. Omskriven 2026-12-13 efter Sannas *"more rhymes, more repetition"*: alla rader rimmar, och varje rad börjar med ett ord som upprepas.

```
[Intro]

[Verse]
Hoppa på, hoppa på,
nu ska lilla tåget gå!
Vinka så, vinka så,
hjulen rullar, två och två!

[Chorus]
Tuff, tuff, tuff, tåget går,
tuff, tuff, tuff, på sitt spår!
Tuff, tuff, tuff, tåget går,
tut, tut, tut, på sitt spår!

[Verse]
Sakta in, sakta in,
till stationen, stor och fin!
Lilla lamm, lilla lamm,
kom fram, kom fram, kom fram!

[Instrumental Break]

[Verse]
Hoppa på, hoppa på,
nu är vi två, nu är vi två!
Vinka så, vinka så,
nu ska lilla tåget gå!

[Chorus]
Tuff, tuff, tuff, tåget går,
tuff, tuff, tuff, på sitt spår!
Tuff, tuff, tuff, tåget går,
tut, tut, tut, på sitt spår!

[Bridge]
Upp, upp, upp, backen upp,
upp, upp, upp, hej på dig, tupp!
Ner, ner, ner, backen ner,
ner, ner, ner, vad vi ser!

[Final Chorus]
Tuff, tuff, tuff, tåget går,
tuff, tuff, tuff, på sitt spår!
Tuff, tuff, tuff, tåget går,
tut, tut, tut, på sitt spår!

[Outro]
Tut, tut, tut, nu är det slut,
tut, tut, tut, vi hoppar ut!
Hej, hej, hej, hej då till dig,
hej, hej, hej, vinka till mig!

[End]
```

## Stilen

```
Happy acoustic children's song in Swedish, steady 100 BPM, 4/4, light chugging train rhythm from brushed snare and shaker, bright ukulele, round upright bass, plucky marimba, soft handclaps and glockenspiel in the chorus. One warm, smiling adult female singer with very clear Swedish diction, a small group joins in on the chorus. Very simple nursery melody, the same melody in every chorus, easy for toddlers to sing along. Short instrumental intro. The instrumental break is about 20 seconds, a bouncy dance on marimba and ukulele without singing. The bridge climbs step by step in pitch, pauses for one beat at the top, then runs playfully downwards. Same tempo all the way. Warm ending where the last chord rings out. Acoustic, cosy and playful, no real train sounds.
```

## Ljud

Sången starkast. Svaga effekter som finns: `visselpipa-upp` på *tut* bara om sången inte täcker det, `hopp-mjuk`, `jippi-4` på toppen. Inget `tuff-tuff`, eftersom refrängen sjunger det.

## Från 082

`scener/landet/landet.js` är förlagan: rullande remsor, `FART`, hjulen som följer vägen, `backe()` och titeln i introt. Nytt i koden (`scener/spar/spar.js`): stationen, rälsen, loket och vagnen i stället för traktorn och släpet, två figurer i karen samtidigt (`ny()`, `plats()`, `spela()`), en högre backe och scenen med bara tåg (`smatag()`).
