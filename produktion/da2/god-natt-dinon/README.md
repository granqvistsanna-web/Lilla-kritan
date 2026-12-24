# Dinoland 6: God natt, dinon

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)). Manuset ligger i [manus.md](manus.md). Byggd natten 24/12 efter [bygge-3-6.md](../bygge-3-6.md).

| Fil | Vad |
|---|---|
| `god-natt-dinon-snabb.mp4` | förhandsvisningen (960 × 540, 30 bilder/s) med röst, ljud, intro, kritring och prenumerera-kort |
| `god-natt-dinon-snabb-forra.mp4` | förra förhandsvisningen (24/12 kl. 02.34), sparas tills den nya är godkänd |
| `film.js` | hela filmen: scenerna akt för akt, kamerorna, ansiktena, kritan, trollsländan och ljuden |
| `saker.js` | ljuset, bladen, kudden, gräshögen, tussarna, täckena och sitt- och sovposerna |
| `plats.js` | platsen Boet: palmerna och bladbusken i två riktningar, krittuvorna och det långsamma svajet |
| `rorelse.js` | gång, hopp, blick och de andra rörelserna |
| `index.html` | laddar avsnitt 2:s frusna `../dinon-sitter-fast/bas.html` med de fyra filerna. Basen läses bara, den ändras aldrig |
| `rost/`, `rost.txt`, `rost-langd.json` | Malins 32 repliker och deras längder. Hela tidslinjen räknas ur längderna |
| `bilder/` | himlarna, bladet, kudden, täcket, gräshögen och tussarna. `original/` ur ElevenLabs, `jobb.json` prompterna, `frilagg.py` friläggningen, `boet.py` friläggningen av palmerna och bladbusken ur Flow (`boet-*.webp`), `*-kontur.json` konturerna som kritan ritar |
| `bilder/mynning.*`, `bilder/mynning-inne.png` | grottans mynning i närbild (akt 2 och 3 med `&dal`): originalet ur Flow, friläggningen och masken för insidan |
| `ljud-original/` | tagningarna till gäspningen och nysningen |
| `rendera-snabb.sh` | förhandsvisningen |
| `strip.mjs` | bildremsor direkt ur scenen till `st/`: `node strip.mjs namn "a:b:steg,t,t" [kolumner] [bredd]`, eller `--js uttryck` |
| `rorelsekoll.mjs` | glidande fötter och ryck i huvudet |
| `ljus-prov.js`, `prov.html`, `stills/` | stillbildsproven av kvällsljuset |

## Så fungerar det

- **Ljuset** byts vid klippen: `GULD` (akt 1), `ROSA` (akt 2), `VIOL` (akt 3). Himlen är en målad bild per akt, ängen färgas i koden så att gräset inte byter mönster.
- **Kameran** står från sidan i akt 1 (`ogon`) och framifrån i akt 2 och 3 (`framifran`, `NARH`, `BADA`), så att båda ansiktena syns när dinorna ligger. Skogen (`plats.js`) har en halva för varje riktning, bara den ena syns åt gången. Den gamla fruktpalmen används inte längre.
- **Bladen** ritas mindre i luften och växer medan de faller, annars täcker kritans teckning ansiktena.
- **Sovposerna** (`sovL`, `sovR`) ligger på sidan med huvudet på kudden. Andningen går alltid. Man klipper rakt till dem, ingen lägger sig i bild.
- **Ansiktena** ritas ovanpå 3D-bilden och suddas där blad, täcke eller den andra dinon står framför. Därför ritas varje bild två gånger (`bara()`).
- **Nivån** på rösten sänks akt för akt (sist i `film.js`). Kortet läggs på samma nivå som filmens sista minut.

## Kommandon

```bash
bash produktion/da2/god-natt-dinon/rendera-snabb.sh
```

Skriptet skriver `god-natt-dinon-ny.mp4`. Kontrollera den och lägg den sedan över `god-natt-dinon-snabb.mp4`.

Kontrollerna körs från mappen:

```bash
node rorelsekoll.mjs /tmp/koll && uv run --with numpy python ../stenar-till-frukten/glidkoll.py /tmp/koll-glid.json; uv run --with numpy python ../stenar-till-frukten/huvudkoll.py /tmp/koll-huvud.json x
```

```bash
node strip.mjs --js "window.LJUD" > /tmp/l.json && node ../dinon-gommer-sig/ljudkoll.mjs /tmp/l.json
```

