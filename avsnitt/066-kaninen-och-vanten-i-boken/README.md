# 066 – Kaninen och vanten i boken

Lokalt rörelseprov · uppdaterat 2026-11-29. Inte en slutgodkänd film.

- **Manus:** Sannas färdiga version i `manus.md`, 75 repliker i `rost.txt`.
- **Röst:** 75 m4a-filer under `assets/ljud/roster/kaninen-och-vanten-i-boken/`, toppnormaliserade mot −3 dBFS. Hela originalet och de obehandlade delningarna är bevarade i `produktion/ljud-original/roster/066/` (gitignorerade enligt projektet).
- **Kontroll:** `ljud/rostkontroll-slut.txt` visar inga tvära filklipp. Skarvarna 13/14 och 21/22 är omdelade och kontrollerade. Rad 22 transkriberas fortfarande ”Det hjälps åt …”, rad 71 ”Hej då, kritab …”; lyssning och eventuella omtag återstår. Åk-ordets start är uppmätt till 1,98 s in i fil 16.
- **Miljö:** samma himmelbehandling, kullbilder, snöiga granar, snödrivor, snötuss och träd som 064. Bredare för att rymma pulkbacken och fika. 064 är inte ändrat.
- **Pulka:** befintligt urklipp och kontur **utan rep**, även på pärmen. Egen kritmålad vikbacke med åkbar ovansida och medspår.
- **Kläder:** pannbandet från 064 och overall, rosa vantar samt stövlar från 039. Den låsta riggen ändras inte.
- **Förgrund:** låga snödrivor och snötäckta stenar, utanför åkvägen. Lätt, glest snöfall.
- **Bildkontroll:** stillbilder från entré, pulkåkning, vanten, pallen, drickandet och fågelns fika. Första ljudsatta rörelseutdraget: `scener/boken/boken-60-71.mp4` (gitignorerat).
- **Arbetslängd:** cirka 4:43 för hela bokscenen med Sannas längre manus, föreslagen luft och ritpauser. Prenumerera-kort och outro ingår inte.

## Återstår före en hel förhandsvisning

Vantens kontakt från kvisten till tassen, koppens tvåhandsgrepp, arm- och klädlagren, kamerans utsnitt samt de sista rörelserna behöver fortsatt puts och Sannas granskning. Ingen hel film har renderats eller publicerats.

## Filer och kommandon

Uppslaget byggs i `storyboard/uppslaget.js`, rörelsen i `scener/boken/boken.js`. Vinter- och rekvisitalistan finns i `bildlista.md`.

```sh
python3 avsnitt/066-kaninen-och-vanten-i-boken/kod/forbered-rost.py
node avsnitt/066-kaninen-och-vanten-i-boken/scener/render.mjs avsnitt/066-kaninen-och-vanten-i-boken/scener/boken --snabb 60 146 226
```

`kod/normalisera-rost.py` bevarar den första delningen och kan återställa normaliseringssteget från originalen. Återanvänd de befintliga filerna i det vanliga arbetet; normalisera inte om i onödan.
