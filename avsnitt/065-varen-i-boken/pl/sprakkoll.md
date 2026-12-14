# Språkkoll, polska: 065 Våren i boken

14 dec 2026. Gäller `pl/rost.txt` (51 repliker), Julias röstfiler och förhandsvisningen `film/avsnitt-065-pl.mp4`. Inget är ändrat, inspelat eller renderat.

**Claude kan inte höra ljudet.** Rösten är bedömd med mätningar och taligenkänning. Det här ersätter inte en polsktalande som lyssnar.

**Rättat 14 dec 2026:** rad 53 börjar 0,55 s tidigare (3:57,1, när mamman flyger in). Ljudet är ommixat och förhandsvisningen uppdaterad. Rad 57 är omtagen: tagning 3 av 3 (`julia-57-omtag-3.mp3`, 2,735–4,80 s), utan larm i kollen. Gamla 58 är kvar, de nya mätte inte bättre.

## Resultat

- **Texten:** inga språkfel och inget som låter översatt. Två läsningar, oberoende av varandra, kom fram till samma sak.
- **Rösten:** en replik bör göras om (57).
- **Tiden:** en replik börjar en halv sekund för sent för sitt ord (53). Det rättas utan ny inspelning.

## Rader att ändra

| Rad | Grad | Nu | Förslag | Betyder | Varför |
|---|---|---|---|---|---|
| 57-vilken-fin-vardag (4:07) | **Uttal** | Ale piękny wiosenny dzień! | Samma text, ny tagning | Vilken fin vårdag! | *o* i *wiosenny* (wio-SEN-ny) hörs knappt. Mätt låter det närmare *wisenny* eller *wiesenny*. Datorrösten Zosia har ett tydligt *o* i samma ord, och Julia har det i *łaskocze*. Whisper uppfattar ändå rätt ord, så det är troligt, inte säkert. |
| 53-mamman-har-mat (3:57) | **Tid** (inget språkfel) | Leci mama z jedzonkiem! | Samma text, börja ca 0,55 s tidigare | Här kommer mamma flygande med mat! | *Leci* betyder att hon flyger just nu. Hon syns från 3:57,1 och landar 3:57,5, men rösten börjar först 3:57,7. I rad `24g` i `rader.mjs`: 1,75 blir ca 1,2, bara för polska. Det räcker att göra om ljudet. |

Behöver 53 ändå spelas in igen passar *Mama przyniosła jedzonko!* (mamma har tagit med mat) på den nuvarande tiden.

## Omtagningar

| Omgång | Rader i tagningen | Tecken | Tre tagningar |
|---|---|---|---|
| **Rekommenderas** | 57, med 55, 58 och 59 runt om så att tonen hänger ihop | ca 130 | **ca 390** |
| Om det ändå spelas in | 20, med 19 och 22 runt om | ca 80 | ca 240 |

Taggarna är medräknade. Byt bara 57, och 58 om den nya mäter bättre. Mät den nya 57:an på samma sätt: *o* ska höras i *wiosenny*.

## Osäkert: behöver en polsktalande

| Rad | Fråga |
|---|---|
| 57, 02 | Hörs *o* i *wiosenny* och *wiosna*? I 02 finns det, men kort och i ljust tonläge. Den får vara kvar. |
| 58 *Myszko, jesteś zmęczona?* | Ska vara JES-teś. Tonen ligger klart högre på *-teś*. Det kan vara frågans melodi. |
| 20 *Podlejemy kwiatki?* | Ska vara pod-le-JE-my. Början är starkare än *-je-*. Det kan vara så Julia börjar en mening. |
| 55 *I najmniejszy też. Mniam!* | Rätt polska. Känns den hel utan verb, när bilden visar att den minsta får mat? Annars *Najmniejszy też je. Mniam!* (den minsta äter också). Spela inte in den bara för det. |
| 12 *Kwiatki zwiesiły główki.* | Rätt och bildligt, lite mer bokspråk än *opuściły główki*. Behåll. |
| 60 *No to robimy pa, pa!* | Sägs *pa, pa* i ett svep, som föräldrar säger det? |

