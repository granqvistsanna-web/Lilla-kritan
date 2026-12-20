# Avsnitt 101 – Var är mamma? · manus 5 (serie, del 1) · UTKAST 3

**Avsnittet på en rad:** en liten rosa dino ploppar ut ur en buske, vi möter mamma och syskonen, familjen ska gå till vattenfallet, dinon leker med en trollslända och somnar. När dinon vaknar svarar mamma långt bort, och dinon bestämmer sig för att gå dit.

Sanna 2026-12-20: *"I want to be able to create a series. each episode will be about 2-5 min and have a cliff hanger. first episode will be introduction."*, *"close crops camera shots, anticipation, polished animations, reactions from dino. make it look more like a cartoon for kids and not a game graphic"* *"need to be easy to animate and feel nice story"* och *"i think we should skip the kritan ritar from this"*.

Manus 4 är arkiverat i [`arkiv/manus-4/`](arkiv/manus-4/README.md) (Sanna 20/12).

## Berättelsen

1. **Dinon först.** Hjälten är i bild efter 10 s och vi ser allt genom dinon: mamma är stegen som hörs och halsen som går upp, upp, upp.
2. **Ingen lämnar någon.** Familjen ska till vattenfallet och går i väg genom ormbunkarna. Dinon går sist, får syn på trollsländan och blir kvar. Ingen har gjort fel.
3. **Slutet är glatt.** Mamma svarar och dinon vet vart den ska. Det som lockar till nästa del är nyfikenhet (något dunsar bland ormbunkarna), inte oro.
4. **Samma form i varje del:** ett hinder, en ny dinosaurie som hjälper till, och till sist ropar dinon och mamma svarar lite närmare.
5. **Kritan ritar inte i berättelsen.** Ingen krita i bild och inget som ritas fram.

Reglerna som förut: inga djurnamn, inget läskigt, handlingen före repliken, orden *ensam* och *vilse* sägs inte, sovande figurer ligger på sidan och blundar.

## Manuset

Berättare: Brage, i nutid, med i stunden. Dinosaurierna låter bara (rop, pip, gäsp).

```
01-for-lange-sedan    [warm] För länge, länge sedan, långt innan du och jag fanns, låg en grön dal.
02-busken             [curious] Men vänta. Något rör sig i busken.
03-liten-dino         [happy] En liten dino! Rosa och glad.
04-tunga-steg         [curious] Lyssna! Tunga steg. Duns … duns.
05-det-ar-mamma       [happy] Det är mamma! Mamma är en brontosaurus, med en lång, lång hals.
06-hogst-upp          [warm] Hon når bladen högst upp i trädet. Mums.
07-syskonen           [happy] Och där är dinons syskon. Hej, hej!
08-vattenfallet       [warm] I dag ska hela familjen gå till vattenfallet. Mamma går först.
09-vad-ar-det         [curious] Men dinon har fått syn på något.
10-trollslanda        [happy] En blå trollslända!
11-vad-den-hoppar     [playful] Oj, vad dinon hoppar!
12-leker-och-leker    [warm] Dinon leker och leker. Tills benen blir trötta.
13-vila-ogonen        [warm] Dinon ska bara vila ögonen. En liten, liten stund.
14-somnade            [playful] Oj. Dinon somnade.
15-alldeles-tyst      [curious] När dinon vaknar är det alldeles tyst.
16-var-ar-mamma       [curious] Var är mamma?
17-det-ar-mamma-2     [happy] Lyssna! Det är mamma. Långt, långt bort.
18-dit-ska-dinon      [warm] Hon är vid vattenfallet. Dit ska dinon gå.
19-vagen              [warm] Vägen går rakt in bland de höga ormbunkarna.
20-nagot-dunsar       [curious] Lyssna! Något dunsar där inne.
21-nasta-gang         [warm] Vem det är, får vi se nästa gång.
```

Läsningen är ca 80 s. Filmen blir ca 2 min 30 s.

