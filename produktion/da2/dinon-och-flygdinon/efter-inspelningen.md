# Dinoland 7: från inspelning till grovfilm med Malin

> **KLART 28/12 kl. 18.30 (det schemalagda jobbet). Spela inte in igen och kör inte stegen en gång till.**
>
> - **Tagningen** spelades in av kön (`alla.py`) kl. 17.06: `malin-tagning-1.mp3`, 77,5 s, 1 187 tecken av de 2 000. Inga omtagningar, 813 tecken kvar av taket.
> - **Delad** till `rost/` (28 filer). Alla filer säger sin rad enligt whisper, ingen börjar eller slutar mitt i ett ord. Två att lyssna på: `c04-saknas` (whisper hör *"Vad är det?"*, manus *"Var är det?"*) och `c11-alla-hoppar` (skrattet först hörs inte av whisper, men två korta stötar ligger före *"Alla"*).
> - **Längderna** i `rost-langd.json` är uppmätta (73,9 s tal). Filmen blev 14 s kortare: 3:12,4 med introt.
> - **Räkningarna:** `ord` i `film.js` är `c03` 1,54 och 2,60 s, `c08` 0,08, 0,94 och 1,56 s (*Alla är hemma* 2,34). Äggets pip ligger 0,4 s efter att ordet börjat i stället för 0,05 s, så att det inte hamnar på ordet, och pipet på *hemma* kommer 0,1 s efter repliken. Bara ljudet är flyttat, bilden är som förut. Fjäderprasslet under `d02` är sänkt från 0,3 till 0,15. Kopian före: `aldre/film-7-fore-malins-rost.js`.
> - **Kontroll:** `nabbfel` 0, `nosfolj` högst 7 mm, ingen replik in i nästa. Stillbilder runt båda räkningarna och genom kläckningen: rosa dinons mun ligger aldrig på skalhatten.
> - **Mixen:** −15,3 LUFS, topp −1,6 dBFS (Dinoland 1: −14,8 och −1,0). Malin ligger ca 12 dB över musik och effekter. `rendera-grov.sh` är oförändrat: rösten är inte mer hoptryckt än i Dinoland 1 (toppfaktor 13,4 dB mot 12,4).
> - **Läten som fortfarande ligger nära eller på Malins ord** (i bilden, därför inte flyttade): jättedinons steg under `a02`, `c10` och `c11`, rosa dinons *undrar* 0,15 s före `b01`, hennes *oj* före `c13` och äggets tassteg under samma replik, och hennes *hej* under början av `c16`. Malin ligger 11–20 dB över dem, utom tasstegen (4–6 dB, 0,1 s långa).
> - Den gamla grovfilmen utan röst: `aldre/dinon-och-flygdinon-grov-utan-rost.mp4`.
> - **Nästa steg:** Sannas ja till den här versionen. Sedan byggs den riktiga filmen i fframes med Dinolands intro och eget prenumerera-kort.

> **Natten 28–29/12:** Sannas fem anteckningar på den här filmen. Tre är gjorda i bilden (ny öppning, Rosas fötter vid boet, skaltoppen), filmen är 3:18 och ligger på kortet. Två kräver nya repliker och väntar på hennes ja: förslagen står i `manus.md`. Filmtiderna ovan gäller filmen från kl. 18.30: allt ligger nu 5,3 s senare, och slutet ytterligare 0,6 s.

> **29/12 morgon:** Sanna sa ja till de åtta nya replikerna. De är inspelade (343 tecken, 1 530 av 2 000 använda) och ligger i filmen, 3:25. Alla fem anteckningarna är avbockade. Se README.

Det som står nedanför är stegen som de skrevs före inspelningen.

> **Raderna är ändrade 27/12 och godkända av Sanna.** Tre nya: `d01-ser-inget`, `d02-visar-vagen`, `d03-titta-ut`, i Sannas egna ord 27/12: *"ja, alla tre replikerna är godkända"*. `c12` och `c13` är bara flyttade, till direkt efter `c02`. `rost.txt` har nu 28 rader, 1 187 tecken i en tagning. Taket är fortfarande 2 000 tecken med omtagningar: ta bara om enstaka rader. Inspelningen 28/12 är fri att göra.

