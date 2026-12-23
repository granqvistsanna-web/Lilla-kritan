# QA 2026-12-23: berättelser och shorts

## Rättat

058, kudden och pyjamasen är klara och ligger på samma sökvägar. **092 är rättad i koden, men filmen är inte omrenderad av mig:** en annan session ("Video visual engagement") bygger om 092 i kväll på Sannas begäran (nya kaninen, färgfält). Den har bekräftat att mina tre rättningar är kvar och att den renderar, sätter ihop och kör `qa-film.sh`. `film/avsnitt-092-forhandsvisning.mp4` (12:19) är alltså fortfarande den gamla filmen tills den sessionen är klar.

| Film | Ny mtime | Fel | Ändrat | Bild |
|---|---|---|---|---|
| 058 | 23/12 21:08 | 4:40–4:57 pinnen hålls inte | Tassen håller pinnen hela vägen, även när hinken sänks | `fix-058-4m40.jpg` |
| 058 | 23/12 21:08 | 5:02–5:09 äpplets arm avhuggen | Hel, rak arm från kroppens kant till äpplet, ända till klippet | `fix-058-5m03.jpg` |
| 058 | 23/12 21:08 | 5:53 gammalt prenumerera-kort | Kortet från 22/12 | `fix-058-5m53.jpg` |
| 092 | väntar på omrendering | 3:38 halvslutna ögon | Blundar glatt, helt | `fix-092-3m38.jpg` (stillbild) |
| 092 | väntar på omrendering | 4:47 ingen kram | Armarna runt nallen, tassarna på nallens sidor, de vaggar en gång tillsammans. Blundar glatt | `fix-092-4m47.jpg` (stillbild) |
| 092 | väntar på omrendering | 5:09 beige ägg | Vitt ägg med gråblå skugga och kontur, syns mot det gräddvita papperet | `fix-092-5m09.jpg` (stillbild) |
| Gissa kudde | 23/12 20:29 | 0:03 fyrkantig färg | Färgen följer kuddens kontur, och hörnen har fått veck | `fix-kudde-0m03.jpg` |
| Gissa pyjamas | 23/12 20:29 | 0:05 fel form | Tröja och byxor med midja, krage, muddar och benslut, som på bilden | `fix-pyjamas-0m05.jpg` |

**Filer:** `avsnitt/058-…/scener/lekplatsen/index.html`, `avsnitt/092-…/fframes/src/video.rs`, `fframes/vitt-agg.py` (ny) och `fframes/media/agg-abc.png` (omfärgad ur `assets/rekvisita/agg-abc`, som är orörd), `godnatt/kudde/index.html` och `godnatt/pyjamas/index.html`. Inga delade filer är ändrade. Inget har kostat krediter.

**Gamla versioner:** `aldre/avsnitt-058-fore-qa.mp4`, `scener/lekplatsen/aldre/lekplatsen-fore-qa.mp4`, `kudde/aldre/kudde-staende-fore-qa.mp4`, `pyjamas/aldre/pyjamas-staende-fore-qa.mp4`. 058:s film och scenfilm är nu lokala filer i stället för länkar till iCloud. Originalen i iCloud är orörda.

**Kontrollerat:**
- **058:** samma längd (10 946 bildrutor), −14,8 LUFS (förut −14,9), `qa-film.sh` utan anmärkning. Jämförd bildruta för bildruta med den gamla: bara de rättade ställena och prenumerera-kortet skiljer sig tydligt, och skarvarna syns inte. Täta bilder (6/s) på båda de omrenderade bitarna. Prenumerera-kortet ligger kvar före outrot.
- **Kudden:** 21,4 s som förut, samma ljudnivå, `qa-film.sh` utan anmärkning.
- **Pyjamasen:** 25,1 s mot 23,5 s, för att kritan ritar fler streck. `qa-film.sh` flaggar kantdarret 9–14 s (3,9 px/s). Den gamla filmen hade samma flagga och högre värde (4,3), så det är inte nytt.
- **092:** bara stillbilder, tagna med den andra sessionens version (20 bilder runt de tre ställena). Inte sedd i rörelse.

