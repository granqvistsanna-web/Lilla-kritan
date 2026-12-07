# Räknefilm 04 – Två blad

Talet två, i formen **berättelsen först** ([`format/rakna.md`](../../../../../format/rakna.md), Sanna 2026-12-06): en riktig liten berättelse i Kritans bok, **en** räkning ord för ord, och talet kommer igen i förbifarten. Förlagor: [01 Snögubbens knappar](../01-snogubbens-knappar/manus.md) och [02 Fyra morötter](../02-fyra-morotter/manus.md). Liggande 16:9, sommarboken (062), grodan (sommar = grodan), ca 90 s, sista bilden = första.

Kärnan *Två blad* i [`plan-tal-1-4.md`](../plan-tal-1-4.md) (fem räkningar, hopp och ankungar räknade) gäller inte längre. Bladet som flyter iväg finns kvar.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ Sanna 7/12: *"Go with your suggestion on every open question in 03, 04 and 05, then record the new Malin lines in ElevenLabs v4"*. Granskat och putsat 7/12 (se *Granskning 7/12*), frågorna under *Öppet* avgjorda | den här filen |
| 2 · Rekvisita | – inga nya bilder: näckrosbladen ritas med kritan ur `assets/bakgrunder/dammen-saker/nackros.png`, ankungen finns (`ankunge-bok`, 067) | |
| 3 · Röst | ⏳ inspelad 7/12, väntar på Sannas lyssning. 12 nya med `eleven-repliker.py` (v4, Malin `zyfJspwEDo0sxPeFmtsn`, `--sprak sv`), `qa-scen.py --rost` utan anmärkningar. Whisper hör "nekrosblad" och "Antgungen": lyssna på 05, 06, 09 och 11. 5 lånade kopierade (13–17) | [`rost.txt`](rost.txt), [`provlyssna.m4a`](provlyssna.m4a) (nya replikerna, 0,6 s mellan), `assets/ljud/roster/rakna-tva-blad/` |
| 4 · Ljud | – bara befintliga | |
| 6a · Stillbilder | – | |
| 6b · Förhandsvisning | – | |

## Kärnan

| | |
|---|---|
| **Talet** | två: två näckrosblad, och i slutet två kompisar |
| **Figur, plats** | grodan, sommaruppslaget i boken (062: dammen med den upphöjda kanten, vassen, kullarna). Dammens egna näckrosblad tas bort i scenen |
| **Var de står** | grodan på gräset vid dammens **högra** kant (067:s hemmaplats), ankungen på gräset vid den **vänstra**, vänd åt höger mot grodan. Ankungen speglas aldrig (`rekvisita/ankunge-bok.md`), så den måste stå till vänster |
| **Statist** | ankungen (`ankunge-bok`), med 067:s simning och putt med näbben |
| **Problemet** | ankungen kvackar på andra sidan dammen. Grodan vill hoppa dit, men det är för långt |
| **Kritan hjälper** | ritar **två** näckrosblad i en rad över vattnet. Filmens enda räkning ord för ord: *"Ett. Två."* |
| **Händelsen** | när grodan landar på det första bladet går ringarna ut över vattnet, och det andra bladet flyter iväg |
| **Kompisen hjälper** | ankungen simmar dit, puttar tillbaka bladet med näbben och håller det |
| **Ekot** | grodan landar på det andra bladet: det gungar … och ligger kvar, för ankungen håller det |
| **Det roliga** | grodans första försök: ett stort hopp, plask, rakt ner i vattnet nära sin egen kant. Grodan kommer upp med en droppe på huvudet och fnissar |
| **Talet i förbifarten** | slutrepliken *"Två näckrosblad och två kompisar!"*, med bladen och kompisarna i samma bild |
| **Slutbilden** | grodan och ankungen på andra sidan, de plaskar tillsammans |

Barnets del: se bladet glida iväg, vänta på att ankungen ska hjälpa, säga *"Hopp!"* med Malin.

## Så går det till (ca 90 s, tiderna räknas ur raderna)

