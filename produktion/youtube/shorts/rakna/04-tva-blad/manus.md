# Räknefilm 04 – Två blad

Talet två, i formen **berättelsen först** ([`format/rakna.md`](../../../../../format/rakna.md), Sanna 2026-12-06): en riktig liten berättelse i Kritans bok, **en** räkning ord för ord, och talet kommer igen i förbifarten. Förlagor: [01 Snögubbens knappar](../01-snogubbens-knappar/manus.md) och [02 Fyra morötter](../02-fyra-morotter/manus.md). Liggande 16:9, sommarboken (062), grodan (sommar = grodan), ca 85 s, sista bilden = första.

Kärnan *Två blad* i [`plan-tal-1-4.md`](../plan-tal-1-4.md) (fem räkningar, hopp och ankungar räknade) gäller inte längre. Bladet som flyter iväg finns kvar.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ⏳ förslag 6/12, väntar på Sanna | den här filen |
| 2 · Rekvisita | – inga nya bilder: näckrosbladen ritas med kritan ur `assets/bakgrunder/dammen-saker/nackros.png`, ankungen finns (`ankunge-bok`) | |
| 3 · Röst | – väntar på grind 1. 12 nya repliker (krediter: fråga först), 5 lånas | |
| 4 · Ljud | – bara befintliga | |
| 6a · Stillbilder | – | |
| 6b · Förhandsvisning | – | |

## Kärnan

| | |
|---|---|
| **Talet** | två: två näckrosblad, två kompisar |
| **Figur, plats** | grodan, sommaruppslaget i boken (062: dammen, stenen). Dammens egna näckrosblad tas bort i scenen |
| **Statist** | ankungen, platt som i 072 |
| **Problemet** | ankungen är på andra sidan dammen och vill leka, och det är för långt för grodan att hoppa |
| **Kritan hjälper** | ritar **två** näckrosblad på vattnet. Filmens enda räkning ord för ord: *"Ett. Två."* |
| **Händelsen** | när grodan landar på det första bladet gungar vattnet, och det andra bladet flyter iväg |
| **Kompisen hjälper** | ankungen simmar dit och puttar tillbaka bladet med näbben |
| **Det roliga** | grodans första försök: ett litet hopp, plask, rakt ner i vattnet nära stenen. Grodan kommer upp med en droppe på huvudet och fnissar |
| **Talet i förbifarten** | *"Hopp! Hopp!"* över bladen, och slutrepliken *"Två kompisar!"* |
| **Slutbilden** | grodan och ankungen på andra sidan, de plaskar tillsammans |

Barnets del: se bladet glida iväg, vänta på att ankungen ska hjälpa, säga *"Hopp!"* med Malin.

## Så går det till (ca 85 s)

| Rad | Bild (16:9) | Malin |
|---|---|---|
| oppna | Boken öppnas, korten reser sig, kameran glider in till grodan på stenen | – |
| hej | Halvbild. Grodan vinkar och svarar med kvak | Hej grodan! |
| dar-borta | Klipp till andra sidan dammen: ankungen vinkar med vingen och kvackar. Klipp tillbaka, grodan tittar dit | Titta! Ankungen! · Vill du leka med ankungen? |
| forsok | Grodan tar sats och hoppar, men det är långt: plask, rakt ner nära stenen. Reaktionsslag. Grodan klättrar upp, en droppe på huvudet, fnissar | Oj! Det är för långt. |
| prat | Grodan pratar och pekar över vattnet | Vad sa du? · Ska kritan rita näckrosblad? |
| bra | Ja! Ett litet skutt. Kritan kommer in | Ja, bra idé! |
| rita | Kameran glider in över vattnet. Kritan ritar två näckrosblad i en rad mot andra sidan, ett i taget, ringar på vattnet när bladet läggs. Räknaren 1–2 | Ett. Två. |
| blad | Kritan flyger ut. Bladen gungar och glimtar, räknaren tas bort | Två näckrosblad! · Tack, kritan! |
| hopp1 | Grodan tar sats och hoppar till det första bladet, landar, bladet gungar | Hopp! |
| flyter | Ringarna från landningen når det andra bladet, som glider iväg åt sidan mot vassen. Grodan står kvar, stora ögon | Oj! Bladet flyter iväg! |
| ankungen | Ankungen simmar ut (ringar efter sig) och puttar bladet tillbaka med näbben, på plats framför grodan | Ankungen hjälper till! · Tack, ankungen! |
| hopp2 | Grodan hoppar till det andra bladet och sedan iland bredvid ankungen | Hopp! · Hopp! |
| leka | Grodan och ankungen hoppar och plaskar vid kanten, båda fnissar och kvackar | Två kompisar! |
| hejda | Alla i bild. Grodan vinkar, ankungen viftar med vingen | Hej då, ankungen! · Hej då, grodan! |
| stang | Korten fälls ner, pärmen slår igen, samma bild som den första | – |

## Malins repliker

Nya (v4, Malin, en fil per replik med `verktyg/eleven-repliker.py`), i `assets/ljud/roster/rakna-tva-blad/`:

```
01-hej-grodan  [happy] Hej grodan!
02-titta-ankungen  [happy] Titta! Ankungen!
03-vill-du-leka  [curious] Vill du leka med ankungen?
04-for-langt  [surprised] Oj! Det är för långt.
05-ska-kritan-rita-blad  [curious] Ska kritan rita näckrosblad?
06-tva-nackrosblad  [happy] Två näckrosblad! [warm] Tack, kritan!
07-hopp  [happy] Hopp!
08-bladet-flyter  [surprised] Oj! Bladet flyter iväg!
09-ankungen-hjalper  [happy] Ankungen hjälper till! [warm] Tack, ankungen!
10-hopp-hopp  [happy] Hopp! Hopp!
11-tva-kompisar  [happy] Två kompisar!
12-hej-da-alla  [warm] Hej då, ankungen! Hej då, grodan!
```

Lånas ur `assets/ljud/roster/rakna-snogubbens-knappar/`: *"Vad sa du?"* (19), *"Ja, bra idé!"* (21), *"Ett."* (02), *"Två."* (03).

## Regelkoll

- [x] Berättelsen först: problemet är att komma över dammen. En räkning ord för ord, inga gisspauser.
- [x] Problemet löses med en kompis (ankungen puttar bladet).
- [x] Räknaren bara under räkningen.
- [x] Inga djurnamn. 1 figur, ankungen är statist.
- [x] Inget går genom något: bladen ligger på vattnet, grodan landar ovanpå, ankungen puttar bladet med näbbspetsen mot kanten. Plasket: grodan går ner bakom vattenytans kant, inte genom stenen.
- [x] Reaktionsslag efter plasket och efter bladet som flyter.
- [x] Ingen ny musik, inga nya bilder, inga nya ljud.

## Teknik

- Ny scen i den här mappen från 01:s scen, med 062:s sommaruppslag och grodans rigg (`grodan-gurra`, hopp och plask från 062). Dammens egna näckrosblad tas bort.
- Ringar på vattnet och bladet som glider i kod.
- Grodans referensark är inte klart (⏳), men riggen användes i 062 och 072.

## Öppet (Sannas val i grind 1)

1. **Grodans första försök** (plask i vattnet) med, eller rakt på kritan?
2. **"Hopp! Hopp!"** räknas inte. Ska det bli *"Ett hopp, två hopp!"* (då blir det en andra räkning)?
