# 075 – omtag: djur på fyra ben, ett uppslag per djur (förslag)

Sanna 2026-12-06, efter grind 4: *"i want the animals to be animals on all fours"*, *"just leo main character on 2 legs"*, *"scene need to be improved and much bigger, consider new scene for each animal also, might turn page"*, *"need new animals in matching style"*, *"they must have full rigs"*, *"rigs such as face, legs, tail, ears, neck head"*.

**På väg mot animatiken** (Sanna 2026-12-06 *"push on"*, lerpölen och hönshuset valda). Formatfrågan nedan är inte avgjord. Röst och ljud (grind 3–4) gäller fortfarande: replikerna passar ett uppslag per djur utan ändring, och sidvändningen får ett eget prassel (`prassel-tyg` eller ett papper från Openverse).

## Djuren

Vanliga gårdsdjur i trekvartsvy (se nedan), i samma stil som ABC-kon (`rekvisita/ko-abc.md`): knubbiga, platt kritfyllning, svag kritkant, tunn vit kant, ögat i kod. Bara leoparden står på två ben. Tagningarna i [`grind2/djur-fyra-ben-flow.jpg`](grind2/djur-fyra-ben-flow.jpg).

**Riggarna är godkända** (Sanna 2026-12-06: *"Yes, approved"*, efter riggprovet [`rigg-prov/rigg-prov.mp4`](rigg-prov/rigg-prov.mp4)). Så gjordes de, efter två avvisade försök (klippa isär en hel bild: taggigt; dockark i sidovy: fel proportioner, *"stills of pig look crazy"*):

- **Trekvartsvy** (Sanna: *"maybe more this angle but lilla kritan style"*): huvudet till vänster vänt mot oss, kroppen snett bakåt till höger. Huvudet ligger framför kroppen och täcker halsen. Tagningarna: `assets/rekvisita/<djur>-fyra/<djur>-tre.jpeg` (ko 1, gris, lamm 2, höna 4).
- **Dockark** i Flow med tagningen som referens: kroppen UTAN ben, svans och öron (sluten mage), huvudet utan öron, ögon och mun, och ben, svans och öron för sig med lång rot (Sanna: *"en kropp utan ben"*, *"samma sak med svans och öron"*, *"och ansikte"*). Ben och svans ligger bakom kroppen, öronen bakom huvudet, så lederna syns aldrig.
- **Ihopsättning** med `verktyg/docka_fyra.py` och `<djur>-fyra/docka-spec.json`; `prov.jpg` visar tagningens kontur i rött över vilan, och delarna passas tills vilan följer den.
- **Rörelser** (`rigg-prov/index.html`): benen lyfts i diagonala par (svänger inte), huvudet sänks mot maten och lutar högst 5–8°, öron och svans viftar, ögon (två) och mun i kod.

## Uppslagen: boken vänds en sida per djur

Djuren blir mycket större: djuret fyller ungefär halva uppslagets höjd i halvbild, leoparden och kärran bredvid. Varje uppslag har en egen plats på gården, få stora former som i färgsångerna.

| Uppslag | Plats | Vad som händer | Nytt att göra |
|---|---|---|---|
| 1 Gården | ladugården (kritan ritar), staketet, sol | leoparden kommer, ska hjälpa till; skottkärran ritas (rader 01–08, 13–16) | – |
| *sidan vänds* | | leoparden går ut till höger med kärran, bladet vänds, hon kommer in från vänster | sidvändningen i `bok.js` (ny) |
| 2 Hagen | grönt bete, staketet, höstacken, tråget | *Hör du?* … mu, kon äter hö (09–12, 17–18) | – |
| 3 Leran | en lerpöl, ett äppelträd | nöff, grisen äter äpplet (19–23) | ✅ `lerpol.png` (tagning 3), äppelträdet `trad-var` + `applet-rott` |
| 4 Ängen | blommor, en kulle | bä, lammet äter moroten (24–28) | blommorna finns (062) |
| 5 Hönsgården | ett litet hönshus, korn på marken | kluck-kluck, kornen, ägget (29–34) | ✅ `honshus.png` (tagning 3) |
| 6 Gården igen | ladugården, alla fyra djuren | räkna till fyra, leoparden äter, hej då (35–43) | – |

**Format:** `format/regler.md` säger högst 2 platser. Hela boken har räknats som en plats i Kritans bok, men fem uppslag är en ny sorts bok. Sanna avgör.

**Längd:** fem sidvändningar à ca 2,5 s, alltså +12 s, ca 3:55–4:15.
