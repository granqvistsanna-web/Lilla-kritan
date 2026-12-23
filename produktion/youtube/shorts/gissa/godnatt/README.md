# Gissa teckningen – godnatt

Nio nya fristående stående Shorts i befintliga Gissa teckningen-motorn. Sanna godkände de nio nya bilderna 2026-12-22. De kompletterar de befintliga scenerna kudde, säng och pyjamas i samma tema. Inga avsnittsrekvisita har skrivits över.

| Motiv | Ledtråd | Avslöjande | Slut |
|---|---|---|---|
| Bok | Turkos rundad rektangel | Sidor, bokrygg, månskära | Vickar lite och tonar bort |
| Täcke | Lång mjuk form | Uppvikt kant och sömmar | Svajar ner ur bild |
| Månen | Rund ytterbåge | Konkav innerbåge | Lyser och tonar bort |
| Tandkräm | Gräddvit tub och korallröd kork | Turkost band med tand | Vickar försiktigt |
| Badkar | Låg blå balja | Kran och ratt | Vattnet rinner |
| Blöja | Mjuk gräddvit form och resår | Mintgröna flikar | Vickar försiktigt |
| Hårborste | Rosa huvud och träskaft | Ljusa borst | Lugn borströrelse |
| Potta | Låg korallröd skål | Sits och ryggstöd | Vickar lite och tonar bort |
| Toalett | Rund skål och fot | Cistern, lock, spolknapp | Vattnet virvlar i skålen |

Varje `konst.png` är den godkända nya bilden, PNG med alfa, 1254 × 1254 px. `kontur.json` har spårats med projektets `kontur.py --krymp 9 --steg 22 --mitt`. Bbox avser den största sammanhängande alfaytan. För uppdelade konturer kan hela fyllmasken anges separat med `klippD`. Vattnets rörelser är valfria och påverkar inte övriga scener.

## Röst och ljud

Replikerna står i `rost.txt`. **Inspelade 2026-12-22** (Malin, eleven_v4, en tagning, jämnade till ca −17,5 dB): hårborsten, tandkrämen, boken och badkaret, som är med i God natt-mixen. Tagningen ligger i `produktion/ljud-original/roster/gissa-teckningen/godnatt/`. **Inte inspelade:** täcket, månen, blöjan, pottan och toaletten. Toaletten väntar också på `assets/ljud/effekter/spolning/spolning-1.m4a`. Ingen ny musik behövs.

## Förhandstitta i projektet

Starta projektets vanliga server i reporoten:

```sh
python3 -m http.server 8765
```

Öppna `http://127.0.0.1:8765/produktion/youtube/shorts/gissa/godnatt/bok/` (byt sista ordet för de andra motiven).

Kontrollera gissningspausen, avslöjandet, vit kant och tomt papper i slutet. Slutrendera först när röstfilerna finns. Animationerna har statiskt validerats inklusive spårade konturer. De fyra inspelade är renderade i 16:9 för mixen i fframes (`../fframes/rendera.sh`). Stående Shorts är inte renderade än.

## Rörelse i God natt-mixen (`andas.js`, 2026-12-23)

Hårborsten, pyjamasen och badkaret laddar `andas.js`: i mixläget (`?mix`) andas teckningen och bilden svagt, och en nästan vit krita får en tonad kontur. Rendera dem i 16:9 med `render.mjs <mapp> --liggande --mix` (inte `../fframes/rendera.sh`, som inte har rörelsen). Pyjamasen har i mixen en egen strecklista (`MIXSTRECK`) i den första mixfilmens tider, så att delens längd och ljud är desamma.
