# Elefanten (fyra ben, mjuk rektangel)

En gullig grå savannelefant från sidan, vänd åt vänster. Kroppen är en mjukt rundad rektangel, ljust blågrå. Huvudet sitter framme till vänster över kroppen, med snabeln som når fram och lite nedåt och böjer sig uppåt i spetsen. Snabeln har några små veck. Det stora runda örat ligger på huvudets bakre del. De fyra benen är korta, tjocka pelare med två krämvita tånaglar och sitter i kroppens siluett. Svansen är tunn och pekar snett bakåt och nedåt från baken, med en liten mörkare tofs. Det finns ingen vit kant inne i figuren, bara kritlinjer; den vita kanten går runt hela siluetten. Ögat, kinden och munnen görs i kod, och bilden har inget målat ansikte. Fyllningen är platt med kritkorn, kritkanten är mörkare grå och klistermärkeskanten tunn och vit.

**I Kritans resa:** ett av savanndjuren som syns genom bussens fönster ([`format/kritans-resa.md`](../format/kritans-resa.md)). Förlagorna är Sannas Flow-elefant (`elefant-forlaga.png`) och hennes hopsatta docka från sidan (`elefant-forlaga-2.jpg`, 2026-12-21). Först gjordes en elefant med huvudet framifrån och två öron som egna bitar (`original/frontal/`). Sanna valde i stället sidovyn i sin egen bild (*"try something like this instead"*), med färre vita kanter inne i figuren (*"less white lines on inner parts"*), benen ur hennes bild (*"use flow image legs from the image i provided"*), örat i samma bit som huvudet (*"ear dont have to be seperate"*), kortare och mindre ben, huvudet lite åt vänster och svansen putsad. Sist jämförde hon med Flow-elefanten (`elefant-forlaga-3.jpg`, *"compare"*): därför sitter benen bakom kroppen, huvudet har ingen vit kant mot kroppen, kroppen är längre och ansiktet större. Efter riggtestet ville hon ha bättre mun och ben (*"improve mouth and legs"*), bakbenen åt vänster och frambenen åt höger, kortare svans och ögat bättre placerat: munnen blev Flow-elefantens leende, ögat ovalt och längre in på huvudet. Riggen godkänd 2026-12-21: *"Godkänd"*.

**Riggen (`assets/rekvisita/elefant-fyra/`):** samma skript som lejonet, `python3 verktyg/djur_rund.py assets/rekvisita/elefant-fyra elefant`. Det läser `rund-spec.json` och skriver `cut/elefant-*.png`, `elefant-rigg.json` och `prov.jpg`. Dockarket (`dockark.png`) är ihopsatt av två bilder: kroppen och svansen kommer från OpenRouter-arket `original/openrouter-sida-v2.png`, och huvudet (med snabel och öra) och de två närmre benen är utklippta ur `elefant-forlaga-2.jpg`, uppskalade två gånger. Nya nycklar i `rund-spec.json` jämfört med lejonet:

| Nyckel | Värde | Vad den gör |
| --- | --- | --- |
| `bitar` | bitens ungefärliga mitt på arket | bitarna väljs efter plats, inte efter storlek |
| `skugga_fran` | 200 | arkets grå skugga runt klistermärkena tas bort, men inte den grå kroppen (ca 176) |
| `oron` | `[]` | inget eget öra, örat är målat på huvudet |
| `snabel_huvud` | rot (0,36, 0,79) i huvudets ruta, riktning 180°, längd 0,45 av huvudets höjd | snabeln böjs mjukt inne i huvudbiten (se nedan) |
| `ben` | `sort: bild`, `ordning` [1, 1, 0, 0], `mork` [0,86, 1, 0,86, 1], `inne` 0,35, `smal` 1,1, `langd` 0,42 | målade ben ur Sannas bild; de bortre benen är mörkare kopior av de närmre |
| `ingen_kant_mot_kropp` | true | huvudets vita kant tonas bort där det ligger över kroppen |
| `kropp_bredd` | 1,12 | kroppen sträcks på längden |
| `ben_fram` | false | (true lägger de närmre benen framför kroppen med rund topp, provat och bortvalt) |

