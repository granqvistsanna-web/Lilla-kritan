# Inspelning av 114 Kaninens dag (28 december)

Filmen är byggd och saknar bara rösten (klockan, rörelserna och förhandsvisningen väntar fortfarande på Sanna under *Att granska*). Den här dagen spelar vi in Malin, delar tagningarna i 71 filer och renderar. Ingen kod ändras: filmen läser röstfilerna själv och mäter hur långa de är.

ElevenLabs har inga krediter förrän **28 december ca 16.07**. Manuset med 71 repliker är godkänt (Sanna 2026-12-25, *"Approve the lines"*; de första 48 den 24 december, *"Approve the script"*). Planen är skriven natten till 2026-12-25, omräknad samma dag för de 71 och **inte sedd av Sanna** i övrigt (tecknen är godkända), se *Val* sist.

**Tecknen är godkända:** Sanna sa ja till **högst 3 300 tecken för 114, utöver de 45 000** (2026-12-25, *"Approve 3,300"*). De 45 000 i `produktion/youtube/inspelning-2026-12-28/README.md` var redan planerade till 43 400, så 114 rymdes inte där. Dagens tak är alltså 48 300 med 114. Godkännandet gäller budgeten, inte kontot: **kontrollera kvoten i ElevenLabs före första tagningen**, och räcker den inte, sluta och fråga.

## Röst och inställningar

| | |
|---|---|
| Röst | Malin, `zyfJspwEDo0sxPeFmtsn` |
| Modell | Eleven v4 (`eleven_v4`), språk svenska (`sv`) |
| Inställningar | stability 0,5, similarity 0,75 |
| Hastighet | orörd. Malin saktas aldrig ner och snabbas aldrig upp |

`verktyg/eleven-tagning.py` har de här värdena som standard för svenska.

## Tagningarna

Fem hela tagningar. Skarvarna ligger där ingen pratar: när visaren glider till ett nytt klockslag, och mellan *god natt* och dagsarket. En tom rad mellan replikerna ger pausen som delningen klipper i.

| Tagning | Rader | Repliker | Tecken | Innehåll |
|---|---|---|---|---|
| 1 · Morgonen | 01 till 12 | 16 | 487 | från *"Titta! En kanin."* till *"Vad härligt!"*, med de två visarna och klockan sju |
| 2 · Förmiddagen | 13b till 31 | 18 | 556 | klockan tio och tolv, tornet och moroten |
| 3 · Eftermiddagen | 60 till 37 | 18 | 543 | klockan tre, fem och sex, till *"Så rena tänder!"* |
| 4 · Kvällen | 38b till 47 | 10 | 325 | klockan sju igen, till *"God natt, kaninen."* |
| 5 · Dagsarket och hej då | 48 till 54 | 9 | 262 | sju klockslag i rad och *"Vi ses!"* |
| **Summa** | | **71** | **2 173** | taggar och radbrytningar är med |

Räkna med **högst 3 300 tecken** i allt (godkänt av Sanna 2026-12-25): 2 173 och en omtagning av de två största tagningarna, 2 och 3 (1 099), uppåt till närmaste hundra. Räcker det inte: sluta och fråga Sanna.

Texterna nedan är ordagrant det som skriptet skickar. De går också att klistra in i ElevenLabs för hand.

### Tagning 1 · Morgonen (16 repliker, 487 tecken)

```text
[warm] Titta! En kanin.

[warm] Schh … Kaninen sover.

[curious] Men var är klockan?

[curious] Kritan ritar något. Vad blir det?

[happy] En klocka!

[playful] Klockan säger tick, tack.

[curious] Klockan har två visare.

[warm] Den lilla visaren.

[warm] Och den stora visaren.

[warm] Lilla visaren pekar på sju.

[warm] Stora visaren pekar rakt upp.

[happy] Då är klockan sju.

[happy] Dags att vakna!

[happy] God morgon, kaninen!

[curious] Har du sovit gott?

[warm] Vad härligt!
```

### Tagning 2 · Förmiddagen (18 repliker, 556 tecken)

```text
[warm] Lilla visaren pekar på tio.

[warm] Klockan är tio.

[curious] Vad ska kaninen göra nu?

[happy] Leka! Dags att leka.

[warm] Kaninen bygger ett torn.

[surprised] Oj!

[happy] Tornet står kvar. Vilket högt torn!

[playful] Nu pekar båda visarna rakt upp.

[warm] Klockan är tolv.

[playful] Oj! Det kurrar i magen.

[happy] Dags att äta!

[surprised] Men tallriken är tom.

[curious] Titta, kritan! Vad blir det?

[happy] En morot!

[warm] Varsågod, kaninen.

[happy] Tack, kritan!

[playful] Mums! Kaninen äter moroten.

[warm] Nu är kaninen mätt.
```