**Inte rättat eller inte gjort:**
- 058 på engelska och polska har samma fel. De delar scenkoden, så rättningen kommer med när de renderas om, men filmerna är inte omgjorda.
- `kudde-liggande-mix.mp4` (God natt-mixen) visar fortfarande den gamla färgläggningen. Pyjamasens mixversion görs av sessionen "Gissa godnatt: rörelse i stilla partier".
- Jag kan inte höra, så ljudet är mätt men inte avlyssnat.

| Film | Omdöme | Fel |
|---|---|---|
| 058 Pandan leker ute | **behöver åtgärdas** | 4 |
| 092 Kritan överraskar med färger | **klar efter småfix** | 3 |
| Dinoland 1 | **klar** (inga fel, några finputsar) | 0 |
| Gissa: kudde | **klar efter småfix** | 1 |
| Gissa: pyjamas | **klar efter småfix** | 1 |
| Gissa: säng | **klar** | 0 |

Alla filmer är sedda i sin helhet, 1 bild/s (shortsen 2 bilder/s), och 4–6 bilder/s runt de rörelser som såg misstänkta ut. Repliker och tider är jämförda med manus genom whisper. Ingen film ändrades under granskningen.

## 058 Pandan leker ute: behöver åtgärdas

Fil från 2026-12-08 20:13. 6:04,9, 1920×1080, 30 fps, −14,8 LUFS, topp −3,2 dBFS, ingen fryst bild över 2 s, svart bara vid korten och slutet. Tyst 5:56,8–5:59,6 (kortbytet). Kodkollen (boil, krita, röstfiler): inga anmärkningar.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 5:02–5:09 | Armen som håller äpplet är en avhuggen svart bit med tonad kant som svävar på magen. Den sitter inte ihop med kroppen. [Bild](berattelser-058-5m04.jpg) | Lägg hela armen framför kroppen fram till äpplet, eller äpplet i en tass som sticker ut från sidan | fel | sett |
| 4:55,8–4:56,8 | När hinken sänks försvinner vänsterarmen. Pinnen ligger mot magen och ingen håller den. [Bild](berattelser-058-4m56.jpg) | Behåll armen och fäst pinnen i tassen hela vägen ner | fel | sett |
| 4:40,7–4:42 | Pinnen slutar i luften ovanför tassen, pandan håller den inte. [Bild](berattelser-058-4m41.jpg) | Flytta pinnens fäste till tassen, samma rättning som ovan | fel | sett |
| 5:53–5:58 | Prenumerera-kortet är det gamla (platt gräs, liggande krita). [Bild](berattelser-058-5m55.jpg) | Byt till kortet från 22/12 | fel | sett |
| 4:45,9–4:49 | Malin säger "Puffa på trädet en gång till!", men pandan står och håller pinnen. Trädet gungar av sig självt. | Låt pandan puffa, eller byt repliken | förbättring | sett |
| 4:18–4:26 | Ungefär 9 s nästan stilla bild på trädet, och frågan gäller äpplet på marken. | Närbild på äpplet vid svaret "Det är rött" | förbättring | sett |
| 3:56,5–4:02 | Äpplet på marken är avskuret av bildens nederkant fast frågan handlar om det. Samma sak 4:30–4:49. | Sänk kameran lite | finputs | sett |
| 2:51,5–2:53 | "Bakom gunganden!", men bollen syns nästan helt bredvid. | Göm halva bollen | finputs | sett |
| 4:30–4:36 | Hinken ritas med mörk linje på det gröna trädet och syns dåligt. | Rita den mot himlen | finputs | sett |
| 0:07–0:16 | Teckningen av gunganden har ett handtag, bilden har två. Formen stämmer annars. | Rita båda | finputs | sett |

**Mot dagens format:** introt "Djuren hittar på!" är fortfarande rätt och outrot med pandan stämmer. Bara prenumerera-kortet avviker. **Pandans kanter** är jämna och tunna, och uttrycken varierar och är hela. Det du påpekat tidigare (fågeln, större träd och sandlåda, bollen på gunganden) är med i filmen.