| Rad | Bild (16:9) | Malin |
|---|---|---|
| oppna | Boken öppnas, korten reser sig, kameran glider in till grodan på gräset vid dammens högra kant | – |
| hej | Halvbild. Grodan vinkar och svarar med kvak | Hej grodan! |
| dar-borta | Ett kvack långt bort. Grodan vänder blicken åt vänster. Klipp till andra sidan dammen: ankungen viftar med vingen och kvackar igen | Titta! Ankungen! |
| vill | Klipp tillbaka till grodan, som tittar över dammen | Vill du hoppa till ankungen? *(grodan nickar, glatt kvak)* |
| forsok | Grodan tittar på målet, gungar i knäna två gånger och hukar (ca 1,3 s, kameran står still), hoppar i en båge … och plask, mitt i vattnet en bit från sin kant (062:s bad 4: ner till bröstet, stänk och ringar). **Paus 1 s:** stora ögon, en droppe på huvudet. Grodan fnissar och hoppar upp på kanten igen (upp i själva hoppet, över kanten) | Oj! Det är för långt att hoppa. |
| prat | Närbild. Grodan kvakar och pekar på vattnet | Vad sa du? · Ska kritan rita näckrosblad? |
| bra | Ja! Två glada skutt. Kritan kommer in uppe till höger | Ja, bra idé! |
| rita | Kameran glider in över vattnet, ingen figur i bilden (som 01:s närbild). Kritan ritar det första bladet nära grodans kant, kontur och sedan bilden (`kritan-ritar.js`), ringar när det lägger sig. Räknaren 1. Sedan det andra, längre ut mot ankungen. Räknaren 2. Varje räkneord 0,4–0,8 s efter att bladet ligger | Ett. · Två. |
| blad | Kritan flyger ut. Båda bladen gungar och glimtar, räknaren slås upp på 2 och tas bort efter repliken. Klipp ut till helbild: grodan, bladen, ankungen. Grodan vinkar mot kritan | Två näckrosblad! · Tack, kritan! |
| hopp1 | Halvbild. Grodan tar sats (gungar, hukar) och hoppar till det första bladet. Landar ovanpå, bladet gungar ner och upp, stora ringar | Hopp! |
| flyter | Ringarna når det andra bladet, som börjar glida bort, bakåt och åt vänster, och stannar innanför dammens bakkant, långt från grodan. Grodan sträcker på sig med stora ögon. **Paus 1 s**, sedan Malin medan bladet glider sista biten | Oj! Bladet flyter iväg! |
| vanta | Reaktionsslag (ca 2 s): grodan tittar på bladet, på det långa vattnet och på oss, ett litet ledset kvak. Sedan kvackar ankungen | – |
| ankungen | Ankungen skuttar ner i vattnet (`plupp`) och simmar ut, ringar efter sig, under vattenlinjen ritas inte (067). Den simmar runt bladets vänstra sida, lägger näbben mot kanten och puttar: bladet glider tillbaka till sin plats i raden. Ankungen stannar bredvid och håller näbben mot bladet | Ankungen puttar tillbaka bladet! · Tack, ankungen! |
| hopp2 | Grodan tar sats och hoppar till det andra bladet. Det gungar … och ligger kvar, ankungen håller (ekot, 1 s utan ord). Grodan kvakar till ankungen, tar sats igen och hoppar iland på vänstra kanten. Ankungen skuttar upp över kanten bredvid | Hopp! · Hopp! (samma fil två gånger, en per hopp) |
| tva | Helbild: grodan och ankungen på vänstra stranden, de två bladen i dammen framför. Bladen glimtar på *"två näckrosblad"*, grodan och ankungen skuttar var sitt på *"två kompisar"* | Två näckrosblad och två kompisar! |
| leka | Båda hoppar i vattnet vid kanten (plask) och plaskar, fnissar och kvackar, ett ljud i taget (ca 3 s) | – |
| hejda | Alla i bild. Ankungen viftar med vingen på *"ankungen"*, grodan vinkar på *"grodan"* | Hej då, ankungen! · Hej då, grodan! |
| stang | Korten fälls ner, pärmen slår igen, samma bild som den första | – |

