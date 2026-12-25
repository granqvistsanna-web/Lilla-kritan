# Avsnitt 113 – Borsta tänderna i två minuter (plan)

**Status:** att granska 2026-12-25: version v6 ([film/113-forhandsvisning-v6-hel.mp4](film/113-forhandsvisning-v6-hel.mp4), kortet `113-v3`), som v5 men med samma nya tandkräm som i 116 (Sanna 25/12: *"apply the same toothpaste fix to 113"*). Före den v5, som v4 men borstarmen rycker inte längre vid 0:41 (Sanna 25/12: *"arm twiches oddly"*), alltså v3 med tio bildförbättringar men utan fönsterljuset på väggen och golvet (Sanna 25/12: *"remove the window sunlight on wall"*; [film/113-forhandsvisning-v5-hel.mp4](film/113-forhandsvisning-v5-hel.mp4), kortet `113-v3` på feedbacksidan, [visuell-granskning-2026-12-25.md](visuell-granskning-2026-12-25.md)). Bondgårdsversionen med åsnan, hunden och hästen byggs som avsnitt 116 i en egen session; Sanna gör sången i Suno. Före den: förhandsvisningen ([film/113-forhandsvisning-tandkram-hel.mp4](film/113-forhandsvisning-tandkram-hel.mp4), halv upplösning, 2:53 med prenumerera-kortet; Sannas putsrunda 24/12 kväll, nattpassets fixar efter en oberoende granskning och tre tillägg 25/12 på morgonen (skumskägget på "lite mer", ankan som gungar och hoppar, en färg per tandborste) och den nya öppningen 25/12 på förmiddagen (närbild på tuben och tandkrämen, gängad hals, jättetuben som trycker ut rutschkanan, ankans öga) och två tillägg senare samma dag (de som väntar svajar i takt och reagerar, tittut med tassarna på "Var är tänderna?"), valen står sist i [storyboard.md](storyboard/storyboard.md) som "inte sett av Sanna än") ligger på feedbacksidan under Att granska, och två miniatyrer under 113-miniatyr ([thumbnail/](thumbnail/)). YouTube-texterna är ett utkast i [youtube.md](youtube.md). Kvar på Sannas ord: slutrendering i molnet, ljudnivån i slutfilmen, val av miniatyr. Sången är vald av Sanna ([sang.m4a](sang.m4a), 2:46,4) och radtiderna är mätta ([rader.txt](rader.txt)). Texten står i [sang.md](sang.md), prompten i [suno.md](suno.md). Riggarna är klara, provbilderna finns ([provbild/](provbild/)) och Sanna sa "Build the film" 2026-12-24; förhandsvisningen byggs i `fframes/`. Besluten inför bygget står sist i [storyboard.md](storyboard/storyboard.md).

**Rendering:** `fframes/src/main.rs` renderar med en GPU-kontext (`OnePipeline`, 2026-12-25). Med tre (`MaxPerformance`) ritades enstaka bildrutor fel, olika varje gång (en figurs del på en annan, 4–15 rutor per rendering); med en är tre renderingar lika ruta för ruta. Bilderna läses ur `fframes/media-matt/` (varje bild ett eget mått, annars kan lika stora bilder byta plats); kör `python3 fframes/bygg-media.py` när `fframes/media/` ändras. Hela utkastet tar ca 2 min i stället för 50 s. Kontroll efter varje rendering: `python3 fframes/kolla-rutor.py film.mp4` (rutor som sticker ut) och `python3 fframes/jamfor.py a.mp4 b.mp4` (två renderingar av samma sak ska vara lika).

**Två filmer ur samma kod (2026-12-25):** `fframes/` bygger också 116 Borsta tänderna på bondgården med `--features bondgard --bin borsta116`. Allt som hör till djuren ligger i `src/djuren.rs` (113) och `src/djuren_bondgard.rs` (116), rollerna och tiderna i `src/video.rs`. En ändring i `video.rs` gäller båda.

En sång att borsta till: djuren borstar utan uppehåll i två minuter och barnet borstar med. En ny sång, inte ett tema i borstasången (`format/borstasang.md`), men samma badrum, samma tandmun och samma lugna bild.