### Tagning 3 · Eftermiddagen (18 repliker, 543 tecken)

```text
[curious] Var pekar lilla visaren nu?

[happy] På tre!

[warm] Klockan är tre.

[happy] Dags att dricka!

[warm] Kaninen dricker välling.

[happy] Mm, vad gott!

[warm] Lilla visaren pekar på fem.

[warm] Klockan är fem.

[happy] Dags att bada!

[playful] Plask! Kaninen plaskar med ankan.

[warm] Nu är kaninen ren.

[curious] Var pekar lilla visaren nu?

[happy] På sex!

[warm] Klockan är sex.

[curious] Vad ska kaninen göra nu?

[happy] Borsta tänderna! Dags att borsta tänderna.

[warm] Kaninen borstar tänderna.

[happy] Så rena tänder!
```

### Tagning 4 · Kvällen (10 repliker, 325 tecken)

```text
[warm] Lilla visaren pekar på sju igen.

[warm] Klockan är sju igen.

[warm] Lilla visaren har gått hela varvet runt.

[happy] Åh, vilken fin dag!

[curious] Vad sa du, kaninen? Ska du sova nu?

[warm] Ja, vad skönt!

[warm] Då säger vi god natt.

[warm] God natt, klockan!

[warm] God natt, månen!

[warm] God natt, kaninen.
```

### Tagning 5 · Dagsarket och hej då (9 repliker, 262 tecken)

```text
[happy] En gång till!

[happy] Klockan sju. Vakna!

[happy] Klockan tio. Leka!

[happy] Klockan tolv. Äta!

[happy] Klockan tre. Dricka!

[happy] Klockan fem. Bada!

[warm] Klockan sex. Borsta tänderna!

[warm] Klockan sju. Sova.

[warm] Hej då, kaninen. Vi ses!
```

## Filerna

- Hela tagningar: `produktion/ljud-original/roster/kaninens-dag/tagning-1.mp3` till `tagning-5.mp3`, med listan `tagning-N.txt` bredvid.
- Färdiga repliker: `assets/ljud/roster/kaninens-dag/<id>.m4a`, en per rad i `rost.txt`. Namnen måste stämma exakt. En fil som saknas stoppar inte filmen, då räknar den med en uppskattad längd och raden blir tyst.

```text
01-titta-en-kanin.m4a
02-kaninen-sover.m4a
03-var-ar-klockan.m4a
04-kritan-ritar.m4a
05-en-klocka.m4a
06-tick-tack.m4a
06b-tva-visare.m4a
06c-lilla-visaren.m4a
06d-stora-visaren.m4a
07b-lilla-pa-sju.m4a
07c-stora-rakt-upp.m4a
08-klockan-ar-sju.m4a
09-dags-att-vakna.m4a
10-god-morgon.m4a
11-sovit-gott.m4a
12-vad-harligt.m4a
13b-lilla-pa-tio.m4a
14-klockan-ar-tio.m4a
15-vad-ska-kaninen-gora-1.m4a
16-leka.m4a
17-bygger-ett-torn.m4a
18-oj.m4a
19-tornet-star-kvar.m4a
20b-bada-rakt-upp.m4a
21-klockan-ar-tolv.m4a
23-kurrar-i-magen.m4a
24-dags-att-ata.m4a
25-tallriken-ar-tom.m4a
26-titta-kritan.m4a
27-en-morot.m4a
28-varsagod.m4a
29-tack-kritan.m4a
30-mums.m4a
31-kaninen-ar-matt.m4a
60-var-pekar-lilla-1.m4a
61-pa-tre.m4a
62-klockan-ar-tre.m4a
63-dags-att-dricka.m4a
64-dricker-valling.m4a
65-vad-gott.m4a
70-lilla-pa-fem.m4a
71-klockan-ar-fem.m4a
72-dags-att-bada.m4a
73-plaskar.m4a
74-kaninen-ar-ren.m4a
32b-var-pekar-lilla-2.m4a
32c-pa-sex.m4a
33-klockan-ar-sex.m4a
34-vad-ska-kaninen-gora-2.m4a
35-borsta-tanderna.m4a
36-kaninen-borstar.m4a
37-rena-tander.m4a
38b-lilla-pa-sju-igen.m4a
39-klockan-ar-sju-igen.m4a
40-hela-varvet.m4a
41-vilken-fin-dag.m4a
42-ska-du-sova.m4a
43-ja-vad-skont.m4a
44-da-sager-vi-god-natt.m4a
45-god-natt-klockan.m4a
46-god-natt-manen.m4a
47-god-natt-kaninen.m4a
48-en-gang-till.m4a
49-sju-vakna.m4a
50-tio-leka.m4a
51-tolv-ata.m4a
51b-tre-dricka.m4a
51c-fem-bada.m4a
52-sex-borsta.m4a
53-sju-sova.m4a
54-hej-da.m4a
```

