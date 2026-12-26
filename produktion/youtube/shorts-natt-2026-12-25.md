# Shorts, natten 25–26 december 2026

Sanna 2026-12-25: *"plan shorts to make. try make high quality shorts and reduce use of blurred top and bottom"*, *"we will render them night time"*. Fortsätter på [`shorts-plan-helskarm.md`](shorts-plan-helskarm.md). **Godkänd av Sanna 2026-12-25 (*"Yes, start 22:00"*). Inget är renderat än.**

**14 shorts, ingen suddig ruta.** Allt ritas stående, 1080×1920. Ingen ny röst, inga nya bilder, inga nya ljud och inga krediter.

## Vad siffrorna säger (svenska shorts före 20 dec)

| Sort | Antal | Median visningar | Bäst |
|---|---|---|---|
| Busiga kritan (ABC) | 5 | 64 | 104 |
| Gissa teckningen | 29 | 47 | 137 |
| Vem är det? (ABC) | 5 | 35 | 61 |
| Övriga klipp ur avsnitt | 108 | 14 | 178 |

Bäst av alla är *En jättestor tandborste!* (178). *Räven har blå tunga!* fick 86. Klippen som sticker ut har **en tokig sak som syns direkt**. Siffrorna är små, så det är en riktning, inget bevis.

## A. Först: nio som är suddiga i dag

Samma klipp, ljud och undertexter, ny stående bild. Kamerans sikte (`SIKTE`) finns redan i alla fyra scenerna sedan 23/12, men ingen är renderad eller granskad.

| Ordning | Short | Längd | Ledig dag 17:00 |
|---|---|---|---|
| 1 | 075-1 röd lada | 23,5 s | 31 dec |
| 2 | 076-1 kattungar | 35,0 s | 2 jan |
| 3 | 078-1 dropp, dropp | 38,1 s | 4 jan |
| 4 | 077-1 skålen är tom | 37,7 s | 5 jan |
| 5 | 075-2 vem säger mu | 21,4 s | 7 jan |
| 6 | 078-2 ett löv som går | 33,7 s | 9 jan |
| 7 | 076-2 hunden | 26,3 s | 12 jan |
| 8 | 077-2 kon vill äta först | 37,0 s | 14 jan |
| 9 | 075-3 vem säger nöff | 21,5 s | 16 jan |

`python3 avsnitt/gor-shorts-ur-srt.py NNN [nr] --staende boken` (tar själv en plats i renderkön). Ljudet tas ur `film/avsnitt-NNN.mp4`, som ligger i iCloud: kontrollera att filerna är hämtade före start.

## B. Slutrendering: älgen och rutschkanan

Förhandsvisningen är godkänd 23/12 (*"Render final"*), bara slutfilen saknas (28,5 s): `bash verktyg/rendera-plats.sh node produktion/youtube/shorts/algen-rutschkana/render.mjs`.

## C. Fyra nya, komponerade för den höga bilden

Förhandsvisningar, till *Att granska*. Kroken syns i första bilden, ingen titel, och slutet leder tillbaka till början.

| # | Short | Ur | Så används höjden | Längd |
|---|---|---|---|---|
| 10 | **Åsnan äter det gamla höet!** 🫏 | 090, 1:10,1–1:32,4 | Leoparden med gaffeln nere, åsnans huvud i fönstret ovanför. Den tokiga saken händer bakom leopardens rygg | 22 s |
| 11 | **Vad gör älgen? Gungar!** | 109, rad 22–25 | Hela gungställningen fyller höjden. Kameran står still, älgen gungar mot oss och bort, sedan närmare när den gungar högt | ca 22 s |
| 12 | **Gungar kaninen? Nej!** 🐰 | 109, rad 26–33 | Kaninen stor i sandlådan, sanden flyger uppåt i det tomma papperet. Felgissningen är skämtet. Älgen kommer in och gräver med | ca 27 s |
| 13 | **God natt, älgen** 🌙 | 109, rad 39–48 | Älgen gäspar stort i helbild, sedan närmare på kudden. Kvällsshort 19:00 | ca 30 s |

- **10** är three.js: lägg in `sikte` i 090:s `kamera(…)` (verkar bara i `?short`) och raden `'090': [(1, 'asnan-ater-det-gamla-hoet', 70.1, 92.4)]` i `gor-shorts-ur-srt.py`. 090 saknar `.sv.srt`, den görs ur `rader.json` som för 075–077.
- **11–13** görs i fframes ur 109:s crate: ett stående läge med egen kamera. Rörelserna och 16:9-filmen rörs inte. Bakgrunden är benvitt papper med mjuka skuggor, som i rutschkanan. Klistermärkena är inte med.
- **Datum:** 10 kan gå ut från 18 jan (090 är publik 10 jan). B och 11–13 väntar tills Sanna godkänt 109, som inte har något datum.

