# Översättningsplan: Kritans resa

**Förslag 29 dec 2026, inte beslutat.** Inget är skrivet, inspelat eller renderat. Status är läst ur `videos.json` (grenen `data`) 29 dec. Bara resor som är godkända på svenska är med.

## Läget

| Resa | Svenska | Engelska | Tyska | Polska |
|---|---|---|---|---|
| 104 Savannen | schemalagd | schemalagd 14/1 | klar | klar |
| 106 Nordpolen | schemalagd | **väntar på Sannas granskning** | klar | klar |
| 107 Djungeln | schemalagd 26/1 | granska (29/12) | färdig, extrakontrollerad (29/12) | färdig, extrakontrollerad (29/12) |
| 108 Bondgården | schemalagd 30/1, rättad film klar | saknas | färdig, extrakontrollerad (30/12) | färdig, extrakontrollerad (30/12) |
| 128 Berlin | godkänd 29/12 | saknas | färdig, extrakontrollerad (30/12) | färdig, extrakontrollerad (30/12) |
| 130 Washington | godkänd 29/12 | saknas | färdig, extrakontrollerad (30/12) | färdig, extrakontrollerad (30/12) |

Kvar att göra: **fyra resor på tre språk, tolv filmer.**

Under granskning på svenska, översätts inte än: 110, 120, 122, 123, 124, 126, 127, 129, 131, 132, 134, 135, 136 och 137. Inte klara: 111, 119, 138, 139 och 140.

## Ordning

| Steg | Resa | Svenska tecken | Varför här | Arbete utöver manus och röst |
|---|---|---|---|---|
| 1 | 107 Djungeln | 1 673 | mest lik 106, miniatyr finns, blir provet för den gemensamma koden | nallen ritas direkt i fframes i stället för i Python |
| 2 | 108 Bondgården | 2 044 | bondgårdsdjur, miniatyr finns | eget program (`gard/`) som saknar språktider och nallen i samma rendering |
| 3 | 130 Washington | 1 889 | USA är engelska kanalens publik | miniatyr och YouTube-text saknas även på svenska |
| 4 | 128 Berlin | 1 771 | störst värde på tyska | samma som 130 |

I varje steg: engelskan först, sedan tyskan och polskan på samma kod. 130 och 128 kan byta plats.

**Röst:** 7 377 svenska tecken. Med samma förhållande som i 106 blir det ca 23 000 tecken för alla tolv, ca 29 000 med en fjärdedel omtagningar (uppskattning).

**Rendering:** hela 104 på engelska tog 14,5 minuter 24/12. Tolv filmer blir då ca 3 timmar maskintid, om de andra resorna går lika fort. Dagtid, genom `rendera-plats.sh`.

## Koden, en gång

`bygg-en.sh` och `en-karta.mjs` klarar bara 104 och 106: mappar, dellistor och kamerafiler står inskrivna. Gör det här före första inspelningen, så att resten bara blir nya rader:

1. `en-karta.mjs`: läs resans mapp, delar och kamerafiler ur en tabell. Malins tider ur resans egen ljudlista.
2. `bygg-en.sh`: samma tabell. Alltid `NALLE=fframes` och `EN_KONTEXT=1`.
3. `nalle-tabell.py` och `ljud/bygg-gard.py`: språktiderna för fler resor än 106. `bygg-gard.py` läser i dag alltid `karta-is.json`.
4. Mjukare ögon: kontrollera att de slås på i språkversionerna. De saknades först i 106.
5. **Prov:** kör 104 eller 106 genom den nya koden och jämför med den färdiga filmen. Kör sedan 107 med de svenska längderna och jämför med den svenska filmen.

Bygg bara med `bygg-resor.sh`. Programmet för 128 är 1 935 MB och gränsen är 1 950, så inga nya bilder läggs in för språken.

## Per film

1. **Manus** ur raderna som hörs i den godkända filmen (ljudlistan), inte ur alla `rost-*.txt`. 108 rad 37 används till exempel inte.
   - Engelska efter `kanal-en/engelska-manus.md`, med samma fasta fraser som 104 och 106.
   - Tyska med `tysk-putsning` och listan *Ord som Mama säger fel*. Polska efter `kanal-pl/ordlista.md` och fristående granskning.
2. **Sannas ja** till manuset, med svensk betydelse per rad för tyska och polska. Ingen inspelning före det.
3. **Röst** i eleven_v4: Shanny, Mama, Julia. Hela tagningar, delade vid pauserna, avlyssnade med whisper.
4. **Tider** och bygge. Den svenska filmen rörs inte. Introts namnskylt byts, och kortet är `kort-resa-<språk>.mp4`.
5. **Kontroll:** `qa-film.sh`, rutkontroll, alla repliker på plats. Tyska: `tysk-ljudkoll`. Tyska och polska: extrakontroll av en ny Claude-subagent.
6. **Feedbacksidan:** engelska till `granska`. Tyska och polska som `pagar`, `klar` först när extrakontrollen är ren.
7. **Miniatyr och YouTube-text** med uppmätta kapitel och ljudkrediterna. Uppladdning på Sannas ord, efter den svenska premiären.

## Att lösa i manusen

- **107 och 108, härmningen:** *Nallen gungar med!*, *Nallen tuggar också!* och liknande syns i de godkända filmerna. Regeln mot härmning kom 27/12. Förslag: behåll raderna, eftersom bilden visar det, som i engelska 104. Lova inget "gör som nallen" i YouTube-texten.
- **107:** *Papegojan tutar som bussen!* och *jättesakta* styr bilden, så ordtiderna mäts.
- **128 på tyska:** *Berlin är en stor stad i Tyskland!* är skrivet för svenska barn. Skriv om för tyska barn, till exempel att Berlin är huvudstaden. Munken heter *Berliner* i stora delar av Tyskland men *Pfannkuchen* i Berlin: välj ett ord, *Krapfen* är ett tredje.
- **128 på engelska:** munken har sylt, alltså *a jelly donut*.
- **130 på engelska:** *en stor stad i USA* skrivs om för amerikanska barn, och platsen heter *Washington, D.C.*
- **130 på tyska:** pannkakan heter *Pfannkuchen*, samma ord som munken i Berlin. Välj orden till 128 och 130 tillsammans.

## Före 128 och 130

Förhandsvisningarna är i halv storlek. Den svenska slutrenderingen, miniatyren och YouTube-texten görs först, så att språkversionerna utgår från den färdiga filmen.

## Nästa omgångar

När Sanna godkänner en ny resa går den in sist i kön med samma steg. Skriv manus till två resor åt gången, så att hon granskar korta omgångar.

## Beslut som behövs

1. Ordningen: 107, 108, 130, 128.
2. Granskning av 106 på engelska. Hennes noter där gäller de fasta fraserna i alla följande resor.
3. Ja till inspelning, per manus.
