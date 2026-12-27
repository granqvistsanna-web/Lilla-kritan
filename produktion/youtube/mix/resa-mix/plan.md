# Resa med bussen: mixen av Kritans resa (godkänd av Sanna 2026-12-23, *"Approve the plan"*)

**Sannas önskemål 23/12:** *"plan mix with 1 intro lilla kritan and outro and keep all inro with bus per video. in between use puzzles and gissa ljudet on theme x2"*.

Tolkat så här: ett Lilla Kritan-intro först och ett outro sist, varje resa behåller sitt bussintro (planeten), och i varje mellanrum kommer **två pussel, två Gissa ljudet och en Gissa teckningen**. Pusslen och ljuden är på temat från resan som just var. 26:33.

## Ordningen (byggd 2026-12-25, 26:33)

Sanna godkände 107 och 108 och bygget 25/12 (*"Ja, bygg mixen"*). Samma dag: *"add gissa teckning, gissa ljud eller pussel in between"*. En Gissa teckningen ligger därför mitt i varje mellanrum, och de godkända spelen är kvar.

| Börjar | Del |
|---|---|
| 0:00 | Intro Lilla Kritan, "Resa med bussen", lila |
| 0:08 | **Bussen till bondgården** (108) |
| 5:10 | pussel hunden, ljudet hästen, teckningen blomman, pussel katten, ljudet ankan |
| 7:46 | **Bussen till savannen** (104) |
| 12:02 | pussel noshörningen, ljudet ormen, teckningen flygplanet, pussel strutsen, ljudet flodhästen |
| 14:40 | **Bussen till Nordpolen** (106) |
| 19:14 | pussel kälken, ljudet båten, teckningen snögubben, pussel vanten, ljudet valrossen |
| 21:52 | **Bussen till djungeln** (107), hela filmen med resans prenumerera-kort |

Teckningarna är inget som ritas eller syns i resorna. Deras egen musik är borttagen (`render.mjs --bara-ljud --utan-musik`).

**Bygga om:** `spel.sh` (mellanrummen och öppningen av 108), sedan `../scenmix.sh resa-mix`, båda genom `verktyg/rendera-plats.sh`. Byggs en resa om: mät om klippunkten nedan och ändra i `delar.sh`.

**Slutet:** 107 spelas hel och slutar med resans prenumerera-kort (6,7 s). Det är mixens outro. Den tidigare raden *Outro ca 0:07* är borta: Sanna sa 22/12 att outrot är prenumerera-kortet, och två kort efter varandra blir en upprepning.

## Varför så

- **Bondgården först:** barnet känner igen djuren, och allt i första mellanrummet finns redan.
- **Djungeln sist:** papegojan som tutar som bussen är seriens roligaste slut. Då behövs inga djungelspel.
- **Spelen avslöjar inget:** inget av djuren i spelen är med i någon av de fyra resorna. Därför är inte apan, papegojan, elefanten eller lejonet med, fast de står i listan för Gissa ljudet: savannen. Traktorn är också borta, den kör på fältet i 108.
- **Pussel och ljud varannan gång**, så att det blir omväxling i mellanrummet.
- **Nordpolen:** renen hör till tundran och togs bort ur 106. Därför valrossen.

## Så klipps den

- Resorna börjar med sitt eget bussintro. De tre första slutar på gruppbilden, precis före klippet till nallens närbild:

| Resa | Fil | *Hej då, …!* slutar | Klippet till nallen | Mixen klipper |
|---|---|---|---|---|
| 108 | `avsnitt/108-bussen-till-bondgarden/film/avsnitt-108-forhandsvisning.mp4` | 300,0 | 302,03 | **301,8** (302,2 i `kallor/108-oppnad.mp4`, som är 0,4 s längre) |
| 104 | `produktion/kritans-resa/nalle-flow/film/avsnitt-104-flow-nalle.mp4` | 253,9 | 256,07 | **255,9** |
| 106 | `avsnitt/106-bussen-till-isen/film/avsnitt-106-forhandsvisning.mp4` | 272,3 | 274,23 | **274,0** |

  Kritövergången täcker de sista 0,9 s, så platsens hejdå hörs och syns helt. Använd inte `avsnitt/104-…/film/avsnitt-104.mp4`, det är den gamla versionen med 3D-nallen.
