# DA-2: Stenar till frukten (plan, 2026-12-20)

En kort film med Rosie (`karaktarer/dinon-rosie.md`) i DA-2:s nya stil. Frukten hänger för högt. Kritan ritar en sten i taget, och varje sten blir ett trappsteg upp mot trädtoppen. Ett prov på hur DA-2 berättar, inget avsnittsnummer än.

**Längd:** ca 85 s. **Figurer:** 1 (Rosie). **Plats:** 1 (under palmen).

## Det som finns och används

| Del | Var | Hur |
|---|---|---|
| Rosie | `produktion/meshy-prov/da1-dino/dino5-rigg.glb`, ansiktet i `ansikte.json` | 2D-look på 3D-riggen (standard sedan 20/12), inga prickar |
| Gång, spring, hopp, uttryck | `produktion/da2/enkel-scen/index.html` (`?gang=hund`, riggtestets hopp och fyra uttryck) | Hoppet blir klivet upp på varje sten |
| Trädet med frukt | `produktion/sculta/da2-kottepalm/kottepalm.glb` (kopia av DA-1-palmen, längre fruktstjälkar) | Tre röda klasar (`klase0`–`klase2`) som egna delar, så att de kan gunga och en kan plockas |
| Stenen | `produktion/sculta/da2-trappsten/` | En sten med platt ovansida, skalad till 0,36 / 0,72 / 1,08 m |
| Mark och himmel | DA-2-scenen: teal mark, rosa och orange himmel, mjuka moln | Oförändrat |
| Kritan ritar | `verktyg/kritan-ritar.js` (skillen `kritan-ritar`) | Kontur + 2–4 detaljstreck ur stenens bild, fyllning inifrån, sedan blir stenen 3D |
| Rosies läten | `da1-dino-effekter.wav` | Små ljusa läten, inga ord |

Motor: **three.js** som DA-2-scenen, renderad med `produktion/three-rum/render.mjs`. Kameran skrivs med `verktyg/kamera3d.mjs`.

## Handlingen, bild för bild

Tre rundor med samma fram och tillbaka (Sanna 20/12: *"for each stone it will need a taller one, so much more back and forth"*): kritan ritar en sten som är högre än den förra → stenen landar → Rosie hoppar upp → sträcker sig → når inte → tittar på kritan. Varje runda blir lite kortare än den förra, så att barnet känner igen mönstret och väntar på nästa sten.

| # | Tid | Bild | Händelse | Malin |
|---|---|---|---|---|
| 1 | 0–6 s | Helbild | Rosie går in (hundgången) och stannar under palmen | – |
| 2 | 6–10 s | Närbild uppåt | Klasarna gungar i vinden, Rosie tittar upp | *"Titta! Röda frukter."* |
| 3 | 10–17 s | Halvnära | Hon sträcker halsen (inom ±30°), sedan ett litet hopp. Når inte. Ledsen. | *"Oj. Frukten sitter högt."* |
| | | | **Runda 1** | |
| 4 | 17–25 s | Halvnära | Kritan kommer in och ritar en låg sten vid stammen. Stenen blir riktig med en mjuk studs. Rosie nosar på den. | *"Kritan ritar något … en sten!"* |
| 5 | 25–29 s | Halvnära | Rosie hoppar upp, står stadigt. | *"En."* |
| 6 | 29–35 s | Närbild uppåt | Hon sträcker halsen. Nosen långt under klasen. Tittar på kritan, litet frågande läte. | *"Nej, inte än."* |
| | | | **Runda 2** | |
| 7 | 35–41 s | Kameran lyfts lite | Kritan ritar en högre sten bredvid den första. Den landar. | *"En större sten!"* |
| 8 | 41–44 s | Halvnära | Rosie hoppar från första stenen upp på den andra. | *"Två."* |
| 9 | 44–50 s | Närbild uppåt | Sträcker sig, nosen nästan vid frukten. Tittar på kritan igen, gladare nu. | *"Oj, nästan!"* |
| | | | **Runda 3** | |
| 10 | 50–55 s | Kameran lyfts igen | Kritan ritar den högsta stenen. Den landar. | – |
| 11 | 55–58 s | Halvnära | Rosie hoppar upp på den tredje. | *"Tre!"* |
| 12 | 58–62 s | Närbild | Hon sträcker sig, och nu når hon. | *"Nu når dinon!"* |
| | | | **Slut** | |
| 13 | 62–70 s | Närbild | Hon nappar en frukt, tuggar, glad. | *"Mums!"* |
| 14 | 70–76 s | Halvnära | Rosie tittar i kameran och nickar mot kritan. | *"Tack, kritan!"* |
| 15 | 76–84 s | Zoom ut, helbild | Trappan syns hel: tre stenar, högre och högre, Rosie överst. Klasarna gungar. | *"Hej då, dinon!"* |

