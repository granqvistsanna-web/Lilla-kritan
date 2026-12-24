# Hjältebilden till 092 Kritan överraskar med färger: prompten är klar, bilden är inte gjord

Förberett 2026-12-25 av Claude (miniatyrsessionen). **Ingen bild är genererad**, Sanna bestämmer. I Google Flow kostade 091:s bild 0 krediter (24/12), i ElevenLabs ca 250 per bild; läs av priset innan.

Google Flow, **Nano Banana 2.1**, 16:9, 2 varianter, `max_credits: 0`. Referenser i `ref/` (rutor ur filmen): bild 1 `kaninen-applet.jpg`, bild 2 `kaninen-regnbagen.jpg`.

```prompt
Image 1 is the character: keep it exactly on-model, a round egg-shaped brown bunny with two tall ears, pink inner ears, small cream muzzle, pink nose, pink cheeks, cream oval tummy and two small round black eyes. Image 1 also shows the red apple with one green leaf, and image 2 shows the rainbow: keep their exact design. Copy the soft waxy crayon picture-book look, the same soft colours and the even white paper-sticker border around every character and thing. A calm, cosy picture-book illustration for toddlers: the bunny stands very large and close up in the foreground, facing the viewer, its head centred at 66 percent of the image width, the face about a third of the image height, cropped by the bottom edge below the tummy, with a gentle happy open-mouthed smile and open round shiny eyes. The bunny holds one big shiny red apple against its tummy with both short arms, the paws resting on the apple. Behind the bunny, softer and further away, one large rainbow in red, orange, yellow, green, blue and purple rises on the right side of the wall. Background: only a plain soft light blue wall, no paper, no basket, no furniture, no dots, no sparkles. The LEFT 42 percent of the image is completely empty light blue wall: the bunny, the apple and the rainbow stay entirely in the right 58 percent. A little space above the ears. The bottom right corner has nothing important. Exactly one bunny, one apple and one rainbow. Exactly two arms. No text, no letters, no numbers, no other animals, no people.
```

**Bilden visar:** kaninen med det röda äpplet (den första färgen) och regnbågen från slutet. Båda finns i filmen.

## När bilden är vald

1. Lägg originalet här som `original-1.jpeg` och beskär det till `../miniatyr-utan-text.png` (1280×720).
2. Ta bort `// ` framför raden i `verktyg/miniatyr.html` (sök på *VÄNTAR PÅ BILD*).
3. `node verktyg/miniatyr-render.mjs 092` ger svenska, engelska, tyska och polska på en gång.
4. Byt *Miniatyr: saknas* i `youtube.md`, `en/`, `de/` och `pl/youtube.md`.

Titlarna på strimman är förslag: *Gissa färgen!*, *Guess the Color!*, *Welche Farbe?* (vilken färg?), *Jaki to kolor?* (vilken färg är det?). Etiketten: *Lär dig färgerna*, *Learn Colors*, *Farben lernen*, *Poznaj kolory* (lär känna färgerna). Strimman är turkos som introts titel.
