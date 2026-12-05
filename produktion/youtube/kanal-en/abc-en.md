# Kritans ABC på engelska – plan

Skriven 5 dec 2026 (Sanna: *"plan the abc videos in english"*). Bygger på recept 3 (`format/abc-recept-3-kompisen-vill.md`) och reglerna i `plan-alla-avsnitt.md`: bara bokstäver som är godkända på svenska (A–E i dag; F–J står på granska), svenska filerna rörs inte, engelska i `en/` och `*-en`.

## Vad som måste bytas i varje bokstav

| Del | Svenska | Engelska |
|---|---|---|
| Malins repliker (ca 60) | Malin, en tagning | Shanny (eleven_v4), anpassad amerikansk engelska (`engelska-manus.md`). De fasta replikerna (introsamtalet, *"Hmm …"*, *"Who is it?"*, *"Silly crayon!"*, rundan, *"Let's dance!"*, hej då) spelas in **en gång** och delas av alla bokstäver |
| Bokstaven säger sin bokstav | *"E!"*, *"E-e!"* i toner | engelska bokstavsnamn låter annorlunda (A *ay*, E *ee*, I *eye*, J *jay*): nya tagningar per bokstav med samma barnröst/ton |
| Ljudet i ordet | *"E, e, elefant!"* | engelska första ljudet: *"B, b, bear!"*. Bokstavsnamn och ljud skiljer sig (A i *ape* är *ay*, i *apple* och *ant* kort *a*): välj ord där ljudet hörs tydligt och säg inget som blandar ihop dem |
| Danssången (27 s) | `abc-sang/hej-<bokstav>.m4a`, ElevenLabs Music | **Bara instrumental (Sanna 5/12):** ingen engelsk sång. Discot går på befintlig instrumental discomusik (`assets/ljud/musik/disco-funkig.m4a`, som I:s första förhandsvisning) och slutar som före danssången: Shannys *"Bye-bye! See you soon!"* och bokstavens hej då |
| Orden | ska börja på bokstaven på svenska | ska börja på bokstaven **på engelska** – se tabellen nedan. Varje ord som byts kan behöva ny bild, ny kontur och ny handling |
| Intro/titel | *"Kritans ABC!"* `[warm]` | *"Crayon's ABC!"* `[warm]` (förslag) |
| Miniatyr, YouTube | | `-en`, Tiny Crayon TV |

## Orden, bokstav för bokstav

| | Svenska (kompis / ritas fel / ord 2 / ord 3) | Engelska | Jobb |
|---|---|---|---|
| **B** ✅ godkänd | björnen / kon / bollen / ballongen | **bear / cow / ball / balloon** – allt fungerar | **Litet:** röst, bokstavsljud |
| **D** ✅ godkänd | dinon / grisen / dörren / dockan | **dino / pig / door / doll** – allt fungerar | **Litet** |
| **A** ✅ godkänd | apan / bilen / apelsinen / ananasen (atjo!) | **ape / car / apple / ant** (förslag): äpplet i stället för apelsinen (bild finns ur äppel-avsnitten), en **myra** som kryper på apans nos ger *achoo!* i stället för ananasens blad. *Achoo* börjar på A, så hjärtat finns kvar. Fråga: *ape* eller *monkey*? Små barn säger *monkey* (M) | **Mellan:** ny bild (myran), ny handling i ord 3 |
| **E** ✅ godkänd | elefanten / katten / ekorren / ekollonet | **elephant / cat / emu / eggplant** (förslag): emun finns från recept 1 (vanligt djur från sidan); emun hoppar och elefanten härmar, emun är hungrig och en aubergine (*eggplant*) glider dit. Ekorrens leddelar måste göras för emun | **Mellan:** ny bild (auberginen), emuns delar |
| **C** ✅ godkänd | citronen / bollen / cykeln / cirkeln blir hjulet | Fungerar inte: *lemon*, *bike* och *circle* (s-ljud). Förslag: **cow** (riggen finns) vill åka, **ball** ritas fel, **car** saknar ett hjul som kritan ritar, och **cat** (`katt-abc`) hoppar in. Alla hårda *k*-ljud | **Stort:** nytt manus och ny kompis i scenen, i praktiken en ny film |
| F | fjärilen / kon / fågeln / flaggan | förslag **fox** (räven) / cow / **frog** (`groda-abc`) / **flag** | väntar på svenska godkännandet |
| G | grisen / katten / grodan / glassen | inget ord fungerar (pig, frog, ice cream). Förslag: goat, goose, grapes | väntar; ny film |
| H | hunden / grisen / hatten / humlan | *hat* fungerar; förslag **horse** (`hasten-hulda`) / hat / **honeybee** | väntar |
| I | igelkotten / pottan / isen / igloon | *igloo* fungerar; *ice* har långt I. Förslag: inchworm, igloo, ink | väntar |
| J | jordgubben / glassen / jackan / juicen | *jacket*, *juice* fungerar; kompisen behöver nytt ord (jellyfish? jaguar?) | väntar |

