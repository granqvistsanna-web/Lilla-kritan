# Morgonrapport 25 december: språkarbetet

Skriven av huvudsessionen. **Läget kl. 23.30 den 24 december**, innan nattens köer gått klart. Rapporten fylls på när sessionerna lämnar sina slutrapporter; raden här ovanför säger alltid när den senast stämde.

Ingen med tyska eller polska som modersmål har hört eller läst något av det här. Extrakontrollen är en Claude till: den fångar fel, men kan inte gå i god för hur naturligt språket låter.

## Godkända filmer (klar)

Inga än. Ett tyskt eller polskt kort sätts till klar när filmen klarat sessionens egna kontroller och extrakontrollen utan flaggor (ditt besked 24/12: *"Yes, set klar"*).

## Kort på feedbacksidan just nu

| Språk | Status | Antal | Kort |
|---|---|---|---|
| Tyska | pågår | 7 | 022, 026, 027, 053, 059, 090, 091 |
| Polska | pågår | 15 | 022, 023, 029, 046, 052, 053, 054, 055, 056, 057, 059, 060, 090, 099, 103 |
| Engelska | att granska | 10 filmer + 2 mixar | 078, 080, 090, 091, 093, 098, 099, 103, 104, Dinoland 1, två Gissa ljudet-mixar |

Engelska granskar du själv. 078 och 098 på engelska klarade jämförelsen rad för rad (91 röstfiler, inget ord i fel fil).

## Flaggade filmer

Inga flaggor från extrakontrollen än, den körs i natt.

- **068 på polska** väntar på omtagning: fyra rader säger "krecik", som också är namnet på en känd tecknad mullvad. Du valde *"Yes, replace it"*. Manuset säger nu "kret", raderna (135 tecken) spelas in den 28 december och filmen renderas efter det.

## Val gjorda åt dig, inte sedda av dig

- **Titel som bara är ett förslag hindrar klar (28 december).** I körningen den 28:e står en tysk eller polsk film kvar som pågår om titeln i bild bara är ett förslag. Säg till om första förslaget ska räknas som beslutat.
- **Polska ordlistan:** mullvaden står nu som "kret / krecie", med en rad om att aldrig använda den andra formen. Det följer av ditt beslut om 068.
- **Sexton nya manusutkast i natt (tyska och polska)** till åtta avsnitt som finns på engelska men inte på tyska eller polska: 039 pulkan, 040 går och lägger sig, 041 badar varmt, 042 pottan, 043 matar fåglarna, 044 snögubben, 047 åker buss, 050 bygger torn. De är luckor ur julkalendern, som morgonens plan lämnade utanför som "julavsnitten". Utkasten sparas som `rost-utkast.txt` så att inget kan spelas in av misstag, och rader som nämner jul flaggas. **Om de ska göras alls är ditt beslut.** De tydliga julavsnitten (034, 035, 036, 045, 048, 051) är inte med.
- **Nattens order kom via managersessionen,** inte direkt från dig (*"get lots done, and dont stop for apporval as i will be sleeping"*). Jag har låtit den öka hur mycket som görs, inte vad som får göras: allt under Väntar på dig står kvar.

## Väntar på dig

- **Uppladdning till YouTube** av alla språkversioner. Inget är uppladdat, publicerat eller schemalagt.
- **Krediter:** ingen inspelning och inga omtagningar före den 28 december kl. 16.30, då den schemalagda körningen spelar in 16 filmer (appen öppen, datorn vaken och på stark laddare).
- **Titlar och serienamn** på engelska, tyska och polska för Kritans resa, Dinoland och 092. Miniatyrsessionens commit säger att titlarna på de 33 nya YouTube-texterna är godkända av dig; det har jag inte sett själv, och sessionen skriver i sin slutrapport med vilka ord.
- **Hjältebild till 092 och 098,** som saknar miniatyr på alla språk. Texter och data förbereds i natt, bilden görs inte utan dig.
- **Engelska 104:** ska den nya renderingen (utan trasiga bildrutor) ersätta den gamla på kortet `104-en`?
- **En commit som bara finns på datorn:** `24eb210f6`, en annan sessions arbete med 115 Älgens vecka. Den är inte pushad.
- **De svenska filmerna 100 och 108** väntar på din granskning innan de kan översättas.

## Vad som körs i natt

- **Språk A (äldre böcker, 21 filmer):** stillbilder, 3D-kontroll, molnrendering och klippning av de filmer som återstår, sedan extrakontrollen på alla, även de äldre korten som står som pågår. 068 på polska blir inte klar i natt.
- **Språk B (078, 090–103):** jämförelse rad för rad av alla tyska och polska röstfiler, 090 på polska, 093 på tyska och polska ur molnet, sedan extrakontrollen. Allt inför den 28:e görs färdigt så att dagen bara är inspelning.
- **Miniatyrer:** riktiga längder och kapiteltider när filmerna blir klara, texter och data till 092 och 098, engelska filmernas texter, och texter till filmerna som spelas in den 28:e.
- **Två agenter här:** de sexton manusutkasten ovan, med svensk betydelse per rad i `manus-granskning-2026-12-25-de.md` och `-pl.md`.

## Klart under kvällen

- **Tyska och polska miniatyrer:** 43 stycken (18 tyska, 25 polska) och YouTube-text till alla filmer, plus hjältebild och miniatyrer till 091. Arken: `miniatyrer-de-2026-12-24.jpg` och `miniatyrer-pl-2026-12-24.jpg`. På GitHub.
- **Dinoland 2–6 renderas snabbare:** 2–3,5 minuter per film i stället för cirka 6, med `LK_KODA=1` framför det vanliga kommandot. Av från början. Språkversionerna är inte provade med det.
- **Kritans resa i fframes:** cirka 14,5 minuter per film i stället för cirka 37.
- **Språk B:s ändringar** är incheckade och pushade (`5155a639a`).
