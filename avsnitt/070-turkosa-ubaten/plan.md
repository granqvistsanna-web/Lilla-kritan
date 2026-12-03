# 070 Turkosa sången – plan v2 (2026-12-02, utkast)

Form: `format/fargsang-v2.md` (receptet med Sannas beslut 30/11) och `format/fargsangernas-refranger.md`. Förlagor: 013 (refrängen och filerna), 007 v2 (klipprytmen och nallen som passagerare), 011 (frågeleken), 012 v3 (planens upplägg). Inget är byggt: ingen sång, inga plattor, inga scener. Proven i `prov/` är kod. **Formen godkänns först, sedan Suno, sedan bilden.**

## Kärnan på en rad

Alpackan kör den turkosa ubåten med nallen som passagerare. De dyker ner till ett tropiskt rev och letar turkost: en fisk och en manet. Vid stranden ramlar nallen i vattnet och elefanten sprutar tillbaka den med snabeln.

## Kroken: Blubb, blubb, blubb! Ner i havet!

**Sång v4 (2026-12-03):** `sang.m4a` är nu Sannas nya Suno-tagning "Turkåas i havet" (2:37,6), ordtider i `rader.txt` och `sang-v4/ord.json`. Ny text: fyra refränger ("Ner i havet …"), bubblorna fisk, korall, mussla, sten, dansen med en klappomgång. Scenerna spelas i v4-tid via `scener/varp.js`; refräng 3 är `scener/refrang3/` (kopia av refrang2). v3 i `sang-v3/`, v2 i `sang-v2/`. Tiderna nedan är v2/v3.

Sannas egen sång (2026-12-02, `sang.m4a`, ordtider i `rader.txt`). Refrängen: *Blubb, blubb, blubb! Ner i havet! Blubb, blubb, blubb! Simma med mig! Turkos, turkos, vilken härlig färg!* Före varje refräng räknar vi ner: *Håll i er! Tre, två, ett …* och ubåten dyker på "ett".

**Hur vi kom hit (Sanna 2026-12-02):** ubåten provades i turkost hav och försvann (`prov/jamfor.jpg`). Orange valdes och sedan turkos igen, med blått hav i stället (`prov/jamfor-turkos.jpg`). Grisen byttes mot alpackan, nallen v2 kom med (leopardgosedjuret provades och valdes bort), och sakerna blev sådant som är turkost i naturen i stället för snäcka och hink. Sedan gjorde Sanna sången själv, och planen följer den.

## Figurer, platser, saker

- **Figurer (3):**
  - **alpackan** (gräddvit, `alpackan-alma`) kör ubåten och sitter i det stora fönstret. **Riggen är 🧪 inte godkänd än** (2026-11-16). I provet har hon kortare öron, lite utåt (skala 0,68 × 0,62 och ±14° kring öronens vridpunkter), och små rundade tänder under leendet (Sanna: "better ears", "teeth a bit cuter"). För in det i riggen med `lk-figur` innan scenerna byggs.
  - **elefanten** (gråblå) på stranden, räddar nallen med snabeln.
  - **apan** (brun) på stranden, tredje dansaren i discot.
- **Passagerare (rekvisita):** **nallen v2** (`nalle/cut/nalle-v2-ljus-tunn.png`) i det lilla fönstret, med kodansiktet `nalleAnsikte()` ur `produktion/youtube/shorts/godnatt/nalle-v2.js`. Den blinkar, tittar och jublar (007:s nalle).
- **Platser (2):**
  - **Stranden:** varm sand, ljusblå himmel med varmt dis vid horisonten (Sanna 2026-12-02, i stället för aprikos), djupblått hav (`#4C7FD6` → `#1F3F93`).
  - **Revet** (under vattnet, refrängens och frågelekens plats): klart tropiskt blått (`#6BB4F5` → `#2D63C2`), ljusstrålar, ljus sandbotten, koraller i korallrosa, orange, gult och lila, sjögräs i limegrönt, små gula och orange fiskar. Inget turkost utom ubåten och de tre sakerna.
  - Discot är undantaget som i systersångerna.
- **Turkos (`#33CBBC`, buken `#1D9A8E`):** ubåten, papegojfisken, sjöstjärnan, maneten och bubblan på slutet.
- **Ubåten** (ny, utseendet i `prov/komposition.html`): rund och knubbig, ett stort runt fönster framtill och ett mindre bak, båda med gul ring och **plommon inuti** (`#8E4A6E`, så att den gräddvita alpackan och nallen syns; Sanna "colored bg in the ubåt", sedan "darker", plommon valt 2026-12-02), torn med periskop, gul rand och gul propeller, vit kant. Utan ansikte. Passagerarna syns genom fönstren också under vattnet.
- **Nya saker (gör vi tillsammans, inget skapas förrän du säger ja):** ubåten; **papegojfisken** (turkos, ansikte i kod, kan utgå från `fisk-orange-v2`); **sjöstjärnan** (blå-turkos, som på tropiska rev); **maneten** (genomskinligt turkos). Koraller, bubblor, vattenstrålen och sjögräset ritas i kod.

