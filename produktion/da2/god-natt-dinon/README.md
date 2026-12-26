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
- **Sovposerna** (`sovL`, `sovR`) ligger på sidan med huvudet på kudden. Andningen går alltid. Lilla dinon lägger sig och sätter sig upp i bild sedan 26/12 (`mellanL`), och rosa dinon hoppar i säng i bild (`INR`, 2:36).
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

**Sedan 25/12 är grottan standard** (Sanna: *"Vid grottan"*): `&dal` behövs inte längre, `&utandal` ger den gamla platsen, och `rendera-snabb.sh` renderar grottan (`UTANDAL=1` före ger den gamla).

Med `&dal` i adressen utspelar sig avsnittet vid **Klippan, framför grottan**, i den långa dalen (`../platser/README-dalen.md`). Utan `&dal` är platsen som förut. Repliker, tider, ljud, poser, säng och händelser är orörda. Kudden är ändrad efteråt, i båda (*Kudden* nedan). **Ingen kamera är flyttad.**

**Utbytt med `&dal`:** palmgruppen, bladbusken och de lösa tuvorna är borta. **Kvar:** nysgräset, sängen, kudden, täcket, dinorna, trollsländan, kritan och himlens tre bilder.

### Så är platsen löst

- **Akt 1** ser dalen från sidan, vid 46,3 m. Klippan står bakom och till höger. Till vänster är det öppet mot dammen, fräkenväggen och den låga solen.
- **Akt 2 och 3** tittar åt ett annat håll. Därför vrids hela dalen ett kvarts varv runt sängen (`dalen()` sist i `plats.js`), så att grottan står bakom sängen. Kameran, sängen och poserna står stilla.
- **Mynningen** (bortvald 25/12, se *En och samma bakgrund*) var en egen närbild i akt 2 och 3 (`bilder/mynning.png`), eftersom klippans grotta blev suddig nära kameran. Valvet är breddat i `mynning.py`, så att båda huvudena ligger inne i det och ingen stenkant går rakt bakom ett ansikte.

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
- **Ormbunken på klippan** satt som en tofs på lilla dinons huvud vid 0:09–0:16 och i svansnärbilderna 0:50–1:01. Dalen är skjuten 1,6 m i sidled i de tre scenerna (`dz`).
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

`&dal` finns bara i adressen. Förhandsvisningen på den nya platsen (960 × 540, till `god-natt-dinon-dalen.mp4`) görs så här från repots rot. Med `UTANDAL=1` före renderas den gamla platsen.

```bash
LK_KODA=1 bash produktion/da2/god-natt-dinon/rendera-snabb.sh
```

Bilder i 1920 × 1080:

```bash
node produktion/three-rum/render.mjs produktion/da2/god-natt-dinon 78 107 164.5 --fraga 'rost&dal'
```

### Natten till 25/12, inte sett av Sanna än

Valen är gjorda under natten och ändras lätt tillbaka.

- **Valvet är större i akt 3** (12 % bredare, 16 % högre, 0,3 m åt höger), så att rosa dinon ryms under det när hon sitter. Vid 1:09–1:19 är det flyttat 1 m åt höger, så att kanten inte går bakom lilla dinons nos. `myn` i `plats.js`, per akt eller per scen.
- **Mynningens kanter:** i full storlek syntes en violett rand innanför valvet och orange strimmor i sandens fot. Insidans mask följer nu valvets kritlinje, och foten har en kort, mjuk kant (`mynning.py`).
- **Täcket lägger sig över kuddens ände** när det faller (1:57). Med den vridna kudden gick det rakt igenom. Gäller både med och utan `&dal` (`kudY` i `film.js`).
- **Bladet** svepte genom lilla dinons hals när det landade (1:15). Lilla dinon står nu 0,5 m längre åt vänster i den scenen. Felet fanns även i den gamla filmen, och rättningen gäller båda platserna.
- **Platsen:** avsnitt 4 ligger vid klippans kant, tre meter härifrån. Rekommendationen är att 6 stannar vid grottan, och filmen är byggd på den.
- **Alternativet skogsgläntan** ligger bakom `&dal=glantan`: en 4 m bred öppning mellan de två skogsväggarna, vid −9 m, med skog på båda sidor. Bara stillbilder, se *Grottan eller gläntan*.

### Bilder

- `st/dal-fore-efter-1.jpg`, `-2`, `-3`: en akt per ark, alla kameror, i dag till vänster och dalen till höger.
- `st/dal-tre-ljus.jpg`: en helbild och en närbild per akt.
- `st/dal-grottan-eller-glantan.jpg`: grottan och gläntan bredvid varandra, sex tider.
- `st/dal-bredvid-dinoland-1.jpg`: två rutor ur Dinoland 1 bredvid två härifrån.

