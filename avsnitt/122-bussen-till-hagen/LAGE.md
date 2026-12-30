# 122 Bussen till hagen: läget 2026-12-28

**30/12 kl. 11:40 (schemalagd körning):** inget nytt byggt, allt var redan gjort. Förhandsvisningen med Malins röst (5:02, från 29/12 kl. 15:27, musiken 4 dB lägre) ligger under Att granska och ingen öppen feedback finns. `qa-film.sh` på den filmen: −15,4 LUFS, topp −2,8 dB, bild och ljud lika långa, svart bara vid kritirisen (4:55) och sista halvsekunden, en flagga vid 3:44 som är pausen i *"Oj! Den smakar på bussen!"* över klippet till närbilden. 62 av 62 repliker, ingen "uppskattad" i `hagen_rader.rs`. **Rusttesterna är fortfarande inte körda:** disken hade 11–13 GB ledigt (gränsen är 20) och testbygget tar ett par GB till. **Kvar:** Sanna lyssnar och tittar, testerna, slutrendering.

**Nytt 29/12:** Sannas fem kommentarer är åtgärdade och den nya förhandsvisningen (5:02) ligger under Att granska: hästens man sitter fast, maskrosen ersätter gräset, traktorn med hö ersätter dammen, äppelträdet har ny teckning och geten äter äpplet med riktig käke (`gap` i `stopp/src/hagen.rs`). `FIKA` är 85,533 s. **Kvar:** Sanna tittar, sedan slutrendering. Rusttesterna är inte körda.

**28/12 kl. 20:25:** Malins röst är inlagd och förhandsvisningen med röst (4:56) ligger under Att granska. Den görs med `rendera-hagen.sh snabb` och sedan `satt-ihop-hagen.sh rost`. `FIKA` i `stopp/src/hage.rs` är 80,667 s med de riktiga replikerna. **Kvar:** Sanna lyssnar och tittar, sedan slutrendering. Rusttesterna är fortfarande inte körda. Allt nedanför är äldre.

**Nytt 27/12 kl. 08:48:** förhandsvisningen är renderad efter bildputs 2, kontrollerad och uppladdad under Att granska (text i bild, ingen röst). `qa-film.sh` är tom, `qa-blixt.py` flaggade bara nallens mun när den frustar (0:40), svart är kritirisen före slutet. Täta bilder är granskade och `prompt.py --lista` går igenom. **Rusttesterna i `stopp` är inte körda** (disken hade 12 GB kvar när de skulle byggas). Putsens två sista commits (26/12 kl. 11:00 och 11:41) rör inga av tiderna eller skarvens läge som `hagen.rs`-testerna räknar på. Kör `cargo test --release --lib` i samband med nästa bygge, senast när Malins röst ändrar replikernas längd. Att titta på: buskarna viks ner snabbt när hästen och hunden kliver ut (ca 0:34 och 1:37). Allt nedanför är läget från 26/12, frågorna till Sanna gäller fortfarande.

Ljudbygget behöver `produktion/ljud-original/047-buss/{brum-540398,brum-453419,broms-801435}.mp3`, som inte följer med i git: kopiera dem från huvudmappen till en ny worktree.

## Läget 2026-12-26

Skrivet inför byte av app och konto. Allt som behövs för att fortsätta står här. Mer bakgrund: `manus.md` ("Bildputs 2" och "Kvar att rendera") och `bildlista.md`.

**Kort:** bildputsen är klar i kod och bilder, men den nya förhandsvisningen är **inte renderad, inte kontrollerad och inte uppladdad**. Rendering är pausad av Sanna sedan 11:45 (`/tmp/lk-render-paus`). Inget jobb ligger i kön.

## Det Sanna bad om

Saker, mest blommorna, var för detaljerade och kändes inte som Lilla Kritan: renare, enklare, en riktigt vacker film. Dessutom: hunden ska ha två ögon, putsa ögonens plats på alla djur, staketet som 2 eller 3 bitar i rad.

## Det som är gjort

