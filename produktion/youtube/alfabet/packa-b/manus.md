# ABC väska B – Älgen ska på picknick

Manus 2, 2026-12-25, efter Sannas granskning av första förhandsvisningen (riktningen står i [`format/abc-recept-4-packa-vaskan.md`](../../../../format/abc-recept-4-packa-vaskan.md)). Provet med bananen (`prov/slinga-banan.mp4`) är godkänt, och Sanna sa *"Yes, build it"* om resten. **Manuset är godkänt** (Sanna 2026-12-25, *"Script approved"*). Filmen som helhet väntar på granskning.

**Meningen:** Älgen ska på picknick och packar väskan. Bara saker på B får följa med. Älgen springer och hämtar en sak i taget, håller upp den och visar den för B:et. Bananen, bullen, blåbären och boken får följa med. Filten börjar på F och får stanna hemma. Framme finns inget att sitta på, och kritan ritar en bänk.

Orden är **banan, bulle, blåbär, bok** och **bänk**, alla med ett rent b. Inget av dem finns i B:s recept 3-film (björnen, bollen, ballongen), så filmerna kan stå bredvid varandra i en mix. **Filten** är felet: den hör till en picknick, och den lämnar en lucka att lösa framme. Den är inte fel sak i någon annan bokstav.

## Figurer och bilder

| Roll | Vad |
|---|---|
| Älgen | riggen `algen-ella` (fframes, `kritan::ella`), i **halmhatt** med teal band: picknickens plagg (`assets/karaktarer/algen-ella/klader/stratthatt/`, ur en Flow-bild av älgen i hatten). Varje utflykt får sitt plagg |
| Väskan | `rekvisita/resvaska`: från sidan i delar (bas, lock utifrån, lock inifrån) och uppifrån med fyra fack |
| B:et | B-märket ur recept 3 (vit bricka, blå kritbokstav med ansikte), uppe till vänster i bild som i Kritans ABC. Tonerna i `assets/ljud/roster/alfabet/abc-b-recept-3/` |
| Sakerna | `banan`, `kanelbulle` (sägs *bulle*), `picknickfilt`, `blabar-klunga`, `bilderbok` (boken på snedden, ny Flow-bild 25/12). Ljusa saker har en mörkare linje i sin egen färg runt om (`tonkant` i `fframes/bygg-media.py`) |
| Filtklumpen | `picknickfilt-over-algen`: filten över hela älgen, bara hornen och klövarna sticker ut (Flow-bild 25/12) |
| Bänken | `rekvisita/bank`, kritan ritar den |
| Picknicken | den stora eken (kronan går ur bild, `ek/cut/ek-stor.png`), två blommor, tuvor närmast oss och två moln ur `rekvisita/`, ljust gräs, en himmel som är lite blåare uppåt, en låg kulle långt bort på var sida, fågelkvitter |

**Färgen:** ljus teal vägg (`#D3ECE5`, en ljus ton av väskan) med svaga ljusa prickar som tapet, ännu ljusare golv. Bilden uppifrån har golvets färg, helbilden på B:et väggens.

## Slingan: älgen hämtar en sak

Varje sak är en slinga med samma steg, så att barnet känner igen sig, och ett eget litet skämt.

| Steg | Bild | Malin | B:et |
|---|---|---|---|
| a Idén | Älgen tittar åt sidan, klurig min, hukar och springer ut ur bild | | |
| b Letar | Tom bild. Det skramlar och dunsar utanför, väskan skakar till | en fråga, 0,2–0,5 s in | hoppar till på smällen |
| c In | Älgen springer in med saken högt i handen, bromsar och gungar till | | följer älgen med blicken |
| d Saken | **Närbild på saken** i handen | *En banan!* | |
| e Frågan | Helbild. Älgen visar saken för B:et och tittar upp på det. Saken vickar i handen under pausen (3 s, 2 s för sak 2) | *Börjar banan på B?* | växer och svarar: `x-ja` med två hopp, eller `x-nej` med skakning |
| f Ansiktet | **Närbild på älgen**: jätteglad, eller tveksam och skakar på huvudet | *Ja! Banan börjar på B.* | |
| g Kastet | Älgen hukar, sträcker på sig och kastar saken i en båge ner i väskan | | |
| h Väskan | Uppifrån. Saken faller ner på sin siluett, *duns*, ordet skrivs under | *Bananen ligger i väskan.* | |
| i Glad | Älgen gör ett glatt hopp (eller är mallig, klurig) | | |

