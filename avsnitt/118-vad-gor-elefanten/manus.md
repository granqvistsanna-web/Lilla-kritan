# Avsnitt 118 – Vad gör elefanten?

Charad i **Kritans ord på papperet** ([`format/kritans-ord-pa-papperet.md`](../../format/kritans-ord-pa-papperet.md), film B2 under *Nästa omgång*): nio handlingsord som elefanten gör med kroppen, snabeln och öronen. Malin gissar, ibland fel. Kycklingen gömmer sig bakom en stubbe och följer sedan med resten av filmen. Ingen bok, ingen sång. Förlagorna är [109 Vad gör älgen?](../109-vad-gor-algen/manus.md) och [112 Vad gör kaninen?](../112-vad-gor-kaninen/manus.md).

Idé: Sanna 2026-12-25 (*"plan more älgen gör saker videor showing motsatser and more action verbs, maybe use panda and elephant + chick"*, *"do Vad gör elefanten? in subsession"*). Orden, raderna och sakerna är Claudes förslag, godkända med manuset.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-25 (*"Godkänn manuset"*). Förslagen under *Öppet* gäller tills Sanna säger annat | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | stubben, ballongen och hinken har urklipp. Fjädern är ny och ritas i kod | *Saker på papperet* |
| 3 · Röst | – (58 repliker), ✅ får spelas in 2026-12-28 (Sanna 2026-12-25: *"Ja, spela in"*), en tagning, ligger i `alla.py` | [`rost.txt`](rost.txt) |
| 4 · Ljud | genomgånget mot ljudbankens anteckningar, ingen har lyssnat. **Ett ljud saknas: elefantens nysning.** Sanna sa ja till att göra den 2026-12-25, och den görs den 28 december, när krediterna är tillbaka ([`gor-nysning.py`](gor-nysning.py)) | *Ljuden* |
| Rörelserna (före 5) | ✅ stillbildsproven godkända av Sanna 2026-12-25 | [stillbildsprov.jpg](rorelser/stillbildsprov.jpg), `fframes/` (`bash fframes/prov.sh`) |
| Väggen (före 5) | ✅ grön, vald av Sanna 2026-12-25. Kritstrecket som i 117 och receptet, 10 % mörkare än väggen | [stillbildsprov.jpg](rorelser/stillbildsprov.jpg), färgproven (med det äldre, mörkare strecket) i [vaggfarger.jpg](rorelser/vaggfarger.jpg) |
| 5 · Animatik | väntar på Malins röst och nysljudet 2026-12-28 (Sanna 2026-12-25: *"Vänta till 28/12"*) | – |
| 6 · Scenen | – (fframes, som 109 och 112) | – |

## Kort

| | |
|---|---|
| **Titel** | Vad gör elefanten? (avsnitt 118) |
| **YouTube-titel (förslag)** | *Vad gör elefanten? Stampar, sprutar, nyser \| Första orden för små barn \| Lilla Kritan* |
| **Figurer (2)** | **elefanten** ([`elefanten-elsa`](../../karaktarer/elefanten-elsa.md)) bär filmen, **kycklingen** ([`kycklingen-pip`](../../karaktarer/kycklingen-pip.md)) är gäst från ord 3. Elefanten är tre gånger så hög som kycklingen, som i 097 |
| **Plats (1)** | väggen och golvet ur receptet ([*Väggen och golvet*](../../format/kritans-ord-pa-papperet.md)): en färgad vägg med svagt mönster, ett kritstreck 10 % mörkare än väggen i nederkanten och benvitt golv `#FAF8F2`. Väggen ersätter kritlinjen och grästuvorna och går runt skarvlöst längs hela remsan. **Grön `#7FAE62`, vald av Sanna 2026-12-25** (*"use green"*). Teal `#3E9C97` och plommon `#8A76B4` provades, se [vaggfarger.jpg](rorelser/vaggfarger.jpg) |
| **Orden (9)** | stampar, lyssnar, gömmer sig, lyfter, pekar, sträcker sig, sprutar, nyser, skrattar |
| **Utbyggnaderna** | hårt, med stora öron, bakom stubben, kycklingen, på ballongen, högt upp, vatten, så att fjädern flyger, tillsammans |
| **Felgissningar (3)** | *Stampar kycklingen?* (gömmer sig), *Lyssnar elefanten?* (sträcker sig), *Sprutar elefanten?* (nyser). Varje felord har filmen redan lärt ut |
| **Klistermärken (9)** | djuret i handlingen, en stillbild ur riggen per ord |
| **Skämtet** | elefanten gömmer sig bakom den lilla stubben, blundar och tror att ingen ser den |
| **Musik** | ingen ny: `gissa-glad-plockig` på 0,2 som i 109 |
| **Längd** | ca 3:50 före prenumerera-kortet och outrot, se *Längden* |

