# Mix 9 – Bondgården och våren (plan 2026-12-13, utkast)

**Önskemål (Sanna 13/12):** en ny bondgårdsmix, kanske också med vårvideor, Gissa teckningen och pussel. Allt nedan är Claudes förslag tills Sanna har sagt ja.

Motorn är `scenmix.sh` (som Mix 6–8): ett intro, en kritövergång i varje skarv, prenumerera-kortet sist. Ca 44 min.

## Ordning (utkast 3, 2026-12-14)

Sanna 14/12: Våren i boken (065) sist (*"place mouse spring last"*), Gröna sången ut och Traktorn kör in (*"remove green song and incl traktorn går"*), Tåget går med (*"incl tåget går song"*).
Leoparden är med i fyra böcker, så det ligger alltid något annat emellan. De två morotsböckerna (068 och 080) ligger långt ifrån varandra. 077 kommer efter 076, eftersom den fortsätter berättelsen. Hästen i Gissa ligger inte efter Traktorn kör, där hästen är med (annars är gissningen avslöjad).

| # | Del | Läge 14/12 |
|---|---|---|
| 1 | Intro | klart (`mix-9/intro/`, "Bondgården", grön) |
| 2 | Leoparden matar djuren i boken (075) | slutrendering |
| 3 | Gissa: grisen | klar |
| 4 | Våren i boken (065), slutar före stängningen (Sanna 15/12: *"spring earlier"*) | klar |
| 5 | Gissa: blomman | klar |
| 6 | Leoparden hälsar på djuren i boken (076) | slutrendering |
| 7 | Pussel 1: fåret, hönan, kycklingen | klart, kycklingens ögon rättade |
| 7b | Gissa: katten (Sanna 15/12: *"add more gissa teckning to make it 50 min"*) | klar |
| 8 | Traktorn kör (082) | **förhandsvisning 14/12 06:56** (i mixen 15/12), väntar på Sanna |
| 9 | Gissa: ankan | klar. Inte ankungen: den är gjord för ABC och säger *"Ankungen börjar på A!"* |
| 10 | Leoparden mjölkar kon i boken (077) | slutrendering |
| 10b | Gissa: hunden | klar |
| 11 | Lilla morot (081) | **förhandsvisning 8** (i mixen 15/12), väntar på Sanna |
| 12 | Gissa: hästen | klar |
| 13 | Räven och äpplena i boken (069) | slutrendering, **väntar på Sanna** |
| 13b | Gissa: fåret, långt efter fåret i pussel 1 | klar |
| 14 | Pussel 2, svårare: fågelskrämman, röda ladan, traktorn | klart |
| 15 | Tåget går (083) | **slutrendering 14/12 23:16** (i mixen 15/12) |
| 16 | Gissa: fågeln | klar, utan flagga |
| 17 | Leoparden odlar morötter i boken (080) | slutrendering, slutar efter "Och hej då, leoparden! Vi ses!" |
| 17b | Ett, två, tre (084) (Sanna 15/12: *"add 123 song"*) | **förhandsvisning 3** (i mixen 15/12), väntar på Sanna; irisen fryst bort som 081–083 |
| 18 | Gissa: kon | klar, mellan de två sista böckerna |
| 19 | Musen och moroten i boken (068), hel med hej då och stängningen (Sanna 15/12: *"place this mouse morötter video last"*) | slutrendering med nytt pip, utan "Plipp, plipp" och "Hej då, kritan" |
| 20 | Prenumerera | klart |

Utan: 079 (pausad), Gissa från Skogen (bi, groda, mus; Sanna valde bort dem i Mix 3, 5 och 6) och Borsta, borsta bondgården (031; kan läggas till, 2:30).

## Utkast 8 (16/12): mindre gult

Sanna: *"update with less yellow videos"*, godkänt byte samma dag. Ut: räven (069) och leopardens morotsbok (080). In: Borsta bondgården (031, efter Gissa blomman), Grodan och badbollen (067, på rävens plats) och Bä, bä, vita lamm (015, efter 077). Leoparden tre gånger: 075 först, 076 efter ankan, 077 efter fågeln, och 077 behåller nu "Och hej då, leoparden!". Gäller före tabellen ovan, som är utkast 7. 50:19.

## Skarvarna

- Böckerna tas från scenerna: boken öppnas i alla, men stängningen och "Vi ses snart!" klipps bort i alla utom den sista (065). I 075, 076 och 077 klipps också "Och hej då, leoparden" bort, eftersom leoparden kommer tillbaka. Musen (068), räven (069) och leoparden i sin sista bok (080) får sitt hej då, som i mix 6 och 7. Klipptiderna står i `mix-9/delar.sh`. I 068 är också "Hej då, kritan. Tack för hjälpen." borta (Sanna 13/12: *"remove hejdå kritan tack för hjälpen"*): `mix-9/klipp-068.sh` klipper bort den, bara i mixen. Kör det även på slutbyggets scen.
- Sångerna klipps aldrig.
- Lilla morot (081), Traktorn kör (082), Tåget går (083) och Ett, två, tre (084) slutar med en svart kritiris som krockar med nästa kritövergång. I utkast 3 är den sista rena bilden fryst i stället (`kallor/081–084.mp4`, sången hel). Rendera dem utan irisen till slutbygget.
- b-övergången in i böckerna, c in i pusslen, a i resten. Färgen hör till nästa del, aldrig samma två gånger i rad.
- Pussel 1 och 2 görs i samma tempo som `pussel-mix-6` (0,75, inget "Där!" eller "Den passar!"). Fåret och hönan är gjorda för ABC-mixen: bokstavsklistermärket och bokstavsrepliken tas bort.

## Namn (förslag)

- Miniatyren och YouTube: **"Mix på bondgården"** (Sanna 13/12), grön strimma, leoparden i halmhatten som hjälte (`mix-9/thumbnail/`). **Godkänd av Sanna 13/12.** 50 min ur utkast 7 (50:08, med 084 och tre Gissa till), mät om i slutbygget.
- Introt: "Bondgården" (mix-9/intro/).
- YouTube: `Mix på bondgården 🐮 Barnprogram på svenska med djuren, pussel och sång | Lilla Kritan`

## Att bestämma (Sanna)

1. Ordningen och delarna ovan.
2. ~~Pussel 2~~: båda pusslen är med (Sanna 13/12: *"Yes, both puzzles"*), pussel 2 svårare och med bondgården som tema, ingen blomma (Sanna 13/12: *"more hard puzzles"*, *"farming is the theme"*, *"maybe a tractor"*, *"not flower"*). Tulpanen och fjärilen är borta, traktorn flyttad från pussel 1. Inga nya Flow-bilder behövs.
3. ~~Malins repliker~~: inspelade 13/12 (v4): `mix9b-a.mp3` (pussel 2) och `mix9-a.mp3` (kycklingen), klippta i pauserna för hand eftersom `dela-tagning.py` klippte för nära nästa ord.

## Steg

1. Sanna granskar utkast 3, 069, 081, 082 och 083.
2. 083 slutrenderad och bytt 15/12. Slutrendera 081 och 082 i molnet, också utan iris till mixen, och byt i `kallor/`.
3. Slutbygget, mät kapitlen och längden, uppdatera `youtube.md` och miniatyrens tid.
4. Ladda upp efter att 069, 075, 076, 077, 080, 081, 082 och 083 har haft premiär som egna videor (som Mix 8).