Sak 3 och 4 (blåbären, boken) börjar med bilden uppifrån och frågan *"Vad fattas här?"*, och får ett påstående i stället för frågan till B:et (*"Blåbär börjar på B."*). Då hoppar e och f ihop till ett steg.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Taggen gäller hela repliken. Slagens namn (`a1`, `1c`, `2x` …) är samma som i `SLAG` i `fframes/src/video.rs`.

| Del | Bild | Malin |
|---|---|---|
| **Öppning** `a1` | Väskan står stängd. Älgen springer in från höger i halmhatt, bromsar och vinkar | [happy] Hej, älgen! |
| `a2` | Älgen blir jätteglad. Locket fälls upp, älgen tittar ner i väskan | [happy] Älgen ska på picknick! · [curious] Väskan är tom. |
| `a3` | Ett teal pappersark dras ner över rummet. Kritan ritar ett stort B. Det fylls i, brickan poppar fram, B:et får ögon och säger sin ton. Märket flyger upp i hörnet medan arket dras upp och rummet kommer fram | [warm] Kritan ritar en bokstav. · [happy] Bokstaven B! |
| `a4` | Älgen tittar upp på B:et och nickar två gånger | [warm] Bara saker på B får följa med. |
| **1 Bananen** `1a`–`1b` | Älgen springer ut åt höger. Skrammel, en smäll, en blå strumpa flyger genom bilden. Älgen springer **tvärs över bilden** åt vänster. Nytt skrammel, en rosa strumpa hoppar upp, ett gummipip | [curious] Vad letar älgen efter? |
| `1c`–`1i` | Slingan: in från vänster med bananen | [happy] En banan! · [curious] Börjar banan på B? · [happy] Ja! Banan börjar på B. · [warm] Bananen ligger i väskan. |
| **2 Bullen** `2a`–`2d` | Ut åt vänster, det klirrar, någon sniffar. In med bullen | [curious] Vad hämtar älgen nu? · [happy] En bulle! |
| `2x` | Halvnära. Älgen tar bullen framför magen, lyfter den mot nosen, sniffar och blundar, gapar … hejdar sig, tittar upp och fnissar | [surprised] Vänta, älgen! |
| `2e`–`2i` | Slingan från frågan. Älgen är mallig efteråt | [curious] Börjar bulle på B? · [happy] Ja! Bulle börjar också på B. · [warm] Bullen ligger i väskan. |
| **3 Filten** `3a`–`3b` | Ut åt höger. Ett stort brak, en rosa strumpa flyger förbi | [surprised] Oj! Vad hände? |
| `3c`–`3x` | En rutig klump med horn och klövar hasar in från höger och stannar. Den vickar, trycker ihop sig – filten far upp, där står älgen, och filten landar i handen | [curious] Vem är det där? · [happy] Tittut! Det var älgen. |
| `3d`–`3f` | Närbild på filten, frågan, B:et skakar på sig. Närbild: älgen är tveksam och skakar på huvudet | [happy] En filt! · [curious] Börjar filt på B? · [thoughtful] Nej. Filt börjar på F. |
| `3g` | Älgen ser på filten, lite ledsen, kastar den över axeln ut ur bild, ser efter den och rycker på sig | [warm] Filten får stanna hemma. |
| **4 Blåbären** `4q`–`4r` | Uppifrån: två fack är tomma. Närbild på blåbärens siluett, som vickar. Paus 3 s | [curious] Vad fattas här? |
| `4a`–`4c` | Ut åt vänster, skrammel, *plopp*. In med blåbären. När älgen bromsar ploppar **ett bär loss**, far i en båge över hornen och rullar iväg åt höger | |
| `4x` | Älgen ser efter bäret. Det vickar, tar sats och hoppar tillbaka över hornen till de andra. Älgen fnissar | [surprised] Oj! Ett blåbär rullar iväg. |
| `4d`–`4i` | Närbild, påståendet (B:et svarar ja), kastet, väskan uppifrån | [happy] Blåbär! · [warm] Blåbär börjar på B. · [warm] Blåbären ligger i väskan. |
| **5 Boken** `5q` | Uppifrån, närbild på bokens siluett. Paus 3 s | [curious] Och vad fattas här? |
| `5a`–`5b` | Ut åt höger. Det blir **tyst**. Ett blad vänds. Ett fniss | [curious] Var är älgen? |
| `5c` | Älgen kommer gående sakta med boken framför ansiktet, läser – och går rakt in i väskan, *duns*. Älgen tittar upp, backar ett steg och blir glad | [happy] Där! Älgen läser. |
| `5d`–`5i` | Närbild, påståendet, kastet, väskan uppifrån, glatt hopp | [happy] En bok! · [warm] Bok börjar på B. · [warm] Boken ligger i väskan. |
| **Full väska** `f1` | Uppifrån. Varje sak poppar på sitt ord, 1,2 s emellan. B:et säger sin ton | [curious] Vad ligger i väskan? · [happy] Banan. · Bulle. · Blåbär. · Bok. · [happy] Alla börjar på B! |
| `f2` | Locket fälls ner, *klick*. Det glipar upp igen, bananen tittar ut. Älgen blir förvånad, tar ett skutt, och när den landar slår locket igen | [warm] Väskan är full. |
| `f3` | Älgen går ut åt höger, väskan rullar efter | [happy] Nu går älgen på picknick. |
| **Picknicken** `g1`–`g2` | Gräs, en ek, blommor. Älgen och väskan kommer in från vänster. Älgen ser sig om åt båda håll: inget att sitta på | [happy] Framme! · [curious] Men var ska älgen sitta? |
| `g3`–`g4` | Kritan ritar bänken (frågan på benen). Bänken fylls i, B:et svarar ja | [warm] Kritan ritar något på B. · [thoughtful] Hmm. · [curious] Vad blir det? · [happy] En bänk! · [warm] Bänk börjar på B. · [happy] Tack, kritan! |
| `g5`–`g6` | Älgen går till bänken och hoppar upp, klövarna sticker ut. Locket fälls upp. Bananen, blåbären och boken hoppar upp ur väskan och ställer sig på bänken, en i taget | [happy] Banan. · Blåbär. · Bok. |
| `g7`–`g8` | Bullen hoppar ur väskan i en båge och landar i älgens hand. Närbild: en tugga, älgen tuggar och blundar | [happy] Och en bulle! · [happy] Mums! |
| **B:et i helbild** `h1` | Arket dras ner över picknicken och B:et flyger från hörnet till mitten. De fem sakerna poppar fram runt det med ordet under, B:et gör ett litet skutt för varje | [warm] Bokstaven B. · [happy] Banan. · Bulle. · Blåbär. · Bok. · Bänk. · [happy] Alla börjar på B! |
| **Hej då** `h2` | Arket dras upp med sakerna på, B:et flyger tillbaka till hörnet. Picknicken. Älgen vinkar från bänken med bullen i handen, B:et säger sin ton | [warm] Hej då, älgen! · [happy] Hej då, B! |

