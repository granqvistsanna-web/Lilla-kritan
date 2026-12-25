# Figurprovet: en v2-figur från JS till Rust

En v2-figur (`assets/karaktarer/<mapp>/premium/uttryck.html`) blir en Rust-modul i `produktion/fframes-bok/src/v2/<modul>.rs`,
skriven rad för rad efter figurens `figur()` och `rita()`. Provet här ritar samma fall i JS och Rust och jämför bilderna.

```bash
bash produktion/fframes-bok/prov/figur/prov.sh <mapp> <feature>          # JS-bilderna, Rust-bilderna, jämförelsen
bash produktion/fframes-bok/prov/figur/prov.sh <mapp> <feature> --rust   # bara Rust och jämförelsen (när bara .rs ändrats)
```

`<mapp>` är mappen i `assets/karaktarer` (raven-rut), `<feature>` modulens namn (rut): listan står sist i `src/v2/mod.rs`.
Flera figurer i ett bygge: `prov.sh <mapp> <feature> <mapp> <feature> … [--rust]`, alla: `prov.sh --alla`. En äldre modul utan
feature (lammet, hunden …) får `-` som feature. Provet ställer sig själv i kön till renderplats 1 (`verktyg/rendera-plats.sh`):
kör aldrig `cargo` bredvid.
Godkänt: **varje fall under 0,5 av 255** i medelfel **och under 34 lokalt** (`jamfor.py` slutar med 0). Lokalt = värsta rutan om
24 × 24 px: en saknad tår eller tand syns där (43–200) men inte i medelfelet. De färdiga figurerna ligger på 0,06–0,3 och 15–27.

## Vad provet gör

- `facit.mjs` öppnar `figur.html?figur=<mapp>` (figurens JS-rigg genom `produktion/youtube/shorts/godnatt/v2-rigg.js`) och sparar
  `js/<mapp>/NNN-namn.png`, `fall/<mapp>.json` (ansiktet `f` och posen `p` per fall, `bilder` = figurens bildfiler, `blink` = sidans
  `skapaBlinka`-frö) och `media/<mapp>/` (länkar till bilderna, med samma filnamn som i JS).
- Fallen är desamma för alla figurer: varje uttryck (`u-…`), varje pose (`p-…`), blinkningen, öronen, riktningsposen (`rikt-…`),
  lyft och böj, och rörelserna ur `ROR` (klappa, hoppa, ga, dansa, nicka, skaka) vid fyra tider (`r-…`). För delarna i
  `v2/delar.rs`: grata, satta, lagga, trappa, klattra, borsta, tandglimten (`x-glimt`), och med figurens egna provsaker
  (`PROVSAKER`: muggen, bullen, bollen, hatten) halla, ata och plocka; kaninen också kla (mössan, tröjan, stövlarna).
- `src/main.rs` ritar fall n som bildruta n med `kritan::v2::rita_med(mapp, …)` (fallets sak ur `saker` i `fall/<mapp>.json`) i `v2::VB` (−420 −560 1864 1860), s = 0,5, t = 0.
- `jamfor.py` skriver medelfelet per fall och sparar `sida/<mapp>/NNN-namn.png` (JS | Rust | skillnad × 4) för varje fall som inte
  är godkänt och vart åttonde. **Titta på de bilderna** när ett fall skiljer: skillnaden visar vilken del som ligger fel.
- Fall märkta `utanför: …` använder något som ingen Rust-modul har än (`jord`, `kast`, `hog`: listan `UTANFOR` i
  `figur.html`, och `sovbild` för en figur utan sovbild). De räknas inte, men får inte krascha. Fall med tandmun, tårar, borste, sak i handen, ligga och golv **räknas**:
  de går inte igenom förrän modulen har kopplat in delarna (nedan). Kläderna (bara kaninen) räknas också.

## Tätt rörelseprov (--tat)

```bash
bash produktion/fframes-bok/prov/figur/prov.sh <mapp> <feature> [<mapp> <feature> …] --tat [--rust]
```

