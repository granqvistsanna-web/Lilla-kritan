# Läget för ABC väska F

## Slutrenderad 31/12 (börja här)

Sanna godkände F 30/12 och sa ja till lokal rendering (molnet klarar inte fframes). Filmen: `../abc-vaska/f/film/abc-vaska-f-klar.mp4`, 1920 × 1080, 289,8 s, 4:50, −15,1 LUFS, på feedbacksidan som `ABC-f4` (klar).

- Alla bildrutor jämförda med den godkända förhandsvisningen, inga fel.
- Slutet, från `../abc-vaska/`: `bash ../../../../verktyg/rendera-plats.sh bash avslut.sh f f/film/abc-vaska-f.mp4 --mitt 837,570 --ring 500`. Sanna har inte sett slutet på F.
- Miniatyren: `thumbnail/miniatyr-strimma.png`, raden `abc-vaska-f` i `verktyg/miniatyr.html`, hjälten ur slutfilmen med `thumbnail/hjalte.sh`. Väntar på Sannas ja.
- Ingen har lyssnat på slutfilmen. Kvar: `youtube.md` och uppladdning på YouTube.

## Sannas feedback 30/12, rättad

**Greppet (F, G och H):** hela armen ligger nu framför saken, klippt vid kroppens kant (`hel_arm` i motorn, `sak_lager` 3 i älgens rigg `ella.rs`). Förr tonade klöven ut mitt i saken medan armen låg bakom den. Bara de tre filmerna använder det.

- **Uppladdad 30/12 kl. 20.22** som `ABC-f4` (*Att granska*, halv upplösning, 283,1 s), Sannas punkter avbockade. `qa-film.sh` tom efter kolonen. Alla saker älgen håller i granskade i 6 bilder/s. Västen kläms högst 5 % i hoppen (`tryck`), annars syns kroppen utanför den. Ingen har lyssnat på filmen.
- **0:15, mössan:** `plagg_under: false`, så att mössan och banden ligger framför kinderna.
- **1:16, flytvästen:** ny bild ur Flow, älgen med västen på (`bilder.md`, 8). Västen är urklippt till `vast-pa.png` i riggens ruta (`skript/vast.py`), och `vasten()` lägger den rakt på kroppen. Den gäller `2x`, `g5`, `g6`, `g7` och `h2`. Saken som ligger i väskan är den gamla bilden.
- **1:45, båten:** inga ben syns i båten. Benen över flottens kant (`g6`, `g7`, `h2`) är spretade som på ankan i A.

---

## Börja här (28/12, kl. 00.50)

**Rösten 28/12:** Sanna 28/12: *"Ja, spela in ABC väska V, D, G och F med Malin i dag, lägg dem i kön före 16.20"*. Sex tagningar (62 repliker, 1797 tecken) ligger sist i `alla.py`, en gång var, omtagningar kräver ett nytt ja. Tagningarna hamnar i `produktion/ljud-original/roster/alfabet/abc-vaska-f/`. Nästa steg: dela, kontrollera och lägga rösten i filmen. Inget jobb är schemalagt för det.

**Läge:** granskad av en ny subagent, 8 av 9 utvalda fynd rättade i `film.rs` och omrenderad (4:38, ren logg, tomma rader i `qa-film.sh`, 0 misstänkta rutor i `qa-blixt.py`). Rättningarna är sedda i täta bilder. Uppladdad som `ABC-f4` med status *pagar*, eftersom rösten saknas. **Nästa steg:** Malins röst när Sanna säger ja. Ingen har lyssnat på ljuden.

- `5y`: flaskan ställs på golvet medan båda klövarna håller brevet. Den rör sig ca 0,3 s utan synligt grepp på vägen ner och upp (176,8–177,1 och 181,7–181,9).
- `f3`: *"Titta! Stöveln följer med!"* börjar 4,45 s in i slaget, medan stöveln syns.
- `a1` lämnades som den var: en annan vinkning såg ut att växa ut bakom örat.

Allt nedanför är historik från 26/12.

---

Uppdaterad 2026-12-26 kl. 12.15. Scenen är byggd. **Renderingspaus** (Sannas ord), inget jobb ligger i kön. **Inte uppladdad.** Ingen röst. Det mesta är med i managerns samlade commits från 26/12, de sista ändringarna tar manager-sessionen i sin nästa. Committa inte själv.

- [x] manus, `rost.txt`, `bilder.md`
- [x] `ljud.md` (ingen har lyssnat på ljuden)
- [x] Flow-bilderna: alla sju beställda och klara, två tagningar av varje, **`Nano Banana 2.1`**, 0 krediter. Ligger i `~/flow-mcp-out/abc-vaska-f/scene-NN-v{1,2}.jpeg` (NN = numret i `bilder.md`)
- [x] kontaktark, val av tagning, original och urklipp i `assets/`, rekvisitatexter och rader i `rekvisita/README.md`
- [x] provbild (`f-prov.jpg`), granskad
- [x] scenen på motorn (`../abc-vaska/f/`), 4:38, bygger
- [x] första stillbilderna sedda, felen rättade i koden (rättningarna inte sedda i bild än)
- [ ] hela utkastet renderat, `qa-film.sh`, granskat av en ny subagent, rättat
- [ ] uppladdad som `ABC-f4`