Mynningen är gjord i Google Flow (Nano Banana 2.1, **0 krediter**), med klippans källbild som referens. Prompten ligger i `bilder/jobb-plats.json` under `mynning`.

### Kontroll

- **Alla 37 scener** är sedda med `&dal`, minst en stillbild var (44 bilder).
- **Utan `&dal`** (före kuddändringen)**:** åtta tider jämförda med koden före omgången, plus tre i introt. Sex av de åtta är exakt lika minst en körning av den gamla koden. 2:30 och 3:25 skiljer 108–283 av 518 400 bildpunkter i sista körningen, men var exakt lika i körningen före. Den gamla koden skiljer lika mycket från sig själv mellan två körningar.

**Filmen före granskningen, nu `god-natt-dinon-dalen-forra.mp4` (natten till 25/12):**

- **Samma längd och ljud:** 6 508 bildrutor, 216,97 s, som `god-natt-dinon-snabb.mp4`. Ljudspåret är exakt lika (md5 `29cc731f…` i båda). Den gamla filmen är orörd.
- **Rörelsen:** hela berättelsen (0:05–3:30) är sedd i 6 bilder per sekund i den slutliga filmen. Alla 36 klipp är sedda för sig i nattens första rendering, före de sista rättningarna.
- **Utan `&dal`:** de rättade ställena är sedda i åtta stillbilder.
- **Full storlek:** 1920 × 1080 vid 1:18, 1:47, 2:44 och 3:12. Mynningen och klippan är skarpa.
- **`qa-film.sh`:** alla rader tomma utom svart 3:29,8–3:30,4 (irisen före prenumerera-kortet) och 3:36,3–3:36,9 (slutet), precis som i den gamla filmen. −16,1 LUFS, topp −1,7 dBFS.

**Inte kontrollerat:** ingen har lyssnat på filmen i natt (ljudspåret är oförändrat). Filmen är inte renderad i 1920 × 1080, bara stillbilder. Skogsgläntan är bara stillbilder.

### Kudden (25/12: ny vinkel ur Flow, godkänd av Sanna)

Sanna 25/12: *"create new angle in flow"*, *"angle should be more from front slight snett trekvartsperspektiv"*. Den vridna rullen från 24/12 är borta. Kudden är nu en ny bild ur Google Flow: framifrån, lite snett, med en grop för huvudet.

- **Bilden:** `bilder/kudde-snett.png` (Nano Banana 2.1, 0 krediter, prompten i `bilder/jobb.json`, originalet i `bilder/original/`). `frilagg.py` gör konturen kraftigare. `kudde-snett-kontur.json` är kritans linje.
- **Formen** (`KUD` i `saker.js`): rak framsida och en ovansida som böjer sig bakåt, så att kroppen ligger bakom framkanten och huvudet i gropen. Kudden vrids aldrig, den ritas för kameran framifrån.
- **Lägen** (`film.js`): `KUDP` ensam, `KUDS` medan lilla dinon sitter, `NATT` när båda sover (24 % bredare).
- **Kritan** ritar konturen, gropen, bladkanten och snirkeln i samma vinkel, och kudden faller rakt ner.
- **Bild:** `st/kudde-ny-vinkel.jpg`, fyra lägen före och nu.

### Oberoende granskning och rättningar (natten till 25/12), inte sett av Sanna än

En ny granskare såg hela filmen i 6 bilder per sekund utan att veta hur den var tänkt, och skrev upp 34 fynd. Repliker, tider, ljud, handling och intro är orörda. Tiderna gäller filmen `god-natt-dinon-dalen.mp4`. Filmen före rättningarna ligger kvar som `god-natt-dinon-dalen-forra.mp4` tills den nya är sedd.

