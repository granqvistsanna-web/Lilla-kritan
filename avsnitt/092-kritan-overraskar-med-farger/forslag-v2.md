# 092 v2 – förslag: picknickkorgen (2026-12-17)

Utgår från Sannas feedback på förhandsvisningen 17/12 23:50. Inte godkänt.

## Vad som är fel i dag

- Alla nio saker går exakt samma nio steg (rita → vad → färg → fyll → reaktion → riv). Redan vid tredje saken (1:57) vet barnet vad som kommer.
- Ingen berättelse: kaninen står bredvid och tittar, ingen vill något, inget går fel.
- Teckningarna är bara konturer utan detaljstreck (äpplet är en klump, nallen saknar öron och ansikte, glassen är en kupa).
- Kaninen är liten och står mest i kanten, rummet är tomt, sakerna ligger pyttesmå på golvet.
- Bladet som rivs av vid 1:24 är en platt övergång.

## Berättelsen: kaninen ska ha picknick

Kaninen kommer in med en **tom korg** (ritad i kod). Kritan ritar det som ska i korgen. Varje färdig teckning **lossnar från papperet som ett klistermärke** (vit kant växer fram, papperet böjer sig, en skugga) och **flyger i en båge ner i korgen** (korgen gungar, saken sticker upp över kanten). Det löser tre feedbackpunkter på en gång: korgen, pappersövergången och att sakerna syns. Papperet är kvar och blir tomt, inget rivs.

Kritan blir en lekfull medspelare utan ansikte: den nickar, skakar på sig, gömmer sig bakom papperet och **skojar ibland med fel färg**. Kaninen reagerar med hela kroppen (skakar på huvudet, spetsar öronen, hoppar, pekar på sin mage).

## Fem sorters block i stället för ett

| Sak | Block | Det nya |
|---|---|---|
| äpple (röd) | **Vanlig** | lär ut leken en gång, rakt |
| banan (gul) | **Fel färg!** | kritan fyller blått, kaninen skakar på huvudet, barnet säger rätt färg |
| groda (grön) | **Kaninen gissar fel** | bara en rund form först, "en boll?", sedan ögon och ben → groda; grodan hoppar upp på korgens kant |
| morot (orange) | **Kaninen vet!** | bara blasten ritas, kaninen hoppar och vet direkt; den äts upp i stället för att hamna i korgen |
| filt (blå) | **Stort** | kritan ritar direkt på golvet, en stor blå filt som kaninen hoppar upp på (ersätter hinken) |
| glass (rosa) | **Bit för bit** | strut, kula, kula till |
| druvor (lila) | **Bit för bit** | en ring, två, tre (filmens räkning) |
| nalle (brun) | **Fel färg!** (återkomst) | grön nalle, kaninen pekar på sin egen mage: brun, precis som kaninen. Kram |
| ägg (vit) | **Vanlig, lugn** | försiktigt ner i korgen, korgen är full |

Sedan **picknicken** i stället för klistermärkesraden: kaninen plockar upp sakerna en i taget, "Något rött!", så att färgerna repeteras i handling. Sist regnbågen över hela väggen och kritan får vara med på picknicken.

## Visuellt

1. **Kaninen större:** halvnära som grundbild, kaninen ca 1,5× i dag, till vänster om papperet med korgen vid fötterna. Närbilder på kaninens reaktioner (de finns knappt nu).
2. **Bättre teckningar:** varje kontur får 3–6 detaljstreck ur bilden med `kontur.py` (äpple: skaft, blad, glans; nalle: öron, nos, ögon, mage, tassar; glass: kulor och strutens rutor). Detaljstrecken är också själva gissningen (grodans ögon avslöjar den).
3. **Färgen lyser:** när färgen kommer blommar ett mjukt sken i samma färg upp på väggen bakom papperet och tonar långsamt bort, med kritgnistor i färgen. Lugnt, en gång per sak.
4. **Rummet:** solfläck på golvet, papperets skugga och lätt böjda hörn, färgklickarna uppe blir kritsvep. Ingen möblering (vardagsrummet v2 är slängt).
5. **Slutbilden:** kameran drar ut till helbild: blå filt, full korg, grodan på kanten, nallen, kaninen och en regnbåge över hela väggen. Filmens vackraste bild, och miniatyren.

## Nya saker (behöver ditt ja)

- **korgen** (kod, du bad om den)
- **filten** (kod, ersätter hinken; säg nej så blir blått hinken igen)
- Nya poser: skakar på huvudet, pekar på magen, hoppar upp på filten. Kramen finns.

## Rösten

Ny tagning i v4 (de flesta raderna är nya). Avsnittsrader att återanvända: färgorden och "Vad blir det?".

