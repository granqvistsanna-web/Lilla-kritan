# Avsnitt 087 – Flygplanet (Kritans musik)

Sjunde filmen i **Kritans musik**, efter receptet [`format/kritans-musik.md`](../../format/kritans-musik.md), sorten **vi åker**. Sannas idé 2026-12-15: *"maybe flying in a plane"*. Hunden lyfter med det röda planet, flyger över gården och havet, får sällskap av en liten fågel, åker rakt in i ett moln och kommer ut ovanför molnen där solen ler. Sedan landar de hemma.

Snögubben, som var förslaget före, ligger parkerad som [088 Rulla snögubbe](../088-rulla-snogubbe/manus.md).

## Status

| Grind | Status |
|---|---|
| 0 · Sångtext och plan | ⏳ förslag 2026-12-15, väntar på Sanna |
| Sången | ✅ Sannas tagning 2026-12-15 (*Flygplan upp mot skyn*), `sang.m4a`, 1:52, oförändrad. 100 slag per minut, jämn takt, en rad är fyra slag. 9,2 s musik före första ordet, två takter musik efter refräng 1 (0:28–0:33), mellanspelet 11 s (1:05–1:16), 10 s dansmusik efter sista ordet och slut vid 1:51 utan utklang. Uppmätt i `storyboard/takt.mjs`. **Lyssna på** 0:49 (whisper hör *vingen långt* i refräng 2, i de andra *vingen upp*) och 1:32 (whisper hör *hem i den*, ska vara *hem, min vän*) |
| 1 · Körprov | ⏳ väntar på Sanna (2026-12-15, körprov 3): `film/korprov-087.mp4`, 13 s av refräng 1 (sångtid 0:17,5–0:30,5), 960×540 i 30 bilder/s, på feedbacksidan som 087. Scenen `scener/himlen/`. Sannas egen planbild (`flygplan-oppet`), större bredvid hunden, med propeller, nav och hjul ritade i kod; hunden i förarplatsen med flygglasögon (lager); på marken 075:s gårdssaker, fem nya kor (`ko-fyra`) och en by med byhus i fyra färger och en vit kyrka (`byhus`). |
| 2 · Hela sången | ⏳ väntar på Sanna (2026-12-15, omgjord): ny scen efter hennes feedback (*"I dont like the background and scenes and its not very engaging. more 3d movement, more zoom and crops, more motion from bird"*). Världen är en liten rund jord i 3D (`storyboard/varlden.js`) som rullar under planet, och kameran åker runt det med egna vyer för varje rad (`SK` i `himlen.js`). Nytt: röken ritar ett hjärta, loopingen med en rökring, hunden i fallskärm, fågeln flyger planet och fångar hunden, regnbågen. Den förra scenen finns i git (aa1df8647). |
| 2 · Förhandsvisning | – |
| 3 · Slutrendering | – |

### Omgång 16/12 eftermiddag – byggt

Sannas elva punkter på förhandsvisningen 16/12 13:57:
- **Fågeln** har två små orange ben med tre tår (ritade i kod före den vita kanten), är 15 % mindre (0,29 i stället för 0,34), vänder sig åt det håll den flyger med en lugn spegling på 0,45 s (aldrig vriden i 3D) och vänder sig på slaget när den dansar på stjärten. Den flyger in från höger genom hjärtat (0:31–0:33) i stället för att dyka upp mitt i det.
- **Lugnare:** planets gungning ungefär halverad, hundens gungning och öron mindre, kortare kliv upp i planet (0:09), fågeln skuttar och flaxar lugnare, kameran rullar mindre och glider långsammare vid 0:09.
- **Hjulet** fälls upp in bakom kroppen efter lyftet (0:18–0:19) och ner igen före landningen (1:29–1:30).
- **Hunden** sitter kvar i sätet hela tiden, inget skutt på *hopp*.
- **Det gula i kanten vid 0:35** var den första luftballongen som kom tillbaka efter hjärtat. Den syns inte efter 0:29.
- **Solen** är bondgårdsböckernas `sol-bok.png`, utan ansikte som i 075.
- **Luftballongen** har orange ränder i varannan våd (tonad i kod, kritkornet kvar).

