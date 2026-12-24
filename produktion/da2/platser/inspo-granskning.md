# Dalen mot inspirationsbilden: bild och teknik

2026-12-24. Jämfört: skisserna i [`stills/landskap-skiss/`](stills/landskap-skiss/ark.jpg) (Sanna: *"i like all"*), [inspirationsbilden](forlaga-inspo/inspo-dalen.jpg) och Dinoland 1 vid 0:20.
Sannas fråga: *"consider improvement areas or polish. also consider animation techniqes for this kind of video. whats flexible and visually stunning"*.
L = ljushet 0–100, C = färgstyrka, mätt i bilderna. Resten är min bedömning.

**Kort svar:** landformerna är rätt, men varje plats står ensam på en grön matta. Inspirationsbilden binder ihop dem med tre saker: skog och berg i flera djup, en flod och små djur som visar hur stort allt är. Behåll målade kort i three.js som grund och lägg till ett lager långt bort, bäcken och en översiktsbild.

## Del 1: bilden

### Vad inspirationsbilden gör som skisserna saknar

| | Inspirationsbilden | Skisserna |
|---|---|---|
| **Djup i skogen** | nära skog L 45, skog längre bort L 61, bergen längst bort L 75 och nästan utan färg (C 9). Formerna blir enklare bakåt | ett enda djup per plats. I `dal.js` står korten 9,5–13 m bort och horisonten 50 m bort, med **ingenting emellan** |
| **Något som binder ihop** | floden går från förgrunden till horisonten, förbi skog, äng och raviner | varje plats börjar och slutar för sig |
| **Massor** | skogen är *en* form, bara några palmer i kanten är ritade var för sig | 1b har en rad lika starka stammar |
| **Överlapp** | skog framför sjö, klippa framför klippa | saken står fritt med gräs runt om |
| **Skala** | små djur gör dalen stor | bara våra två dinor, alltid lika stora |
| **Översikt** | man ser hela världen på en gång | bara remsan `hela-dalen.jpg`, rakt från sidan |

### Vad vi inte ska ta med

| I inspirationsbilden | Varför inte |
|---|---|
| Många små träd, buskar och vass | *"less is more"*. Dinoland 1 har himmel, ett lågt band, slät äng och några få saker |
| Tunn mörk linje och fina detaljer | en blek, detaljrik skog föll redan i avsnitt 3 (*"it looks bad"*). Kraftig krita gäller |
| Vyn uppifrån i berättelsen | receptet säger ögonhöjd. Den är bara till för översiktsbilden |
| Flockar överallt och djupa raviner | högst en liten grupp långt bort. Ravinen blir bergvägg med en ljus, grund grotta |

**Berg och vulkaner är ok** (Sanna 24/12 kväll: *"berg och vulkaner ok"*, ersätter *"remove the moutain in bg i dont like it"*). Så att de passar Dinoland 1: en stor och en låg, mjuka och runda, dovt varma, enklare än det som står framför. En liten ljus rökpuff, ingen eld och ingen lava. Horisontlinjen är rak framför dem.

### För hela dalen, viktigast först

| # | Ändra | Varför | Så görs det | När |
|---|---|---|---|---|
| 1 | **Ett fjärrlager** 22–30 m bort: låg skogsmassa bakom skogen, en lägre klippa bakom bergväggen | fyller tomrummet. Vid sidledes kamera går det i 0,25–0,3 av dinornas fart, mellan dagens 0,45 och 0,16 | 2–3 nya Flow-kort utan inre streck, samma `kort()` som i dag. Öppet bakom fruktpalmen | nu |
| 2 | **Färgen dämpas med avståndet**, mot bandets dova gröna (`#758355`), inte mot vitt | bandet i Dinoland 1 är mörkt (L 53). Blek dis som i inspirationsbilden skulle göra bandet starkare än skogen framför | ett tal per kort i `kort()`: 0,08 vid 12 m, ca 0,6 vid 26–30 m (talen i provbilden nedan) | nu |
| 3 | **Bäcken binder ihop platserna.** Den finns redan på kartan, *"rinner från kullarna till dammen"* | barnet känner igen sig, och en väg att följa blir en berättelse | ett målat kort per plats, 14–30 m bort, som börjar och slutar bakom något. Samma glitter som dammen | nu |
| 4 | **Låt platserna gå in i varandra**: skogens sista träd syns från ängen, klippans fot från dammen | då är det en dal, inte sex kulisser | en låg utlöpare åt sidan på varje kort, som överlappar fjärrlagret | nu |
| 5 | **En förgrund ibland:** ett stort blad i ena hörnet, 3–4 m framför dinorna | mest djup för minst arbete, går 1,5–1,7 gånger så fort | ett Flow-kort, högst ett per bildbredd, aldrig framför en dino eller där kritan ritar | nu |
| 6 | **Små långhalsar långt bort**, högst en grupp per avsnitt | ger skala och passar *Jättarnas land* på kartan | en befintlig rigg renderad till bilder, som flygdinon i introt. Aldrig rosa eller gul, de förväxlas med hjältarna | nu, efter 1–3 |
| 7 | **Vulkanen som landmärke**, bakom kullarna | syns från flera platser och visar var i dalen vi är. Med på alla platser där horisonten är öppen, utom bakom fruktpalmen | ett eget kort 60–80 m bort, bakom horisontbandet, nästan stilla när kameran går. Rökpuffen växer och tonar bort långsamt | nu, efter 1–3 |
| 8 | **En översiktsbild av dalen** | visar var vi är. Samma bild i alla avsnitt gör världen igenkännbar | ny målning i 3–4 lager med egen kamera, se del 2 | nytt grepp |
| 9 | **Bäcken går över gångremsan** så att dinorna kan hoppa över den | plats för en ny berättelse | vattnet måste ligga på 3D-marken och ha två stränder. Prova i ett avsnitt som behöver det | nytt grepp |

