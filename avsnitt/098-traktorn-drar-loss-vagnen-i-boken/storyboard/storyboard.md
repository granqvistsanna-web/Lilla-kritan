# Storyboard – Avsnitt 098 Traktorn drar loss vagnen (grind 5)

**Version 2, utan bok** (Sanna 2026-12-17: *"no book"*, *"seamless scene no book"*, *"polish scene make it more stunning"*, *"add fia somewhere … maybe at the start"*). En hel värld i three.js (`varlden.js`) i Kritans boks papper och krita: titeln i himlen, två långa kullar med små träd långt bort, äppelträden till vänster, vägen med hjulspår förbi det vita staketet, lerpölen och stallet till höger. Kameran glider genom alltihop, med ett enda klipp (rad 12, när hästen har klivit åt sidan).

**Fia fjäril** leder kameran ner från himlen, sitter på staketet medan hästen drar, flyger upp när traktorn kommer och är tillbaka vid stallet på slutet. Hon är bara liv i bild: Malin nämner henne inte.

Vagnen, hästen, traktorn med kaninen och kaninen på marken är platta kort ur de riktiga delarna (`kort.html`, 2x) som byter pose mellan raderna och glider till sina platser. Hjulen snurrar inte och benen travar inte än: det kommer med riggarna i grind 6. Traktorn backar in från höger, så att kroken hamnar mot vagnen.

**Längd:** 2:03.2 utan outro (ingen logga) (räknat av bygg.mjs ur raderna).

**Tider:** `GLES` 1,1 s, gisspausen 4 s (09), svarspausen 1,9 s (25). Kroppen först, repliken sedan. Rösten är Malins tagning (2026-12-17), ljuden de i grind 4 (`lera-1`–`3`, `traktor-nara-1`, `tuff-tuff`, `puff`, `tuta-tut`, `trav`, `hast-mhm`, `hast-ater`, `kanin-gullig`), mattan `gardsljud-1` på 0,22.

## Öppet

1. **Hästen i selen:** hästen drar vagnen med en enkel sele i kod (bröstrem och dragrem till dragstången). När traktorn kommer kliver hon ur den och åt sidan (rad 12). I scenen kan selen släppas av kaninen i stället.
2. **Kaninen sitter kvar i sätet** när vagnen lossnar, så att leran landar på nosen där (rad 18).