> **Nytt 28/12 på dagen (Sannas fyra anteckningar på grovfilmen från 27/12). Replikerna i `rost.txt` är oförändrade och godkända, och inspelningen är fri att göra som planerat.** Det som skiljer för röstjobbet kl. 18.00:
>
> - **Introt läggs på av sig självt.** `rendera-grov.sh` (också med `LK_ROST=1`) lägger Dinolands intro, *Avsnitt 7*, först. Lägg inte på det en gång till. `LK_UTAN_INTRO=1` hoppar över det.
> - **Två tidslinjer:** filmtid = scentid + 5,17 s. `--tider`, stillbilderna och `film.js` räknar i scentid (utan intro), `inspelningslista.md`, filmen och Sannas anteckningar i filmtid.
> - **Scenerna är längre** (4,9 s sammanlagt): mammans kutter ligger direkt efter `c06-vingen`, och skalet spricker och faller av efter `c14-unge`. Båda ligger i tysta luckor efter repliken och flyttar sig med dess längd. Lägg inget av det under Malin.
> - **Kontrollera kläckningen** från scentid ca 2:49, inte 2:30: skalbitarna får inte täcka rosa dinons mun.
> - **`film.js` och `rendera-grov.sh` ändrades 28/12 på förmiddagen** med flit. Kopian före ändringen är `aldre/film-6-fore-sannas-fyra-punkter.js`; gå inte tillbaka till den.
> - Prenumerera-kortet ligger inte i grovfilmen än.

Körs den 28 december efter ca 16.07, när ElevenLabs har fyllts på. **Schemalagt till 28/12 kl. 18.00** (`dinoland-7-malin-28-dec`, Sanna 25/12: *"Ja, schemalägg"*), inget är gjort än. Kommandona körs från repots rot. D = `produktion/da2/dinon-och-flygdinon`.

**Godkänt av Sanna 25/12:** handlingen och replikerna (*"Ja, godkända"*), ungens utseende (*"Ja, behåll ungen"*) och Malin den 28 december för högst 2 000 tecken, omtagningar inräknade (*"Ja, med Malin"*, *"den 28e"*). Inga andra krediter.

0. **Klart 27/12:** Sanna om d01–d03: *"ja, alla tre replikerna är godkända"*. Raderna ligger i `rost.txt` i filmens ordning, 28 repliker. STOPP-rutan ovan tas bort av managersessionen.
1. **Tagningen** är `produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3`. Finns den redan (kön i `alla.py` kan ha tagit den): spela inte in igen. Kör inte medan `alla.py` går. Annars: kommandot i `inspelningslista.md`. Misslyckas anropet lämnas en tom fil, ta bort den.
2. **Dela** med `verktyg/dela-tagning.py` till `D/rost/`. Varje fil jämförs med sin rad. Lyssna extra på *flygödla* (`c02-mamma`). Omtagning bara av rader som är fel, högst tre per rad (`verktyg/eleven-repliker.py`), och räkna tecknen.
3. **Mät längderna** och skriv in dem i `rost-langd.json`. Filmen räknar om sina tider själv.
4. **Räkningarna:** lägg ordens uppmätta tider i `ord` i scenerna med `c03` och `c08` i `film.js`, så att siffran kommer när ordet sägs. Spara en kopia i `aldre/` först.
5. **Kontrollera** med `--tider`: `nabbfel` 0, `nosfolj` högst 10 mm, ingen replik in i nästa. Titta på stillbilder runt räkningarna och från 1:29 till slutet: rosa dinons mun får aldrig ritas ovanpå skalhatten.
6. **Rendera:** flytta den gamla grovfilmen till `aldre/`, sedan `LK_ROST=1 bash D/rendera-grov.sh`. Malin ska ligga tydligt över musik och effekter, inget läte på hennes ord (undantag: pipet på *"Ägget piper"*), och hela filmen ungefär lika stark som Dinoland 1. Skriptets 7,2 dB och limiter är satta för en film utan röst, så de kan behöva ändras.
7. **QA:** `bash verktyg/rendera-plats.sh bash verktyg/qa-film.sh D/dinon-och-flygdinon-grov.mp4`. Svart allra sist är kritringen.
8. **Skriv in** längd och tecken i listan, manuset och README, och lägg upp filmen: `python3 verktyg/feedback.py video dinoland-7 … --status granska`.

Efter Sannas ja till den versionen byggs den riktiga filmen i fframes, med samma intro och Dinolands eget prenumerera-kort.