4:20 före prenumerera-kortet och outrot. 65 repliker, varav 8 är samma ord igen (sakernas namn och *"Alla börjar på B!"*): 57 att spela in, se [`inspelning.md`](inspelning.md).

## Reglerna i bygget

- **Älgen bär saken högt** i vänster hand (mot väskan och B:et), armen över ca 38°: lägre ligger armen bakom den runda kroppen och saken hamnar över ansiktet. Sakens plats i handen och i kastet mäts med `fframes/mat-hand.py`, så att saken i luften börjar precis där handen släpper den.
- **Saken framför magen** (bullen `2x`, `g7`–`g8` och `h2`, boken `5c`): båda klövarna håller, en på var sida. Armens rot ligger på den bruna kroppen bredvid saken, bara klöven ligger på sakens kant (`fram_haller`, `GREPP` i `video.rs`). Lyftet görs med armarnas höjd, så att sak och armar följs åt. I `h2` håller bara vänster, höger vinkar.
- **Inget går genom något:** saken kastas i en båge över väskans kant och ner bakom framkanten. Bäret far över hornen, inte genom älgen. Filten kastas ut åt höger, bort från väskan. Älgen går in i väskan med ett stopp och en duns (boken), inte in i den.
- **Närbilder** är raka klipp: på saken (steg d, saken stor och ansiktet i kanten) och på ansiktet (steg f, bullen, tuggan).
- **Ljud utanför bild** bär letandet: skrammel, en smäll, något som flyger förbi. Varje slinga har sitt eget, och boken har tystnad.
- **B:et** sitter fast uppe till vänster i skärmen (inte i världen), så det finns kvar i närbilderna. Det följer älgen med blicken, hoppar till på smällarna, växer när det svarar. Det pratar bara med sina toner.
- **Orden** under sakerna: Fredoka, första bokstaven i B:ets blå.
- **B är ett stoppljud:** Malin säger bokstavens namn (*be*), aldrig *"buh"*.
- **Musik:** gissa-glad-plockig lågt, hela filmen (ingen ny musik).
- **Mix:** för en mix klipps filmen efter *"Mums!"* (slutet av `g8`), före B:et i helbild.

