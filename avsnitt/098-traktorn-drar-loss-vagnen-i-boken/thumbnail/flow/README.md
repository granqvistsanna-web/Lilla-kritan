# Hjältebilden till 098 Traktorn drar loss vagnen: prompten är klar, bilden är inte gjord

Förberett 2026-12-25 av Claude (miniatyrsessionen). **Ingen bild är genererad**, Sanna bestämmer. I Google Flow kostade 091:s bild 0 krediter (24/12), i ElevenLabs ca 250 per bild; läs av priset innan.

Google Flow, **Nano Banana 2.1**, 16:9, 2 varianter, `max_credits: 0`. Referenser i `ref/` (rutor ur filmen): bild 1 `kaninen-traktorn.jpg`, bild 2 `vagnen-hasten.jpg`.

```prompt
Image 1 shows the character and the vehicle: keep both exactly on-model, a round egg-shaped brown bunny with two tall ears, pink inner ears, small cream muzzle, pink cheeks and two small round black eyes, sitting in a simple green toy tractor with a flat green roof, dark grey tyres and light grey hubs. Image 2 shows the small red wagon full of red apples: keep its exact design, ignore the horse, the fence and the trees. Copy the soft waxy crayon picture-book look, the same soft colours and the even white paper-sticker border around every character and thing. A calm, cosy picture-book illustration for toddlers: the green tractor with the bunny stands very large and close up in the foreground, seen from the side and slightly from the front, driving to the left. The bunny sits in the open cab and looks at the viewer, its head centred at 66 percent of the image width, the face about a quarter of the image height, with a gentle happy open-mouthed smile and open round shiny eyes, both paws resting on the steering wheel. The tractor is cropped a little by the bottom edge. Behind the tractor on the right, smaller, a short rope leads to the red wagon full of apples, never in front of the tractor. Background: only one plain soft green hill and a plain light blue sky, no fence, no trees, no flowers, no clouds, no mud. The LEFT 42 percent of the image is completely empty hill and sky: the tractor, the bunny and the wagon stay entirely in the right 58 percent. A little space above the tractor roof. The bottom right corner has nothing important. Exactly one bunny, one tractor with four wheels and one wagon. Exactly two arms. No text, no letters, no numbers, no other animals, no people.
```

**Bilden visar:** kaninen i den gröna traktorn med vagnen på släp, som i filmens slut. Hästen är med i filmen men inte i bilden, ett ansikte räcker.

## När bilden är vald

1. Lägg originalet här som `original-1.jpeg` och beskär det till `../miniatyr-utan-text.png` (1280×720).
2. Ta bort `// ` framför raden i `verktyg/miniatyr.html` (sök på *VÄNTAR PÅ BILD*).
3. `node verktyg/miniatyr-render.mjs 098` ger svenska, engelska, tyska och polska på en gång.
4. Byt *Miniatyr: saknas* i `youtube.md`, `en/`, `de/` och `pl/youtube.md`.

Titlarna på strimman är förslag: *Traktorn hjälper till!*, *Tractor to the Rescue!*, *Der Traktor hilft!* (traktorn hjälper), *Traktor pomaga!* (traktorn hjälper). Ingen gul etikett: filmen lär inte ut något man räknar som kunskap. Strimman är röd som vagnen, mot den gröna traktorn.