## Den röda tråden

Varje sak leder till nästa, så att barnet kan följa filmen som en liten berättelse: elefanten stampar → något piper → elefanten lyssnar → kycklingen gömmer sig → elefanten lyfter upp den → en ballong kommer → de når den tillsammans → elefanten sprutar vatten → kycklingen skakar sig torr och tappar en liten fjäder → fjädern kittlar snabeln → elefanten nyser → fjädern landar på kycklingens huvud → båda skrattar.

## Saker på papperet

Kontrollerade mot `rekvisita/` och `assets/rekvisita/` 2026-12-25.

| Sak | Bild | Ord | Finns? |
|---|---|---|---|
| Stubben | `stubbe/cut/stubbe.png` (rakt från sidan, 1,5 gånger så bred som hög) | gömmer sig, lyfter | ja |
| Röda ballongen med snöre | `ballong-rod/cut/ballong-rod-tunn.png` (snöret sitter i bilden) | pekar, sträcker sig | ja |
| Blå hinken | `hink-bla/cut/hink-bla.png`, tom | sprutar | ja |
| Vattnet i hinken, strålen, dropparna | kod, som i 096:s animatik | sprutar | kod, ny i Rust |
| **En liten gul fjäder** | finns inte. Ritas i kod i kycklingens gula, ca 40 px i bild, med vit kant | nyser, skrattar | ny, i kod |
| Väggen, kritstrecket | `fframes/vaggen.py` och `fn vaggen` | – | ja, grön |

Från vänster till höger på remsan: tomt papper (stampar, lyssnar), stubben, hinken. Ballongen svävar in från **vänster**, så elefanten går dit och sedan tillbaka förbi stubben till hinken.

## Rader

Slingan är receptets: handlingen först → frågan → **gisspaus 2,5 s** → Malins gissning → ordet (klistermärket slås upp) → meningen → utbyggnaden → elefantens svar → nästa sak.

