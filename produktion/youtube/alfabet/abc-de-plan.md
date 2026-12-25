# Tyska ABC (Kleine Kreide) – plan

**Status:** plan, 2026-12-25. Inget är inspelat eller byggt. Inget är godkänt av Sanna än.

## Bokstavsljuden: tre regler

Sanna kan inte bedöma tyskan, och datorn kan inte bedöma en ensam bokstav. Därför:

1. **Märket säger ingen bokstav på tyska.** I stället för *"H! H-h!"* spelar det fem korta toner på en mjuk leksaksflöjt: glad, hälsar, ja, undrar, nej. Samma fem i alla bokstäver. De har inget språk, så Sanna kan godkänna dem med örat, en gång.
2. **Mama säger bokstaven, alltid i en hel mening**, aldrig ensam. Hon säger bokstavens namn (*Ha, Ka, Zett*), inte ljudet (*hhh*).
3. **En fast huvudmening per bokstav:** *"Das ist der Buchstabe H!"* Den måste klara kontrollen, annars spelas den in igen.

Avsteg från svenska och engelska ABC, där märket säger sin bokstav. De filmerna ändras inte.

### Provet bakom reglerna (2026-12-25)

`verktyg/qa-uttal.py` på Macens tyska röst Anna, med rätta bokstäver och med fel som lagts in med flit (engelska eller svenska bokstavsljud):

| Prov | Rätt bokstav | Inlagt fel |
|---|---|---|
| Bokstaven ensam | larm på 28 av 30, oanvändbart | inte provat |
| *Das ist der Buchstabe X!* | 26 av 29 utan larm (G, P och Y larmar falskt) | 15 av 16 hittade (M missades) |
| *Hallo, X!* och *Was fängt nicht mit X an?* (B, H, K, M, P, Z) | 10 av 12 utan larm | 8 av 12 hittade (K och M missades) |

- Det är en syntetisk röst, inte Mama. Piloten visar om det håller för henne.
- Huvudmeningen är säkrast. K och M är svagast i de andra meningarna.
- Provet kräver **ett** strikt uttal per bokstav i `verktyg/uttal-de.json`. Wiktionarys rad för B godtar för mycket, och M saknas. Listan läggs in som steg 1:

```json
{"A":"aː","B":"beː","C":"t͡seː","D":"deː","E":"eː","F":"ɛf","G":"ɡeː","H":"haː","I":"iː","J":"jɔt","K":"kaː","L":"ɛl","M":"ɛm","N":"ɛn","O":"oː","P":"peː","Q":"kuː","R":"ɛʁ","S":"ɛs","T":"teː","U":"uː","V":"faʊ̯","W":"veː","X":"ɪks","Y":"ˈʏpsilɔn","Z":"t͡sɛt","Ä":"ɛː","Ö":"øː","Ü":"yː"}
```

### När en rad larmar

1. Tre tagningar, välj den som mäter bäst.
2. Larmar alla tre: jämför med Anna på samma mening. Larmar hon lika mycket är det mätningen (väntat på G, P och Y).
3. Annars skrivs meningen om med *der Buchstabe X* i. Går inte det heller stryks raden.

Ingen tysktalande har lyssnat. Vill vi ha det räcker det att en person hör huvudmeningarna efter varandra, ungefär en minut för hela alfabetet.

## Raderna med bokstaven (H)

| Tyska | Betyder |
|---|---|
| Das ist der Buchstabe H! | Det här är bokstaven H! |
| Hallo, H! | Hej, H! |
| Hund fängt mit H an! | Hund börjar på H! |
| Hut fängt auch mit H an! | Hatt börjar också på H! |
| Schwein fängt nicht mit H an. | Gris börjar inte på H. |
| Was fängt nicht mit H an? | Vad börjar inte på H? |
| Alle drei fangen mit H an! | Alla tre börjar på H! |

Samma sju i alla bokstäver, bara bokstav och ord byts. Resten av manuset skrivs med `tysk-putsning`. Skriv bokstaven som versal i manuset (*H*, inte *Ha*).

## Vilka bokstäver först

De här sex har tre ord som börjar rätt även på tyska, så bilderna och berättelsen kan användas som de är. Alla är godkända på svenska.

| Bokstav | Ord | Fel sak | Utgå från | Att tänka på |
|---|---|---|---|---|
| **H** (pilot) | Hund, Hut, Hummel | Schwein | svenska | inget |
| B | Bär, Ball, Ballon | Kuh | svenska/engelska | inget |
| K | Kaninchen, Kuchen, Krone | Schwein | svenska | kanalen säger annars *Hase*, här måste det vara *Kaninchen* |
| M | Maus, Mond, Mütze | Katze | svenska | kontrollen är svagast på M |
| P | Panda, Palmblatt, Pinguin | Ente | **engelska** (palmbladet) | P larmar falskt |
| Z | Zebra, Zeppelin, Zucchini | Seifenblase | svenska | skämtet *"låter som Säta"* stryks, scenen saknar språkläge |

**Sedan, ett ord eller mer byts:**
- A: Affe, Ananas, Apfel (apelsinen blir det engelska äpplet).
- I: Igel, Iglu, Insel (isen blir ön ur Ö).
- S: Seehund, Sonne, Schwan, när svenska S är godkänd.
- E: Elefant, Esel, Ente. *Eichhörnchen* och *Ei* börjar på E men låter *aj*, så de undviks.

**Sist eller inte alls:** C, Q, X, Y (få enkla tyska ord) och Ä, Ö, Ü. Övriga bokstäver behöver nya ord och delvis ny berättelse. Å finns inte på tyska.

## Steg

1. Lägg in uttalslistan i `verktyg/uttal-de.json`.
2. Gör de fem flöjttonerna. **Sanna lyssnar och godkänner.**
3. Skriv H på tyska, putsa med `tysk-putsning`.
4. Spela in med Mama (`HSG0fTfxbcVZzohDGXwb`, v4). Repliker som är lika i alla bokstäver hamnar i `abc-de-fast/`, som på engelska.
5. Kör `tysk-ljudkoll` på röstfilerna och gör om det som larmar.
6. Lägg till tyskt läge i H-scenen bredvid det engelska. Discot går på `disco-funkig`, utan sång.
7. Förhandsvisning, `tysk-ljudkoll` på filmen, `qa-film.sh`.
8. Extra kontroll av en ny Claude-subagent. Inga flaggor → `klar`. Uppladdning på Sannas ord.
9. Håller piloten: B, K, M, P och Z på samma sätt, på natten.

Sedan kan B, H, K och M bli en första tysk ABC-mix.