## Val som gjordes i stället för att fråga

- **Himlarna är målade bilder** ur ElevenLabs, gjorda av avsnitt 1:s bakgrund, i stället för omfärgning i koden.
- **Rosa dinons sittpose är egen** (`sittR`). Den färdiga sittrörelsen bröt nacken när hon såg sig om.
- **Hakan på svansen:** lilla dinons kropp är sänkt en bit i gräset, annars når hakan inte ner.
- **Nysningen** är en tagning. I akt 3 hörs bara början av den: hon håller emot, så att trollsländan får sova.
- **Rösten** är första tagningen, orörd. Svaga repliker lyfts i mixen.
- **Dinoljuden ligger mellan replikerna**, inte på dem, så att Malin hörs. Några repliker kommer därför 0,2–0,4 s senare än i manuset.
- **De första stjärnorna** i akt 3, inga eldflugor: sju ritade stjärnor räckte, och himlen är stilla.

## Krediter i ElevenLabs

Ca 3 600 av högst 6 000: rösten 1 438, gäspning och nysning 135, åtta bilder ca 2 000.

## Putsrundan 24/12, sex punkter

1. **Ljudet:** en limiter ligger nu sist, över hela filen med kortet. Kortet läggs i nivå med filmens sista minut.
2. **Kameran i akt 2 och 3** är närmare i alla bilder. Helbilderna är 3,0 m breda (förut 3,3–3,5), sängbilden i akt 3 är 2,45 m (förut 2,95). Bara när kritan ritar är bilden vidare, så att teckningen får plats i himlen. Lilla dinon är i närbild båda gångerna ögonen far upp: när hon sitter på bladet (1:28) och när hon ligger under täcket (2:36), där det är en ny närbild före klippet till rosa dinon.
3. **Frossan utan täcke:** benen är indragna mot magen (`krok` i `sovL`) och kameran är närmare.
4. **Kritringen och kortet:** den blå formen är kortets egen öppning, och pricken efteråt är kortets eget slut. Inget skräp. Det svarta emellan är kortat med 0,5 s.
5. **Rosa dinon under täcket:** hon ligger tätt bakom lilla dinon med huvudet på kudden (`LUT_R`), så att halsen är kort i bild. Täcket ligger över hennes axel och har inte längre någon spets över huvudet.
6. **Täta bilder** vid nysningen (6/s), täcket som faller (6/s) och skuttet åt sidan (8/s): bladet lägger sig över huvudet uppifrån, kudden och täcket följer med i skutten, inget går genom något.

Dessutom är trollsländan mindre i akt 3 (0,72), så att rosa dinons båda ögon syns när den sitter på nosen. Inga krediter användes i den här rundan.

## Omgång 2, charm och rörelse 24/12

1. **Gräs, täcke, trollslända:** gräset ligger kvar till slutet av akt 1 (`KVAR`). Täcket över lilla dinon när hon sitter andas utåt, svajar i toppen och knuffas av svansen (`livs`). Trollsländan sitter mellan ögonen på nosen med båda ögonen fria. Den behövde inte flyttas.
2. **Sömnen:** en gemensam andning i bröst och täcke, 3 s per andetag och 4,8 s i slutet (`andning`). Ögonlocken sjunker till hälften, glider upp lite och faller igen (`lock`, `lockRita`), och en liten suck kommer när hon somnar. När ögonen far upp går det på en bildruta, sedan en blinkning och en blick mot svansen (0:57) och mot det tomma bladet där kudden saknas (1:29).
3. **Ljuset** sjunker lite inom varje akt (`sen` i `GULD`, `ROSA`, `VIOL`), dinorna bara en tredjedel så mycket. I akt 3 tänds sju små kritstjärnor, en i taget (`STJARNOR`).
4. **Malin i akt 3** ligger 17–22 dB över musiken och syrsorna, så hennes nivå är orörd. Rosa dinons gäspning (2:21) var filmens starkaste ställe och är sänkt 4 dB. Akterna blir nu tystare en efter en: −15,5, −16,2 och −16,6 LUFS.
5. **Förhandsvisningen** är i 30 bilder/s och kontrollerad med `qa-film.sh`.

Inga krediter användes i den här rundan.

## Kontrollerat 24/12

Filmen är 3:37 med kortet (3:30 utan). Siffrorna gäller versionen efter omgång 2.