| Nr | Tid | Fynd | Läge |
|---|---|---|---|
| 1 | 1:09,3–slut | Platsen känns inte igen efter klippet till kvällen | **Rättat.** Grottan syns nu i fler bilder i akt 1, och vassen vid dammen syns till vänster om klippan i akt 2 och 3 |
| 2 | 0:50,4–1:03,3 | Lilla dinon ser nedsjunken ut vid svansen | **Rättat.** Hon ligger i gräset från sängen, tuvorna täcker kanten mot marken |
| 3 | 0:38,2–0:38,7 | Gräset flyger före själva nysningen, en ruta är tom | **Rättat.** Huvudet slår ner först, sedan flyger gräset, ingen tom ruta |
| 4 | 2:34,3–2:50,2 | Rosa dinon svävar när hon sitter | **Rättat.** Hon lutar mindre bakåt, så alla tassar når marken, och har en mjuk skugga under sig |
| 5 | 0:57,7–1:01,1 | Rosa dinons ansikte är utanför bild när hon är så glad | **Rättat.** Bredare bild, både det glada ansiktet och svansen syns |
| 6 | 1:57,1–2:07,9 | Lilla dinon är helt täckt i 11 s | **Delvis.** Täcket rör sig mer medan hon letar efter kanten. Tiden är låst |
| 7 | 1:56,7–1:57,3 | Täcket faller som en hatt | Inte rättat. Formen följer dinon som sitter under, en ny form är ett större jobb |
| 8 | 1:46,3–1:49,8 | Ingen vind och inget huttrande under "Brr!" | **Rättat.** Tre strån blåser förbi under repliken, och hon ruskar på sig två gånger tydligt |
| 9 | 2:07,9 | Hoppklipp från täckt till liggande | Inte rättat. Kräver en ny rörelse och mer tid |
| 10 | 0:29,0 | Gräshögen finns plötsligt | Inte rättat. Tidshoppet är berättat i klippet |
| 11 | 2:19,5 | Ljuset hoppar mellan akt 2 och 3 | Inte rättat. Det är aktbytet, kvällen blir natt |
| 12 | 0:40,8–1:09,3 | Tuvorna ser planterade ut framför fötterna | **Rättat.** De lägger sig ner när de landat |
| 13 | hela | Bollhuvud och klubbor när lilla dinon ligger på sidan | Inte rättat. Det är figurens form |
| 14 | 2:50,2– | Rosa dinons kropp syns inte under täcket | Inte rättat. Täckets form skulle behöva göras om för två |
| 15 | flera | Linjer rakt ut ur huvudena (klippans kant, grottans inre bågar) | **Delvis.** Bågarna inne i grottan är svaga, och klippan ligger lika i akt 1 efter första scenen. Kvar: avsatsens kant bakom lilla dinons huvud vid 0:09–0:16, och klippans kant bakom rosa dinons huvud vid svansen (0:46–1:03) |
| 16 | 0:51,7, 1:26,8 | Blundar på mage, somnar sittande | Inte rättat. Det är handlingen |
| 17 | sju ställen | Ögonlocken fastnar halvvägs när de somnar | **Rättat.** En hel blinkning, sedan sluts ögonen på 0,15 s |
| 18 | 2:58,3 | Trollsländan vänder på en enda bildruta | **Rättat.** Den svänger mjukt på väg ner mot nosen |
| 19 | 2:55,3 | Repliken börjar innan trollsländan syns | **Rättat.** Den kommer in 0,6 s tidigare |
| 20 | 2:44,7–2:45,8 | Gruppen hoppar stelt åt sidan (osäkert) | Inte rättat. Hör ihop med att rosa dinon kryper in |
| 21 | 3:10–3:18 m.fl. | Nästan lika bilder efter varandra | **Rättat.** Sju utsnitt skiljer sig tydligare |
| 22 | 0:17,9–0:46,2, 1:03,3–1:09,3 | Lilla dinon sitter med framtassarna i luften | **Rättat.** Tassarna står på marken |
| 23 | 0:50,4–1:03,3 | Ljusa flisor vid rosa dinons framben | Inte rättat. Det är modellens egen färg i benvecket, inget fel i scenen |
| 24 | 0:47,0–0:49,7 | Lilla dinon står när repliken säger kudde | Inte rättat. Tid och handling är låsta |
| 25 | hela | Täcket är plattare än sängbladet | Inte rättat. Val av utseende |
| 26 | 1:52,3–1:57 | Tredje bladet faller framför ansiktet (osäkert) | Inte rättat. Det är så täcket hamnar över henne |
| 27 | 1:51–1:52 | Kritan är delvis utanför överkanten | Inte rättat. Den är på väg in i bilden |
| 28 | 2:47–2:50 | Ljusgrön flik bakom kudden (osäkert) | Inte rättat. Det är täckets hörn, som ligger under kudden |
| 29 | 1:02,1–1:02,6 | Rosa dinon gapar för stort (osäkert) | **Rättat.** En liten rund mun |
| 30 | 2:59–3:27 | Trollsländan täcker ena ögat, inga ögonstreck när den blundar | Inte rättat. Den sitter på nosen enligt handlingen, och ögonstrecken finns inte i den delade figuren |
| 31 | 0:38,4–0:40,7 | Tuvor över rosa dinons kind | Inte rättat. Gräset flyger, syns bara ruta för ruta |
| 32 | 2:39,6 | Repliken börjar 0,3 s före klippet | Inte rättat. Tiden är låst |
| 33 | 1:15,5–1:15,7 | Bladets spets snuddar lilla dinon (osäkert) | **Rättat.** Hon står 12 cm längre åt vänster |
| 34 | 0:00–0:04,3 | Det gamla introt | Inte rättat. Introt rörs inte i natt |