| | |
|---|---|
| **Titel** | Borsta tänderna i två minuter |
| **Figurer (3)** | **De nya riggarna i Rust** (Sanna 2026-12-24: "use more new lion", "v2 zebra too", "animal with new rust rigs"): lejonet i den släta versionen (`lejonet-lage/premium-v3/`, som ersätter krit-lejonet överallt), zebran v2 (`zebran-zebbe/premium/`), alligatorn v2 (`alligatorn-allie/premium/`). Rust-moduler: `produktion/fframes-bok/src/v2/lage.rs`, `zebbe.rs`, `allie.rs`. Aldrig v1-bilderna i figurmappens rot. Ingen av de tre har varit med i en tandborstvideo |
| **Platser (1)** | Badrummet (`bakgrunder/badrummet.md`). Inget platsbyte |
| **Saker** | handfatet och pallen (finns) · tandborstar som finns: turkos (`tandborsten`), stor (`tandborste-stor`). Nya borstar är rekvisita och görs med Sanna |
| **I kod** | tänderna (matt → vit), skum, en glansstjärna, **tandraden uppe i bild** (se nedan) |
| **Ljud i klippet** | borstljud (`skrubba`), djurens ljud lågt när de kommer in. Sången har ingen lucka för dem |
| **Utsnitt (3)** | helbild · ansiktet (2,8) · munnen (4,0) |
| **Barnet övar på** | borsta uppe, nere, framme och runt · gapa stort · visa tänderna |

## Varför den här sången (mätt 2026-12-24)

149 tandborstvideor på svenska, engelska, tyska och polska plus våra egna kanaler:

- **Längden:** av 65 sånger över 1 miljon visningar är medianen 2:25, och den största gruppen (22) är 2:10–2:40. Det är tandläkarens två minuter plus en kort början och ett kort slut.
- **De spelas medan barnet borstar.** Titlar med "2 minuter" eller "timer" går igen bland de mest sedda, och den upprepade användningen morgon och kväll ger visningarna.
- **Små kanaler som slog igenom** hade djur med stora tänder och en tydlig idé (en flodhäst, en jättedinosaurie, "alla djuren borstar").
- **Vår egen bästa enskilda video är en tandborstsång:** 031 på bondgården, 2 800 visningar (82 per dag), fyra gånger mer än 030 och 033. Den är också vår sång med mest upprepning.
- **Luckan i våra sånger:** i 031 borstar djuren knappt en minut av 2:38. Resten är entréer och ett dansmellanspel på 29 s, så ett barn som borstar med blir utan borstning tre gånger.
- **Shorts ur sångerna gav nästan inget** (8–66 visningar), så den här får inga.

Tandtroll och bakterier är ett vanligt tema bland de mest sedda, men det bryter mot "inget läskigt" och är inte med.

## Formen (ur tagningen)

96 bpm, en takt 2,5 s. Varje rad med eko är två takter (5,0 s). En runda är en vers (2 rader) och refrängen (4 rader), 30 s.

| Tid | Del | Vem | Var i munnen |
|---|---|---|---|
| 0:00–0:07,5 | intro, 3 takter | – | – |
| 0:07,5–0:17,5 | öppning | alla tittar fram | – |
| 0:17,5–0:47,5 | runda 1 | lejonet | uppe |
| 0:47,5–1:17,4 | runda 2 | zebran | nere |
| 1:17,4–1:47,3 | runda 3 | alligatorn | framme, längs den långa tandraden |
| 1:47,3–2:17,2 | runda 4 | alla tre | runt och runt |
| 2:17,2–2:22,2 | musik | alla tre sköljer eller ler | – |
| 2:22,2–2:28,5 | Var är tänderna? + 4 s | stängda munnar | – |
| 2:28,5–2:43 | Där är dom! (flera gånger) | tandleenden, ett i taget | – |
| 2:43–2:46 | Hej då! | vinkning | – |

## Bilden på orden (förslag, inte godkänt)

| Rad | Bild | Utsnitt |
|---|---|---|
| (intro) | badrummet, tandborsten på handfatet, tandkräm på borsten | helbild |
| Nu ska vi borsta tänderna! | de tre tittar fram vid kanten, ett i taget | helbild |
| Lejonet gapar stort och brett! | lejonet har gått in och gapar, matta tänder | ansiktet |
| Borstar uppe, det går lätt! | borsten på övre raden | munnen |
| refrängen | borsten går hit och dit på "hit och dit", en tand i taget blir vit, brett leende på "munnen ler" | ansiktet och munnen, ett klipp per rad |
| Zebran borstar nere sen! | zebran, borsten på nedre raden | ansiktet, munnen |
| Alligatorn har en lång rad! | alligatorn gapar framifrån: munnen går över hela den breda nosen, med dubbelt så många tänder som de andras | helbild |
| Borstar fram och blir så glad! | borsten åker längs hela raden, från ena änden till den andra | ansiktet |
| Nu är alla tre igång! | alla tre bredvid varandra, borstar i takt | helbild |
| Runt och runt till samma sång! | borstarna går i små cirklar | helbild, sedan ansiktena ett i taget i refrängen |
| Var är tänderna? | alla tre med stängda munnar, stilla | helbild |
| Där är dom! | ett tandleende per gång: lejonet, zebran, alligatorn, och om igen | ansiktet, sista gången helbild |
| Hej då! | vinkning (armen bakom kroppen) | helbild |

