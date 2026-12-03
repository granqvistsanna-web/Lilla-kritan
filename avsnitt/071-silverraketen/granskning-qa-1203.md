# 071 Silversången – QA och bilddesign, 2026-12-03

Granskat: `film/avsnitt-071-grovklipp.mp4` (182,7 s, --snabb, byggd 14:16, commit c4c8c5d5). Inget i scenerna ändrat.
Kontaktark med de viktigaste bilderna: `granskning-qa-1203.jpg`.

Tidskoderna är **avsnittstid** (sångtid + 8,7 s). Delarna i filmen:
intro 0:00 · kritan-ritar 0:08,7 · kullen 0:17,5 · cockpit 0:29,3 · resan 0:31,0 · racet-manen 0:47,4 · refrang2 1:14,0 · mellan 1:29,4 · discot 1:38,3 · slutet 2:08,9 · landning 2:47,5 · kritiris 2:54,6 · prenumerera 2:56,6–3:02,7.

## Skripten

- `qa-film.sh`: −14,1 LUFS, topp −1,9 dBFS. Svart 2:56,13–2:56,73 (se fel 7). Ingen frusen bild, ingen tystnad, boil i filmen under gränsen, ingen röst som tar slut vid klipp (44 klipp).
- `qa-scen.py --alla`, 071:s rader:
  - `scener/kritan-ritar/index.html: fast skala '2.5'`. Ofarligt: kameran står still i ritintrot (kommentaren på rad 34), så 2,5 är rätt i bild. Det går att tysta flaggan genom att dela med zoom 1.
  - `intro/index.html: egen krita`. Info-nivå (samma intro som 28 äldre avsnitt), rättas när introt görs om.

## QA-fynd, fel först

Kontrollerat med täta bilder (6/s, 30/s runt kontakterna).

1. **Spöködon i närbilden 0:25,03–0:25,17** (`scener/kullen/scen.js`). Ansiktsövertoningen visar ett halvgenomskinligt öppet öga ovanpå glada stängda ögon i fem bildrutor, och en gnista ligger över munnen. Samma fel som rättades i discot ("inga halva ögon"): byt uttryck utan övertoning, eller avrunda till ett av dem.
2. **Halsbandet flyger över ansiktet inne i hjälmen, 0:59,60–0:59,70** (`scener/racet-manen/scen.js`, halsbandets bana). Det kommer uppifrån, passerar framför glaset och ansiktet och landar på hjälmringen. Det ser ut som att det går genom hjälmen. Låt det gå i en båge utanför hjälmen, från sidan eller underifrån, och landa på bröstet under ringen. Formen byter också mellan klippen: ett V med hänge i helbild (0:59,7), en bred U-ögla runt kroppen i halvnära (1:00,0).
3. **Ryck i kameran vid landningen 2:47,8–2:48,3** (`scener/racet-start/landning/`, början). Kameran tiltar ner till marken på ca 0,3 s. Därför ser raketen ut att åka **uppåt** medan marken, hunden och ugglan slår in underifrån. En flisa av hunden syns i nederkanten 2:48,0. Gör tiltningen 1,2–1,5 s med mjuk in- och utgång, eller använd ett rent klipp till helbilden.
4. **Ugglan klipps i högerkanten 2:48,3–2:54,6** (landning). Vingen går utanför bildkanten under hela hej då-vinket 2:52–2:55. Ugglan och flaggan ligger på x ≈ 1240–1280 av 1280. Flytta gruppen ca 60 px åt vänster (raketen har luft), eller zooma ut 5 %. Kattens svans och hundens öra kommer inte för nära: svanstoppen är ca 20 px från hundens tass och 55 px från örat. Det är okej men tätt, och mer luft kommer med flytten.
5. **Spaden gräver bredvid hålet, 0:53,7–0:57** (racet-manen). Spadbladet går ner i marken ca 100 px till vänster om kratern där kistan sedan kommer upp. Barnet ser katten gräva på ett ställe och skatten dyka upp på ett annat. Låt spaden gräva i kratern, eller lägg högen och kistan där spaden är. Katten håller spaden med **svansen**, och svanstoppen sticker upp bakom skaftet som en vit krok (0:55,2). Det läses dåligt: låt tassen hålla skaftet.
6. **Saker och figurer halvt i bild vid kanten** (`format/bildutsnitt.md`: "ingen figur halvt i bild", "saker som figuren håller i är alltid helt i bild"):
   - 0:52,0–0:53,5 halvnära: spadbladet utanför nederkanten, så grävandet syns inte.
   - 0:53,7–0:57 och 1:07,5–1:09,2: en halv raket i vänsterkanten.
   - 1:02,8–1:04,3: spaden och kattens svans som flisor i vänsterkanten, när rymdvarelserna kommer upp.
   - 1:09,25–1:10: katten tätt mot högerkanten och spaden avklippt.
   - 1:00,0–1:00,5 halvnära: hjälmens topp kapad och spadbladet utanför nederkanten.
   - 1:39,25–1:39,6, utzoomningen in i discot: katten och ugglan kapade i kanten. Det är en kort kamerarörelse och går att stå ut med.
   - Discot 1:41: kattens yttre tass ca 8 px från vänsterkanten, men regeln är minst 5 % (64 px).
