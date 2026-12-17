# Storyboard – Avsnitt 098 Traktorn drar loss vagnen i boken (grind 5)

En stillbild per rad i [`manus.md`](../manus.md), ett uppslag (vägen vid hagen), inga sidvändningar. Ritade i three.js-boken av `bygg.mjs` (`scen.js`, `uppslaget.js`), byggd som 097:s animatik. Uppslaget är 075:s gård (kullarna, himlen, vägen över sidan) med staketet v2 längs hagen, tre träd vid kanterna, stallet (082) som skymtar till höger och 075:s lerpöl flyttad till vägen. Grön pärm med traktorns bakhjul i siluett.

Vagnen (`slap-rott` med `applet-rott`), hästen (`hast-fyra`), traktorn (`traktor-gron-v2`) med kaninen (v2-riggen) i sätet och kaninen på marken är platta kort ur de riktiga delarna (`kort.html`), med repet, selen, leran och puffarna i kod. Storlekarna är 082:s × 0,7: traktorn 0,49 bred, kaninen 0,24 och hästen 0,32 hög. Rörelserna kommer i grind 6.

**Längd:** 2:05.7 utan outro (ingen logga) (räknat av bygg.mjs ur raderna).

**Tider:** `GLES` 1,1 s, gisspausen 4 s (09), svarspausen 1,9 s (25). Kroppen först, repliken sedan. Rösten är Malins tagning (2026-12-17), ljuden de i grind 4 (`lera-1`–`3`, `traktor-nara-1`, `tuff-tuff`, `puff`, `tuta-tut`, `trav`, `hast-mhm`, `hast-ater`, `kanin-gullig`), mattan `gardsljud-1` på 0,22.

## Öppet

1. **Hästen i selen:** hästen drar vagnen med en enkel sele i kod (bröstrem och dragrem till dragstången). När traktorn kommer kliver hon ur den och åt sidan (rad 12). I scenen kan selen släppas av kaninen i stället.
2. **Kaninen sitter kvar i sätet** när vagnen lossnar, så att leran landar på nosen där (rad 18).

