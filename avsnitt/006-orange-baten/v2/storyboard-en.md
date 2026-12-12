# Storyboard – 006 The Orange Song, funkversionen (ombyggd 2026-12-12)

Sanna 2026-12-12: *"this needs deep qa, some scenes are oddly slowed down. need to rethink video considering the new song and how it can match better"*. Ersätter utkastet från 2026-12-06 (byggdes aldrig).

## QA av den gamla filmen

Förhandsvisningen hon såg (5/12) och `film/avsnitt-006-v2-en.mp4` (7/12, den som ligger schemalagd) är **samma film**: samma klipp och tider, den senare bara i full kvalitet. Allt nedan finns kvar i den.

**Orsaken:** `kit.js` `enScen()` spelade den svenska animationen genom en styckvis tidskarta (`../en/rader.txt`, 62 bitar) i 0,21–2,13 gånger farten. Dansen räknade dessutom i reggaens 104 slag/min mot funkens 120–123.

| Filmtid | Fart | Vad man såg |
|---|---|---|
| 0:09–0:16 | 1,7–2,1 × | Disa vinkar och båten kör för fort, kritan ritar inget i den engelska |
| 0:27–0:44, 1:24–1:40 | **0,43–0,74 ×** | båda refrängerna i halvfart, armarna uppe medan kören tiger |
| 0:54–1:04 | **0,24 ×** | 9 s groove med full energi, bilden nästan en stillbild |
| 1:15–1:19 | **0,21 ×** | "Can you see?", stillbild i 4 s |
| 1:48–1:50 | 1,7 × | cirklarna på "round" jäktar |
| 2:10–2:20 | 0,7–0,9 × | ankan hoppar i slow motion |
| 2:27 | 2,1 × | "hooray" hinner inte synas |
| 2:56–3:06 | **0,44–0,68 ×** | samlingen och första hej då; kritsvepet i halvfart |
| 3:06–3:36 | 1,2 × / 0,8 × | samma dans i repris två gånger, sedan hoppar ankan in en gång till fast hon redan står där |
| 3:51–4:07 | **0,39–0,58 ×** | fisken, fågeln och "best color" andra gången |
| 4:15–4:26 | 0,67 × | hej då utdraget över hela slutet |

**Tiderna var också fel.** `rader.txt` låg upp till 2 s före rösten (första "Orange!" 0:20.3, inte 0:18.5; "The duck!" 2:07.1, inte 2:05.8; "The vest" 1:09.4, inte 1:10.2), så bilden kom inte på ordet ens där farten var rätt.

## Så byggs den nu

- **Egna scener:** `scener-en/` (sjon, bryggan, discot, hejda), skrivna i sångtid. Ingen tidskarta, inget `setpts`, allt i den fart det är animerat. De svenska scenerna i `scener/` delar bara `kit.js`.
- **Takten:** `scener-en/kit-en.js` har sångens 521 uppmätta slag (virvel och bastrumma, medel 0,493 s). Jämna slag är bastrumman, taktens etta är n % 4 = 0.
- **Rörelsen:** kroppen gungar ett steg per två slag (lugnt) med ett litet svikt på varje slag. Hopp landar på bastrumman, klapp på varje slag. Klipp på slag.
- **Avsnittstid = sångtid + 9,0.** Sången oklippt.
- Sångtiderna nedan är mätta i spektrogram och med whisper i korta fönster (± 0,15 s). Rader med ≈ är osäkra.

## Bilderna (sångtid)

### Kritan ritar och sjön (`sjon`, 0:00–1:33.9)

| Tid | Sjungs | Bild och rörelse |
|---|---|---|
| 0:00.0 | (mjuka klaviaturer) | Svepet glider undan: papper. Kritan ritar båtens kontur i ett drag (2,7 s), båten fylls i |
| 0:04.2 | The dino sails | **Dinon tittar upp ur båten** på "dino", vinkar |
| 0:06.2 | her orange boat | Flaggan reser sig, båten glittrar, hon pekar på den |
| 0:07.7 | toot, toot, toot | Båten hoppar till på tre slag |
| 0:09.5 | on the waves | Kritan ritar blå vågor under båten, sjön växer fram ur dem, kameran in |
| 0:10.8 | The dino looks for orange now | Båten kör, hon spanar vänster och höger |
| 0:15.3 | come and look – you and me! | Närbild: vinkar in, pekar på "you", tassarna på magen på "me" |
| 0:18.3 | (grooven slår in, 1 takt) | Sjön blir orange, solen går upp, hon häpnar |
| 0:20.3, 0:22.3 | Orange! (Orange!) | Armarna upp på ropet, **fisken hoppar på ekot** |
| 0:24.0 | Orange is the best color! | Kritan ritar regnbågen över henne |
| 0:28.3, 0:30.1 | Orange! (Orange!) | Som ovan, närmare på andra |
| 0:32.0 | Like a juicy orange! | Apelsinbubblan, blinkar på "orange" 0:34.1 |
| 0:34.8 | Toot × 5 | Båten hoppar på slagen |
| 0:36.7 | what's orange? Let's find out! | Pekar ut åt höger |
| 0:38.8 | What's orange? Look right there! | Fisken hoppar upp framför fören (0:40.3) |
| 0:42.3 | The fish is orange | Nära: fisken guppar och tittar på henne, hon nickar till barnet |
| 0:44.2 | splash, splash, splash! | Två små plask på slagen, sedan det stora hoppet |
| **0:46.2** | (9 s groove, **ny**) | **Fisken och båten härmas:** hon skrattar i närbild; fisken hoppar, båten svarar med två hopp, en gång till, sedan hoppar de tillsammans och hon vinkar hej då |
| 0:54.7 | What's orange? Look right there! | Fågeln flyger in, hon pekar |
| 0:58.2 | The bird is orange – tweet × 3! | Nära; hon flaxar ett slag per "tweet" |
| 1:01.7 | (mjukt, utan sång) | Vinkar till fågeln som flyger |
| 1:03.4 | What else is orange? Can you see? | Tänker, lutar sig mot barnet |
| **1:06.1** | (2 takter groove, barnet letar) | Letar vänster, höger i normal fart; kameran in mot västen som glittrar |
| 1:09.4 | The vest is orange – and the flag too! | Tassarna på västen, pekar på flaggan (1:11.1) |
| 1:14.1 | Thump, thump, thump! | Klappar på relingen på tre slag |
| 1:16.1 | Refräng 2 | Samma handlingar, nu flyger fågeln förbi på ropen |
| 1:33.1 | – | Orange kritsvep |