Djurens ljud ett i taget och aldrig under Malin (`format/rakna.md`), grodans och ankungens kvack turas om.

## Malins repliker

Nya (v4, Malin, en fil per replik med `verktyg/eleven-repliker.py`, grannarnas text som sammanhang), i `assets/ljud/roster/rakna-tva-blad/`:

```
01-hej-grodan  [happy] Hej grodan!
02-titta-ankungen  [happy] Titta! Ankungen!
03-vill-du-hoppa  [curious] Vill du hoppa till ankungen?
04-for-langt  [surprised] Oj! Det är för långt att hoppa.
05-ska-kritan-rita-blad  [curious] Ska kritan rita näckrosblad?
06-tva-nackrosblad  [happy] Två näckrosblad!
07-hopp  [happy] Hopp!
08-bladet-flyter  [surprised] Oj! Bladet flyter iväg!
09-ankungen-puttar  [happy] Ankungen puttar tillbaka bladet!
10-tack-ankungen  [warm] Tack, ankungen!
11-tva-blad-tva-kompisar  [happy] Två näckrosblad och två kompisar!
12-hej-da-alla  [warm] Hej då, ankungen! Hej då, grodan!
```

`07-hopp` används tre gånger (hopp1 och två gånger i hopp2), så att varje *"Hopp!"* kommer på sitt hopp. `12-hej-da-alla` är en fil: tiderna för *ankungen* och *grodan* tas med whisper (`ORD`), så att var och en vinkar på sitt ord.

Lånas (originalen ligger kvar, kopieras in i mappen som i 02):

```
13-vad-sa-du     Vad sa du?       (rakna-snogubbens-knappar/19-vad-sa-du)
14-bra-ide       Ja, bra idé!     (rakna-snogubbens-knappar/21-bra-ide)
15-ett           Ett.             (rakna-snogubbens-knappar/02-ett)
16-tva           Två.             (rakna-snogubbens-knappar/03-tva)
17-tack-kritan   Tack, kritan!    (rakna-fyra-morotter/05-tack-kritan, v4 6/12)
```

## Regelkoll

- [x] Berättelsen först: problemet är att komma över dammen. En räkning ord för ord (*"Ett. Två."*), inga gisspauser, ingen omräkning.
- [x] Svaret efter räkningen: *"Två näckrosblad!"* med räknaren på 2.
- [x] Talet i förbifarten en gång, och bara när det syns: två blad och två kompisar i samma bild.
- [x] Problemet löses med en kompis (ankungen puttar bladet och håller det).
- [x] Räknaren bara under räkningen.
- [x] Inga djurnamn: *grodan*, *ankungen*. 1 figur, ankungen är statist.
- [x] Taggarna `[happy]`, `[curious]`, `[warm]`, `[surprised]`. Inget `[excited]`, `[softly]` eller `[gently]`. Aldrig *"Vad kan det vara?"*, inga utdragna ord, inget tomt beröm.
- [x] Inget *"du"* i berättelsen: *"Ankungen puttar tillbaka bladet!"*. Frågorna till grodan går bra.
- [x] *"Tack, kritan!"* och *"Tack, ankungen!"* direkt, ingen tack-fråga.
- [x] Malin efter handlingen: kvacket före *"Titta! Ankungen!"*, plasket och pausen före *"För långt"*, bladet som ligger före varje räkneord, putten före *"Ankungen puttar …"*. Frågorna kommer först.
- [x] Bilden på orden: varje *"Hopp!"* på sitt hopp, bladen glimtar på *"två näckrosblad"*, kompisarna skuttar på *"två kompisar"*.
- [x] Anticipation före varje hopp, och reaktionsslag efter plasket, efter bladet som flyter och på ekot.
- [x] Inget går genom något: bladen ligger på vattnet innanför den upphöjda kanten (också när det flyter iväg), grodan landar ovanpå, ankungen puttar med näbbspetsen mot bladets kant och går över dammkanten i ett skutt. Plasket och badet som 062:s bad 4 (vattenkanten framför kroppen). Vassen står utanför kanten.
- [x] Saker flyttar sig inte själva: bladet flyter iväg för att landningens ringar når det, och det syns.
- [x] Ingen ny musik, inga nya bilder, inga nya ljud.