**17 rättade eller delvis rättade** (15 helt, 2 delvis), **17 kvar**.

- Nästan alla scener ändrades (klippans läge, vassen, bågarna i grottan), så hela bilden renderades om i ett svep, inte bara korta bitar. Tre bitar renderades sedan en gång till och sattes in: 0:09–1:09, 2:19–2:28 och 3:00–3:10. De första 8,6 sekunderna (introt och första scenen) är tagna direkt ur `-forra`, eftersom klippans nya läge annars ändrade introt.
- Hittat och rättat på vägen: grästuvorna stack upp som horn bakom lilla dinons huvud (2:19–2:28), och rosa dinon gapade stort på en bildruta vid "Puh!" (3:05).
- **Skenet runt första bladet (1:16–1:18,5)** flimrade eller syntes nästan inte alls: det låg 6 mm över marken och avrundningen avgjorde vilken som ritades. Hittat av sessionen som renderar Dinoland i fframes. Nu 2 cm över marken (`glod(B0, …, 0.02, …)` i `film.js`), och skenet är jämnt hela vägen. Biten 1:14–1:22 är omrenderad och insatt, längd och ljud är som förut.
- Rättningarna i figurer, ögon, gräs och kameror gäller också utan `&dal`. `god-natt-dinon-snabb.mp4` är inte omrenderad.

### Grottan eller gläntan, inte sett av Sanna än

`st/dal-grottan-eller-glantan.jpg`: sex tider (0:18, 0:51, 1:40, 1:48, 3:25, 3:19), en helbild och en närbild per akt, grottan till vänster och gläntan till höger. Gläntans två fel är lagade: stjärnorna syns nu över öppningen, och ränderna vid horisonten är borta (himmelsbilden tog slut). Skogen längst bort är lägre. Grottan är fortfarande standard för `&dal`.

Det gamla arket med bara gläntan (`st/dal-glantan-tre-ljus.jpg`, gjort tidigare i natt, visade de två felen) raderades när det nya var klart. `st/dal-fore-efter-*.jpg`, `st/dal-tre-ljus.jpg` och `st/dal-bredvid-dinoland-1.jpg` är tagna före rättningarna i tabellen ovan.

### Miniatyr och YouTube-text, utkast, inte sett av Sanna än

- `thumbnail/miniatyr-dinoland.png` (och `miniatyr-utan-text.png`): båda under täcket med huvudena på kudden. Google Flow, Nano Banana 2.1, 0 krediter, två rutor ur filmen som referens. Fyra förslag ligger i `thumbnail/flow/`, det valda är `scene-02-v2`. Beskuren till 90 % och färgen dämpad 10 %.
- `node thumbnail/rendera.mjs` gör om den med texten, utan att ändra den delade mallen. Raden till `DINO` i `verktyg/miniatyr-dinoland.html`, när den ska in: `{ id: '6', ut: '/produktion/da2/god-natt-dinon/thumbnail/', bild: '/produktion/da2/god-natt-dinon/thumbnail/miniatyr-utan-text.png', titel: ['God natt,', 'dinon'], farg: '#C8364A', ljus: '#F6BCD3', tagg: '#C83B65', kontur: '#6E2245' }`
- Miniatyren visar slutet, att båda får plats i sängen. Vill Sanna inte avslöja det är `scene-01-v2` alternativet: lilla dinon i sängen och rosa dinon bredvid.
- `youtube.md`: titel, beskrivning, kapitel, taggar och ljudkrediter. `puff` kräver en kreditrad (CC BY).
- **Ljud:** `tindra-1` och `-2` är bytta mot `tindra-3` och `-4` (25/12).

### Kontroll av den rättade filmen (25/12 kl. 04)

- Samma längd som förut: 216,967 s, 6 508 bildrutor, 960×540. Ljudspåret är bit för bit detsamma som i `-forra`.
- Introt (0:00–0:04,3) är samma bilder som i `-forra`, bara omkodade. Nio stillbilder ur koden stämmer med filmen på samma tider.
- `qa-film.sh`: inga anmärkningar utom svart 3:29,8–3:30,4 och 3:36,3–3:36,9, som förut (tonningarna före och efter prenumerera-kortet).
- Hela filmen är sedd i 6 bilder/s, och de tre insatta bitarna en gång till.
- **Inte kontrollerat:** ingen har lyssnat, filmen är inte renderad i 1920×1080, och gläntan finns bara som stillbilder.

### Täcket och plingen (25/12 kl. 10), inte sett av Sanna än

