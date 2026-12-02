# Fordonssången – receptet (utkast)

En ny sångserie i samma form som färgsångerna: **ett fordon per sång, och kroken är det fordonet gör.** *"Brandbilen hjälper!"*, *"Grävskopan gräver!"* Färgsångerna lärde barnet färgerna på fordonen. Här lär de sig vad fordonen är till för.

Allt som inte står här görs som i [fargsang-v2.md](fargsang-v2.md): formen, klippen, discot, samlingen, ljudet, filerna och renderingen. Koden kopieras från `avsnitt/013-rod-brandbil/`.

**Så läses receptet:** allt här är *(förslag)* tills Sanna har sett ett första avsnitt. Det som är regel i `fargsang-v2.md` och `regler.md` gäller också här.

## Det nya i korthet

1. **Verbet är kroken.** Färgsången säger *vad* (rött), fordonssången *vad det gör* (hjälper, gräver). Verbet sjungs och kören ekar det: *"Upp med stegen! (Upp, upp!)"*, och ljudet läggs i klippet
2. **Jobbet syns på ordet.** När det sjungs *"upp med stegen"* fälls stegen upp, på *"gräver"* går skopan ner i sanden (*bilden på orden*). Varje sång har 3–4 jobb, och varje jobb är en rörelse som barnet kan göra med armarna.
3. **Riktiga ljud, riktiga rörelser.** Allt utom att fordonet har ansikte är på riktigt (`regler.md`, punkt 3): sirenen, pipet när sopbilen backar, kranens kätting. Ljuden läggs i klippet, inte i Suno.
4. **Fordonet hjälper en kompis.** Problemet i berättelsen är något bara det här fordonet kan lösa: bollen har fastnat i trädet (kranen), grusvägen har ett hål (grävskopan). Problemet löses med hjälp, aldrig med fara.
5. **Hemma på stationen.** Varje fordon har ett hem (brandstationen, garaget, bygget) som är första platsen och sista bilden.

## Formen

Som färgsång v2, med de här skillnaderna:

| Del | Fordonssången |
|---|---|
| Intro | gemensamma sångintrot, 8,7 s |
| Kritan ritar | **fordonets redskap först**, sedan fordonet runt det: stegen, skopan, kroken. Malin ger ledtråden (*"Något långt."*), svaret kommer med sirenen i klippet: *"En brandbil!"* |
| Berättelsen | hemma på stationen → kompisen behöver hjälp → fordonet kör dit |
| Refräng ×2 | **jobbet**: 3–4 rader, en rörelse per rad, samma ordning varje gång |
| Mellanspelet | ett litet missöde utan ord i jobbet, t.ex. sopbilen tappar en påse och en kompis plockar upp den |
| Dansen | två varv, dansrörelserna är jobben: klättra, gräva, lyfta, tuta |
| Samlingen | det fordonet gjort, som klistermärken en per rad: stege, katt, boll … |
| Hejdå | fordonet kör hem till stationen och tutar, kritirisen på figurens ansikte |

Max 3 figurer och 2 platser: stationen och jobbet. Refrängplatsen är jobbplatsen, inte en fantasiplats.

## Vem kör

**Ett djur kör fordonet**, som i färgsångerna: kaninen kör brandbilen, björnen bussen. Fordonet har också ett ansikte i kod (alla fordon har mun, `regler.md`), men säger inget; det tutar. Figuren och fordonet kan bytas i dansen: figuren gör jobbet med armarna medan fordonet gör det på riktigt bredvid.

Fordonet behöver inte ha en annan färg än avsnittet, för avsnittet har ingen färg. Men **bakgrunden ska ha motfärgen till fordonet** (röd brandbil mot teal, gul grävskopa mot blått), som i v2.

## Sången