## Stegen

Kör allt från repots rot, i ordning. Steg 1 och 2 går att köra om: de hoppar över det som redan finns.

### 1. Spela in (drar krediter)

```bash
O=produktion/ljud-original/roster/kaninens-dag; mkdir -p $O
for x in "1 1,16" "2 17,34" "3 35,52" "4 53,62" "5 63,71"; do k=${x% *}
 sed -n "${x#* }p" avsnitt/114-kaninens-dag/rost.txt > $O/tagning-$k.txt
 [ -s $O/tagning-$k.mp3 ] || python3 verktyg/eleven-tagning.py $O/tagning-$k.txt $O/tagning-$k.mp3 --sprak sv
done
```

Skriptet ska skriva 487, 556, 543, 325 och 262 tecken.

### 2. Dela och lägg på −3 dBFS

```bash
bash verktyg/rendera-plats.sh bash -c '
O=produktion/ljud-original/roster/kaninens-dag; U=assets/ljud/roster/kaninens-dag
for k in 1 2 3 4 5; do n=$(head -1 $O/tagning-$k.txt | cut -d" " -f1)
 [ -s $O/tagning-$k.mp3 ] || { echo "tagning $k saknas"; continue; }
 [ -s $U/$n.m4a ] || python3 verktyg/dela-tagning.py $O/tagning-$k.mp3 $O/tagning-$k.txt $U
done
for f in $U/*.m4a; do D=$(ffmpeg -hide_banner -nostdin -i "$f" -af volumedetect -f null - 2>&1 | sed -n "s/.*max_volume: \(.*\) dB/\1/p")
 awk "BEGIN{d=$D+3; exit !(d>0.3||d<-0.3)}" || continue
 ffmpeg -nostdin -v error -y -i "$f" -af "volume=$(awk "BEGIN{print -3-($D)}")dB" -c:a aac -b:a 160k "$f.tmp.m4a" && mv "$f.tmp.m4a" "$f"
done
echo "$(ls $U/*.m4a | wc -l) filer av 71"'
```

### 3. Kolla orden

Läs utskriften från steg 2: vad whisper hör i varje fil, och om en fil börjar eller slutar mitt i ett ord. Kör sedan jämförelsen en gång till på hela mappen:

```bash
bash verktyg/rendera-plats.sh python3 verktyg/dela-tagning.py --kolla avsnitt/114-kaninens-dag/rost.txt assets/ljud/roster/kaninens-dag
```

Falskt larm: whisper kan skriva `12` i stället för `tolv` (rad 21 och 51), och då säger skriptet att ordet saknas. Lyssna, och låt filen vara om ordet hörs. `verktyg/qa-uttal.py` finns bara för tyska och polska.

### 4. Kolla längd, styrka och orden på dagsarket

```bash
python3 - <<'P'
import os, re, statistics, subprocess
U = 'assets/ljud/roster/kaninens-dag'; ut = []
for l in open('avsnitt/114-kaninens-dag/rost.txt'):
    n, t = re.match(r'(\S+)\s+\[\w+\]\s*(.+)', l.strip()).groups(); f = f'{U}/{n}.m4a'
    if not os.path.exists(f): print('SAKNAS', n); continue
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'silencedetect=n=-35dB:d=0.06,volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
    ut.append((n, t, s, 0.35 + 0.075 * len(t), float(re.search(r'mean_volume: (\S+)', r)[1]), [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]))
m = statistics.median(x[4] for x in ut)
for n, t, s, u, v, p in ut:
    fel = ['svag'] * (v < m - 4) + ['lång'] * (s > 1.4 * u) + ['kort'] * (s < 0.55 * u)
    if '49' <= n[:2] <= '53':
        g = s * (t.index('. ') + 2) / len(t); o = min([x for x in p if 0.3 < x < s - 0.15] or [g], key=lambda x: abs(x - g))
        fel += [f'ordet vid {o:.2f}, filmen tror {g:.2f}'] + ['FLYTTA'] * (abs(o - g) > 0.2)
    print(f'{n:28}{s:5.2f} s (väntat {u:.2f}) {v:6.1f} dB  {", ".join(fel)}')
print(f'{len(ut)} filer, {sum(x[2] for x in ut):.1f} s tal, väntat {sum(x[3] for x in ut):.1f} s')
P
```

