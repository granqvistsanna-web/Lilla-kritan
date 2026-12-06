# Storyboard – 006 The Orange Song, funkversionen (utkast 2026-12-06, inte godkänt)

**Varför en ny storyboard:** förhandsvisningen 5/12 var den svenska reggae-animationen tidsförvrängd till funken (`../../en/rader.txt` → `kit.js` `enScen()`). Bitar gick i 0,2–0,5 gånger farten (0:55–1:03 och 1:15–1:19 i avsnittet nästan stillbilder, refrängerna i halvfart) och dansen följde reggaens 104 bpm, inte funkens 123. Sanna 2026-12-06: *"some scenes are oddly slowed down … rethink video considering the new song"* → full ny storyboard.

## Det som ligger fast

| | |
|---|---|
| **Sången** | `../../en/sang.m4a` (funken, 4:17.5, ca 123 bpm), **oklippt**. Ord och tider i `../../en/rader.txt`, takterna i `../../en/takter.txt` (takt ≈ 1,95 s) |
| **Ingen tidsförvrängning** | Scenerna räknar i funkens egna sekunder. Allt rör sig i normal fart. Är en bit i sången längre än handlingen fylls den med nya slag i takten, aldrig med en utdragen rörelse |
| **Takten** | `SLAG = 0,4876` i engelska scener. Kroppen gungar i **halvtakt** (ett gung per två slag, ca 61 per minut, lugnt: "lugn rörelse, inte studsig"), huvudet och svansen följer efter, klapp, hopp och tut landar på slaget. Klipp på taktettor |
| **Avsnittstid** | sångtid + 9,0 (den engelska jingeln) |
| **Figurer och platser** | Disa (dinon), Agda (ankan); Gurra och Fia bara i discot (fyra dansare, som 013). Sjön och bryggan, plus discot. Fisken och fågeln är saker |
| **Återanvänds** | båten med Disa, sjön, bryggan, discot, fisken, fågeln, apelsinen, kritsvepet, `kritan-ritar.js`, dansen från 28/11 – koden finns. Det nya är tajmingen och bitarna som funken har men reggaen inte hade |

Tider: **sång** = tid i `en/sang.m4a`, **avs** = i avsnittet. Tider med ≈ ur Whisper/takten, låses mot ljudet när scenerna byggs.

## Bilderna

### Kritan ritar (ny: funken sjunger inget intro, så kritan ritar under första versen)

| # | Sång | Avs | Takt | Sjungs | I bild | Ansikten |
|---|---|---|---|---|---|---|
| E00 | 0:00 | 0:00 | – | jingeln | Engelska introt (fast), slutar i det orange kritsvepet | – |
| E01 | 0:00.0 | 0:09.0 | 1–2 | (mjuka klaviaturer) | Papper. Kritan ritar v2-båtens kontur i ett lugnt drag (ca 2,8 s), sedan flaggstången | – |
| E02 | 0:03.6 | 0:12.6 | 2–3 | ♪ The dino sails her orange boat, | Riktiga båten fylls i inifrån **på "orange boat"** (pling, krit-gnistor) | – |
| E03 | 0:07.5 | 0:16.5 | 4–5 | ♪ toot, toot, toot – on the waves! | Båten hoppar till på varje "toot" (mistluren). Kritan ritar blå kritvågor under skrovet **på "waves"**, vattnet fylls i | – |
| E04 | 0:10.0≈ | 0:19.0 | 5 | (slutet av raden) | Kritan flyger ut uppe till höger, **zoom in** i båten | – |

### Sjön – vers och refräng 1

| # | Sång | Avs | Takt | Sjungs | I bild | Ansikten |
|---|---|---|---|---|---|---|
| E05 | 0:10.7 | 0:19.7 | 6 | ♪ The dino looks for orange now, | Den ritade båten blir Disas båt på sjön. Hon spanar med tassen över ögonen, åt vänster, sedan åt höger, på taktettorna | Disa: **nyfiken** |
| E06 | 0:15.4 | 0:24.4 | 8–9 | ♪ come and look – you and me! | Närbild. Disa tittar på tittaren och vinkar in barnet (vink, armen bakom kroppen) | Disa: **jatteglad** |
| E07 | 0:18.5 | 0:27.5 | 10–17 | Refräng 1 | Refrängdansen i takten. "Orange!" armarna upp på rösten, ner på ekot. "Best color" tassarna på västen, gunga. "Juicy orange!" apelsinbubblan poppar upp och blinkar (kawaii 1 av 3) | Disa: **jatteglad / glad** |
| E08 | 0:34.9 | 0:43.9 | 18 | ♪ Toot ×5 – | Båten hoppar på varje toot, Disa knytnävspumpar på de två sista | Disa: **jatteglad** |
| E09 | 0:36.7 | 0:45.7 | 19 | ♪ what's orange? Let's find out! | Närbild, pekar ut åt höger och tittar dit | Disa: **nyfiken** + **pekar** |

