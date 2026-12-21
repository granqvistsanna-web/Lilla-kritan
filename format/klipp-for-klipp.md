# Klipp för klipp – finputsa en scen ett klipp i taget

När ett avsnitts **utkast (hela filmen) och hela manuset är godkända** delas filmen upp i namngivna klipp, och varje klipp finputsas för sig tills det är godkänt. Sedan sätts hela filmen ihop. Sanna 2026-12-21: *"to get high quality clips i would like to focus on scene by scene perfecting it when draft and full script is ready"*.

Före den punkten gäller det vanliga: hela filmen som förhandsvisning (`--snabb`) och feedback per film på feedbacksidan.

## Stegen

1. **Utkast och manus godkända.** Filmen har sin form: ordningen, repliker och musik ligger fast. Klipp för klipp ändrar inte berättelsen, bara hur varje bit ser ut och låter.
2. **Klipplistan.** Skriv `klipp.json` i scenmappen (se nedan): ett klipp per bildutsnitt eller händelse, ca 3–10 s, i filmens ordning, utan glapp. Tiderna är **filmtid** (det som syns i spelaren), inte scenens tid. Lägg upp listan:
   ```
   python3 verktyg/feedback.py klipplista <ep> <scenmapp>/klipp.json
   ```
3. **Första tagningen (v1) av varje klipp**, i full kvalitet (30 fps, inte `--snabb`):
   ```
   python3 verktyg/rendera-klipp.py <scenmapp> <klippnamn> [--not "vad som ändrats"]
   ```
   Skriptet läser tiderna ur `klipp.json`, renderar med scenens `render.mjs --fran --till` genom `verktyg/rendera-plats.sh` (högst två tunga jobb), sparar `<scenmapp>/klipp/<klippnamn>-vN.mp4` och laddar upp den som tagning N. Flera klipp i ett svep: `--alla` (bara de som inte är godkända). Har man redan en film (t.ex. ett klipp ur utkastet) laddas den upp direkt:
   ```
   python3 verktyg/feedback.py klipp <ep> <klippnamn> <film.mp4> [--not "…"]
   ```
4. **Sanna granskar** i fliken *Klipp* på feedbacksidan (knappen *Klipp* på avsnittets sida, eller *Att granska → Klipp att granska*). Varje klipp har sin spelare, tagningarna v1, v2 … och *Jämför*, som visar två tagningar bredvid varandra och spelar dem samtidigt. Hon skriver kommentarer med tid i klippet och sätter status:
   - **Pågår** – Claude arbetar på det (ingen ny tagning än).
   - **Granska** – en ny tagning väntar på Sanna (sätts av sig själv vid uppladdning).
   - **Godkänd** – klippet är klart och rörs inte mer.
5. **Ett klipp i taget.** `python3 verktyg/feedback.py lista <ep>` visar kommentarerna med klippnamn och tagning. Fixa det klippet i scenkoden, rendera nästa tagning (steg 3), bocka av med `feedback.py fixad <id>`. Rendera bara det klipp som ändrats.
6. **Ändringar som läcker.** Ändras en tid eller något som syns i andra klipp (t.ex. en rörelse som blir längre), flytta tiderna i `klipp.json`, kör `klipplista` igen och säg vilka godkända klipp som påverkas. De får en ny tagning och tillbaka till Granska; tagningar och kommentarer finns kvar.
7. **Alla godkända → hela filmen.** Slutrendera hela scenen i molnet (`verktyg/molnrender.sh`) eller med `verktyg/render-delat.mjs`, inte genom att skarva klippen (då blir övergångar och ljud rätt). Lägg upp den med `feedback.py video` för en sista genomtittning som vanligt.

## klipp.json

Ligger i scenmappen, bredvid `index.html`:

```json
{
 "ep": "da2-stenar-kritig",
 "render": "produktion/three-rum/render.mjs",
 "fraga": "film=hel&lang&kritig",
 "klipp": [
  {"namn": "01-springer-in", "fran": 4.2, "till": 6.2, "besk": "Rosie springer in och bromsar"}
 ]
}
```

- `ep` – avsnittets nyckel på feedbacksidan.
- `render` – scenens `render.mjs`; `fraga` – det som går till sidan med `--fraga` (lämnas tomt om scenen inte behöver det).
- `namn` – nummer och några ord, små bokstäver och bindestreck (`03-grodperspektiv`). Namnet är nyckeln: byt inte namn på ett klipp som har tagningar.
- `fran`/`till` – sekunder i filmen. `besk` – vad som händer, en rad.

Status och tagningar ligger inte i filen utan på feedbacksidan (`videos.json`, avsnittets `klipp`).

## Var det ligger

| Vad | Var |
|---|---|
| Klipplistan | `<scenmapp>/klipp.json` |
| Tagningarna | `<scenmapp>/klipp/<klippnamn>-vN.mp4` (full kvalitet); på sidan en 640 px-förhandsvisning i releasen |
| Status, tagningar på sidan | `videos.json` på grenen `data`, `videos[ep].klipp` |
| Kommentarer | `feedback.json` som vanligt, med `klipp` och `version` (`"v2"`); `time`/`sec` räknas i klippet |

## Pilot

*Dinoland: Stenar till frukten* (`da2-stenar-kritig`), akt 1: `produktion/da2/stenar-till-frukten/klipp.json`, 16 klipp. Tagning v1 är urklipp ur förhandsvisningen `kritig/kritig-prov.mp4` (21/12) för att prova sidan; de riktiga tagningarna renderas när akt 1 är färdigändrad.
