# Läget för ABC väska V

## Börja här (27/12, kl. 22.15)

**Rösten 28/12:** Sanna 28/12: *"Ja, spela in ABC väska V, D, G och F med Malin i dag, lägg dem i kön före 16.20"*. Sex tagningar (62 repliker, 1755 tecken) ligger sist i `alla.py`, en gång var, omtagningar kräver ett nytt ja. Tagningarna hamnar i `produktion/ljud-original/roster/alfabet/abc-vaska-v/`. Nästa steg: dela, kontrollera och lägga rösten i filmen. Inget jobb är schemalagt för det.

**Läge:** ny förhandsvisning renderad 27/12 (4:31, ren logg, tomma rader i `qa-film.sh`, 0 misstänkta rutor i `qa-blixt.py`). Alla rättningarna är sedda i täta bilder och ser rätt ut. Uppladdad som `ABC-v4` med status *pagar*, eftersom rösten saknas. **Nästa steg:** Malins röst (62 repliker, 1 755 tecken) när Sanna säger ja. Ingen har lyssnat på ljuden. Allt nedanför är historik från 26/12.

---

## Historik (26/12, kl. 11.55, inför byte av konto)

**Läge:** scenen är klar och bygger. Den första förhandsvisningen är granskad, och 12 av 13 fynd är rättade i koden. **Inte uppladdad.** Filmen i `abc-vaska/v/film/` är den gamla, före rättningarna: ladda inte upp den.

**Rättat men inte sett i bild:** allt i [`granskning.md`](granskning.md) som står som *rättat*, plus den glipande väskan i `f2` och de två första äpplena i `g6`. Osäkrast, titta där först:
- `g7`: når klöven vagnens handtag i varje steg? (`STANG`, armen och lutningen i `"g7"`)
- `3x`: syns benet ner i korgen, och når den andra klöven golvet? (`KORGLYFT`)
- `4x`: vänder älgen sig lagom mot våfflan? (`rikt` -0,8)
- `g2`: landar äpplet i klöven utan hopp? (`SPARK`, slutpunkten `AX - 275, 470`)
- `packat`: ligger sakerna rimligt i väskan, och försvinner de snyggt när locket går igen?
- `f2`: pekar vanten in mot väskan?

**1. Rendera en förhandsvisning:**

```bash
mkdir -p produktion/youtube/alfabet/abc-vaska/v/film && cd produktion/youtube/alfabet/abc-vaska/v && CARGO_INCREMENTAL=0 bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-v-snabb.mp4 > film/render.log 2>&1
```

**2. Kontrollera:** täta bilder av `a1`, `1i`, `2x`, `3x`, `4x`, `f2` och `g2`–`g7`, sedan `bash verktyg/qa-film.sh` och `verktyg/qa-blixt.py` på filmen. Ingen ny hel granskning, bara de ändrade ställena.

**3. Ladda upp:**

```bash
python3 verktyg/feedback.py video ABC-v4 produktion/youtube/alfabet/abc-vaska/v/film/abc-vaska-v-snabb.mp4 --namn "ABC väska V" --status granska
```

**4. Efter uppladdningen:** ändra V:s rad i `abc-vaska-plan.md` till *att granska*.

**Frågor till Sanna:** inga förrän `ABC-v4` ligger uppe. Sedan godkännande och rösten (62 repliker att spela in, 1 755 tecken).

**Inte kontrollerat:** ingen har lyssnat på ljuden.

**Gäller alla:** renderpaus sedan 26/12 kl. 11.45 (Sanna), filen `/tmp/lk-render-paus` låser kön: rendera inget förrän Sanna säger till, och alltid genom `verktyg/rendera-plats.sh`. Ingen ny röst och inget annat som kostar utan Sannas ja (Malins inspelningar tidigast 28/12). Motorn (`abc-vaska/motor/`) och andra bokstäver ändras inte. Kommandona körs från repots rot. Efter varje rendering: sök i hela `film/render.log` efter `Compilation took longer`. Finns raden kan en figur saknas i någon bild: rendera om. `qa-blixt.py` körs med `uv run -q --with pillow --with numpy --with scipy --with opencv-python-headless python verktyg/qa-blixt.py <film>`.

**Hjälpskript:** [`still.sh`](../abc-vaska-m/skript/still.sh) (stillbilder genom kön), [`ark.sh`](../abc-vaska-m/skript/ark.sh) (täta bildark ur en färdig film, ingen rendering) och [`granskarens-brief.md`](../abc-vaska-m/granskarens-brief.md).

---

Uppdaterad 2026-12-26 kl. 11.50. Första förhandsvisningen (4:31) är renderad och genomgången i täta bilder. Två fel rättade i koden: i f2 stack fodret upp bakom väskans hörn och en vante för mycket syntes, i g6 flög äpplen framför älgens ansikte. Den oberoende granskningen är klar (13 fynd) och 12 av dem är åtgärdade i koden. Kvar: vagnen sitter nära överkanten i samlingen (`h1`, motorns plats). Ingen har sett rättningarna renderade än, den nya renderingen är inte gjord. Renderpaus sedan kl. 11.45 (Sanna, via MANAGER-sessionen): jobben är borttagna ur kön.

- [x] manus, `rost.txt`, `bilder.md`, [`ljud.md`](ljud.md)
- [x] Flow-bilderna: tre bilder, två tagningar av varje, `Nano Banana 2.1`, 0 krediter. Valda, urklippta och inlagda i `assets/` (bollmössan, reflexvästen, våfflan)
- [x] provbild: [`v-prov.jpg`](v-prov.jpg)
- [x] scenen: `../abc-vaska/v/src/film.rs`
- [x] stillbilder, `mat-hand.py`
- [x] första förhandsvisningen, `qa-film.sh` och `qa-blixt.py` utan anmärkning
- [x] ny förhandsvisning med rättningarna
- [x] oberoende granskning
- [x] rättningarna sedda i bild, `ABC-v4` på feedbacksidan



## Malins röst och älgens ljud inlagda 2026-12-29

- Rösten (62 filer i `assets/ljud/roster/alfabet/abc-vaska-v/`) ligger i filmen genom motorns krok `rost`, och älgens stämningsljud (`verktyg/algljud.json`) genom kroken `algljud` (`../abc-vaska/MOTORN-KLAR.md`). Textremsan är borta. Repliker flyttade och slag förlängda av `motor/rost-ratta.py` där rösten inte fick plats; `python3 motor/rost-tider.py v` från `../abc-vaska/` visar läget.
- Ny förhandsvisning `../abc-vaska/v/film/abc-vaska-v-rost-snabb.mp4` (4:33), `qa-film.sh` utan anmärkning, upplagd som `ABC-v4` under Att granska. De förra ligger i `film/aldre/`.
- Ingen människa har lyssnat på Malins röst i filmen (älgens ljud har Sanna lyssnat på var för sig). Täta bilder (6/s) är inte genomgångna, bara kontaktarket.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan) kommer med under 0,6 s paus, de följer motorns takt. Slutrendering i full upplösning är inte gjord. Inte committat.