Räkningen (en, två, tre) är den enda i filmen och följer stenarna som faktiskt landar. I runda 3 säger Malin inget när stenen ritas: barnet vet redan vad som kommer.

## Det som bestämmer om det fungerar

- **Inget går genom något.** Fötterna står på stenens ovansida, aldrig i den. Varje hopp landar med alla fyra fötterna på nästa sten. Kolla täta bilder (6/s) runt varje hopp och med `--kontroll` (`verktyg/qa-3d.js`).
- **Höjderna är mätta (steg 1, se README.md):** klasen hänger 2,50 m upp, Rosies nos når 1,44 m med sträckt hals, så stenarna blir 0,36 / 0,72 / 1,08 m och stegen 0,36 m. Målet: från första stenen är nosen långt under klasen, från den andra nästan där, från den tredje når hon. Varje sten är högre än den förra, och höjdskillnaden är ett hopp Rosie klarar.
- **En trappa, inte tre stenar i en hög.** Stenarna står bredvid varandra mot stammen och blir högre för varje steg, så att formen syns i helbild.
- **Malin efter handlingen:** stenen landar och sedan säger hon "En". Inga stödrepliker under hoppen ("Hoppa, hoppa!").
- **Kritan ser ut som alltid:** genom `kritan-ritar.js`, spetsen i linjens ände, kritan flyger ut uppe till höger.
- **Lugna rörelser.** Hoppen är små och mjuka, med ett reaktionsslag (titta upp, titta på kameran) efter varje sten.

## Malins repliker (berättare: Malin, Sanna 20/12)

ElevenLabs v4, en tagning för alla repliker, delad vid pauserna. 0,6 s paus och ett reaktionsslag mellan replikerna.

```
[curious] Titta! Röda frukter.
[curious] Oj. Frukten sitter högt.
[curious] Kritan ritar något … [happy] en sten!
[happy] En.
[curious] Nej, inte än.
[happy] En större sten!
[happy] Två.
[curious] Oj, nästan!
[happy] Tre!
[happy] Nu når dinon!
[happy] Mums!
[warm] Tack, kritan!
[warm] Hej då, dinon!
```

## Arbetsordning

1. ✅ Scenen i three.js: Rosie, palmen, marken och trappan, höjderna mätta (`README.md`, stillbilder i `stills/`).
2. ✅ Hoppet upp på stenarna (`?film=hopp`, `hopp-prov.mp4`), fotkontrollen visar att ingen fot går in i en sten.
3. ✅ Kritan ritar varje sten (`?film=runda`, `runda-prov.mp4`): kontur + glansfläckar, fyllning, studs; sedan hoppet.
4. ✅ Hela filmen utan röst (`?film=hel`, `hel-prov.mp4`, 63 s): gå in, titta upp, försök, tre rundor, äta, tack, zoom ut. Rosie stannar överst.
5. Malins repliker (ElevenLabs v4, med känslotaggar), ljud och musik (återanvänd, ingen ny musik). ✅ (förhandsvisning `hel-prov.mp4`, 68,5 s, väntar på Sannas ja)
6. QA (`qa-film.sh`, `--kontroll`), sedan slutrendering.

## Öppet, för Sanna

- **Kritan:** syns kritan i DA-2, eller bara linjen som ritar?
- **Slutet:** stannar Rosie överst, eller hoppar hon ner och äter på marken?

## Lång version, akt 3 (21/12)

Byggd enligt `manus-lang.md` 12–17, se README.md *Akt 3*. Avvikelser från manuset: Rosie lägger inte frukten på marken (dinorna når inte ner dit med halsen) utan ger druvorna från nos till nos, från den röda stenen ner till lilla dinon. Lilla dinon står ett steg framför den röda stenen, inte intill den, så att Rosie får plats att luta sig ner. Båda vänder sig mot kameran på sina stenar innan de dansar.
