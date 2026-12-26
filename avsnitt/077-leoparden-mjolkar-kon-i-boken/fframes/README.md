# 077 uppspelad i fframes (prov 2026-12-26)

Provet: kan en färdig three.js-bok renderas snabbare i Rust utan att skrivas om? `scener/boken/` är orörd och bestämmer allt.
Webbläsaren räknar varje bildrutas läge (figurer, kamera, ljus, bilder) utan att rita, och Rust ritar dem. Det går alltså emot
principen i `produktion/fframes-utrullning-plan.md` att scener skrivs direkt i Rust: det här är för böcker som redan finns i three.js.

1. Lägen: `bash verktyg/rendera-plats.sh node produktion/fframes-bok/exportera-lagen.mjs avsnitt/077-leoparden-mjolkar-kon-i-boken/scener/boken avsnitt/077-leoparden-mjolkar-kon-i-boken/fframes/data`
   (`--fraga en` för engelska). Görs om när scenen ändras. Rust behöver inte byggas om.
2. Film (i den här mappen): `cargo build --release`, sedan `bash ../../../verktyg/rendera-plats.sh bash film.sh`.
3. Jämför: `bash prov.sh 60,126,150` tar samma rutor ur three.js och Rust, `python3 jamfor.py` ger fel per ruta och `prov/ark-N.jpg`.

Lärt mot three.js:
- Skuggans `bias` 1,5 (som i `kritan::varld`) lät ytorna skugga sig själva: ca 20 % av solen borta. Här 12, med `softness` 4.
- fframes Standard har alltid en svag glans (three.js Lambert har ingen): ett ljust dis, bort med negativ glöd 0,008.
- `renderOrder` finns inte: skuggorna på marken får en lös punkt mot kameran så att de sorteras sist.
- Scenen minns förra bildrutan (figurens skådespel). Jämför med rutor i följd, en ensam ruta kan skilja några px (203 s).
- Skia hoppar över en figur i en bildruta om dess shader tar över 1 s att kompilera (överlastad dator). Inget faller, bara loggen säger det. `film.sh`
  värmer först och underkänner filmen vid felet. Gäller troligen alla fframes-filmer på Metal.

## Kvar att rendera (renderpaus 2026-12-26, vänta på Sannas klartecken)

Ett enda köjobb, från repots rot: `bash verktyg/rendera-plats.sh bash avsnitt/077-leoparden-mjolkar-kon-i-boken/fframes/film.sh`
(export och film med tider, stoppar vid shaderfel). Nytt i scenen: närbilden på mjölkningen (2:00–2:04) och hela leoparden vid "Hej då, hinken!" (4:00–4:02).
Sedan utan kö: `verktyg/qa-film.sh` och `verktyg/qa-blixt.py` (röd ruta 4:02,8 i gamla filmen), täta bilder runt rörelserna, jämför tiden med three.js (50–60 min).
Inte gjort: prenumerera-kortet och bokmusiken (`film/satt-ihop.sh`), de andra språken (samma scenfil, får båda bilderna vid nästa rendering).
