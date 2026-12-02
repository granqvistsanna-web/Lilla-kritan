# Blanda färger – receptet (utkast)

En ny sorts färgsång: kritan ritar med **två färger**, de möts och **en ny färg kommer fram**. *"Gult och blått blir … grönt!"* Barnet känner redan de tio färgerna från färgsångerna 005–014. Här får de se var färgerna kommer ifrån.

Allt som inte står här görs som i [fargsang-v2.md](fargsang-v2.md): formen, sången, klippen, discot, ljudet, filerna och renderingen. Koden kopieras från `avsnitt/013-rod-brandbil/`.

**Så läses receptet:** allt här är *(förslag)* tills Sanna har sett ett första avsnitt. Det som är regel i `fargsang-v2.md` gäller också här.

## Det nya i korthet

1. **Två färger in, en färg ut.** Bara de två färgerna och den nya har färg i bild. Bakgrunden har en fjärde färg som inte är någon av dem.
2. **Frågan före svaret, varje gång:** *"Gult och blått … vad blir det?"* Paus (ca 2 s, som gisspausen i Gissa teckningen men kortare), sedan *"Grönt!"*. Det är stunden barnet kan ropa.
3. **Blandningen syns som en virvel**, alltid likadan: två kritfärger snurrar ihop och den nya färgen breder ut sig inifrån, med tre krit-gnistor.
4. **Blandaplatsen** är refrängplatsen i alla avsnitt: två färgade bäckar (eller regnbågsband) rinner ner i en sjö där de möts. Bara färgerna byts mellan avsnitten, så platsen görs en gång.
5. **Samlingen blir en uträkning:** en gul prick och en blå prick glider ihop och blir en grön prick, sedan kommer de gröna sakerna vi hittat en per rad.

## Formen

Som färgsång v2, med två ändringar:

| Del | Blanda färger |
|---|---|
| Intro | gemensamma sångintrot, 8,7 s |
| Kritan ritar | **två kritor**: konturen i den första färgen (ca 2,8 s, `ritintro.md`), sedan klottrar den andra kritan i den. Klottret blir den nya färgen inifrån och bilden fylls i. Saken är något i den nya färgen (ett grönt löv) |
| Berättelsen | figuren vill ha något i den nya färgen men har bara de två färgerna. Kritan hjälper: blanda! Sedan letar de efter saker i den nya färgen |
| Refräng ×2 | blandaplatsen, ca 15–20 s, första refrängen inom 20 s sångtid |
| Mellanspelet | ett litet missöde utan ord, t.ex. en färgburk välter och blir en pöl som en kompis gör om till något fint |
| Dansen | två varv. Andra varvet: dansarna håller var sin färg och klappar ihop dem på slaget, och det blir den nya färgen |
| Samlingen | uträkningen med prickarna, sedan 4–5 saker en per rad |
| Hejdå | som v2, kritirisen på figurens ansikte |

Max 3 figurer och 2 platser. Blandaplatsen räknas som fantasiplatsen (som discot och refrängplatsen i `regler.md`).

## Sången

- **Kroken är uträkningen:** *"Gult och blått blir grönt!"* Samma mening i varje refräng, på samma ställe. Svaret i parentesen är den nya färgen: *(Grönt!)*.
- **"Vad blir det?"** kommer före kroken, med en tyst takt efter (be Suno om det). Färgen sägs först efter pausen.
- **"Vad är grönt? … Ett löv!"**-delen från v2 behålls: minst tre saker, en överraskning sist.
- **Samma form på alla blandningssånger.** Raderna byts bara mot färgerna, så att barnet känner igen sången från avsnitt till avsnitt. Stilprompten i Suno är densamma för alla.
- Verbet **blanda** sägs i varje refräng (*"Blanda, blanda, runt, runt, runt"*) med en snurr i händerna i bild (händerna, inte figuren, se *figurer snurrar inte*).
- Högst ca 200 ord, 3–4 ord per rad, takt 100–115 bpm, som v2.

**Musiken:** varje avsnitt behöver en ny Suno-tagning. Fråga Sanna innan, enligt regeln om ny musik.

## Färgen i bild

- **Figuren har ingen av de tre färgerna.** Den nya färgen är avsnittets färg, och de två gamla får inte heller finnas på figuren, annars ser det ut som att figuren blandas.
- **Blandningen ritas med målfärgen, inte räknas fram.** Gult × blått med `multiply` blir grumligt, och vitt försvinner helt. Virveln tonar från de två färgerna till avsnittets egen grön, rosa, lila osv. ur paletten.
- **Kritornas korn syns i virveln** (006:s vaxkorn, som kritsvepet), så att det ser ut som krita som blandas och inte som en digital toning.
- **Kritsvepet** mellan platserna går i den nya färgen.

## Blandningarna

Ordningen bygger på varandra: grön först för att den är tydligast, turkos efter grön, brun sist som final.

| # | Blandning | Kroken | Kritan ritar | Saker att hitta | Figur (färg) | Bakgrund |
|---|---|---|---|---|---|---|
| 1 | gul + blå | Gult och blått blir grönt! | ett löv | löv, äpple, ärtor, gurka | kaninen (brun) | rosa |
| 2 | röd + gul | Rött och gult blir orange! | en apelsin | apelsin, morot, pumpa, höstlöv | musen (grå) | turkos |
| 3 | röd + blå | Rött och blått blir lila! | ett plommon | plommon, vindruvor, lila blomma, ballong | lammet (vit) | gul |
| 4 | röd + vit | Rött och vitt blir rosa! | en glass | glass, ballong, blomma, gris (leksak) | hunden | blå |
| 5 | svart + vit | Svart och vitt blir grått! | ett moln | moln, sten, elefant, mus | räven (orange) | gul |
| 6 | blå + grön | Blått och grönt blir turkos! | en våg | hav, fisk, snäcka, pärla | grisen (rosa) | orange |
| 7 | alla färger | Alla färger blir … brunt! | en pöl | lera, choklad, nalle, kotte | lammet (vit) | blå |

- **5 ger den grå sången** som saknades bland färgsångerna.
- **7 är finalen och ett skämt:** figuren blandar i allt den har och det blir … brunt. Reaktion, paus, sedan glad: *"Lera! Plask!"*. Den knyter an till 007 Bruna lådbilen.
- Fordonen från färgsångerna kan dyka upp som en blinkning: gula helikoptern och blå mopeden möts och den gröna traktorn kör förbi i nr 1. Bara som en liten sak i bakgrunden, inte som figur (max 3 figurer).

## Delat mellan avsnitten

Görs en gång i första avsnittet och återanvänds:

- **Blandaplatsen** (bäckarna, sjön, virveln) med färgerna som parametrar.
- **Virveln** som funktion: `blanda(f1, f2, mal, t)` i scenkoden, så att den ser likadan ut i ritintrot, refrängen och dansen.
- **Uträkningen** i samlingen med `verktyg/klistermarke.js` (prick + prick = prick).
- **Två-krit-ritintrot**: `verktyg/kritan-ritar.js` med två kritor efter varandra.

## Kontroll

- Syns de två färgerna tydligt **innan** de blandas? Barnet måste hinna se gult och blått först.
- Kommer färgordet först **efter** pausen, och syns den nya färgen samtidigt som den sjungs (*bilden på orden*)?
- Inget annat i bild har någon av de tre färgerna, utom sakerna vi letar efter.
- Vanliga QA:n: `bash verktyg/qa-film.sh` och reglerna i `fargsang-v2.md`.