## 092 Kritan överraskar med färger: klar efter småfix

Fil från 2026-12-23 12:19. 6:44,7, 1920×1080, 30 fps, −15,0 LUFS, topp −2,9 dBFS, ingen fryst bild över 2 s. Tyst 6:36,6–6:39,5 (kortbytet). Kodkollen: bara introt flaggas, se sist i tabellen.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 3:38–3:41,7 | "Mmm …": kaninen har halvslutna ögon i nästan 4 s och ser trött och sur ut, inte sugen på glass. Bryter mot regeln om inga halva blundande uttryck. [Bild](berattelser-092-3m40.jpg) | Blanda in det glada blundandet helt, som vid 3:15 | fel | sett |
| 4:47,3–4:49,7 | "En stor kram": armarna pekar uppåt och utåt och nallen svävar framför magen. Ingen kram, och samma halvslutna ögon. [Bild](berattelser-092-4m48.jpg) | Armen runt nallen (som moroten hålls 2:41) och glatt blundande ögon | fel | sett |
| 5:09–5:11 | "Vit!", men ägget är beige bredvid den vita färgpricken. [Bild](berattelser-092-5m09.jpg) | Gör ägget vitt med svagt grå skugga | fel | sett |
| 5:14,6 | "Korgen är full!", men korgen ser tom ut. Att sakerna göms i korgen är Sannas val. | Låt topparna sticka upp just här, eller byt repliken | förbättring | sett |
| 4:50,2 | Nallen åker framför korgen men bakom grodan som sitter på korgkanten. | Låt nallen gå framför båda | finputs | sett |
| 1:37, 2:38, 3:42 | Skuggan bakom saken som lyfter är en rund grå fläck, även för bananen och moroten. | Skugga i sakens egen form | finputs | sett |
| 0:53, 1:37, 2:07, 3:42, 4:08, 5:12 | Raden med färgprickar skärs av bildens överkant i helbilderna. | Flytta ner raden | finputs | sett |
| 1:49–2:05 | Grodans teckning har kvar kroppens nederlinje rakt genom fötterna. | Ta bort linjen | finputs | sett |
| 0:00–0:08 | Introts krita går inte genom `kritan-ritar.js`. | Kontrollera att den ser ut som i de andra filmerna | finputs | misstänkt |

**Nya introt och kortet:** båda är på plats och rätt. **Tidigare påpekanden** som ser rättade ut: moroten äts bett för bett, ägget har samma bakgrund, bananen sticker inte ut under korgen, färgen visas stor först, teckningarna är mer detaljerade. Teckningarna har samma form som bilderna. Sänkt musik och borttaget tickande **behöver lyssnas på**.

## Dinoland 1: klar

Fil från 2026-12-23 13:05. 3:49,7, 1920×1080, 30 fps, −14,8 LUFS, topp −1,0 dBFS.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| hela | Toppen är −1,0 dBFS, gränsen är −1,5. | Sänk toppen vid nästa export | finputs | mätt |
| 1:12,8–1:15,8 | Rosa dinon är nästan helt stilla i närbild i 3 s. | En blinkning eller en liten nick | förbättring | sett och mätt |
| 0:28–0:31 | Rosa dinon sitter med huvudet så långt bakåt att ansiktet blir svårläst: munnen hamnar högst upp på huvudet. | Böj huvudet lite mindre | förbättring | sett |
| 2:16,7–2:19,5 | När rosa dinon ger frukten syns inget öga på den, för huvudet är vridet från kameran. | Vrid huvudet lite mot kameran | finputs | sett |
| 3:23,3–3:24,5 | Den gula kanten runt sten 5 kapas av grannstenen. | Lägg kanten överst | finputs | sett |

**Det nya:**
- **3:28, gula dinons hopp:** bra. Den vänder sig i luften och landar på stenen, inget glid.
- **3:41, kritringen:** bra. Den stannar runt båda ansiktena innan den stängs.
- **3:43, prenumerera-kortet:** det nya kortet är på plats.

