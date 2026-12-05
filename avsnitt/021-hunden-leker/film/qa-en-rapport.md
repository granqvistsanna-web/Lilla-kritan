# QA – avsnitt-021-en.mp4 (Play Time with the Puppy, engelska)

Granskat 2026-12-06. Filmen är oförändrad. Ett kapitel i `en/youtube.md` flyttades.

**Ladda upp på nytt: nej.** Videon är offentlig (https://youtu.be/v_jkmKM5HFw) och har rätt fil. **Byt beskrivningen i Studio:** kapitlet "Uh-oh! Where did the ball go?" ska stå på 1:52, inte 1:47.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 1:47 → 1:52 | Kapitlet "Uh-oh! Where did the ball go?" låg 6 s för tidigt, mitt i "Roll, roll… there! Behind the playhouse." Repliken börjar 1:52,9 (whisper på ett utklipp, `rader.mjs` säger 1:53,4). | **fixat** i `en/youtube.md` (beskrivningen i Studio behöver bytas) |
| – | qa-film flaggar "boil kod: 5/zoom > 2,5" i `scener/lekplatsen/index.html`. `#boil` har en fast skala 5, inte 2,5 delat med zoomen. Filmens mätning är ren (median 0,0 px/s, gräns 4,0), så det syns inte. Scenen delas med den svenska filmen, och båda är offentliga, så jag renderar inte om. Rätta när scenen renderas om nästa gång. | notering |
| – | "Play Time" i titeln och på miniatyren, men "Playtime" i rösten (3:36). På amerikansk engelska skrivs det i ett ord. Miniatyren ligger i `verktyg/miniatyr.html` (utanför avsnittsmappen). Videon är redan offentlig, så att byta titel nu är Sannas val. | notering |
| 3:27 | Kapitlet "Playtime! Jump, jump!" börjar på hoppet ner från stegen, 9 s före "Playtime!". Det kan inte flyttas, eftersom nästa kapitel (3:42) då skulle bli kortare än 10 s. | ok |

## 1. qa-film.sh

- Längd 242,8 s (4:03), I −14,3 LUFS, true peak −1,9 dBFS.
- svart: 3:55,0–3:56,2 (före prenumerera-kortet) och 4:02,1–4:02,8 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång och röst tvärt vid klipp (4 klipp): tomma.
- boil kod: se tabellen. boil film: tom (median 0,0 px/s).
- krita kod: "egen krita" i introt och scenen. Det är väntat, eftersom avsnittet är äldre än 052.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla repliker som raderna använder finns, i rätt ordning och med rätt text: 01–08, 10–21, stege-1–8, 24–26.
- Whisper fastnade i en loop 1:31–2:15 på hela filmen. Jag gjorde om 1:35–2:15 på ett utklipp, och där finns alla fyra replikerna, en gång var.
- Inga svenska ord: valpens hej och hej då är de engelska ljuden ("Bye-bye!").
- Inga ord är avklippta.

## 3. Tempo

- Tiderna räknades ur `storyboard/rader.mjs` med `EN=1` plus introts 5,2 s. Scenens slut (3:55,5) stämmer med filmen.
- Alla pauser mellan Shanny-repliker är minst 0,6 s. Kortast är 05 → 06 (1,00 s), de flesta är 3–8 s.
- Inga djur- eller röstljud ligger över en replik.
- Reaktionsslagen finns: valpens skall, jippi och "Yeah!" kommer efter replikerna.
- Shanny kommer efter handlingen: bollen landar i hinken före "Right into the bucket!", bollen rullar bakom stöveln före "there! Behind the boot", bollen knuffas av taket före "Off the roof it goes!".

## 4. Bild (1 bild/s hela filmen, 6 bilder/s runt 1:25, 2:35 och 3:12–3:30)

- Introt *Little Animal Stories!* är rätt, och kritan ritar valpen i ritintrot.
- Bollen (1:25) flyger i en båge ner i hinken i helbild, sedan klipp till närbild. Inget går genom hinkens kant.
- Stegen (3:12–3:30): valpen klättrar framför lekstugan, knuffar bollen av taket (den studsar till höger vid stöveln) och hoppar ner. Inget går genom något.
- Det engelska prenumerera-kortet är sist, efter svart.
- Inga tjocka vita kanter och ingen figur som snurrar.

## 5. Ljud

- Loudness: I −14,3 LUFS, true peak −1,9 dBFS. OK.
- Inga CC BY-ljud, så ingen kredit behövs.
- Inga hörbara klick. Lekplatsljudet dränker inte rösten.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig, enkel amerikansk engelska för små barn: "Whoa! A nose boop!", "Woof… boing!", "Too high? Hmm… how can we reach it?". Det är inte en rak översättning.
- Inga djurnamn i det som sägs: "little puppy", "the ball".
- Inget "What can it be?". "Hmm… what's it going to be?" (02) och "Hmm… what should we do?" (06) är andra repliker.
- Inget "babies": beskrivningen säger "little kids".
- Titeln stämmer med miniatyren ("Play Time!", "4 min"). Filmen är 4:03. Se tabellen om stavningen.
- Kapitlen stämmer med replikernas tider efter fixen.

**Klar att ladda upp: ja** (redan offentlig; byt bara beskrivningen).