## Ordning

1. **Gemensamt först (en session):** engelska fasta repliker (Shanny), titeln *"Crayon's ABC!"*, EN-växeln i scenen (`?en` som Kritans bok: replikfiler ur `…-en/`, bokstavens nya ljud, ordlistan), och discot utan sång (instrumentalen och det gamla slutet). Provas på **B**.
2. **D** med samma växel.
3. **A** och **E** (nya bilder: myran, auberginen; emuns delar) – bilderna görs i Flow tillsammans med Sanna (`rekvisita/` skapas inte på eget initiativ).
4. **C** sist: nytt manus, Sanna väljer kompisen.
5. **F–J** när de är godkända på svenska; ordbyten enligt tabellen, Sanna väljer.

Varje bokstav går som de andra engelska versionerna: manus till Sanna (`feedback.py manus ABC-<x>3-en`) → röster (fråga före krediter) → `--snabb` i Engelska-fliken → slutrendering i molnet på Sannas ja.

## Frågor till Sanna

1. ~~Danssången~~ **Beslutat 5/12: bara instrumental**, ingen engelsk sång.
2. Bokstavens röst: vem säger *"Bee!"* – samma barnröst som i svenska (Olivia?) på engelska?
3. A: *ape* eller *monkey* (då är apan inte A längre)? Myran för *achoo*?
4. E: emu och aubergine (*eggplant*) okej?
5. C: ko, boll, bil, katt – eller hoppa över C på engelska tills vidare?

## Läget 5 dec kväll: B och D

- **Manus godkända (Sanna 5/12):** delade raderna i `produktion/youtube/alfabet/abc-en-fast/rost.txt` (18, samma i alla bokstäver), bokstavens egna i `abc-<x>-recept-3/en/rost.txt` (38 vardera). På Engelska-fliken som `ABC-b3-en`, `ABC-d3-en` (`feedback.py manus` läser nu ABC-mappar).
- **Shanny inspelad** (eleven_v4, en fil per replik, whisper ok): `assets/ljud/roster/alfabet/abc-en-fast/`, `abc-b-recept-3-en/`, `abc-d-recept-3-en/`. Nästa bokstav spelar bara in sin egen `en/rost.txt`.
- **Bokstavens toner:** Sanna vill prova engelska röster. Prov (Olivia på engelska, Jessica, Laura, Gabby, Clara) i `abc-en-fast/bokstav-prov-b.m4a`, tagningarna i `produktion/ljud-original/roster/abc-en-bokstav-prov-2026-12-05/`. **Vald: Clara** (Clara - Children's Storyteller, `2OEeJcYw2f3bWMzzjVMU`, Sanna 5/12); B:s och D:s x-filer är Claras. Byt röst: spela in "Dee! … Dee-dee! … Dee! Dee! … Dee? … Dee-dee." och kör `abc-en-fast/klipp-toner.py <tagning> <röstmapp>`; mät om munnen i hej då (`m1`, `m2` vid `x-hejda` i scenen).
- **Växeln `?en`** i B:s och D:s `index.html` (förhandsvisning: `node avsnitt/020-grisen-badar/scener/render.mjs <scen> --snabb --en` genom `rendera-plats.sh`; `render-delat.mjs` tar `alfabet/render.mjs`, som saknar `--snabb`): engelska röstfiler, inga sjungna munrörelser, och discot på `disco-funkig.m4a` (98,35 BPM, 20,76 s). Dansens tider är sångens, flyttade med `su()`: två instrumentalslag på tre sångslag, så att 27 s dans ryms i 20 s. `TAKT` är instrumentalens riktiga slag för dans och ljus. Svenska utdata identiska (LJUD och DURATION jämförda före/efter), `EN=1 krock.mjs`: inga krockar.
- **Delade verktyg ändrade:** `verktyg/feedback.py` (ABC i `manus`), `alfabet/krock.mjs` (`EN=1`), `alfabet/satt-ihop.sh` (`--en`: `-en`-filer och `prenumerera-en.mp4`). Utan flaggorna som förut.
- Kvar efter Sannas ja: slutrendering i molnet, miniatyr, YouTube-text. "Crayon's ABC!" sägs inte i scenen (som svenskan, där titeln inte heller sägs).
