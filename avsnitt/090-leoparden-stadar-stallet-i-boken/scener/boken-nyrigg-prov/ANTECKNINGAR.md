# Prov: leopardens nya rigg i boken (090), 2026-12-26

**Beslut (Sanna 2026-12-26): 090 behåller den gamla riggen.** Inget byte och ingen ny uppladdning.

Bara ett prov. `scener/boken/` och filmen är orörda. Klippet är `nyrigg-prov.mp4` (gammal till vänster, ny till höger): hon kliver av traktorn och går (39,3–44,3 s), och skopar med grepen (65,5–70,1 s).

## Så är provet byggt
- `boken.js`: `?gammal` ger gamla riggen, annars den nya. Allt nytt ligger bakom `NYR`.
- Riggen är den delade `verktyg/rigg-nystil.js` med `{ bok: true }`. `rigg-nystil-bok.js` är den första kopian, som klippet gjordes med, och används inte längre.
- `prov.mjs bilder` ger stillbilder, `prov.mjs film a-b` ger filmbitar (`BARA=ny` tar bara den nya), `ihop.py` lägger ihop klippet.

## Det den delade riggen behövde för att fungera i boken
**Infört i `verktyg/rigg-nystil.js` 2026-12-26 (Sanna).** I en bok: `await v2riggNy('leoparden-lova', { bok: true })`, och vänta på `figur.klar` innan första bilden. Punkt 1 och 2 gäller bara med `bok: true`, punkt 3 finns alltid. Utan `bok` ger alla 41 figurer exakt samma SVG som före ändringen.

Boken gör om figuren till en bild varje ruta. Därför:
1. Ledbanden delar en bild genom `<use>`. Annars bäddas varje bild in en gång per band, hundratals MB per ruta.
2. Den mjuka svansen läggs ut som `<image>`. Annars försvinner den, för canvas följer inte med.
3. `ledVrid` och `ledPunkt` exporteras, så att handleden kan vridas mot ett skaft.

## Kläderna
Hängslebyxorna är ett eget lager som inte känner till knäna. Byxbenen är därför kopior av riggens ben med samma knäband. Byxbenet följer bara med en femtedel när foten lyfts, annars blir benet bart.

## Armarna i gången
Riggens gång lägger ena armen framför magen, i ett byte på en ruta. Det syntes som ett hopp vid start och stopp. I provet tonar framarmen in medan den bakre ligger kvar.

## Ett byte i hela 090
- Justeras: gången med grepen (rad 27, från 143,0 s) använder inte riggens gång, så knäna böjs efter benets sida och inte efter färdriktningen. Alla grepp och landningar ska ses igenom i 6 bilder/s.
- Leoparden är borta bara i 0–22,4, 95,9–103,3, 122,6–127,7 och 148,7–154,6 s, och nästan hela 22,4–38,9 s. Så gott som hela scenen renderas om, lämpligen i molnet. Sedan `satt-ihop`, QA och ny uppladdning före 10 januari 12:00.

## Inte gjort
- 3D-kontrollen (`--kontroll`) är inte körd på provet.
- Den gamla sidan i klippet är renderad ur provkopian med `?gammal`, inte jämförd med den publicerade filmen.

## Kvar att rendera (renderpaus 2026-12-26)
Ett jobb, 22 stillbilder, ca 1 minut: provscenen med den delade riggen. Kör från repots rot när Sanna säger till:

`BARA=ny bash verktyg/rendera-plats.sh node avsnitt/090-leoparden-stadar-stallet-i-boken/scener/boken-nyrigg-prov/prov.mjs bilder`

Jämför `stills/ny-*.jpg` med de gamla i `stills/fore-delad/`. Riggen är redan incheckad och pushad i samlingscommiten 1fcd5a546 (inte av den här sessionen), före det här provet. Stämmer bilderna är inget kvar att göra, annars rättas riggen. Ruta 0–8 kan skilja lite vid armen, för armbytet i gången tonades efter att de gamla bilderna gjordes.
