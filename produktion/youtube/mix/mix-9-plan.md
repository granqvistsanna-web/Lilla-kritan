# Mix 9 – Bondgården och våren (plan 2026-12-13, utkast)

**Önskemål (Sanna 13/12):** en ny bondgårdsmix, kanske också med vårvideor, Gissa teckningen och pussel. Allt nedan är Claudes förslag tills Sanna har sagt ja.

Motorn är `scenmix.sh` (som Mix 6–8): ett intro, en kritövergång i varje skarv, prenumerera-kortet sist. Ca 44 min.

## Ordning

Leoparden är med i fyra böcker, så det ligger alltid något annat emellan. De två morotsböckerna (068 och 080) ligger långt ifrån varandra. 077 kommer efter 076, eftersom den fortsätter berättelsen.

| # | Del | Ca | Läge 13/12 |
|---|---|---|---|
| 1 | Intro | 0:09 | gjort 13/12 (`mix-9/intro/`, "Bondgården", grön), väntar på Sanna |
| 2 | Leoparden matar djuren i boken (075) | 6:10 | godkänd (fix 21), slutrenderas i molnet 13/12 |
| 3 | Gissa: grisen | 0:23 | klar |
| 4 | Musen och moroten i boken (068) | 4:45 | klar, premiär 14 dec, inte med i någon mix än |
| 5 | Gissa: blomman | 0:20 | klar (med i Mix 7) |
| 6 | Leoparden hälsar på djuren i boken (076) | 5:25 | klar, godkänd av Sanna 13/12 |
| 7 | Pussel 1: fåret, hönan (från 075, Sanna 13/12), kycklingen | ca 1:50 | `pussel-mix-9`, 5 bitar, godkänd av Sanna 13/12 |
| 8 | Gröna sången (014 v2), hela | 3:33 | klar (med i Mix 8) |
| 9 | Gissa: hästen | 0:20 | klar |
| 10 | Leoparden mjölkar kon i boken (077) | 4:10 | klar, godkänd av Sanna 13/12 |
| 11 | Lilla morot (081), sången, hel | 1:16 | ny musikvideo i boken, egen session (Sanna 13/12: *"and one morot sång"*), stillbilderna väntar på Sanna |
| 12 | Gissa: ankan | 0:21 | klar, flyttad hit (Sanna 13/12). Ankungen byttes 13/12: den är gjord för ABC och säger *"Ankungen börjar på A!"* |
| 13 | Våren i boken (065) | 4:44 | klar (med i Mix 7) |
| 14 | Gissa: kon | 0:24 | klar, tillagd mellan böckerna (Sanna 13/12: *"Yes, add kon"*) |
| 15 | Räven och äpplena i boken (069) | 3:55 | (Sanna 13/12: *"also räven plockar äpple"*) förhandsvisningen från 30/11–1/12 väntar på Sanna, slutrendering saknas. Höst, inte vår |
| 16 | Pussel 2, svårare: fågelskrämman, röda ladan (*"En röd lada!"*, Sanna 13/12), traktorn | ca 2:15 | `pussel-mix-9b`, 7–9 bitar, godkänd av Sanna 13/12 |
| 17 | Gissa: fågeln | ca 0:20 | godkänd av Sanna 13/12, utan flaggan på slutet (*"remove the flag"*): mixläget `fagel-liggande-mix.mp4` har ingen flagga |
| 18 | Leoparden odlar morötter i boken (080), med hej då | 3:55 | 16 punkter feedback från Sanna 13/12 på förhandsvisning 1 rättas i en egen session, sedan ny slutrendering |
| 19 | Prenumerera | 0:07 | klar |

Utan: 079 (pausad), Gissa från Skogen (bi, groda, mus; Sanna valde bort dem i Mix 3, 5 och 6) och Borsta, borsta bondgården (031; kan läggas till, 2:30).

## Skarvarna

- Böckerna tas från scenerna: boken öppnas i alla, men stängningen och "Vi ses snart!" klipps bort i alla utom den sista (080). I 075, 076 och 077 klipps också "Och hej då, leoparden" bort, eftersom leoparden kommer tillbaka. Musen (065, 068) och räven (069) får sitt hej då, som i mix 6 och 7. Klipptiderna står i `mix-9/delar.sh`. I 068 är också "Hej då, kritan. Tack för hjälpen." borta (Sanna 13/12: *"remove hejdå kritan tack för hjälpen"*): `mix-9/klipp-068.sh` klipper bort den, bara i mixen. Kör det även på slutbyggets scen.
- Gröna sången klipps aldrig.
- Slutbygget: Lilla morot (081) slutar med en svart kritiris som krockar med nästa kritövergång. Rendera 081 utan irisen till mixen (sången hel).
- b-övergången in i böckerna, c in i pusslen, a i resten. Färgen hör till nästa del, aldrig samma två gånger i rad.
- Pussel 1 och 2 görs i samma tempo som `pussel-mix-6` (0,75, inget "Där!" eller "Den passar!"). Fåret och hönan är gjorda för ABC-mixen: bokstavsklistermärket och bokstavsrepliken tas bort.

## Namn (förslag)

- Miniatyren och YouTube: **"Mix på bondgården"** (Sanna 13/12), grön strimma, leoparden i halmhatten som hjälte (`mix-9/thumbnail/`). **Godkänd av Sanna 13/12.** 44 min ur utkastet (44:05), mät om i slutbygget.
- Introt: "Bondgården" (mix-9/intro/).
- YouTube: `Mix på bondgården 🐮 Barnprogram på svenska med djuren, pussel och sång | Lilla Kritan`

## Att bestämma (Sanna)

1. Ordningen och delarna ovan.
2. ~~Pussel 2~~: båda pusslen är med (Sanna 13/12: *"Yes, both puzzles"*), pussel 2 svårare och med bondgården som tema, ingen blomma (Sanna 13/12: *"more hard puzzles"*, *"farming is the theme"*, *"maybe a tractor"*, *"not flower"*). Tulpanen och fjärilen är borta, traktorn flyttad från pussel 1. Inga nya Flow-bilder behövs.
3. ~~Malins repliker~~: inspelade 13/12 (v4): `mix9b-a.mp3` (pussel 2) och `mix9-a.mp3` (kycklingen), klippta i pauserna för hand eftersom `dela-tagning.py` klippte för nära nästa ord.

## Steg

1. Sanna granskar 069, 080 och 081 (pusslen och Gissa fågeln godkända 13/12).
2. Slutrendera 069, 075, 080 och 081 i molnet.
3. Pussel 1. Pussel 2 när Malins repliker är inspelade.
4. ~~Introt, `mix-9/delar.sh`, utkast 2, miniatyr och `youtube.md`~~ (13/12, utkastet med förhandsvisningar ur `mix-9/kallor/`). Slutbygget tar scenerna i `avsnitt/`, inte `kallor/`.
5. Ladda upp efter att 069, 075, 076, 077, 080 och 081 har haft premiär som egna videor (som Mix 8).