| # | Bild | Malin säger | Ljud |
|---|---|---|---|
| – | Tomt papper. Titeln *Vad gör elefanten?* står på papperet i 3 s och tonas bort | – | `glimt-2` |
| 01 | Elefanten går in från vänster, stannar, vinkar högt med armen bakom kroppen | Titta! En elefant. Hej, elefanten! | `steg`, `elefant-trut-2` |
| 02 | Halvnära, elefanten ser nyfiken ut | Vad gör elefanten i dag? | – |
| **1 · stampar** | | | |
| 03 | Elefanten stampar, en fot i taget. Grästuvorna guppar till. Gisspaus | Vad gör elefanten? | `dunk-1`, `dunk-3` |
| 04 | Helbild. Märket *stampar* | Jag vet! Stampar! | `pop`, `dunk-4` |
| 05 | Närbild fötterna | Elefanten stampar. | `dunk-1`, `dunk-3` |
| 06 | Helbild. Högre knän, tyngre stamp, öronen hoppar till | Elefanten stampar hårt! | `dunk-1`, `dunk-3`, `dunk-4` |
| | Svar: elefanten är stolt. Då piper det till höger utanför bild, och elefanten stannar mitt i ett steg | | `fagelunge-pip-1` |
| **2 · lyssnar** | | | |
| 07 | Elefanten står alldeles stilla och lutar huvudet, ena örat vinklas ut. Ett pip till. Gisspaus | Vad gör elefanten? | `fagelunge-pip-2` |
| 08 | Halvnära. Märket *lyssnar* | Jag vet! Lyssnar! | `pop` |
| 09 | Närbild på örat, som vippar vid ett svagt pip | Elefanten lyssnar. | `fagelunge-pip-3` lågt |
| 10 | Halvnära. Båda öronen flaxar ut en gång | Elefanten lyssnar med stora öron! | `oronflax-1` |
| | Svar: elefanten får stora ögon. Den går åt höger mot pipet | | `steg` |
| **3 · gömmer sig** | | | |
| 11 | Stubben glider in. En gul tofs sticker upp bakom den. Kycklingen tittar upp, vinkar och dyker ner igen | Titta, kycklingen! Hej, kycklingen! | `plopp`, `pip-1` |
| 12 | Halvnära stubben. Bara tofsen, toppen av huvudet och en orange fot syns. Tofsen vickar. Gisspaus | Vad gör kycklingen? | `fagelunge-pip-1` lågt |
| 13 | Tofsen stannar | Stampar kycklingen? | – |
| 14 | Kycklingen tittar upp, skakar på huvudet och dyker ner. Elefanten fnissar | Nej! | `pip-1`, `elefant-fniss-1` |
| 15 | Märket *gömmer sig* | Gömmer sig! | `pop` |
| 16 | Närbild tofsen bakom stubbens kant | Kycklingen gömmer sig. | – |
| 17 | Helbild. Elefanten går in bakom stubben och hukar. Den syns överallt: huvudet, öronen, magen och ena foten. Den **blundar**. Sedan repliken | Elefanten gömmer sig också! | `steg`, `landa-mjuk` |
| 18 | Kycklingen tittar upp på elefanten. Elefanten kikar med ett öga och blundar igen | De gömmer sig bakom stubben. | `fagelunge-pip-2` |
| | Svar, 1,5 s utan tal: de får syn på varandra och skrattar till | | `elefant-fniss-3` |
| **4 · lyfter** | | | |
| 19 | Kycklingen skuttar upp på stubben, framför elefantens mage. Elefanten håller om den med båda armarna och reser sig, så att fötterna lämnar stubben. Gisspaus medan den lyfter en gång till | Och nu? Vad gör elefanten? | `hopp-mjuk`, `landa-mjuk` |
| 20 | Helbild. Märket *lyfter* | Jag vet! Lyfter! | `pop` |
| 21 | Närbild kycklingens fötter, luft mellan dem och stubben | Elefanten lyfter. | – |
| 22 | Helbild. Ett lyft till. Kycklingen tar ett litet skutt, landar **på** elefantens huvud och sätter sig | Elefanten lyfter kycklingen! | `hopp-mjuk`, `landa-mjuk`, `pip-1` |
| | Svar: elefanten tittar uppåt, kycklingen tittar ner, båda ler. En ballong svävar in högt till vänster | | `sus-1` lågt |
| **5 · pekar** | | | |
| 23 | Elefanten får syn på ballongen och pekar snett uppåt vänster med hela armen. Gisspaus | Vad gör elefanten? | – |
| 24 | Halvnära. Märket *pekar* | Jag vet! Pekar! | `pop` |
| 25 | Närbild tassen som pekar | Elefanten pekar. | – |
| 26 | Helbild. Ballongen svajar till, armen följer den | Elefanten pekar på ballongen! | `glimt-2` lågt |
| | Svar: elefanten nickar och går **åt vänster** till ballongen med kycklingen på huvudet | | `steg` |
| **6 · sträcker sig** | | | |
| 27 | Helbild. Snöret hänger strax ovanför kycklingen. Elefanten sträcker upp båda armarna och hela kroppen. Snöret är för högt. Gisspaus, ett försök till | Vad gör elefanten? | – |
| 28 | Elefanten stannar med armarna uppe och tittar på tittaren | Lyssnar elefanten? | – |
| 29 | Elefanten skakar lugnt på huvudet, kycklingen fnissar och följer med | Nej! | `elefant-fniss-1`, `fagelunge-pip-3` |
| 30 | Sträcker sig igen. Märket *sträcker sig* | Sträcker sig! | `pop` |
| 31 | Halvnära, armarna och benen blir längre | Elefanten sträcker sig. | – |
| 32 | Helbild. Elefanten så hög den kan, kycklingen sträcker vingen. Den når snöret precis på *upp* | Elefanten sträcker sig högt upp! | `glimt-2` |
| | Svar: kycklingen svävar sakta ner till marken i ballongen. Båda går åt höger, förbi stubben, till hinken. Snöret ligger kvar i vingen | | `pip-1`, `landa-mjuk`, `steg`, `smasteg` |
| **7 · sprutar** | | | |
| 33 | Hinken till höger, tom. Elefanten lutar sig lite bakåt, och en mjuk vattenbåge går ur snabeln ner i hinken. Gisspaus, bågen fortsätter | Vad gör elefanten? | `slang-spruta-1` |
| 34 | Halvnära. Märket *sprutar* | Jag vet! Sprutar! | `pop`, `slang-spruta-2` |
| 35 | Närbild hinken, vattnet stiger till kanten | Elefanten sprutar. | `slang-spruta-3`, `plask-3` |
| 36 | Helbild. En båge rakt upp i luften, stora droppar faller mjukt över båda | Elefanten sprutar vatten! | `slang-spruta-1`, `droppar` |
| | Svar: kycklingen är blöt, blir förvånad i 1 s, ler och skakar sig. En liten gul fjäder lossnar och dalar mot snabeln | | `skaka-vatten-1` |
| **8 · nyser** | | | |
| 37 | Halvnära. Fjädern landar på snabelns spets. Elefanten kniper med ögonen, drar efter andan och nyser litet. Fjädern lyfter och landar igen. Gisspaus, det kittlar på nytt | Vad gör elefanten? | **`elefant-nysning-1`** (saknas) |
| 38 | Elefanten stannar mitt i ett andetag och tittar på tittaren | Sprutar elefanten? | – |
| 39 | Elefanten skakar på huvudet, fjädern sitter kvar | Nej! | `fagelunge-pip-2` |
| 40 | Den nyser igen. Märket *nyser* precis efter nysningen | Nyser! | **`elefant-nysning-1`**, `pop` |
| 41 | Närbild snabeln och fjädern som darrar | Elefanten nyser. | – |
| 42 | Helbild. Den största nysningen, öronen flaxar. Fjädern far upp i en båge. Repliken när fjädern flyger | Elefanten nyser så att fjädern flyger! | **`elefant-nysning-2`** (saknas), `oronflax-2` |
| 43 | Halvnära, elefanten pustar ut och ler | Prosit, elefanten! | `elefant-trut-2` lågt |
| | Svar: fjädern dalar i sicksack och landar på kycklingens huvud, bredvid tofsen | | – |
| **9 · skrattar** | | | |
| 44 | Elefanten ser fjädern på kycklingens huvud och skrattar, armarna mot magen. Gisspaus | Vad gör elefanten? | `elefant-fniss-1` |
| 45 | Halvnära. Märket *skrattar* | Jag vet! Skrattar! | `pop` |
| 46 | Närbild ansiktet, kinderna och ögonen | Elefanten skrattar. | `elefant-fniss-3` |
| 47 | Helbild. Kycklingen skrattar också, båda guppar i takt | Elefanten och kycklingen skrattar tillsammans! | `elefant-fniss-1`, `fagelunge-pip-1`–`3` |
| **Klistermärkesarket** | | | |
| 48 | Kameran glider upp till tomt papper. Nio märken faller in i två rader | En gång till! | `glimt-2`, `pop` |
| 49–57 | Ett märke i taget studsar till på sitt ord, ca 2,5 s var | Stampar! Lyssnar! Gömmer sig! Lyfter! Pekar! Sträcker sig! Sprutar! Nyser! Skrattar! | handlingens ljud lågt |
| **Hej då** | | | |
| 58 | Kameran glider ner. Elefanten och kycklingen står bredvid varandra och vinkar, kycklingen med ballongen i andra vingen | Hej då, elefanten! Hej då, kycklingen! Vi ses! | `elefant-trut-2`, `pip-1` |
| – | Prenumerera-kortet, outrot | – | – |