- **Huvudet genom täcket (2:02,5–2:04):** felet låg inte i `bara()`. Täckets topp svajar i sidled när lilla dinon letar efter kanten (`livs`), men huvudet under stod stilla, så själva 3D-huvudet stack ut på sidan: vid 2:02,6–2:02,8, 2:03,3 och 2:03,8–2:03,9. Nu är halsen 25 % kortare så länge hon är helt gömd (`neck_01` i scenen med `dold`), så att huvudet ligger kvar under täcket. Täckets form och svaj är orörda.
- **Mätt:** strålar från kameran mot huvudets punkter i alla 191 bildrutor i scenen: ingen punkt syns. Med den gamla koden syntes upp till 179 av 1 590.
- **Plingen:** `tindra-1` och `-2` är bytta mot `tindra-3` (1:14, 0,26) och `tindra-4` (1:37, 0,27), samma nivå som förut mätt på de starkaste 50 ms. De nya klingar ut fylligare. Det tredje plinget (1:55) var redan `tindra-3` och är orört. Inget ligger på en replik. Källan (ElevenLabs SFX 2026-11-11) står i ljudens README.
- **Filmen:** bara 2:01,5–2:07,9 är omrenderat och insatt i `god-natt-dinon-dalen.mp4`, 216,93 s och 6 508 bildrutor som förut. Bilden utanför är densamma, bara omkodad, och ljudet skiljer bara vid de två plingen. Förra filmen ligger kvar som `god-natt-dinon-dalen-fore-tacke.mp4`.
- **Kontroll:** `qa-film.sh` tom utom svart 3:29,8–3:30,4 och 3:36,2–3:36,9 som förut, −16,2 LUFS, topp −1,7 dBFS. `ljudkoll.mjs`: samma tre korta överlapp som förut. `glidkoll.py`: inget glid. `huvudkoll.py`: klippen och de snabba rörelserna. Sett i bild: 2:00–2:08 i 12 bilder/s, 1:33–2:01 och 2:36–3:10 i 6 bilder/s.
- **Inte kontrollerat:** ingen har lyssnat på de nya plingen, och filmen är inte renderad i 1920 × 1080.

### Omklippt efter Sannas granskning (25/12 kl. 13:40), inte sett av Sanna än

Sex punkter på filmen från 09:52, och *"aim for visually stunning, clear and engaging and smooth animations"*. Filmen är 196,9 s + kortet (3:24, förut 3:37). Ingen ny röst, inget nytt ljud, 0 krediter.

| Sannas punkt | Nu |
|---|---|
| 0:09 *turn face to camera and yawn* | Lilla dinon vänder ansiktet mot kameran (`vand` −78, negativt är mot kameran i sidvyn) och gäspar med båda ögonen i bild, lite närmare (`ogon(-0.4, 2.05, 0.8)`). Nickarna efteråt görs också mot kameran |
| 0:36 *polish grass on nose* | Strecket i SVG är borta. En riktig grästuss (`nostuss`, samma bild som högen) sitter på nostippen, svajar och dras in mot nosen vid de två inandningarna |
| 0:44 *better grass animation* | Tussarna i nysningen är olika stora, poppar in, snurrar i luften och lägger sig ner. Tussen på lilla dinons huvud följer skakningen, lyfter och singlar ner framför nosen som ett löv (`hattFall`), och hon följer den med blicken |
| 0:53 *skip this scene looks odd* | Svansen som kudde är struken (a08 och a09 används inte, filerna ligger kvar). Efter *"Där flög hela sängen"* kommer en närbild på ledsna lilla dinon med *"Stackars lilla dinon."* |
| 1:10 *abrupt cut and bg did change?* | Bytet från guld och sidvy till rosa och grottan var ett enda klipp. Nu går solen ner i **samma** helbild (`till: ROSA, mix`, `blanda()` i `saker.js`, persikoton mitt i så att det inte blir vitt), kritan flyger in i den bilden och kameran byter håll först när kritan börjar rita. Grottan syns bakom rosa dinon redan i akt 1 (`dz` −2,6), så platsen känns igen |
| 3:14 *trollsländan can sit on head* | Kittlandet på nosen och *"Puh! Inget atjo"* är kvar. Sedan lyfter trollsländan och sätter sig uppe på rosa dinons huvud (`RKRONA`, `hj`), så att hela ansiktet syns när de somnar och i slutbilden |

