# Dinolands intro: Flygturen

Sanna 2026-12-24: *"lests create unique intro for dinoland episodes"*, *"short video intro"*, *"with music"*. Fyra skisser (`skiss/`), hon valde nr 4, sin egen idé: *"a gen ai video of fly over with the dinodal and then every will set on sky and the move down to new episode"*, *"i like this! keep this"*.

**Vald version: J3** (Sanna 2026-12-26: *"Använd J3"*): från dammen i kvällssol, båda dinorna går på stranden, trollsländan lågt över vattnet, flygödlan och fem kritmoln vid titeln. Klippet är `flyg/flygturen-j3.mp4` och är standard i `rendera.mjs` sedan 26/12, så `../hel.py --intro`, `pa-forhandsvisning.sh` och `../dinon-sitter-fast/intro-och-kort.sh` ger det. Färdiga filmer med F är inte omgjorda. Se "Finputs av J" längre ner.

**Förra valet: F** (Sanna 2026-12-24, efter fem varianter: *"Use F, with the flying dino over the title, as Dinoland's intro"*). Rosa dinon går mot fruktpalmen, flygdinon flyger ovanför titeln.

6,8 s till `dino-jingel-b`: flygklippet över dalen (0–3,9 s), *Dinoland* i himlen (3,2 s), *Avsnitt N* (4,3 s), kameran ner till avsnittet (5,15–6,25 s). Tiderna är skissens och ändras inte utan att Sanna ber om det.

| Fil | Vad |
|---|---|
| `flyg/flygturen.mp4` | flygklippet som används (variant F), färdigt i introts takt: 1920 × 1080, 30 bilder/s, 6,4 s. Görs om med `uv run varianter.py flow flygdino -o flyg/flygturen.mp4` ur `flyg/flygtur-veo-rosa.mp4` (Google Flow) och flygdinons bilder i `lager/flyg/`. Filmerna ligger inte i git (`*.mp4`) |
| `flyg/flygtur-veo.mp4` | det första flygklippet (skiss 4, utan dinor), Google Flow (Veo 3.1 Lite, 8 s, 1280 × 720, 10 krediter). Används inte längre; `uv run varianter.py -o x.mp4` ger det i introts takt |
| `index.html` | titellagret på genomskinlig botten: titeln, raden under och skarven ner mot avsnittet (`?avsnitt=Avsnitt 2`, `?t=4.8`) |
| `rendera.mjs` | lägger ihop flygklippet, titellagret, jingeln och avsnittet i ett ffmpeg |
| `pa-forhandsvisning.sh` | Flygturen på en färdig film med det gamla introt, i filmens egen storlek och takt (förhandsvisningar i 960 × 540, språkversioner): `bash pa-forhandsvisning.sh in.mp4 "Avsnitt 3" ut.mp4`. Ljud och längd rörs inte |
| `avsnitt-prov.jpg` | stillbild som står in för avsnittet i provet |

```bash
# ett nytt avsnitt, renderat utan egen titel, med sitt färdiga ljud (avsnittet börjar 5,17 s in)
bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs <avsnitt.mp4> --avsnitt "Avsnitt 2" [-o ut.mp4]
# en film som redan har det gamla introt (Dinoland 1): det nya läggs över på samma tider, ljud och längd rörs inte
bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs <film.mp4> --har-intro [-o ut.mp4]
# prov över stillbilden -> dinoland-intro-prov.mp4
bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs
```

- **Jingeln** ligger på samma nivå som i det godkända Dinoland 1 (medel −24,8 dB de första 2,5 s).
- **Skarven:** flygklippets nederkant tonas in i en persikoton (`#fdd5c0`, himlens nederkant i klippets sista bild) som tonas ut över avsnittets himmel och försvinner 0,5 s efter att kameran landat. Flytten räknas i hela bildpunkter, lika i sidan och i ffmpeg; `rendera.mjs` stannar om de skiljer sig.
- **Inte i fframes:** introt är ett färdigt videoklipp, en titel i SVG och en sammanläggning i ffmpeg. Det finns ingen scen att räkna.
- **Det första klippet:** Flow lade till egna växter i klippets kanter (två palmer, lite vass) trots prompten, och klippet är mer en inåkning som lyfter än en flygtur. Ett nytt klipp behöver en bredare startbild.

## Intro och kort per film (läget 2026-12-26)

