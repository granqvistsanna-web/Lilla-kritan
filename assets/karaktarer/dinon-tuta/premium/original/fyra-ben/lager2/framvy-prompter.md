# DA-1 dinon: nya vyer (förslag, 2026-12-19)

Dagens docka är i profil. För att dinon ska kunna komma mot kameran och gå därifrån behövs nya målade lager. Provet i `vrid-prov.md` (grenen `claude/hungry-gauss-7d7627`) visade att det inte går att fuska fram en framvy ur profillagren.

**Ordning:** snett framifrån först (blandas bäst med profilen), sedan rakt framifrån och bakifrån om de behövs. Varje vy i två steg:
1. **Hela dinon** i den nya vyn, för att godkänna formen och färgen.
2. **Lagerark** med den godkända bilden som referens. Varje del har vit kant och lång rot där den går in bakom kroppen.

Flow, Nano Banana 2.1, 16:9, högst 2 referenser.
- Steg 1: bild 1 = `hel-sanna.jpg` (dinon, stil och färg), bild 2 = `lager-sanna-1.png` (samma dino i lager).
- Steg 2: bild 1 = den godkända bilden från steg 1, bild 2 = `lager-sanna-1.png` (arkets uppställning och kanter).

## 1a. Snett framifrån, hela dinon
```prompt
The exact same cute baby pink long-necked dinosaur as in image 1 and image 2, same character, same proportions, same colours, same soft wax-crayon and oil-pastel painting with fine paper grain, soft gentle shading, a slightly darker crayon edge and the thick clean even white sticker border. Now seen in a three-quarter front view: the dinosaur stands on all four legs and is turned about 45 degrees towards the viewer, walking towards the lower left of the picture. The round body is seen partly from the front, so the pale creamy belly shows down the middle-left of the chest; the long neck rises from the front of the body and curves gently up; the big round head is turned towards the viewer with the short rounded snout pointing to the lower left; the near front leg is in front of the chest, the far front leg partly hidden behind it; the hind legs are smaller and further back; the tail goes back to the right behind the body and is foreshortened. Same row of small rounded raspberry pink back plates along the neck and back, same raspberry spots on the side. Plain empty face: NO eyes, NO nose, NO mouth, NO cheek colour. Plain pure white background, the whole dinosaur in view with space around it. Nothing pointy, no text, no shadow on the ground, no shiny 3D.
```

## 1b. Snett framifrån, lagerark
```prompt
Character parts sheet of the pink dinosaur in image 1, in exactly the same three-quarter front view, same colours, same soft wax-crayon and oil-pastel painting with fine paper grain, same slightly darker crayon edge, and the thick clean even white sticker border around every part. Image 2 shows the sheet LAYOUT and the kind of separate layers we need: copy that layout, not its side view. Plain pure white background, every part separate, well apart, not touching. Exactly seven parts: 1) the body alone, the round body in three-quarter front view with the pale creamy belly on the chest and the raspberry back plates and spots, NO neck, NO head, NO legs, NO tail. 2) the neck alone, the long soft neck in three-quarter view with its back plates, the bottom end extra long and plain for tucking in behind the body. 3) the head alone, big and round, turned towards the viewer, snout to the lower left, completely plain empty face with NO eyes, NO nose, NO mouth, a plain stalk at the bottom for attaching. 4) the near front leg alone, a thick round leg with three cream toenails at the bottom, a long plain rounded top for tucking in behind the belly. 5) the far front leg alone, the same but a little smaller and slightly darker. 6) the near hind leg alone, the same kind of leg, a little shorter. 7) the tail alone, foreshortened, going back to the right, with a long plain root at the thick end. No text, no labels, no shadow, no shiny 3D.
```

## 2a. Rakt framifrån, hela dinon
```prompt
The exact same cute baby pink long-necked dinosaur as in image 1 and image 2, same character, same proportions, same colours, same soft wax-crayon and oil-pastel painting with fine paper grain, soft gentle shading, a slightly darker crayon edge and the thick clean even white sticker border. Now seen straight from the front, symmetrical, walking straight towards the viewer: the round body seen from the front with the pale creamy belly in the middle; the long neck rising straight up from the middle of the chest; the big round head on top facing the viewer, the short rounded snout pointing at us; the two front legs side by side under the chest with cream toenails; only the toes of the two hind feet peeking out behind and below; the tip of the tail just visible behind the body to one side; the small rounded raspberry back plates showing along the top edges of the neck and head. Plain empty face: NO eyes, NO nose, NO mouth, NO cheek colour. Plain pure white background, the whole dinosaur in view with space around it. Nothing pointy, no text, no shadow on the ground, no shiny 3D.
```