<!-- tabell -->
| Bild | Tid | Längd | Plats, kamera | Malin säger (start) | I bild | Ljud |
|---|---|---|---|---|---|---|
| [01](frames/01.jpg) | 0:00.0 | 2.0 s | Skrivbordet, helbild | *"En bok!"* (0:00.5) | Den stängda gröna boken med traktorns bakhjul i siluett på pärmen | glimt-1, musik E |
| [02](frames/02.jpg) | 0:02.0 | 5.1 s | Uppslaget, kameran glider in | *"Titta, en väg vid hagen!"* (0:03.7) | Pärmen slås upp, korten fälls upp: vägen, hagen med staketet, lerpölen på vägen, stallet längst bort till höger | prassel-tyg-1, pop-1, gårdsljud lågt |
| [03](frames/03.jpg) | 0:07.1 | 3.4 s | Hästen och vagnen, halvbild | *"Hej, hästen!"* (0:08.1) | Hästen travar in med vagnen och nickar **först** | trav-3, hast-mhm-1 |
| [04](frames/04.jpg) | 0:10.5 | 3.7 s | Vagnen, närbild | *"Hästen drar en vagn med äpplen."* (0:10.9) | Vagnen full med röda äpplen | trav-3 |
| [05](frames/05.jpg) | 0:14.2 | 4.9 s | Hjulet, närbild | *"Oj! Hjulet fastnade i leran."* (0:15.4) | Hjulet sjunker ner i lerpölen, vagnen lutar en aning och stannar **före** *"Oj!"* | lera-1 |
| [06](frames/06.jpg) | 0:19.1 | 4.2 s | Hästen och vagnen, halvbild | *"Hästen drar och drar …"* (0:19.9) | Hästen lutar sig fram med huvudet lågt och drar, hovarna glider lite. Vagnen står still | trav-3 |
| [07](frames/07.jpg) | 0:23.3 | 3.3 s | Hästen och vagnen | *"Vagnen sitter fast."* (0:23.9) | Vagnen står kvar. Hästen tittar bak mot vagnen | hast-mhm-1 |
| [08](frames/08.jpg) | 0:26.6 | 3.8 s | Hästen och kullen | *"Hör du?"* (0:28.6) | Stilla. Bakom kullen hörs motorn och tuff-tuff **först**, hästen spetsar öronen och tittar mot kullen | tuff-tuff-1, långt bort |
| [09](frames/09.jpg) | 0:30.4 | 6.2 s | Kullen, puffarna | *"Vem puffar så?"* (0:31.4) | En vit puff stiger upp bakom kullen, sedan en till. **Gisspaus 4 s** | tuff-tuff-1, puff-1, puff-2 |
| [10](frames/10.jpg) | 0:36.6 | 4.2 s | Vägen, alla tre | *"En traktor!"* (0:38.6) | Traktorn rullar in och stannar mjukt, gungar till, tutar. Still 0,4 s **före** namnet | traktor-nara-1, tuta-tut-1 |
| [11](frames/11.jpg) | 0:40.7 | 3.5 s | Kaninen i traktorn, halvbild | *"Och kaninen! Hej, kaninen!"* (0:41.1) | Kaninen vinkar från sätet | kanin-gullig-1 |
| [12](frames/12.jpg) | 0:44.3 | 4.5 s | Alla tre | *"Traktorn, kan du dra loss vagnen?"* (0:45.3) | Hästen kliver åt sidan och pekar med mulen på vagnen **först**. Efter frågan nickar kaninen och traktorn tutar | hast-mhm-1, tuta-tut-2 |
| [13](frames/13.jpg) | 0:48.8 | 4.0 s | Kaninen vid vagnen | *"Fram med repet!"* (0:50.4) | Kaninen hoppar ner från sätet och knyter repet från traktorns bakdel till vagnens dragstång, hoppar upp igen | hopp-mjuk-1, prassel-tyg-1 |
| [14](frames/14.jpg) | 0:52.8 | 4.7 s | Alla tre | *"Traktorn drar. Dra, dra …"* (0:53.6) | Repet sträcks, traktorn puffar, vagnen rubbas lite | traktor-nara-1, puff-1, tuff-tuff-2 |
| [15](frames/15.jpg) | 0:57.5 | 2.4 s | Alla tre | *"Lite till?"* (0:57.9) | Vagnen gungar tillbaka ner i leran. Kaninen tittar på hästen | traktor-nara-1 lågt |
| [16](frames/16.jpg) | 0:59.9 | 3.1 s | Alla tre | *"Dra, dra …"* (1:00.5) | Andra gången: hjulet kommer halvvägs upp | traktor-nara-1, puff-2 |
| [17](frames/17.jpg) | 1:03.0 | 4.3 s | Alla tre | *"Dra, dra … loss!"* (1:03.6) | Tredje gången: *plopp*, hjulet lossnar på *"loss!"* och vagnen rullar upp på vägen. Leran stänker | traktor-nara-1, lera-2 + plopp-1 på *"loss!"* |
| [18](frames/18.jpg) | 1:07.3 | 5.7 s | Kaninen, närbild | *"Oj! Kaninen fick lera på nosen!"* (1:09.3) | **Utan ord först:** lerklicken landar på kaninens nos, stora ögon, paus 1 s. Efter repliken fnissar kaninen | lera-3, kanin-gullig-3 (fniss) |
| [19](frames/19.jpg) | 1:12.9 | 3.1 s | Alla tre | *"Bra, traktorn!"* (1:13.5) | Traktorn tutar **först**, kaninen fnissar med lera på nosen | tuta-tut-1 |
| [20](frames/20.jpg) | 1:16.0 | 4.6 s | Hästen och vagnen | *"Titta! Ett äpple till hästen."* (1:17.4) | Ett äpple rullar över vagnens kant och ner, hästen fångar det med mulen **före** repliken | plopp-1 |
| [21](frames/21.jpg) | 1:20.6 | 3.3 s | Hästen, närbild | *"Mums, mums!"* (1:21.4) | Hästen knaprar på äpplet **först** | hast-ater-1 (3 s) |
| [22](frames/22.jpg) | 1:23.9 | 3.9 s | Alla tre | *"Tack, traktorn! Tack, kaninen!"* (1:24.5) | Hästen nickar mot traktorn, kaninen vinkar | hast-mhm-1, kanin-gullig-2 |
| [23](frames/23.jpg) | 1:27.7 | 5.8 s | Vägen hem, kameran följer | *"Brum, brum … hem till stallet!"* (1:29.1) | Traktorn drar vagnen längs vägen, hästen travar bredvid. Stallet skymtar till höger | traktor-nara-1, trav-2 |
| [24](frames/24.jpg) | 1:33.5 | 4.0 s | Helbild | *"Åh, vilken rolig dag vid hagen!"* (1:34.1) | Allt i solen: ekipaget har stannat vid stallet | gårdsljud |
| [25](frames/25.jpg) | 1:37.5 | 6.0 s | Kaninen i traktorn, halvbild | *"Vad sa du, kaninen? Ska du tvätta nosen?"* (1:39.1) | ✱ Kaninen pratar **först** och pekar på nosen. *Pausen:* ett glatt pip och en nick | kanin-gullig-7, -5 |
| [26](frames/26.jpg) | 1:43.5 | 2.9 s | Kaninen i traktorn | *"Ja, bra idé!"* (1:43.9) | Kaninen skuttar i sätet | hopp-mjuk-1 |
| [27](frames/27.jpg) | 1:46.4 | 2.4 s | Kameran glider ut | *"Då säger vi hej då."* (1:46.9) | Hela uppslaget | – |
| [28](frames/28.jpg) | 1:48.8 | 3.9 s | Traktorn och hästen | *"Hej då, traktorn! Hej då, hästen!"* (1:49.1) | Traktorn tutar på sitt ord, hästen nickar och gnäggar mjukt på sitt | tuta-tut-1, hast-mhm-1 |
| [29](frames/29.jpg) | 1:52.8 | 5.2 s | Kaninen | *"Och hej då, kaninen! Vi ses!"* (1:53.3) | Kaninen vinkar (armen bakom kroppen, högt) | kanin-gullig-8 |
| [30](frames/30.jpg) | 1:58.0 | 7.8 s | Boken stängs | – | Korten ner, pärmen stängs, kritirisen | prassel-tyg-1, landa-mjuk-1, musik E |
<!-- /tabell -->