## Det som kontrollerades

**Grammatiken:** tilltalsformerna stämmer (*myszko, kredko, motylku, biedronko, gniazdko*). Räkningen också: *jedno, dwa, trzy* för äggen (neutrum) och *jeden, dwa, trzy* för ungarna och blommorna (maskulinum). De ska vara olika. *Są głodne* och *wszystkie wstały* stämmer med *ptaszki* och *kwiatki*. Inga djurnamn, inget *Co to może być?*.

**Uttalskollen** (`qa-uttal.py --sprak pl`) gav 8 repliker med rött. Samma kontroll på Zosia skilde ut bruset:

| Larm | Bedömning |
|---|---|
| *jeszcze* (07, 26), *jedzonkiem* (53) rött | Brus. Zosia får samma larm på samma ljud. |
| *wiosna* (02) rött | *o* finns i mätningen men är kort. Lyssna. |
| *wiosenny* (57) rött, och gult på betoningen | Troligt fel, se ovan. |
| Hack i 28, 50 och 54 rött | Inga klipp. 28 och 54 ligger på *t* och *d*, 50 i utklingningen efter sista ordet. |
| Avklippt slut i 18 och 36, gult | Inget ord är klippt. Orden klingar ut, det som kapas är andning. |
| Betoning i 12, 36, 37, 50, 51, 60, 62, gult | Troligen brus: utrop, skratt eller fallande ton. Den enda jämförelsen är Zosia, så mätningen är svag. *Robimy* mäter likadant i 064 och 077. |

**I filmen:** alla 51 repliker hittades, i rätt ordning och hela. Ingen går in i nästa.

**Pauserna**, mätta mellan talen i den färdiga filmen:

- De flesta är 2,5 till 6 s. Det är ingen brådska någonstans.
- Kortast är 0,8 s mellan 04 *O, jest kredka!* och 05 *Hmm… co to będzie?*, sedan 1,2 s före 50 och 1,7 s före 59. Tyska filmen har 0,9, 1,2 och 1,9 s där.
- Längst är 9,2 s före 12 (musens pip, solen, blommorna som sjunker) och 10,1 s före 33 (fjärilen och nyckelpigan kommer). Tyska filmen har 8,8 och 10,3 s.
- Musens suck före 59 (4:15) slutar precis när Julia börjar, med 0,05 s emellan. De går inte in i varandra.

**Djurljuden:**

- Musens svenska "Hej då!" är borta. Vid 4:38,9 ligger det ordlösa pipet `mus-fortjust-1`.
- Musen säger fortfarande svenska "Hej!" en gång, 0:36,6 (`mus-hej-1`). *Hej* är också en polsk hälsning, så det är avsiktligt och kan vara kvar.
- `oj-oj-1` (1:26,5) och `ooh-1` (3:00,5) fungerar på polska. Övriga musljud i filmen är pip, fniss och suckar.

## Förslag till ordlistan

`ordlista.md` är inte ändrad. Ord härifrån som båda läsningarna godkände:

| Svenska | Polska |
|---|---|
| fågelbo / ägg | gniazdko, ptasie gniazdko / jajeczko, jajeczka (neutrum: *jedno*) |
| fågelungar | ptaszki (*pisklęta* är mer exakt men svårare, och blir neutrum) |
| fjäril / nyckelpiga | motylek, motylku (m) / biedronka, biedronko (f) |
| tulpan / vattenkanna / vattna | tulipan (m) / konewka / podlewać, *Podlejemy kwiatki?* |
| blommorna hänger / reser sig | kwiatki zwiesiły główki / wstały |
| är törstig | chce mu się pić, chce im się pić |
| det kittlas | Ale łaskocze! |
| mat (till ungar) | jedzonko |

Regel att lägga till: *leci* bara medan djuret syns flyga. Har det landat: *Mama przyniosła…*