I stället för standardfallen ritas rörelserna avsnitten använder, tätt i tiden (`figur.html?figur=<mapp>&tat=1`), 6 bilder/s om inget
annat står. En rörelse figuren saknar hoppas över; runt 300 fall per figur.

| Fall | Vad | Längd |
|---|---|---|
| `t-ga` | `ROR.ga` | 8 s |
| `t-vinka` | `ARMROR.vinka` med `inUt`, glad (figurer med `HAND`) | 3 s |
| `t-vinka-film` | `filmHjalp().vinka` med sidans `vinkArm` (figurer utan `HAND`) | 2,6 s |
| `t-satta` · `t-sattsig` · `t-resa` | `ROR.satta` · `STUNDER.satta` · `STUNDER.resa` | 7 s · 1,6 s · 1,6 s |
| `t-blink-neutral` · `-glad` | sidans blinkning, första efter t = 0, ± 0,2 s, **30 bilder/s** | 0,65 s |
| `t-stilla` | `vila` + `liv` | 4 s |
| `t-prata` | `prata(f, 'hej hej')` (bara kaninen) | 0,8 s |
| `t-mun-neutral` · `-glad` | `f.mun` mot öppet gap och tillbaka | 1 s |
| `t-hoppa` · `t-klappa` · `t-dansa` · `t-nicka` · `t-skaka` | ur `ROR`, hela loopen | 2,4 · 3 · 4 · 2,4 · 3,4 s |

Filerna hamnar i `js/<mapp>-tat/`, `fall/<mapp>-tat.json`, `rust/<mapp>-tat/` och `sida/<mapp>-tat/`, och committas inte.
Standardprovets filer rörs inte.

## Sovbilden och zzz

`src/v2/sov.rs`: posens `sovbild` > 0,5 byter riggen mot figurens `*-sover.png` i `v2::rita_med` (inte i `v2::rita` eller modulernas egna
funktioner), med `sovS`, `zt` och `zut` ur `p.ovrigt`. Bilden måste ligga i filmens `media/`, annars ligger riggen kvar. Fallen heter
`x-sov…` och räknas. Sidornas filmkod för sovbilden ligger utanför det `v2-rigg.js` läser in, så `figur.html` läser talen ur sidans text.
Figurer utan sovbild har bara zzz: `ram("<namn>-zzz", vb, s, t, sov::zzz(rad, zt, zut, p.x, p.lyft))`, som avsnittet lägger över figuren (oprovat).

## Undantag från JS-sidan

- **Kaninens gång** (Sanna 2026-12-25, variant D i `prov/gangarm/`): Rust ritar den mjuka armen (`-fram`) framför kroppen när `gang > 0`,
  JS-sidan den hela armen med vit kant. `figur.html` byter bilden (`gangArm`), så att allt annat fortfarande jämförs mot sidan.
- **Lejonets gång** (Sanna 2026-12-25, variant E): hela armen utan vit kant över manen, `lage-arm-{l,r}-gang.png` (`prov/gangarm/lejonarm.py`),
  på samma sätt. Lägg båda i filmens `media/`, annars ritas den gamla armen. De andra figurerna med armar har redan den mjuka armen i JS.

## Så skrivs en modul

1. Läs figurens `function figur` och `function rita` i `uttryck.html` (och konstanterna ovanför: RIGG, OGON, KINDER, GOM, UT, MUN …),
   och motorns `huvud` och `armSida` i `verktyg/rigg-motor.js`.
2. Läs den färdiga modul som ligger närmast och bygg som den:
   - äldre riggar (ögat tonas mot bågen, ingen GOM/UT): `src/ludde.rs` (lammet), `src/hugo.rs` (hunden, hängöron i kroppsgruppen, gången),
     `src/pip.rs` (kycklingen, näbb, vingar, gången, tungan);
   - nyare riggar (ögat kläms ihop och byts vid 0,5, armarna göms med GOM och lyfts ut med UT): `src/elsa.rs` (elefanten), `src/disa.rs` (lila dinon).
