# Mix 5 – Sjung, pussla och gissa – text till YouTube

**Offentlig från 2026-11-25 kväll (Sanna): https://youtu.be/0YJDld_yzwY** (satt till Offentlig medan videon bearbetades; YouTube publicerar när bearbetningen är klar) (bygget från 25 nov, 68:47, med nya 016, 036 och 039 och prenumerera-kortet sist; "Återanvänd detaljer" från RIKBf8TGJqk, ny beskrivning, miniatyren `thumbnail/miniatyr-strimma.png`, spellistor: alla avsnitt, Färgsånger, Barnsånger, Mixar; inte Tittut längre, mixen har ingen tittut). **Förra uppladdningen RIKBf8TGJqk är privat sedan 2026-11-22 (Sanna) och lämnas orörd. Var offentlig från 2026-11-20 kväll:** https://youtu.be/RIKBf8TGJqk (ersätter https://youtu.be/2KxF0NP6_s4, som nu är olistad och borttagen ur spellistorna; Sanna 20 nov). Laddad upp med "Återanvänd detaljer", ny beskrivning och miniatyr; inga taggar. Filen: `mix-5.mp4` (66:44, ombyggd 20 nov kväll utan leopard-Tittut och med ljudfixen: 003, 004 och Blinka tystnade 9–11 s före slutet eftersom uttoningen räknades från filens början; tidigare ombyggd 20 nov med `satt-ihop.sh` efter 036:s och 039:s omrenderingar 18 nov kväll; bygget från 18 nov 14:12 ligger kvar som `mix-5-forra.mp4` tills den här är godkänd). Titeln kortades till 96 tecken ("En timme" i stället för "Över en timme"; YouTube tillåter 100). Miniatyr: `thumbnail/miniatyr-strimma.png` (`node verktyg/miniatyr-render.mjs mix-5`): orange strimma, "Mix · sjung, pussla, gissa", "67 min", egen hjältebild (`thumbnail/hjalte/`: kaninen, leoparden och zebran på introts himmel och gräs; `node thumbnail/hjalte/figurer.mjs` och `render.mjs` från repots rot). Introt: `intro/` (Mix 4:s intro med titeln "Mix · sjung, pussla och gissa", 9,0 s; renderas med `node avsnitt/004-bussen-badar/scener/render.mjs produktion/youtube/mix/mix-5/intro`).

**Miniatyr bytt 2026-12-18** i YouTube Studio på https://youtu.be/0YJDld_yzwY: `thumbnail/flow/miniatyr-strimma.png` (Flow-hjälten).

**Inställningar:** Gjort för barn: **Ja**. Språk: svenska. Spellistor: lilla kritan – alla avsnitt, Färgsånger – lär dig färgerna, Barnsånger för de minsta – sjung med, Mixar – långa stunder med Lilla Kritan. Inga slutskärmar eller kort (går inte på innehåll för barn).

## Titel
```
Barnprogram på svenska 🧩 En timme barnsånger, pussel och sagor | Lilla Kritan
```

## Beskrivning
```
Sju sånger, tio små berättelser, sju pussel och tolv teckningar att gissa, i över en timme med lilla kritan. Sjung med i Bussen hälsar på, Röda sången, Orangea sången, Vi ska bada!, Gröna sången, Mors lilla Olle och Blinka lilla stjärna. Hjälp kaninen att äta frukost, gå till doktorn och åka pulka, grisen att bada, lammet att klä på sig, hunden att äta julmat, leoparden att bygga i sanden och plocka äpplen, och zebran att plocka undan och gå och lägga sig. Lägg pusslet bit för bit och gissa vad det blir. Och mellan allt ritar kritan: ett flygplan, en gunga, en traktor, en båt … Vad blir det?

0:00 lilla kritan
0:09 Gissa teckningen
0:53 Bussen hälsar på
3:34 Kaninen äter frukost
6:27 Röda sången
9:02 Gissa teckningen
9:47 Grisen badar
13:53 Orangea sången
17:30 Lägg pussel
20:26 Lammet klär på sig
23:08 Gissa teckningen
23:57 Vi ska bada!
27:13 Leoparden bygger i sanden
31:09 Gissa teckningen
31:49 Gröna sången
35:16 Hunden äter julmat
39:00 Lägg pussel
41:11 Zebran plockar undan
45:28 Kaninen går till doktorn
50:05 Mors lilla Olle
52:20 Kaninen åker pulka
56:44 Gissa teckningen
57:31 Leoparden plockar äpplen
61:28 Gissa teckningen
62:10 Zebran går och lägger sig
66:14 Blinka lilla stjärna

Prenumerera gärna på lilla kritan, så hittar ni nya sånger och små berättelser för de minsta.

#barnsång #barnsånger #lillakritan
```

## Innehåll (68:47)

`kapitel.txt` (skrivs av `satt-ihop.sh`) har alla delar. Shortsen, två och två, i mixläget (`<ord>-liggande-mix.mp4`): flygplan, gunga · gungbräda, hink · traktor, ko · rutschkana, sandlåda · brandbil, båt · spade, boll. Inga från Skogen. Traktor, ko, brandbil, båt och boll var med i Mix 3 också (bara sju Gissa-filmer var oanvända).
Sångerna: 003, 013, 006, 004, 014, 017 och 016 Blinka lilla stjärna sist. Bilderböckerna: 022, 020, 024, 028, 036, 027, 046, 039, 029 och 026. Ingen Tittut (leoparden togs bort 20 nov, lammet i skogen 22 nov, Sanna). Prenumerera-kortet sist, efter Blinkas stjärna (svart in, svart ut, inget kritsvep). Pusslen: `pussel/pussel-mix-5.mp4` (äpplet, kaninen, kon, katten) och `pussel/pussel-mix-5b.mp4` (bilen, grisen, hunden); `python3 produktion/youtube/pussel/pussel-prov.py <namn>`.
**036 och 039 är jul och vinter**, så mixen passar bäst under december–februari.
**Inga långa intron inne i mixen** (Sanna 18 nov). 003/004/006/014 börjar efter det gamla kortet (11 s); 003 och 004 slutar innan bilden krymper till "lilla kritan"-outrot (12,3 och 9,8 s kapade, musiken tonas ut 1,2 s; Sanna 18 nov), 013 och 016 efter 9 s och 020 efter 10,6 s (alla tre under sitt eget kritsvep, som i Mix 3), 017 efter sitt eget blå svep (9,5 s), bilderböckerna efter "djuren hittar på!"-kortet (3,3 s), 039 har inget intro. Tittut börjar efter introkortet (3,9 s) och slutar när djuret landat i mitten: hela outrot är kapat (leoparden 24,2 s, lammet 23 s). Det svarta efter Blinka är kapat (3,6 s) och sista tonen tonas ut.
Ljudet: hela mixen −14,7 LUFS (25 nov). Sångerna och pusslen jämnade till −15, Tittut −15,5, Shortsen −14, bilderböckerna orörda. **Bygg om mixen innan uppladdning om någon del renderas om** (039 renderades om 18 nov 12:55 och 016 är fortfarande grovklippet).

**Miniatyr bytt 2026-12-10** i YouTube Studio: större djur, ett moln till och små vita stjärnor i kod (`thumbnail/miniatyr-strimma.png`; den förra är `miniatyr-strimma-forra.png`).
