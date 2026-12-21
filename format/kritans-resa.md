# Kritans resa (utkast, 21/12)

En figur åker i sin egen bil till ett nytt land eller en ny natur och tittar ut genom fönstret. Det som glider förbi är djur, växter och saker som hör till platsen, och varje sak får sitt ord. Bygger på 047 Katten åker buss (fönsterbilden), men med figuren i 3D, i en egen bil (Sanna 21/12: *"Yes, own car"*) och resan på en karta. Figuren visas aldrig framifrån på sätet: den sitter och tittar ut, och vi ser en del av ansiktet så att reaktionerna syns (Sanna 21/12).

**Mål:** ordförråd och en första känsla för att världen ser olika ut. Inte fakta, inga flaggor, inga folk i dräkter (inga stereotyper): bara natur, djur, mat och ett eller två kända byggen.

## Titlar (förslag)

- **Bilen till savannen**, **Bilen till Australien**, **Bilen till Frankrike**, **Bilen till djungeln**, **Bilen till isen** (Arktis), **Bilen till öknen** (arbetsnamn, titlarna bestäms senare).
- Serienamn: **Kritans resa** (som Kritans bok, Kritans musik). "Bilen till X" är sökbart och säger vad det är.

## Form (ca 4–5 min)

| Del | Tid | Vad |
|---|---|---|
| Intro | 1 s | logotyp, avsnittsnummer, titel |
| 1. Påstigning | ca 20 s | figuren (3D) går ut till sin egen röda bil hemma, sätter sig i baksätet, dörren stängs, tut |
| 2. Kartan | ca 10 s | zoom ut till en pappers­karta: kritan ritar en streckad linje från hemma till målet, ett litet bilklistermärke åker längs linjen, målet poppar (en sak som visar platsen, t.ex. en akacia) |
| 3. Resan | 3–3,5 min | 5–6 stopp. Varje stopp: landskapet glider, saktar in, en sak glider in i fönstret och stannar mitt i bild → Malin frågar (*"Vem är det där?"*), paus 2–3 s → namnet (*"En giraff!"*), klistermärket poppar, sakens ljud → klipp till figuren framifrån som reagerar (öron, ansikte, vinkar) |
| 4. Framme | ca 20 s | bilen stannar, figuren kliver ur, det sista djuret vinkar, hej då |
| Prenumerera | | kortet |
| Outro | | fast |

**Upprepning:** samma ordning vid varje stopp, så barnet lär sig rytmen (glida, stanna, gissa, namnet, ljudet, reaktionen). Sist en snabb återblick: alla klistermärken i rad, Malin säger orden igen (*"Giraffen, lejonet, elefanten …"*).

## Bilder

| Bild | Gjord i | Hur |
|---|---|---|
| **A, ut genom fönstret** (huvudbilden) | 2D | fönstret fyller bilden, landskapet i krit­klistermärken i 2–3 lager som glider åt vänster i olika fart (parallax), figurens huvud och öron bakifrån nere i bild (3D, renderad bakifrån) |
| **B, framifrån** | 3D | figuren på sätet, fönstret bakom (2D-remsan glider förbi även här), ansiktet ritat i kod som i Meshy-katten |
| **Kartan** | 2D | pappersyta, mjuka landformer i krita, kritan ritar linjen med `verktyg/kritan-ritar.js` |
| **Hållplats / framme** | 3D-figur på 2D-platta | samma hållplats varje gång; framme byts per land |

3D-figuren får samma toon och oljepastell som Meshy-katten (`produktion/meshy-prov/katt/index.html`: tre toonsteg, jämn kontur, inre linjer, pastell över hela bilden) så att den smälter in i 2D-klistermärkena. Figuren vänds aldrig runt i bild: vi klipper mellan A och B.

## Per land: 5–6 saker

| Resa | Saker (förslag) |
|---|---|
| Savannen | giraff, elefant, zebra, lejon, akacia, flodhäst i vattnet |
| Australien | känguru, koala i eukalyptus, kakadua, emu, rött berg |
| Frankrike | lavendelfält, solros, häst, baguette i fönstret på ett bageri, det höga järntornet (bara formen) |
| Isen | isbjörn, säl, pingvin på isflak (eller sydpolen separat), val som sprutar |

Regler: inga djurnamn, bara vad de är. Djur från sidan som ABC-djuren (vanliga djur, inte tvåbenta figurer). Högst 3 figurer gäller **figurer** (resenären + de som vinkar); djuren i fönstret är klistermärken.

## Ljud och röst

- Malin (v4, känslotaggar), pauser 0,6 s och reaktionsslag.
- Motorljud ur `assets/ljud/effekter/buss/` (047, brum och broms fungerar för bilen), tut med `leksakstut`, djurljud från Openverse först.
- **Ingen ny musik:** återanvänd en befintlig bädd (lågt).

## Avsteg från `format/regler.md`

- Platserna: hemma + bilen + kartan = 3. Kartan räknas som övergång (som kritsvepet), men säg det.
- 3D-figur i 2D-värld är nytt; provet nedan avgör.

## Prov (innan något avsnitt)

Ett kort prov, ca 30–40 s, **Bilen till savannen** (förut Bussen till savannen), bara tre delar:

1. **Figuren i bilen (bild B):** Meshy-katten (redan riggad, utan tröja) sitter i baksätet, ses snett bakifrån och tittar ut, öronen vrids mot fönstret, glad när något dyker upp. Prövar: sittposen med Mixamo-riggen och om 3D-katten passar mot en 2D-bakgrund.
2. **Fönstret (bild A):** savannremsa i 2–3 lager (himmel, långa kullar, akacior) som glider, en giraff glider in och stannar, klistermärket poppar, kattens huvud bakifrån i 3D nere i bild. Prövar: parallax, stopp­rytmen, huvudet bakifrån.
3. **Kartan:** kritan ritar linjen, bilen åker längs den, akacian poppar. Prövar: övergången in i resan.

Ingen röst i provet, bara motorljud och giraffens ljud; Malins repliker skrivs efter att Sanna sett bilden.

**Vad Sanna tittar på:** smälter 3D-figuren ihop med krit­klistermärkena? Är fönsterbilden lugn nog? Läses kartan för en 2-åring? Sedan beslut om figuren (katten eller en ny, t.ex. tvättbjörnen i Meshy) och om resten av receptet.

**Tekniskt:** three.js-sida som Meshy-kattens riggtest (`index.html`, `seek(t)`, Playwright 24 bilder/s), `--snabb` lokalt, genom `verktyg/rendera-plats.sh`. Savannens klistermärken: Flow-bilder i krita (Sanna eller Claude, fråga före krediter), eller enkla former i kod för första provet.