- **Hittat på vägen:** en ormbunke i bakgrunden satt precis på lilla dinons huvud i akt 1 och såg ut som en andra tuss. Klippan är flyttad 1 m (`dz` i `plats.js`, scen 4 `dz: -3.5`).
- **Ljud:** kvällsljudet (`dino-natur`) tonar över till syrsorna under solnedgången. Två nya överlapp rättade (gnället före *"Stackars"*, *"hm?"* före *"Där kommer kritan"*).
- **Kontroll:** `qa-film.sh` tom utom svart i kortets början och slut som förut, −16,1 LUFS, topp −1,6 dBFS. `ljudkoll.mjs`: de två korta överlappen från förut (c01, c09), inga nya. `huvudkoll.py`: klippen och de snabba rörelserna. `glidkoll.py` flaggar 2:18,1–2:18,3, rosa dinons hopp när hon rycker till (fötterna är 5 cm upp, koden orörd, förut precis under gränsen). Sett i filmen i 6 bilder/s: 0:08–0:17, 0:33–0:47, 0:46–0:58 och 2:55–3:02 (`st/omklipp-*.jpg`).
- **Inte kontrollerat:** ingen har lyssnat på filmen. Akt 2 och mitten av akt 3 är bara sedda på kontaktarket (koden orörd, 14 s tidigare). Inte renderad i 1920 × 1080.
- **Filer:** `god-natt-dinon-dalen.mp4` är den nya, `-dalen-bild.mp4` bilden för nästa fix (`--i`). Förra filmen: `god-natt-dinon-dalen-fore-omklipp.mp4`. De äldre (`-fore-tacke`, `-forra`, `-gammalt-kort`, `-snabb`) är borttagna 25/12 på Sannas ord.

### En och samma bakgrund (25/12 kl. 14), inte sett av Sanna än

Sanna 1:02: *"there are two diffrent bg in video? why? it gets confusng"*. Akt 1 visade klippan med avsatser och en liten grotta, akt 2 och 3 en annan målad bild: grottans mynning i närbild (`bilder/mynning.png`). Nu står **samma klippa på samma ställe i alla tre akter** (`VY.fram` i `plats.js` har samma meter och avstånd som `VY.sida`), med samma damm till vänster och palmen till höger. Bara ljuset ändras: guld, rosa, violett. Mynningen och vassen framifrån används inte, `&mynning` ger dem tillbaka. Kameror, poser, repliker, tider och ljud är orörda.

Bara 0:56,4–3:16,9 är omrenderat. Samma 6 108 bildrutor, och ljudspåret är exakt detsamma. `qa-film.sh` tom utom svart i kortets början och slut som förut. Förra filmen: `god-natt-dinon-dalen-fore-bakgrund.mp4`. Inte renderad i 1920 × 1080.

### Bladkanten, skutten och vinklarna (25/12 kl. 15), inte sett av Sanna än

Sannas punkter: 1:40 *"flickery edge of leaf"*, 2:32 *"improve smooth animation"*, *"polish angles"*, *"polish video overall"*. Repliker, tider och längd är orörda.

- **Bladkanten:** den osynliga skuggytan skrev djup och åt upp sängbladets bakre kant i vissa bildrutor (1:20–1:52). `skuggYta.material.depthWrite = false`, och bladets kant ligger 2,4 cm över marken i stället för 1,2 (`saker.js`). Samma skuggyta finns i de andra Dinoland-filmerna.
- **Skutten åt sidan (2:30–2:32):** sats ner i bladet, rund båge på 0,5 s (förut 0,28), mjuk landning. Kroppen först, sedan täcket och sist kudden (`hoppK`), och huvudet släpar efter. Ljuden följer med.
- **Täcket (2:33):** fliken lyfts högt bakom huvudet när Malin säger *"Kom in under täcket"* (`gx`, `lyft`). Förut syntes lyftet knappt.
- **Vinklar:** sju scener har ny kamera, så att inga klipp längre går mellan nästan samma bild. Snett från höger (1:47, 2:13, 2:32) syns dammen och vassen från akt 1. 1:53 och 2:18 är närmare och lägre, 1:05 och 2:29 lite närmare, och slutbilden är vidare med stjärnhimlen.
- **Smått:** trollsländans vingar rör sig långsamt när den sitter (förut 9 darrningar/s), och rosa dinon gapar inte längre stort vid 1:50 och 2:19.

**Miniatyren** har samma klippa som filmen (Sanna 25/12: *"Ja, byt bakgrund"*): Google Flow, Nano Banana 2.1, 0 krediter, `scene-02-v2` med en ruta ur filmen (`thumbnail/flow/ref-klippa-natt.png`) som referens. Vald: `thumbnail/flow/klippa-v1.jpeg`, beskuren `crop=1210:681:89:74`, färgen dämpad 10 %. Den gamla med grottan ligger i `thumbnail/aldre/`.