## Kort

| | |
|---|---|
| **Sort** | vi åker. Kopiera från 083 (eller 082) |
| **Figur** | hunden ([`hunden-hugo`](../../karaktarer/hunden-hugo.md)) *(förslag: kaninen körde i 082, musen i 083)* |
| **Vän** | den gula fågeln ([`fagel-gul`](../../rekvisita/fagel-gul.md)): förbi titeln, landar på stjärten, flyger runt planet i hela rummet, nära kameran och bakom hunden, flyger planet när hunden hänger i fallskärmen, sitter på stjärten och dansar i slutet |
| **Saken** | röda flygplanet med öppen förarplats ([`flygplan-oppet`](../../rekvisita/flygplan-oppet.md)), vänt åt höger, Sannas egen bild utan hjul (2026-12-15), större bredvid hunden. Hunden har flygglasögon (lagret `klader/hugo-glasogon-lager.png`, se [`hunden-hugo`](../../karaktarer/hunden-hugo.md)) |
| **Marken** | få saker och mycket tomt gräs (Sanna 2026-12-15: *"i worry the images are too cluttered … more one color or simple and also a bit crayon texture"*): ladan, en ko och tre träd hemma, kyrkan och fyra hus i byn, en lada och två kor vid åkrarna, en segelbåt och en ankfamilj på sjön ([`himlen-saker`](../../rekvisita/himlen-saker.md)). Kritstreck i gräset, vattnet, kullarna och molnen. **Himlen är ren och slät, utan krita** (*"some odd texture to blue sky"*) |
| **Platser** | ängen med en gräsbana → över gården → över havet → ovanför molnen → hem till ängen |
| **Refrängens krok** | *Flygplan, flygplan* |
| **Det som förändras** | refräng 1 lågt över gården, refräng 2 över havet med fågeln bredvid, refräng 3 ovanför molnen med solen |
| **Mellanspelet** | loopingen (1:05,7–1:09,1) med en rosa rökring, hunden ramlar ur i toppen, fallskärmen öppnas på slaget (1:08), fågeln tar över planet, och planet fångar hunden på slaget 1:15 (Sanna 2026-12-15: *"maybe fly in a loop and having a parachute or plane catching dog, drawing something in the air with plane smoke"*) |
| **Stora ögonblicket** | in i molnet på *molnet*: allt blir vitt, var är flygplanet? På *Tittut!* tittar det fram, och på *ut igen* kommer de upp ovanför molnen, där solen ler |
| **Intro** | titeln **Flygplanet** bokstav för bokstav i himlen. Fågeln flyger förbi ovanför titeln och kameran följer den ner till planet som står på ängen |
| **Titelns färg** | röd `#EE4B3B`, som planet |
| **Nytt att göra** | 1) planet med **öppen förarplats** så att hunden sitter i det (bilden har ett stängt fönster), propellern för sig. 2) molnhavet ovanför molnen. Moln och hjul ritas i kod |

## Det nya: en rund jord under planet

- **Planet håller sig kring origo**, jorden (radie 7, 44 enheter runt) rullar under det: ängen, byn, åkrarna, sjön, skogen och hem igen. Ovanför molnen byts jorden mot ett molnhav, och bytet döljs av en molnbank som täcker hela bilden.
- **Kameran** rör sig alltid lite och åker runt planet. Närbild på hunden vid 0:07–0:10 (Sanna 0:09: *"more zoom in at dog"*).
- **Planet** lutar på riktigt i refrängen (vingen ner, vingen opp) och får göra en looping (Sannas önskan, ändrar den gamla regeln om att aldrig vara upp och ner). Den är mjuk och långsam, 3,4 s.
- **Röken är rosa** hela filmen: hjärtat i första mellanspelet (0:29–0:33) och ringen i loopingen.
- **Introt:** bara blå himmel, titeln och fågeln. Ingen sol och inga moln (Sanna 0:03).