- **svag:** mer än 4 dB svagare än mittvärdet. Lyssna, raden kan vara viskad.
- **lång** eller **kort:** långt från den väntade längden. Lyssna efter utdragna ord och avklippta slut. I 109 blev Malins tal 80 s mot väntade 82 s, så gränserna passar henne.
- **FLYTTA** (rad 49 till 53, sju rader: 49, 50, 51, 51b, 51c, 52 och 53): filmen räknar ut när *Vakna!*, *Leka!* och de andra orden sägs, och märket slås upp stort bredvid klockan då. Skiljer det mer än 0,2 s: lyssna först, för mätningen kan ta fel paus. Stämmer den: spela in tagning 5 igen, eller be den som har koden att sätta ordtiden i `ark_tider` i `film.rs`.

### 5. Lyssna

En fil med alla 71 repliker i ordning, 0,8 s paus emellan:

```bash
W=$(mktemp -d); mkdir -p avsnitt/114-kaninens-dag/ljud
ffmpeg -v error -f lavfi -i anullsrc=r=44100:cl=mono -t 0.8 -c:a aac $W/tyst.m4a
awk -v u="$PWD/assets/ljud/roster/kaninens-dag" -v w="$W" '{print "file " u "/" $1 ".m4a"; print "file " w "/tyst.m4a"}' avsnitt/114-kaninens-dag/rost.txt > $W/lista.txt
ffmpeg -v error -y -f concat -safe 0 -i $W/lista.txt -c:a aac -b:a 160k avsnitt/114-kaninens-dag/ljud/provlyssna-114-rost.m4a
```

Lyssna på raderna under *Lyssna extra på*. Claude kan bara mäta. Har ingen människa lyssnat ska det stå på feedbackkortet.

### 6. Omtagning, bara om det behövs (drar krediter)

**Ta om hela tagningen**, inte en enstaka rad: rader ur olika tagningar låter hackiga efter varandra. Sätt `K` till tagningens nummer. De gamla filerna flyttas undan, inget raderas. Kör sedan steg 1 till 5 igen.

```bash
K=2; O=produktion/ljud-original/roster/kaninens-dag; U=assets/ljud/roster/kaninens-dag; A=$O/ersatta/tagning-$K-$(date +%H%M%S)
mkdir -p $A; mv $O/tagning-$K.mp3 $A/
while read -r id rest; do [ -f $U/$id.m4a ] && mv $U/$id.m4a $A/; done < $O/tagning-$K.txt
```

Undantaget är rad 01, 05, 10, 15, 16, 18, 20b, 23, 24, 30, 31, 34, 41, 44, 63, 72 och 74. De har minst fyra sekunder utan tal före sig, så där får en enstaka rad göras om (rad 01 ligger först i filmen):

```bash
python3 verktyg/eleven-repliker.py avsnitt/114-kaninens-dag/rost.txt produktion/ljud-original/roster/kaninens-dag/omtag-1 --sprak sv --bara 18
```

`--sprak sv` måste vara med, annars läser den engelska rösten. Lyssna, flytta den gamla filen till `ersatta/` och kopiera in den nya med samma namn.

### 7. Tiderna och renderingen

Ingen kod ändras. Skriv ut tabellen med tider och kapitel:

```bash
(cd avsnitt/114-kaninens-dag/fframes && bash ../../../verktyg/rendera-plats.sh cargo test --release -- --nocapture tider)
```

Den ska säga `71 av 71 röstfiler finns`. Filmen har ingen längdgräns: musiken (252,6 s) börjar om när den tar slut. Testet skriver raden `musiken är 252.6 s: börjar om vid 4:10.6 med 2 s övertoning`. Utan röst är filmen 342,7 s (`filmen 5:42.7 (342.7 s)`); med rösten blir längden en annan.

```bash
(cd avsnitt/114-kaninens-dag/fframes && bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../film/114-kaninens-dag-scen.mp4)
```

### 8. Kontroll av scenfilmen

Rutkontrollen (titta på varje bild den sparar, rutan före, rutan och rutan efter) och ett öra på orden i filmen:

```bash
W=$(mktemp -d); F=avsnitt/114-kaninens-dag/film/114-kaninens-dag-scen.mp4
bash verktyg/rendera-plats.sh python3 avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/kolla-rutor.py $F --grans 25 --ut $W/rutor; echo $W/rutor
ffmpeg -v error -y -i $F -ar 16000 -ac 1 $W/film.wav && whisper-cli -m ~/.flow-mcp/models/ggml-large-v3-turbo-q5_0.bin -l sv -np -f $W/film.wav
```

