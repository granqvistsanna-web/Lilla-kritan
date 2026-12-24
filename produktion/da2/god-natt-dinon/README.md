# Dinoland 6: God natt, dinon

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)). Manuset ligger i [manus.md](manus.md). Byggd natten 24/12 efter [bygge-3-6.md](../bygge-3-6.md).

| Fil | Vad |
|---|---|
| `god-natt-dinon-snabb.mp4` | förhandsvisningen (960 × 540, 15 bilder/s) med röst, ljud, intro, kritring och prenumerera-kort |
| `film.js` | hela filmen: scenerna akt för akt, kamerorna, ansiktena, kritan, trollsländan och ljuden |
| `saker.js` | ljuset, bladen, kudden, gräshögen, tussarna, täckena och sitt- och sovposerna |
| `rorelse.js` | gång, hopp, blick och de andra rörelserna |
| `index.html` | laddar avsnitt 2:s frusna `../dinon-sitter-fast/bas.html` med de tre filerna. Basen läses bara, den ändras aldrig |
| `rost/`, `rost.txt`, `rost-langd.json` | Malins 32 repliker och deras längder. Hela tidslinjen räknas ur längderna |
| `bilder/` | himlarna, bladet, kudden, täcket, gräshögen och tussarna. `original/` ur ElevenLabs, `jobb.json` prompterna, `frilagg.py` friläggningen, `*-kontur.json` konturerna som kritan ritar |
| `ljud-original/` | tagningarna till gäspningen och nysningen |
| `rendera-snabb.sh` | förhandsvisningen |
| `strip.mjs` | bildremsor direkt ur scenen till `st/`: `node strip.mjs namn "a:b:steg,t,t" [kolumner] [bredd]`, eller `--js uttryck` |
| `rorelsekoll.mjs` | glidande fötter och ryck i huvudet |
| `ljus-prov.js`, `prov.html`, `stills/` | stillbildsproven av kvällsljuset |

## Så fungerar det

- **Ljuset** byts vid klippen: `GULD` (akt 1), `ROSA` (akt 2), `VIOL` (akt 3). Himlen är en målad bild per akt, ängen färgas i koden så att gräset inte byter mönster.
- **Kameran** står från sidan i akt 1 (`ogon`) och framifrån i akt 2 och 3 (`framifran`, `NARH`, `BADA`), så att båda ansiktena syns när dinorna ligger. Palmen flyttas per kamera (`palm`).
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

## Att putsa härnäst

Inget kvar på listan. Nästa steg är att Sanna ser filmen, och sedan slutrendering i 1920 × 1080.