## Refrängens koreografi

Samma varje gång, och den går att göra sittande.

| Rad | Hunden (och planet) | Barnet |
|---|---|---|
| *Flygplan, flygplan, upp mot skyn* | båda armarna ut som vingar, pekar upp på *skyn* | armarna ut, pekar upp |
| *över stan och över byn* | tittar ner åt ena hållet på *stan*, det andra på *byn* | tittar ner, handen över ögonen |
| *Vingen ner och vingen opp* | lutar åt vänster, sedan höger, planet lutar med | lutar sig som ett plan |
| *flygplan flyger, hej, hej, hopp* | vinkar på *hej, hej*, ett litet skutt i sätet på *hopp* | vinkar och hoppar till |

## Sångtexten

Egen text och egen melodi.

```
[Intro]

[Verse]
Kliv i flygplanet, sätt dig ner,
propellern snurrar mer och mer!
Rulla, rulla, fort, fort, fort,
hjulen lyfter, upp och bort!

[Chorus]
Flygplan, flygplan, upp mot skyn,
över stan och över byn!
Vingen ner och vingen opp,
flygplan flyger, hej, hej, hopp!

[Verse]
Vem är det som flyger här?
En liten fågel, hej, hej där!
Flaxa, flaxa, flyg med mig,
stora molnet väntar dig!

[Chorus]
Flygplan, flygplan, upp mot skyn,
över stan och över byn!
Vingen ner och vingen opp,
flygplan flyger, hej, hej, hopp!

[Bridge]
In i molnet, vitt och mjukt,
var är flygplanet? Tittut!
Ut igen, och solen ler,
alla molnen långt där ner!

[Instrumental Break]

[Final Chorus]
Flygplan, flygplan, upp mot skyn,
över stan och över byn!
Vingen ner och vingen opp,
flygplan flyger, hej, hej, hopp!

[Outro]
Sakta, sakta, ner igen,
flygplanet landar, hem, min vän!
Vinka, vinka, du och jag,
vi flyger igen en annan dag!

[End]
```

## Stilen

Samma R&B-känsla och en enda sångerska som 084–086 *(förslag)*, men luftigare: svävande syntmattor (ingen glockenspiel, Sanna 2026-12-15) och en surrande propeller i basen.

```
Swedish children's song with a playful R&B flavor, 100 BPM, 4/4, bouncy head-nodding groove with a light floating feel, airy synth pads like clouds and sky, buzzing round synth bass, mellow electric piano chords, snappy light drums, finger snaps and claps. Short instrumental intro of about ten seconds. One female vocalist only, solo lead from start to finish, warm, smiling and soulful, very clear Swedish diction, simple melody without long runs, no choir, no backing singers, no children's voices. Same catchy melody in every chorus and the same melody in every verse, easy for toddlers to sing along. The instrumental break is about 15 seconds, a danceable groove without singing. Same steady tempo all the way, full band through the whole song without sudden stops, warm ending where the last chord rings out.
```

## Bild för bild

Sångtiderna står i `storyboard/takt.mjs` (`DELAR`, `REFR`, `ORD`). Klipp på radens början går bra så länge planet står kvar på samma ställe i bild (082, 083).