**Proven (`prov/komposition.html?v=ytan|halvt|under`):** under vattnet och i ytan syns ubåten och passagerarna tydligt. Halvt under skär ytan ansiktena, så det blir bara en kort övergång när ubåten dyker.

## Ritintrot

Kritan ritar **ubåten** (kontur i ett drag, sedan fönstren, tornet och propellern, `kritan-ritar.js`), som Lila 1/12 ("draw cykel in intro instead of tulip"). Malin: *"Titta!"* … *"En ubåt!"* Inget "Nu kör vi!". Sångens förspel börjar 4,5 s in i ritandet, och papperet öppnas i en cirkel runt ubåten mot stranden på sångtid 4,1. **Avsnittstid = sångtid + 13,2.** Papegojfisken kommer i stället första gången i vers 2, på sitt ord.

## Bilden, del för del (efter `rader.txt`)

| Tid | Del | Bild |
|---|---|---|
| 0:00–0:09.5 | Förspel | Stranden. Ubåten guppar in i ytan, alpackan i det stora fönstret, nallen i det lilla. Elefanten och apan på stranden |
| 0:09.5–0:25.7 | Vers 1 | *Titta på vår ubåt:* halvnära. *Vilken färg har den?* alpackan tittar på skrovet. *Den är turkos!* närbild skrovet. *Kom, nu åker vi:* propellern snurrar. *Är ni redo? Håll i er!* nallen håller sig i ringen. *Tre, två, ett:* ubåten sjunker lite för varje siffra (klistermärken 3-2-1) |
| 0:25.7–0:40.4 | Refräng 1 | *Blubb:* en bubbla per blubb ur periskopet. *Ner i havet:* den dyker, bubbelövergång till revet. *Simma med mig:* små gula fiskar simmar med. *Turkos, turkos:* närbild ubåten mot korallerna |
| 0:40.4–0:58.3 | Vers 2 (frågeleken) | *Vad är turkost? Titta här:* alpackan pekar ut. *En liten fisk:* papegojfisken simmar förbi fönstret. *Titta där:* nallen tittar upp. *En liten manet som guppar så:* maneten guppar i takt. Saken på ordet, närbild |
| 0:58.3–1:06.7 | *Ska vi dyka? Tre, två, ett* | Djupare ner, ljuset blir blåare |
| 1:06.7–1:21.2 | Refräng 2 | Samma handlingar, nya utsnitt, fisken och maneten simmar med |
| 1:21.2–1:36 | Mellanspel (missödet) | Ubåten poppar upp vid stranden, luckan öppnas, nallen kikar upp, trillar i och flyter iväg. Alpackan tittar efter, öronen sjunker. Elefanten sprutar: nallen far i en båge tillbaka ner i tornet. Alpackan jublar |
| 1:36–2:05.5 | Discot, två varv | Alpackan, elefanten, apan (nallen vid kanten). Varv 1, en dansare per rörelse: *simma med armarna, huka dig ner, hoppa upp, blås en bubbla.* Varv 2 alla: *snurra runt* (se nedan), *vicka på rumpan, hoppa upp, blås en bubbla* |
| 2:05.5–2:12.1 | *En gång till! Tre, två, ett* | Tillbaka i ubåten, den dyker |
| 2:12.1–2:29.3 | Sista refrängen | Revet, alla fiskar simmar med, största bilden |
| 2:29.3–2:37.2 | Samlingen | *En turkos fisk, en turkos manet, en turkos ubåt* som klistermärken (`klistermarken`) på sitt ord. *Nu åker vi upp:* ubåten stiger |
| 2:37.2–3:01.2 | Hejdå och slutet | Stranden, alla vinkar 0,25 s isär. *Blubb:* tre bubblor. Kritirisen runt alpackans ansikte på sista tonen, prenumerera-kortet, outrot |

**"Snurra runt"** krockar med regeln att figurer aldrig vänds runt. Beslut (Sanna 2026-12-02): dansarna hoppar runt i en liten cirkel på stället (ansiktet hela tiden framåt). Inga fiskar i discot (Sanna 2026-12-02: "remove fishes"). Ingen figur vänds.

