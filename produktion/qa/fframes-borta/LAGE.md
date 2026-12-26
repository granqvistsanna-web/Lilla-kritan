# Försvunna figurer i fframes-filmerna (klar 26/12 kl. 12.33)

Sanna 26/12: *"kolla de färdiga fframes-filmerna efter försvunna figurer"*. Alla 64 filmer är mätta med `verktyg/qa-borta.py`. 1 223 misstankar, alla tittade på (före, under och efter). **Två riktiga fel**, båda en enda bildruta. Resten är vinkningar, blinkningar, hopp, textremsor och kritsvep som ska vara där.

| Film | Tid | Fel | Rättning |
|---|---|---|---|
| **123 Bussen till Madagaskar** (förhandsvisning) | 3:39.30, ruta 6579 | Nallen saknas i första rutan efter klippet till bussfönstret (`bilder/123-nallen-3-39.jpg`). Det är så ett tapp vid hög last ser ut, men ingen renderlogg finns kvar som visar det. | Filmen renderas om när Malins röst läggs in efter 28/12. Värm shadrarna, spara loggen och mät igen. |
| **103 Vad gör djuren?** (svenska) | 2:49.40, ruta 5082 | Lammet står kvar vid gungan i första rutan efter klippet och är sedan gömt bakom rutschkanan (`bilder/103-lammet-2-49.jpg`). Inget tapp: figuren byter plats en ruta efter klippet. | Hör till koden, se `Gommer` i `103-…/fframes/src/djur.rs`. Kräver en kort omrendering. |

Engelska och polska 103 är kontrollerade i samma klipp och har inte felet.

**Mätningen ser inte:** saker mindre än 0,4 % av bilden, något som är borta längre än 1,5 s, och en figur som saknas i en hel bild mellan två klipp. Filmer som renderas efter 26/12 behöver mätas på nytt.

Kör: `python3 verktyg/qa-borta.py FILM … --bilder MAPP` (ca 25 min för alla 64 med tre i taget).

