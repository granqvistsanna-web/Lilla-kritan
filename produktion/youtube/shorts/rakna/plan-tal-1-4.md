# Räknefilmerna 02–05 – talen ett till fyra (plan, förslag)

> **Inaktuell form (2026-12-06).** Sanna: räkningen ska vävas in i en riktig berättelse, med en räkning ord för ord per film (`format/rakna.md`, *Berättelsen först*). Kärnorna nedan har tre–fem räkningar och gisspauser och gäller inte som de står. **Fyra morötter** är omskriven i den nya formen: [`02-fyra-morotter/manus.md`](02-fyra-morotter/manus.md). Ett löv, Två blad och Tre ägg är omskrivna 6/12 (förslag): [`03-ett-lov/`](03-ett-lov/manus.md), [`04-tva-blad/`](04-tva-blad/manus.md), [`05-tre-agg/`](05-tre-agg/manus.md). Sakerna, årstiderna och listorna över vad som finns går att använda.

Fyra filmer till i samma form som [01 Snögubbens knappar](01-snogubbens-knappar/manus.md) (talet fem), enligt [`format/rakna.md`](../../../../format/rakna.md), *Räkna i en berättelse*. Skrivet 2026-12-05. **Inget här är godkänt än**: det är underlaget till grind 1 för varje film. Varje film får sin egen session och sin egen mapp (`02-ett-lov/` osv.) när Sanna har sagt ja till kärnan.

## Översikt

| Nr | Tal | Titel | Årstid, figur | Sakerna som räknas | Händelsen (ny sort i varje film) |
|---|---|---|---|---|---|
| 02 | ett | Ett löv | höst, räven | ett löv, ett ekollon | lövet **blåser av** och landar på rävens nos |
| 03 | två | Två blad | sommar, grodan | två näckrosblad, två hopp, två ankungar | ett blad **flyter iväg** när grodan tar sats |
| 04 | tre | Tre ägg | vår, musen | tre ägg, tre fåglar, tre smultron | ett ägg **kläcks** |
| 05 | fyra | Fyra morötter | vinter, kaninen | fyra morötter, fyra granar | kaninen **ger bort** en morot till ekorren |
| 01 | fem | Snögubbens knappar | vinter, kaninen | fem knappar, fem fåglar | en knapp **ploppar av** |

Varje årstid har sitt djur (minnet *Vinter = kaninen*), så alla fyra årstiderna och alla fyra bokdjuren är med i talen ett till fyra.

**Gemensamt för alla fyra**

- Liggande 16:9, Kritans bok, en figur, platta statister. Boken öppnas på 2,6 s, sista bilden = första.
- Stommen ur receptet: prata med djuret → fråga om antalet → räkning 1 → händelsen → *"Hur många … nu?"* med gisspaus 4 s → tillbaka till talet → en annan sak med samma tal → ekot → hej då till alla.
- En räknare uppe till vänster, siffran byts på varje räkneord. Siffrorna 1–4 finns i `verktyg/klistermarke.js` (4 är inte godkänd än, den syns i 01).
- **Räkneorden är samma filer i alla filmer**: `02-ett` … `06-fem` i `assets/ljud/roster/rakna-snogubbens-knappar/`. Då låter räkningen likadant varje gång. Också *"Vad sa du?"* (19), *"Ja, bra idé!"* (21), *"Där är den!"* (13), *"Och en till …"* (27) och *"Hej kaninen!"* (16) kan användas igen.
- Nya repliker görs en fil i taget med `verktyg/eleven-repliker.py` (v4, Malin). Det kostar krediter: fråga först.
- Ingen ny musik och inga nya Flow-bilder. Det som saknas ritas i kod, som knapparna i 01.
- Längderna nedan är uppskattningar. Den riktiga längden räknas ur raderna när rösterna finns.

**Ordning att bygga:** 05 Fyra morötter först (vinter nu, och den lånar nästan hela 01:s scen), sedan 02, 03 och 04. Vänta med alla tills 01 omgång 4 är godkänd, så att ändringar i 01 inte behöver göras om fyra gånger.

---

## 02 – Ett löv (talet ett)

| | |
|---|---|
| **Uppslaget** | 063 Hösten i boken: höstkullarna, den kala eken (`ek-kal.png`), lövhögen |
| **Någon vill något** | trädet har tappat alla sina löv |
| **Räkningarna** | 1. **Kommer:** kritan ritar ett rött löv på den lägsta grenen. 2. **Händer:** vinden tar lövet, det singlar ner och landar på rävens nos. *"Hur många löv nu?"* – inget. 3. **Hämtas:** räven letar, lövet sitter på nosen hela tiden. Räven skelar, ser det och sätter tillbaka det. 4. **En annan sak:** ett ekollon dunsar ner. Ekorren kommer och hämtar det |
| **Det roliga** | räven letar åt alla håll med lövet på nosen. Barnet ser det före räven |
| **Ekot** | vinden kommer en gång till, lövet fladdrar … och sitter kvar |
| **Längd** | ca 75 s (bara ett räkneord per räkning) |