**Missödet:** litet, synligt, ordlöst, i mellanspelet, löst av en kompis. **Resan:** stranden → revet → stranden, sista bilden hemma.

**Klipp:** 8–14 hårda klipp per minut inom platsen, kameran still i klippen. Bubbelövergång mellan ytan och revet. Ingen helbild längre än ca 5 s.

**Ljud i klippet:** vågsus vid stranden, bubbelljud under vattnet, plopp när ubåten kommer upp, elefanttrumpet och vattenstråle, alpackans läten där ingen sjunger. Sångens "blubb" får bubblor i bild, inga extra ljud ovanpå.

**Favoriter:** gosedjur (nallen), mun (blåsa bubbla).

## Mot receptet (Sannas sång)

| Regel | Sången |
|---|---|
| Högst ca 200 ord utan ekon | ca 160 |
| Sången högst ca 3:20, filmen högst ca 3:40 | 3:01, filmen ca 3:25 med ritintro och sångintro |
| Första refrängen inom 20 s | **25,7 s** (förspelet 9,5 s + vers 1). Sången klipps inte; täta bilder i vers 1 och nedräkningen bär fram till refrängen |
| Dans 20–30 s, två varv | ca 29 s, två varv med fyra rörelser |
| 4–6 saker, en per rad | fisk, manet, ubåten. **Sjöstjärnan sjungs inte**, så den är bara en sak på botten |
| Frågan med tyst takt och överraskning | finns inte i sången. Bubblan i dansen ("Blås en bubbla") får vara överraskningen: den blir turkos. Den blåses med en såpbubbelpinne ur en flaska, inte ur tomma intet (Sanna 2026-12-02) |
| Saken från ritintrot kommer tillbaka | papegojfisken (vers 2 och samlingen) |
| Inga sjungna ljudord | "Blubb" är Sannas text och sjungs. Bubblor i bild på varje blubb |
| Figurer snurrar inte | "Snurra runt" = hopp i en ring (Sanna 2026-12-02) |
| Missöde utan ord, kompis löser | nallen ramlar i, elefanten sprutar tillbaka den (mellanspelet 1:21–1:36) |
| Max 3 figurer, 2 platser | alpackan, elefanten, apan; stranden + revet (+ discot) |

## Ordning

1. ~~Formen~~ och ~~sången~~ (Sannas egen, 2026-12-02). Whisper → `rader.txt` ✔.
2. Alpackans rigg godkänns, med de nya öronen och tänderna.
3. Ubåten, papegojfisken och maneten tillsammans med Sanna; revet i lager (tom platta + korallark i Flow, ljus i kod).
4. ~~Storyboard~~ (`storyboard-v2/`, godkänd av Sanna 2026-12-02) ✔.
5. **Nästa: scenerna** (stranden i lager, ytan och dyket, revet, discot), sedan `--snabb`, QA, molnrendering.

## Öppet efter storyboarden (2026-12-02)

Storyboarden ligger i [`storyboard-v2/storyboard.md`](storyboard-v2/storyboard.md), skisserna i `storyboard-v2/skissark.jpg` (`node storyboard-v2/bygg.mjs`). 49 bilder i sången, 42 hårda klipp = 13,9 per minut, längsta helbild 5,2 s. **Avsnittstid = sångtid + 13,2**.