**Avsteg, medvetna:** boken öppnas på 2,6 s, och inget prenumerera-kort eller outro (som 01 och 02).

## Teknik

- Ny scen i den här mappen från 01:s scen (räknaren `RAKNARE`, `serie()`, `marke()`, kritan), med 062:s sommaruppslag och grodans rigg (`grodan-gurra`): sats och hopp (062 rad 15, `sats`), bad 4 och hoppet upp ur vattnet. Dammens egna näckrosblad tas bort.
- Ankungen ur 067 (`avsnitt/067-grodan-och-badbollen-i-boken/prov/ankunge/ankunge.js`): simma (under vattenlinjen ritas inte), putten med näbben (067 rad 18b, bollen) och skuttet över kanten.
- Ringar på vattnet och bladet som glider i kod. Bladen är platta kort på vattnet, som 062:s.
- Siffrorna 1 och 2 finns i `verktyg/klistermarke.js`.
- Grodans referensark är inte klart (⏳), men riggen användes i 062 och 067.
- Täta bilder (6 per sekund) i QA vid plasket, varje landning, bladet som glider, putten och skuttet över kanten.

## Granskning 7/12

Granskat mot `CLAUDE.md`, `format/regler.md`, `format/kritans-bok.md`, `format/bilderbok.md`, `format/rakna.md`, 01, 02 och minnena.

- **Var de står:** ankungen speglas aldrig och är vänd åt höger, så den står till vänster och grodan till höger. Bladet flyter då bort åt vänster och bakåt, och ankungen kan putta det åt höger, framåt i sin egen riktning.
- **Önskan är att hoppa:** *"Vill du leka med ankungen?"* blev *"Vill du hoppa till ankungen?"*. Grodan kan simma (062), så målet måste vara hoppet, annars är plasket ingen lösning.
- **"För långt att hoppa"** i stället för *"för långt"*, så att repliken säger vad som är för långt.
- ***"Ankungen puttar tillbaka bladet!"*** i stället för *"Ankungen hjälper till!"*: tydlig replik som säger handlingen (som 067:s *"Ankungen puttar tillbaka bollen med näbben."*).
- **Ekot:** ankungen håller bladet, så att det andra bladet gungar … och ligger kvar. Det är stommens eko, och hjälpen syns en gång till.
- **"Två näckrosblad och två kompisar!"** i stället för *"Två kompisar!"*: ensamt flyttade talet till något som inte räknats, och de två bladen syntes inte. Nu hörs talet om det som räknades, i en bild där båda sakerna syns. Samma grepp som 01:s *"Fem fåglar och fem knappar!"* (Sanna 6/12).
- ***"Hopp!"* en fil, tre gånger**, i stället för *"Hopp! Hopp!"* i en fil: två hopp med sats emellan tar ca 3 s, så orden måste läggas var för sig.
- **"Två näckrosblad!" och "Tack, kritan!" i två filer**, så att svaret kan läggas på räknaren. *"Tack, kritan!"* lånas från 02 (v4, samma omgång).
- **Reaktionsslaget `vanta`** efter bladet som flyter, så att barnet hinner undra innan ankungen kommer.
- Inget av det är provat i bild än.

## Avgjort i grind 1 (Sanna 7/12, förslagen gäller)

1. **Grodans första försök** (plasket) är med.
2. **Slutrepliken** är *"Två näckrosblad och två kompisar!"*.
3. **"Hopp!"** räknas inte. Filmen har en räkning, *"Ett. Två."*.