Titta också på täta bilder (6 per sekund) där replikerna blev längre än väntat: bilden står då kvar och väntar på Malin.

### 9. Sätt ihop och kolla hela filmen

Lägger på prenumerera-kortet och jämnar ljudet till −14 LUFS:

```bash
bash verktyg/rendera-plats.sh bash avsnitt/114-kaninens-dag/satt-ihop.sh
bash verktyg/rendera-plats.sh bash verktyg/qa-film.sh avsnitt/114-kaninens-dag/film/114-kaninens-dag.mp4
```

Raderna från `qa-film.sh` ska vara tomma efter kolon, ljudet ca −14 LUFS och toppen högst −1,5 dBFS.

### 10. Feedbackkortet

Kortet `114` finns redan med förhandsvisningen utan röst. Det här byter film på samma kort:

```bash
python3 verktyg/feedback.py video 114 avsnitt/114-kaninens-dag/film/114-kaninens-dag.mp4 --namn "114 Kaninens dag" --status granska --not "med Malins röst och prenumerera-kortet"
```

Lägg sedan in kapitlen från steg 7 i `youtube.md` och uppdatera grind 3, 5 och 6 i `manus.md`. Inget läggs på YouTube.

## Lyssna extra på

| Rad | Vad | Varför |
|---|---|---|
| 08, 14, 21, 62, 71, 33, 39 | *sju*, *tio*, *tolv*, *tre*, *fem*, *sex*, *sju igen* | klockslagen är filmens kärna. Siffran ska höras klart, och de sju raderna ska låta som samma ramsa fast de ligger i fyra tagningar |
| 06b, 06c, 06d | *Klockan har två visare. Den lilla visaren. Och den stora visaren.* | tre korta rader i följd medan tavlan står stilla (ca 9,5 s). De får inte låta som en uppräkning |
| 60, 32b | *Var pekar lilla visaren nu?* | frågan kommer två gånger med samma mönster i svaret (61 *På tre!*, 32c *På sex!*). Läsningen behöver variation |
| 49 till 53 | ordet efter klockslaget | sju rader (49, 50, 51, 51b, 51c, 52, 53) med två meningar var. Märket studsar på ordet, se steg 4. Kort paus efter siffran |
| 10, 16, 24, 63, 72, 35, 44 | början av repliken | klistermärket slås upp 0,1 s efter att Malin börjar. Första ordet ska komma direkt, utan suck eller andetag före |
| 04, 15, 26, 34 | frågan | gisspausen börjar när filen tar slut. Ingen lång svans, och tydlig frågeton |
| 05, 27 | *En klocka!*, *En morot!* | svaret på gissningen, hela ordet ska höras |
| 02 | *Schh …* | mjukt och kort. *Kaninen sover* ska vara vanlig röst, inte viskad |
| 06 | *tick, tack* | två korta ord, inte utdragna och inte som ett ljud |
| 18 | *Oj!* | kort och glatt förvånat, inte rädd. Lätt att klippa fel |
| 30, 41 | *Mums!*, *Åh* | korta, inte utdragna |
| 42 | *Vad sa du, kaninen?* | en fråga till kaninen, med hörbar paus före *Ska du sova nu?* |
| 54 | *Hej då, kaninen. Vi ses!* | varmt och med vanlig röst, inte viskat |

**Troligast att behöva tas om:**

1. **Tagning 4, slutet (43 till 47):** kvällsrader blir lätt för svaga. I 109 blev två sådana nästan viskade (*"Älgen är trött."* och *"Sover."*) och fick göras om.
2. **Tagning 5 (53 och 54):** samma sak, och *Sova.* är ett ensamt ord sist.
3. **Tagning 1, rad 02:** *Schh* kan dra med sig viskning till resten av raden.
4. **Tagning 2, rad 18:** *Oj!* är filmens kortaste replik. Den kan hamna i grannens fil.

## Tider ur filmen

Mätt 2026-12-25 ur den ombyggda filmen **utan röst**, med varje replik uppskattad till 0,35 s + 0,075 s per tecken. Filmen är 348,5 s (5:49); raderna 48–54 är mätta om efter det nya dagsarket (feedbacken 2026-12-25 kl. 13), övriga tider är oförändrade. Musiken: `musiken är 252.6 s: börjar om vid 4:10.6 med 2 s övertoning`.