## Klistermärkesarket

Fem märken i övre raden, fyra i den nedre, i filmens ordning. Pastellfärgerna är 109:s (gult, persika, mint, ljusblått, lila).

| # | Ord | På märket |
|---|---|---|
| 1 | stampar | elefanten med ena foten lyft |
| 2 | lyssnar | elefanten med lutat huvud och örat utåt |
| 3 | gömmer sig | **kycklingen** bakom stubben, tofsen och ögonen över kanten |
| 4 | lyfter | elefanten med kycklingen mellan armarna, luft under fötterna |
| 5 | pekar | elefanten med armen snett upp, en bit av ballongen i kanten |
| 6 | sträcker sig | elefanten lång, båda armarna uppe |
| 7 | sprutar | elefanten, vattenbågen och hinken |
| 8 | nyser | elefanten med hopknipna ögon, fjädern i luften |
| 9 | skrattar | elefanten med armarna mot magen |

På märke 3 syns ögonen, fast de är gömda i filmen. Annars går det inte att se att det är en kyckling när märket är litet.

## Rörelserna: vad som finns i Rust

Läst i koden 2026-12-25: `produktion/fframes-bok/src/elsa.rs`, `pip.rs`, `rigg.rs`, poserna i `figurer/*.json` och 097:s `fframes/src/`. 096 är bara en animatik i JS och har ingen Rust-kod.

