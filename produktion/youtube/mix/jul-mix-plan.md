# Julmix – plan (utkast)

16:9, 1:19:59 (4799,1 s), byggd med `scenmix.sh jul-mix` (delar i `jul-mix/delar.sh`). Kapitel i `jul-mix/kapitel.txt`.

## Ordning
Intro (titeln "Julmix" i rött) → de 24 luckorna i kalenderordning, men ur de underliggande filmerna (ingen kalenderram, ingen "Idag öppnar vi lucka", inga "Vi ses i morgon") → prenumerera-kortet.
Extra: Gissa teckningen: snögubben ligger efter Gröna sången (lucka 13) och bryter sångparet 13–14. Sånger 20 och 21 (Borsta, borsta jul och Rosa sången) står bredvid varandra enligt kalenderordningen, det är godkänt av Sanna. Inga två pussel står bredvid varandra.

## Start och slut
- Start: luckans `fran`, eller där kritan börjar rita; scenfiler från 0.
- Slut: före avsnittets eget prenumerera-kort eller utro. Scenfiler slutar efter berättelsens "Hej då". Alla klippslut är kontrollerade med whisper (ingen "Vi ses snart" från Malin).
- Ljud tonas 0,25–0,6 s, aldrig mitt i ett ord. Sånger klipps inte.
- Sångerna behåller sin egen kritiris (som i mix 6 och 8). Bara sista delen (lucka 24) behåller sitt eget slut.

## Särskilt
- Lucka 2 (lammet och julkulan) och lucka 4 (grisen åker pulka) är byggda i kod inuti luckan. Ingen billig ren rendering fanns, så innehållet är klippt ur den färdiga lucka-mp4:n från fullt öppen till strax före stängning (`jul-mix/verktyg/klipp-lucka.sh`, bildrutor 334–4865 resp. 333–5499). Ljudet är renderat om utan kalenderljud (`render-lucka.mjs --bara-ljud`, `jingelUt` i lucka 4). Kalenderramen är därmed borta i bilden.
- Lucka 5 och 10 är pussel (pussel-lucka-13 och pussel-lucka-10).
- Lucka 24 körs hel, med sitt julkalender-slut och sin kritiris; kortet startar 0,75 s in.
- `pussel-jul` är struket (Sannas beslut 9 dec; 6 av 10 pussel upprepade luckorna 5 och 10).

## Övergångar
Klotter (a) som bas, varannan `-h`. Färgen hör till nästa del. Regnbåge (c, svart) en gång, in i lucka 24. Rosa sången har `a-f3a1bb-h` (rosa, skild från grönt före), Musen `a-4fae4a`, Kaninen bygger torn `a-3b8fe0-h`, så riktningen växlar hela vägen. Bara befintliga filer i `verktyg/kritovergang/bilder/`.

## Kvalitet
−14,5 LUFS efter begränsare (mål −14), peak −1,5 dBFS. Svart bara i slutet. Frysta bilder över 3 s är gissa- och pusselpauser och kortintrot. Den tidigare versionen med pussel-jul ligger kvar som `jul-mix/jul-mix-forra.mp4`.

## Öppna frågor
- Sångerna har 2–3 s svart med musiksvans (Bruna och Blinka) i slutet, som i mix 6/8; ska kritirisen bort?
- Klipp i lucka 2 och 4 kan se lite annorlunda ut än resten (ur lucka-mp4, ej om-renderat).
- Inte uppladdat, inte incheckat.
