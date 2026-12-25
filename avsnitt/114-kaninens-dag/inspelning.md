# Inspelning av 114 Kaninens dag (28 december)

Filmen är byggd och saknar bara rösten (klockan, rörelserna och förhandsvisningen väntar fortfarande på Sanna under *Att granska*). Den här dagen spelar vi in Malin, delar tagningarna i 48 filer och renderar. Ingen kod ändras: filmen läser röstfilerna själv och mäter hur långa de är.

ElevenLabs har inga krediter förrän **28 december ca 16.07**. Manuset är godkänt (Sanna 2026-12-24, *"Approve the script"*). Planen är skriven natten till 2026-12-25 och **inte sedd av Sanna**, se *Val* sist.

**Innan du börjar:** de 1 446 tecknen står inte i budgeten i `produktion/youtube/inspelning-2026-12-28/README.md`. Där är 43 400 av 45 000 redan planerade med 098 på polska, och nattens fyra rader till 068 på polska (135 tecken) kommer till. Då räcker det precis till 114, men inte till någon omtagning. Taket sattes dessutom för översättningarna. Sanna behöver säga ja till tecknen för 114, och kontots kvot ska kontrolleras i ElevenLabs före första tagningen.

## Röst och inställningar

| | |
|---|---|
| Röst | Malin, `zyfJspwEDo0sxPeFmtsn` |
| Modell | Eleven v4 (`eleven_v4`), språk svenska (`sv`) |
| Inställningar | stability 0,5, similarity 0,75 |
| Hastighet | orörd. Malin saktas aldrig ner och snabbas aldrig upp |

`verktyg/eleven-tagning.py` har de här värdena som standard för svenska.

## Tagningarna

Fyra hela tagningar. Skarvarna ligger där visaren glider utan tal, och mellan *god natt* och dagsarket. En tom rad mellan replikerna ger pausen som delningen klipper i.

| Tagning | Rader | Repliker | Tecken | Innehåll |
|---|---|---|---|---|
| 1 · Morgonen | 01 till 12 | 11 | 316 | från *"Titta! En kanin."* till *"Vad härligt!"* |
| 2 · Dagen | 14 till 31 | 16 | 477 | klockan tio och tolv, tornet och moroten |
| 3 · Kvällen | 33 till 47 | 14 | 449 | klockan sex och sju, till *"God natt, kaninen."* |
| 4 · Dagsarket och hej då | 48 till 54 | 7 | 204 | fem klockslag i rad och *"Vi ses!"* |
| **Summa** | | **48** | **1 446** | taggar och radbrytningar är med |

Räkna med **högst 2 400 tecken** i allt: 1 446 och en omtagning av tagning 2 och 3 (926). Räcker det inte: sluta och fråga Sanna.

Texterna nedan är ordagrant det som skriptet skickar. De går också att klistra in i ElevenLabs för hand.

### Tagning 1 · Morgonen (11 repliker, 316 tecken)

```text
[warm] Titta! En kanin.

[warm] Schh … Kaninen sover.

[curious] Men var är klockan?

[curious] Kritan ritar något. Vad blir det?

[happy] En klocka!

[playful] Klockan säger tick, tack.

[warm] Klockan är sju.

[happy] Dags att vakna!

[happy] God morgon, kaninen!

[curious] Har du sovit gott?

[warm] Vad härligt!
```

### Tagning 2 · Dagen (16 repliker, 477 tecken)

```text
[warm] Klockan är tio.

[curious] Vad ska kaninen göra nu?

[happy] Leka! Dags att leka.

[warm] Kaninen bygger ett torn.

[surprised] Oj!

[happy] Tornet står kvar. Vilket högt torn!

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

### Tagning 3 · Kvällen (14 repliker, 449 tecken)

```text
[warm] Klockan är sex.

[curious] Vad ska kaninen göra nu?

[happy] Borsta tänderna! Dags att borsta tänderna.

[warm] Kaninen borstar tänderna.

[happy] Så rena tänder!

[warm] Klockan är sju igen.

[warm] Visaren har gått hela varvet runt.

[happy] Åh, vilken fin dag!

[curious] Vad sa du, kaninen? Ska du sova nu?

[warm] Ja, vad skönt!

[warm] Då säger vi god natt.

[warm] God natt, klockan!

[warm] God natt, månen!

[warm] God natt, kaninen.
```

### Tagning 4 · Dagsarket och hej då (7 repliker, 204 tecken)

```text
[happy] En gång till!