- **`qa-film.sh`:** tomt på allt utom `svart`: 209,8–210,4 s och 216,3–216,9 s är det svarta mellan kritringen och kortet och kortets slut, som i de andra avsnitten. Line boil är nu mätt och under gränsen.
- **Glidande fötter:** tomt för båda dinorna.
- **Ryck i huvudet:** det som listas är nysningen (38 s), tussen som skakas av (44 s), duns och skutt ner på rumpan (18, 57, 153 s) och frossan (112 s), alla snabba med flit och högst 10° på en bildruta. 127,9 s är ett rakt klipp.
- **Repliker i varandra:** inga. Tre dinoljud når in 0,17–0,25 s i början av en replik (a10, c01, c09), bara den tysta svansen.
- **Whisper på hela filmen:** alla 32 repliker hörs, i rätt ordning.
- **Ljudnivå:** −16,1 LUFS, toppen −1,7 dBFS för hela filen med kortet. Kortet −17,6 mot −17,0 för filmens sista minut.
- **Täta bilder** (6–15 per sekund) runt gången, dunsen, nysningen, skuttet på bladet, kudden, täcket och trollsländan.

**Inte kontrollerat:** ingen har sett filmen i rörelse eller lyssnat på den, granskningen är gjord på bildremsor och mätningar. Ingen rendering i 1920 × 1080.

## Omgång 3, bilden och platsen (24/12)

Efter Sannas feedback på avsnitt 3 och reglerna i [format/dinoland.md](../../../format/dinoland.md) (*Platsen och kartan*, *Så byggs en bild*). Repliker, tider, ljud och händelser är orörda.

Första försöket den här dagen lånade skogen ur avsnitt 3. Sanna tyckte att den såg dålig ut (blek, detaljerad akvarell som såg ditklistrad ut), så den är helt borttagen. Målet är bilden i Dinoland 1: rosa och persikofärgad himmel, låga kullar, slät äng och få saker med enkla former och kraftig krita.

**Platsen, uppifrån** (x mot höger och z mot kameran framifrån, sängen vid x −0,3, z −0,35):

| Lager | Vad | Var |
|---|---|---|
| Fond | himlen och de låga kullarna, som förut | `fond-*.jpg` |
| Bakom scenen | två målade grupper ur Google Flow: palmerna till vänster och bladbusken till höger | `GRUPPER` i `plats.js`, ett läge från sidan (akt 1) och ett framifrån (akt 2 och 3) |
| Scen | sängbladet, kudden, täcket, gräshögen | som förut |
| Förgrund | små krittuvor vid gruppernas fot, runt sängens kant och i bildens nedre hörn. Nysgräset i akt 1 | `plats.js`, `DJUP` i `film.js` |

1. **Två grupper, inte en skog.** De står vid bildens kanter, och mitten är öppen: där är huvudena, solen och det kritan ritar.
2. **Fruktpalmen är borta.** Den stod ensam, och stammen låg precis bakom rosa dinons huvud i akt 2 och 3.
3. **Nysgräset** låg som en neongul rad. Tussarna har fått ängens färg, tunnare kant och olika djup, och de är färre i bilderna efteråt.
4. **Palmerna och bladen svajar** långsamt i toppen (ca 5 cm på 5,5 s), lite mer när vinden kommer (1:45).
5. **Lilla dinons gång** i första scenen är avsnitt 3:s nya (`gaFot`: tyngden, höften, foten som rullar av).
6. **Kritan väntar** 110 px längre åt höger i täcksscenen, så att den inte ligger på palmbladen. Tuvorna runt sängen kommer först när bladet har landat.
7. **Busken** visas bara när minst en tredjedel av den ryms i bilden, så att det aldrig sticker in ett ensamt blad i kanten.
8. **Siffermärkena** 1, 2 och 3 ligger uppe till höger mot ren himmel. Uppe till vänster står palmerna.

**Per kamera, vad som var fel och vad som ändrats:**