## Rättat i koden men inte sett i bild

Titta särskilt på det här i utkastet (slag + s in i slaget):

- `1f`, `2f`, `3d`: utzoomat, så att F-märket inte ligger på saken eller ansiktet.
- `2x` 8,2–8,8: flytvästen går under munnen när den tas av.
- `3x`–`3g`: båten är flyttad 50 px åt vänster och älgens hopp är lägre. Hela båten och hatten ska synas, och klövarna får inte gå genom relingen. Älgen står vid x 1140 (`VID`), se efter att den inte står i båten.
- `4b`, `4x`: ljusfläcken är blekare. `4q`: mörkare siluett.
- `f3`: väskan går snabbare (4,8 s), linan sträcks vid 4,05 s och stöveln gör sex små skutt. Den ska synas under repliken vid 4,6 s, och älgen och väskan får inte gå in i varandra.
- `g1`–`g5`: gräset flyttat, så att stöveln längst till vänster syns.
- `g5`: ficklampan och flaskan flyger bakom älgen, och västen täcker inte ansiktet.
- `g6`, `g7`, `h2`: flotten är bredare, klövarna hänger över kanten, och lampan, flaskan och stövlarna står fria från västen. Textremsan ligger under flotten.

**Aldrig sett i rörelse:** `h1` (flottens storlek i samlingen), `5y` 5,4–6,6 (tittut över bokstavens kant), hela `4x`, och `1h`, `2h`, `4h`, `5h`.

**Granskning:** inte gjord. Den ska göras av en ny subagent på hela utkastet, som för D: hela filmen i 2 bilder/s, 6 bilder/s runt kast, landningar och klipp. Leta efter fyra armar, saker över ögon och mun, märket över ett ansikte, saker som hoppar i ett klipp, siluetter som inte går att känna igen, dolda fötter, replik före handlingen, dold vinkning, och skämt som inte går att förstå utan ljud.

## Att rendera när Sanna säger till

**Ett jobb: hela utkastet av F.** Från `abc-vaska/`:

```bash
bash f/utkast.sh
```

Det går genom `rendera-plats.sh`, sparar hela loggen i `film/abc-vaska-f-snabb.log` och renderar om en gång om `Compilation took longer` finns där. Inga lösa stillbilder: allt kontrolleras i utkastet.

**Efter renderingen:** titta på hela filmen i kontaktark och tätt runt kast, landningar och klipp, `bash verktyg/qa-film.sh`, granskning av en ny subagent, rätta, ladda upp från repots rot: `python3 verktyg/feedback.py video ABC-f4 produktion/youtube/alfabet/abc-vaska/f/film/abc-vaska-f-snabb.mp4 --namn "…" --status granska` (namnet som för R och L). Uppdatera sedan den här filen och raden i `abc-vaska-plan.md`.

**Sakernas plats i handen är gissad** (`Ting.hand` och `slapp` i `film.rs`). Mät mot utkastet, eller med `motor/mat-hand.py f` när kön är öppen.

## Verktyg

Alla körs från `produktion/youtube/alfabet/`.

- **Kontaktark ur en färdig film** (ingen renderingsplats): `uv run -q --with pillow --with numpy python abc-vaska-d/skript/film-ark.py <film> <ut-prefix> <bilder/s> <start s> <slut s> [kolumner] [rader] [bildbredd]`
- **Enstaka bilder ur scenen** (tar en plats i kön, inte under pausen): `bash abc-vaska-d/skript/stillar.sh f <ut.jpg> 640 4 1x+2.5 g5+0.7 …`. Hela loggen hamnar i `<ut.jpg>.log`.
- Kör aldrig två program för samma bokstav samtidigt, de kan krascha på den delade ljudmappen.

## Frågor till Sanna

Inga som stoppar arbetet. Röst, commit och YouTube väntar på hennes ord.


## Malins röst och älgens ljud inlagda 2026-12-29

- Rösten (62 filer i `assets/ljud/roster/alfabet/abc-vaska-f/`) ligger i filmen genom motorns krok `rost`, och älgens stämningsljud (`verktyg/algljud.json`) genom kroken `algljud` (`../abc-vaska/MOTORN-KLAR.md`). Textremsan är borta. Repliker flyttade och slag förlängda av `motor/rost-ratta.py` där rösten inte fick plats; `python3 motor/rost-tider.py f` från `../abc-vaska/` visar läget.
- Ny förhandsvisning `../abc-vaska/f/film/abc-vaska-f-rost-snabb.mp4` (4:43), `qa-film.sh` utan anmärkning, upplagd som `ABC-f4` under Att granska. De förra ligger i `film/aldre/`.
- Ingen människa har lyssnat på Malins röst i filmen (älgens ljud har Sanna lyssnat på var för sig). Täta bilder (6/s) är inte genomgångna, bara kontaktarket.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan) kommer med under 0,6 s paus, de följer motorns takt. Slutrendering i full upplösning är inte gjord. Inte committat.