| Rörelse | Finns | Nytt |
|---|---|---|
| Går, vila, blinkar, nickar, skakar på huvudet | `Rigg::steg`, `vila`, `rena_ogon`, `nicka`, `skaka_huvud` | – |
| Vinkar | `rigg::vink` | använd inte `Rigg::vinka` eller `Rigg::peka`: de läser `HAND`, som saknas i båda figurernas JSON |
| Stampar | posen `stampar` (bara högra foten) | växla fötter: `ben_y` på vänstra foten också |
| Lyssnar | posen `lyssnar`, öronflaxet i 097 rad 09 | – |
| Gömmer sig | `huka`, uttrycket `sover` (slutna ögon) | lagerordningen: elefanten, kycklingen, stubben |
| Kycklingen skuttar och hoppar | `Rigg::hoppa` | hoppets bana upp på stubben |
| **Lyfter kycklingen** | posen `magen` (armarna framför kroppen), `arm_y`, `huka`, `strack` | **nytt:** kycklingen mellan magen och armarna, följer med när elefanten reser sig, och skuttet upp på huvudet |
| Kycklingen på huvudet | hjässans punkt `KRONA` i 097:s `tider.rs`, posen `sitter` | att den sitter kvar när elefanten går, sträcker sig och skakar på huvudet |
| Pekar snett uppåt | armvinkeln i posen `nar` (92), speglad till vänster arm | använd **inte** posen `pekar`: den pekar snett **nedåt** |
| **Sträcker sig mot ballongen** | posen `strack` (båda armarna uppe, längre ben), kycklingens `nar` | **nytt:** snörets ände möter vingen, ballongen följer kycklingen och bromsar den ner |
| **Sprutar** | strålen i 096:s animatik (`storyboard/kort.html`, JS), snabelns spets (648, 568) ur stillbildsprovet | **nytt i Rust:** strålen, dropparna, vattnet som stiger i hinken |
| **Nyser** | uttrycken `forvanad`, `somnig` och `usch` att blanda | **nytt:** andas in, kniper, stöter framåt, och fjäderns bana |
| Skrattar | uttrycket `skrattar`, `magen`, fnisset i 097 | – |

**Stillbildsproven (25/12, 12 bilder, `rorelser/stillbildsprov.jpg`)** visar att alla fyra går att göra. Talen står i `fframes/src/main.rs`:
- Lyftet: armarna `klapp` 152, `arm_y` −28 (på stubben) och −106 (uppe), ritade en gång till över kycklingen utan egen vit kant. Kycklingen täcker snabeln medan den lyfts.
- Gömstället: stubben 300 bred. När kycklingen är helt gömd syns tofsen och ena vingen men inte fötterna. Elefanten blundar bakom och har en fot synlig.
- Sprutet och fjädern utgår från **(648, 568)**, snabelns spets. (612, 628) är undersidan av böjen.
- Höjden: allt ryms i helbild (zoom 0,7) med ballongen i skala 0,33.

**Det som provades:**

1. **Lyftet.** Armarna är korta och i ett stycke, så elefanten når inte ner till marken. Därför hoppar kycklingen först upp på stubben, i höjd med tassarna. Tassarna ska ligga **på** kycklingens sidor.
2. **Gömstället.** Stubben ska dölja kycklingens ögon men inte tofsen. Förslag i elefantriggens mått: stubben ca 300 bred och 200 hög, kycklingen ca 270 hög. Både kycklingen och elefanten står lite åt sidan, så att en fot syns.
3. **Sprutet.** Snabeln är en del av den låsta konsten och kan inte lyftas. Vattnet går ur snabelns spets, som Sanna godkände i 096 (A). Hinken står till **höger**, dit spetsen pekar, så att strålen inte går tvärs över magen.
4. **Höjden på *sträcker sig*.** Elefanten, kycklingen och ballongen ovanpå varandra ska rymmas i helbilden.

## Ljuden

Mot [`assets/ljud/effekter/README.md`](../../assets/ljud/effekter/README.md), filernas längd och toppnivå. Ingen har lyssnat för den här filmen.

