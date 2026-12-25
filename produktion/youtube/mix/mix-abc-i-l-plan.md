# ABC Mix 3, I–L – plan 2026-12-25

**Önskemål (Sanna 25/12):** *"ABC I–L"*. Samma form som Mix 1 (A–D) och Mix 2 (E–H): bokstavsfilm, Gissa teckningen, klossbyte, sedan tre pussel, alfabetssången och prenumerera-kortet. **Orden och Malins rader är godkända av Sanna 2026-12-25** (*"Approve both"*).

## Ordningen (ca 24 min)

| # | Del | Ca längd | Läge |
|---|---|---|---|
| 1 | Bokstaven I – igelkotten bygger en koja | 4:12 | klar |
| 2 | Gissa: isbjörnen | 0:29 | klar (`bokstaver/isbjorn/`) |
| 3 | Bokstaven J – jordgubben fryser | 4:40 | klar |
| 4 | Gissa: **jojon** | 0:26 | **ny bild och teckning** |
| 5 | Bokstaven K – kaninen har kalas | 4:17 | klar |
| 6 | Gissa: **katten** | 0:26 | teckningen finns (`bondgarden/katt/`), ny rad |
| 7 | Bokstaven L – lammet leker tittut | 4:28 | klar |
| 8 | Gissa: **löken** | 0:26 | teckningen finns (`frukt-och-gronsaker/lok/`), ny rad och mixläge |
| 9 | Tre pussel: **jordgloben, krokodilen, lejonet** | 2:00 | **nya** |
| 10 | Alfabetssången A till Ö (074, bilen), med mixens enda hej då | 2:30 | klar |
| 11 | Prenumerera | 0:07 | klart |

## Varför de orden

- **Inget avslöjas:** inget av de sju orden är ett av bokstavsorden i I–L-filmerna (igelkott, is, igloo; jordgubbe, jacka, juice; kanin, kaka, krona; lamm, låda, löv) eller det kritan ritar fel där (pottan, glassen, grisen, kon).
- **I har inget pussel,** precis som C och G hoppades över i Mix 1 och 2. Bilden `iguana-abc` går inte att använda: på svenska heter den *leguan*.
- **J:** få ord passar för små barn. Julgranen har redan pussel men är för julig i januari.
- **K:** *kyckling* och *känguru* börjar på K men låter inte som K. Därför katten och krokodilen.
- **Reserver:** kiwin (K, teckningen finns), lastbilen (L, bilden finns).

## Nytt som behövs

1. **Två bilder** (Google Flow): jojon och jordgloben. Sanna godkänner dem innan de går in.
2. **Pusselbilder:** krokodilen ur `krokodil-fyra`, lejonet ur `lejon-sida`. Båda finns men saknar ögon i bilden, så ögonen läggs in som på fåret i Mix 2.
3. **Röst** (Malin, ElevenLabs v4). Nya rader, godkända 25/12:

```text
[happy] En jojo!
[warm] Jojon åker upp och ner.
[warm] Jojo börjar på J!
[warm] Katt börjar på K!
[warm] Lök börjar på L!

[curious] Något blått.
[curious] Något grönt.
[happy] En jordglob!
[warm] Jordglob börjar på J!

[curious] Något grönt.
[curious] Korta ben.
[happy] En lång nos!
[happy] En krokodil!
[warm] Krokodil börjar på K!

[curious] Något gult.
[curious] En svans.
[happy] Så mycket hår!
[happy] Ett lejon!
[warm] Lejon börjar på L!
```

   Bokstavsrösten finns redan: `x-ja` i J-, K- och L-filmernas röstmappar. Bit 2 och 4 är tysta, som i Mix 1 och 2. Jojons sagorad skrivs när bilden är vald.

## Bygget

1. Gissa: jojon som ny teckning (skillen `kritan-ritar`), katten och löken med den nya raden sist. Alla tre som `<ord>-liggande-mix.mp4` i `shorts/gissa/bokstaver/<ord>/`; originalen rörs inte.
2. Pussel: tre nya i `pussel/pusseldata.py` och `'pussel-abc-i-l': ['jordgloben', 'krokodilen', 'lejonet']`, till `pussel/pussel-abc-i-l.mp4`.
3. `mix-abc-a-j/satt-ihop.py`: Gissa på J, och två nya rader för K och L.
   - Filmernas längd är mätt 25/12: I 264,57, J 295,60 (samma som i skriptet), K 272,43, L 282,83 s.
   - Sångens slut (Malins "Hej då!" i `LJUD` minus 0,1 s), mätt 25/12: **I 251,43 och J 282,26** (samma som i skriptet), **K 259,39, L 269,63**. K och L kör `disco-funkig` från 238,63 och 248,87 s, sista slaget 20,13 s in (258,76 och 269,00 s).
   - I och J har sång i discot, K och L instrumentalen. Lyssna på sista slaget i alla fyra och sätt `krit` om svansen är lång, som i D–F och H.