### Plats för plats

Skisserna är hopklippta, så en del är klippfel. De får inte följa med in i bygget.

| Plats | Bra | Förbättra |
|---|---|---|
| **Skogen** (1, 1b) | stammar som går ut ur bilden: *"ska ju kännas mer skog"* är löst | 1b är mörk och grå (L 44, C 11): ljusa upp mörkret mellan stammarna, låt 2–3 stammar vara starka och resten en massa. Håll ljust bakom huvudena. 1: högerkanten är ett suddigt grönt streck, låt den sluta i ormbunkar och fjärrskog |
| **Stora ängen** (2) | mest Dinoland 1 av alla. Rör den minst | bara bäcken långt bort och skogens kant ytterst till vänster |
| **Dammen** (3) | stor lugn vattenyta | fräkenväggen ser ut som ett bambustaket: tre klungor i olika höjd med luft mellan. Rosa dinons huvud skär strandkanten: flytta stranden bakåt. Bäcken rinner in här |
| **Bergväggen** (4, 4b) | 4 har stora trappsteg och en ljus, vänlig grotta. **Välj 4 som grund** | 4b är kall och grå (C 9), har många fogar och en mörk grotta: ta bara höjden därifrån. Varm sandgrå sten. Lägre klippa bakom i fjärrlagret |
| **Jättarnas stig** (5) | bäst djup av alla: mörk slänt mot ljus, stigen leder in | risk för *"bumps in land"* igen: en sida brantare och högre, den andra låg. Klippfel: en grön remsa syns *ovanför* de bortre kullarna |
| **Stenbacken** (6) | få, stora former och öppen horisont | klippfel: fyrkantiga fläckar runt växterna. Låt stenarna ligga vid bergväggens fot så att de hör till något |

Klippfel i flera bilder: vit stjärna vid vänsterkanten (3, 4b), genomskinliga stenar upptill (4b), dubbel horisontlinje (4), rak suddig fot (1b, 5). Foten ska brytas av tuvor, sand eller ormbunkar i ojämn linje.

### Provbilder

![Översikt över dalen med vulkan](forlaga-inspo/prov-oversikt-vulkan.jpg)

| Bild | Visar | Rätta innan den används |
|---|---|---|
| [Översikt med vulkan](forlaga-inspo/prov-oversikt-vulkan.jpg) (ovan) | punkt 7–8: en stor vulkan och ett lågt berg, skogen som en massa, bäcken binder ihop, klippor i två djup, sandstrand vid grottan | de mörka kullarna från Dinoland 1 försvann bakom vulkanen: lägg tillbaka dem som eget lager framför. Dammen och fräken saknas, skogen liknar runda lövträd (guiden vill ha kottepalmer och trädormbunkar), grottan får gärna vara ljusare |
| [Samma vy utan vulkan](forlaga-inspo/prov-oversikt.jpg) | kullarna och den ljusa grottan | ängen är för oliv, vattnet går in i grottan |
| [Skog i tre djup och bäck](forlaga-inspo/prov-skog-back.jpg) | punkt 1 och 3 i ögonhöjd, med plan gångremsa | skogen längst bak är för blek och blå mot Dinoland 1:s mörka band |
| [Före och efter](forlaga-inspo/prov-djup.jpg) | punkt 1–2: samma skogsbild en gång till, 26–30 m bort och dämpad 0,6. Hopklippt för hand på en förenklad äng | egen bild med färre detaljer till fjärrlagret |

[Första översikten](forlaga-inspo/prov-oversikt-misslyckad.jpg) missade: med bara Dinoland 1:s två referenser blev det fyra fruktpalmer, lösa småträd och dinor som ingen bett om. Den lyckade fick också `hela-dalen.jpg` som förlaga för platserna. **Gör så med alla vida vyer.** Bergväggen med bäck blev aldrig gjord, Flow stannade på uppladdningen.

## Del 2: tekniken

### Det som redan finns i `dal.js`

