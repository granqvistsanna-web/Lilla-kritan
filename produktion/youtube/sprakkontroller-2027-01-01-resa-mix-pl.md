# Språkkontroll 1 januari 2027: polska resa-mixen, Wycieczka z misiem

**Ingen människa har lyssnat på filmen, och ingen med polska som modersmål.** Allt nedan är kollat av maskin (whisper, rutkontroll, ljudmätning) och av en Claude-subagent som inte sett arbetet. Det finns ingen kalibrerad uttalskontroll för polska i repot: betoning och brytning är inte kontrollerade.

| Kort | Film | Längd | LUFS | Egna kontroller | Extrakontroll | Status |
|---|---|---|---|---|---|---|
| `resa-mix-pl` | `produktion/youtube/mix/autobusem-mix-pl/autobusem-mix-pl.mp4` | 1601,0 s (26:41) | −14,6 (resorna) och −15,4 till −15,8 (spelen) | alla 57 nya repliker på plats och hörda som i manus, sju skarvar rena, slutar med Subskrybuj-kortet | inga flaggor | klar |

Filmen har inget kort på feedbacksidan: Sanna bad om uppladdningen direkt och granskar inte polska.

## QA-passet (`qa-film.sh`)

−14,7 LUFS, topp −2,2 dBFS, ingen tystnad över 3 s, ingen röst tvärt avklippt vid de 57 klippen. Tre saker flaggade, alla som i den svenska mixen:

- **Svart 26:33,6–26:34,5 och sista 0,4 s:** irisen före Subskrybuj-kortet och irisen som stänger filmen, som i 107 för sig.
- **Stilla bild 3,3–3,5 s vid 6:40, 13:33 och 20:49:** den tomma pusselbrädan medan frågan sägs ("Jeszcze jedne puzzle? … Tak!"). Den svenska mixen har samma stilla bräda (3,1–3,6 s).
- **Line boil 20:14–20:16:** båten i Gissa ljudet, samma bildkod som det svenska klippet.

## Vad som är nytt i mixen

- 57 repliker med Julia (`3U1eLgixPqHuRDH10Wyb`, eleven_v4), tre tagningar i `produktion/ljud-original/roster/` (`pussel-pl/resa-julia-1.mp3`, `gissa-pl/resa-ljud-julia-1.mp3`, `gissa-pl/resa-teckning-julia-1.mp3`). Manus med svensk betydelse: `mix/autobusem-mix-pl/rost.txt`. Sanna sa ja till manuset 1/1 (*"Yes, record"*).
- Sex polska pussel (`pussel/pussel-resa-N-pl.mp4`), sex polska Gissa ljudet-klipp (`mix/gissa-ljudet-v2/klipp/<sak>-pl.mp4`) och blomman och flygplanet på polska.
- Introkortet *Wycieczka z misiem* (kort intro, 5,5 s). Titeln speglar *Resa med nallen* och är ett förslag som Sanna inte har godkänt.

## Rättat på vägen

- **Kattens ljud:** kattpusslet fick `mjau-gullig-1`, som säger "Hej, miau!". `pussel-prov.py` hoppar nu över de fyra ordiga kattljuden (`ORDIGA`), så nya pussel får ett rent mjau. Svenska och engelska pussel som redan är renderade är inte ändrade.
- **Röstnivå:** de nya Gissa-rösterna låg upp till 6 dB under de tidigare polska. De 22 filerna är jämnade till −17,5 dB i talet, som de tidigare, och klippen renderade om.
- **Svansen på ą i miniatyrens gula etikett** hamnade uppe vid tidscirkeln. Rättat i `verktyg/miniatyr.js` (`larEtikett`), gäller alla språk med ą eller ę i etiketten.
- **Taggen `miś`** byttes mot `bajka o misiu` (kanalens regel mot ensamma djurord).

## Prövat och friat

- Whisper hörde först *Wąchiki*, *Węż* och *Swishish?* i de delade filerna. Med lite tystnad framför hördes *Wąsiki*, *Wąż* och *Słyszysz?* rätt, och Macens polska röst (Zosia) hördes fel på samma sätt i två av dem.
- *Dwie płozy* mitt i båtklippet (20:11) och *Dziękuję* i slutet är whispers egna påhitt över ljud utan tal. Båtklippet hördes rätt när det skrevs ut för sig.
- I resorna: *stuk siana*, *jelistki* och *Kralodowa* är felhörningar av *stóg siana*, *je listki* och *kra lodowa*.

## Kan inte avgöras utan en polsktalande

- **"Hipopotam chrząka grubym głosem."** (Flodhästen grymtar med grov röst.) *Chrząka* för först tanken till en gris men är ett vanligt ord för flodhästens grymtande. Båda granskarna säger behåll. Annars: *Hipopotam mruczy grubym głosem*, som ligger närmare valrossens *pomrukuje*.
- **Miniatyrens etikett "Zwierzątka i miejsca"** (Djur och platser, som den svenska) är rätt men lite platt. *Zwierzątka i zgadywanki* (djur och gissningar) är ett livligare alternativ.
- **Titeln "Wycieczka z misiem"** (Utflykt med nallen) bedöms som naturlig. Pluralen *Wycieczki z misiem* vore lite mer exakt för fyra resor.

## Smakanmärkningar från extrakontrollen, inte åtgärdade

- I introkortet går hela titeln att läsa i ungefär 0,4 s innan det lila svepet kommer. Det är det korta introts vanliga tider, samma i alla polska och tyska filmer med kort intro.
- Vid "Paski." (Ränder, 6:49) visar pusselbiten mest ljust bröst och tassar. Samma ordning som i det svenska pusslet.
- "Ciekawe, co to będzie?" borde sluta med punkt i manus. Inspelningen låter rätt.
