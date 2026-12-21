# Lejonet (i profil, målade ben)

Ett gulligt savannlejon helt från sidan, vänt åt vänster. Huvudet med den runda, lockiga orange manen är i profil, med gyllene ansikte och en rundad gräddvit mule som pekar framåt. Ett litet runt öra sitter i manen. Kroppen är lång, mjukt rundad och varmt gyllengul. Benen är målade bitar: raka framben och bakben med ett stort runt lår, alla med en mjuk tass framåt och små tålinjer. De två närmre benen ligger framför kroppen med egen vit kant, de två bortre är mörkare, raka och ligger bakom. Svansen hänger bakåt och ner och har en brun tofs. Ögat, kinden, nosen och munnen görs i kod, och bilden har inget målat ansikte. Fyllningen är platt med kritkorn, kritkanten är svag och klistermärkeskanten tunn och vit.

**I Kritans resa:** ett av savanndjuren i den nya profilstilen (som noshörningen, elefanten, strutsen och flodhästen), som glider förbi bussens fönster ([`format/kritans-resa.md`](../format/kritans-resa.md)). Förlagan är Sannas bild 2026-12-21 (`lejon-forlaga.jpg`, samma som `lejon-fyra/lejon-forlaga-2.jpg`). Ersätter [`lejon-fyra`](lejon-fyra.md) i scenen när Sanna godkänt det. Sanna under riggningen: bakbenet var vänt åt fel håll (det närmre speglat, det bortre bytt mot det raka mörka benet), lägg till en nos, vänd örat, större öga.

**Följer receptet** [`format/djurdocka-profil.md`](../format/djurdocka-profil.md). Skillnader som Sanna valt: ögat är större än receptets 1/25 av huvudet och avlångt (*"bigger eye"*), en nos i kod längst fram på mulen (*"add nose"*, *"bigger nose"*), och benen har inte samma form: det närmre bakbenet har ett stort lår som i förlagan och är speglat (*"hind leg wrong turn"*), det bortre bakbenet är det raka mörka benet (Sanna valde det framför det bortre lårbenet, som lutade framåt). Örat är speglat så att öppningen vetter framåt (*"turn ears"*). Ansiktet gjordes sedan om efter Sannas egen ansiktsbild (`lejon-ansikte-forlaga.jpg`, *"bigger nose"*, *"compare face"*): trekantig nos, streck och leende, avlångt öga, bryn och tydlig kind.

**Riggen (`assets/rekvisita/lejon-sida/`):** `python3 verktyg/djur_rund.py assets/rekvisita/lejon-sida lejon` läser `rund-spec.json` och skriver `cut/lejon-*.png`, `lejon-rigg.json` och `prov.jpg`. Dockarket har nio bitar (kropp, huvud med man, två öron, fyra målade ben, svans). Bara det vänstra örat används, speglat.

| Mått | Värde |
| --- | --- |
| Kroppen | från arket, `kropp_hojd` 1,0, mått i R = halva kroppens höjd |
| Huvudets höjd / mitt | 1,55 av kroppens höjd / (−1,5, −0,65) R, vridpunkt (`nacke`) (0,70, 0,78) |
| Örat | `oron_fram` (i manen, skaftet bortklippt, ingen vit kant), `spegla`, (0,60, 0,30), 0,18 av huvudet |
| Ansikte | `"ansikte": "profil"` ritas av `verktyg/profil_ansikte.py`, efter Sannas ansiktsbild `lejon-ansikte-forlaga.jpg` |
| Öga | (0,30, 0,51), r 0,028, avlångt (1,6 gånger högre än brett) med vit glans |
| Bryn | (0,33, 0,41), bredd 0,05, ett kort mjukt brunt streck |
| Kind | (0,373, 0,607), r 0,066, `#F0909E`, tydlig rund kind |
| Nos (kod) | (0,058, 0,592), r 0,064, `#6B3F2A`: rundad trekant, platt ovansida, spetsen nedåt, högst upp längst fram på mulen |
| Mun | (0,115, 0,69), bredd 0,13: ett streck från nosens spets ner till ett grunt leende |
| Ben (målade) | `sort` bild, platser −1,3 / −0,95 (fram bortre, närmre) och 0,3 / 0,88 (bak bortre, närmre) R, `ordning` [1, 2, 1, 0] (bortre bakbenet är samma raka mörka ben som bortre frambenet), närmre bakbenet speglat, `inne` [0,35, 0,9, 0,35, 0,5] (närmre bakbenets lår högt upp på kroppen), `langd` 0,85, `ben_fram` |
| Svans | `ark`: roten i (1,45, −0,45) R, 1,6 R lång |
| Vit kant / skugga | 7 px / [7, 3, 6, 0,35] |

Nya nycklar i `djur_rund.py` för lejonet i profil: `inne` kan vara en lista per ben, ett öra kan ha `spegla`, och `"ansikte": "profil"` + `bryn` ritar profilansiktet med `verktyg/profil_ansikte.py` (i både `prov.jpg` och riggtestet; bara ögat och brynet glider med blicken). `djur_rund_riggtest.py` ritar också `nos` när riggen har den. Riggtest: `python3 verktyg/djur_rund_riggtest.py assets/rekvisita/lejon-sida lejon riggtest.mp4`. Jämförelse med förlagan: `jamforelse.jpg`.

**Bild (2026-12-21, Google Flow, Nano Banana 2.1, 0 krediter, projekt kritans-resa-savann):** dockarket är variant 2 av 2 (`original/scene-46-v1…v2.jpeg`), vald för att de bortre benen är tydligt mörkare och manen liknar förlagan. Referens: bara förlagan. Prompten nedan är exakt den som användes.

```delar
Character parts sheet for a cute cartoon lion puppet seen fully from the side, facing left, exactly the same crayon style, colors and line as the reference lion: soft wax crayon texture, warm golden-yellow body and legs, orange mane, cream muzzle, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain white background, parts spaced well apart and not touching. Exactly nine parts: 1) top right, large: the lion's body alone, seen from the side, the same long soft rounded shape as the reference lion's body, smooth outline all the way around, NO head, NO mane, NO legs, NO tail, nothing sticking out. 2) top left, large: the head alone in side profile facing left, exactly like the reference: the round curly orange mane, the golden face with the rounded cream muzzle pointing left, NO ear, NO eye, NO mouth, NO nose dots, NO cheeks, a plain face. 3) and 4) two identical small round golden lion ears with a lighter inner part, each with a long plain golden stalk at the base for attaching. 5) to 8) bottom row: four separate painted lion legs exactly like the reference legs, each a golden leg with a soft rounded paw pointing left with small toe lines: one straight front leg, one hind leg with a big rounded thigh at the top like the reference's near hind leg, and two more of the same shapes in a slightly darker golden tone for the far side. 9) the tail alone: a long thin golden tail with a brown tuft at the tip and a plain stalk at the base. Same crayon style and colors as the reference, no face drawn anywhere.
```

Riggen godkänd 2026-12-21: *"Approved"*. Godkänt test: `riggtest.mp4`.

Används i: Kritans resa (savannen).