## Inspelat (Sanna 2026-12-20: "record manus")

En tagning med Brage (`nEJYXtiAMFuP7hh9yoi4`, eleven_v4, stability 0,4, 1 008 tecken, 1:07) i `assets/ljud/roster/var-ar-mamma-5/`, delad med `dela-tagning.py`, ostädad. Texten i [`rost-5.txt`](rost-5.txt). Whisper hörde 04, 15 och 16 annorlunda än manus; Sanna lyssnade och godkände dem (*"They sound fine"*).

Storyboard: [`storyboard-5/index.html`](storyboard-5/index.html) (skisser i kod, 29 bilder).

## Lätt att animera

Sex fasta kameralägen. Samma läge används om och om igen, så ljus, bakgrund och utsnitt görs en gång.

| Läge | Utsnitt | Bakgrund | Används |
|---|---|---|---|
| **A** Dalen | hel | lagren som finns (berg, kullar, vattenfall) | 2 gånger |
| **B** Dinon nära | nära, bara huvud och hals | mjukt grönt färgfält, två oskarpa blad | 12 gånger |
| **C** Dinon vid busken | halv, hela kroppen från sidan | busken och marken | 7 gånger |
| **D** Mamma uppe | nära, huvudet vid trädkronan | himmel och lövverk | 2 gånger |
| **E** Ormbunkskanten | halv | en vägg av ormbunkar, himmel över | 4 gånger |
| **F** Marken | detalj | bara marken | 1 gång |

Det som gör det lätt:

- **Nästan ingen gång.** I läge B syns inga ben. Familjen går bakom ormbunkarna (läge E), så bara huvuden och halsar glider förbi ovanför bladen.
- **En figur i taget.** Bara två bilder har fler än en figur i rörelse, och där syns bara huvuden.
- **Ingen beröring** mellan figurer. Trollsländan surrar framför nosen, den landar inte.
- **Mamma är mest ett huvud.** Hela mamma syns aldrig i rörelse: en fot (läge F) och huvudet (läge D).
- **Ansiktet gör jobbet:** blinkning, blick, ögonbryn och fyra munnar (leende, o, gäsp, liten mun).

## Scenplan

**Nytt** = animation som inte finns. **Finns** = rörelsen finns i `utkast-5/` och kan flyttas hit. **Ansikte** = bara ögon, mun och huvud.