Kort på rätt avstånd i meter, så parallaxen kommer av sig själv (dinorna 1,0, landformerna 0,45, horisonten 0,16). Vind bara i kronorna, vatten som glittrar, rak horisont på 0,449 och solens skugga i 3D. **Saknas:** ton efter avstånd, något mellan 13 och 50 m, förgrund, liv långt bort och en översikt.

### Teknikerna mot varandra (1–5, min bedömning)

| Teknik | Flexibel | Snygg | Bra till | Svagt |
|---|---|---|---|---|
| **Målade kort på olika avstånd** (dagens) | 5 | 4 | allt i ögonhöjd, gång i sidled. Ett kort byts utan att resten görs om | håller inte om kameran vrids eller går långt in, eller nära kameran [1] |
| **En bred huvudmålning** | 2 | 3 | jämn stil, förlaga till korten | ingen parallax i en enda bild. En ändring gör om allt. Första dalen var en sådan |
| **Målning projicerad på enkel 3D-form** | 3 | 5 | *en* tagning där kameran går in, t.ex. i grottan | kräver 3D-form per plats, och nya målningar för det som var dolt [1][2] |
| **Videoklipp ur Google Flow** | 1 | 4 | introt, en enstaka stor vy | 10 krediter per 8 s, 720p, hittar på växter, kan inte ändras i efterhand |
| **Rörelse i målningen** (vind, vatten, djur långt bort) | 5 | 4 | gör varje stillbild levande för nästan ingenting | för mycket stör. En eller två rörelser per bild |
| **Ljus och tid på dygnet** | 4 | 4 | samma plats får ny stämning, Boet på kvällen | kvällsljus som standard valdes bort. Bara när berättelsen kräver det |

- 3D-figurer med platt färg ovanpå målade 2D-bakgrunder är en beprövad väg för ett litet team [3].
- Varje kort målas **helt**, även det som är dolt bakom ett annat. Annars syns hål när kameran rör sig [4].
- Rök: bara vulkanens lilla puff, långsam och ljus. Moln: himlen i Dinoland är utan moln.

### three.js eller fframes

Regeln är fframes för nya videor och three.js bara med ett uttalat skäl. För Dinoland finns skälet i dag, i [`fframes-logg.md`](../fframes-logg.md):

| | three.js, kodat i sidan | fframes |
|---|---|---|
| Tid per bildruta | 8,4 ms (hel film på 51 s, 114 s när datorn var full) | 12–15 ms (600 rutor, bästa fall) |
| Finns för Dinoland | allt | saknar ansikten, frukt, kritan, klistermärken, intro och ljud |

Sanna valde kodning i sidan för Dinoland samma kväll (*"Use page encoding"*). Så stanna i three.js för dalen. Lägg kortens namn, plats, avstånd, höjd och ton i en datafil i stället för i koden, så kan samma dal läsas av fframes senare. Dalens egen renderingstid är inte mätt, och kodningen i sidan ligger än så länge i en egen fil.

## Rekommendation

**Grunden:** målade kort på olika avstånd i three.js, med plan gångremsa och rak horisont. Den är mest flexibel, den finns, och den kan bli mycket vackrare utan ny teknik.

**Tre tillägg, i den här ordningen:**

1. **Djupet:** fjärrlagret, färgen som dämpas och bäcken (punkt 1–3). Mest skönhet för minst arbete, och alla avsnitt får del av det.
2. **Översiktsbilden:** provbilden ovan, putsad och delad i 3–4 lager, med stilla kamera, bäcken glittrar och en liten grupp långhalsar går långt bort. 3–4 s efter introt eller vid ett platsbyte, med raka klipp. Den ses **lite uppifrån** (Sanna 24/12 kväll: *"Ja, uppifrån"*), ett undantag från receptets *"ingen vy ovanifrån"* som bara gäller översikten.
3. **Vulkanen, liv långt bort och förgrundsbladet** (punkt 5–7), en sak i taget.

**Vänta med:** projicering tills en berättelse går *in* i grottan. **Använd inte** Flow-video till platserna, bara till introt.

**Ordning:** rätta klippfelen → en plats helt klar med djup (skogen, den vinner mest) bredvid en bild ur Dinoland 1 → Sannas ja → de andra fem → översikten.

**Besvarat av Sanna 24/12:** berg och vulkaner är ok, och översiktsbilden får ses lite uppifrån. Själva provbilden är inte godkänd än.

**Inte provat:** djupet är sett i en stillbild, inte i rörelse. Förgrundsbladet, bäcken som kort och de små långhalsarna är inte provade.

## Källor

[1] [Shoot First om målade kort och projicering](https://www.shootfirst.art/matte-painting) · [2] [Bakgrundstecknare i SideFX-forumet](https://www.sidefx.com/forum/post/350951) om extra målningar för det dolda · [3] [Creative Bloq, regissörens egen text](https://www.creativebloq.com/3d/3d-animation/how-we-made-the-lush-handmade-look-of-animated-series-ada) · [4] [Toon Boom om multiplan](https://docs.toonboom.com/help/harmony-25/advanced/staging/about-multiplane.html)
