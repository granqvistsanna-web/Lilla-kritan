# Överlämning till ny manager-session, 26/12 2026 kl. 12

Klistra in till en ny session (Opus) i `~/Documents/Lilla-kritan`: **"Läs produktion/manager/overlamning-2026-12-26.md och ta över som manager. Rendera inget förrän jag säger till."**

Sanna uppdaterar appen och byter konto. Alla sessioner stannar då. Allt läge finns i filerna nedan, inget behövs ur de gamla sessionerna. Loggen: `produktion/manager/logg-2026-12-24-25.md`.

## Först
1. **Renderpaus (Sanna: *"clean up queue, pause all"*, *"render pause"*, *"finish fixes"*).** Filen `/tmp/lk-render-paus` spärrar hela kön. När Sanna säger till att rendera: `rm /tmp/lk-render-paus`. Om datorn startats om är filen borta och pausen gäller bara som regel.
2. **Pausen måste vara släppt före 28/12 kl. 16.20**, annars väntar de schemalagda jobben för alltid.
3. **Schemalagda jobb kan behöva skapas om på det nya kontot** (så var det vid förra bytet). Kontrollera med `list_scheduled_tasks`. Instruktionerna ligger i `~/.claude/scheduled-tasks/<id>/SKILL.md`:
   - `110-floden-malin-28-dec-2` 28/12 16.20
   - `lk-sprakinspelning-28-dec-2` 28/12 16.30 (kör `alla.py kor`; ska stå på Auto)
   - `abc-vaska-malin-28-dec` 28/12 17.20
   - `dinoland-7-malin-28-dec-2` 28/12 18.00
   - `dinoland-3-malin-28-dec` 28/12 19.00
   - `tyska-abc-h-mama-28-dec-2` 28/12 20.30
4. Managerns timkoll (ca :57) och fastnat-koll (ca :32) låg i den gamla sessionen och måste sättas upp igen.

## Så vill Sanna ha det
- Svara på svenska. Fråga inte på vägen, ta det försiktiga valet, skriv ner det och samla frågorna i en lista. Synliga undersessioner, högst fyra åt gången, en ägare per filmmapp. Opus till design och manus, Sonnet till mekaniska steg.
- **Kräver hennes ord varje gång:** YouTube, Pinterest och webbplatsen, krediter och musik, radera för gott, commit och push. Godkänn aldrig en behörighetsfråga åt henne.
- Flow-bilder: alltid `model: "Nano Banana 2.1"` utskrivet, aldrig 3, `max_credits: 0`.
- **Renderordning:** *"prio farm videos, last abc videos"*. Ligger i `PRIO` i `verktyg/renderlage.py` (bondgården 0, övrigt 1, ABC 2). Högst två renderingar åt gången, alltid genom `verktyg/rendera-plats.sh`.
- Tyska och polska granskas inte av Sanna: extrakontroll av ny Claude-subagent, sedan klar. Svenska och engelska under Att granska.

## Att rendera när hon säger till, i ordning
**Planen med dag och natt: `produktion/manager/plan-2026-12-26-30.md`.** Sanna: *"translations renders to do at night time"*, alltså alla översättningar 22–07.

1. **Bondgården 075, 076, 077, 080 och riggprovet i 090:** `produktion/qa/bondgarden/LAGE.md`. 077 görs nu i fframes: `avsnitt/077-leoparden-mjolkar-kon-i-boken/fframes/LAGE.md`. Efteråt får språkshortsen ändrade tider per film.
2. **Dinoland:** ett samlat köjobb, se `produktion/da2/` (commit `9027bf45d` och `ec9bca891`). Introt är J5. Dinoland 1 har kvar räknesiffrorna och har fått det egna prenumerera-kortet.
3. **122 Bussen till hagen:** `avsnitt/122-bussen-till-hagen/`.
4. **Språkshorts:** `produktion/manager/shorts-sprak-2026-12-26.md`. Shorts ur 075, 076, 077, 080 och 090 väntar på bondgården.
5. **ABC väska M, R, L, V, G, D, F:** `LAGE.md` i `produktion/youtube/alfabet/abc-vaska-<bokstav>/`.

Utan rendering kan man göra: **försvunna figurer i fframes-filmerna**, `produktion/qa/fframes-borta/LAGE.md` (Sanna bad om det 26/12, avbröts av pausen), och staden som resa, `avsnitt/124-bussen-till-paris/manus.md`.

## Att veta om renderingen
- Chromium kraschar ibland. `three-rum/render.mjs` avbryter nu med kod 9 i stället för att hänga. Räkna alltid rutorna i en bit.
- fframes kan tyst tappa en figur när datorn är överlastad. Spara hela loggen, sök efter `Compilation took longer`.

## Väntar på Sanna
- **077 på YouTube:** *"avvakta med byte"*. Inget rörs utan hennes ord (går ut 30/12 kl. 12).
- **Dinoland 1** med nytt intro och kort måste laddas upp på nytt före 8/1 kl. 12 om den ska ersätta den schemalagda.
- **Ja till inspelning 28/12:** 122, 123, 111 och ABC väska B väntar (`python3 produktion/youtube/inspelning-2026-12-28/alla.py` listar allt; M, R, L, V, G, D, F är inte inlagda).
- Godkänn 113, därefter slutrendering och Bondgårdsmixen (utkast 11).
- 075-3 på svenska: beskrivningen är ändrad i filen; bytt på YouTube bara om hon säger till. Ladda inte upp stående shorts från 075–077 förrän bondgården är klar.
- 080-shorten (svenska) saknar `Ljud: Soft hit wooden block av jorickhoofd (freesound.org), CC BY 4.0.`
- Någon behöver lyssna på ljuden, ingen har gjort det. Osäkra uttal i språkshortsen, tyska 066-1 och 073-3 länkar till avsnitt som inte är ute.
- Uppladdningarna (40 filmer paketerade, `produktion/youtube/uppladdningsplan-2026-12-26.md`) väntar på hennes "start".
- Dinoland 4: sju förslag i `produktion/da2/dinorna-gungar/README.md`. Snabbare ritning i fframes (`figurkort-gpu`) väntar på hennes ja.
- Övrigt: Tiny Crayons domänmejl hos Loopia; släktkartans gren `karta-mobil` är inte live; NativeMed-grenen "Alex fixes - badges, CTAs, NAD+, disclaimer".

## 28/12
Kontrollera att delningen av 115-tagningen klarar id med bokstäver (`03t`, `06k`), 70 rader. Sydpolen (119) görs efter inspelningen. Kontrollera om filmerna som nu bara har text.