| Mått | Värde |
| --- | --- |
| Kroppen | mjuk rektangel, `kropp_hojd` 0,88, `kropp_bredd` 1,12, mått i R = halva arkkroppens höjd |
| Huvudets höjd / mitt | 0,9 av kroppens höjd / (−1,22, −0,19) R, nacken (0,6, 0,85) |
| Öga | (0,47, 0,42), r 0,038, `oga_hojd` 1,35 (ovalt som i Flow-elefanten) |
| Kind | (0,55, 0,60), r 0,06, `#EE8C95` |
| Mun | (0,46, 0,75), bredd 0,13, `mun_stil` mörkgrå `#3F404B`, tjock 5, djup 0,05, lyft 0,04, hak 0,035 (leende med liten båge i högra änden) |
| Ben | platser −0,87, −0,67 (fram) och 0,64, 0,86 (bak) R, paren närmare mitten och varandra som i Flow-elefanten (Sanna 21/12: *"hind legs more to left"*, *"front legs more right"*) |
| Svans | `ark`: roten i (1,31, −0,1) R, innanför bakkanten, 30° snett bakåt, 0,38 R bred, 1,6 gånger tjockare (Sanna 21/12: *"shorter tail"*) |
| Vit kant / skugga | 7 px / [7, 3, 6, 0,35], som lejonet |

Lagren går bakifrån och fram: svans, ben-1, ben-3 (bortre ben, mörkare och lite högre), ben-2, ben-4, kropp, huvud. `elefant-rigg.json` har samma form som lejonets och dessutom `snabel_huvud` (rot och längd i riggens pixlar). **Snabelns böj:** en punkt som ligger d px från roten längs riktningen vrids θ·(d/L)² kring roten, där L är längden. Roten står stilla och spetsen rör sig mest. Riggtestet gör det med `boj()` i `verktyg/djur_rund_riggtest.py`. En scen som använder elefanten måste böja snabeln på samma sätt, eller låta den vara stilla. I riggtestet svänger snabeln lugnt i vila (±9°), pendlar med stegen, lyfts mot munnen när elefanten äter (−30°) och lite i hoppet.

Riggtest: `python3 verktyg/djur_rund_riggtest.py assets/rekvisita/elefant-fyra elefant ut.mp4` (13 s). Jämförelse med Flow-elefanten: `jamforelse.jpg`. Benvarianterna som visades: `ben-varianter.jpg`. Det första försöket med huvudet framifrån ligger i `original/frontal/`.

**Bild (2026-12-21, OpenRouter, Nano Banana 2.1, ca $0,05 per bild):** Flow-kön var full, så Sanna bad om OpenRouter. Referens: bara `elefant-forlaga-2.jpg`. Kroppen och svansen kommer från variant 2. Prompten nedan är exakt den som användes.

```delar
Character parts sheet for a cute cartoon elephant puppet, exactly the same crayon style, grey colors, thin darker grey crayon outline and cream toenails as the reference elephant: soft wax crayon texture, flat fill with crayon grain. Each part is a separate sticker with a thin white sticker rim, on a plain white background, parts spaced well apart and not touching. Exactly four parts: 1) top left, large: the elephant's body alone, seen from the side, shaped like a soft rounded rectangle, long and fairly tall like the reference body (about one and a half times as long as it is tall), all corners softly rounded, smooth outline all the way around, NO head, NO ear, NO legs, NO tail, nothing sticking out. 2) top right: the head alone seen from the side facing left, a soft round grey head with the long trunk attached in one piece, the trunk reaching forward and down and curling gently up at the tip, with a few small crease lines on the trunk, NO ear, NO eye, NO mouth, NO cheek, NO tusks. 3) bottom left: the big rounded ear alone, seen from the side like the reference ear, same grey as the head with the darker crayon outline. 4) bottom right: the thin tail alone with a small darker grey tuft at the tip and a plain stalk at the base. NO legs anywhere. Same crayon style and colors as the reference.
```

Används i: Kritans resa (savannen).
