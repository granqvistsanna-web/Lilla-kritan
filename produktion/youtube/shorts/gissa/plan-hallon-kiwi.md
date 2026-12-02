# Gissa teckningen – hallon, kiwi, morot och gurka

Förberett 2026-12-02. Fyra nya filmer i temat **Frukt och grönsaker**, med hallon, kiwi, morot och gurka som Sanna valde. Broccoli, majs, paprika och päron ingår inte. Ananas finns redan.

**Status:** bilderna har visats i chatten och fyra fungerande ritförhandsvisningar är byggda. Hallon, kiwi och gurka är genererade med det inbyggda bildverktyget; moroten återanvänder `morot-staende-1.png`. Originalen och de exakta genereringsprompterna finns i `frukt-och-gronsaker/bilder/nya-2026-12-02/`. Stillbilder är renderade. Replikerna spelades in 2026-12-02 (Malin, Eleven v4 via API, alla åtta i en tagning, delad i pauserna och kontrollerad med whisper; original i `produktion/ljud-original/roster/gissa-teckningen/frukt-och-gronsaker/`). Filmerna är renderade liggande (`<ord>-liggande.mp4`), som resten av temat. YouTube-texterna står i `youtube-text.md`.

## Gemensamt

- En sak per film, papper som bakgrund, ingen text eller ansikten.
- Samma intro, hmm, fråga (”Vad blir det?”), fyra sekunders gisspaus och hej då som i de befintliga filmerna.
- Namnet sägs medan saken står still. Därefter en kort egenskap och små mjuka skutt ut åt höger.
- Återanvänd `assets/ljud/musik/abc-bad-lang.m4a` och `assets/ljud/effekter/hopp-mjuk/`. Ingen ny musik eller ljudeffekt behövs.
- Sikta på 23–31 sekunder; låt motorn räkna tiderna från de färdiga röstfilerna.
- Gör bilden först och visa den för Sanna. Rita därefter strecken efter bildens faktiska siluett. Använd de befintliga fruktfilmerna och `teckning.js` som förlaga; ändra inte den gemensamma motorn för dessa motiv.
- Gör lokal förhandsvisning innan slutrendering. Rösterna nedan behöver spelas in före färdig film.

## 1. Ett hallon

**Gissningen:** börja med ett par runda röda former. Bygg på med fler överlappande små rundningar tills ett enda hallon blir tydligt. Frågan kommer före de sista nedre rundningarna som ger bäret dess avsmalnande form. Runda delar ska höra ihop till ett bär, inte bli flera lösa bär. Ingen grön jordgubbskrona.

**Ritordning:** övre rundningar → röda fyllningar → mellersta rundningar → fråga → nedre rundningar och rundad spets → sista fyllningen → gisspaus → bild och svar.

**Bildprompt:**

```prompt
Use case: illustration-story. Asset: ONE raspberry for a Swedish toddler guessing-drawing animation. One single berry, upright, centered, full object visible, with generous transparent padding. A broad softly rounded top tapering into a short rounded bottom, built from about 15 large clearly readable connected raspberry drupelets. Rich natural raspberry-red wax crayon with subtle darker red curved separations between the little rounded bumps; all bumps form ONE continuous berry silhouette. No stem, no leaves, no green leafy crown, no exposed pale core. Neat flat hand-drawn wax crayon and oil pastel on toothy paper, dense matte colour with tiny paper flecks and gentle scratchy strokes. Simple warm toddler picture-book style, matching the existing Lilla Kritan fruit props. NO dark outer outline, NO face, NO eyes or mouth, NO limbs, NO cast shadow, NO glossy highlights, NO gradients, NO 3D rendering, NO lettering, NO extra fruit or objects. Fine even white sticker rim around the complete silhouette, not individual rims around each bump. Transparent background.
```

**Nya repliker, Malin / Eleven v3:**

1. `frukt-och-gronsaker/hallon/svar.m4a`

   ```text
   [happy] Ett hallon!
   ```

