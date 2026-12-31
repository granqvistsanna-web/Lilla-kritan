# Rekvisita

Saker som figurerna håller i eller använder. De tas fram tillsammans allteftersom avsnitten behöver dem (högst 2 nya per avsnitt, se `format/regler.md`).

## Lägga till en sak

Skapa `rekvisita/<sak>.md` med det här formatet:

````markdown
# Glass

Kort beskrivning, varianter och vilka avsnitt saken används i.

```prompt
A single ..., simple crayon drawing, on a plain white background.
```
````

Generera: `python3 verktyg/prompt.py --sak <sak>`. Spara bilden i `assets/rekvisita/<sak>.png` och lägg till saken i tabellen nedan.

| Sak | Fil | Första avsnitt |
|---|---|---|
| Isklossarna (ABC) | [is-abc.md](is-abc.md) | Kritans ABC I |
| Igloon (ABC) | [igloo-abc.md](igloo-abc.md) | Kritans ABC I |
| Rosa bilen | [rosa-bilen.md](rosa-bilen.md) | 005 |
| Jordgubbsglass | [jordgubbsglass.md](jordgubbsglass.md) | 005 |
| Rosa flagga | [flagga-rosa.md](flagga-rosa.md) | 005 |
| Rosa blomma | [blomma-rosa.md](blomma-rosa.md) | 019 |
| Röda blomman | [blomma-rod.md](blomma-rod.md) | 013 |
| Rosa luftballong | [luftballong-rosa.md](luftballong-rosa.md) | 005 |
| Orange båten | [orange-baten.md](orange-baten.md) | 006 |
| Orange fisken | [fisk-orange.md](fisk-orange.md) | 006 |
| Orange fågeln | [fagel-orange.md](fagel-orange.md) | 006 |
| Orange flytvästen | [vast-orange.md](vast-orange.md) | 006 |
| Pumpan | [pumpa.md](pumpa.md) | 006 |
| Orange solen | [sol-orange.md](sol-orange.md) | 006 |
| Bananen | [banan.md](banan.md) | 006, 022 |
| Tunneln | [tunnel.md](tunnel.md) | Tittut med fordonen |
| Molnen över sjön | [moln.md](moln.md) | 006 |
| Öarna | [oar.md](oar.md) | 006 |
| Segelbåten | [segelbat.md](segelbat.md) | 006 |
| Bruna lastbilen | [lastbil-brun.md](lastbil-brun.md) | 007 |
| Chokladrutan | [choklad.md](choklad.md) | 007 |
| Chokladträdet | [chokladtrad.md](chokladtrad.md) | 007 v2 |
| Kolabiten | [kola.md](kola.md) | 007 |
| Kolasåsen (plask och klick) | [kolasas.md](kolasas.md) | 007 |
| Kolalandet | [kolalandet.md](kolalandet.md) | 007 |
| Vattenrutschbanan | [rutschkana.md](rutschkana.md) | 007 |
| Gosekaninen (ersatt av nallen) | [gosekanin.md](gosekanin.md) | 007 |
| Nallen | [nalle.md](nalle.md) | 007 |
| Gosedjurselefanten | [gosedjur-elefant.md](gosedjur-elefant.md) | 049 |
| Gosedjursleoparden | [gosedjur-leopard.md](gosedjur-leopard.md) | 046 |
| Kanelbullen | [kanelbulle.md](kanelbulle.md) | 007 |
| Kotten | [kotte.md](kotte.md) | 007 |
| Röda äpplet | [applet-rott.md](applet-rott.md) | 007, 013 (v3) |
| Picknickfilten | [picknickfilt.md](picknickfilt.md) | 007 |
| Korgen | [korg.md](korg.md) | 007 |
| Röda bilen | [bil-rod.md](bil-rod.md) | Shorts: gissa teckningen |
| Röda bollen | [boll-rod.md](boll-rod.md) | Shorts: gissa teckningen |
| Gröna traktorn | [traktor-gron.md](traktor-gron.md) | Shorts: gissa teckningen |
| Blå hinken | [hink-bla.md](hink-bla.md) | Shorts: gissa teckningen, 050 Kaninen bygger torn |
| Kon | [ko.md](ko.md) | Shorts: gissa teckningen |
| Rosa grisen | [gris-rosa.md](gris-rosa.md) | Shorts: gissa teckningen |
| Gröna traktorn, öppen | [traktor-gron-oppen.md](traktor-gron-oppen.md) | 014 |
| Gröna traktorn v2 | [traktor-gron-v2.md](traktor-gron-v2.md) | 014 v2 |
| Röda släpet | [slap-rott.md](slap-rott.md) | 082 |
| Ärtskidan | [artskida.md](artskida.md) | 014, ABC väska Ä (ny bild) |
| Trafikljuset | [trafikljus.md](trafikljus.md) | 014 |
| Trafikljuset v2 | [trafikljus-v2.md](trafikljus-v2.md) | 014 v2 |
| Röda brandbilen | [brandbil-rod.md](brandbil-rod.md) | 013 |
| Röda veteranbilen | [bil-rod-veteran.md](bil-rod-veteran.md) | 074 |
| Bokstavsvagnen | [bokstavsvagn.md](bokstavsvagn.md) | 074 |
| Röda ballongen | [ballong-rod.md](ballong-rod.md) | 013 |
| Gula helikoptern | [helikopter-gul.md](helikopter-gul.md) | 011 |
| Gula solhatten | [solhatt-gul.md](solhatt-gul.md) | 011 |
| Blå mopeden | [moped-bla.md](moped-bla.md) | 012 |
| Blåbären (hinken och lösa bär) | [blabar.md](blabar.md) | 012 |
| Blåklockorna | [blaklockor.md](blaklockor.md) | 012 |
| Blå bollen | [boll-bla.md](boll-bla.md) | 012 |
| Fåret | [far.md](far.md) | Shorts: gissa teckningen |
| Vita fåret (tidigare tagning) | [far-vitt.md](far-vitt.md) | Shorts: gissa teckningen |
| Bruna hönan | [hona-brun.md](hona-brun.md) | Shorts: gissa teckningen |
| Bruna hunden | [hund-brun.md](hund-brun.md) | Shorts: gissa teckningen |
| Gröna grodan | [groda-gron.md](groda-gron.md) | Shorts: gissa teckningen |
| Grå musen | [mus-gra.md](mus-gra.md) | Shorts: gissa teckningen |
| Bruna ugglan | [uggla-brun.md](uggla-brun.md) | Shorts: gissa teckningen |
| Gula biet | [bi-gult.md](bi-gult.md) | Shorts: gissa teckningen |
| Bruna igelkotten | [igelkott-brun.md](igelkott-brun.md) | Shorts: gissa teckningen |
| Orange ekorren | [ekorre-orange.md](ekorre-orange.md) | Shorts: gissa teckningen |
| Orange katten | [katt-orange.md](katt-orange.md) | Shorts: gissa teckningen |
| Röda båten | [bat-rod.md](bat-rod.md) | Shorts: gissa teckningen |
| Gula ankungen | [ankunge-gul.md](ankunge-gul.md) | Shorts: gissa teckningen (bokstäverna) |
| Blå cykelhjälmen | [cykelhjalm-bla.md](cykelhjalm-bla.md) | Shorts: gissa teckningen (bokstäverna) |
| Röda draken | [drake-rod.md](drake-rod.md) | Shorts: gissa teckningen (bokstäverna) |
| Bruna ekan | [eka-brun.md](eka-brun.md) | Shorts: gissa teckningen (bokstäverna) |
| Röda bussen (v2) | [buss-rod.md](buss-rod.md) | 013 |
| Röda cykeln | [cykel-rod.md](cykel-rod.md) | Shorts: gissa teckningen |
| Röda cykeln (v2) | [cykel-v2.md](cykel-v2.md) | Kritans ABC C, recept 3 |
| Orangea båten (v2) | [orange-baten-v2.md](orange-baten-v2.md) | 006 v2 |
| Apelsinen (v2) | [apelsin-v2.md](apelsin-v2.md) | 006 v2 |
| Bryggan (v2) | [bryggan-v2.md](bryggan-v2.md) | 006 v2, 089 |
| Gula segelbåten | [segelbat-gul.md](segelbat-gul.md) | 089 |
| Orange fisken (v2) | [fisk-orange-v2.md](fisk-orange-v2.md) | 006 v2 |
| Orange fågeln (v2) | [fagel-orange-v2.md](fagel-orange-v2.md) | 006 v2 |
| Gula fågeln | [fagel-gul.md](fagel-gul.md) | 087 |
| Röda flygplanet | [flygplan-rod.md](flygplan-rod.md) | Shorts: gissa teckningen |
| Röda flygplanet, öppet | [flygplan-oppet.md](flygplan-oppet.md) | 087 |
| Byhusen och kyrkan | [byhus.md](byhus.md) | 087 |
| Sakerna i himlen och på sjön (segelbåt, luftballong, ankor, sol) | [himlen-saker.md](himlen-saker.md) | 087 |
| Röda tåget | [tag-rod.md](tag-rod.md) | Shorts: gissa teckningen |
| Blå gungan | [gunga-bla.md](gunga-bla.md) | Shorts: gissa teckningen |
| Gungbrädan | [gungbrada.md](gungbrada.md) | Shorts: gissa teckningen |
| Gula rutschkanan | [rutschkana-gul.md](rutschkana-gul.md) | Shorts: gissa teckningen |
| Gula rutschkanan v2 | [rutschkana-gul-v2.md](rutschkana-gul-v2.md) | 097 |
| Gungställningen | [gungstallning.md](gungstallning.md) | 097 |
| Staketet v2 | [staket-v2.md](staket-v2.md) | 097 |
| Sandlådan | [sandlada.md](sandlada.md) | Shorts: gissa teckningen |
| Röda spaden | [spade-rod.md](spade-rod.md) | Shorts: gissa teckningen, 050 Kaninen bygger torn, ABC väska S |
| Bruna hästen | [hast-brun.md](hast-brun.md) | Shorts: gissa teckningen |
| Mjölkglaset | [mjolkglas.md](mjolkglas.md) | Godnattsagorna, 022 |
| Kudden | [kudde.md](kudde.md) | Godnattsagorna, Gissa teckningen (v2) |
| Golvkudden | [golvkudde.md](golvkudde.md) | 109 Vad gör älgen? |
| Pannkakorna | [pannkakor.md](pannkakor.md) | 115 Älgens vecka |
| Pottan | [potta.md](potta.md) | Godnattsagorna |
| Vällingflaskan | [vallingflaska.md](vallingflaska.md) | Godnattsagorna (lammets färd) |
| Ullsäcken | [ullsack.md](ullsack.md) | 015 |
| Strumporna | [strumpor.md](strumpor.md) | 015 |
| De blå strumporna | [strumpor-bla.md](strumpor-bla.md) | 012 |
| Stråhatten | [stratthatt.md](stratthatt.md) | 007 |
| Badkaret | [badkar.md](badkar.md) | 018 |
| Handduken | [handduk.md](handduk.md) | 018 |
| Badankan | [badanka.md](badanka.md) | 020 |
| Tvålen | [tval.md](tval.md) | 020 |
| Pallen | [pall.md](pall.md) | 020, 022 |
| Bussen | [buss.md](buss.md) | 047 |
| Snöplogen | [snoplog.md](snoplog.md) | 047 |
| Stadsgranen | [stadsgran.md](stadsgran.md) | 047 |
| Ryggsäcken | [ryggsack.md](ryggsack.md) | 047 |
| Badbåten | [badbat.md](badbat.md) | 020 |
| Bordet | [bordet.md](bordet.md) | 022 |
| Sängen | [sangen.md](sangen.md) | 026, 027 |
| Täcket | [tacket.md](tacket.md) | 026 |
| Radion | [radio.md](radio.md) | 027 |
| Gardinerna | [gardiner.md](gardiner.md) | 026, 027 |
| Sandslottet | [sandslott.md](sandslott.md) | 028, ABC väska S |
| Snäckan | [snacka.md](snacka.md) | 028 |
| Vita snäckan | [snacka-vit.md](snacka-vit.md) | 028 |
| Turkosa snäckan | [snacka-turkos.md](snacka-turkos.md) | 070 |
| Turkosa sjöhästen | [sjohast-turkos.md](sjohast-turkos.md) | 070 |
| Turkosa krabban | [krabba-turkos.md](krabba-turkos.md) | 070 |
| Turkosa påfågeln | [pafagel-turkos.md](pafagel-turkos.md) | Gissa, Mix 10 |
| Badringen | [badring.md](badring.md) | 028, ABC väska S |
| Tavlan i sovrummet | [tavla-sovrum.md](tavla-sovrum.md) | 026, 027 |
| Köksklockan | [klocka-rod.md](klocka-rod.md) | 022, 114 |
| Väggskåpet | [vaggskap.md](vaggskap.md) | 022, 030 |
| Tavlan | [tavlan.md](tavlan.md) | 030 |
| Tavlan med tomte | [tavlan-tomte.md](tavlan-tomte.md) | 038 |
| Halsduken | [halsduk.md](halsduk.md) | 038 |
| Julborsten | [tandborste-jul.md](tandborste-jul.md) | 038 |
| Julhandduken | [handduk-jul.md](handduk-jul.md) | 038 |
| Tandkrämen | [tandkramen.md](tandkramen.md) | 030 |
| Tandborstmuggen | [tandborstmuggen.md](tandborstmuggen.md) | 030 |
| Sleven | [slev.md](slev.md) | 022 |
| Stolen | [stol.md](stol.md) | 022 |
| Tallriken | [tallrik.md](tallrik.md) | 022 |
| Handfatet | [handfatet.md](handfatet.md) | 023, 025 |
| Mössan | [mossan.md](mossan.md) | 024 |
| Tygpåsen | [tygpase.md](tygpase.md) | 024 |
| Väggklockan | [klocka.md](klocka.md) | 024 |
| Tandläkarstolen | [tandlakarstolen.md](tandlakarstolen.md) | 049 |
| Tandborsten | [tandborsten.md](tandborsten.md) | 025, 055 |
| Den stora tandborsten | [tandborste-stor.md](tandborste-stor.md) | 055 |
| Muggen | [muggen.md](muggen.md) | 025 |
| Stegen | [stege.md](stege.md) | 021 |
| Röda kritan | [krita-rod.md](krita-rod.md) | 013 |
| Molnen | [moln.md](moln.md) | 013 |
| Gula stövlarna | [stovlar-gula.md](stovlar-gula.md) | 011 |
| Gula hinken | [hink-gul.md](hink-gul.md) | 011 |
| Smörgåsen | [smorgas.md](smorgas.md) | 011, ABC väska S |
| Gula blommorna | [blommor-gula.md](blommor-gula.md) | 011 |
| Kalendertavlan | [kalendertavla.md](kalendertavla.md) | Julkalendern 2026 |
| Kalenderluckan | [kalenderlucka.md](kalenderlucka.md) | Julkalendern 2026 |
| Gula stjärnan | [stjarna-gul.md](stjarna-gul.md) | Julkalendern 2026 (lucka 1) |
| Suddgummit | [suddgummi.md](suddgummi.md) | Julkalendern 2026 (lucka 1) |
| Julgranen (naken och klädd) | [julgran.md](julgran.md) | Julkalendern 2026 (lucka 1) |
| Paketet (och 11 paket med rosett) | [paket.md](paket.md) | Julkalendern 2026 (lucka 9, 24), 035 |
| Julgransfoten | [julgransfot.md](julgransfot.md) | Julkalendern 2026 (lucka 1, 9, 22) |
| Bandtrasslet | [bandtrassel.md](bandtrassel.md) | Julkalendern 2026 (lucka 9) |
| Ljusslingan (grå och tänd) | [ljusslinga.md](ljusslinga.md) | Julkalendern 2026 (lucka 22) |
| Strålen | [strale.md](strale.md) | Julkalendern 2026 (lucka 1) |
| Rosetten | [rosett.md](rosett.md) | Julkalendern 2026 (lucka 9, 24) |
| Grankvisten | [grankvist.md](grankvist.md) | Julkalendern 2026 (lucka 9) |
| Snötussen | [snotuss.md](snotuss.md) | Julkalendern 2026 (lucka 9) |
| Pepparkakshjärtat | [pepparkakshjarta.md](pepparkakshjarta.md) | Julkalendern 2026 (lucka 4) |
| Pepparkaksstjärnan | [pepparkaksstjarna.md](pepparkaksstjarna.md) | Julkalendern 2026 (lucka 4) |
| Pulkan | [pulka.md](pulka.md) | Julkalendern 2026 (lucka 5) |
| Snöflingan | [snoflinga.md](snoflinga.md) | Julkalendern 2026 (lucka 3) |
| Adventsljuset | [adventsljus.md](adventsljus.md) | Julkalendern 2026 (lucka 6, 13, 20) |
| Lågan | [laga.md](laga.md) | Julkalendern 2026 (lucka 6, 13, 20) |
| Ljusstaken | [ljusstake.md](ljusstake.md) | Julkalendern 2026 (lucka 6, 20) |
| Luciakronan | [luciakrona.md](luciakrona.md) | Julkalendern 2026 (lucka 13) |
| Julkulan | [julkula.md](julkula.md) | Julkalendern 2026 (lucka 7) |
| Spaden | [spade.md](spade.md) | Julkalendern 2026 (lucka 7) |
| Paketlocket | [paketlock.md](paketlock.md) | Julkalendern 2026 (lucka 24) |
| Säcken med paket | [sack-paket.md](sack-paket.md) | Julkalendern 2026 (lucka 5) |
| Snögubben | [snogubbe.md](snogubbe.md) | Julkalendern 2026 (lucka 8), Kritans ABC: Y (med pinnarmar) |
| Snöbollen | [snoboll.md](snoboll.md) | Julkalendern 2026 (lucka 8) |
| Moroten | [morot.md](morot.md) | Julkalendern 2026 (lucka 8), 068 |
| Fröpåsen med morot | [fropase-morot.md](fropase-morot.md) | 068 |
| Mullvaden | [mullvad.md](mullvad.md) | 068 |
| Tomteluvan | [tomteluva.md](tomteluva.md) | Julkalendern 2026 (lucka 23) |
| Dörren | [dorr.md](dorr.md) | Julkalendern 2026 (lucka 13) |
| Julskinkan | [julskinka.md](julskinka.md) | 036 |
| Tomten | [tomte.md](tomte.md) | Pusslet (jul) |
| Risgrynsgröten | [risgrynsgrot.md](risgrynsgrot.md) | Pusslet (jul) |
| Apelsinen | [apelsin.md](apelsin.md) | Ljudjakten A |
| Ananasen | [ananas.md](ananas.md) | Ljudjakten A |
| Citronen | [citron.md](citron.md) | Kritans ABC: C |
| Cirkeln | [cirkel.md](cirkel.md) | Kritans ABC: C |
| Delfinen | [delfin.md](delfin.md) | Kritans ABC: D |
| Druvorna | [druvor.md](druvor.md) | Kritans ABC: D |
| Duvan | [duva.md](duva.md) | Kritans ABC: D |
| Dörren (ABC) | [dorr-abc.md](dorr-abc.md) | Kritans ABC: D |
| Ekollonet | [ekollon.md](ekollon.md) | Kritans ABC: E |
| Ekorren (ABC) | [ekorre-abc.md](ekorre-abc.md) | Kritans ABC: E (provet av recept 3) |
| Katten (ABC) | [katt-abc.md](katt-abc.md) | Kritans ABC: E (provet av recept 3) |
| Kon (ABC) | [ko-abc.md](ko-abc.md) | Kritans ABC: B (recept 3) |
| Flaggan (ABC) | [flagga-abc.md](flagga-abc.md) | Kritans ABC: F (recept 3) |
| Grodan (ABC) | [groda-abc.md](groda-abc.md) | Kritans ABC: G (recept 3) |
| Glassen (ABC) | [glass-abc.md](glass-abc.md) | Kritans ABC: G (recept 3) |
| Jackan (ABC) | [jacka-abc.md](jacka-abc.md) | Kritans ABC: J (recept 3) |
| Juicen (ABC) | [juice-abc.md](juice-abc.md) | Kritans ABC: J (recept 3) |
| Lådan (ABC) | [lada-abc.md](lada-abc.md) | Kritans ABC: L (recept 3) |
| Lövhögen (ABC) | [lovhog-abc.md](lovhog-abc.md) | Kritans ABC: L (recept 3) |
| Stocken (ABC) | [stock-abc.md](stock-abc.md) | Kritans ABC: L (recept 3), engelska |
| Palmbladet (ABC) | [palmblad-abc.md](palmblad-abc.md) | Kritans ABC: P (recept 3), engelska |
| Gräshoppan (ABC) | [grashoppa-abc.md](grashoppa-abc.md) | Kritans ABC: G (recept 3), engelska |
| Kazoon (ABC) | [kazoo-abc.md](kazoo-abc.md) | Kritans ABC: K (recept 3), engelska |
| Jojon (ABC) | [jojo-abc.md](jojo-abc.md) | ABC Mix 3, I–L: Gissa teckningen |
| Jordgloben (ABC) | [jordglob-abc.md](jordglob-abc.md) | ABC Mix 3, I–L: pusslet |
| Leguanen (ABC) | [iguana-abc.md](iguana-abc.md) | Kritans ABC: I (recept 3), engelska |
| Gelébönan (ABC) | [gelebona-abc.md](gelebona-abc.md) | Kritans ABC: J (recept 3), engelska |
| Eldflugan (ABC) | [eldfluga-abc.md](eldfluga-abc.md) | Kritans ABC: F (recept 3), engelska |
| Halsbandet (ABC) | [halsband-abc.md](halsband-abc.md) | Kritans ABC: N (recept 3), engelska |
| Lilla Kritans flagga | [flagga-kritan.md](flagga-kritan.md) | Gissa teckningen: avslutningen (A–E, Årstiderna) |
| Enhörningen | [enhorning.md](enhorning.md) | Kritans ABC: E |
| Eken | [ek.md](ek.md) | Kritans ABC: E |
| Emun | [emu.md](emu.md) | Kritans ABC: E |
| Alligatorn | [alligator.md](alligator.md) | Kritans ABC: A (engelska) |
| Örnen (ABC) | [orn-abc.md](orn-abc.md) | Kritans ABC: E (engelska) |
| Ägget (ABC) | [agg-abc.md](agg-abc.md) | Kritans ABC: E (engelska) |
| Avokadon | [avokado.md](avokado.md) | Ljudjakten A |
| Kakan (ABC) | [kaka-abc.md](kaka-abc.md) | Kritans ABC: C på engelska |
| Röda bilen utan hjul (ABC) | [bil-abc.md](bil-abc.md) | Kritans ABC: C på engelska |
| Ambulansen | [ambulans.md](ambulans.md) | Ljudjakten A |
| Klädhängaren | [kladhangare.md](kladhangare.md) | 039 |
| Overallen | [overall.md](overall.md) | 039 |
| Mössan med öronhål | [mossa-oronhal.md](mossa-oronhal.md) | – (ersatt av pannbandet i 039) |
| De gråa vantarna | [vantar-gra.md](vantar-gra.md) | 039 |
| De rosa tumvantarna | [tumvantar-rosa.md](tumvantar-rosa.md) | 039 |
| Pannbandet | [pannband.md](pannband.md) | 039 |
| Skridskorna | [skridskor.md](skridskor.md) | 072 |
| Kälken | [kalke.md](kalke.md) | 072 |
| Månen | [manen.md](manen.md) | 073 |
| Fågelboet | [fagelbo.md](fagelbo.md) | 073 |
| Pyjamasskjortan | [pyjamasskjorta.md](pyjamasskjorta.md) | 040 |
| Pyjamasen (skjorta och byxor) | [pyjamas.md](pyjamas.md) | Gissa teckningen |
| Adventsstjärnan | [adventsstjarna.md](adventsstjarna.md) | 040 |
| Fläkten | [flakt.md](flakt.md) | 041 |
| Småfåglarna | [smafaglar.md](smafaglar.md) | 043 |
| Julkärven | [julkarve.md](julkarve.md) | 043 |
| Fröpåsen | [fropase.md](fropase.md) | 043 |
| Talgbollen | [talgboll.md](talgboll.md) | 080 |
| Kvisten | [kvist.md](kvist.md) | 044 |
| Pepparkaksformarna | [pepparkaksformar.md](pepparkaksformar.md) | 045 |
| Bakplåten | [bakplat.md](bakplat.md) | 045 |
| Ringklockan | [ringklocka.md](ringklocka.md) | 045 |
| Grytlapparna | [grytlappar.md](grytlappar.md) | 045 |
| Toarullen | [toarulle.md](toarulle.md) | 042 |
| Stetoskopet | [stetoskop.md](stetoskop.md) | 046 |
| Öronlampan | [oronlampa.md](oronlampa.md) | 046 |
| Julklappspapperet | [julklappspapper.md](julklappspapper.md) | 048 |
| Krukan (julstjärna) | [kruka.md](kruka.md) | 051 |
| Kaktusen (i kruka) | [kaktus.md](kaktus.md) | 053 |
| Formlådan | [formlada.md](formlada.md) | 053 |
| Klossarna (cirkel, fyrkant, trekant) | [klossar.md](klossar.md) | 053 |
| Blåbärsbusken | [blabarsbuske.md](blabarsbuske.md) | 059 |
| Stubben | [stubbe.md](stubbe.md) | 059 |
| Gula solen | [sol-gul.md](sol-gul.md) | 062 |
| Rosa glassen | [glass-rosa.md](glass-rosa.md) | 062 |
| Löven (orange, röd, gul, brun) | [lov.md](lov.md) | 063 |
| Gula tulpanen | [tulpan-gul.md](tulpan-gul.md) | 065 |
| Vattenkannan | [vattenkanna.md](vattenkanna.md) | 065, ABC väska S |
| Skottkärran | [skottkarra.md](skottkarra.md) | 069 |
| Krattan | [kratta.md](kratta.md) | 069 |
| Humlan (ABC) | [humla-abc.md](humla-abc.md) | ABC H |
| Kalaskakan (ABC) | [kalaskaka-abc.md](kalaskaka-abc.md) | ABC K |
| Kronan (ABC) | [krona-abc.md](krona-abc.md) | ABC K |
| Lila cykeln | [cykel-lila.md](cykel-lila.md) | 008 |
| Lila cykelhjälmen | [hjalm-lila.md](hjalm-lila.md) | 008 |
| Lila tulpanen | [tulpan-lila.md](tulpan-lila.md) | 008 |
| Rampen | [ramp.md](ramp.md) | 008 |
| Kistan (ABC) | [kista.md](kista.md) | Kritans ABC: N (recept 3) |
| Nyckeln (ABC) | [nyckel.md](nyckel.md) | Kritans ABC: N (recept 3) |
| Osten (ABC) | [ost.md](ost.md) | Kritans ABC: O (recept 3) |
| Oxen (ABC) | [oxe.md](oxe.md) | Kritans ABC: O (recept 3) |
| Paraplyet (ABC) | [paraply.md](paraply.md) | Kritans ABC: P (recept 3), 078 |
| Svampparaplyet | [paraply-skog.md](paraply-skog.md) | 102 |
| Pingvinen (ABC) | [pingvin.md](pingvin.md) | Kritans ABC: P (recept 3) |
| Quilten (ABC) | [quilt.md](quilt.md) | Kritans ABC: Q (recept 3) |
| Quetzalen (ABC) | [quetzal.md](quetzal.md) | Kritans ABC: Q (recept 3) |
| Åran (ABC) | [ara.md](ara.md) | Kritans ABC: Å (recept 3) |
| Ålen (ABC) | [al-abc.md](al-abc.md) | Kritans ABC: Å (recept 3) |
| Ångbåten | [angbat.md](angbat.md) | Kritans ABC: Å (recept 3) |
| Äppelkakan (ABC) | [appelkaka.md](appelkaka.md) | Kritans ABC: Ä (recept 3), ABC väska Ä |
| Ärtpåsen | [artpase.md](artpase.md) | ABC väska Ä |
| Ön (ABC) | [o-abc.md](o-abc.md) | Kritans ABC: Ö (recept 3) |
| Vaxkritan (ABC) | [vaxkrita.md](vaxkrita.md) | Kritans ABC: X (recept 3) |
| Kexet (ABC) | [kex.md](kex.md) | Kritans ABC: X (recept 3) |
| Yllemössan (ABC) | [yllemossa.md](yllemossa.md) | Kritans ABC: Y (recept 3) |
| Yllevantarna (ABC) | [yllevante.md](yllevante.md) | Kritans ABC: Y (recept 3) |
| Yoghurten (ABC) | [yoghurt.md](yoghurt.md) | Kritans ABC: Y (recept 3) |
| Quinoaskålen | [quinoa.md](quinoa.md) | Kritans ABC: Q (recept 3) |
| Walkie-talkien | [walkie-talkie.md](walkie-talkie.md) | Kritans ABC: W (recept 3) |
| Broccolin | [broccoli.md](broccoli.md) | Kritans ABC: W (recept 3) |
| Paprikan | [paprika.md](paprika.md) | Kritans ABC: W (recept 3) |
| Yllefilten (ABC) | [yllefilt.md](yllefilt.md) | Kritans ABC: Y (recept 3) |
| Zeppelinaren (ABC) | [zeppelinare.md](zeppelinare.md) | Kritans ABC: Z (recept 3) |
| Zucchinin (ABC) | [zucchini.md](zucchini.md) | Kritans ABC: Z (recept 3) |
| Ladugården | [ladugard.md](ladugard.md) | 075 |
| Hötussen | [hotuss.md](hotuss.md) | 075 |
| Höet i hönshuset | [ho-honshus.md](ho-honshus.md) | 084 |
| Redskapen i hönshuset | [redskap-honshus.md](redskap-honshus.md) | 084 |
| Äppelskrutten | [appelskrutt.md](appelskrutt.md) | 075 |
| Kon (fyra ben, rund) | [ko-fyra.md](ko-fyra.md) | 075 |
| Grisen (fyra ben, rund) | [gris-fyra.md](gris-fyra.md) | 075 |
| Lejonet (fyra ben, mjuk rektangel) | [lejon-fyra.md](lejon-fyra.md) | Kritans resa |
| Elefanten (fyra ben, mjuk rektangel) | [elefant-fyra.md](elefant-fyra.md) | Kritans resa |
| Lejonet (i profil, målade ben) | [lejon-sida.md](lejon-sida.md) | Kritans resa |
| Strutsen (två ben, böjbar hals) | [struts-tva.md](struts-tva.md) | Kritans resa |
| Flodhästen (i profil, målade ben) | [flodhast-fyra.md](flodhast-fyra.md) | Kritans resa |
| Isbjörnen (i profil, målade ben) | [isbjorn-fyra.md](isbjorn-fyra.md) | Kritans resa (106) |
| Noshörningen (i profil, målade ben) | [noshorning-fyra.md](noshorning-fyra.md) | Kritans resa |
| Igelkotten som boll (i profil) | [igelkott-boll.md](igelkott-boll.md) | Kritans resa (111) |
| Älgen (i profil) | [alg-fyra.md](alg-fyra.md) | Kritans resa (111) |
| Haren (i profil, sitter) | [hare-skog.md](hare-skog.md) | Kritans resa (111) |
| Ugglan (sitter på en gren) | [uggla-parl.md](uggla-parl.md) | Kritans resa (111) |
| Ekorren (i profil, sitter upprätt) | [ekorre-skog.md](ekorre-skog.md) | Kritans resa (111) |
| Krokodilen (i profil, målade ben) | [krokodil-fyra.md](krokodil-fyra.md) | Kritans resa (110) |
| Giraffen (i profil, hals och huvud i en bit) | [giraff-fyra.md](giraff-fyra.md) | 104 |
| Vattenhålet | [vattenhal.md](vattenhal.md) | 104 |
| Den bruna ryggsäcken (regnbågsmärke) | [ryggsack-brun.md](ryggsack-brun.md) | Kritans resa, utsidan (104) |
| Den lilla fågeln (två ben, dricker) | [fagel-liten.md](fagel-liten.md) | 104 |
| Zebran (i profil, målade ben) | [zebra-fyra.md](zebra-fyra.md) | 104 |
| Vita räven (i profil, målade ben) | [rav-vit-fyra.md](rav-vit-fyra.md) | 106 |
| Sälen (i profil, grå) | [sal-gra.md](sal-gra.md) | Kritans resa (106) |
| Albatrossen (i profil, vingar som fälls ut) | [albatross.md](albatross.md) | Kritans resa (119) |
| Sjöelefanten (i profil, på magen) | [sjoelefant.md](sjoelefant.md) | Kritans resa (119) |
| Späckhuggaren (upprätt i vattnet) | [spackhuggare.md](spackhuggare.md) | Kritans resa (119) |
| Pingvinen som docka (i profil) | [pingvin-docka.md](pingvin-docka.md) | Kritans resa (119) |
| Valen (i profil, blå) | [val-bla.md](val-bla.md) | 106 |
| Apan (huvudet framifrån, hänger) | [apa-brun.md](apa-brun.md) | Kritans resa (107) |
| Sengångaren (i profil, hänger) | [sengangare.md](sengangare.md) | Kritans resa (107) |
| Papegojan (i profil, röd) | [papegoja-rod.md](papegoja-rod.md) | Kritans resa (107) |
| Grodan (i profil, trädgroda) | [groda-tradgroda.md](groda-tradgroda.md) | Kritans resa (107) |
| Lammet (fyra ben, trekvart) | [lamm-fyra.md](lamm-fyra.md) | 075 |
| Åsnan (fyra ben, trekvart) | [asna-fyra.md](asna-fyra.md) | 076 |
| Katten (fyra ben, från sidan) | [katt-fyra.md](katt-fyra.md) | 076 |
| Kattungarna (fyra ben, orange, grå, svartvit) | [kattunge-fyra.md](kattunge-fyra.md) | 076 |
| Hunden (fyra ben, rund) | [hund-fyra.md](hund-fyra.md) | 076 |
| Hästen (fyra ben, trekvart) | [hast-fyra.md](hast-fyra.md) | 076 |
| Hönan (trekvart) | [hona-fyra.md](hona-fyra.md) | 075 |
| Kycklingen (trekvart) | [kyckling-tre.md](kyckling-tre.md) | 075 |
| Stallet | [stall.md](stall.md) | 076 |
| Stationshuset | [stationshus.md](stationshus.md) | 083 |
| Blomgrupperna | [blomgrupper.md](blomgrupper.md) | 083 |
| Grästuvorna | [grastuvor.md](grastuvor.md) | 083 |
| Hundkojan | [hundkoja.md](hundkoja.md) | 076 |
| Kattluckan | [kattlucka.md](kattlucka.md) | 076 |
| Ladugården med plats för kattluckan | [ladugard-lucka.md](ladugard-lucka.md) | 076 |
| Mjölkhinken | [mjolkhink.md](mjolkhink.md) | 077 |
| Den stora skålen | [skal-stor.md](skal-stor.md) | 077 |
| Mjölkpallen | [mjolkpall.md](mjolkpall.md) | 077 |
| Gula giraffen | [giraff-gul.md](giraff-gul.md) | Gissa G (ABC-mix A–J) |
| Vita isbjörnen | [isbjorn-vit.md](isbjorn-vit.md) | Gissa I (ABC-mix A–J) |
| Gröna draken | [drake-gron.md](drake-gron.md) | Gissa D (ABC-mix A–J) |
| Kojan | [koja.md](koja.md) | 078 |
| Ekorren med svansen som paraply | [ekorre-regn.md](ekorre-regn.md) | – (struken ur 078, sparad) |
| Musen i boken | [mus-bok.md](mus-bok.md) | – (ersatt av den runda i 078, sparad) |
| Musen (fyra ben, rund) | [mus-fyra.md](mus-fyra.md) | 078 |
| Den lilla dinon (fyra ben, rund) | [dino-fyra.md](dino-fyra.md) | 099 |
| Syskonen (fyra ben, rund, Kritans dinoäventyr) | [dino-syskon.md](dino-syskon.md) | 101 |
| Igelkotten (fyra ben, rund) | [igelkott-fyra.md](igelkott-fyra.md) | 078 |
| Fågelskrämman | [fagelskramma.md](fagelskramma.md) | 080 |
| Lyktan | [lyktan.md](lyktan.md) | 079 |
| Högaffeln | [hogaffel.md](hogaffel.md) | 090 |
| Grävskopan | [gravskopa.md](gravskopa.md) | 091 |
| Tippbilen | [tippbil.md](tippbil.md) | 091 |
| Kranen | [kran.md](kran.md) | 091 |
| Bajshögen | [bajshog.md](bajshog.md) | 090 |
| Lampan på stolpen | [lampa-stolpe.md](lampa-stolpe.md) | 093 |
| Jordgubben | [jordgubbe.md](jordgubbe.md) | 094, 095, Tittut med frukterna |
| Päronet | [paron.md](paron.md) | 095 |
| Blåbärsklungan | [blabar-klunga.md](blabar-klunga.md) | 095 |
| Dinoboet | [dinobo.md](dinobo.md) | 099 |
| Träbron | [bro-tra.md](bro-tra.md) | 099, 100 |
| Stenarna (dino) | [stenar-dino.md](stenar-dino.md) | 101 |
| Fotspåret (dino) | [fotspar-dino.md](fotspar-dino.md) | 101 |
| Kritans karta (dino) | [karta-dino.md](karta-dino.md) | 101 |
| Trollsländan | [trollslanda.md](trollslanda.md) | 101 |
| Ladan med öppna dörrar | [ladan-oppen.md](ladan-oppen.md) | 105 |
| Resväskan (öppen, stängd, uppifrån med fyra fack) | [resvaska.md](resvaska.md) | ABC väska B (Kritans ABC recept 4) |
| Bänken | [bank.md](bank.md) | ABC väska B (Kritans ABC recept 4) |
| Kartan (utvikt, med stig och kryss) | [karta.md](karta.md) | ABC väska K (Kritans ABC recept 4) |
| Korven | [korv.md](korv.md) | ABC väska K (Kritans ABC recept 4) |
| Sandalerna, gula | [sandaler-gula.md](sandaler-gula.md) | ABC väska S (Kritans ABC recept 4) |
| Väckarklockan | [vackarklocka.md](vackarklocka.md) | ABC väska K (Kritans ABC recept 4) |
| Tältet (uppslaget och i sin påse) | [talt.md](talt.md) | ABC väska K (Kritans ABC recept 4) |
| Dunfjädern | [dunfjader.md](dunfjader.md) | ABC väska K (Kritans ABC recept 4) |
| Popcornen (i bägare och lösa) | [popcorn.md](popcorn.md) | ABC väska P (Kritans ABC recept 4) |
| Pepparkaksgubben | [pepparkaksgubbe.md](pepparkaksgubbe.md) | ABC väska P (Kritans ABC recept 4) |
| Tröjan, turkos med gula ränder | [troja.md](troja.md) | ABC väska T (Kritans ABC recept 4) |
| Kalastutan (ihoprullad och utrullad) | [tuta.md](tuta.md) | ABC väska T (Kritans ABC recept 4) |
| Tårtan | [tarta.md](tarta.md) | ABC väska T (Kritans ABC recept 4) |
| Röda tåget (ABC) | [tag-rott-abc.md](tag-rott-abc.md) | ABC väska T (Kritans ABC recept 4) |
| Mackan (rund, och påläggen lösa) | [macka.md](macka.md) | ABC väska M (Kritans ABC recept 4) |
| Halva melonen | [melon-halv.md](melon-halv.md) | ABC väska M (Kritans ABC recept 4) |
| Blå mopeden (ABC) | [moped-bla-abc.md](moped-bla-abc.md) | ABC väska M (Kritans ABC recept 4) |
| Roboten | [robot.md](robot.md) | ABC väska R (Kritans ABC recept 4) |
| Rosen | [ros.md](ros.md) | ABC väska R (Kritans ABC recept 4) |
| Löken | [lok.md](lok.md) | ABC väska L (Kritans ABC recept 4) |
| Gosedjurslejonet | [gosedjur-lejon.md](gosedjur-lejon.md) | ABC väska L (Kritans ABC recept 4) |
| Luftballongen med bred korg | [luftballong-korg.md](luftballong-korg.md) | ABC väska L (Kritans ABC recept 4) |
| Reflexvästen | [reflexvast.md](reflexvast.md) | ABC väska V (Kritans ABC recept 4) |
| Våfflan | [vaffla.md](vaffla.md) | ABC väska V (Kritans ABC recept 4) |
| Gurkan | [gurka.md](gurka.md) | ABC väska G (Kritans ABC recept 4) |
| Gaffeln | [gaffel.md](gaffel.md) | ABC väska G (Kritans ABC recept 4) |
| Glasögonen | [glasogon.md](glasogon.md) | ABC väska G (Kritans ABC recept 4) |
| Hängmattan | [hangmatta.md](hangmatta.md) | ABC väska G (Kritans ABC recept 4) |
| Blårutiga duken | [duk-rutig.md](duk-rutig.md) | ABC väska D (Kritans ABC recept 4) |
| Dominobrickorna | [dominobrickor.md](dominobrickor.md) | ABC väska D (Kritans ABC recept 4) |
| Vindsnurran | [vindsnurra.md](vindsnurra.md) | ABC väska D (Kritans ABC recept 4) |
| Diademet med hjärtan | [diadem-hjartan.md](diadem-hjartan.md) | ABC väska D (Kritans ABC recept 4) |
| Runda dynan | [dyna-rund.md](dyna-rund.md) | ABC väska D (Kritans ABC recept 4) |
| Fiskespöet | [fiskespo.md](fiskespo.md) | ABC väska F (Kritans ABC recept 4) |
| Flytvästen | [flytvast.md](flytvast.md) | ABC väska F (Kritans ABC recept 4) |
| Träbåten | [bat-trabat.md](bat-trabat.md) | ABC väska F (Kritans ABC recept 4) |
| Ficklampan | [ficklampa.md](ficklampa.md) | ABC väska F (Kritans ABC recept 4) |
| Flaskan med brevet | [flaska-brev.md](flaska-brev.md) | ABC väska F (Kritans ABC recept 4) |
| Flotten | [flotte.md](flotte.md) | ABC väska F (Kritans ABC recept 4) |
| Nappen | [napp.md](napp.md) | ABC väska N (Kritans ABC recept 4) |
| Näsduken | [nasduk.md](nasduk.md) | ABC väska N (Kritans ABC recept 4) |
| Noshörningen, ett gosedjur | [gosedjur-noshorning.md](gosedjur-noshorning.md) | ABC väska N (Kritans ABC recept 4) |
| Nudlarna | [nudlar-skal.md](nudlar-skal.md) | ABC väska N (Kritans ABC recept 4) |
| Nattlampan | [nattlampa.md](nattlampa.md) | ABC väska N (Kritans ABC recept 4) |
| Sängbordet | [sangbord.md](sangbord.md) | ABC väska N (Kritans ABC recept 4) |
| Hopprepet | [hopprep.md](hopprep.md) | ABC väska H (Kritans ABC recept 4) |
| Hinken man kan ropa i | [hink-oppen.md](hink-oppen.md) | ABC väska H (Kritans ABC recept 4) |
| Höbalen | [ho-bal.md](ho-bal.md) | ABC väska H (Kritans ABC recept 4) |
| Hårborsten | [harborste.md](harborste.md) | ABC väska H (Kritans ABC recept 4) |
| Sadeln | [sadel.md](sadel.md) | ABC väska H (Kritans ABC recept 4) |
| Gunghästen | [gunghast.md](gunghast.md) | ABC väska H (Kritans ABC recept 4) |
| Hårtofsen | [hartofs.md](hartofs.md) | ABC väska H (Kritans ABC recept 4) |
| Sadelbocken | [sadelbock.md](sadelbock.md) | ABC väska H (Kritans ABC recept 4) |
| Armpuffarna | [armpuffar.md](armpuffar.md) | ABC väska A (Kritans ABC recept 4) |
| Armbandet | [armband.md](armband.md) | ABC väska A (Kritans ABC recept 4) |
| Gummialligatorn | [alligator-gummi.md](alligator-gummi.md) | ABC väska A (Kritans ABC recept 4) |
| Luftmadrassen | [luftmadrass.md](luftmadrass.md) | ABC väska A (Kritans ABC recept 4) |
| Ankan att åka på | [anka-uppblasbar.md](anka-uppblasbar.md) | ABC väska A (Kritans ABC recept 4) |