- **Kontroll:** 0:56,4–3:16,9 är omrenderat (960 × 540), längd 203,6 s som förut. `qa-film.sh` tom utom svart vid kortet, −16,3 LUFS, topp −1,7 dBFS. Blinkmätning av hela filmen: bladkanten och vingarna är borta. `ljudkoll.mjs`: samma två överlapp som förut (c01, c09). Ingen har lyssnat på filmen, och den är inte renderad i 1920 × 1080. Förra filmen: `god-natt-dinon-dalen-fore-vinklar.mp4`.

## Att putsa härnäst

Platsen är avgjord: **grottan** (Sanna 2026-12-25: *"Vid grottan"*, filmen `god-natt-dinon-dalen.mp4`). Kudden är godkänd (Sanna 2026-12-25: *"Ja, kudden är bra"*). Kvar för Sanna: om miniatyren får visa slutet. Sedan slutrendering i 1920 × 1080.

## 26/12: likadant som de andra Dinoland-filmerna

- **Räkneanimationen borta** (1:02, 1:25, 1:44): siffran i hörnet, den gula glöden runt bladet och poppet, som i avsnitt 2, 3 och 4. Malin räknar som förut. `&rakna6` visar den igen.
- **Introt** är Flygturen (`../intro/pa-forhandsvisning.sh`), och **prenumerera-kortets ljud** är 5 dB lägre, samma nivå som i de andra filmerna.
- Bara 1:02–1:06, 1:24–1:28 och 1:42–1:48 är renderade om. `god-natt-dinon-dalen-bild.mp4` (bilden utan intro och kort) har nu nyckelrutor var 2:e sekund, så `hel.py --i` kan klippa in bitar i den. Filmerna före heter `…-fore-siffror.mp4`.

## 26/12: lilla dinon byter ställning i bild

Sanna 1:37: *"make animations of yellow dino more smooth and seamless cuts"*. Lilla dinon satt i en bild och låg i nästa i tre klipp. Nu gör hon rörelsen i bild och klippet ligger mitt i den. Repliker, tider och längd är orörda.

| Klipp | Förut | Nu |
|---|---|---|
| 1:28,2 helbild → närbild | satt, sedan låg hon | hon tippar ner på kudden från 1:27,0, blundar när huvudet når fram och landar 0,35 s in i närbilden |
| 1:36,0 närbild → helbild | låg, sedan satt hon | hon lyfter huvudet från 1:35,5 när hon fryser och sitter upp 1:37,0 |
| 1:53,7 tältet → under täcket | tältet stod, sedan låg täcket platt | tältet sjunker ihop mot kudden från 1:53,1, huvudet är ute efter klippet och täcket lägger sig till 1:54,3 |

- **`mellanL(A, B, k)`** (`film.js`) blandar två poser: läget, vridningen och varje led. Huvudet släpar efter (läggs sist, lyfts först) och kroppens lägsta punkt följer sängen. **`sjunk`** låter duken falla om över posen bild för bild (`duk`, 25 ms), så att ingenting sticker igenom täcket.
- **Ljud:** tre svaga läten till rörelserna (`landa-mjuk-4` 1:28,3, `prassel-lov-1` 1:35,6, `prassel-tyg-1` 1:53,2).
- **Mät hoppen i klippen:** läget och vridningen 0,02 s före och efter varje klipp (`LILLA.grp` och `hel`, med `node strip.mjs --js`, regeln står i `format/dinoland.md`). De tre klippen: 2–4 cm och 3–5° (förut en hel ställning).
- **De två hoppen som var kvar** (1:05,2 och 2:36,1) är byggda samma dag, se nästa avsnitt.
- **Kontroll:** 1:26–1:56 är omrenderat (960 × 540), längd 203,6 s som förut. `qa-film.sh` tom utom svart vid kortet, −16,2 LUFS, topp −1,6 dBFS. `ljudkoll.mjs`: samma två överlapp som förut (c01, c09). `glidkoll.py` flaggar de tre rörelserna (fötterna lämnar sängen när hon lägger sig, det är inte glid). `huvudkoll.py` hittade ett ryck 1:26,8 som blicken gav, rättat och mätt (under 6° per bild). Sett i filmen i 6 bilder/s: `st/lagger-sig-film.jpg`. Ingen har lyssnat på filmen, och den är inte renderad i 1920 × 1080. Förra filmen: `god-natt-dinon-dalen-fore-lagger-sig.mp4` (och `-j4.mp4`, samma film med J4-introt).

## 26/12: dinorna kommer till sängen i bild

Sanna svarade "Ja, båda" på frågan om de två hoppen som var kvar. Repliker, tider och längd är orörda.