| Film | Intro | Prenumerera-kort | Kvar att göra |
|---|---|---|---|
| Dinoland 1 (`dinoland-stenar-till-frukten.mp4`) | det gamla | det vanliga, blå | schemalagd till 8 januari; byts bara på Sannas ord |
| Dinoland 1 engelska (`…-en.mp4`) | F, *Episode 1* | Dinolands, `-en` | |
| Dinoland 2 | F | Dinolands | |
| Dinoland 3 (`-omg7`) | F | Dinolands | 17 korta rader spelas in tidigast 28/12 |
| Dinoland 4 | F | Dinolands | egen session, ny förhandsvisning |
| Dinoland 5 | F | Dinolands | egen session tar bort räknesiffrorna |
| Dinoland 6 | F | Dinolands | |
| Dinoland 7 (grovfilm) | saknas | saknas | rösten spelas in tidigast 28/12, sedan intro (*Avsnitt 7*) och kort |
| Dinoland 1 tyska och polska | ej gjorda | färdiga kort finns | `rendera-sprak.sh` lägger på F (*Folge 1*, *Odcinek 1*) |

G och de rikare varianterna (egen session 26/12) läggs inte på någon film förrän Sanna har valt.

## Varianter (24/12, Sanna valde F)

Sannas idéer: *"walking dino on ground"*, *"and maybe flying dino in sky"*. Titeln, tiderna, jingeln och övergången till avsnittet är desamma i alla varianter; bara flygklippet byts, med `--flyg`. På feedbacksidan: `dinoland-intro-b` till `-f`. E rekommenderades, **Sanna valde F**, som nu är `flyg/flygturen.mp4` och standard i `rendera.mjs`.

| Variant | Klipp med avsnitt 1 | Flygklipp | Vad |
|---|---|---|---|
| **B** | `dinoland-intro-b.mp4` | `flyg/variant-b.mp4` (`dino`) | rosa dinon går över kullen mot fruktpalmen, 0–2,9 s, tills kameran lämnar marken |
| **C** | `dinoland-intro-c.mp4` | `flyg/variant-c.mp4` (`flygdino`) | flygdinon (riggen ur `../dinon-och-flygdinon/`) kommer in från vänster vid 1,9 s och flyger ovanför titeln |
| **D** | `dinoland-intro-d.mp4` | `flyg/variant-d.mp4` (`stig`) | ett annat flygklipp: jämn flygtur längs stigen fram mot fruktpalmen, sedan upp i himlen. Inga dinor |
| **E** | `dinoland-intro-e.mp4` | `flyg/variant-e.mp4` (`flow`) | hela flygturen gjord i Google Flow med rosa dinon i startbilden (Sanna: *"consider creating video in flow"*): hon går mot fruktpalmen och kameran lyfter mot himlen |
| **F** | `dinoland-intro-f.mp4` | `flyg/flygturen.mp4` (`flow flygdino`) | E med flygdinon (riggen) ovanför titeln |
| Kombination | `dinoland-intro-kombination.mp4` | `flyg/variant-kombination.mp4` (`mjuk dino flygdino`) | B + C på det godkända klippet med mjukare rörelse. Ligger inte på feedbacksidan |

```bash
cd produktion/da2/intro
node lager.mjs                                          # dinorna som genomskinliga bilder -> lager/rosa, lager/flyg (ca 25 s)
uv run varianter.py dino -o flyg/variant-b.mp4          # flygdino, stig, flow, flow flygdino eller mjuk dino flygdino för de andra (ca 20 s)
node rendera.mjs <film.mp4> --har-intro --flyg flyg/variant-b.mp4 -o ut.mp4
```