### Fisken och den nya grooven (9 s instrumentalt med full energi)

| # | Sång | Avs | Takt | Sjungs | I bild | Ansikten |
|---|---|---|---|---|---|---|
| E10 | 0:38.6 | 0:47.6 | 20–21 | ♪ What's orange? … Look right there! | Fisken hoppar upp framför fören, plask. Disa förvånad, pekar | Disa: **forvanad** |
| E11 | 0:42.5 | 0:51.5 | 22 | ♪ The fish is orange – splash ×3! | Ett stort fiskhopp (Sannas feedback 28/11), Disa armarna upp | Disa: **jatteglad** |
| **E12** | 0:45.6 | 0:54.6 | 23–27 | (groove, **ny**) | **Fisken följer båten.** Sjön glider, kameran åker med i sidled. Fisken skuttar bredvid båten en gång varannan takt (takt 23, 25, 27), Disa dansar i båten (`batLiv` 1) och klappar i takt åt fisken. Takt 27: fisken vinkar med fenan och dyker, Disa vinkar hej då. Inget står stilla | Disa: **fnissig → glad** |

### Fågeln och frågan

| # | Sång | Avs | Takt | Sjungs | I bild | Ansikten |
|---|---|---|---|---|---|---|
| E13 | 0:54.8 | 1:03.8 | 28–29 | ♪ What's orange? … Look right there! | Ett pip hörs, Disa tittar upp. Fågeln flyger in från höger och flaxar på stället | Disa: **nyfiken** |
| E14 | 0:58.4 | 1:07.4 | 29–30 | ♪ The bird is orange – tweet ×3! | Närbild, Disa flaxar med armarna en gång per tweet, fågeln bredvid | Disa: **fnissig** |
| E15 | 1:01.5 | 1:10.5 | 31–32 | ♪ What else is orange? Can you see? | Närbild. Musiken blir tunn. Disa tittar på tittaren med huvudet på sned | Disa: **nyfiken** |
| **E16** | 1:06.3 | 1:15.3 | 33–34 | (två takters paus, barnet letar) | **Ny, i normal fart:** Disa tittar sig omkring (vänster, höger, ett slag var), sedan ner. Kameran glider in mot västen, västen glittrar en gång som ledtråd på takt 34 | Disa: **tanker → forvanad** |
| E17 | 1:10.2 | 1:19.2 | 35–36 | ♪ The vest is orange – and the flag too! | Klappar på västen (glitter), pekar bakåt på flaggan (glitter) | Disa: **stolt** |
| E18 | 1:13.6 | 1:22.6 | 37 | ♪ Thump ×3! | Klappar på relingen på slagen, båten gungar | Disa: **jatteglad** |

### Refräng 2 och bryggan

| # | Sång | Avs | Takt | Sjungs | I bild | Ansikten |
|---|---|---|---|---|---|---|
| E19 | 1:15.4 | 1:24.4 | 38–47 | Refräng 2 + "Toot ×6 – what's orange?" | Samma dans som E07, men fågeln flyger förbi bakom Disa tre gånger (som 28/11). Kawaii 2 av 3 | Disa: som E07 |
| E20 | 1:33.8 | 1:42.8 | 47 | – | Orange kritsvep, 1,6 s, ingen sak, klippet på ettan i takt 48 | – |
| E21 | 1:34.3 | 1:43.3 | 48–49 | ♪ What's orange? … Look right there! | Bryggan. Agda med korgen, båten puttrar in och lägger till | Agda: **glad** · Disa: **glad** |
| E22 | 1:38.2 | 1:47.2 | 50–51 | ♪ The orange is orange – round ×3! | Kameran in på apelsinen i korgen, sedan Disa: tre kritringar i luften, en per "round" | Disa: **glad** |
| **E23** | 1:41.4 | 1:50.4 | 52–55 | (fyra takter groove) | **En sak per takt:** takt 52 Agda lyfter äpplet (Disa skakar på huvudet), 53 bananen (samma), 54 apelsinen (stor glad nick), 55 vingen möter tassen och Disa håller upp apelsinen | båda: **glad → jatteglad** |