- **Malin börjar / slutar:** när repliken ligger i filmen. Tiderna flyttar sig när de riktiga filerna är inne, för varje rad väntar in sin replik.
- **Ryms utan väntan:** så lång får repliken vara innan raden blir längre och allt efter den flyttas. Är Malins fil längre än så växer filmen med skillnaden. Står det 0,0 s styr repliken radens längd helt.
- Kommandot i steg 7 skriver tabellen på nytt med de mätta längderna.

| Rad | Malin börjar | slutar | längd | ryms utan väntan | Replik |
|---|---|---|---|---|---|
| `01-titta-en-kanin` | 0:05.2 | 0:06.7 | 1.5 s (uppskattad) | 0.0 s | Titta! En kanin. |
| `02-kaninen-sover` | 0:08.6 | 0:10.6 | 1.9 s (uppskattad) | 0.0 s | Schh … Kaninen sover. |
| `03-var-ar-klockan` | 0:12.6 | 0:14.3 | 1.8 s (uppskattad) | 0.0 s | Men var är klockan? |
| `04-kritan-ritar` | 0:16.1 | 0:18.9 | 2.8 s (uppskattad) | 3.6 s | Kritan ritar något. Vad blir det? |
| `05-en-klocka` | 0:23.1 | 0:24.2 | 1.1 s (uppskattad) | 1.0 s | En klocka! |
| `06-tick-tack` | 0:26.0 | 0:28.3 | 2.2 s (uppskattad) | 0.1 s | Klockan säger tick, tack. |
| `06b-tva-visare` | 0:29.3 | 0:31.3 | 2.1 s (uppskattad) | 0.0 s | Klockan har två visare. |
| `06c-lilla-visaren` | 0:32.5 | 0:34.2 | 1.7 s (uppskattad) | 0.0 s | Den lilla visaren. |
| `06d-stora-visaren` | 0:35.5 | 0:37.5 | 2.0 s (uppskattad) | 0.0 s | Och den stora visaren. |
| `07b-lilla-pa-sju` | 0:40.5 | 0:42.9 | 2.4 s (uppskattad) | 0.0 s | Lilla visaren pekar på sju. |
| `07c-stora-rakt-upp` | 0:43.9 | 0:46.4 | 2.5 s (uppskattad) | 0.0 s | Stora visaren pekar rakt upp. |
| `08-klockan-ar-sju` | 0:47.3 | 0:49.0 | 1.7 s (uppskattad) | 0.0 s | Då är klockan sju. |
| `09-dags-att-vakna` | 0:52.4 | 0:53.9 | 1.5 s (uppskattad) | 0.1 s | Dags att vakna! |
| `10-god-morgon` | 0:58.5 | 1:00.4 | 1.9 s (uppskattad) | 0.1 s | God morgon, kaninen! |
| `11-sovit-gott` | 1:02.0 | 1:03.7 | 1.7 s (uppskattad) | 0.0 s | Har du sovit gott? |
| `12-vad-harligt` | 1:07.3 | 1:08.6 | 1.2 s (uppskattad) | 0.4 s | Vad härligt! |
| `13b-lilla-pa-tio` | 1:12.5 | 1:14.8 | 2.4 s (uppskattad) | 0.0 s | Lilla visaren pekar på tio. |
| `14-klockan-ar-tio` | 1:15.8 | 1:17.2 | 1.5 s (uppskattad) | 0.0 s | Klockan är tio. |
| `15-vad-ska-kaninen-gora-1` | 1:24.9 | 1:27.1 | 2.2 s (uppskattad) | 0.4 s | Vad ska kaninen göra nu? |
| `16-leka` | 1:31.5 | 1:33.3 | 1.8 s (uppskattad) | 0.0 s | Leka! Dags att leka. |
| `17-bygger-ett-torn` | 1:36.5 | 1:38.7 | 2.2 s (uppskattad) | 2.4 s | Kaninen bygger ett torn. |
| `18-oj` | 1:43.6 | 1:44.2 | 0.6 s (uppskattad) | 0.6 s | Oj! |
| `19-tornet-star-kvar` | 1:45.1 | 1:48.0 | 3.0 s (uppskattad) | 0.4 s | Tornet står kvar. Vilket högt torn! |
| `20b-bada-rakt-upp` | 1:52.6 | 1:55.3 | 2.7 s (uppskattad) | 0.0 s | Nu pekar båda visarna rakt upp. |
| `21-klockan-ar-tolv` | 1:56.2 | 1:57.8 | 1.5 s (uppskattad) | 0.0 s | Klockan är tolv. |
| `23-kurrar-i-magen` | 2:02.1 | 2:04.1 | 2.1 s (uppskattad) | 0.4 s | Oj! Det kurrar i magen. |
| `24-dags-att-ata` | 2:09.1 | 2:10.4 | 1.3 s (uppskattad) | 0.0 s | Dags att äta! |
| `25-tallriken-ar-tom` | 2:13.3 | 2:15.2 | 1.9 s (uppskattad) | 0.2 s | Men tallriken är tom. |
| `26-titta-kritan` | 2:16.7 | 2:19.2 | 2.4 s (uppskattad) | 0.0 s | Titta, kritan! Vad blir det? |
| `27-en-morot` | 2:22.9 | 2:23.9 | 1.0 s (uppskattad) | 0.0 s | En morot! |
| `28-varsagod` | 2:25.8 | 2:27.5 | 1.7 s (uppskattad) | 0.5 s | Varsågod, kaninen. |
| `29-tack-kritan` | 2:29.1 | 2:30.4 | 1.3 s (uppskattad) | 0.0 s | Tack, kritan! |
| `30-mums` | 2:34.4 | 2:36.8 | 2.4 s (uppskattad) | 4.7 s | Mums! Kaninen äter moroten. |
| `31-kaninen-ar-matt` | 2:41.1 | 2:42.9 | 1.8 s (uppskattad) | 0.9 s | Nu är kaninen mätt. |
| `60-var-pekar-lilla-1` | 2:46.6 | 2:49.0 | 2.4 s (uppskattad) | 0.0 s | Var pekar lilla visaren nu? |
| `61-pa-tre` | 2:51.8 | 2:52.7 | 0.9 s (uppskattad) | 0.0 s | På tre! |
| `62-klockan-ar-tre` | 2:53.8 | 2:55.2 | 1.5 s (uppskattad) | 0.0 s | Klockan är tre. |
| `63-dags-att-dricka` | 3:02.3 | 3:03.8 | 1.6 s (uppskattad) | 0.0 s | Dags att dricka! |
| `64-dricker-valling` | 3:06.9 | 3:09.1 | 2.2 s (uppskattad) | 1.3 s | Kaninen dricker välling. |
| `65-vad-gott` | 3:11.8 | 3:13.1 | 1.3 s (uppskattad) | 1.4 s | Mm, vad gott! |
| `70-lilla-pa-fem` | 3:16.7 | 3:19.1 | 2.4 s (uppskattad) | 0.0 s | Lilla visaren pekar på fem. |
| `71-klockan-ar-fem` | 3:20.0 | 3:21.5 | 1.5 s (uppskattad) | 0.0 s | Klockan är fem. |
| `72-dags-att-bada` | 3:29.9 | 3:31.3 | 1.4 s (uppskattad) | 0.0 s | Dags att bada! |
| `73-plaskar` | 3:33.7 | 3:36.5 | 2.8 s (uppskattad) | 4.3 s | Plask! Kaninen plaskar med ankan. |
| `74-kaninen-ar-ren` | 3:41.5 | 3:43.2 | 1.7 s (uppskattad) | 0.0 s | Nu är kaninen ren. |
| `32b-var-pekar-lilla-2` | 3:46.9 | 3:49.3 | 2.4 s (uppskattad) | 0.0 s | Var pekar lilla visaren nu? |
| `32c-pa-sex` | 3:52.1 | 3:52.9 | 0.9 s (uppskattad) | 0.0 s | På sex! |
| `33-klockan-ar-sex` | 3:54.0 | 3:55.5 | 1.5 s (uppskattad) | 0.0 s | Klockan är sex. |
| `34-vad-ska-kaninen-gora-2` | 4:04.4 | 4:06.6 | 2.2 s (uppskattad) | 0.0 s | Vad ska kaninen göra nu? |
| `35-borsta-tanderna` | 4:09.9 | 4:13.4 | 3.5 s (uppskattad) | 0.0 s | Borsta tänderna! Dags att borsta tänderna. |
| `36-kaninen-borstar` | 4:15.5 | 4:17.7 | 2.2 s (uppskattad) | 1.4 s | Kaninen borstar tänderna. |
| `37-rena-tander` | 4:20.6 | 4:22.1 | 1.5 s (uppskattad) | 0.0 s | Så rena tänder! |
| `38b-lilla-pa-sju-igen` | 4:25.8 | 4:28.5 | 2.8 s (uppskattad) | 0.0 s | Lilla visaren pekar på sju igen. |
| `39-klockan-ar-sju-igen` | 4:29.4 | 4:31.3 | 1.9 s (uppskattad) | 0.6 s | Klockan är sju igen. |
| `40-hela-varvet` | 4:32.4 | 4:35.7 | 3.4 s (uppskattad) | 3.7 s | Lilla visaren har gått hela varvet runt. |
| `41-vilken-fin-dag` | 4:40.1 | 4:41.9 | 1.8 s (uppskattad) | 0.2 s | Åh, vilken fin dag! |
| `42-ska-du-sova` | 4:44.5 | 4:47.4 | 3.0 s (uppskattad) | 0.5 s | Vad sa du, kaninen? Ska du sova nu? |
| `43-ja-vad-skont` | 4:48.9 | 4:50.3 | 1.4 s (uppskattad) | 1.4 s | Ja, vad skönt! |
| `44-da-sager-vi-god-natt` | 4:56.9 | 4:58.9 | 1.9 s (uppskattad) | 0.4 s | Då säger vi god natt. |
| `45-god-natt-klockan` | 5:02.0 | 5:03.7 | 1.7 s (uppskattad) | 0.0 s | God natt, klockan! |
| `46-god-natt-manen` | 5:05.3 | 5:06.8 | 1.6 s (uppskattad) | 0.0 s | God natt, månen! |
| `47-god-natt-kaninen` | 5:09.8 | 5:11.5 | 1.7 s (uppskattad) | 1.7 s | God natt, kaninen. |
| `48-en-gang-till` | 5:13.9 | 5:15.2 | 1.3 s (uppskattad) | 0.0 s | En gång till! |
| `49-sju-vakna` | 5:16.6 | 5:18.4 | 1.8 s (uppskattad) | 0.0 s | Klockan sju. Vakna! |
| `50-tio-leka` | 5:20.3 | 5:22.0 | 1.7 s (uppskattad) | 0.0 s | Klockan tio. Leka! |
| `51-tolv-ata` | 5:23.9 | 5:25.6 | 1.7 s (uppskattad) | 0.0 s | Klockan tolv. Äta! |
| `51b-tre-dricka` | 5:27.5 | 5:29.4 | 1.9 s (uppskattad) | 0.0 s | Klockan tre. Dricka! |
| `51c-fem-bada` | 5:31.3 | 5:33.0 | 1.7 s (uppskattad) | 0.0 s | Klockan fem. Bada! |
| `52-sex-borsta` | 5:34.9 | 5:37.4 | 2.5 s (uppskattad) | 0.0 s | Klockan sex. Borsta tänderna! |
| `53-sju-sova` | 5:39.3 | 5:41.0 | 1.7 s (uppskattad) | 0.0 s | Klockan sju. Sova. |
| `54-hej-da` | 5:44.4 | 5:46.5 | 2.1 s (uppskattad) | 0.0 s | Hej då, kaninen. Vi ses! |