- **Granskningen av det godkända introt:** titeln börjar på jinglens slag och skarven är ren. Svagheter: bilden står still de första 0,4 s; ungefär var tredje bildruta tar ett dubbelt steg (24 bilder/s spelat 1,7 gånger fortare i 30); himlen tvärstannar vid 3,9 s; palmkronor och vass i kanterna tonas fram som spöken vid 0,4–0,7 s.
- **`mjuk`** rättar de fyra sakerna: klippet börjar 1,5 s in, mellanbilderna räknas fram och himlen bromsar in mjukt. B och C har kvar det godkända klippets rörelse, så att bara dinon skiljer.
- **Rosa dinons steg** är 0,27 m per cykel, som i avsnitt 3. Med 0,41 m spretade benen och hon såg nedsjunken ut. Marken följs i klippet, så att fötterna står still på den. Hennes väg är mätt i det godkända klippet och går inte ihop med `stig`.
- **`flyg/flygtur-veo-rosa.mp4`** (variant E och F, Veo 3.1 Lite, 10 krediter): startbilden `flyg/start-rosa.jpg` är dalmålningen `skiss/flyg/dalen-start.jpg` med den riktiga riggen (`lager/rosa/021.png`) och en markskugga, slutbilden är `flyg/slut-himmel.jpg`. Med båda bilderna låsta höll Flow hennes utseende, hittade inte på några växter och slutade i rätt himmel. Bild 66–183 spelas en per bildruta (1,25 gånger så fort), så inget räknas fram; resten är bara himmel som bromsar in. En vit prick och en vit fläck i himlen tvättas bort av `tvatta()`.
- **Flow eller riggen:** Flow vinner för dinon på marken, för steg, skugga och kamera hör ihop i samma bild. Flygdinon läggs på med riggen, för där bestämmer vi exakt när hon kommer och att hon håller sig ovanför titeln.
- **`flyg/flygtur-veo-stig.mp4`** (Veo 3.1 Lite, 10 krediter, startbild `flyg/start-stig.jpg`): bara bild 73–105 används, långsamt. Före dem har Flow hittat på suddigt gräs, efter dem åker kameran genom palmen. Lutningen upp mot himlen görs i `varianter.py`, med marken som eget lager.

## Variant G: F med mer liv (25/12, väntar på Sanna)

Sanna 24/12 om introt: *"could be more with … slight movement in trees and glittering in water and also the trollslända"*. Den springande dinon tog hon inte med. Komposition, titel, flygödlans bana, längd och ljud är som i F, vars filer ligger kvar.

| Nytt | När | Hur (`liv.py`) |
|---|---|---|
| Vind i palmerna, vassen och gräset på grottan | 0–3,6 s | mjuk förskjutning av växternas områden i Flow-klippet, högst ca 7 px i topparna. Kameran följs i klippet, rötterna står still, rosa dinon är undantagen (`rosa()`) |
| Glitter i dammen | 0–2,3 s | korta kritstreck och små fyruddiga blänk som följer med vattnet. Vart och ett tänds och släcks en gång på 1,0–1,4 s |
| Trollsländan | 0–2,9 s | modulen ur `../trollslanda/`: svävar till vänster i himlen, flyger i en båge över fruktpalmen, svävar ovanför dammen och drar ut till höger innan titeln kommer. Banan står i `lager.js`. Inget eget ljud |
| Flygödlans ansikte ur Dinoland 7 | 1,9–6 s | `ogonSkala: 0.72`, `mun({ le: 0.33, fran: 0.25 })` i `lager.js` (`flyg-g`). Jämförelse F, G och Dinoland 7: `ansikte-f-g-dinoland7.jpg` |

```bash
bash verktyg/rendera-plats.sh node produktion/da2/intro/lager.mjs g      # lager/flyg-g och lager/troll (20 s)
bash verktyg/rendera-plats.sh uv run produktion/da2/intro/varianter.py flow flygdino liv -o produktion/da2/intro/flyg/flygturen-g.mp4      # 20 s
bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs <film.mp4> --har-intro --avsnitt "Avsnitt 2" --flyg produktion/da2/intro/flyg/flygturen-g.mp4 -o ut.mp4
```

`dinoland-intro-g.mp4` är G på avsnitt 1 (15 s), `dinoland-intro-f-och-g.mp4` är F och sedan G (från 0:07,5), den som ligger på feedbacksidan. **När G är godkänd:** byt standardklippet i `rendera.mjs` (`flyg/flygturen.mp4`) till `flyg/flygturen-g.mp4`; då får `../hel.py --intro` och `../dinon-sitter-fast/intro-och-kort.sh` det också.

## Varianterna H, I och J: en rikare flygtur (26/12, väntar på Sanna)

Sanna 26/12: *"help me improve the intro video using ref of dino characters and trollslända and dinodalen and create a flyover up in to the sky similar to what we have now more but more rich"*. Bara flygklippet är nytt. Titeln, tiderna, jingeln och övergången till avsnittet är som i F, och standardklippet är inte bytt.