**Saknas för produktionen**
- **Stranden i lager:** tom platta (himmel, hav, sandudde till höger, ingen sol i turkost) + vågor och skum i kod, och vattnet framför ubåten som i `prov/komposition.html`. Samma uppdelning som revet. Skisserna har en platshållare.
- **Ytan och dyket:** ubåten som sjunker ett steg per siffra (06, 16, 37), vattenlinjen över skrovet och bubbelövergången mellan ytan och revet (08, 22, 38, 44–45). Bubbelövergången är ny: finns ingen i `kritovergang`, så den måste göras och godkännas.
- **Discot:** plattan i turkos (avsnittets färg), golvet, discokulan, solo-ljuset. Skisserna har en platshållare.
- **Alpackans rigg** (`assets/karaktarer/alpackan-alma/`) godkänd, med de nya öronen och tänderna. Hon behövs både i fönstret (uttryck, armar på fönsterringen, peka, jubel, ledsen med sjunkande öron, o-mun) och hel i discot (simtag, hopp, blåsa bubbla).
- **Elefantens vattenstråle** (26–27, 47): strålen ur snabeln i kod, med vit kant och droppar, och nallens båge på strålen ner i tornet.
- **Nallen utanför fönstret** (23–27): luckan i tornet som öppnas, nallen som kikar upp, trillar i, flyter på vågorna och landar i tornet. Ubåtsbilden har ingen lucka än.
- **Propellern** som snurrar (05): Flow-ubåtens propeller är målad, så den behöver klippas ut som egen del.
- **Fisken och maneten** som simmar med i ett led (20, 40) och glittret på ordet. Sjöstjärnan blinkar på botten.
- **Klistermärkena:** 3-2-1 tre gånger och samlingen (fisken, maneten, ubåten) med `klistermarken`.
- **Den turkosa bubblan** i dansen (33–34, 36), "Snurra runt" som hopp i ring och "Vicka på rumpan" framifrån (35).
- **Ritintrot:** ubåtens kontur och detaljstreck ur `scener/lager/ubat/ubat.png` (`verktyg/kontur.py`), cirkelöppningen som i 008, Malins "Titta!" och "En ubåt!" i ElevenLabs v4 (eller befintliga tagningar).
- **Överraskningarna:** fiskbågen (09), korallbågen (18, ett nytt korallager) och jättebubblan som lyfter ubåten (41–42).
- **Ljud:** vågsus, bubbelsus, plopp, plask, elefanttrumpet, vattenstråle, alpackans läten (Openverse först).
- **Ordtiderna** är mätta (whisper DTW, `storyboard-v2/ordtider.json`). `rader.txt` har fel start på tre rader ("Vad är turkost?" 43,4, "Ska vi dyka?" 60,4, "Nu ska vi dansa!" 101,5); storyboarden följer de mätta tiderna.

**Lärdomar från Röda och Lila** (inlagda i storyboarden 2026-12-02, se "Reglerna, en och en" där): ritintrot ritar fordonet, en överraskning per refräng som växer (fiskbågen, korallbågen, jättebubblan), den riktiga saken in med varje klistermärke, inga hackiga klipp, discoljuset och dansmärket, kort gupp på slaget, glitter runt sakens form, vinkningen ur 008.

**Beslut (Claude 2026-12-02, Sanna: "bestäm beslut du"; säg till om något ska ändras)**
1. **Missödet stannar i mellanspelet 1:21–1:41.** Whisper hör inget sjunget mellan 1:20,6 och 1:41,5, så stycket är instrumentalt. Bubblor bara i bild 22 där ubåten stiger.
2. **Bubbelövergång** mellan ytan och revet (08, 22, 38, 45). Kritsvepet används bara till och från discot.
3. **Förspelet går under ritandet** (som Lila), så första refrängens "Blubb" kommer 40,6 s in i filmen (27,4 s sångtid). Sången klipps aldrig.
4. **Nallen sitter vid kanten i discot**, utanför de tre dansarna. Discots första 5 s (instrumentalt) har dansarna som gungar in.
5. **Kawaiiögon tre gånger:** 21, 33 (bubblan blir turkos) och 41.

## Scenerna (byggda 2026-12-02, förhandsvisning `--snabb`)

Sju sångscener i `scener/`, alla på samma kod: `scener/kit.js` (lagren ur `prov/`, ubåten med alpackan och nallen, stranden, revet, bubbelövergången, klistermärken, irisen) och `scener/_sida/index.html` (`bash scener/ny-sida.sh` skriver om sidorna). Discot och ritintrot är egna sessioners scener. Ihopsättningen: `film/satt-ihop.sh` (inte körd än; huvudsessionen gör grovklippet).

| Scen | Sångtid | Bilder | Läge |
|---|---|---|---|
| `ritintro` | −4,5–4,1 | kritan ritar ubåten | klar (egen session) |
| `stranden` | 4,1–28,7 | 01–07 | klar för förhandsvisning |
| `refrang1` | 28,7–40,4 | 08–10 | klar för förhandsvisning |
| `vers2` | 40,4–66,7 | 11–16 | klar för förhandsvisning |
| `refrang2` | 66,7–81,2 | 17–21 | klar för förhandsvisning |
| `missodet` | 81,2–96,2 | 22–27 | klar för förhandsvisning |
| `discot` | 96,2–125,5 | 28–36 | klar (egen session) |
| `sista-refrangen` | 125,5–157,6 | 37–44 | klar för förhandsvisning |
| `hejda` | 157,6–181,2 | 45–49 + svart | klar för förhandsvisning |
| `intro/` | – | sångintrot, "Turkosa sången" | kopia av `produktion/youtube/sang-intro/` |

