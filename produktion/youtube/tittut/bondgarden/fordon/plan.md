# Tittut med fordonen på bondgården (plan)

**Status:** idén godkänd av Sanna 2026-12-17 ("Alla tre", tillsammans med snön och frukten). Malins tagning inspelad 2026-12-17 (v4, delad i `assets/ljud/roster/tittut/fordon-gard/`, källan `tagning.mp3` där; snittet mellan `namn-2` och `namn-3` flyttat för hand till 1,09 s, det föll mitt i "Tippbilen"). Första versionen byggd 2026-12-17 (`index.html`, ca 1:58 med slutkortet), väntar på Sanna. Ur `produktion/youtube/kanal-en/usa-research-2026-12-17.md`, idé 3 (formatet lånat från korta tittut-sånger, inget annat).

Recept v3 i [`format/tittut.md`](../../../../../format/tittut.md): bakom, under, i, ett bus per runda, klipp till närbilder, finalen. Ca 1:25 + 10 s slutkort. Short: runda 1 + finalen (`kort: [0, 'final']`), ca 30 s.

**Skillnad mot de andra tittut-filmerna:** tre fordon gömmer sig, ett per runda, i stället för ett djur. Varje runda börjar med ljudet och en del som sticker fram, som i [`format/kritans-fordon.md`](../../../../../format/kritans-fordon.md), så barnet lär sig namnet. Fordonen är statister (inget ansikte, pratar inte), så regeln om högst 3 figurer håller. Motorn (`tittut.js`) behöver en ny väg för en ny gömmare per runda och för retning med ljud + del i stället för öron.

- **Plats:** ängen (`assets/bakgrunder/angen/angen.png`) med ladugården, höet och tunneln som saker. Bondgårdens platta är v1 (en gul ladugårdsvägg med målad höstack) och passade inte; ändrat av Claude 2026-12-17.
- **Byggt utan tittut.js:** fordonen är inga riggade djur, så `index.html` har en egen liten tidslinje på `kit.js` och kortet kopierat ur `tittut.js`. Fordonen kör alltid bakom sakerna (fast djup). Grävskopan sänker armen bakom höet så att den ryms, och rullar fram en bit på "ut" så att skopan med hö syns. Sakerna poppar bort före finalen, så att "Så nära!" och tutet händer på den tomma ängen.
- **Musik:** tittut-jingeln och kortet i introt, `abc-bad-lang.m4a` lågt (ca 0,15–0,2) under. Ingen ny musik.

## Rundorna

| Runda | Gömställe | Fordon | Retas | Bus |
|---|---|---|---|---|
| bakom | ladugården (`ladugard`) | traktorn (`traktor-gron-v2`, korten från 082) | motorljud, bakhjulet sticker ut | – |
| under | höet, en stor höhög (`hotuss` förstorad) | grävskopan (riggen från 091) | höet buktar, skopan nickar | upp med hö på skopan, skakar av det |
| i | [tunneln](../../../../../rekvisita/tunnel.md) (`tunnel/cut/tunnel.png`, ny 2026-12-17) | tippbilen (riggen från 091) | flaket syns i ena änden och backar in | kommer ut i andra änden |

**Finalen:** traktorn kör fram mot kameran tills den gröna motorhuven fyller bilden, *"Så nära!"*, backar, tutar, *"Tittut!"*. Sedan tutar alla tre i rad, Malin säger namnen, hej då.

## Ljud
`tuta-tut`, `grav`, `brum`, `prassel-ho`, `pop`, `glitter`, traktor- och tippbilsljuden från 082 och 091. Inga krascher.

## Öppet
1. **Tunneln** finns (Flow, tagning 1 vald av Claude 2026-12-17, tagning 2 i `original/`). Valvens mått och hur tippbilen läggs mellan valvet och kullen står i `rekvisita/tunnel.md`.
2. Grävskopans och tippbilens riggar (`assets/rekvisita/gravskopa`, `tippbil`) ska vara godkända i 091 först.

## Repliker
[`rost.txt`](rost.txt). Engelsk titel (efter svenskt godkännande):
`Peekaboo Trucks! 🚜 Tractor, Digger and Dump Truck Peekaboo for Toddlers | Tiny Crayon TV`