**3D-kontakt:** fötterna står på mark och stenar, landningarna stämmer och inga stenar skär genom varandra i de täta bilderna. Frukten går inte genom huvudena. Räkningen 1–6 kommer när dinon landar.

## Gissa: kudde: klar efter småfix

Fil från 2026-12-22 01:18. 21,4 s, 1080×1920, 30 fps, −21,4 LUFS, topp −3,9 dBFS.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:03–0:11 | Den blå färgen är en rak rektangel som inte följer konturen. Hörnen och kanterna är tomma, så teckningen ser inte ut som kudden den blir. [Bild](berattelser-gissa-kudde-0m07.jpg) | Klipp fyllningen mot konturen, som pyjamasen redan gör, och rita hörnens veck | fel | sett |
| 0:15–0:18 | Kuddens vita kant når bildens sidor när den vaggar. | Gör den cirka 8 % mindre | finputs | mätt |
| hela | 21,4 s, formatet säger 23–31 s. | Kan vara kvar, gissapausen är 4 s | finputs | mätt |

## Gissa: pyjamas: klar efter småfix

Fil från 2026-12-22 01:19. 23,5 s, 1080×1920, 30 fps, −20,7 LUFS, topp −3,7 dBFS.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:05–0:12 | Teckningen är en hel dräkt, men bilden är tröja och byxor. Midja, krage och muddar saknas, och stjärnorna ser ut som blommor. [Bild](berattelser-gissa-pyjamas-0m09.jpg) | Rita midjelinjen, kragen och muddarna, och spetsigare stjärnor | fel | sett |
| 0:05–0:16 | Den vita kritan syns knappt mot det ljusa papperet. | Mörkblå krita när den väntar | förbättring | sett |
| 0:20,7–0:23,5 | Tomt, stilla papper i slutet, nästan 3 s. | Korta slutet eller låt pyjamasen gå ut senare | finputs | mätt |

## Gissa: säng: klar

Fil från 2026-12-22 00:48. 22,7 s, 1080×1920, 30 fps, −21,2 LUFS, topp −3,9 dBFS.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:08–0:13 | De två bakre benen är ofärgade i teckningen men orange i bilden. | Fyll dem | finputs | sett |
| 0:18–0:20 | Sängens vita kant når bildens sidor när den vaggar. | Gör den cirka 8 % mindre | finputs | mätt |

**YouTubes knappar (alla tre):** inget hamnar för lågt. Innehållet slutar som lägst vid y 1276, gränsen är 1440.

## Mönster

1. **Tassar som inte håller:** pinnen och äpplet i 058 och nallen i 092. Saken läggs på kroppen utan att armen följer med.
2. **Teckningen saknar delar som bilden har:** kudden, pyjamasen, och mindre i sängen, gunganden och grodan.
3. **Ljudet i de tre shortsen ligger på cirka −21 LUFS**, avsnitten på −15. Shortsen kan låta svaga i flödet. Behöver lyssnas på.

## Tre viktigaste åtgärderna

1. 058: rätta armen vid äpplet och pinnen (4:40–5:09), och byt prenumerera-kort i samma rendering.
2. 092: rätta "Mmm …" (3:38) och kramen (4:47), och gör ägget vitt (5:09).
3. Kudde och pyjamas: rita om så att teckningen stämmer med bilden.

## Det här gick inte att kontrollera

- **`qa-film.sh` är inte körd på någon av filmerna.** Den fick ingen ledig renderingsplats. Ljudnivå, svart, tystnad och fryst bild är mätta separat, och kodkollen är körd på 058 och 092. Kvar är mätningen av line boil i den färdiga filmen, tal som klipps tvärt vid bildklipp, blandat färgomfång, och röstfilerna för Dinoland och shortsen.
- **Ljudets karaktär** är inte avlyssnad: röst, musik, effekter och tickande.
- **092, 0:00–0:30:** whisper slog ihop replikerna, så rad 1–6 är inte jämförda ord för ord. I Dinoland saknas några repliker vid 0:00–0:10 och 2:46–3:04 i transkriptet.
- **Kontakten i Dinoland** är bedömd i bild, inte beräknad med `--kontroll`.

KLAR
