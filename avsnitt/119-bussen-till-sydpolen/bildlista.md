# Bildlista – Avsnitt 119 Bussen till Sydpolen

Det fasta (planeten, bussen, fönstret, kritan, rullgardinen, muggen, nallen, prenumerera) finns i 104 och 106. Inget nytt är gjort än. Fråga Sanna före krediter. Djuren görs efter [`djurdocka-profil.md`](../../format/djurdocka-profil.md): förlagan godkänns före dockarket.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Intro | platsen *Sydpolen* (en ny `Plats`), ikonen isgrottan med tunn vit kant och skugga som isberget | ny, samma bild som nr 6. Punkten på kartan och iskanten: se **Öppet** i [`manus.md`](manus.md) | ☐ |
| 2 | Bakgrund | blekt rosa himmel, låga blå isåsar, blåvit mark. Mjuka moln | ny, 16:9, `isen.jpg` som referens för kompositionen | ☐ |
| 3 | Lager | isblocken, den höga och den låga drivan, snöhögen | `isen-block-1`, `isen-block-2`, `isen-driva-hog`, `isen-driva-lag` och `isen-hog` finns, men är turkosa. Färgas om till klarblått i kod, i egna kopior (`syd-…`) | ☐ |
| 4 | Lager | mörkblått hav med låga, runda vågor | `isen-hav` är en smal turkos remsa. Ny | ☐ |
| 5 | Lager | den lugna viken med låg iskant, i två lager: vattnet bakom, iskanten framför | ny. Pingvinerna kommer upp mellan lagren | ☐ |
| 6 | Lager | **isgrottan**: en rund blå kulle med stor, rundad öppning, klarblå inuti | ny. Används i introt, landskapet, fikapausen och slutet | ☐ |
| 7 | Lager | istappar under ett isblocks kant | ny, samma bild som nr 13 | ☐ |
| 8 | Djur | **albatrossen** i profil, med infälld vinge och två utfällda | ny docka, prompt nedan | ☐ |
| 9 | Djur | **sjöelefanten** i profil, på magen | ny docka, prompt nedan. Riggas som sälen (`assets/rekvisita/sal-gra/bygg.py`), som också saknar ben | ☐ |
| 10 | Djur | **späckhuggaren**, upprätt i vattnet | ny docka, prompt nedan. Ryggfenan är en egen bit, för den syns ensam först | ☐ |
| 11 | Djur | **pingvinen** i tre storlekar | bilden finns, men behöver bli docka, prompt nedan | ☐ |
| 12 | Liten kopia | djuren i återblicken och på gruppbilden (`…liten`) | görs ur dockorna | ☐ |
| 13 | Fikapausen | istappen som hänger från en snökant, med två små bredvid | ny, och kontur med `verktyg/kontur.py`. Droppen ritas i kod | ☐ |
| 14 | Fikapausen | isgrottan | samma bild som nr 6, och kontur | ☐ |
| 15 | Fikapausen | vågen | `vag.png` finns i `nalle-flow/intro/media/`. Behöver kontur. **Samma våg är ikon för havet** (120), så prova den bredvid och gör en egen om de blir för lika | ☐ |
| 16 | Nallen | breder ut armarna, sträcker på sig, fnissar, vinkar | `gungar` i lugn fart, `stracker`, `fnissar`, `arm`. Inget nytt Flow-klipp | ☑ |
| 17 | Nallen | brummar tillbaka, huttrar, tittar ner i vattnet | `andas`, och hakan, munnen (ett litet O) och blicken i kod | ☐ |
| 18 | Kod | vingarna som fälls ut, nosen som dinglar, fenan som sjunker, bubblorna, pingvinernas båge och landning, droppen, ljuset i grottan | i `produktion/kritans-resa/stopp/` och `nalle-flow/fika/` | ☐ |

**Lagren** har ingen kontur och ingen vit kant, bara släta former med svagt kritkorn. Prompterna till lagren skrivs i grind 2, när manuset är godkänt.

**Färger (förslag):** himlen `#F6D9DC` till `#FBEFEA`, isen `#8FC3EA` med ljus `#D6EBF8`, havet `#24487A`, det inre av grottan `#3F8FDB`. Kritövergången i isrosa: `b-f0b7c4`.

**Storlekar i fönstret (förslag, provas i kontaktark):** sjöelefanten är störst, ca 420 px hög och 850 bred. Späckhuggaren når ca 480 px över vattnet. Albatrossen är ca 330 px hög, och ca 600 med vingarna ute. Pingvinerna är 330, 300 och 200. Alla får plats till höger om x 770, så att nallen inte skymmer dem.

## Håller pingvinen vi har?

Jag har jämfört [`pingvin.png`](../../assets/rekvisita/pingvin/cut/pingvin.png) med valen, sälen och isens lager.

**Det som håller:** kritstrukturen, färgerna, den runda formen och riktningen (åt vänster).

