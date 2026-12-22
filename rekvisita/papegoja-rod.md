# Papegojan (i profil, röd)

En rund, klarröd papegoja på en gren, vänd åt vänster. Stor gräddfärgad näbb i två delar, gräddvit fläck kring ögat, vinge i rött, gult och blått och tre långa röda stjärtfjädrar. Ögat och kinden görs i kod.

**I Kritans resa:** [107 Bussen till djungeln](../avsnitt/107-bussen-till-djungeln/manus.md). Stopp 4, det stora ögonblicket: *"Papegojan tutar som bussen!"* Följer stilen i [`format/djurdocka-profil.md`](../format/djurdocka-profil.md).

**Status:** förlaga B vald av Sanna 2026-12-22 (*"Yes, those four"*). Riggtest: `riggtest.mp4` (14 s).

**Riggen (`assets/rekvisita/papegoja-rod/`):** `python3 verktyg/djur_lager.py assets/rekvisita/papegoja-rod papegoja` läser `lager-spec.json` och skriver `cut/`, `papegoja-rigg.json`, `prov.jpg` och `jamforelse.jpg`. Skriptet är för djur som inte står på fyra ben (`djur_rund.py` kräver det).

- **Näbben:** `nabb-under` 0–25° öppnar den, och båda näbbdelarna följer huvudet. Ingen mun i kod.
- **Grenen** ligger på y = 602 i riggen. Stjärten hänger **bakom** grenen (`bakom_gren`), resten framför.
- **Tutet** i riggtestet: näbben öppnas 0,45–0,55 s, huvudet lyfts 6° och vingen lyfts lite. Innan lägger den huvudet på sned och lyssnar.
- **Stjärtfjädern** syns först i stoppet: `cut/papegoja-svans.png`. Den är längre än i förlagan.

Riggtest: `bash verktyg/rendera-plats.sh python3 assets/rekvisita/papegoja-rod/riggtest.py assets/rekvisita/papegoja-rod/riggtest.mp4`

**Bilder (2026-12-22, Google Flow, Nano Banana 2.1, 0 krediter):** båda förlagorna i `original/`.

Förlagan. Referens: `flodhast-fyra/flodhast-forlaga-2.jpg` (stilen).

```prompt
Use the reference only for the drawing style, the thick white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby toddler picture book parrot, bright warm red, seen exactly from the side, facing left, sitting still on one plain short straight horizontal brown branch. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big round head like a ball in profile, with a cream patch where the eye will be and a big rounded cream beak, the upper beak and the small lower beak clearly two separate parts. A plump egg-shaped red body. One folded wing on top of the body in three broad bands: red, yellow, blue. Two or three very long, rounded red tail feathers hang straight down below the branch. Two small simple rounded grey feet on the branch. The face is blank: no eyes, no smile line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small feathers, no small details. Plain light blue background, nothing else in the picture.
```

Dockarket (variant 2 av 2). Referens: bara förlagan.

```delar
Character parts sheet for the same cartoon red parrot puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat bright red, yellow, blue and cream, thin darker crayon outline that is closed all the way around every part. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. No branch. Exactly eight parts: 1) top left, large: the body alone, complete and whole also where the head, wing and tail cover it in the reference, a plump red egg shape, smooth outline all the way around, NO head, NO wing, NO tail, NO feet. 2) top right, large: the head alone in profile facing left, a big round red ball with the cream patch, complete and closed all the way around, NO beak, NO neck, NO eyes, NO cheeks. 3) the upper beak alone: big, rounded, cream, curved down to a soft blunt tip, pointing left, with a plain rounded base. 4) the lower beak alone: small, rounded, cream, slightly darker, with a plain rounded base. 5) the folded wing alone, in three broad bands of red, yellow and blue. 6) the tail alone: three very long, straight, rounded red feathers joined together at the top, twice as long as in the reference, with a plain rounded top for attaching. 7) and 8) two small simple rounded grey feet, exactly the same shape. Same crayon style and colors as the reference.
```

Används i: Kritans resa (107).
