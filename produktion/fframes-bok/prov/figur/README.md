# Figurprovet: en v2-figur från JS till Rust

En v2-figur (`assets/karaktarer/<mapp>/premium/uttryck.html`) blir en Rust-modul i `produktion/fframes-bok/src/v2/<modul>.rs`,
skriven rad för rad efter figurens `figur()` och `rita()`. Provet här ritar samma fall i JS och Rust och jämför bilderna.

```bash
bash produktion/fframes-bok/prov/figur/prov.sh <mapp> <feature>          # JS-bilderna, Rust-bilderna, jämförelsen
bash produktion/fframes-bok/prov/figur/prov.sh <mapp> <feature> --rust   # bara Rust och jämförelsen (när bara .rs ändrats)
```

`<mapp>` är mappen i `assets/karaktarer` (raven-rut), `<feature>` modulens namn (rut): listan står sist i `src/v2/mod.rs`.
Godkänt: **varje fall under 0,5 av 255** i medelfel (`jamfor.py` slutar med 0). De färdiga figurerna ligger på 0,06–0,3.

## Vad provet gör

- `facit.mjs` öppnar `figur.html?figur=<mapp>` (figurens JS-rigg genom `produktion/youtube/shorts/godnatt/v2-rigg.js`) och sparar
  `js/<mapp>/NNN-namn.png`, `fall/<mapp>.json` (ansiktet `f` och posen `p` per fall, `bilder` = figurens bildfiler, `blink` = sidans
  `skapaBlinka`-frö) och `media/<mapp>/` (länkar till bilderna, med samma filnamn som i JS).
- Fallen är desamma för alla figurer: varje uttryck (`u-…`), varje pose (`p-…`), blinkningen, öronen, riktningsposen (`rikt-…`),
  lyft och böj, och rörelserna ur `ROR` (klappa, hoppa, ga, dansa, nicka, skaka) vid fyra tider (`r-…`).
- `src/main.rs` ritar fall n som bildruta n med `kritan::v2::rita(mapp, …)` i `v2::VB` (−420 −560 1864 1860), s = 0,5, t = 0.
- `jamfor.py` skriver medelfelet per fall och sparar `sida/<mapp>/NNN-namn.png` (JS | Rust | skillnad × 4) för varje fall som inte
  är godkänt och vart åttonde. **Titta på de bilderna** när ett fall skiljer: skillnaden visar vilken del som ligger fel.
- Fall märkta `utanför: …` använder något som alla Rust-modulerna utelämnar (tandmunnen `tand`, tårarna `tar`, tungan `tunga`,
  tandborsten `borste`, saker i handen, kläder, ligga `ligg` och golv). De räknas inte, men får inte krascha.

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
7. Det som utelämnas (som i de färdiga modulerna): skuggan `.skugga`, `tandmun`/`tandmunRita`, `borste*`, `sakRita`, `kladRita`,
   `kroppRita` (ligg, golv), och ur `kansloRita` tårarna. Tungan (`f.tungan` hos Pip) får vara med om den är enkel. Skriv i modulens
   huvudkommentar vad som är utelämnat.
8. Gången (`p.gang`, `p.sving`), riktningsposen (`p.rikt`, `p.bada`), klappen (`p.klapp`, `p.hand`, `p.gnista`), `p.fram`, `p.benFram`,
   `skak`/`nick`/`boj` (motorns `huvud`) ska vara med: fallen `r-ga`, `r-klappa`, `rikt-…`, `r-nicka`, `r-skaka` prövar dem.

## Regler

- Skriv bara i figurens egen fil `src/v2/<modul>.rs`. Rör inte `src/v2/mod.rs`, `src/rigg.rs`, `src/lib.rs`, `Cargo.toml`, de äldre modulerna,
  provets filer, `figurer/*.json`, `uttryck.html`, `verktyg/` eller bilderna. Behövs en ändring i något av dem: stanna och rapportera.
- JS är facit. Ändra aldrig JS-sidan för att få provet att gå igenom, och justera inga tal för att "se rätt ut": hitta raden som skiljer.
- Ingen ny crate, inget nytt beroende, inga abstraktioner utöver dem som den närmaste färdiga modulen har.
- `cargo` kan vänta på bygglåset ("Blocking waiting for file lock"): flera figurer byggs samtidigt, vänta. Kör aldrig `cargo clean`,
  stoppa inga andra processer och committa ingenting.