**Det som inte håller:**
- Den är **en enda bild**. Huvudet kan inte titta ner i vattnet eller nicka, och vingen kan inte lyftas.
- Den vita kanten är 16 px på 978, ungefär dubbelt så tjock som dockornas 7 px på 1024.
- Ryggen har vita korn som syns tydligt på det mörka. Dockorna är lugnare.

**Förslag:** en ny docka med den gamla bilden som referens, så att det är samma pingvin som i Kritans ABC. Bilden i ABC ändras inte. Flow kostade 0 krediter för de tidigare djuren.

**Reservplan:** den gamla bilden med tunnare kant. Den kan skutta upp, landa och vagga, men bara luta hela kroppen. En nick blir en liten bugning.

## Djuren, förlagorna

Flow, Nano Banana 2.1, 4:3, två varianter av varje. Referens: `assets/rekvisita/flodhast-fyra/flodhast-forlaga-2.jpg` (bara stilen). Pingvinen får också `assets/rekvisita/pingvin/cut/pingvin.png`. Dockarken skrivs när Sanna har valt.

**Albatrossen** (vingen infälld på förlagan; de utfällda vingarna görs på dockarket som egna bitar, den närmre och en mörkare bortre)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book albatross, seen exactly from the side, facing left, standing still on two short legs. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. A big round creamy white head in profile with a long, thick, soft pink beak that ends in a small rounded downward tip. A plump, egg-shaped creamy white body with a short rounded dark grey tail. One very long folded wing in soft charcoal grey lies along the side of the body as a separate sticker, made of three broad, simple, rounded layers, and its rounded tip reaches a little past the tail. Two short, sturdy, soft pink legs with simple flat rounded webbed feet; the far leg is a little darker and behind the near leg. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no small feathers, no small details. Plain light blue background, nothing else in the picture.
```

**Sjöelefanten** (orange botten som sälen, för att den grå kroppen ska gå att klippa ut)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, sleepy, friendly toddler picture book elephant seal, warm brown-grey, seen exactly from the side, facing left, lying on its belly with the head lifted. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. A big round head in profile with one large, soft, rounded, droopy nose that hangs down in front like a short, thick, floppy sock, a little lighter than the head, with one small dark nostril. The nose is its own separate sticker in front of the head. A very big, heavy, smooth body like a long soft drop, thick and round at the chest and narrow at the back, with two soft rounded folds at the neck. One short rounded near front flipper is a separate sticker on top of the body; the far front flipper is a little darker and behind the body. The hind flippers are one small fan-shaped sticker at the narrow back end. Flippers only: no legs, no feet, no toes, no ears, no tusks, no teeth, no whiskers. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no scars, no spots, no small details. Plain solid light orange background, nothing else in the picture.
```

**Späckhuggaren** (upprätt, som när den tittar upp ur vattnet; vattnet ligger framför underkanten i scenen. Ögat ritas i kod framför den vita fläcken, så att fläcken inte ser ut som ett öga)

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, gentle, friendly toddler picture book orca, seen exactly from the side, facing left, in an upright standing position as if it is calmly peeking straight up out of the sea. The body is vertical, the head is at the top, and the short, blunt, very round snout points to the left and slightly up. Only the head, the chest and the upper body are shown, and the body ends in one straight, flat horizontal edge at the bottom. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The back and the top of the head are soft charcoal black; the chin, throat and belly on the left side are creamy white with one smooth, simple border. One simple, soft, creamy white oval patch on the side of the head. One short, wide, rounded paddle-shaped near flipper is a separate sticker on top of the body; the far flipper is a little darker and behind the body. One separate dorsal fin with a soft rounded top on the back, on the right side. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no teeth, no cheeks. Friendly and round, never sharp. Flat colors with soft wax crayon texture, thin slightly lighter grey crayon outline, very little shading, no small details, no water. Plain solid light orange background, nothing else in the picture.
```

**Pingvinen** (samma pingvin som i ABC, i delar)

```prompt
Use the first reference only for the thin white sticker rims, the calm flat crayon surface and the way the parts overlap. The second reference shows the animal: keep the same plump egg-shaped body, soft dark blue-black back and head, big creamy white belly and face, short rounded orange beak and small flat orange feet. Draw this same very cute, chubby, friendly toddler picture book penguin, seen exactly from the side, facing left, standing upright and still. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The big round head with its creamy white face and short beak is one separate sticker in front of the body. The body is one smooth, plump egg shape. One short, rounded near flipper is a separate sticker on top of the body, hanging down; the far flipper is a little darker and behind the body. Two small, flat, rounded orange feet are separate stickers under the body, the far one a little darker. One tiny rounded dark tail at the back. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no cheeks. Flat colors with soft, subtle wax crayon texture and no white speckles, thin slightly darker crayon outline, very little shading, no small details. Plain light blue background, nothing else in the picture.
```

**Kontrollera före dockarket:** inga målade ögon eller leenden, späckhuggarens fena och sjöelefantens nos har runda former, och de fyra ser ut att höra ihop bredvid varandra. Lägg dem sida vid sida i ett kontaktark med isens lager i nya färger.