Rad 49 till 53 (dagsarket, sju rader) har två meningar var. Bilden gissar när den andra meningens ord sägs ur andelen tecken, så lyssna där (se *Lyssna extra på*).

## Val, inte sett av Sanna

1. **Fem tagningar** i stället för en enda som i 109. En omtagning kostar då 262 till 556 tecken i stället för 2 181, och skarvarna ligger där ingen pratar. Risken är att tonen skiljer lite mellan tagningarna.
2. ~~Taket 3 300 tecken~~ Godkänt av Sanna 2026-12-25 (*"Approve 3,300"*), utöver de 45 000.
3. **Ordningen den 28 december:** 114 efter omtagningarna i spår B, för den är kort. Översättningarnas listor är inte ändrade.
4. **Enstaka omtagning bara för rad 01, 05, 10, 15, 16, 18, 20b, 23, 24, 30, 31, 34, 41, 44, 63, 72 och 74.** Allt annat tas om som hel tagning.
5. **Gränserna i steg 4** (4 dB, 1,4 och 0,55 gånger väntad längd, 0,2 s) är mina, provade på Malins filer i 109.
6. **`rost.txt` är inte ändrad i den här genomgången.** Alla 71 rader har en tagg av samma slag som förut (`warm`, `curious`, `happy`, `playful`, `surprised`). Raderna 02, 47 och 54 har `[warm]` i stället för `[quietly]` sedan natten till 25 december (står i `manus.md`).
7. **Delningen är provad med datorns egen svenska röst**, inte med Malin, och bara för de gamla 48 raderna: alla 48 filer fick rätt ord. Den är **inte körd igen för de 71**. Själva inspelningen är inte provkörd, den drar krediter.
8. **Röstens väg in i filmen är provad** (2026-12-25, före ombyggnaden) med två filer från datorns röst på rad 01 och 02: filmen mätte dem, flyttade raderna efter längderna, la rösten där repliken ska börja (ca 17 dB över musiken) och slog av textremsan. Provfilerna är borttagna. Styrkan 2,5 är inte lyssnad på med Malins röst.
