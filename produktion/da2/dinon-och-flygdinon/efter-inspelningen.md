# Dinoland 7: från inspelning till grovfilm med Malin

Körs den 28 december efter ca 16.07, när ElevenLabs har fyllts på. **Schemalagt till 28/12 kl. 18.00** (`dinoland-7-malin-28-dec`, Sanna 25/12: *"Ja, schemalägg"*), inget är gjort än. Kommandona körs från repots rot. D = `produktion/da2/dinon-och-flygdinon`.

**Godkänt av Sanna 25/12:** handlingen och replikerna (*"Ja, godkända"*), ungens utseende (*"Ja, behåll ungen"*) och Malin den 28 december för högst 2 000 tecken, omtagningar inräknade (*"Ja, med Malin"*, *"den 28e"*). Inga andra krediter.

1. **Tagningen** är `produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3`. Finns den redan (kön i `alla.py` kan ha tagit den): spela inte in igen. Kör inte medan `alla.py` går. Annars: kommandot i `inspelningslista.md`. Misslyckas anropet lämnas en tom fil, ta bort den.
2. **Dela** med `verktyg/dela-tagning.py` till `D/rost/`. Varje fil jämförs med sin rad. Lyssna extra på *flygödla* (`c02-mamma`). Omtagning bara av rader som är fel, högst tre per rad (`verktyg/eleven-repliker.py`), och räkna tecknen.
3. **Mät längderna** och skriv in dem i `rost-langd.json`. Filmen räknar om sina tider själv.
4. **Räkningarna:** lägg ordens uppmätta tider i `ord` i scenerna med `c03` och `c08` i `film.js`, så att siffran kommer när ordet sägs. Spara en kopia i `aldre/` först.
5. **Kontrollera** med `--tider`: `nabbfel` 0, `nosfolj` högst 10 mm, ingen replik in i nästa. Titta på stillbilder runt räkningarna och från 2:30 till slutet: rosa dinons mun får aldrig ritas ovanpå skalhatten.
6. **Rendera:** flytta den gamla grovfilmen till `aldre/`, sedan `LK_ROST=1 bash D/rendera-grov.sh`. Malin ska ligga tydligt över musik och effekter, inget läte på hennes ord (undantag: pipet på *"Ägget piper"*), och hela filmen ungefär lika stark som Dinoland 1. Skriptets 7,2 dB och limiter är satta för en film utan röst, så de kan behöva ändras.
7. **QA:** `bash verktyg/rendera-plats.sh bash verktyg/qa-film.sh D/dinon-och-flygdinon-grov.mp4`. Svart allra sist är kritringen.
8. **Skriv in** längd och tecken i listan, manuset och README, och lägg upp filmen: `python3 verktyg/feedback.py video dinoland-7 … --status granska`.

Efter Sannas ja till den versionen byggs den riktiga filmen i fframes, med Dinolands intro och eget prenumerera-kort.