Allt som räknas är **ett-ord** (ett löv, ett ekollon), så att räkneordet och antalet är samma ord: *"Ett. Ett löv!"*

```
[happy] Hej räven!
[curious] Tittar du på trädet?
[surprised] Oj! Trädet har inga löv.
[curious] Vad sa du?                         (finns: 19)
[curious] Ska trädet få ett löv?
[happy] Ja, bra idé!                         (finns: 21)
[curious] Hur många löv ska trädet få?
[warm] Ett.                                  (finns: 02)
[happy] Ett löv!
[playfully] Hoppsan! Lövet blåste av.
[curious] Hur många löv nu?
[warm] Inget. Inget löv.
[curious] Var är lövet?
[happy] Där är det!
[happy] Ett! Ett löv!
[happy] Titta! Ett ekollon!
[curious] Hur många ekollon?
[happy] Ett ekollon!
[warm] Hej då, trädet!
[warm] Hej då, räven! Hej då, ekorren!
```

**Finns:** rävens rigg (`raven-rut`), 063:s uppslag, `assets/rekvisita/lov/cut/lov-rott.png`, `ekollon.png`, ekorren (`assets/rekvisita/ekorre-orange/`), ljuden `vind-host` och `duns`. **I kod:** lövets singlande. **Kontrolleras i stillbilderna:** att eken har en gren i rävens höjd.

---

## 03 – Två blad (talet två)

| | |
|---|---|
| **Uppslaget** | 062 Sommaren i boken: dammen, stenen i vattnet. Dammens egna näckrosblad tas bort i den här scenen |
| **Någon vill något** | grodan vill hoppa över dammen, men det finns inga blad att hoppa på |
| **Räkningarna** | 1. **Kommer:** kritan ritar två näckrosblad på vattnet. 2. **Händer:** grodan tar sats från det första bladet, och avstampet skjuter iväg det. Klipp till närbilden: ett blad kvar. 3. **Hämtas:** bladet ligger vid vassen. Grodan simmar dit och puttar hem det: *"Och ett till …"*. 4. **Används:** grodan hoppar från stenen, ett hopp per räkneord: *"Två hopp!"*. 5. **En annan sak:** två ankungar simmar förbi |
| **Det roliga** | bladet som glider iväg under grodan, och plasket |
| **Ekot** | grodan tar sats igen, bladet gungar … och ligger kvar |
| **Längd** | ca 90 s |

Här räknas också något som inte är en sak (hoppen), som receptet vill: *allt går att räkna*.

```
[happy] Hej grodan!
[curious] Vill du hoppa över dammen?
[surprised] Oj! Dammen har inga blad.
[curious] Vad sa du?                         (finns: 19)
[curious] Ska du hoppa på näckrosblad?
[happy] Ja, bra idé!                         (finns: 21)
[curious] Hur många blad ska grodan få?
[warm] Ett. Två.                             (finns: 02, 03)
[happy] Två blad!
[playfully] Hoppsan! Ett blad flöt iväg.
[curious] Hur många blad nu?
[warm] Ett.                                  (finns: 02)
[happy] Ett blad!
[curious] Var är bladet?
[happy] Där är det!
[curious] Och ett till …
[happy] Två! Två blad!
[warm] Ett. Två.                             (finns: 02, 03)
[happy] Två hopp!
[happy] Titta! Ankungar!
[curious] Hur många ankungar?
[warm] Ett. Två.                             (finns: 02, 03)
[happy] Två ankungar!
[warm] Hej då, grodan! Hej då, ankungarna!
```

**Finns:** grodans rigg (`grodan-gurra`) med hopp och simning från 062, `assets/bakgrunder/dammen-saker/nackros.png`, `sten.png`, ankungen (`assets/rekvisita/ankunge-bok/`), ljuden `plask` och `kvack-glad`. **I kod:** ringar på vattnet, bladet som glider.

072 Kaninen och isen har två som ett litet tema (två vantar, två skridskor). Den här filmen är sommar och har andra saker, så de krockar inte.

---

## 04 – Tre ägg (talet tre)

| | |
|---|---|
| **Uppslaget** | 065 Våren i boken: busken, tulpanerna i bakgrunden. Boet ligger lågt i busken, i musens höjd |
| **Någon vill något** | musen har hittat ett fågelbo, och sedan är fågelungarna hungriga |
| **Räkningarna** | 1. **Finns:** tre ljusblå ägg i boet, i närbild. Varje ägg vickar på sitt ord. 2. **Händer:** knak! Ett ägg spricker och en liten fågel tittar upp. *"Hur många ägg nu?"* – två. 3. **Blir något annat:** knak, knak. Nu är det tre fåglar: *"Hur många fåglar?"*. 4. **Kritan ger ett till var och en:** ungarna gapar och piper. Kritan ritar ett smultron framför varje näbb, ett per räkneord. Mums |
| **Det roliga** | den sista ungen har äggskalet kvar som en mössa |
| **Ekot** | ungarna piper en gång till, musen håller för öronen och fnissar |
| **Längd** | ca 100 s |