### Problemet och ankan

| # | Sång | Avs | Takt | Sjungs | I bild | Ansikten |
|---|---|---|---|---|---|---|
| E24 | 1:49.8 | 1:58.8 | 56–57 | ♪ Uh-oh, splash! There it floats away! | Apelsinen glider ur tassarna, plask, Agda förvånad | Disa: **forvanad** |
| E25 | 1:53.2 | 2:02.2 | 58–59 | ♪ Further ×3 … (Oh no!) | Apelsinen driver ut åt vänster, ett steg per "further" | Disa: **ledsen** |
| E26 | 1:57.0 | 2:06.0 | 60 | ♪ The dino is sad – sniff ×3 | Närbild, en snyft per ord, gungar bara med andningen | Disa: **ledsen** |
| E27 | 2:01.0 | 2:10.0 | 61 | ♪ Who can help? ×3 | Disa tittar på tittaren och funderar | Disa: **tanker** |
| E28 | 2:04.3 | 2:13.3 | 61–62 | (den tysta takten) | Agda pekar med vingen ut mot apelsinen | Agda: **nyfiken** |
| E29 | 2:05.8 | 2:14.8 | 62–69 | ♪ The duck! … jumps in – splash! … swims, quack ×3 … Bring the orange here – here ×3! … Half for me and half for you! … Yum ×3 – hooray ×2! | Som den svenska: hoppet rakt fram från bryggans kant, simmar, knuffar apelsinen på varje "here", halvorna på "half", en tugga per "yum", armarna upp på "hooray" (kawaii 3 av 3). Varje rörelse på slaget | båda |

### Danspaus 1 (solon)

| # | Sång | Avs | Takt | Sjungs | I bild |
|---|---|---|---|---|---|
| E30 | 2:19.3 | 2:28.3 | 71–72 | ♪ Dance break! (Dance break!) | Rakt klipp till discot (orange kula). Disa i mitten, Agda hoppar in på ekot |
| E31 | 2:22.9 | 2:31.9 | 73–76 | ♪ Hop! · Spin around! · Clap! | Solon som i den svenska: grodan hoppar (skuttar in från vänster), Fia flyger en ögla, Agda klappar. Varje solo på slagen |
| E32 | 2:29.3 | 2:38.3 | 77–80 | ♪ Everybody's dancing – orange dance! … | Alla fyra dansar i takt åt samma håll; på varje eko gör en sitt drag |
| E33 | 2:38.5 | 2:47.5 | 81–85 | ♪ The fish – orange! · The bird – orange! · Vest and orange and boat – orange! · Orange is the best color, like a juicy orange! | Listan som i den svenska: dansarna går ur bild en i taget, varje sak stor mitt i bild på sitt ord, tillbaka på sista "orange!", tassarna på magen |

### Hej då – och tillbaka (ny: funken fortsätter efter första hej då)

| # | Sång | Avs | Takt | Sjungs | I bild | Ansikten |
|---|---|---|---|---|---|---|
| **E34** | 2:54.0 | 3:03.0 | 88–89 | ♪ Bye-bye, bye-bye – toot, toot! (sedan **stopp**, takt 89 nästan tyst) | Disa kör ut ur discot i båten, tut tut, de andra vinkar. I stoppet: tom dansgolv, kulan snurrar, alla tittar mot kanten där båten försvann | alla: **glad → forvanad** |
| **E35** | 2:56.5 | 3:05.5 | 90–91 | (grooven slår i, full energi) | **Tut tut! Disas båt kör in igen** på ettan i takt 90. Alla jublar, armarna upp | alla: **jatteglad** |

### Orange disco (ny: 16 takter groove utan röst, ca 31 s)

Fyra delar om fyra takter, var och en något barnet kan göra med:

| # | Sång | Avs | Takt | I bild |
|---|---|---|---|---|
| **E36** | 2:58.5 | 3:07.5 | 92–93 | Ljuset blir varmare, orange ljusfläckar från kulan glider över golvet. Alla dansar sidsteget i takt (dansen från 28/11) |
| **E37** | 3:02.5 | 3:11.5 | 94–97 | **Härma-dansen:** en dansare visar sitt drag i en takt, alla gör efter i nästa. Grodan: hopp. Ankan: klapp. Disa: armarna upp. Fia: flaxa med armarna (ingen snurrar). Den som visar får en liten kamerainåkning |
| **E38** | 3:10.3 | 3:19.3 | 98–101 | **Orange paraden:** sakerna från sången passerar över golvet framför dansarna, en per takt: fisken skuttar förbi, fågeln flyger förbi, apelsinen rullar förbi, flytvästen dansar förbi. Dansarna pekar och klappar |
| **E39** | 3:18.1 | 3:27.1 | 102–105 | Alla dansar tillsammans, kameran glider sakta in. Sista takten: alla i en glad slutpose (hurra) på ettan |