- *"Och hej då, nallen! Vi ses!"* sägs bara i sista resan. I de tre första slutar delen efter hejdå till platsen (*"Hej då, savannen!"*).
- Kritövergång (`verktyg/kritovergang/`) mellan resa och spel. Inget svep mellan spelen i samma mellanrum.
- Ett musikspår (`gissa-glad-plockig`) under hela mellanrummet, startat en gång per mellanrum (som `gissa-ljudet-v2/musik.py`). Resorna behåller savannens melodi.
- Varje pussel öppnar med sin egen replik (`RESA` i `pussel-prov.py`), så att inget sägs likadant två gånger.
- Motorn är `../scenmix.sh` med en `delar.sh`, som i God natt-mixen. Fältet *bilden slutar* tar klippunkterna ovan.
- Resorna tas ur slutfilmerna, så mixen byggs när alla fyra är godkända.

## Utkast 2 (2026-12-27)

`resa-mix-utkast-2.mp4`, 26:33, samma längd och klipptider som den uppladdade. Tre rättningar, resten av bilden och ljudet är som förut:

- **Jublet i alla sex pusslen** (5:47, 7:16, 12:39, 14:08, 19:51, 21:22). Sanna: *"yaaay is a bit clipped on puzzle videos"*. Varje pusselfilm slutar 1,2 s in i jublet, så det höggs av. `spel.sh` lägger nu resten (`pussel-prov.py pussel-resa-N --svans`) över nästa klipps tysta början.
- **Savannen** (9:32, 9:49, 12:01): zebrans hej då och nallens "Jaa", ur `avsnitt-104-qa.mp4` (`delar.sh`).
- **Valrossen** i Gissa ljudet (21:22–21:52): ansiktet, ur `gissa-ljudet-v2/klipp/valross.mp4`.

`yaaay-fore-efter.mp4` är provet. **Godkänt av Sanna 2026-12-27** (*"good"*). `resa-mix.mp4` och `kallor/` är orörda. Byggs mixen om: kör `spel.sh` först, `kallor/spel-*.mp4` saknar rättningarna.

## Utkast 3 (2026-12-27)

`resa-mix-utkast-3.mp4`, 26:33: utkast 2 med den rättade 108 (`avsnitt-108-qa.mp4`, Sanna: *"108 är godkänd"*). Samma längd, klippunkt (301,8) och kapiteltider. Bara 0:08–5:10 är ändrat, bildpaketen efter 5:10 är identiska med utkast 2. `spel.sh` tar nu 108 ur `-qa`-filmen.

Uppladdad 27/12 och schemalagd 3 februari kl. 12:00: https://youtu.be/ejnt8f_s4VE.

## Utkast 4 (2026-12-27), det som ligger på YouTube

`resa-mix-utkast-4.mp4`, 26:33 (47 805 rutor): utkast 3 med bilden ur de rättade 104, 106 och 107 (`avsnitt-NNN-ogon.mp4`): nallens mjukare ögon i vändningarna och ingen dubbel nalle. Ljudet är kopierat orört ur utkast 3, längd och kapitel är desamma. Resans ruta 0 ligger på mixens ruta 14003 (104), 26407 (106) och 39374 (107). Resornas första 33 rutor och slutet efter ruta 7650 (104), 8193 (106) och 8430 (107) är kvar ur utkast 3, för där ligger kritövergångarna.

https://youtu.be/ClEwED6OHsQ

## Kvar

Mixen är **godkänd av Sanna 2026-12-25**.

Uppladdad och schemalagd 2026-12-25, bytt mot utkast 3 2026-12-27.

**Klar.** Utkast 4 ligger ute sedan 27/12 kl. 12:45, på Sannas ord (*"mix kan sättas live när den är klar"*).

## YouTube

- **Titel och text:** [`youtube.md`](youtube.md).
- **Miniatyr:** `thumbnail/miniatyr-strimma.png`, ny 25/12: fyra platser med var sitt djur, nallen i bussfönstret i mitten och etiketten *Djur och platser* (Sannas förslag). Byggs med `thumbnail/hjalte.py` och `node verktyg/miniatyr-render.mjs resa-mix`.
- Ljudkrediterna (*Underwater Blub by Department64* och *Cotton Thud by rainial.co*, CC BY 4.0) måste stå i mixens beskrivning.
- **Datum (bestämt av Sanna 2026-12-25), alla kl. 12:00:** 106 den 22 januari, 107 den 26 januari, 108 den 30 januari, mixen den 3 februari 2027. Länkarna står i varje `youtube.md`.