**Avsteg från stommen:** ingen sak tappas bort och hämtas. Äggen blir fåglar i stället, så talet tre kommer tillbaka som en ny sak. Frågan om antalet (*"Hur många smultron ska fåglarna få?"*) kommer därför sent, före kritan.

```
[happy] Hej musen!
[curious] Har du hittat ett fågelbo?
[warm] Vad fint!
[curious] Hur många ägg ligger i boet?
[warm] Ett. Två. Tre.                        (finns: 02–04)
[happy] Tre ägg!
[surprised] Oj! En liten fågel!
[curious] Hur många ägg nu?
[warm] Ett. Två.                             (finns: 02, 03)
[happy] Två ägg!
[happy] Titta! Fåglar!                       (finns: 22)
[curious] Hur många fåglar?                  (finns: 26)
[warm] Ett. Två. Tre.                        (finns: 02–04)
[happy] Tre fåglar!
[curious] Vad sa du?                         (finns: 19)
[curious] Är fåglarna hungriga?
[curious] Hur många smultron ska fåglarna få?
[warm] Ett. Två. Tre.                        (finns: 02–04)
[happy] Tre smultron!
[warm] Mums!
[warm] Hej då, fåglarna! Hej då, musen!
```

**Finns:** musens rigg (`musen-mille`), 065:s uppslag, boets framkant (`assets/rekvisita/fagelbo/cut/fagelbo-fram.png`), `smultron.png`, småfåglarna (`assets/rekvisita/smafaglar/cut/`, små som ungar), ljuden `fagelunge-pip` och `mums`. **I kod:** äggen (i den färdiga bobilden ligger de ovanpå varandra, här ska de ligga sida vid sida), sprickan och skalen. **Saknas:** ett knak-ljud. Sök på Openverse först.

Tre räknas redan i många bokavsnitt (löv, ekollon, tulpaner, smultron, morötter). Äggen som blir fåglar finns inte i något av dem.

---

## 05 – Fyra morötter (talet fyra)

| | |
|---|---|
| **Uppslaget** | 064 Vintern i boken, samma som 01: snökullarna, granarna, drivan. Ingen snögubbe |
| **Någon vill något** | kaninen är hungrig |
| **Räkningarna** | 1. **Kommer:** kritan ritar fyra morötter i en rad i snön, orange mot vitt. 2. **Händer:** ekorren tittar fram bakom drivan och är också hungrig. Kaninen går dit med en morot: *"Varsågod, ekorren!"* – tre kvar. 3. **Kritan fyller på:** *"Och en till …"*, kritan ritar en ny: fyra igen. Kaninen knaprar. 4. **En annan sak:** fyra granar. Varje gran skakar av sig snön på sitt ord, så att man ser vilka som är räknade |
| **Det roliga** | snön som dunsar ner från granarna, och ekorren som knaprar i takt med kaninen |
| **Ekot** | ekorren tittar fram igen med den halva moroten och vinkar |
| **Längd** | ca 105 s |

Händelsen är att **dela med sig**, och det är kritan som fyller på, inte figuren som hämtar.

```
[happy] Hej kaninen!                         (finns: 16)
[curious] Är du hungrig?
[curious] Vad sa du?                         (finns: 19)
[curious] Ska du äta morötter nu?
[happy] Ja, bra idé!                         (finns: 21)
[curious] Hur många morötter ska kaninen få?
[warm] Ett. Två. Tre. Fyra.                  (finns: 02–05)
[happy] Fyra morötter!
[happy] Titta! Ekorren!
[curious] Är ekorren också hungrig?
[warm] Varsågod, ekorren!
[curious] Hur många morötter nu?
[warm] Ett. Två. Tre.                        (finns: 02–04)
[happy] Tre morötter!
[curious] Och en till …                      (finns: 27)
[happy] Fyra! Fyra morötter!
[warm] Mums!
[happy] Titta! Granar!
[curious] Hur många granar?
[warm] Ett. Två. Tre. Fyra.                  (finns: 02–05)
[happy] Fyra granar!
[warm] Hej då, kaninen! Hej då, ekorren!
```

**Finns:** 01:s scen (uppslaget, kaninen, räknaren, gången och plockandet), morötterna (`assets/rekvisita/morot/cut/morot-staende-1…3.png`), ekorren (`assets/rekvisita/ekorre-orange/`), granen med snö i kod (`granSno`), ljuden `knaper-morot`, `mums` och `sno-duns`. **I kod:** snön som faller av granarna. I 01 står fem granar i bild, här ska precis fyra synas i närbilden.

---

## Frågor till Sanna

1. **Ett-filmen:** ska Malin säga *"Inget. Inget löv."* när lövet har blåst av? Alternativet är att hoppa över frågan och gå direkt på *"Var är lövet?"*.
2. **Titlarna** har talet först (*Ett löv*, *Två blad*, *Tre ägg*, *Fyra morötter*). Ska 01 då heta *Fem knappar*?
3. **Tre ägg** bryter mot stommen (inget hämtas, äggen blir fåglar). Är det bra som omväxling, eller ska alla filmer ha samma fyra steg?
4. **Först ut:** Fyra morötter, eftersom det är vinter nu och scenen nästan finns?