| Del | Sången | Bilden |
|---|---|---|
| Intro | musik | Himlen och titeln, fågeln flyger förbi ovanför, kameran följer den ner till planet på ängen. Hunden tittar på oss |
| Vers 1 | Kliv i flygplanet, sätt dig ner | Hunden kliver upp på *kliv* och sätter sig på *ner* |
| | propellern snurrar mer och mer! | Närbild: propellern börjar snurra, fortare på *mer och mer* |
| | Rulla, rulla, fort, fort, fort | Helbild: planet rullar på gräsbanan, ett skutt på varje *fort* |
| | hjulen lyfter, upp och bort! | Hjulen släpper på *lyfter*, planet lutar uppåt, kameran glider upp med |
| **Refräng 1** | Flygplan, flygplan … | Koreografin. Lågt över gården: ladugården, hästen, hönan rullar förbi under |
| Vers 2 | Vem är det som flyger här? | Fågeln kommer flygande genom rökhjärtat ända fram till kameran |
| | En liten fågel, hej, hej där! | Fågeln glider in bredvid planet på *fågel*, hunden vinkar på *hej, hej* |
| | Flaxa, flaxa, flyg med mig | Fågeln flaxar på varje *flaxa* |
| | stora molnet väntar dig! | Hunden pekar framåt, ett stort moln kommer närmare på *molnet* |
| **Refräng 2** | Flygplan, flygplan … | Koreografin lågt över sjön, fågeln flyger runt planet. Segelbåten och ankorna nedanför |
| **Bryggan** | In i molnet, vitt och mjukt | Planet åker in i molnet på *molnet*, allt blir mjukt vitt |
| | var är flygplanet? Tittut! | Vitt på *var är flygplanet*, nosen tittar fram på *titt*, hela planet på *tut* |
| | Ut igen, och solen ler | Ut ovanför molnen på *ut*, solen ler på *ler* |
| | alla molnen långt där ner! | Helbild: molnhavet under dem, hunden tittar ner. `jippi-4` |
| Mellanspel | musik | Loopingen med rökringen, hunden i fallskärm, fågeln flyger planet, fångsten på slaget |
| **Refräng 3** | Flygplan, flygplan … | Koreografin ovanför molnen, genom regnbågen på *hopp* |
| Slut | Sakta, sakta, ner igen | Planet glider ner genom ett tunt moln mot ängen |
| | flygplanet landar, hem, min vän! | Hjulen tar i gräset på *landar*, planet stannar på *hem* |
| | Vinka, vinka, du och jag | Hunden och fågeln vinkar till varandra |
| | vi flyger igen en annan dag! | Båda vinkar till barnet. Fågeln flyger upp ur bild |
| Utklang | musik | Dans i sätet, sista skuttet, vink, kritring runt hundens ansikte |

## Att se upp med

- **Inte läskigt:** ingen hög fart och inget dyk. Loopingen är mjuk, hunden ramlar bara en halv sekund innan fallskärmen öppnas och skrattar sedan. Molnet är mjukt och kort, och planet tittar fram direkt på *tittut*.
- **Hunden syns i planet:** öppen förarplats, huvud, armar och överkropp ovanför kanten. Det som hunden gör (pekar, vinkar) går ovanför kanten, inget genom planet.
- **Fågeln är en vän, inte ett hinder:** den flyger bredvid och ovanför, aldrig rakt framför planet.
- **Vitt mot vitt i molnet:** det vita får inte vara platt. Mjuka molnkanter och ljusblått i skuggorna, så att det ser ut som ett moln och inte som en tom bild.
- **Inget klipp där någon har bytt plats.** Fågeln kommer in i bild, den dyker inte upp efter ett klipp.
- ***Stan* och *byn*:** refrängen sjunger båda varje gång. I refräng 1 syns gården (byn), i refräng 2 en liten hamnstad vid havet, i refräng 3 molnen. *(förslag)*

## Ljud

Sången starkast. Svaga effekter: en mjuk propeller som startar, gräs som rasslar under hjulen, ett svisch in i molnet, `jippi-4` ovanför molnen, en duns när flygplanet landar.

**Lägg aldrig på sången två gånger.** `himlen.mp4` har redan sången i sitt ljud (`extra` i `starta`). I den förra förhandsvisningen lades `sang.m4a` på en gång till, några millisekunder fel, och då lät sången konstigt och burkig (Sanna 2026-12-15: *"song sounds odd"*). Använd scenfilmens eget ljud rakt av.