## Status

1. Förhandsvisning 4 (25/12, kväll): `film/packa-b-snabb.mp4`, bullens och bokens grepp omgjort efter Sannas *"polish arm and bulle"* (3:59): förr låg hela armen som en lös stump mitt på bullen. Tuggan är tre bågar i stället för en stor. Tiderna är orörda. Hela filmen utan röst (replikerna som textremsa), på feedbacksidan som `ABC-b4`.
2. **Väntar på Sanna:** filmen, halmhatten och tecknen till inspelningen.
3. Malins tagningar när tecknen är godkända (ElevenLabs har krediter igen 28/12 ca 16.07). Sedan mäts tiderna i `SLAG` om mot rösten och textremsan tas bort.
4. Kvar att välja: en riktig bild av den **öppna väskan** från sidan (nu byggd av den stängda bildens delar, locket blir en slät gräddvit yta). Filten sedd uppifrån och skämtet *"filten får inte plats"* är struket.

## Ändrat 2026-12-29: snabbare och mer att gissa

Gäller filmen i [`../abc-vaska/b/`](../abc-vaska/b/) (på motorn). Tabellen ovan är manus 2, och `fframes/` här är facit och orört. Samma grepp som i P ([`../abc-vaska-p/manus.md`](../abc-vaska-p/manus.md)). 4:19 blev 3:56.

| Var | Nu |
|---|---|
| `a1`, `a2` | Älgen hälsar tillbaka med vink, skutt och hej-ljud. *"Vilken fin hatt, älgen!"*: älgen sträcker på sig och är mallig. *"Vart ska älgen?"*, 1,6 s, och *"Älgen ska på picknick!"* |
| Väskan uppifrån | Facken är tomma tills saken landar. Ingen siluett i filmen |
| `2e` | Ingen bokstavsfråga. B:et svarar själv, Malin säger *"Ja! Bulle börjar också på B."* |
| `3c`, `3x` filten | **Gissning 1, gömstället.** *"Vem är det där?"* kommer när klumpen närmar sig, 3 s innan filten far av |
| `4b`–`4y` blåbären | **Gissning 2, fordonet.** *"Vad är det som brummar?"*, motorn och en leksakstut utanför bild. Älgen springer in, och efter den rullar tippbilen: *"En tippbil!"* Den slungar blåbären från flaket till älgens hand. Ett bär blir kvar, trillar ner, rullar iväg och hoppar upp till de andra |
| `5b` boken | *"Var är älgen?"*, 2,7 s med bara blad som vänds |
| `4q`, `4r`, `4e`, `5q`, `5e`, `2i`, `4i` | Borta, liksom *"… ligger i väskan"* för blåbären och boken |
| `f1` | Bara *"Väskan är full."* Orden räknas upp en gång, i helbilden `h1` |
| `g1`, `g2` | Väskan rullar in i älgen. *"Filten är ju hemma."* efter *"Men var ska älgen sitta?"* |

**Rösten:** Malins 57 repliker spelades in 28/12 (`assets/ljud/roster/alfabet/packa-b/`) och ligger i filmen. Tre är lånade ur andra filmer: 58 (ABC väska P), 59 (ABC väska G) och 60 (091). 61 *"Vilken fin hatt, älgen!"* och 62 *"Filten är ju hemma."* spelades in 29/12 (Sanna: "Yes, record them"), en tagning. Whisper hör "Filtern" i 62, precis som i 24: lyssna.

**Läget 29/12:** förhandsvisning `../abc-vaska/b/film/abc-vaska-b-rost-snabb-2.mp4` (3:56, 960 × 540), upplagd som `ABC-b4` under Att granska. `qa-film.sh` utan anmärkning, täta bilder runt de nya rörelserna granskade. Ingen har lyssnat på ljudet. Ingen slutrendering, inget slut (iris och prenumerera-kort). Inte committat.