- **Kroken:** *"[Fordonet] [verbet]!"* med svaret i parentesen som ljudet: *"Brandbilen hjälper! (Hjälper!)"*. Samma rad på samma ställe i varje refräng.
- **Fråga och svar:** *"Vem kan hjälpa? … Brandbilen!"* (frågan, en tyst takt, svaret). Det motsvarar *"Vad är rött?"* i färgsångerna.
- **Jobben i refrängen** är 3–4 verb i samma ordning varje gång, två likadana per rad: *"Upp med stegen! (Upp, upp!) / Hämta katten! (Katten!)"*.
- **Fordonets ord är verben, inte delarna.** Skopa, stege och kätting syns men sjungs bara när de används.
- **Ekot i parentesen är ordet från raden**, aldrig ett ljud: *"(Tut, tut!)"* bara när raden säger tuta, aldrig *"(Ii-oo!)"*. Sirenen och tutan läggs i klippet (*inga ljudeffekter i Suno*).
- Högst ca 200 ord, 3–4 ord per rad, takt 100–115 bpm, som v2. Samma stilprompt i Suno för hela serien, så att sångerna hörs höra ihop.

**Musiken:** varje sång behöver en ny Suno-tagning. Fråga Sanna innan, enligt regeln om ny musik.

## Fordonen

Ordningen börjar med fordon som redan finns i rekvisita, så att den första sången bara behöver jobbet och platserna.

| # | Fordon | Kroken | Jobben i refrängen | Kompisens problem | Stationen | Finns redan |
|---|---|---|---|---|---|---|
| 1 | brandbilen | Brandbilen hjälper! (Hjälper!) | köra, tuta, upp med stegen, hämta katten | katten sitter fast i trädet (ingen eld i serien) | brandstationen | `brandbil-rod` (013) |
| 2 | grävskopan | Grävskopan gräver! (Gräver!) | gräva, lyfta, tömma, platta till | sandlådan behöver ny sand | bygget | – |
| 3 | sopbilen | Sopbilen hämtar! (Hämtar!) | backa (pip, pip), lyfta tunnan, tömma, trycka ihop | soporna är fulla på gården | garaget | – |
| 4 | kranen | Kranen lyfter! (Lyfter!) | sänka kroken, haka fast, lyfta, svänga | bollen har fastnat på taket | bygget (som 2) | – |
| 5 | traktorn | Traktorn drar! (Drar!) | plöja, så, dra kärran, köra hem | kärran med äpplen har fastnat i leran | gården | `traktor-gron-v2` (014) |
| 6 | ambulansen | Ambulansen kommer! (Kommer!) | köra fort, stanna mjukt, bära bår, plåster | kompisen har slagit knät (bara ett plåster, inget läskigt) | sjukhuset | `ambulans` |
| 7 | tåget | Tåget kör! (Kör!) | tuta, stanna på stationen, lasta, köra i tunneln | paketen ska till farmor | stationen | `tag-rod` |
| 8 | snöplogen | Snöplogen plogar! (Plogar!) | skjuta snön, sanda, lysa, köra hem | vägen till förskolan är full av snö | garaget | `snoplog` |

- **Grävskopan och kranen** delar bygget, så att 4 bara behöver ett nytt fordon.
- **Ambulansen** (6) görs försiktigt, som `besoket.md`: ingen olycka i bild, bara ett skrapat knä och ett plåster. Kan hoppas över.
- Polisbilen är utelämnad: dess jobb (fånga någon) är svårt att visa utan att någon är elak.

## Delat mellan avsnitten

- **Stationens port** som öppnas och stängs: samma rörelse i alla, bara färgen och skylten byts.
- **Jobbklistermärken** med `verktyg/klistermarke.js`.
- **Sirenen, tutan och backpipet** samlas i `assets/ljud/effekter/fordon/` och återanvänds. Sök först på Openverse (CC0/BY).

## Kontroll

- Syns jobbet **på ordet**, och är rörelsen så tydlig att den går att härma?
- Är det något läskigt i problemet? Ingen eld, inga krascher, ingen fara: bara något som har fastnat, är fullt eller har blivit smutsigt.
- Stannar fordonet, öppnar dörren och tutar som ett riktigt?
- Vanliga QA:n: `bash verktyg/qa-film.sh` och reglerna i `fargsang-v2.md`.