```
01-hej-kaninen  [warm] Hej! Titta, där är kaninen. Hej, kaninen!
02-en-korg  [curious] Vad har du där, kaninen? En korg!
03-picknick  [happy] Kaninen ska ha picknick. Men korgen är tom.
04-hjalpa-till  [curious] Kritan, kan du hjälpa till?
05-kritan-ritar  [happy] Ja! Kritan ritar.
06-vad-blir-det  [curious] Vad blir det?
07-ett-apple  [happy] Ett äpple!
08-farg-applet  [curious] Vilken färg blir äpplet?
09-rod  [happy] Röd!
10-rott-apple  [warm] Ett rött äpple.
11-ner-i-korgen  [playfully] Ner i korgen!
12-ritar-igen  [curious] Kritan ritar igen.
13-en-banan  [happy] En banan!
14-farg-bananen  [curious] Vilken färg blir bananen?
15-bla-banan  [surprised] Oj! En blå banan?
16-inte-bla  [laughs] Kaninen skakar på huvudet. Nej, bananer är inte blå!
17-vilken-ska  [curious] Vilken färg ska bananen ha?
18-gul  [happy] Gul!
19-mycket-battre  [warm] En gul banan. Mycket bättre!
20-nagot-runt  [curious] Nu ritar kritan något runt.
21-en-boll  [curious] Kaninen tror att det är en boll. Är det en boll?
22-ogon-och-ben  [surprised] Nej! Den har ögon. Och ben!
23-en-groda  [happy] Det är en groda!
24-farg-grodan  [curious] Vilken färg blir grodan?
25-gron  [happy] Grön!
26-grodan-picknick  [laughs] Hopp! Grodan vill också vara med på picknick.
27-vet-redan  [laughs] Titta, kaninen vet redan! Vet du också?
28-en-morot  [happy] En morot!
29-farg-moroten  [curious] Vilken färg blir moroten?
30-orange  [happy] Orange!
31-varsagod  [warm] Varsågod, kaninen!
32-knapra  [laughs] Knapra, knapra! Den åt kaninen upp.
33-pa-golvet  [surprised] Oj! Nu ritar kritan på golvet!
34-en-filt  [happy] En filt!
35-farg-filten  [curious] Vilken färg blir filten?
36-bla  [happy] Blå!
37-upp-pa-filten  [warm] En blå filt. Kaninen hoppar upp på filten.
38-strut-och-kula  [curious] Kritan ritar en strut … och en kula … och en kula till!
39-en-glass  [happy] En glass!
40-farg-glassen  [curious] Vilken färg blir glassen?
41-rosa  [happy] Rosa!
42-kall-och-god  [happy sigh] Mmm … en rosa glass.
43-en-tva-tre  [playfully] En ring. Två. Tre!
44-druvor  [happy] Druvor!
45-farg-druvorna  [curious] Vilken färg blir druvorna?
46-lila  [happy] Lila!
47-en-nalle  [happy] En nalle!
48-farg-nallen  [curious] Vilken färg blir nallen?
49-gron-nalle  [surprised] Oj! En grön nalle?
50-kaninen-pekar  [laughs] Kaninen pekar på sin mage. Vilken färg ska nallen ha?
51-brun  [happy] Brun! Precis som kaninen.
52-kram  [warm] En stor kram.
53-ett-agg  [happy] Ett ägg!
54-farg-agget  [curious] Vilken färg blir ägget?
55-vit  [happy] Vit!
56-forsiktigt  [warm] Försiktigt, försiktigt … ner i korgen.
57-korgen-full  [happy] Korgen är full! Nu är det picknick.
58-nagot-rott  [curious] Vad tar kaninen upp? Något rött!
59-det-roda  [happy] Det röda äpplet!
60-nagot-gult  [curious] Och något gult …
61-den-gula  [happy] Den gula bananen!
62-kvack  [laughs] Och vem säger kvack? Den gröna grodan!
63-nagot-lila  [curious] Något lila …
64-de-lila  [happy] De lila druvorna!
65-nagot-rosa  [curious] Något rosa …
66-den-rosa  [happy] Den rosa glassen! Mums.
67-sista-sak  [curious] Titta, kritan ritar en sista sak. En stor båge, över hela väggen!
68-vilken-farg  [curious] Vilken färg blir den?
69-alla-farger  [surprised] Alla färger!
70-en-regnbage  [happy] En regnbåge!
71-tack-kritan  [warm] Tack, kritan! Vad fint.
72-ska-kritan  [curious] Vad sa du, kaninen? Ska kritan också vara med på picknick?
73-bra-ide  [happy] Ja, bra idé!
74-hej-da  [warm] Då säger vi hej då.
75-hej-da-kaninen  [happy] Hej då, kritan! Och hej då, kaninen! Vi ses!
```

"Ner i korgen!" (11) är refrängen och återkommer efter äpplet, bananen, glassen, druvorna och (som 56) ägget.

Längd: ungefär som nu (ca 6:30 + prenumerera och outro). Picknicken ersätter "Minns du?" och är kortare (6 saker i stället för 9).