## Alla filmer att mäta
```
091 avsnitt/091-leoparden-bygger-en-lekplats-i-boken/fframes/film/091-1219-v6.mp4
091-de avsnitt/091-leoparden-bygger-en-lekplats-i-boken/film/avsnitt-091-de.mp4
091-en avsnitt/091-leoparden-bygger-en-lekplats-i-boken/film/avsnitt-091-en.mp4
094 avsnitt/094-frukten-dansar/scener/frukten/frukten.mp4
097 avsnitt/097-motsatser-i-boken-2/fframes/film/097-v7-musik.mp4
099 avsnitt/099-dinon-och-agget-i-boken/film/avsnitt-099.mp4
099-en avsnitt/099-dinon-och-agget-i-boken/film/avsnitt-099-en.mp4
099-pl avsnitt/099-dinon-och-agget-i-boken/film/avsnitt-099-pl.mp4
102 avsnitt/102-tittut-i-skogen/storyboard/animatik.mp4
103 avsnitt/103-vad-gor-djuren-i-boken/film/avsnitt-103.mp4
103-en avsnitt/103-vad-gor-djuren-i-boken/film/avsnitt-103-en.mp4
103-pl avsnitt/103-vad-gor-djuren-i-boken/film/avsnitt-103-pl.mp4
105 avsnitt/105-blunda-blunda/film/blunda-blunda.mp4
109 avsnitt/109-vad-gor-algen/scener/papperet/papperet.mp4
112 avsnitt/112-vad-gor-kaninen/film/vad-gor-kaninen-text.mp4
113 avsnitt/113-borsta-tanderna-i-tva-minuter/film/113-forhandsvisning-tandkram-hel.mp4
114 avsnitt/114-kaninens-dag/film/114-forhandsvisning-utan-rost.mp4
114-rorelser avsnitt/114-kaninens-dag/rorelser/rorelser-prov.mp4
115 avsnitt/115-algens-vecka/film/algens-vecka-snabb-text.mp4
116 avsnitt/116-borsta-tanderna-pa-bondgarden/film/116-borsta-tanderna-pa-bondgarden.mp4
120 avsnitt/120-bussen-till-havet/film/avsnitt-120-forhandsvisning-text.mp4
MIX-gissa-ljudet produktion/youtube/mix/gissa-ljudet-liggande/gissa-ljudet-liggande.mp4
MIX-gissa-ljudet-en produktion/youtube/mix/gissa-ljudet-liggande/gissa-ljudet-liggande-en.mp4
MIX-gissa-ljudet-hemma produktion/youtube/mix/gissa-ljudet-hemma/gissa-ljudet-hemma.mp4
MIX-gissa-ljudet-hemma-en produktion/youtube/mix/gissa-ljudet-hemma/gissa-ljudet-hemma-en.mp4
MIX-gissa-ljudet-musikinstrument produktion/youtube/mix/gissa-ljudet-musikinstrument/gissa-ljudet-musikinstrument.mp4
MIX-gissa-ljudet-musikinstrument-en produktion/youtube/mix/gissa-ljudet-musikinstrument/gissa-ljudet-musikinstrument-en.mp4
MIX-gissa-ljudet-v2 produktion/youtube/mix/gissa-ljudet-v2/gissa-ljudet-v2.mp4
MIX-gissa-ljudet-v2-en produktion/youtube/mix/gissa-ljudet-v2/gissa-ljudet-v2-en.mp4
abc-i-l-pussel produktion/youtube/pussel/pussel-abc-i-l-hd-rust.mp4
short-109-1-staende avsnitt/109-vad-gor-algen/shorts/01-gungar-staende.mp4
short-109-2-staende avsnitt/109-vad-gor-algen/shorts/02-gungar-kaninen-nej-staende.mp4
short-109-3-staende avsnitt/109-vad-gor-algen/shorts/03-god-natt-algen-staende.mp4
short-algen-rutschkana produktion/youtube/shorts/algen-rutschkana/algen-rutschkana-forhandsvisning.mp4
short-algen-rutschkana-staende produktion/youtube/shorts/algen-rutschkana/algen-rutschkana.mp4
104 produktion/kritans-resa/nalle-flow/film/avsnitt-104-flow-nalle.mp4
104-en-fframes produktion/kritans-resa/nalle-flow/film/avsnitt-104-en-fframes.mp4
106 avsnitt/106-bussen-till-isen/film/avsnitt-106-forhandsvisning.mp4
107 avsnitt/107-bussen-till-djungeln/film/avsnitt-107-forhandsvisning.mp4
108 avsnitt/108-bussen-till-bondgarden/film/avsnitt-108-forhandsvisning.mp4
110 avsnitt/110-bussen-till-floden/film/avsnitt-110-forhandsvisning.mp4
121 produktion/youtube/tittut/bondgarden/fordon/fframes/film/fordon-c-v2.mp4
122 avsnitt/122-bussen-till-hagen/film/avsnitt-122-forhandsvisning-text.mp4
123 avsnitt/123-bussen-till-madagaskar/film/avsnitt-123-forhandsvisning-text.mp4
ABC-aa3 produktion/youtube/alfabet/abc-aa-recept-3/abc-aa-recept-3.mp4
ABC-ae3 produktion/youtube/alfabet/abc-ae-recept-3/abc-ae-recept-3.mp4
ABC-b4 produktion/youtube/alfabet/packa-b/film/packa-b-snabb.mp4
ABC-k4 produktion/youtube/alfabet/abc-vaska/k/film/abc-vaska-k-snabb.mp4
ABC-l4 produktion/youtube/alfabet/abc-vaska/l/film/abc-vaska-l-snabb.mp4
ABC-m4 produktion/youtube/alfabet/abc-vaska/m/film/abc-vaska-m-snabb.mp4
ABC-oe3 produktion/youtube/alfabet/abc-oe-recept-3/abc-oe-recept-3.mp4
ABC-p4 produktion/youtube/alfabet/abc-vaska/p/film/abc-vaska-p-snabb.mp4
ABC-r3 produktion/youtube/alfabet/abc-r-recept-3/abc-r-recept-3.mp4
ABC-r4 produktion/youtube/alfabet/abc-vaska/r/film/abc-vaska-r-snabb.mp4
ABC-s3 produktion/youtube/alfabet/abc-s-recept-3/abc-s-recept-3.mp4
ABC-s4 produktion/youtube/alfabet/abc-vaska/s/film/abc-vaska-s-snabb.mp4
ABC-t3 produktion/youtube/alfabet/abc-t-recept-3/abc-t-recept-3.mp4
ABC-t4 produktion/youtube/alfabet/abc-vaska/t/film/abc-vaska-t-snabb.mp4
ABC-u3 produktion/youtube/alfabet/abc-u-recept-3/abc-u-recept-3.mp4
ABC-v3 produktion/youtube/alfabet/abc-v-recept-3/abc-v-recept-3.mp4
ABC-x3 produktion/youtube/alfabet/abc-x-recept-3/abc-x-recept-3.mp4
ABC-y3 produktion/youtube/alfabet/abc-y-recept-3/abc-y-recept-3.mp4
ABC-z3 produktion/youtube/alfabet/abc-z-recept-3/abc-z-recept-3.mp4
mix-resa produktion/youtube/mix/resa-mix/resa-mix.mp4
```
