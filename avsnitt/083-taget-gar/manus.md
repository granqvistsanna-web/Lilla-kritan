# Avsnitt 083 – Tåget går (Kritans musik)

Tredje filmen i **Kritans musik**, efter receptet [`format/kritans-musik.md`](../../format/kritans-musik.md), sorten **vi åker**. Sanna valde tåget 2026-12-13 bland tre idéer. Sångtexten är godkänd, resten är **förslag** tills hon har godkänt planen.

## Status

| Grind | Status |
|---|---|
| 0 · Sångtext | ✅ Sanna 2026-12-13 (*"Ja, den är klar"*) |
| 0 · Plan (bilderna, backen, tuppen, stationen) | ⏳ **väntar på Sanna** |
| Sången | ✅ Sannas tagning 2026-12-13 (*Lilla tåget går*), `sang.mp3`, 1:41, 98 slag per minut, oförändrad. Hela texten är med. Mellanspelet är 9,5 s (0:31–0:40) och utklangen 11 s (1:30–1:41), alltså dansar saken ensam i utklangen i stället för i mellanspelet (förslag) |
| 1 · Körprov | ⏳ **väntar på Sanna**: `film/korprov-083.mp4`, 12,8 s ("hjulen rullar" och refräng 1), `--kontroll` utan fel. Musen lyfter en arm på slag 1 och den andra på slag 2 i *tuff, tuff, tuff* (orden ligger för tätt för en arm per *tuff*) |
| 1 · Stillbilder | – |
| 2 · Förhandsvisning | – |
| 3 · Slutrendering | – |

## Kort

| | |
|---|---|
| **Sort** | vi åker |
| **Figur** | musen ([`musen-mille`](../../karaktarer/musen-mille.md)), kör loket |
| **Vän** | lammet ([`lammet-ludde`](../../karaktarer/lammet-ludde.md)), väntar på stationen och åker sedan med i vagnen |
| **Statist** | tuppen (`assets/rekvisita/tupp/`), bara på toppen av backen. Fyra tagningar finns i `original/`, ingen är vald eller utklippt än |
| **Saken** | blåa tåget (`assets/rekvisita/taget-blatt/`, från 012): öppet lok och öppen vagn, delade i fram och bak, hjulen för sig |
| **Platser** | ängen med rälsen → stationen → backen → hem |
| **Refrängens krok** | *Tuff, tuff, tuff, tåget går* |
| **Det som förändras** | refräng 1 musen ensam, refräng 2 lammet är med, refräng 3 efter backen, på väg hem i kvällsljus |
| **Mellanspelet** | musen och lammet dansar på perrongen (9,5 s). De små blåa tågen på gul botten ligger i utklangen |
| **Stora ögonblicket** | backen: sakta, sakta upp, stilla ett slag på toppen där tuppen står, och ner med armarna i luften på *"Ner, ner, ner"* |
| **Intro** | titeln **Tåget går** bokstav för bokstav i himlen. En rökpuff stiger upp bredvid den, kameran följer röken ner till loket |
| **Nytt att göra** | **stationen** (en låg perrong med ett litet tak, utan text). Rälsen och röken ritas i kod |

## Skillnaden mot Blå sången (012)

012 har samma tåg, men där är kroken tunneln (*"Var är tåget?" "Tittut!"*) och blåa saker i vagnarna. Här finns **ingen tunnel, inget tittut och inga färger**. Det handlar om att åka, hämta en kompis och ta sig upp för backen.

## Refrängens koreografi

Samma varje gång.

| Rad | Musen | Barnet i soffan |
|---|---|---|
| *Tuff, tuff, tuff* | armarna fram i tur och ordning, en per *tuff* | samma |
| *tåget går* / *på sitt spår* | gungar åt ena sidan, sedan åt andra | samma |
| *Tut, tut, tut* (sista raden) | drar i visslan, ett drag per *tut* | drar i visslan |

I refräng 2 och 3 gör lammet samma sak i vagnen, ett halvt slag efter.

## Bild för bild

Tiderna är uppmätta i `storyboard/takt.mjs`.

| Del | Sången | Bilden |
|---|---|---|
| Intro | – | Himlen, titeln, rökpuffen. Kameran följer röken ner till loket, musen vinkar |
| Vers 1 | Hoppa på, hoppa på | Musen skuttar upp i loket |
| | nu ska lilla tåget gå! | Helbild på tåget, första rökpuffen |
| | Vinka så, vinka så | Musen vinkar, en gång per *vinka* |
| | hjulen rullar, två och två! | Närbild: hjulen börjar rulla |
| **Refräng 1** | Tuff, tuff, tuff, tåget går … | Koreografin. Träd, staket och blommor åker förbi |
| Vers 2 | Sakta in, sakta in | Landskapet saktar in |
| | till stationen, stor och fin! | Stationen kommer in från höger, tåget stannar på *fin* |
| | Lilla lamm, lilla lamm | Lammet kikar fram bakom stationen, en gång på varje sida |
| | kom fram, kom fram, kom fram! | Ett skutt närmare på varje *fram*, stor närbild på det sista |
| Mellanspel | (9,5 s) | De dansar på perrongen |
| Vers 3 | Hoppa på, hoppa på | Musen i loket på första, lammet i vagnen på andra |
| | nu är vi två, nu är vi två! | Närbild på musen, sedan på lammet |
| | Vinka så, vinka så | Båda vinkar |
| | nu ska lilla tåget gå! | Helbild, tåget rullar i väg |
| **Refräng 2** | Tuff, tuff, tuff, tåget går … | Koreografin, båda två. Backen syns längst bort |
| Backen | Upp, upp, upp, backen upp | Tåget lutar uppåt, ett ryck och en stor rökpuff på varje *upp* |
| | upp, upp, upp, hej på dig, tupp! | Långsammare. På toppen står tuppen, tåget stannar ett slag och alla tittar på varandra |
| | Ner, ner, ner, backen ner | Ner i fart, armarna i luften, öronen fladdrar, båda skrattar |
| | ner, ner, ner, vad vi ser! | Helbild över landskapet, stationen syns igen |
| **Refräng 3** | Tuff, tuff, tuff, tåget går … | Koreografin i varmt kvällsljus |
| Slut | Tut, tut, tut, nu är det slut | Tre drag i visslan, tåget stannar på *slut* |
| | tut, tut, tut, vi hoppar ut! | De skuttar av på *ut* |
| | Hej, hej, hej, hej då till dig | Lammet vinkar till barnet, nära |
| | hej, hej, hej, vinka till mig! | Musen vinkar, sedan båda |
| Utklang | (11 s) | Små blåa tåg på gul botten med kritring, sedan dans, båda vinkar ca 3 s, mjuk kritring runt musens ansikte till svart |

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

`scener/landet/landet.js` är förlagan: rullande remsor, `FART`, hjulen som följer vägen, `backe()` och titeln i introt. Nytt i koden: rälsen, loket och vagnen i stället för traktorn och släpet, två figurer i karen samtidigt och en högre backe.