| Variant | Klipp | Vad som är nytt |
|---|---|---|
| **H, dalen med mer djup** | `flyg/flygturen-h.mp4` | F:s komposition med lilla dinon bakom rosa dinon, trollsländan (banan ur G), en bäck och en liten vulkan långt bort |
| **I, med flygödlan över dalen** | `flyg/flygturen-i.mp4` | hela dalen uppifrån med skog, bäck, damm och grottberg. Flygödlan flyger förbi oss, sedd bakifrån, och svänger upp ovanför titeln (`lager/flyg-i`). Mörkt gräs i förgrunden, dinorna små på ängen. Ingen trollslända |
| **J, från dammen** | `flyg/flygturen-j.mp4` | lågt över vattnet med glitter. Trollsländan flyger över dammen, dinorna går på stranden |

På feedbacksidan ligger `dinoland-intro-f-och-h.mp4`, `-i` och `-j` (F först, varianten från 0:07,5) med nycklarna `dinoland-intro-h`, `-i` och `-j`. `dinoland-intro-h.mp4`, `-i` och `-j` är varianten ensam på avsnitt 1 (15 s).

```bash
cd produktion/da2/intro
node lager.mjs lilla && node lager.mjs flyg-i                      # lilla dinons gång och flygödlan som svänger (prov: node lager.mjs prov lilla)
uv run rikare_start.py                                             # dinorna in i Flows dalbilder -> flyg/rikare/start-h.jpg, -i, -j
bash ../../../verktyg/rendera-plats.sh uv run rikare.py h -o flyg/flygturen-h.mp4      # h, i eller j. --rutor mapp ger var femte bildruta
bash ../../../verktyg/rendera-plats.sh node rendera.mjs <film.mp4> --har-intro --flyg flyg/flygturen-h.mp4 -o ut.mp4
```