| Ljud | Används till | Att veta |
|---|---|---|
| `elefant-trut-2` | hej, prosit, hej då | den mjukaste. **Inte `-4`–`-6`**: de saknar rad i ljudbanken och ligger på 0 dB |
| `elefant-fniss-1`, `-3` | fniss, skratt | **inte `-2`** förrän någon lyssnat: whisper-kollen nämner bara 1 och 3 |
| `pip-1`, `fagelunge-pip-1`–`3` | kycklingen | inga ord |
| `dunk-1`, `-3`, `-4` | stampen | mjuka, det ska inte låta farligt |
| `steg`, `smasteg` | elefantens och kycklingens gång | – |
| `oronflax-1`, `-2` | öronen | gjorda för elefanten i 097 |
| `slang-spruta-1`–`3` | sprutet | valda i 096, men saknar rad i ljudbanken. Källa och licens måste kollas före uppladdning |
| `plask-3`, `droppar`, `skaka-vatten-1` | hinken, dropparna, kycklingen skakar sig | `skaka-vatten` är en hund: ljusa upp den för kycklingen. **Inte `plask-4`**, nästan tyst |
| `sus-1` | ballongen svävar in | lågt, första 2 s |
| `hopp-mjuk`, `landa-mjuk`, `plopp`, `pop`, `glimt-2` | skutt, landningar, tofsen, märkena, titeln | `glimt-1` är svag |
| **`elefant-nysning-1`, `-2`** | nysningarna | gjorda 2026-12-28, ingen har lyssnat |

`dinon-nysning-1` finns, men den är rosa dinons röst, så den används inte.

**Prompt för nysningen** (ElevenLabs Sound Effects, 1,5 s, influence 0,55, inte genererad). Två tagningar behövs: en liten och en större.

```text
Cute little cartoon baby elephant sneezing through its trunk: two tiny quick ticklish breaths in, then one short soft airy toot-like sneeze, funny and gentle, not loud, absolutely no spoken words in any language, only the animal sound, close dry recording, no music, no background
```

Kör whisper på varje tagning och kasta dem som säger ord. Ett eget fniss för kycklingen saknas också. `fagelunge-pip-1`–`3` i snabb följd räcker som förslag.

## Ändrat mot tabellen i receptet

- **Lyfter:** kycklingen hoppar upp på stubben först och hålls framför magen. Elefantens armar är för korta för att lyfta den från marken eller hela vägen upp på huvudet, så det sista är ett litet skutt.
- **Sträcker sig *högt upp*, nyser *så att fjädern flyger*.** I tabellen stod *högt* på båda, men ordet betyder två olika saker där.
- **Fjädern kommer från kycklingen** när den skakar sig torr. Då finns det en anledning till att den dyker upp, och den blir också det roliga i *skrattar*.
- **Ballongen kommer från vänster.** Det ger filmens vandring åt vänster, som receptet vill ha.
- **Ny replik: *"Prosit, elefanten!"*** Det är filmens vardagsartighet.

## Längden

Uppskattning med 109:s tempo: början 12 s, stampar 15, lyssnar 15, gömmer sig 27, lyfter 20, pekar 17, sträcker sig 20, sprutar 19, nyser 22, skrattar 17, vandringarna 12, arket 26, hej då 6 = 228 s, alltså **ca 3:50**. Räknas om ur röstfilerna.

## Gissa, lära, lugnt

- **Gissa (nio gånger, 2,5 s):** frågan kommer medan handlingen pågår.
- **Lära:** nio handlingsord, vart och ett minst fyra gånger (ordet, meningen, utbyggnaden, arket). Felgissningarna repeterar *stampar*, *lyssnar* och *sprutar*.
- **Visa, vänta, säg:** handlingen först, Malin efter.
- **Lugnt:** mjuka stamp, nysningen är liten och rolig, vattnet faller som droppar och aldrig rakt i ansiktet. Ingen figur vänds runt.
- **Språket:** inga djurnamn, inget *du*, inga stödrepliker, ingen rörelsefråga till barnet.

## Öppet

1. ~~Orden och ordningen~~ ✅ godkända med manuset.
2. **Fjädern:** en liten gul fjäder i kod (förslaget), eller en egen bild?
3. ***"Prosit, elefanten!"***: behåll (förslaget) eller stryk?
4. **Nysljudet:** ✅ görs i ElevenLabs med prompten ovan (Sanna 2026-12-25: *"Gör nysljudet"*). **Görs 2026-12-28** med [`gor-nysning.py`](gor-nysning.py), står i [inspelningslistan](../../produktion/youtube/inspelning-2026-12-28/README.md).
5. **Ballongen:** kycklingen håller den filmen ut (förslaget), eller ska den flyga iväg?
