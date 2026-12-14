# Språkkoll: 064 på polska (Zima w książeczce)

Gjord 14 dec 2026 av Claude på `pl/rost.txt`, Julias 55 röstfiler och `film/avsnitt-064-pl.mp4`. Inget är inspelat, renderat eller ändrat.

**Claude kan inte höra ljudet.** Rösten är mätt med `qa-uttal.py --sprak pl`, whisper och vågformen. Det ersätter inte en polsktalande.

**Rättat 14 dec 2026:** rad 17, de första 0,30 s är tystade i röstfilen. Ljudet är ommixat och förhandsvisningen uppdaterad, inget annat i ljudet ändrades.

## Resultat

- **Manuset: 0 rader behöver ändras.** Kasus, genus, tilltal (*króliczku, kredko, śnieżynko, bałwanku*), verbformer och räkneord stämmer. Inga djurnamn och inget *Co to może być?*. En fristående granskare, som inte såg de här slutsatserna, hittade inte heller något fel.
- **Rösten: 1 rad behöver rättas, rad 17.** Den rättas genom att klippa, utan ny tagning.
- **Nya tagningar: 0.** 0 tecken i ElevenLabs.

## Rader som ska ändras

| Rad | Grad | Nu | Förslag | Betyder | Varför |
|---|---|---|---|---|---|
| 17-ett-pannband-varsagod (1:12 i filmen) | Klippt | ett kort ljud, sedan *Ciepła opaska! Proszę, króliczku.* | Samma text. Tysta filens första 0,30 s | Ett varmt pannband! Varsågod, kaninen. | Filen börjar 0,2 s för tidigt i tagningen. Slutet av *rysuje!* från rad 16 hörs som ett cirka 0,1 s långt läte, 0,25 s före *Ciepła* |

**Så rättas 17:** `julia-tagning-1.mp3`, filen är 28,75–31,47 s, men rad 16 slutar först vid ca 28,9 s. *Ciepła* börjar 0,36 s in i filen. Tysta 0–0,30 s och behåll längden 2,72 s, så ändras ingen tid i filmen. Provat på en kopia: whisper hör hela repliken. `qa-uttal.py` larmar inte om felet.

## Raderna som klipptes eller togs om för hand

| Rad | Mätning |
|---|---|
| 03 | Hel. *Brrr, ale zimno! A gdzie jest śnieg?* hörs rätt |
| 16 | Hel, *rysuje* tonar ut som i tagningen. Biten som hamnat i 17 är en kopia, inget saknas här |
| 37c, 37d, 37e, 37f | Hela, *oczka, marchewki, rączki, szalik* har kvar sista stavelsen |
| 44, 45 | Hela, *kamyki* slutar i 44 och inget av det ligger kvar i 45 |

Alla 55 röstfiler finns hela i filmen.

## Larm som inte behöver åtgärdas

Verktyget räknade 12 rader med "troliga fel" (rött). Rad 17 är inte en av dem. De röda larmen:

| Rader | Larm | Bedömning |
|---|---|---|
| 30, 31, 33, 46, 51 | hack i vågen | Lika stort i originaltagningen, alltså inte ett klipp. Troligen konsonanter (*k, p, g, t*) |
| 27, 45 | hack i vågen | Finns inte i originaltagningen, men ligger efter sista ordet, i uttoningen. Inget ord är skadat. Kan klippas om gratis om någon hör ett knäpp |
| 10, 11 | *ś* i *śnieg, śniegu* | Enstaka. Samma ord mäter rätt i 03, 07, 08 och 49, och whisper hör rätt |
| 02, 36 | *w, jest, z* | Verktyget läser *w* och *z* som bokstavsnamn |
| 31 | *Siedzą* | Verktyget väntar sig ett mjukt *dź*. Rätt är hårt *dz* |
| 12 | andra *skrzyp* | Det första mäter rätt och whisper hör båda rätt |

Gula larm på *Cześć* (09, 35) beror troligen på modellen: den hör ordet fel även hos Macens polska röst. Whispers *łóżko* i rad 20 är en felgissning, ljudmodellen hör *uszko* och whisper hör det rätt i filmen.

## Djurljuden

Inga svenska ord som stör. Kaninen säger *hej* två gånger (`kanin-hej-4`, `kanin-ny-hej-2`), och det är också en polsk hälsning. Hej då är bytt mot *Pa, pa!*, som whisper hör rätt. Resten är pip, skratt och *mhm*. `kanin-ny-jippi-1` låter som *jippi/yippee*. På polska säger man oftare *jupi*, men det går att förstå och behöver inte bytas.

## Osäkert: fråga en polsktalande

1. **Betoningen i 55 *bałwanku* och 09 *króliczku*.** Ska vara *bał-WAN-ku* och *kró-LICZ-ku*. Första stavelsen mäter starkare och ljusare. Det kan vara det vanliga tonfallet när man ropar på någon, så de är inte räknade som fel. Låter de fel tas 55 om med grannraderna 54–56 (91 tecken per tagning, 273 för tre) och 09 ensam (25 tecken, 75 för tre). Högst cirka 350 tecken.
2. ***Och!* i 02 och 13:** varmt eller lite teatraliskt? *O!* eller *Ojej!* är vardagligare. Bara en smaksak, inte värd en omtagning i sig.
3. **Ljudorden** *Skrzyp, skrzyp!*, *Pyk!* och *Turlu, turlu*: rätt på papperet, men de ska låta lekfulla.
4. **Helheten:** låter Julia som en polsk förälder? Det går inte att mäta.

## Till ordlistan (inte ändrad)

- *buzia* betyder både ansikte och mun. *Bałwanek nie ma buzi* stämmer här, för huvudet är helt tomt och munnen kommer med i bilden efter näsan.
- *w śniegu* (leka i snön) och *na śniegu* (vara ute på snön) är båda rätt och behöver inte göras lika.
- *mrugnął* täcker både att blinka med ett öga och med båda.
- Kaninens glada rop: *Jupi!* om ett nytt ljud ändå görs.