- **Växter, damm och staket** målas nu i kod av `lager/rita.py` (få stora former, inga konturer, svagt kritkorn) i stället för i Flow. De gamla ligger i `lager/original/` och i git-historiken.
- **Dammen:** oval, tre stenar, tre kaveldun, en enkel näckros i öppet vatten. Kritteckningen i fikat följer den nya dammen.
- **Staketet:** tre korta bitar i rad med delade stolpar, vid hunden och geten (`stopp/src/hagen.rs`).
- **Ögonen:** större och flyttade på alla fyra djuren, hunden har två (`dockor/djur.json`, sedan `python3 dockor/bygg.py`).
- **Slutet:** friskare grönt, mjuka ljusfläckar och blommor längst fram (`stopp/src/slut_hagen.rs`).
- **Äppelträdet är orört**, Sanna godkände det 26/12. Det är nu det mest detaljerade i bilden.

Kedjan om något ska ändras: `lager/rita.py [namn]` → `produktion/kritans-resa/stopp/klipp-hagen.py` → bygg → rendera.

## Inte sett i bild än

- **Buskarna vid hunden** utan blommor (`BUSKE_REN` i `stopp/src/hagen.rs`): ändrat efter senaste bygget, alltså varken byggt eller sett i stillbild.
- **All rörelse.** Allt annat är bara granskat i stillbilder. Åtta av dem finns i `bildputs-2.jpg`, som Sanna har fått; hon har inte kommenterat dem.
- `film/avsnitt-122-forhandsvisning-text.mp4` och feedbacksidan visar **filmen från före putsen**. En kopia av den ligger i `film/aldre/` (mp4 följer inte med i git).

## Rendera: ett jobb, när Sanna säger till

Från `produktion/kritans-resa/nalle-flow/` (båda skripten ligger där, i repot):

```bash
bash ../../../verktyg/rendera-plats.sh bash -c 'bash rendera-hagen.sh snabb && bash satt-ihop-hagen.sh'
```

Det bygger, renderar sju delar och skriver över `film/avsnitt-122-forhandsvisning-text.mp4`. `rendera-hagen.sh` döljer byggfel: stannar det direkt utan text, kör `cargo build --release` i `produktion/kritans-resa/stopp` och i `nalle-flow/fika` och läs felet.

## Kontroller efteråt

1. `bash verktyg/qa-film.sh avsnitt/122-bussen-till-hagen/film/avsnitt-122-forhandsvisning-text.mp4` från repots rot. Raderna ska vara tomma efter kolon.
2. Täta bilder (6 per sekund) där: djuren kommer ut ur buskarna, hunden lägger sig och blinkar med båda ögonen, geten äter, staketets skarvar när bussen kör, kritan ritar dammen, växterna längst fram i slutet.
3. Rusttesterna i `stopp` och `python3 verktyg/prompt.py --lista` är inte körda efter putsen.
4. Uppdatera rad 6 i tabellen i `manus.md`.
5. Upp på feedbacksidan. **Sanna sa ja till det 26/12** ("Yes, upload it"), när kontrollerna är klara: `python3 verktyg/feedback.py video 122 avsnitt/122-bussen-till-hagen/film/avsnitt-122-forhandsvisning-text.mp4 --not "Enklare blommor, damm och staket, nya ögon"`

## Frågor till Sanna

- Ska äppelträdet förenklas så att det passar de nya växterna? Det ligger kvar som det är om hon inte säger något.
- Är den nya stilen på blommorna, dammen och staketet rätt?
- ~~Malins röst väntar på hennes ja~~ **Ja, 27/12:** *"record 28 dec"*. Spelas in av körningen 28/12 kl. 16.30, som kör hela `alla.py` (62 rader, fem tagningar, 1 848 tecken; omtagningar kräver ett nytt ja). Körningen spelar bara in. **Resten är schemalagt 28/12 kl. 20.00** (`122-hagen-malin-28-dec`, Sanna 27/12: *"Yes, schedule it"*), i huvudmappen: dela tagningarna till `assets/ljud/roster/bussen-till-hagen/`, kontrollera replikerna, `python3 langder.py`, bygg, sätt `FIKA` i `stopp/src/hage.rs`, Rusttesterna, rendera och ny förhandsvisning under Att granska.