## Kvalitetskrav

1. **Innan något renderas helt:** stillbilder i telefonstorlek, minst en per kamerautsnitt. Rätta siktet först.
2. Figuren fyller minst halva bredden i halvnära och närbild. Ansiktet ligger ovanför mitten, och inget viktigt ligger i nedersta fjärdedelen eller längs högerkanten (YouTubes knappar).
3. Inga kapade huvuden, inga halva figurer och inga tomma bilder. Bokens kant och skrivbordet får inte synas som ett tomt band uppe eller nere.
4. Raka klipp eller lugna glid. När kameran byter mål hinner figuren vara kvar i bild.
5. En short som inte klarar kraven **görs inte suddig**: den lämnas och skrivs upp med orsaken.
6. Efter rendering: `bash verktyg/qa-film.sh`, täta bilder (6 per sekund) runt grepp och tuggor, och ljudet jämfört med filmen.

## Körordning från 22:00

1. Kontrollera kön. Språkrenderingen 067-pl och 089-provet är redan planerade 22:00. Shortsen tar **en** av två platser.
2. Stillbilder för A och 10, rätta siktena.
3. Rendera A i ordningen ovan, 31 dec först. 274 s film, ca 1 h 20 min om farten är den som `format/fframes.md` anger för three.js (50–60 min för 3:17), längre om datorn är upptagen.
4. B, sedan 10.
5. 11–13: stående läge, stillbilder, rendering. De ligger sist, så att natten kan sluta här utan att något med datum saknas.
6. Allt under *Att granska*, med en rad per short på morgonen: klar, rättad eller lämnad.

Inget laddas upp på YouTube.

## Nästa natt

- **104 giraffen, lejonet, zebran, elefanten:** *"Vem är det där?"* är en bra krok, men bilden är byggd i lager för 16:9 och behöver ett eget stående upplägg.
- **099 ägget kläcks** och **103 kaninen hoppar:** 103 är gjord i fframes, där bokens bildmått är fast 1920×1080. Ett stående läge i den delade craten `kritan` låser upp 103 och de nya bokfilmerna, men det är ett eget arbete.
- **Busiga kritan** har bäst median. De nya ABC-filmerna har ett nytt fel per bokstav och kan bli helskärmsshorts när de är godkända.

## Läget efter natten (26 december kl. 00:35)

Nio av fjorton ligger under *Att granska*. Fem är lämnade: en figur är kapad i kanten. Kameran är rättad i koden och provad med stillbilder, men de är **inte renderade om**, för datorn var överbelastad (belastning 230–270 på 10 kärnor). Filerna i `shorts/` för de fem är alltså den felaktiga versionen. Ladda inte upp dem.

| Short | Läge | Vad |
|---|---|---|
| 075-1 röd lada | klar | |
| 075-2 vem säger mu | klar | omrenderad 26/12 01.05, svansen syns helt |
| 075-3 vem säger nöff | rättad, klar | grisen och leoparden hela före klippet vid 16 s |
| 076-1 kattungar | klar | |
| 076-2 hunden | klar | omrenderad 26/12 01.43, leoparden hel; korgen ligger mot vänsterkanten 13–18 s |
| 077-1 skålen är tom | klar | |
| 077-2 kon vill äta först | klar | |
| 078-1 dropp, dropp | klar | omrenderad 26/12, figurerna hela i bild |
| 078-2 ett löv som går | klar | |
| Älgen och rutschkanan | klar | slutrendering |
| 090-1 åsnan äter det gamla höet | klar | omrenderad 26/12, figurerna hela i bild |
| 109-1 gungar | klar | |
| 109-2 gungar kaninen? Nej! | klar | omrenderad 26/12 00.50, tassen och älgen syns helt |
| 109-3 god natt, älgen | klar | |

**Kvar:** rendera om de fem när datorn är ledig, en i taget: ca 8–14 min var för de fyra ur boken, under en minut för 109-2. `python3 avsnitt/gor-shorts-ur-srt.py 075 2 --staende boken`, sedan `078 1`, `090 1` och `076 2`. 109-2 behöver också ljudnivån satt till −14 LUFS efter renderingen. Titta på sekunderna i tabellen och lägg sedan upp dem under *Att granska*.