7. **Kritirisen 2:54,6–2:56,6 fungerar som avsett.** Den stänger runt gruppen, ger 0,6 s helsvart (2:56,13–2:56,73) och öppnar på prenumerera-kortet. Den stänger dock mot kattens ansikte vänster om mitten men öppnar i mitten, och 0,6 s svart är långt för små barn. Förslag: kapa det svarta till 0,2–0,3 s (`scener/kritiris/`).
8. **Bilden på orden** (`rader.txt`):
   - Allt stämmer utom att "En silver raket!" (0:25,0) visar kattens närbild, där raketen bara syns i kanten. Raketen syns redan på "Titta, en raket!" (0:22,7), så det är en liten miss. Helst ligger helbilden kvar till ca 0:26.
   - Klapparna (1:43,4–1:44,3 och 1:56,9–1:58,1) och vinken stämmer. "Smycken" 0:56,5, "aliens" 1:03,2, "raketen" 1:09,25 och samlingen 2:24,5/2:26,7/2:29,6 kommer i tid.
9. **Line boil:** skalan 2,5 i `varld.js`/kritan-ritar, och filmmätningen ligger under gränsen. Inget att åtgärda.

Inget annat går genom något. Rymdvarelserna kommer upp ur det mörka hålet med kroppen under hålkanten (1:03,2–1:04,3). Regnbågen börjar bakom lågan. Raketen står på marken efter landningen. Katten går ut bakom raketen (2:51,2). Klappens tassar ligger framför kropparna.

## Bilddesign, rangordnat efter effekt

1. **Discot är grått i grått (1:38–2:08), `scener/discot/scen.js`.** Bakgrund, golv, ljusstrålar och discokula ligger alla i ljust blågrått. Figurernas vita kanter flyter ut mot den ljusa väggen, och silvret (kulan och halsbandet) syns knappt mot något lika ljust. Det är avsnittets längsta scen (30 s).
   - Mörka väggen till kobolt eller djupt nattblått, samma familj som dansmärket #4C6FE0 som Sanna valde för kontrasten.
   - Låt golvet vara mellanblått och silver.
   - Gör kulan 1,5–2 gånger större med varma ljusfläckar (smörgult, rosa, mint) som vandrar över golvet.
   - Silvret får då något mörkt att lysa mot, och scenen blir varm. Jämför `kraftiga-bakgrunder` (mättad bakgrund, få stora former).
2. **Klistermärket för klapp läses som ögon (1:42,5–1:44,7 och samma i varv 2), `scener/discot/dansmarke.js`.** Två små mörka tassavtryck på blått, i 70 px storlek, blir två pupiller. Gör tassarna större och ljusa (#FFF8E0 som noterna) och låt dem mötas i mitten med ett litet stjärnklapp. Vinkmärket, kattens ansikte, läses också svagt. En ljus vinkande tass vore tydligare.
3. **Kullen och hemkomsten är platta, ljusblå (0:17–0:29 och 2:45–2:55), `scener/kullen/scen.js` och `scener/racet-start/landning/`.**
   - Ljusblå platt himmel och vit mark (som Sanna bad om) gör att den silvriga raketen och de vita kanterna försvinner mot bakgrunden.
   - Behåll den vita marken utan träd, men ge himlen en tydlig gradient: mättad blå upptill, varm ljus horisont.
   - Lägg mjuka kontaktskuggor under raket och figurer (bara de på månen har skuggor nu) och en svag vinjett (0,10–0,13, som discot och cockpit).
   - Det är de enda scenerna med figurer i dagsljus, och de ska kännas som "hemma": varma.
4. **Vinjett och varm ton saknas i rymdscenerna:** `resan/`, `racet-manen/`, `refrang2/` och `slutet/` (via `varld.js`). Bara discot och cockpit har vinjett (0,13). Lägg samma vinjett (0,12–0,13) och en svag papperston i `varld.js`, så att alla rymdscener får det gemensamt. Det binder ihop avsnittet och lyfter premiumkänslan.
5. **Silvermarken på månen/planeten (0:47–1:14 och mellan 1:29–1:38) är ljusgrå mot ljusgrå.** Hjälmglaset, rymdvarelserna (mint och lila i pastell) och marken har nästan samma ljushet. Rymdvarelserna blir svåra att se mot marken på 1:03. Ge dem mättadare mint och lila, och mörka marken lite runt hålet och kistan (en mjuk skugga eller en mörkare krater), så att det som händer får en mörk platta bakom sig.
6. **Regnbågsspåret är blekt (2:09–2:14 och 2:11), `scener/slutet/scen.js`.** Pastellbandet på kobolt ser mest grått ut i krympt bild. Höj mättnaden till rena kritfärger (röd, gul, grön, blå). Det är avsnittets enda klara färger utanför djuren och ska kännas som en belöning.
7. **Utsnitten håller inte de fyra storlekarna.**
   - Discot: kroppshöjd ca 46 % (HOJD 500/1080), ett mellanting mellan helbild 40 % och halvnära 60 %. Sanna ville ha större djur, så välj halvnära på 55–60 % för soloklippen och lägg helbilden med alla tre på 40–42 %. Då blir det ett tydligt byte.
   - Kullens närbild (0:19–0:22 och 0:25–0:27): ögonen ligger på 26 % av höjden och huvudet nuddar överkanten. Regeln är ögonen på 33–38 % och toppen 6 % ner, alltså ca 70 px lägre.
   - Racet-manen: halvnära-klippen 0:52 och 1:00 kapar spaden, så zooma ut till 55 % eller flytta spaden in.
8. **Liten detalj:** cockpitens nedräkningssiffror (0:29–0:31) sitter uppe i vänster hörn, långt från katten. Om de sitter närmare katten (och knappen) ser barnet nedräkningen och katten på samma ställe.

## Föreslagen ordning

Fel 1–6 först, eftersom de syns direkt. Sedan design 1 och 2 (discot och märket), som ger mest per ändring. Design 3–4 kan göras i ett svep i `varld.js` och kullen. Rendera bara de korta bitarna som ändras.