| Bild | Läge | Det vi ser | Röst / ljud | Arbete |
|---|---|---|---|---|
| 1 | A | Dalen, stilla, molnen rör sig | 01 | finns |
| 2 | C | Busken i morgonljus. Titeln ovanför | jingel | bara titeln |
| 3 | C | Busken skakar. Två ögon i lövverket | 02 | nytt, litet |
| 4 | C | Dinon ploppar ut och landar med en liten studs | plopp, 03 | nytt |
| 5 | B | Dinon blinkar, ler stort, skakar av sig ett blad | pip | ansikte |
| 6 | F | En vattenpöl. Ringar i takt med stegen | 04 | nytt, litet |
| 7 | B | Dinon lyssnar, tittar upp, upp, upp. Munnen blir ett o | – | ansikte |
| 8 | D | Mammas huvud glider in uppifrån, blinkar, ler | 05 | ansikte |
| 9 | D | Hon tar ett blad och tuggar med hela kinden | 06, tugg | finns (rad 06) |
| 10 | E | Två små huvuden poppar upp över ormbunkarna, ett i taget | 07, plopp plopp | nytt, litet |
| 11 | B | Dinon pipar glatt tillbaka | pip | ansikte |
| 12 | E | Mamma ropar. Hennes hals och de två små huvudena glider i väg åt höger ovanför ormbunkarna | mammas rop, 08 | nytt, litet |
| 13 | B | Dinon ska följa efter, men blicken fastnar. Huvudet stannar | 09 | ansikte |
| 14 | B | Trollsländan surrar framför nosen. Dinon skelar | 10, surr | finns (rad 07) |
| 15 | C | Dinon hukar, rumpan vickar, och hoppar efter. Tre hopp, missar varje gång | 11 | finns (rad 08), putsas |
| 16 | B | Dinon skrattar, andfådd | pip | ansikte |
| 17 | C | Hoppen blir lägre. Trollsländan flyger upp ur bild | 12 | finns, kortas |
| 18 | B | Stor gäsp. Ögonlocken faller, rycker upp, faller | gäsp, 13 | ansikte |
| 19 | C | Dinon ligger på sidan vid busken och andas lugnt | 14, snusande | nytt (en pose) |
| 20 | C | Samma bild i varmare ljus. Ett blad singlar ner på nosen | 15 | bara ljus och ett blad |
| 21 | B | Ett öga öppnas, sedan det andra. Dinon tittar åt vänster och höger, leendet försvinner | 16 | ansikte |
| 22 | B | Dinon drar efter andan och ropar. Väntar. Lyssnar | rop, 2 s tystnad | finns (rad 11) |
| 23 | B | Mammas rop långt bort. Stora ögon, leendet kommer tillbaka | mammas rop, 17 | ansikte |
| 24 | A | Dalen: vattenfallet glimmar långt bort | 18 | finns (rad 12) |
| 25 | B | Dinon tittar mot vattenfallet, tar ett djupt andetag och nickar | – | finns (rad 13) |
| 26 | E | Dinon står liten framför väggen av ormbunkar och tittar upp | 19 | en pose |
| 27 | E | Bladen skakar till på ett ställe | duns, 20 | nytt, litet |
| 28 | B | Dinon lägger huvudet på sned och tittar på oss | 21 | ansikte |
| 29 | – | Slutkort | jingel | – |

**Summa:** 29 bilder, ca 2 min 30 s. 11 är bara ansikte, 7 finns redan, 2 är större nya rörelser (4 och 19).

## Tecknad film, inte spel

1. **Klipp i stället för åkningar.** Kameran står still i varje bild.
2. **Mest närbilder.** Läge B är hemmet. Helbilden visar bara platsen.
3. **Förväntan före varje rörelse:** huk före hopp, andetag före rop, blicken före huvudet.
4. **Reaktion efter varje händelse:** en egen bild på dinons ansikte.
5. **Poser som hålls,** korta snabba övergångar, kroppen trycks ihop i landningen och sträcks i hoppet.
6. **Lugn bakgrund** bakom närbilderna.

## Serien (förslag)

Varje del: ett hinder, en ny dinosaurie som hjälper till, och till sist svarar mamma lite närmare.

| Del | Hinder | Ny vän | Hjälpen | Lockar till nästa |
|---|---|---|---|---|
| 1 | – (vi lär känna alla) | – | – | något dunsar bland ormbunkarna |
| 2 | ormbunkarna är för höga | triceratopsen | en stor sten att stå på, som triceratopsen visar | fotspår på en stig |
| 3 | något nytt, t.ex. en bäck | en ny dinosaurie | t.ex. den nya vännen bär dinon över | vattenfallet hörs |
| 4 | – | – | – | familjen tillsammans vid vattenfallet |

Del 2 är mitten av manus 4 och animationen finns till stor del, men stenen ritas inte längre av kritan. Efter del 4 kan ett nytt äventyr börja med familjen samlad.

## Att bestämma

1. **Syskonen** säger *"Hej, hej!"* genom berättaren (rad 07). Stryk om det blir för mycket.
2. **Del 3** behöver ett nytt hinder och en ny dinosaurie. Bäcken och bron är bara ett exempel.
3. **Titel:** serien heter *Kritans dinoäventyr* i dag. Ska *Kritans* stå kvar när kritan inte är med i berättelsen?
4. **Kritan i resten av serien.** Jag har tagit bort den ur alla delar. Säg till om den bara skulle bort ur del 1.