3. Skriv `src/v2/<modul>.rs` med
   ```rust
   pub const BLINK: u32 = …;   // skapaBlinka(…) i figurens uttryck.html (står också som "blink" i fall/<mapp>.json)
   pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, s: f64, t: f64, vb: Vb) -> Svgr<'a>
   ```
   och använd hjälparna i `src/v2/mod.rs`: `ram` (SVG-dokumentet med vita kanten och boilen: ge den figurens lager i en `<g transform=…>`,
   alltså JS-sidans `.figuren`), `del` (delens transform), `bild` (en bild ur media), `gnistor` / `gnistor_farg` (klappgnistan, med figurens egen streckfärg), `f1`, och `tal`/`par`
   för nycklar som inte finns som fält i `Ansikte`/`Pose` (`v2::tal(&p.ovrigt, "vinge")`, `v2::par(&f.ovrigt, "morr")`).
4. Lagrens ordning är DOM-ordningen i `figur()`. Två element med samma klass (armen bakom och `-fram`/`-klapp` framför, benen bakom och
   framför) är samma del i olika lager: JS sätter samma transform på båda och visar en med opacity.
5. Mått som inte finns i `figurer/<mapp>.json` skrivs som `const` i modulen med JS-namnet i en kommentar (som `RIGG_ARM` i `ludde.rs`).
   Läs inte JSON:en i `rita` (den körs per bildruta på flera trådar): inga filläsningar, ingen panik, saknad bild ger `Svgr::empty()`.
6. Alla `id` i SVG:n (clipPath, mask, filter) får figurens namn som prefix, så att två figurer i samma bild inte krockar.
7. Det som utelämnas: skuggan `.skugga` och `kladRita`. Resten kommer ur `src/v2/delar.rs` (nedan), och bara det figurens
   `rita()` anropar. Skriv i modulens huvudkommentar vad som är utelämnat.
8. Gången (`p.gang`, `p.sving`), riktningsposen (`p.rikt`, `p.bada`), klappen (`p.klapp`, `p.hand`, `p.gnista`), `p.fram`, `p.benFram`,
   `skak`/`nick`/`boj` (motorns `huvud`) ska vara med: fallen `r-ga`, `r-klappa`, `rikt-…`, `r-nicka`, `r-skaka` prövar dem.

## Delarna i v2/delar.rs

Exemplet är `src/v2/alma.rs`: gör likadant. Koppla bara in det figurens JS-`rita()` anropar, med figurens egna tal ur
`uttryck.html`. Allt är stumt när nycklarna är 0, så de fall som redan var godkända ska ge samma tal som förut.