<!-- tabell -->
| Bild | Tid | Längd | Plats, kamera | Malin säger (start) | I bild | Ljud |
|---|---|---|---|---|---|---|
| [01](frames/01.jpg) | 0:00.0 | 3.8 s | Himlen, titeln | – | Titeln kommer bokstav för bokstav i himlen. Fia fjäril flyger in under den | glimt-1, fagelkvitter-1, vingflax-1 |
| [02](frames/02.jpg) | 0:03.8 | 5.4 s | Hela världen, kameran följer Fia ner | *"Titta, en väg vid hagen!"* (0:06.2) | Fia leder kameran ner från himlen till vägen vid hagen. Hästen och vagnen kommer från äppelträden, stallet står längst till höger | trav-3 långt bort, gårdsljud lågt |
| [03](frames/03.jpg) | 0:09.2 | 3.7 s | Hästen och vagnen, halvbild | *"Hej, hästen!"* (0:10.5) | Hästen travar fram med vagnen och nickar **först**. Fia sätter sig på staketet | trav-3, hast-mhm-1 |
| [04](frames/04.jpg) | 0:12.9 | 3.7 s | Vagnen, närbild | *"Hästen drar en vagn med äpplen."* (0:13.3) | Vagnen rullar långsamt, full med röda äpplen | trav-3 |
| [05](frames/05.jpg) | 0:16.6 | 4.9 s | Hjulet, närbild | *"Oj! Hjulet fastnade i leran."* (0:17.8) | Bakhjulet rullar ner i lerpölen och sjunker, vagnen lutar en aning och stannar **före** *"Oj!"* | lera-1 |
| [06](frames/06.jpg) | 0:21.5 | 4.2 s | Hästen och vagnen, halvbild | *"Hästen drar och drar …"* (0:22.3) | Hästen lutar sig fram med huvudet lågt och drar, hovarna glider lite. Vagnen står still | trav-3 |
| [07](frames/07.jpg) | 0:25.7 | 3.3 s | Hästen och vagnen | *"Vagnen sitter fast."* (0:26.3) | Vagnen står kvar. Hästen tittar bak mot vagnen | hast-mhm-1 |
| [08](frames/08.jpg) | 0:29.0 | 3.8 s | Hästen och kullen | *"Hör du?"* (0:31.0) | Stilla. Bakom kullen hörs motorn och tuff-tuff **först**, hästen spetsar öronen och tittar mot kullen | tuff-tuff-1, långt bort |
| [09](frames/09.jpg) | 0:32.8 | 6.2 s | Kullen, puffarna | *"Vem puffar så?"* (0:33.8) | En vit puff stiger upp bakom kullen, sedan en till. **Gisspaus 4 s** | tuff-tuff-1, puff-1, puff-2 |
| [10](frames/10.jpg) | 0:39.0 | 4.2 s | Vägen, alla tre | *"En traktor!"* (0:41.0) | Traktorn backar in längs vägen från höger och stannar mjukt framför hästen, tutar. Still 0,4 s **före** namnet. Fia flyger upp | traktor-nara-1, tuta-tut-1 |
| [11](frames/11.jpg) | 0:43.1 | 3.5 s | Kaninen i traktorn, halvbild | *"Och kaninen! Hej, kaninen!"* (0:43.5) | Kaninen vinkar från sätet | kanin-gullig-1 |
| [12](frames/12.jpg) | 0:46.7 | 4.5 s | Alla tre | *"Traktorn, kan du dra loss vagnen?"* (0:47.7) | Hästen har klivit åt sidan, bakom vagnen, och pekar med mulen på vagnen **först**. Efter frågan nickar kaninen och traktorn tutar | hast-mhm-1, tuta-tut-2 |
| [13](frames/13.jpg) | 0:51.2 | 4.0 s | Kaninen vid vagnen | *"Fram med repet!"* (0:52.8) | Kaninen hoppar ner från sätet och knyter repet från traktorns bakdel till vagnens dragstång, hoppar upp igen | hopp-mjuk-1, prassel-tyg-1 |
| [14](frames/14.jpg) | 0:55.2 | 4.7 s | Alla tre | *"Traktorn drar. Dra, dra …"* (0:56.0) | Repet sträcks, traktorn puffar, vagnen rubbas lite | traktor-nara-1, puff-1, tuff-tuff-2 |
| [15](frames/15.jpg) | 0:59.9 | 2.4 s | Alla tre | *"Lite till?"* (1:00.3) | Vagnen gungar tillbaka ner i leran. Kaninen tittar på hästen | traktor-nara-1 lågt |
| [16](frames/16.jpg) | 1:02.3 | 3.1 s | Alla tre | *"Dra, dra …"* (1:02.9) | Andra gången: hjulet kommer halvvägs upp | traktor-nara-1, puff-2 |
| [17](frames/17.jpg) | 1:05.4 | 4.3 s | Alla tre | *"Dra, dra … loss!"* (1:06.0) | Tredje gången: *plopp*, hjulet lossnar på *"loss!"* och vagnen rullar upp på vägen. Leran stänker | traktor-nara-1, lera-2 + plopp-1 på *"loss!"* |
| [18](frames/18.jpg) | 1:09.7 | 5.7 s | Kaninen, närbild | *"Oj! Kaninen fick lera på nosen!"* (1:11.7) | **Utan ord först:** lerklicken landar på kaninens nos, stora ögon, paus 1 s. Efter repliken fnissar kaninen | lera-3, kanin-gullig-3 (fniss) |
| [19](frames/19.jpg) | 1:15.3 | 3.1 s | Alla tre | *"Bra, traktorn!"* (1:15.9) | Traktorn tutar **först**, kaninen fnissar med lera på nosen | tuta-tut-1 |
| [20](frames/20.jpg) | 1:18.4 | 4.6 s | Hästen och vagnen | *"Titta! Ett äpple till hästen."* (1:19.8) | Ett äpple rullar över vagnens kant och ner, hästen fångar det med mulen **före** repliken | plopp-1 |
| [21](frames/21.jpg) | 1:23.0 | 3.3 s | Hästen, närbild | *"Mums, mums!"* (1:23.8) | Hästen knaprar på äpplet **först** | hast-ater-1 (3 s) |
| [22](frames/22.jpg) | 1:26.3 | 3.9 s | Alla tre | *"Tack, traktorn! Tack, kaninen!"* (1:26.9) | Hästen nickar mot traktorn, kaninen vinkar | hast-mhm-1, kanin-gullig-2 |
| [23](frames/23.jpg) | 1:30.1 | 5.8 s | Vägen hem, kameran följer | *"Brum, brum … hem till stallet!"* (1:31.5) | Traktorn drar vagnen längs vägen, hästen travar bredvid. Stallet skymtar till höger | traktor-nara-1, trav-2 |
| [24](frames/24.jpg) | 1:35.9 | 4.0 s | Helbild | *"Åh, vilken rolig dag vid hagen!"* (1:36.5) | Allt i solen: ekipaget har stannat vid stallet, Fia flyger förbi | gårdsljud |
| [25](frames/25.jpg) | 1:39.9 | 6.0 s | Kaninen i traktorn, halvbild | *"Vad sa du, kaninen? Ska du tvätta nosen?"* (1:41.5) | ✱ Kaninen pratar **först** och pekar på nosen. *Pausen:* ett glatt pip och en nick | kanin-gullig-7, -5 |
| [26](frames/26.jpg) | 1:45.9 | 2.9 s | Kaninen i traktorn | *"Ja, bra idé!"* (1:46.3) | Kaninen skuttar i sätet | hopp-mjuk-1 |
| [27](frames/27.jpg) | 1:48.8 | 2.4 s | Kameran glider ut | *"Då säger vi hej då."* (1:49.3) | Vägen, stallet och alla tre | – |
| [28](frames/28.jpg) | 1:51.2 | 3.9 s | Traktorn och hästen | *"Hej då, traktorn! Hej då, hästen!"* (1:51.5) | Traktorn tutar på sitt ord, hästen nickar och gnäggar mjukt på sitt | tuta-tut-1, hast-mhm-1 |
| [29](frames/29.jpg) | 1:55.2 | 5.2 s | Kaninen | *"Och hej då, kaninen! Vi ses!"* (1:55.8) | Kaninen vinkar (armen bakom kroppen, högt). Fia fladdrar bredvid | kanin-gullig-8 |
| [30](frames/30.jpg) | 2:00.4 | 2.8 s | Kritringen | – | Kritringen sluter sig mjukt runt kaninen, till svart | glimt-1 |
<!-- /tabell -->