4. Bygg från `mix-abc-a-j/`: `bash ../../../../verktyg/rendera-plats.sh python3 satt-ihop.py i-l`
5. `bash verktyg/qa-film.sh`, kapitlen ur `kapitel.txt`, sedan till Sanna under Att granska.

## YouTube (förslag)

- **Titel:** `Lär dig bokstäverna I till L 🔤 24 min tecknat barnprogram på svenska | Kritans ABC` (rätta minuterna efter bygget)
- **Miniatyr:** som E–H, klossen "I–L", med igelkotten, jordgubben och kaninen.
- **Datum:** lördag 9 januari kl. 17:00. Bokstavsfilmerna är då ute (L den 25 december), och ingen lång film ligger den dagen i planen från 24/12. Kontrollera i Studio.
- **Spellistor:** Lilla Kritan – alla avsnitt, Kritans ABC – lär dig alfabetet, Mixar – långa stunder med Lilla Kritan.

## Läget 25/12

- Bilderna valda av Sanna (*"Yo-yo 4, globe 1"*) och urklippta. Krokodilen och lejonet är hopsatta med ansikte (`pussel/bilder_abc_i_l.py`).
- De tre pusslen är snittade i `pusseldata.py`. Bitarna: `pussel/remsor/pussel-abc-i-l-bitar.png`. Jordglobens sista bit är tyst, för de godkända raderna har bara två ledtrådar.
- Lejonets ljud är `lejon-muller`, krokodilens `krokodil-brum`: lyssna när pusslen är renderade.

**Raderna godkända av Sanna 25/12** (*"Yes, record"*): jojons sagorad *"Jojon åker upp och ner."* och *"Så mycket hår!"* i stället för *"En stor man!"*.

**Förhandsvisningen 25/12 kl. 09.42:** de tre pusslen är renderade med mixens inställningar i Rust (`pussel-prov.py pussel-abc-i-l --hd --rust` → `pussel/pussel-abc-i-l-hd-rust.mp4`, 113,4 s, 1920×1080) och ligger under *Att granska* som `abc-i-l-pussel`. Inte helt stum: de delade replikerna (öppning, *"Vad blir det?"*, bokstavstonen) hörs, Malins nya rader står som text. `qa-film.sh` utan anmärkningar; bitarna kollade 6 bilder/s. Mixskriptet läser `pussel-abc-i-l.mp4`, så steg 3 nedan (utan `--rust`) gäller för slutversionen, eller kör med `--rust` och byt namn på filen.

## Väntar på krediter (28/12 ca 16.07)

ElevenLabs hade 0 krediter 25/12, så inget är inspelat. Tagningen (19 rader, 460 tecken) ligger i kön `inspelning-2026-12-28/alla.py` som *ABC Mix 3 I–L*. Klart utan röst: Gissa `jojo`, `katt` och `lok` (`shorts/gissa/bokstaver/`), pusslens snitt och K- och L-raderna i `mix-abc-a-j/satt-ihop.py`.

När `produktion/ljud-original/roster/abc-mix-i-l/tagning-1.mp3` finns:

1. Dela: `python3 verktyg/dela-tagning.py produktion/ljud-original/roster/abc-mix-i-l/tagning-1.mp3 assets/ljud/roster/abc-mix-i-l/rost.txt assets/ljud/roster/abc-mix-i-l`, lyssna och jämför med manus.
2. Kopiera `jojo-svar`, `jojo-saga`, `jojo-rad` till `bokstaver/jojo/{svar,saga,rad}.m4a`, `katt-rad` och `lok-rad` till `rad.m4a` i `katt` och `lok`, och de övriga 14 till `assets/ljud/roster/pussel/`.
3. Rendera genom `verktyg/rendera-plats.sh`: `alfabet/render.mjs <mapp> --liggande --mix` för de tre, och `pussel-prov.py pussel-abc-i-l --hd` (113 s, med mixarnas lugnare inställningar; `pussel-abc-i-l-stum-prov.mp4` är bara ett stumt prov från 25/12). Lyssna på lejonets och krokodilens ljud.
4. `satt-ihop.py i-l`, lyssna på K:s och L:s sista slag (sätt `krit` om sången klingar ut), `qa-film.sh`, sedan under *Att granska*.