[happy] Klockan sju. Vakna!

[happy] Klockan tio. Leka!

[happy] Klockan tolv. Äta!

[warm] Klockan sex. Borsta tänderna!

[warm] Klockan sju. Sova.

[warm] Hej då, kaninen. Vi ses!
```

## Filerna

- Hela tagningar: `produktion/ljud-original/roster/kaninens-dag/tagning-1.mp3` till `tagning-4.mp3`, med listan `tagning-N.txt` bredvid.
- Färdiga repliker: `assets/ljud/roster/kaninens-dag/<id>.m4a`, en per rad i `rost.txt`. Namnen måste stämma exakt. En fil som saknas stoppar inte filmen, då räknar den med en uppskattad längd och raden blir tyst.

```text
01-titta-en-kanin.m4a
02-kaninen-sover.m4a
03-var-ar-klockan.m4a
04-kritan-ritar.m4a
05-en-klocka.m4a
06-tick-tack.m4a
08-klockan-ar-sju.m4a
09-dags-att-vakna.m4a
10-god-morgon.m4a
11-sovit-gott.m4a
12-vad-harligt.m4a
14-klockan-ar-tio.m4a
15-vad-ska-kaninen-gora-1.m4a
16-leka.m4a
17-bygger-ett-torn.m4a
18-oj.m4a
19-tornet-star-kvar.m4a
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
33-klockan-ar-sex.m4a
34-vad-ska-kaninen-gora-2.m4a
35-borsta-tanderna.m4a
36-kaninen-borstar.m4a
37-rena-tander.m4a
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
52-sex-borsta.m4a
53-sju-sova.m4a
54-hej-da.m4a
```

## Stegen

Kör allt från repots rot, i ordning. Steg 1 och 2 går att köra om: de hoppar över det som redan finns.

### 1. Spela in (drar krediter)

```bash
O=produktion/ljud-original/roster/kaninens-dag; mkdir -p $O
for x in "1 1,11" "2 12,27" "3 28,41" "4 42,48"; do k=${x% *}
 sed -n "${x#* }p" avsnitt/114-kaninens-dag/rost.txt > $O/tagning-$k.txt
 [ -s $O/tagning-$k.mp3 ] || python3 verktyg/eleven-tagning.py $O/tagning-$k.txt $O/tagning-$k.mp3 --sprak sv
done
```

Skriptet ska skriva 316, 477, 449 och 204 tecken.

### 2. Dela och lägg på −3 dBFS

```bash
bash verktyg/rendera-plats.sh bash -c '
O=produktion/ljud-original/roster/kaninens-dag; U=assets/ljud/roster/kaninens-dag
for k in 1 2 3 4; do n=$(head -1 $O/tagning-$k.txt | cut -d" " -f1)
 [ -s $O/tagning-$k.mp3 ] || { echo "tagning $k saknas"; continue; }
 [ -s $U/$n.m4a ] || python3 verktyg/dela-tagning.py $O/tagning-$k.mp3 $O/tagning-$k.txt $U