| Tid | Fel | Nu |
|---|---|---|
| 0:03–0:09 promenaden | ensam palm till höger, tom äng | palmerna till vänster, busken till höger, solen fri i mitten |
| 0:09–0:29 gäspningen, dunsen, idén | tom äng, ett avskuret palmblad i hörnet, lilla dinon nära kanten | palmerna i vänsterkanten, 0:23 lite vidare och flyttad |
| 0:29–0:46 gräshögen, nysningen | palmbladet i hörnet, gräset på rad | gräset utspritt på djupet |
| 0:46–1:03 svansen | trångt, rosa dinon fyllde halva närbilden | närbilderna 1,3 → 1,5, halvbilderna 2,3 → 2,5 och flyttade så att båda ryms |
| 1:03–1:09 stackars lilla dinon | rosa dinons svans avskuren | 2,6 → 2,9, båda hela |
| 1:09–1:33, 1:50–2:11 kritan ritar, bladen | stammen bakom huvudet, sängen på bar äng | grupperna vid kanterna, lugnt där kritan ritar, tuvor runt sängen |
| 1:25 huvudet sjunker | huvudet nära överkanten | 1,4 → 1,62, luft åt höger |
| 2:19 jättegäspningen till | sängen avskuren till vänster | hela sängen syns |
| 2:38–2:50 plats i sängen | rosa dinon i kanten | flyttad inåt, lite vidare |
| 2:50–3:30 båda i sängen | tom äng, stam i kanten | grupperna ramar in, huvudena mot lugn äng, 3:10 lite vidare |

**Bilderna** är gjorda i Google Flow (Nano Banana 2.1, avsnitt 1:s palm och stenar som stilreferens): **0 krediter**. Prompterna ligger i `bilder/jobb-plats.json`, originalen i `bilder/original/boet-*.jpg`, och `python3 bilder/boet.py` frilägger dem. En körning i ElevenLabs försöktes först 24/12 och nekades (`quota_exceeded`): 0 krediter använda.

**Före och efter:** `st/fore-efter.jpg` (vänster före, höger efter). `st/bredvid-dinoland-1.jpg` visar två rutor ur avsnitt 1 bredvid två härifrån.

**Kontroll 24/12:**

- `rorelsekoll.mjs` och `glidkoll.py`: inget glid, för någon av dinorna. `huvudkoll.py`: bara klippen och samma snabba rörelser som förut.
- `ljudkoll.mjs`: samma tre korta överlapp mellan läte och replik som förut (0,17, 0,25 och 0,21 s).
- `qa-film.sh` på hela förhandsvisningen: inget fryst, tyst eller avklippt, ingen för stark line boil, −16,1 LUFS. Svart bara i slutet av kritringen och efter kortet.
- Täta bilder (6/s) runt nysningen, bladen som landar och kvällen i sängen: inget går synligt igenom något.

## Omgång 4: dalen (24/12)

Med `&dal` i adressen utspelar sig avsnittet vid **Klippan, framför grottan**, i den långa dalen (`../platser/README-dalen.md`). Utan `&dal` är platsen som förut. Repliker, tider, ljud, poser, säng och händelser är orörda. Kudden är ändrad efteråt, i båda (*Kudden* nedan). **Ingen kamera är flyttad.**

**Utbytt med `&dal`:** palmgruppen, bladbusken och de lösa tuvorna är borta. **Kvar:** nysgräset, sängen, kudden, täcket, dinorna, trollsländan, kritan och himlens tre bilder.

### Så är platsen löst

- **Akt 1** ser dalen från sidan, vid 46,3 m. Klippan står bakom och till höger. Till vänster är det öppet mot dammen, fräkenväggen och den låga solen.
- **Akt 2 och 3** tittar åt ett annat håll. Därför vrids hela dalen ett kvarts varv runt sängen (`dalen()` sist i `plats.js`), så att grottan står bakom sängen. Kameran, sängen och poserna står stilla.
- **Mynningen** är en egen närbild i akt 2 och 3 (`bilder/mynning.png`), eftersom klippans grotta blev suddig nära kameran. Valvet är breddat i `mynning.py`, så att båda huvudena ligger inne i det och ingen stenkant går rakt bakom ett ansikte.

### Tonerna

Dalen färgas av `DALEN.farga` med ängens färg. Stenen har en egen ton (`sten` i `GULD`, `ROSA`, `VIOL`), delad i ljusa sidor, skuggor och grottans insida:

| Akt | Ljusa sidor | Skuggor | Grottans insida |
|---|---|---|---|
| 1, guld | varmt guld | mjukt brun | som stenen |
| 2, rosa | rosa persika | grålila | ljus grädde |
| 3, violett | dov violett | djupare blåviolett | varm sand, ljusare än stenen runt om |

### Val