2. `frukt-och-gronsaker/hallon/saga.m4a`

   ```text
   [warm] Hallonet är rött.
   ```

## 2. En kiwi

**Gissningen:** visa en enda uppskuren kiwihalva rakt framifrån, så att den gröna insidan och fröna blir lätta att känna igen. Börja med den bruna ovala ytterkanten. Lägg till den gröna insidan och den ljusa mitten. Frågan kommer före ringen med svarta frön.

**Ritordning:** oval ytterkant → tunn brun skalkant → grön insida → ljus oval mitt → fråga → korta ljusgröna stråk och svarta frön runt mitten → gisspaus → bild och svar.

**Bildprompt:**

```prompt
Use case: illustration-story. Asset: ONE kiwi fruit half for a Swedish toddler guessing-drawing animation. Show the cut face directly towards the viewer as one simple upright oval, a little taller than wide. A narrow continuous natural medium-brown fuzzy skin rim surrounds a large fresh green interior. A small pale cream oval core sits in the centre, with about 18 clearly visible small black oval seeds arranged in ONE loose ring around it. A few subtle pale green radial crayon strokes connect the centre towards the outer flesh. One connected object only, no second whole kiwi, no loose slice, no knife. Centered, full object visible, generous transparent padding. Neat flat hand-drawn wax crayon and oil pastel on toothy paper, dense matte colour with tiny paper flecks and gentle scratchy strokes. Simple warm toddler picture-book style, matching the existing Lilla Kritan fruit props. NO dark outer outline, NO face, NO eyes or mouth, NO limbs, NO cast shadow, NO glossy highlights, NO gradients, NO perspective depth, NO 3D rendering, NO lettering, NO extra objects. Fine even white sticker rim around the complete silhouette. Transparent background.
```

**Nya repliker, Malin / Eleven v3:**

3. `frukt-och-gronsaker/kiwi/svar.m4a`

   ```text
   [happy] En kiwi!
   ```

4. `frukt-och-gronsaker/kiwi/saga.m4a`

   ```text
   [warm] Kiwin är grön inuti.
   ```

## 3–4. Morot och gurka

Beställda av Sanna och byggda tillsammans med hallon och kiwi:

| Motiv | Ritidé | Svar | Kort egenskap |
|---|---|---|---|
| Morot | Orange avsmalnande kropp, tvärstreck, grön blast sist. Återanvänder befintliga `assets/rekvisita/morot/cut/morot-staende-1.png`. | En morot! | Moroten är orange. |
| Gurka | Lång rundad grön form, mörkare skalkant, små knottror och stjälkfäste sist. | En gurka! | Gurkan är grön. |

5. `frukt-och-gronsaker/morot/svar.m4a`: `[happy] En morot!`
6. `frukt-och-gronsaker/morot/saga.m4a`: `[warm] Moroten är orange.`
7. `frukt-och-gronsaker/gurka/svar.m4a`: `[happy] En gurka!`
8. `frukt-och-gronsaker/gurka/saga.m4a`: `[warm] Gurkan är grön.`

## Bildhantering

Originalens pixlar är oförändrade. `spara-konturer.py` mäter färgytor och kiwifrön och skriver `konturer.js`. `bild.js` använder färgkonturen som SVG-klipp vid visning, så att inbakad vit kant och lösa prickar utanför motivet inte får dubbla kanter från motorn. Den gemensamma motorn lägger den vita klistermärkeskanten. Nya motiv skickar sina egna bilddata till `forbered`; de tidigare motiven använder samma standarddata som förut.

## Nästa steg

Spela in de åtta raderna ovan med Malin / Eleven v3 och spara dem som `svar.m4a` respektive `saga.m4a` i filmmapparna. Spela inte in intro, hmm, fråga eller hej då igen. När replikerna har kommit: kontrollera dem mot texten, rendera nya förhandsvisningar med de riktiga tiderna och därefter färdiga filmer. Ljud ska inte genereras utan klartecken till den kostnaden.
