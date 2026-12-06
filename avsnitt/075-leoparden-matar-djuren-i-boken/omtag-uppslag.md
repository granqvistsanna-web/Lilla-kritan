# 075 – omtag: djur på fyra ben, ett uppslag per djur (förslag)

Sanna 2026-12-06, efter grind 4: *"i want the animals to be animals on all fours"*, *"just leo main character on 2 legs"*, *"scene need to be improved and much bigger, consider new scene for each animal also, might turn page"*, *"need new animals in matching style"*, *"they must have full rigs"*, *"rigs such as face, legs, tail, ears, neck head"*.

**Inte godkänt.** Röst och ljud (grind 3–4) gäller fortfarande: replikerna passar ett uppslag per djur utan ändring, och sidvändningen får ett eget prassel (`prassel-tyg` eller ett papper från Openverse).

## Djuren

Vanliga gårdsdjur från sidan, vända åt höger, i samma stil som ABC-kon (`rekvisita/ko-abc.md`): knubbiga, platt kritfyllning, svag kritkant, tunn vit kant, ögat i kod. Bara leoparden står på två ben. Tagningarna i [`grind2/djur-fyra-ben-flow.jpg`](grind2/djur-fyra-ben-flow.jpg).

**Riggen per djur** (efter att Sanna valt tagning): en andra Flow-bild med delarna isär (kropp utan huvud, ben och svans; huvud med hals; öron; fyra ben; svans) med den valda bilden som referens, klipps med `verktyg/delar.py`, långa rötter (`langre_rot.py`), vridpunkter i `<djur>-rigg.json`. Rörelser: huvudet nickar och sänks mot maten på halsens vridpunkt (tugga, picka), öronen släpar efter, svansen viftar, benen går (diagonala par), ansiktet (öga, blink, mun som tuggar) i kod som de andra v2-figurerna.

## Uppslagen: boken vänds en sida per djur

Djuren blir mycket större: djuret fyller ungefär halva uppslagets höjd i halvbild, leoparden och kärran bredvid. Varje uppslag har en egen plats på gården, få stora former som i färgsångerna.

| Uppslag | Plats | Vad som händer | Nytt att göra |
|---|---|---|---|
| 1 Gården | ladugården (kritan ritar), staketet, sol | leoparden kommer, ska hjälpa till; skottkärran ritas (rader 01–08, 13–16) | – |
| *sidan vänds* | | leoparden går ut till höger med kärran, bladet vänds, hon kommer in från vänster | sidvändningen i `bok.js` (ny) |
| 2 Hagen | grönt bete, staketet, höstacken, tråget | *Hör du?* … mu, kon äter hö (09–12, 17–18) | – |
| 3 Leran | en lerpöl, ett äppelträd | nöff, grisen äter äpplet (19–23) | lerpölen, äppelträdet (`trad-var` + äpplen?) |
| 4 Ängen | blommor, en kulle | bä, lammet äter moroten (24–28) | blommorna finns (062) |
| 5 Hönsgården | ett litet hönshus, korn på marken | kluck-kluck, kornen, ägget (29–34) | hönshuset |
| 6 Gården igen | ladugården, alla fyra djuren | räkna till fyra, leoparden äter, hej då (35–43) | – |

**Format:** `format/regler.md` säger högst 2 platser. Hela boken har räknats som en plats i Kritans bok, men fem uppslag är en ny sorts bok. Sanna avgör.

**Längd:** fem sidvändningar à ca 2,5 s, alltså +12 s, ca 3:55–4:15.
