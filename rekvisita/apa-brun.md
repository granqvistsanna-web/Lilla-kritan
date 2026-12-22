# Apan (huvudet framifrån, hänger)

En knubbig, varmbrun liten apa med gräddvitt ansikte, två runda öron, små näsborrar och lång svans. Den hänger i en lian med ena armen, med kroppen i halvprofil och ansiktet mot tittaren. Ögonen, kinderna och munnen görs i kod, näsborrarna är målade.

**I Kritans resa:** [107 Bussen till djungeln](../avsnitt/107-bussen-till-djungeln/manus.md). Stopp 2, *"Apan gungar i lianen."* Dockan med profilhuvud godkändes av Sanna 2026-12-22 (*"Apan is approved"*). Huvudet framifrån och de nya öronen godkända samma dag (*"Approve monkey"*). Följer stilen i [`format/djurdocka-profil.md`](../format/djurdocka-profil.md).

**Status:** förlaga A vald av Sanna 2026-12-22 (*"Yes, those four"*). Riggtest: `riggtest.mp4` (14 s).

**Riggen (`assets/rekvisita/apa-brun/`):** `python3 verktyg/djur_lager.py assets/rekvisita/apa-brun apa` läser `lager-spec.json` och skriver `cut/`, `apa-rigg.json`, `prov.jpg` och `jamforelse.jpg`. Skriptet är för djur som inte står på fyra ben (`djur_rund.py` kräver det).

- **Handen** håller lianen i riggens (203, 184). Lianen ritas av scenen, bakom apan.
- **Huvudet** ligger på en egen bild, `huvud-fram.jpeg` (`egna` i specen). Sanna 2026-12-22: *"front facing monkey head with nostrils"*. Örat från dockarket används två gånger, det ena spegelvänt (`ora`, `ora-bort`). Profilhuvudet på dockarket används inte längre.
- **Öronen** sitter tätt mot huvudet, delvis bakom det (Sanna: *"closer to head"*), och huvudets vita kant tas bort över dem (`sjalvkant`) så att de ser fastvuxna ut. Huvudet har `ren_kant`, annars förstörs tofsen.
- **Gunget** (`theta(t)` i `riggtest.py`): ±8° kring lianens fäste, 3 s per sväng, två svängar. Kroppen, benen, armen och svansen kommer 0,15–0,45 s efter (`slap`).
- **Svansen** syns först i stoppet: `cut/apa-svans.png` ensam.
- Den närmre armen är fri och kan vifta (`arm`).

Riggtest: `bash verktyg/rendera-plats.sh python3 assets/rekvisita/apa-brun/riggtest.py assets/rekvisita/apa-brun/riggtest.mp4`

**Bilder (2026-12-22, Google Flow, Nano Banana 2.1, 0 krediter):** båda förlagorna i `original/`.

Förlagan. Referens: `flodhast-fyra/flodhast-forlaga-2.jpg` (stilen).

```prompt
Use the reference only for the drawing style, the thick white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby toddler picture book monkey, warm brown, seen exactly from the side, facing left, hanging calmly from one plain straight vertical green vine. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big round head like a ball, almost as big as the body, in profile, with a cream face patch with a short rounded muzzle and one round ear. A small plump round body with a cream tummy. The near arm reaches up and its rounded mitten hand holds the vine; the far arm, a little darker, hangs relaxed behind the body. Two short thick bent legs, the far one a little darker and behind the body. One very long tail hanging down with a soft curl at the end. Hands and feet are simple rounded mittens without separate fingers. The face is blank: no eyes, no mouth, no smile line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

Huvudet framifrån (variant 2 av 4). Referenser: dockarket och förlagan.

```prompt-huvud
One single character part for the same cartoon baby monkey paper puppet as the references, exactly the same warm brown, the same cream face color, the same soft wax crayon texture and the same thin darker brown crayon outline: the head alone, seen perfectly straight from the FRONT, symmetrical, looking at the viewer. A wide, softly rounded brown head, a little wider than tall, with the same tiny tuft of two or three hair points at the top middle. On it one big cream face patch, symmetrical: a soft rounded heart shape around where the two eyes will be, joined at the bottom to a wide, rounded, slightly puffy oval muzzle that takes up the lower part of the face. In the upper middle of the muzzle exactly two small, soft, dark brown oval nostrils, close together and slightly tilted, friendly and simple. NO eyes, NO eyebrows, NO mouth, NO smile line, NO cheeks, NO ears, NO neck, NO body. The head outline is complete and closed all the way around. The head is one separate sticker with a thin white sticker rim, large and centered on a plain light blue background, nothing else in the picture, no text.
```

Dockarket (variant 1 av 2). Referens: bara förlagan.

```delar
Character parts sheet for the same cartoon monkey puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat warm brown and cream, thin darker brown crayon outline that is closed all the way around every part. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. No vine. Exactly eight parts: 1) top left, large: the body alone, complete and whole also where the head, arms and legs cover it in the reference, a plump soft egg shape with a cream tummy, smooth outline, NO head, NO arms, NO legs, NO tail. 2) top right, large: the head alone in profile facing left, a big round ball with the cream face patch and short rounded muzzle, complete and closed all the way around, NO ear, NO neck, NO eyes, NO nose, NO mouth, NO cheeks. 3) one round ear with a cream inner part and a short plain brown stalk at the base. 4) and 5) two arms, exactly the same length and shape: long, straight, thick, with a rounded top; one ends in a closed round cream fist, the other, slightly darker, ends in a simple rounded cream mitten hand without separate fingers. 6) and 7) two short thick gently bent legs, exactly the same shape and size, with a rounded top and a simple rounded cream foot pointing left without toes; one slightly darker. 8) one very long brown tail with a soft curl at the end and a plain straight stalk at the base. Same crayon style and colors as the reference.
```

Används i: Kritans resa (107).