**Ett djur i bild åt gången** fram till runda 4 (`format/regelbok.md`: referenserna visar oftast en figur). Hårda klipp mellan stillastående utsnitt, ingen studs och inga snurr.

**Den roliga bilden** är alligatorns långa tandrad, och inget mer än den.

**Tandraden uppe i bild (nytt, behöver Sannas ja):** fyra små tänder i rad högst upp, en per runda. En tand blir vit när rundan är klar, så barnet ser hur långt det är kvar. Ingen klocka och inga siffror.

**Inget dansmellanspel.** Tagningen har inget, och djuren ska inte sluta borsta.

## Det som saknas

- **Filmen byggs i fframes** med Rust-riggarna (Sanna 2026-12-24). Alla tre finns i `produktion/fframes-bok/src/v2/` och har tandmunnen ur `delar.rs`.
- **Det släta lejonet i Rust: gjort 2026-12-24.** `lage.rs` ritar nu `premium-v3/`, figurprovet godkänt.
- **Tandborsten i handen: gjord 2026-12-24** på lejonet, zebran och alligatorn, i JS-riggen (posen `borstar`, rörelsen `borsta`) och i Rust (`delar::Borste`). `BORSTARM`: lejonet axel 135, L 138, zebran 130, 121, alligatorn 125, 124, lutning −20 för alla.
- **Alligatorns långa tandrad: gjord 2026-12-24.** Åtta runda tänder per rad (`TANDMUN.antal`, standard 4 för alla andra). Engelska ABC A (`produktion/youtube/alfabet/abc-a-recept-3/`) använder samma alligator och får åtta tänder om den renderas om.
- **Provbilder: gjorda 2026-12-24**, se [provbild/](provbild/) (10 lejonet gapar, 31 alligatorns långa rad, 40 alla tre med tandraden uppe). Väntar på Sanna. Crate som ritar dem: `fframes/`.
- **Lejonets ben och svans** (`premium-v3/cut/`) har några små mörka prickar i kanten som syns i närbild. Bilderna är låsta: fråga Sanna.
- **Tandborstar:** en per djur, eller samma turkosa? Nya borstar görs med Sanna.
- **Storyboard** efter `rader.txt`, sedan scenen.
- **YouTube-texter och miniatyr** (`miniatyrer`-skillen) när filmen finns.

## Titel (förslag)

```
Borsta tänderna i 2 minuter 🪥🦁🦓🐊 | Tandborstsång att borsta till | Lilla Kritan
```

"2 minuter" och "att borsta till" är orden de dubbade utländska videorna i den svenska sökningen inte har.

## Regelkoll (`format/regler.md`)
- [x] 3 figurer, 1 plats, inga nya saker (om den turkosa borsten används)
- [x] En fråga till tittaren: *"Var är tänderna?"* med 4 s innan svaret
- [x] Vardagshandling: borsta tänderna
- [x] Upprepning: refrängen fyra gånger, 18 av 26 rader upprepas
- [x] Inget läskigt, inga djurnamn i det som sjungs, egen sång
- [ ] **Längden** är ca 2:50, inte 3–4 min (medvetet: två minuters borstning)
- [ ] **Ingen ritscen, inget tack, inget problem** (som borstasången)
- [ ] **Pausen efter frågan har musik**, den är inte tyst

## Mäts efter publicering
Visningar per dag efter fyra veckor mot 031:s 82 per dag (`verktyg/kanalstatistik.py`).

## Öppet
1. ~~fframes eller JS-scenen?~~ **fframes med Rust-riggarna** (Sanna 2026-12-24).
2. Tandraden uppe i bild: ja eller nej?
3. Är det sex "Där är dom!" i tagningen? Lyssna på 2:28–2:42.