- **Flow-klippen** (`flyg/rikare/veo-*.mp4`, Veo 3.1 Lite, 10 krediter styck, 40 totalt): startbild med de riktiga riggarna, slutbild `flyg/slut-himmel.jpg`. Dalbilderna `dal-*.jpeg` är gjorda i Flow för 0 krediter.
- **Flow hittar på förgrund** när prompten ber om att saker ska glida förbi: en suddig ormbunke i H, en växande klippa i första tagningen av I (`veo-i-kasserad.mp4`, där rosa dinon också gick ut i bäcken). H börjar därför på bild 92, när ormbunken är borta, och I på bild 70, när gräset redan är på plats. Omtagningen av I bad om en nästan stilla kamera och höll.
- **J vald av Sanna 26/12, med två ändringar** (*"trollslända should not fly up just a bit abover water and to the right, and the vass in water should not move"*): trollsländan flyger lågt över dammen rakt åt höger (`lager/troll-j`, `node lager.mjs troll-j`) och följer med marken ur bild när kameran lyfts. Flow-klippet flyttade vassen, så dalen är nu stillbilden `dal-j.jpeg` och dinorna går i sina egna lager (`strand` i `rikare.py`). Bara himlen kommer ur klippet. Förra versionen: `dinoland-intro-j-forra.mp4`.
- **Finputs av J: J2 och J3 (26/12). Sanna valde J3 samma dag** (*"Använd J3"*). Sanna: *"review design and polish look for improvement areas. light, contrast and such. aim for rich beautiful intro"*. Komposition, titel, tider, jingel och längd är orörda, och `dinoland-intro-j.mp4` och `flyg/flygturen-j.mp4` ligger kvar som de var. Före och efter i samma ögonblick: `fore-efter-j-j2-j3.jpg`. Nycklar på feedbacksidan: `dinoland-intro-j2` och `dinoland-intro-j3`.
  - **Det som var svagt i version 2:** ljuset hade ingen riktning fast himlen är en solnedgång; i gråskala låg de bortre kullarna, mellankullarna, stranden och vattnet på samma ton och gula dinon försvann mot gräset; dammen var en slät blå yta som inte speglade något; dinorna hade bara en liten oval under sig; himlen bakom titeln var tom.
  - **J2, ljus och kontrast** (`flyg/flygturen-j2.mp4`, `dinoland-intro-j2.mp4`): samma dalbild, allt i kod (`puts.py`). Ett ljus, en låg sol till höger: varmt sken i himlen som följer marken ur bild, varm kant och svag sval skugga på dinorna och trollsländan, långa mjuka slagskuggor åt vänster, dammen speglar stranden närmast kanten och himlen längre ut (fasta kartor, så vattnet står still), persikofärgat dis på de bortre kullarna, djupare grönt närmast, vassen och berget en aning lugnare.
  - **J3, rikare** (`flyg/flygturen-j3.mp4`, `dinoland-intro-j3.mp4`): dalbilden omljussatt i Flow med `dal-j.jpeg` som referens (`flyg/rikare/dal-j3.jpeg`, Nano Banana 2.1, 0 krediter, 2752 × 1536 så bilden är också skarpare): samma saker på samma platser, kvällssol från höger, långa skuggor från palmen, berget och vassen, rosa himmel i dammen. Marken är ljusad 12 % i koden, för Flows bild var lite mörk. Dinorna får samma kantljus och skuggor som i J2. Fem små kritmoln ur en Flow-bild (`flyg/rikare/himmel-moln-j3.jpeg`) kommer med sluthimlen, utanför titeln och aldrig i de nedersta 200 bildpunkterna, där skarven mot avsnittet ligger.
  - **Fällor:** i J3 har de bortre kullarna himlens färg, så himmelsmasken tas ur linjerna och mäts mot den första dalbilden (`masker(…, flow=)`). Himlen som åker med upp är bara dalbildens stora toner (`himmel_utan_mark`), annars följer en ljus kant av skogen och berget med. Palmkronans spegling, avskuren av bildens nederkant, målas över. `qa-film.sh` ger tomma rader på båda; dess kontaktark går inte att göra på en film på 15 s (`-ss .75…` utan nolla), så de täta bilderna är tittade på för sig.
  ```bash
  bash ../../../verktyg/rendera-plats.sh uv run rikare.py j3 -o flyg/flygturen-j3.mp4        # j2 eller j3; j ger version 2 som förut
  bash ../../../verktyg/rendera-plats.sh node rendera.mjs dinoland-intro-j-forra.mp4 --har-intro --flyg flyg/flygturen-j3.mp4 -o dinoland-intro-j3.mp4
  ```
  - **J4, en putsning till av J3 (26/12). Sanna valde J4 samma dag** (*"Använd J4"*) (`flyg/flygturen-j4.mp4`, `dinoland-intro-j4.mp4`, nyckel `dinoland-intro-j4`). Sanna: *"review and polish in subsession"*. Samma dalbild, komposition, titel, tider, jingel och längd; allt i kod (`puts.py`, delen "j4"). Före och efter vid 1,0 s och 4,9 s: `fore-efter-j3-j4.jpg`.
    - **Dinorna sitter i bilden:** de läser av markens ljus där de står (`i_markens_ljus`). Lilla dinon går i palmens skugga och blir ca 10 % mörkare och varmare, rosa dinon går i sol och ändras knappt. Båda får en svag skugga nedtill från gräset. Skuggan är varm (inte den gröngrå markskuggan), annars blir gult olivgrönt.
    - **Tre moln i stället för fem** (`tre_moln`): det stora till vänster om titeln (helt, inte avskuret av bildkanten), ett litet uppe till vänster, ett nere till höger. Övre högra hörnet är flygödlans, så hon slutar inte framför ett moln.
    - **Sanden och dammen till höger** (`gradera4`): sanden vid grottan varmare och ljusare, bergets mörka grå spegling ljusare med lite av himlens rosa.
    - **Dinornas spegling** i dammen är tydligare (`spegla_figurer`), med samma fasta kartor, så vattnet står still.
    - **Dammens nederkant** (`dammkant`): resten av palmkronans avskurna spegling, som syntes som grå klumpar i J3, är övermålad.
    - **Kritkorn i marken:** himlens eget korn lagt över hela marken på en gång, bara i ljusheten (med färg blev det rosa strimmor i gräset). Svagt; inget korn per sak.
    - **Inte ändrat:** himlens skifte från laxrosa till sluthimlens ljusare rosa. `flyg/slut-himmel.jpg` är den himmel skarven mot avsnittet är gjord för.
  ```bash
  bash ../../../verktyg/rendera-plats.sh uv run rikare.py j4 -o flyg/flygturen-j4.mp4        # j, j2 och j3 ger samma resultat som förut
  bash ../../../verktyg/rendera-plats.sh node rendera.mjs dinoland-intro-j-forra.mp4 --har-intro --flyg flyg/flygturen-j4.mp4 -o dinoland-intro-j4.mp4
  ```
