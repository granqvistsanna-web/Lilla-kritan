# Hallon, kiwi, morot och gurka

Tre nya bilder genererades med det inbyggda bildverktyget Imagegen 2026-12-02 efter Sannas klartecken i chatten. Exakta prompter finns i `hallon-prompt.txt`, `kiwi-prompt.txt` och `gurka-prompt.txt`. Bilderna har genomskinlig bakgrund. Moroten är en oförändrad kopia av det befintliga urklippet `assets/rekvisita/morot/cut/morot-staende-1.png`; ingen ny morotsbild genererades.

Alla fyra original finns i `original/`. Filerna och de tidigare fruktbilderna skrivs inte över. Inga nya poster har lagts till i rekvisitabanken.

`spara-konturer.py` analyserar färg och alfa med OpenCV/numpy och skriver ritdata till `konturer.js`. Den ändrar inga bildpixlar. `bild.js` klipper bilden till färgsiluetten i SVG, så att originalets vita kant och lösa prickar utanför siluetten inte dubbleras av motorns klistermärkeskant. Samma mätta siluett styr bilden och ritstrecken.

Används av `../../hallon/`, `../../kiwi/`, `../../morot/` och `../../gurka/`. Alla fyra behöver nya `svar.m4a` och `saga.m4a` innan slutlig film kan renderas. Replikerna finns i respektive `rost.txt` och i `../../../ljud-att-gora.md`.

## Kontroll 2026-12-02

Stillbilder vid 5, 10, 14, 18 och 23 sekunder har renderats och granskats för alla fyra motiv. Webbläsarkontroll av den faktiska förhandsvisningen gav inga skriptfel eller oväntade saknade resurser. Alla fyra har fyra sekunders gisspaus. Tider med reservlängder för de ännu saknade röstfilerna: hallon 24,59 s, kiwi 24,53 s, morot 22,68 s och gurka 22,91 s. Fullständig kontroll finns i `kontroll.json`. Tiderna räknas om automatiskt när Malins röstfiler läggs till.

Starta lokal förhandsvisning från repots rot med `python3 -m http.server 8876 --bind 127.0.0.1`. Öppna sedan `http://127.0.0.1:8876/produktion/youtube/shorts/gissa/frukt-och-gronsaker/hallon/` (byt sista ordet till kiwi, morot eller gurka). Tryck **Spela**. Saknade repliker läses med webbläsarens talsyntes. Förhandsvisningen behöver servern; öppna inte HTML-filerna med `file://`.
