# 066 – Kaninen och vanten i boken

Första lokala rörelseprovet, 2026-11-28. Inte en slutgodkänd film.

- Färdigt manus från Sanna: `manus.md`, 75 repliker i `rost.txt`.
- Malins hela tagning: 147,487 s, arkiverad i `produktion/ljud-original/roster/066/malin-tagning-1.mp3` (gitignorerad som projektets andra original).
- 75 delade röstfiler finns under `assets/ljud/roster/kaninen-och-vanten-i-boken/`. Kontrolloggen är `ljud/delning-kontroll.log`.
- Scenen har sökbar tidslinje, pulka, pall, vante, choklad och en fågel. Första stillbilderna är renderade.
- **Återstår:** förbättra pulkabacke och vinterrekvisita, fria kamerautsikt utan bokkanter, kontakt vid vantens hämtning och koppens grepp. Sanna har även beställt lätt snöfall.
- Röstkontrollen flaggar slutet av 07, 10, 14, 16 och 19 samt början av 22. De ska kontrolleras och eventuellt delas om. Rad 71 transkriberas ”kritab”, samma stavfel som fanns i inläsningstexten; behöver lyssning och eventuellt omtag.
- Röstfilerna är ännu inte toppnormaliserade till −3 dBFS. Ingen röst eller film är markerad som slutgodkänd.

```sh
python3 avsnitt/066-kaninen-och-vanten-i-boken/kod/forbered-rost.py
node avsnitt/066-kaninen-och-vanten-i-boken/scener/render.mjs avsnitt/066-kaninen-och-vanten-i-boken/scener/boken --snabb 60 143 222
```

Uppslaget byggs i `storyboard/uppslaget.js`, scenen i `scener/boken/boken.js`. Inga delade motorfiler eller andra avsnitt ändras här.
