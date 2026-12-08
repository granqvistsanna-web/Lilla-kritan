# Katten (fyra ben, från sidan)

En knubbig orange tigrerad gårdskatt på fyra raka ben, sedd från sidan med huvudet vänt mot oss. Kroppen är en rund böna med mörkare orange ränder över ryggen och en ljus gräddfärgad mage. Huvudet är runt och brett med ränder i pannan, en gräddfärgad nosfläck, en liten rosa nos, tunna morrhår och två stora spetsiga öron med rosa insida. Svansen är randig och står upp i en mjuk båge. Det är ett vanligt djur på fyra ben, inte en figur på två. Ben, ögon, kinder och mun görs i kod, och bilden har inga målade ögon eller mun. Fyllningen är målad krita med en tunn brun kritkant, och klistermärkeskanten är tunn och vit.

**I 076 Leoparden hälsar på djuren i boken:** katten med sina tre kattungar ([`avsnitt/076-leoparden-halsar-pa-djuren-i-boken/`](../avsnitt/076-leoparden-halsar-pa-djuren-i-boken/)). Sanna godkände 2026-12-08 Flow-katten i `grind2/djur-kod/katt.html`, vy 6. Där har öronen sin plats ur Sannas referens (de växer ur huvudet), svansen är tjockare, munnen ligger lägre i nosfläcken, och benen har knän och målad kontur. Kattungarna är [kattunge-fyra.md](kattunge-fyra.md).

**Riggen (`assets/rekvisita/katt-fyra/`):** samma format som åsnan (`katt-rigg.json`, 1024-rutor i `cut/`), så att `boken.js` läser den som de andra djuren (`<djur>-fyra/<djur>-rigg.json`, kontrollerat 8/12). Höjd i boken ca 0,19.
- Tre Flow-delar: kroppen, huvudet med öronen fast och svansen. Öronen riggas inte: lösa öron bakom huvudet fick ett vitt band av huvudets egen kant och såg ut att sväva. Benen ritas av `verktyg/kodben.py` (`kodben.json`, orange med gräddfärgade tassar). Ögon, kinder och mun står i riggen (`oga`, `kinder`, `mun`) och ritas i kod. Nosen och morrhåren är inbakade i huvudet, eftersom boken inte ritar dem.
- Bygg:
  1. `python3 assets/rekvisita/katt-fyra/bygg-rigg.py assets/rekvisita/katt-fyra katt katt`. Skriptet lägger delarna ur `076/grind2/djur-kod/katt-flow/` med vy 6:s mått och lägger den vita kanten med `tunn_kant` (10 px).
  2. `python3 verktyg/kodben.py assets/rekvisita/katt-fyra katt`. Dess eget provark stoppar, eftersom katten inte har någon tagning.
  3. `python3 assets/rekvisita/katt-fyra/prov.py assets/rekvisita/katt-fyra katt` gör `prov.jpg` (vila och två steg med diagonala benpar).
- Speglad mot sidan, så att huvudet sitter till vänster som hos åsnan och lammet: riggen = ((395 − x) × 2,6, (y + 65) × 2,6) i scenens 400×340-ruta.
- Lager bakifrån: svans, ben-1, ben-3, ben-2, ben-4, kropp, huvud. ben-1 är bakre bortre, ben-2 bakre närmre, ben-3 främre bortre och ben-4 främre närmre. De bortre är mörkade (0,88).
- Vridpunkter: huvudet (247, 656) vid halsen, svansen (710, 679) vid roten. Benen sitter vid foten (de lyfts, svänger inte). Knäna finns bara i provet i koden, riggens kodben är raka.
- Ansiktet: ögon `[[321, 520, 25], [173, 520, 25]]`, mun `[247, 594, 53]`, kinder i `#EFA3A8`.

**Bild (2026-12-08, Google Flow):** Sannas dockark med kropp, huvud (med målad mun och nos), två öron på långa skaft och svans (`dockark.jpeg`, också i `076/grind2/djur-kod/katt-flow/`). Delarna är urklippta med `egen_kant.py`, utan den bakade vita kanten. Munnen och nosen är retuscherade bort ur nosfläcken med `cv2.inpaint` (originalet ligger i `katt-flow/huvud-med-mun.png`), och svansen är gjord 30 % tjockare från mittlinjen.

```prompt
A chubby orange tabby farm cat seen from the side, standing on four short straight legs, its round head turned to face the viewer. Round bean-shaped body with darker orange stripes over the back and a pale cream belly, a big round head with stripes on the forehead, a pale cream muzzle patch, a small pink nose, two big pointed ears with pink insides, a striped tail curving up. Hand-drawn crayon illustration for small children, flat crayon fill with soft wax grain, thin warm brown crayon edge, thin white sticker border, plain white background, no shadow, no text.
```

Används i: 076 Leoparden hälsar på djuren i boken.