**Besättningen (Sanna 2026-12-02, "correct characters inside ubåt, monkey and leo"; prov/revet.html 959f672f och 250f662a):**
- **Apan** kör ubåten i det stora fönstret, med sin egen rigg och sitt eget ansikte. Den sitter lite högre än alpackan satt.
- **Gosedjursleoparden** (`rekvisita/gosedjur-leopard/`, mindre och med nallens kodansikte flyttat) åker i det lilla fönstret.
- Insidan är **ljust turkos** (`#B5EAE2`), inte plommon.
- **Alpackan** står på sanden bredvid elefanten.
- **Missödet:** leoparden trillar i och elefanten sprutar tillbaka den.
- **Discot** har kvar alpackan, elefanten och apan.
- Allt sitter i `scener/kit.js` (`FON`, `INNE`, `leoSvg`), som alla sju scenerna laddar.

**Öppet:**
- Grovklippet och slutrenderingen (huvudsessionen).
- Apans armar syns knappt i fönstret: fönstret skär bort pekningen och de uppsträckta armarna. Ansiktet bär reaktionen.
- Korallbågen (bild 18) och vattenstrålen (26–27) är ritade i kod. Säg till om de ska bli Flow-bilder.
- Revet visar ytan även när ubåten är "djupt" (refräng 2); det blåare ljuset är svagt.
- Kritsvepet ut ur discot ligger på 125,3–127,4 (klippet 126,2), så att "Blås en bubbla!" syns; alpackans armar går upp 127,2 i stället för på "till" 126,68.
- 3-2-1-märkena sitter uppe till höger, nära solen i halvnära strandbilderna.
- `kant.js` används inte. Figurerna har riggarnas egna kanter, som i 008.
- `qa-scen` flaggar `intro/index.html` för egen krita. Det är det delade sångintrot, oförändrat.

**Stupet (Sanna 2026-12-03):** refräng 2 bild 15 åker ut över revets kant och ner längs klippväggen i Flow-plattan `scener/lager/stup/stupet.jpg` (v1 godkänd; v2 i `lager/stup/original/`). Efter stupet ligger revet djupare (DJUP 0,6), stenen och refräng 3 ännu djupare (0,78).

**Feedback 15:57 (Sanna 2026-12-03), åtgärdat:** turkosa 3-2-1-märken (`tre21` i kit.js, skiva `#4FD3C5`); lugnare stim (kortare väg in, lugnare slingor och stjärtslag); hjärnkorallen syns redan i refrang1 b09 (samma `upptackt()`); ingen sjöstjärna i långa revet (`stjarna: true` för att visa); tre turkosa koraller växer upp runt korallen på "Korallen" och "turkos" ×2 (bubblor1 `VAXER`); stupet i refrang2 åker jämnt (ingen 400 px-trappa); korallbågen borta; närmare på musslan (z 1,85); ljusare disco (ljus skärm + halva väggmörkret); elefanten håller bubblorna hela dansen och klappar inte; sista refrängens bild 29 åker ut över stupet och ner i djupet utan kompisar, de simmar in från höger i 30, och revet är djupare (DJUPS 0,6) tills ubåten stiger i hejda; fisken på samlingsmärket har ögon (`lager/saker/fisk-ansikte.png`).
**Tunneln (1:14, Sanna ja 3/12):** Flow-bilden `lager/tunnel/original/tunnel-flow.jpg` (tagning 1; tagning 2 med större mynningar finns bara i Flow), urklippt till `tunnel-bak.png` (hela) och `tunnel-fram.png` (utan mynningarna). refrang2 b16: ubåten (k 0,5) åker in i vänstra mynningen, gömd bakom stenen, ut ur den högra på BAGE_GENOM; korallerna framför bort runt tunneln (TGLEST).
**Drama 2 (2026-12-03), alla 15 byggda** (`granskning-drama-2.md`, avsnittet "Byggt"): turkos våg över revet på "Allt är turkos"; närbild på varje sak på ordet (`b12a`, `b14a`, `b21a`, `b24a`); ekoringen på "vad är där?"; lyktan i djupet; "Håll i er!" vid stupets kant (bubblor1 b15, refrang2 b15 börjar där); fisken hoppar på "havet"; havet håller andan i de tysta takterna; leoparden reagerar 0,2 s efter apan; ljusnät på skrovet; stenen glimmar; kameran går före ner; sista blinkningen och bubblan i mörkret; bubblan på leopardens nos i discot; valen i djupet (kod); pärlan under musslan (kod). Nytt i `kit.js`: `TURKV`, `ekoring`/`svar`, `lyktaSvg`/`DJUP_NU`, `HALLA`/`tA`, `leo`, `leoVink`, `revGlitter`, `sten({ strimma, stralar })`, `ubat({ sken })`, `revLangBak({ bakom })`.