- **Standardklippet i `rendera.mjs` var `flyg/flygturen-j4.mp4`** (26/12; först J3, bytt till J4 samma dag, sedan J5, se sist). **Alla filmer har J4 sedan 26/12** (Sanna: *"update all dinoland videos"*): Dinoland 1 svenska och engelska (`../stenar-till-frukten/kritig/dinoland-stenar-till-frukten-j4.mp4`, `…-en-j4.mp4`) och Dinoland 2–6 (`../dinon-sitter-fast/dinon-sitter-fast-snabb-j4.mp4`, `../dinon-gommer-sig/dinon-gommer-sig-omg7-j4.mp4`, `../dinorna-gungar/dinorna-gungar-dalen-j4.mp4`, `../dinon-vill-bada/dinon-vill-bada-dalen-j4.mp4`, `../god-natt-dinon/god-natt-dinon-dalen-j4.mp4`), på feedbacksidan under filmernas vanliga nycklar. Bara de första 8 s av bilden är nya; ljud, längd och resten av bilden är desamma, och de förra filmerna ligger kvar bredvid. Dinoland 7 är ett grovklipp utan intro och är inte rörd. Dinoland 1 på svenska finns också med Dinolands eget prenumerera-kort i stället för det vanliga: `../stenar-till-frukten/kritig/dinoland-stenar-till-frukten-j4-kort.mp4` (kortet byts rakt av från 223,0 s, samma längd; den engelska hade redan det kortet). Dinoland 2–6 hade variant F: en film som redan har Flygturen får det nya klippet på underlaget med det gamla introt, `bash pa-forhandsvisning.sh film.mp4 "Avsnitt 3" ut.mp4 film-bild.mp4`, annars syns den förra titeln som en spökbild när kameran går ner. Den engelska Dinoland 1 fick den svenska filmens första 8 s som underlag (bilden är densamma från 6,5 s).

`taggarna.html`, `dino.mjs` och `dino/` är förslag 1 (Taggarna), påbörjat och lagt åt sidan samma dag.

## J5 (26/12), standard i alla Dinoland-filmer

Sanna om J4 i Dinoland 6: *"can the trollslända start flying outside frame, so it moves in frame and also fly a bit more natural"* och *"add slight head look down on word of flying dino"*. J5 är J4 med två nya lager:

- **`troll-5`**: trollsländan kommer in från vänster utanför bild, bromsar, svävar ca 0,5 s lågt över dammen, tittar mot oss och pilar ut åt höger. Farten är en kurva (`FART5` i `lager.js`), nosen upp när den bromsar och ner när den gasar.
- **`flyg-5`**: flygödlan böjer ner huvudet mot ordet 3,3–4,8 s (`NED`) och tittar upp igen.

```bash
node lager.mjs j5; uv run rikare.py j5 -o flyg/flygturen-j5.mp4
```

**Standardklippet i `rendera.mjs` är J5** (Sanna 26/12: *"add intro to all videos dinoland"*). Titeln "Dinoland" och "Avsnitt N" är orörda. Ett annat klipp väljs med `--flyg` eller miljövariabeln `LK_FLYG` (går genom `hel.py` och `pa-forhandsvisning.sh`). Ploppljuden till det gamla introts bokstäver är borttagna ur koden i avsnitt 1–6.

### Kvar att rendera (pausat 26/12, Sanna: *"render pause"*)

Ett köjobb: `bash verktyg/rendera-plats.sh bash produktion/da2/intro/alla-intron.sh`. Det gör, i ordning:

1. Dinoland 6, hela filmen → `god-natt-dinon/dalen-ny.mp4` (Sannas sju punkter, 3:28)
2. J5 med titel på Dinoland 2, 3, 4 och 5 → `*-j5.mp4` bredvid filmerna
3. J5 med titel på Dinoland 1 svenska och engelska → `stenar-till-frukten/kritig/*-j5-kort.mp4` och `*-en-j5.mp4`

Sedan: kontrollera introt, titeln och ljudet i varje film, kör `qa-film.sh` på Dinoland 6, och lägg upp på feedbacksidan (`dinoland-1`, `-1-en`, `-2`, `-3-dal`, `-4-dal`, `-5-dal`, `-6-dal`). Sanna har sagt ja till att 6:an läggs upp; markera då dess sju punkter som fixade.