done
for f in $U/*.m4a; do D=$(ffmpeg -hide_banner -nostdin -i "$f" -af volumedetect -f null - 2>&1 | sed -n "s/.*max_volume: \(.*\) dB/\1/p")
 awk "BEGIN{d=$D+3; exit !(d>0.3||d<-0.3)}" || continue
 ffmpeg -nostdin -v error -y -i "$f" -af "volume=$(awk "BEGIN{print -3-($D)}")dB" -c:a aac -b:a 160k "$f.tmp.m4a" && mv "$f.tmp.m4a" "$f"
done
echo "$(ls $U/*.m4a | wc -l) filer av 48"'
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
- **FLYTTA** (rad 49 till 53): filmen räknar ut när *Vakna!*, *Leka!* och de andra orden sägs, och märket studsar då. Skiljer det mer än 0,2 s: lyssna först, för mätningen kan ta fel paus. Stämmer den: spela in tagning 4 igen, eller be den som har koden att sätta ordtiden i `ark_ord` i `film.rs`.

### 5. Lyssna

En fil med alla 48 repliker i ordning, 0,8 s paus emellan:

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

Undantaget är rad 18, 24 och 44. De har minst fyra sekunder utan tal före sig, så där får en enstaka rad göras om:

```bash
python3 verktyg/eleven-repliker.py avsnitt/114-kaninens-dag/rost.txt produktion/ljud-original/roster/kaninens-dag/omtag-1 --sprak sv --bara 18
```

`--sprak sv` måste vara med, annars läser den engelska rösten. Lyssna, flytta den gamla filen till `ersatta/` och kopiera in den nya med samma namn.

### 7. Tiderna och renderingen

Ingen kod ändras. Skriv ut tabellen med tider och kapitel:

```bash
(cd avsnitt/114-kaninens-dag/fframes && bash ../../../verktyg/rendera-plats.sh cargo test --release -- --nocapture tider)
```

Den ska säga `48 av 48 röstfiler finns`. **Filmen får vara högst 252 s:** musiken är 252,6 s och loopas inte. Utan röst är filmen 245,5 s, så marginalen är sju sekunder (testet skriver den: `musiken är … räcker, … s över`). Blir den längre: säg till innan renderingen.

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
| 08, 14, 21, 33, 39 | *sju*, *tio*, *tolv*, *sex*, *sju igen* | klockslagen är filmens kärna. Siffran ska höras klart, och de fem raderna ska låta som samma ramsa fast de ligger i tre tagningar |
| 49 till 53 | ordet efter klockslaget | märket studsar på ordet, se steg 4. Kort paus efter siffran |
| 10, 16, 24, 35, 44 | början av repliken | klistermärket slås upp 0,1 s efter att Malin börjar. Första ordet ska komma direkt, utan suck eller andetag före |
| 04, 15, 26, 34 | frågan | gisspausen börjar när filen tar slut. Ingen lång svans, och tydlig frågeton |
| 05, 27 | *En klocka!*, *En morot!* | svaret på gissningen, hela ordet ska höras |
| 02 | *Schh …* | mjukt och kort. *Kaninen sover* ska vara vanlig röst, inte viskad |
| 06 | *tick, tack* | två korta ord, inte utdragna och inte som ett ljud |
| 18 | *Oj!* | kort och glatt förvånat, inte rädd. Lätt att klippa fel |
| 30, 41 | *Mums!*, *Åh* | korta, inte utdragna |
| 42 | *Vad sa du, kaninen?* | en fråga till kaninen, med hörbar paus före *Ska du sova nu?* |
| 54 | *Hej då, kaninen. Vi ses!* | varmt och med vanlig röst, inte viskat |

**Troligast att behöva tas om:**

1. **Tagning 3, slutet (43 till 47):** kvällsrader blir lätt för svaga. I 109 blev två sådana nästan viskade (*"Älgen är trött."* och *"Sover."*) och fick göras om.
2. **Tagning 4 (53 och 54):** samma sak, och *Sova.* är ett ensamt ord sist.
3. **Tagning 1, rad 02:** *Schh* kan dra med sig viskning till resten av raden.
4. **Tagning 2, rad 18:** *Oj!* är filmens kortaste replik. Den kan hamna i grannens fil.

## Tider ur filmen

Mätt 2026-12-25 ur filmen **utan röst** (efter nattens rättningar), med varje replik uppskattad till 0,35 s + 0,075 s per tecken. Filmen är 245,5 s och musiken 252,6 s, alltså 7,1 s över.

- **Malin börjar / slutar:** när repliken ligger i filmen. Tiderna flyttar sig när de riktiga filerna är inne, för varje rad väntar in sin replik.
- **Ryms utan väntan:** så lång får repliken vara innan raden blir längre och allt efter den flyttas. Är Malins fil längre än så växer filmen med skillnaden. Står det 0,0 s styr repliken radens längd helt.
- Marginalen mot musiken är 7,1 s för hela filmen. Kommandot i steg 7 skriver tabellen på nytt med de mätta längderna, och raden `musiken är … räcker` ska stå kvar.

| Rad | Malin börjar | slutar | längd | ryms utan väntan | Replik |
|---|---|---|---|---|---|
| `01-titta-en-kanin` | 0:05.2 | 0:06.7 | 1.5 s (uppskattad) | 0.0 s | Titta! En kanin. |
| `02-kaninen-sover` | 0:08.6 | 0:10.6 | 1.9 s (uppskattad) | 0.0 s | Schh … Kaninen sover. |
| `03-var-ar-klockan` | 0:12.6 | 0:14.3 | 1.8 s (uppskattad) | 0.0 s | Men var är klockan? |
| `04-kritan-ritar` | 0:16.1 | 0:18.9 | 2.8 s (uppskattad) | 3.6 s | Kritan ritar något. Vad blir det? |
| `05-en-klocka` | 0:23.1 | 0:24.2 | 1.1 s (uppskattad) | 1.0 s | En klocka! |
| `06-tick-tack` | 0:26.0 | 0:28.3 | 2.2 s (uppskattad) | 0.1 s | Klockan säger tick, tack. |
| `08-klockan-ar-sju` | 0:31.1 | 0:32.5 | 1.5 s (uppskattad) | 0.0 s | Klockan är sju. |
| `09-dags-att-vakna` | 0:35.8 | 0:37.3 | 1.5 s (uppskattad) | 0.1 s | Dags att vakna! |
| `10-god-morgon` | 0:41.9 | 0:43.8 | 1.9 s (uppskattad) | 0.1 s | God morgon, kaninen! |
| `11-sovit-gott` | 0:45.4 | 0:47.1 | 1.7 s (uppskattad) | 0.0 s | Har du sovit gott? |
| `12-vad-harligt` | 0:50.7 | 0:52.0 | 1.2 s (uppskattad) | 0.4 s | Vad härligt! |
| `14-klockan-ar-tio` | 0:55.9 | 0:57.3 | 1.5 s (uppskattad) | 0.0 s | Klockan är tio. |
| `15-vad-ska-kaninen-gora-1` | 1:05.0 | 1:07.1 | 2.2 s (uppskattad) | 0.4 s | Vad ska kaninen göra nu? |
| `16-leka` | 1:11.5 | 1:13.4 | 1.8 s (uppskattad) | 0.0 s | Leka! Dags att leka. |
| `17-bygger-ett-torn` | 1:16.6 | 1:18.7 | 2.2 s (uppskattad) | 2.4 s | Kaninen bygger ett torn. |
| `18-oj` | 1:23.6 | 1:24.2 | 0.6 s (uppskattad) | 0.6 s | Oj! |
| `19-tornet-star-kvar` | 1:25.1 | 1:28.1 | 3.0 s (uppskattad) | 0.4 s | Tornet står kvar. Vilket högt torn! |
| `21-klockan-ar-tolv` | 1:32.7 | 1:34.2 | 1.5 s (uppskattad) | 0.0 s | Klockan är tolv. |
| `23-kurrar-i-magen` | 1:38.4 | 1:40.5 | 2.1 s (uppskattad) | 0.4 s | Oj! Det kurrar i magen. |
| `24-dags-att-ata` | 1:45.4 | 1:46.8 | 1.3 s (uppskattad) | 0.0 s | Dags att äta! |
| `25-tallriken-ar-tom` | 1:49.7 | 1:51.6 | 1.9 s (uppskattad) | 0.2 s | Men tallriken är tom. |
| `26-titta-kritan` | 1:53.1 | 1:55.5 | 2.5 s (uppskattad) | 0.0 s | Titta, kritan! Vad blir det? |
| `27-en-morot` | 1:59.2 | 2:00.3 | 1.0 s (uppskattad) | 0.0 s | En morot! |
| `28-varsagod` | 2:02.2 | 2:03.9 | 1.7 s (uppskattad) | 0.5 s | Varsågod, kaninen. |
| `29-tack-kritan` | 2:05.5 | 2:06.8 | 1.3 s (uppskattad) | 0.0 s | Tack, kritan! |
| `30-mums` | 2:10.8 | 2:13.2 | 2.4 s (uppskattad) | 4.7 s | Mums! Kaninen äter moroten. |
| `31-kaninen-ar-matt` | 2:17.4 | 2:19.2 | 1.8 s (uppskattad) | 0.9 s | Nu är kaninen mätt. |
| `33-klockan-ar-sex` | 2:24.6 | 2:26.1 | 1.5 s (uppskattad) | 0.0 s | Klockan är sex. |
| `34-vad-ska-kaninen-gora-2` | 2:34.9 | 2:37.1 | 2.2 s (uppskattad) | 0.0 s | Vad ska kaninen göra nu? |
| `35-borsta-tanderna` | 2:40.4 | 2:43.9 | 3.5 s (uppskattad) | 0.0 s | Borsta tänderna! Dags att borsta tänderna. |
| `36-kaninen-borstar` | 2:46.0 | 2:48.2 | 2.2 s (uppskattad) | 1.4 s | Kaninen borstar tänderna. |
| `37-rena-tander` | 2:51.1 | 2:52.6 | 1.5 s (uppskattad) | 0.0 s | Så rena tänder! |
| `39-klockan-ar-sju-igen` | 2:56.3 | 2:58.1 | 1.8 s (uppskattad) | 0.8 s | Klockan är sju igen. |
| `40-hela-varvet` | 2:59.2 | 3:02.1 | 2.9 s (uppskattad) | 3.1 s | Visaren har gått hela varvet runt. |
| `41-vilken-fin-dag` | 3:06.3 | 3:08.1 | 1.8 s (uppskattad) | 0.2 s | Åh, vilken fin dag! |
| `42-ska-du-sova` | 3:10.7 | 3:13.7 | 3.0 s (uppskattad) | 0.5 s | Vad sa du, kaninen? Ska du sova nu? |
| `43-ja-vad-skont` | 3:15.2 | 3:16.6 | 1.4 s (uppskattad) | 3.7 s | Ja, vad skönt! |
| `44-da-sager-vi-god-natt` | 3:25.5 | 3:27.4 | 1.9 s (uppskattad) | 0.4 s | Då säger vi god natt. |
| `45-god-natt-klockan` | 3:30.5 | 3:32.2 | 1.7 s (uppskattad) | 0.0 s | God natt, klockan! |
| `46-god-natt-manen` | 3:33.8 | 3:35.3 | 1.6 s (uppskattad) | 0.0 s | God natt, månen! |
| `47-god-natt-kaninen` | 3:38.3 | 3:40.0 | 1.7 s (uppskattad) | 1.7 s | God natt, kaninen. |
| `48-en-gang-till` | 3:43.4 | 3:44.8 | 1.3 s (uppskattad) | 0.0 s | En gång till! |
| `49-sju-vakna` | 3:45.6 | 3:47.3 | 1.8 s (uppskattad) | 0.0 s | Klockan sju. Vakna! |
| `50-tio-leka` | 3:48.2 | 3:49.9 | 1.7 s (uppskattad) | 0.0 s | Klockan tio. Leka! |
| `51-tolv-ata` | 3:50.8 | 3:52.5 | 1.7 s (uppskattad) | 0.0 s | Klockan tolv. Äta! |
| `52-sex-borsta` | 3:53.4 | 3:56.0 | 2.5 s (uppskattad) | 0.0 s | Klockan sex. Borsta tänderna! |
| `53-sju-sova` | 3:56.9 | 3:58.6 | 1.7 s (uppskattad) | 0.0 s | Klockan sju. Sova. |
| `54-hej-da` | 4:01.4 | 4:03.5 | 2.2 s (uppskattad) | 0.0 s | Hej då, kaninen. Vi ses! |

Rad 49 till 53 (dagsarket) har två meningar var. Bilden gissar när den andra meningens ord sägs ur andelen tecken, så lyssna där (se *Lyssna extra på*).

## Val, inte sett av Sanna

1. **Fyra tagningar** i stället för en enda som i 109. En omtagning kostar då 204 till 477 tecken i stället för 1 452, och skarvarna ligger där ingen pratar. Risken är att tonen skiljer lite mellan tagningarna.
2. **Taket 2 400 tecken** är mitt förslag. Sanna har inte godkänt någon kostnad för 114.
3. **Ordningen den 28 december:** 114 efter omtagningarna i spår B, för den är kort. Översättningarnas listor är inte ändrade.
4. **Enstaka omtagning bara för rad 18, 24 och 44.** Allt annat tas om som hel tagning.
5. **Gränserna i steg 4** (4 dB, 1,4 och 0,55 gånger väntad längd, 0,2 s) är mina, provade på Malins filer i 109.
6. **`rost.txt` är inte ändrad i den här genomgången.** Alla 48 rader har en tillåten tagg och samma ord som `film.rs` och `manus.md`. Tidigare i natt byttes taggen på rad 02, 47 och 54 från `[quietly]` till `[warm]` (står i `manus.md`).
7. **Delningen är provad med datorns egen svenska röst**, inte med Malin: alla 48 filer fick rätt ord. Själva inspelningen är inte provkörd, den drar krediter.
8. **Röstens väg in i filmen är provad** (2026-12-25) med två filer från datorns röst på rad 01 och 02: filmen mätte dem, flyttade raderna efter längderna, la rösten där repliken ska börja (ca 17 dB över musiken) och slog av textremsan. Provfilerna är borttagna. Styrkan 2,5 är inte lyssnad på med Malins röst.