| Klipp | Förut | Nu |
|---|---|---|
| 1:05,2 helbild → halvbild | lilla dinon stod bredvid bladet, sedan stod hon på det (2,1 m) | hon skuttar upp i två små skutt: det första 1:03,9 till bladets kant, det andra lyfter 1:04,9 och landar 0,2 s in i nästa bild, där hon sedan provar bladet med foten |
| 2:36,1 sängen snett → båda i sängen | rosa dinon satt 0,85 m från sängen, sedan låg hon under täcket | hon reser sig 2:33,8 (under *"Kom in under täcket"*), skuttar fram till sängkanten 2:34,4, hoppar i säng 2:35,7 och landar på sidan 0,3 s in i nästa bild. Fliken läggs över henne till 2:37,1 |

- **`mellan(G, A, B, k)`** är `mellanL` för båda riggarna (`RIGL`, `RIGR`). **`KLIV`** håller lilla dinons skutt (`lage`-banan i `staL`), **`INR`** rosa dinons väg: `r` är hela rörelsen och används i båda scenerna, så att klippet hamnar mitt i luften.
- **Täcket** (`inForm`): fliken står lyft tills hon landat och läggs sedan över. Duken lyfts hela tiden upp på båda kropparna (`duk` över rosa och lilla, 12 varv), annars stack lilla dinons mage igenom när fliken lades över. Kudden blir bred nog för två under hoppet (`INR.kud`).
- **Blicken:** lilla dinon släpper bladet med blicken före andra skuttet. Hon hoppar över punkten hon tittade på, och då slog huvudet runt 66° på en bildruta (`huvudkoll.py` hittade det).
- **Ljud:** `hopp-mjuk-1/2` vid avstampen, `puff-2` när lilla dinon landar, `landa-mjuk-2` och `puff-1` när rosa dinon landar. `lagga-sig-1` är flyttat från klippet till landningen (2:36,3).
- **Kontroll:** 1:02–1:08 och 2:32–2:38 är omrenderade (960 × 540), längd 203,6 s som förut. Hoppen i klippen: lilla dinon 7 cm och 3° vid 1:05,2, rosa dinon 18 cm och 7° vid 2:36,1 (hon är i luften, det är rörelsen). Rosa dinon går aldrig djupare i kudden eller närmare lilla dinon än i den godkända sovposen. `qa-film.sh` tom utom svart vid kortet, −16,2 LUFS, topp −1,6 dBFS. `ljudkoll.mjs`: samma två överlapp (c01, c09). `huvudkoll.py`: högst 8,7° per bildruta vid avstamp och landning. Sett i filmen i 6 bilder/s: `st/kliver-upp-film.jpg` och `st/hoppar-i-sang-film.jpg`. Ingen har lyssnat på filmen, och den är inte renderad i 1920 × 1080. Förra filmen: `god-natt-dinon-dalen-fore-kliver-upp.mp4`; `-fore-lagger-sig.mp4` och `-j4.mp4` är äldre och kan tas bort.

## 26/12: gräset, ansiktet, tänderna och kvällsklippet (Sannas sju punkter)

Filmen är 4,35 s längre (gräset). Alla tider från 0:29 är flyttade, kapitlen i `youtube.md` är uppdaterade. Nya tider i tabellen.

| Sanna | Nu |
|---|---|
| intro: *"i dont like the plopp sounds"* | `pop-1`/`pop-4` borta. De hörde till det gamla introts bokstäver. Flygklippet är **J5** (se `../intro/README.md`) |
| 0:28 *"add more moving around to collect grass"* | ny bild 0:29–0:32: rosa dinon går längre bort och knuffar ihop tuss efter tuss (`knuff`, `gaR` med `rot` PI). Hon kommer in i helbilden med gräset framför sig och högen växer (`hog` är nu en storlek 0–1) |
| 0:37 *"move face to camera"* | 0:38: hon vänder ansiktet mot oss när gräset kittlar (`MOTK`, `vand` −78) och tillbaka i nysningen. Tussen viks ner så att ögat syns (`motOss`) och sitter kvar tills hon nyser |
| 0:56 *"more seamless transition between scenes and positions"* | 0:54–1:01: gräset tonar bort, dinorna skuttar isär och ger kritan plats, och klippet 1:00,8 ligger mitt i skuttet. `PLR`/`PLL` är skutten sedda från sidan, `framRikt` samma skutt i nästa bilds riktningar. Kameran har samma höjd på båda sidor. Kroppen vrids ca 1° i klippet |
| 2:08, 2:49 tänderna | 2:12 och 2:54: egen mun, `MUN6` i `saker.js` (ersätter munnen i `bas.html` från `index.html`): vrids med huvudet, tänderna följer läppens båge. Det bortre slutna ögat ritas inte när det vetter bort (var en fläck vid nosen) |

Görs om: `python3 ../hel.py god-natt-dinon --ut ny.mp4 --snabb --intro`