## 2b. Rakt framifrån, lagerark
```prompt
Character parts sheet of the pink dinosaur in image 1, in exactly the same straight front view, same colours, same soft wax-crayon and oil-pastel painting with fine paper grain, same slightly darker crayon edge, and the thick clean even white sticker border around every part. Image 2 shows the sheet LAYOUT and the kind of separate layers we need: copy that layout, not its side view. Plain pure white background, every part separate, well apart, not touching. Exactly six parts: 1) the body alone from the front, round, with the pale creamy belly in the middle, NO neck, NO head, NO legs. 2) the neck alone from the front, straight and soft, the bottom end extra long and plain for tucking in behind the body. 3) the head alone from the front, symmetrical, big and round, the raspberry back plates just showing behind the top of the head, completely plain empty face with NO eyes, NO nose, NO mouth, a plain stalk at the bottom. 4) one front leg alone from the front, thick and round, three cream toenails at the bottom, a long plain rounded top for tucking in behind the belly (we mirror it for the other leg). 5) one hind foot alone, short, just the foot with three cream toenails and a long plain top. 6) the tail tip alone, a short rounded pink tail end with a long plain root. No text, no labels, no shadow, no shiny 3D.
```

## 3a. Bakifrån, hela dinon
```prompt
The exact same cute baby pink long-necked dinosaur as in image 1 and image 2, same character, same proportions, same colours, same soft wax-crayon and oil-pastel painting with fine paper grain, soft gentle shading, a slightly darker crayon edge and the thick clean even white sticker border. Now seen straight from behind, symmetrical, walking away from the viewer into the picture: the round back of the body with the row of small rounded raspberry back plates running up the middle and a few raspberry spots; the long neck rising from the front of the body and the back of the round head on top, with the back plates continuing up the neck; the tail in the middle, coming towards the viewer and resting on the ground, foreshortened, with its rounded tip; the two hind legs on either side under the body, seen from behind with the soles of the feet; the front feet just peeking out further away. Plain pure white background, the whole dinosaur in view with space around it. Nothing pointy, no text, no shadow on the ground, no shiny 3D.
```

## 3b. Bakifrån, lagerark
```prompt
Character parts sheet of the pink dinosaur in image 1, in exactly the same view from behind, same colours, same soft wax-crayon and oil-pastel painting with fine paper grain, same slightly darker crayon edge, and the thick clean even white sticker border around every part. Image 2 shows the sheet LAYOUT and the kind of separate layers we need: copy that layout, not its side view. Plain pure white background, every part separate, well apart, not touching. Exactly six parts: 1) the body alone from behind, round, with the raspberry back plates up the middle and a few spots, NO neck, NO head, NO legs, NO tail. 2) the neck alone from behind with its back plates, the bottom end extra long and plain for tucking in behind the body. 3) the back of the head alone, round, with the back plates on top, a plain stalk at the bottom. 4) the tail alone from behind, foreshortened, with a long plain root. 5) one hind leg alone from behind, thick and round, the sole of the foot at the bottom, a long plain rounded top (we mirror it for the other leg). 6) one front foot alone, small, with a long plain top. No text, no labels, no shadow, no shiny 3D.
```

## Resultat 19/12
- 1a gav bara profilen igen (`framvy/profil-flow-1.jpg`), även med starkare ord.
- **Det som fungerade:** båda ändarna som referens, bild 1 = `hel-sanna.jpg` (profil), bild 2 = `framvy/hel-sanna-1.jpg` (Sannas framvy), och "draw it exactly HALFWAY between these two views". `framvy/snett-flow-1.jpg` är en riktig snett-framifrån-bild (kroppen förkortad, magen på bröstet, båda frambenen); huvudet är fortfarande nästan i profil. `snett-flow-2.jpg` blev nästan profil.
- Lagerark från Flow passar inte ihop med helbilden. Bättre: klipp delarna ur helbilden och ta de gömda bitarna (rötterna) ur lagerarket.

## Framriggen (19/12)
Sannas framvy är klippt i lager med `framvy/klipp-fram.py` (huvud, hals, kropp, två framben, två bakfötter, svansspets, i bildens egen 1344-ruta, `lager.json`). Mjuka skarvar: halsen tonas ut över bröstet, kroppens rosa underkant tonas ut över benens toppar, magen ligger alltid hel framför benen. Provet `framvy/rigg-fram.html` (`node rigg-fram-render.mjs film`) går mot kameran på stället med ansiktet i kod.