- **Solen** är flyttad åt vänster och fräkenväggen 11 m åt vänster, så att solen är fri och inga strån står bakom lilla dinons huvud.
- **Dalens horisontband** är gömt. Himlens bilder har egna kullar i aktens färg, och två horisonter blev för mycket.
- **De rosa blommorna** är gömda, och inga tuvor står mellan kameran och sängen.
- **Fyra av stjärnorna** i akt 3 är flyttade till den himmel som syns till vänster om klippan. De tänds på samma tider.
- **Ett av introts fyra moln** är borttaget, eftersom det låg framför klippan.
- **Kritan ritar** mot sten i stället för himmel. Den gröna linjen syns tydligt, men valvets mjuka linjer går bakom teckningarna.

### Det som saknades i `DALEN`

- `stall()` räknar bara i dalens egen riktning. Kameran vrids därför tillfälligt tillbaka medan den körs.
- `farga()` har en enda färg. Den kan inte skilja ljus från skugga eller hålla grottan varm i violett.
- Dammens vatten räknar fel när dalen är vriden. Den syns inte i akt 2 och 3.
- Fondens egna barn (stjärnorna) ritades ovanpå klippan och fick flyttas i ritordningen.

### Kommandon

```bash
FRAGA='&dal' node strip.mjs dal-prov "18.5,101,150" 3 640
```

```bash
python3 bilder/mynning.py
```

`&dal` finns bara i adressen. `rendera-snabb.sh` renderar fortfarande den gamla platsen.

### Bilder

- `st/dal-fore-efter-1.jpg`, `-2`, `-3`: en akt per ark, alla kameror, i dag till vänster och dalen till höger.
- `st/dal-tre-ljus.jpg`: en helbild och en närbild per akt.
- `st/dal-bredvid-dinoland-1.jpg`: två rutor ur Dinoland 1 bredvid två härifrån.

Mynningen är gjord i Google Flow (Nano Banana 2.1, **0 krediter**), med klippans källbild som referens. Prompten ligger i `bilder/jobb-plats.json` under `mynning`.

### Kontroll

- **Alla 37 scener** är sedda med `&dal`, minst en stillbild var (44 bilder).
- **Utan `&dal`** (före kuddändringen)**:** åtta tider jämförda med koden före omgången, plus tre i introt. Sex av de åtta är exakt lika minst en körning av den gamla koden. 2:30 och 3:25 skiljer 108–283 av 518 400 bildpunkter i sista körningen, men var exakt lika i körningen före. Den gamla koden skiljer lika mycket från sig själv mellan två körningar.

**Inte kontrollerat:**

- Ingen film är renderad med `&dal`. Vinden i dalen, klippen mellan akterna och kritans rörelse mot stenen är inte sedda i rörelse.
- Inget är sett i 1920 × 1080.
- Vid 1:18 går valvets kant bakom lilla dinons nos, och vid 2:42–2:48 snuddar rosa dinons ryggtaggar vid den.

### Kudden (24/12, kväll)

Kudden låg längs med kroppen, framför magen, så att huvudena svävade bakom den. Nu ligger den snett in under huvudet, med snirkeln framåt till höger. Det gäller både med och utan `&dal`.

- **Formen:** samma bild, men lagd runt en rulle med snirkeln på änden (`KUD` i `saker.js`). Den gamla formen gick bara att se rakt framifrån.
- **Ensam** (`KUDP`): vriden 1,1 rad (ca 63°), mitt under lilla dinons huvud.
- **Båda sover** (`NATT`): vriden 0,75 rad (ca 43°), 12 % större och 4 cm högre, så att den räcker under båda huvudena.
- **Lilla dinon sitter** (`KUDS`): kudden ligger en bit bort, så att den inte går in i dinon eller täcket.
- **Fallet:** rullen lossnar vriden 0,85 rad, så att snirkeln syns som på kritans teckning, och vrids på plats medan den faller.
- **Knuffen:** rosa dinon står 16 cm längre till höger, så att nosen når kuddens nya ände.
- **Bild:** `st/kudde-fore-efter.jpg`, fyra lägen före och nu. De andra `dal-`arken visar också den nya kudden.

**Kontrollerat:** alla scener med kudden i stillbild med `&dal`, tolv tider utan `&dal`, och täta bilder av fallet (6/s), knuffen (12/s) och täcket som faller (6/s). **Inte kontrollerat:** rörelsen i en renderad film.

## Att putsa härnäst

Bestäm om avsnittet ska ligga i dalen (`&dal`). Sedan en förhandsvisning i rörelse, och slutrendering i 1920 × 1080.