| JS | Rust (`delar::…`) | Plats i lagren | Figurens tal |
|---|---|---|---|
| `kroppRita(fig, f, p)` | `kropp(f, p, KROPP, FOTTER)` | strängen sätts **först** i `.figuren`:s transform (boj sist, som förut) | `KROPP` = `RORELSE.lagga.kropp`, saknas den `[512., 506., 290., 326.]` |
| `tandmun(id, kant, form)` + `tandmunRita` | `tandmun(namn, f, cx, mun, &mun_d, kant, form)`, `mun_farg(f, MUNRGB)`, `tand_matt(mun)` | där `${tandmun(…)}` står i `figur()` (Alma: efter framtänderna, före munlinjerna) | `cx` och `mun = [rx, ry, d, my]` (my = `f.mun[3] + MY`) som i `rita()`; `kant` = andra argumentet (`None` utan); `form` = `[Tand; 4]` ur `langa`/`spetsiga`/`mjuka` (annars `[Tand::Rund; 4]`) |
| `borstMal`, `borstGrepp`, `borstArm` | `borst_mal(p, cx, mun)`, `borst_grepp(&BORSTE, mal)`, `borst_arm(&BORSTE, p, grepp, vinkel, RIGG_ARM[0], sx, dx, y0)` | `borst_arm` i armslingan för vänstra armen, före gången och riktningen | `BORSTE` = `Borste { axel, l, lut }` ur `BORSTARM`, `langd` = `TANDMUN.langd` (1), `bubb_dx` = `TANDMUN.bubbDx` (0). `mal` räknas om till figurens ruta som i figurens `rita()` |
| `borsteBild` + `borsteRita` | `borste(ctx, &BORSTE, p, grepp, mal)` (borsten och bubblorna) | där `${borsteBild(…)}` står (Alma: efter `.kropp`, före benen framför) | som ovan |
| `kansloRita(fig, f)` | `kanslor(f, OGON, KINDER, ogon_ry, tunga)` | sist i `.drag` | `ogon_ry` = `KANSLOR.ogonRy`, annars `OGONR[1]`, annars 25. `tunga` är modulens egen tunga (`Svgr::empty()` utan); `KANSLOR` `tungaB`/`tungaL` hör till den |
| `sakIn` + `sakRita` | `sak(ctx, namn, till.sak, p, &HAND, FOTTER, &figuren, &kropp_tr, &drag_tr, &mut arm_tr, &mut arm_op)` → `[bak, fram, over]` | anropas efter armslingan och **före** armarna ritas. `bak` före armarna bakom kroppen, `fram` efter benen framför och före `-fram`-armarna, `over` sist i figuren (efter gnistan) | `HAND` = `Hand { l, r, mun, kant }` ur `const HAND` |
| `kladIn` + `kladRita` | `klad_troja(ctx, namn, till.klad, p, HAND.kant, kroppsbilden)`, `klad_arm(ctx, namn, klad, p, &HAND, i, j, armbilden, &arm_tr[i], arm_op[i][j])`, `klad_ben(ctx, namn, klad, p, HAND.kant, i, &benets_transform)` | tröjan sist i `.kropp`, ärmen direkt efter varje armkopia (inte `arm-x2`), stöveln direkt efter den synliga benkopian | `Klader` = `PROVKLADER` i `uttryck.html` (bara kaninen, `kanel.rs`) |

- `sak()` vill ha armarna som `arm_tr: [String; 2]` (samma transform för `.arm-x`, `-fram` och `-klapp`) och
  `arm_op: [[f64; 3]; 2]` (bak, fram, klapp): den flyttar armen och byter kopia. `drag_tr` ska ha `huvud()`:s förskjutning med, och
  `HAND.mun` räknas genom `.kropp` och `.drag`. Har figurens `.munnen` en egen transform måste den läggas in i `drag_tr` för anropet.
- En figur som tar en sak får `pub fn rita_med(ctx, f, p, s, t, vb, till: &Tillagg<'_>)`, `rita()` anropar den med
  `&Tillagg::default()`, och figuren får en gren i `v2::rita_med` (`src/v2/mod.rs`).
- En figur utan `sakRita` eller borste hoppar över de raderna; `kropp`, `tandmun` och `kanslor` behöver inget `rita_med`.

## Regler

- Skriv bara i figurens egen fil `src/v2/<modul>.rs` (tar figuren en sak: också dess gren i `v2::rita_med`). Rör i övrigt inte `src/v2/mod.rs`, `src/v2/delar.rs`, `src/rigg.rs`, `src/lib.rs`, `Cargo.toml`, de äldre modulerna,
  provets filer, `figurer/*.json`, `uttryck.html`, `verktyg/` eller bilderna. Behövs en ändring i något av dem: stanna och rapportera.
- JS är facit. Ändra aldrig JS-sidan för att få provet att gå igenom, och justera inga tal för att "se rätt ut": hitta raden som skiljer.
- Ingen ny crate, inget nytt beroende, inga abstraktioner utöver dem som den närmaste färdiga modulen har.
- `cargo` kan vänta på bygglåset ("Blocking waiting for file lock"): flera figurer byggs samtidigt, vänta. Kör aldrig `cargo clean`,
  stoppa inga andra processer och committa ingenting.