### Bryggan (`bryggan`, 1:33.9–2:19.9)

| Tid | Sjungs | Bild och rörelse |
|---|---|---|
| 1:34.4 | What's orange? Look right there! | Båten lägger till, ankan pekar på korgen |
| 1:37.9 | The orange is orange | In på apelsinen, som skuttar |
| 1:39.6 | round, round, round! | Tre kritringar, en per ord |
| **1:41.9** | (8 s groove) | Äpplet (nej), apelsinen (ja!), vingen möter tassen, dinon håller upp den. **Bananen är struken**, så att varje sak får 1,5 s och en reaktion |
| 1:50.3 | Uh-oh, splash! | Apelsinen glider ur tassen, plasket på "splash" 1:51.3 |
| 1:51.8 | There it floats away! Further × 3 | Ankan nära, sedan helbild: ett steg per "further" |
| 1:55.9 | Oh no! The dino is sad – sniff × 3 | Nära, gråter |
| 2:01.1 | Who can help? × 3 | Tänker |
| 2:03.6 | (hållna stråkar, 3 s) | Ankan pekar på apelsinen som blänker, får en idé |
| 2:06.1 | The duck! (The duck!) | Närbild på ankan, stolt |
| 2:08.4 | jumps in – splash! | Hoppet, plasket 2:09.3 |
| 2:10.0 | swims, quack × 3 | Under båten ut till apelsinen |
| 2:13.1 | Bring the orange here × 3 | En knuff per "here" |
| 2:15.3 | Half for me and half for you! | Delas på "half", **andra halvan flyger till ankan på "you"** |
| 2:16.8 | Yum × 3 – hooray, hooray! | En tugga per "yum", armarna upp på varje "hooray" |

### Discot (`discot`, 2:19.9–3:42.6)

| Tid | Sjungs | Bild och rörelse |
|---|---|---|
| 2:19.9 | Dance break! (Dance break!) | Dinon dansar, ankan hoppar in på ekot |
| 2:23.3 | Hop × 3 · Spin around! · Clap × 3 | Solon: grodan, fjärilens ögla, ankan |
| 2:29.3 | Everybody's dancing – orange dance! | Alla; ett eget drag per rop (2:31, 2:33, 2:35, 2:37) |
| 2:38.4 | The fish, the bird, vest and orange and boat | Samlingen, varje sak på sitt ord |
| 2:45.5 | Orange! × 3 · best color · juicy orange | Tillbaka, händerna på magen, tittar på apelsinen |
| **2:54.6** | Bye-bye – toot, toot! (grooven stannar) | **Låtsasslutet:** ljuset sänks, alla vinkar, båtmärket tutar |
| **2:56.5** | (31 s groove, **ny**) | Ljuset på, alla hoppar till och dansar (4 takter) |
| **3:04.4** | | **Härma-dansen:** en visar en takt, alla gör efter: hopp, armarna upp, klapp, flaxa (8 takter) |
| **3:20.0** | | **Orange paraden:** fisken, fågeln och apelsinen far förbi framför dansarna, en per takt |
| 3:27.9 | Hop · Spin around · Clap (andra gången) | Nu gör **alla** varje drag |
| 3:34.0 | Everybody's dancing – orange dance × 3 | Alla, armarna upp på varje rop |

### Hej då på sjön (`hejda`, 3:42.6–4:17.5)

| Tid | Sjungs | Bild och rörelse |
|---|---|---|
| 3:42.6 | – | Kritsvep. Båten kör in, ankan flyter, fjärilen vid flaggan |
| 3:44.5 | The fish – orange! (Orange!) | **Den riktiga fisken** hoppar |
| 3:46.5≈ | (The bird –) orange! (Orange!) | Fågeln flyger förbi |
| 3:50.9 | Vest and orange and boat – orange! | Västen glittrar, apelsinen skuttar i vattnet, båten hoppar |
| 3:54.9 | Orange is the best color, like a juicy orange! | Händerna på magen, alla tittar på apelsinen |
| 4:00.3 | Bye-bye, bye-bye – toot, toot! | Vinkar en i taget, båten hoppar på varje tut |
| **4:07.3** | (8 s groove till sista slaget) | Båten **kör ut mot horisonten** med fjärilen efter, fisken hoppar, ankan vinkar |
| 4:17.5 | – | Rakt klipp till prenumerera-kortet |

## Medvetna val (säg till om du vill annat)

1. Första hej då är ett låtsasslut i discot, i stället för att åka till sjön och tillbaka (utkastets E34–E35).
2. Slutet är båten som kör mot horisonten, inte tillbaka till teckningen med klistermärken (E45–E46).
3. Fjärilen är inte med på sjön i början, så att kritan och fisken får vara ensamma.