### Danspaus 2 (alla tillsammans) och listan på sjön

| # | Sång | Avs | Takt | Sjungs | I bild | Ansikten |
|---|---|---|---|---|---|---|
| **E40** | 3:27.4 | 3:36.4 | 106–109 | ♪ Hop! · Spin around! · Clap! · Everybody's dancing | **Nu gör alla varje drag** (andra gången ska se annorlunda ut): alla hoppar, Fia flyger en ögla medan de andra ritar en cirkel med armen, alla klappar, alla dansar | alla: **jatteglad** |
| E41 | 3:36.4 | 3:45.4 | 110–112 | ♪ (Orange dance!) … orange dance | Alla dansar, kameran drar sig ut | |
| **E42** | 3:42.2 | 3:51.2 | 113–116 | ♪ The fish – orange! · The bird – orange! · Vest and orange and boat – orange! | **Kritsvep till sjön.** Hej då-bilden från den svenska: Disa i båten, Agda flyter bredvid, Fia ovanför flaggan (tre figurer). Den riktiga fisken hoppar förbi på "fish", fågeln flyger förbi på "bird", västen glittrar, apelsinhalvan, båten tutar | alla: **jatteglad** |
| E43 | 3:54.0 | 4:03.0 | 117–120 | ♪ Orange is the best color, like a juicy orange! | Alla tre gungar i takt med tassarna på magen, kameran in | alla: **glad** |
| E44 | 4:00.3 | 4:09.3 | 121–124 | ♪ Bye-bye, bye-bye – toot, toot! | Den riktiga hej då: Disa, Agda och Fia vinkar en i taget, fisken hoppar en hög båge och alla gör ett glatt hopp (Sannas feedback 28/11) | alla: **jatteglad** |

### Slutet (11 s groove efter rösten)

| # | Sång | Avs | Takt | I bild |
|---|---|---|---|---|
| **E45** | 4:05.4 | 4:14.4 | 125 | I stoppet: **zoom ut** – sjön blir kritteckningen på papperet igen (samma bild som i E04), som en bokstöd till början |
| **E46** | 4:07.4 | 4:16.4 | 126–129 | De orange sakerna poppar upp runt båten på papperet som klistermärken (skillen `klistermarken`), ett per takt: fisken, fågeln, apelsinen, västen. Kritan flyger förbi och vinkar ut uppe till höger på sista takten |
| E47 | 4:17.5 | 4:26.5 | – | Rakt klipp till prenumerera-kortet (engelska), utan dess öppnings-iris; kortets iris är slutet |

**Längd:** ca 4:32 (sången 4:17.5 + introt 9,0 + kortet ca 5,95).

## Repliker

Inga, som den svenska: allt som sägs sjungs.

## Bygget (när storyboarden är godkänd)

- Egna engelska skottlistor i `scener/sjon`, `bryggan` och `discot` (`?en`), skrivna i funkens tider ur `en/rader.txt` och `en/takter.txt`. `enScen()` och tidskartan i `en/rader.txt` används inte längre för funken.
- `kritan-ritar` får en engelsk version (E01–E04); slutet E45–E46 blir en ny kort bit eller en del av sjön.
- `SLAG` och fasen i `batLiv` och discots dans sätts från funkens takt i engelska läget.
- Förhandsvisning `--snabb` bit för bit (sjön, bryggan, discot, slutet), sedan grovklipp, QA (`qa-film.sh`, täta bilder vid kontakter) och feedbacksidan. Slutrendering i molnet.

## Öppna frågor

1. **Hej då och tillbaka (E34–E35):** båten kör ut på första hej då och tillbaka in när grooven slår i. Är det roligt, eller ska första hej då bara vara vinkning kvar i discot?
2. **Orange disco (E36–E39):** härma-dansen och orange paraden – rätt idé för de 31 sekunderna?
3. **Slutet (E45–E46):** tillbaka till kritteckningen med klistermärken, eller båten som seglar bort på sjön?
