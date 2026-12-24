//! 113 Borsta tänderna i två minuter: hela sångfilmen efter storyboard/storyboard.md (36 bilder, hårda klipp, sången från t = 0).
//!   cargo run --release -- render --draft -o <film.mp4>      (genom verktyg/rendera-plats.sh)
//!   cargo run --release -- frame 20s,45.6s -o <mapp>
//! Världen är en funktion av sångtiden t: var djuren står, ansiktet, posen och tänderna räknas ur t, och bilderna (BILDER) är bara
//! kameror med hårda klipp. Tre uppställningar: rummet (helbilden, Sannas val 2026-12-24), nära (djuret ensamt bakom handfatet, som
//! provbild 10 och 31) och de tre ansiktena på rad. Slagen är mätta i sången (T0, SLAG); varje sjungen rad börjar på en etta.
//! Rummet är 031:s badrum med ljus och skuggor i kod, allt i scenens px (1920 × 1080). Djuren är 430 px höga i plattan.
use crate::borsta;
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir, svgr};
use kritan::{bild::kritiris, ljud::{self, Ljud}, rigg::{Ansikte, Pose, Rigg, StegTal, kl, liv, mix, mjuk, vink}, v2::{self, delar}};
use serde_json::json;
use std::{f64::consts::PI, sync::LazyLock};

include_media_dir!(pub struct Bilder, "media");
pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
type S<'a> = Svgr<'a>;
type C<'c, 'a, 'm> = &'c FFramesContext<'a, 'm>;

/// sångens längd (sang.m4a)
const LANGD: f64 = 166.4;
/// första slaget och slagets längd, mätta i sang.m4a 2026-12-24 (96,06 slag/min; basens anslag 1,45 … 117,03 s)
const T0: f64 = 0.215;
const SLAG: f64 = 0.6246;
/// slag sedan ettan i rad n (rad 0 = "Nu ska vi borsta tänderna" efter tre takters intro, sedan en rad var åttonde slag)
fn rad(t: f64, n: f64) -> f64 { (t - T0) / SLAG - 12. - 8. * n }

const MARK: f64 = 907.;                   // fötternas linje, 84 % ner
const KROPP: f64 = 430.;                  // kroppshöjden vid zoom 1
/// handfatets skala (bilden är 802 × 775, foten y 769, läppens ovansida y 177), dess plats i rummet och läppens höjd där
const HF: f64 = 0.28;
const HANDFAT: [f64; 2] = [702., 852.];
const LAPP: f64 = HANDFAT[1] - (769. - 177.) * HF;
/// muggen på läppen (78 px bred, 79 hög), tuben bredvid (46 × 88, korken = bildens nedersta 147 px) och borstens skala när den är lös
const MUGG: [f64; 2] = [606., LAPP - 79.];
const TUB: [f64; 2] = [692., LAPP - 741. * TUB_S];
const TUB_S: f64 = 46. / 386.;
const BORST_S: f64 = 0.15;

/// mapp, hjässans y utan öron (skalan blir KROPP / (fotlinjen − hjässan)), tänder per rad, platsen i rummet och munnen som figurens
/// modul räknar den till borsten: [mitten x, bredd ×, höjd ×, y +]
struct Djur { mapp: &'static str, topp: f64, n: usize, x: f64, mun: [f64; 4] }
const DJUR: [Djur; 3] = [
    Djur { mapp: "lejonet-lage", topp: 89., n: 4, x: 400., mun: [512., 1.2, 1.2, 47.] },
    Djur { mapp: "zebran-zebbe", topp: 107., n: 4, x: 1010., mun: [510., 1., 1., 82.] },
    Djur { mapp: "alligatorn-allie", topp: 147., n: 8, x: 1500., mun: [512., 2.6, 1., 14.] },
];
static RIGG: LazyLock<[Rigg; 3]> = LazyLock::new(|| DJUR.each_ref().map(|d| v2::rigg(d.mapp).expect("figurens feature")));
fn skala(i: usize) -> f64 { KROPP / (RIGG[i].fotter - DJUR[i].topp) }
/// munnen i figurens ruta: mitten x och [rx, ry, d, my]
fn mun(i: usize, f: &Ansikte) -> (f64, [f64; 4]) {
    let [cx, kx, ky, dy] = DJUR[i].mun;
    (cx + f.le_x * if i == 0 { kx } else { 1. }, [f.mun[0] * kx, f.mun[1] * ky, f.mun[2], f.mun[3] + dy])
}
/// en punkt i figurens ruta → rummet, när figuren står på x
fn ut(i: usize, x: f64, p: [f64; 2]) -> [f64; 2] { [x + (p[0] - 512.) * skala(i), MARK - (RIGG[i].fotter - p[1]) * skala(i)] }
/// den gapande munnens mitt och halva bredd i rummet, när figuren står på x
fn gapet(i: usize, x: f64) -> ([f64; 2], f64) {
    let (cx, m) = mun(i, &RIGG[i].uttryck("gapar"));
    (ut(i, x, [cx, m[3]]), m[0] * skala(i))
}

#[derive(Clone, Copy, PartialEq)]
enum Ut { Handfat, Hel, Ansikte(usize), Mun(usize), Tre }
use Ut::*;
/// bilderna i storyboardens ordning: när den börjar (sångtid) och utsnittet
const BILDER: [(f64, Ut); 36] = [
    (0., Handfat), (7.5, Hel), (12.5, Hel),
    (17.5, Ansikte(0)), (22.5, Mun(0)), (27.5, Ansikte(0)), (32.5, Mun(0)), (37.5, Mun(0)), (42.6, Ansikte(0)),
    (47.5, Hel), (52.5, Mun(1)), (57.6, Ansikte(1)), (62.5, Mun(1)), (67.4, Mun(1)), (72.4, Ansikte(1)),
    (77.4, Hel), (82.3, Ansikte(2)), (87.2, Mun(2)), (92.4, Ansikte(2)), (97.4, Ansikte(2)), (102.4, Ansikte(2)),
    (107.3, Hel), (112.2, Hel), (117.2, Ansikte(0)), (122.4, Ansikte(1)), (127.4, Ansikte(2)), (132.3, Hel), (137.2, Hel),
    (142.2, Tre), (148.5, Ansikte(0)), (151., Ansikte(1)), (153.5, Ansikte(2)), (156., Tre), (158.5, Tre), (161., Hel), (163., Hel),
];
/// de egna rundorna börjar (lejonet, zebran, alligatorn), alla tre tillsammans, borstarna i muggen, slutet
const RUNDA: [f64; 4] = [17.5, 47.5, 77.4, 107.3];
const MUGGEN: f64 = 137.2;
const SLUT: f64 = 142.2;
/// glansstjärnan på "munnen ler" i varje runda (tandraden uppe i bild får en vit tand samtidigt) och glanssvepet på "ren och vit"
const GLANS: [f64; 4] = [45.5, 75.5, 105.4, 135.4];
const SVEP: [f64; 4] = [35.6, 65.5, 95.5, 125.5];
/// "dom" i de tre första "Där är dom!" (stjärnan), ett slag efter klippet
const DOM: [f64; 3] = [149.5, 152., 154.5];
/// borstarna landar i muggen (lejonet, zebran, alligatorn): bågens längd och sista biten ner i muggen
const KLINK: [f64; 3] = [138., 139.2, 140.4];
const FLYG: [f64; 3] = [0.9, 0.95, 1.15];
const NER: f64 = 0.18;
/// de tre ansiktena på rad
const TRIO: [f64; 3] = [535., 960., 1385.];
/// kameran för de tre på rad: alla tre helt i bild med minst 5 % luft till båda kanterna (lejonets vänstra tass 330, alligatorns
/// svans 1610), 425 px isär så att tassarna inte går in i grannen
const TRE: [f64; 3] = [1.33, 970., 660.];

/// mjukt mellan nycklarna (tid, värde)
fn ny(k: &[(f64, f64)], u: f64) -> f64 {
    if u <= k[0].0 { return k[0].1; }
    for w in k.windows(2) { if u < w[1].0 { return mix(w[0].1, w[1].1, mjuk((u - w[0].0) / (w[1].0 - w[0].0))); } }
    k[k.len() - 1].1
}
/// 0 → 1 → 0: upp vid a, ner vid b, r s i kanterna
fn stund(t: f64, a: f64, b: f64, r: f64) -> f64 { mjuk((t - a) / r) * (1. - mjuk((t - b + r) / r)) }

// ---------- djuren ----------

/// stängd glad mun, blicken i riggens px
fn stangd(i: usize, titt: [f64; 2]) -> Ansikte {
    let r = &RIGG[i];
    let mut f = r.blanda(&r.neutral(), &r.uttryck("glad"), 0.7);
    f.titt = titt;
    f
}
/// tandleendet med vita tänder och glansstjärnan gl 0–1
fn flin(i: usize, gl: f64) -> Ansikte { borsta::leende(&RIGG[i], DJUR[i].n, 1., gl) }
/// borsten sänkt i tassen framför magen
fn sankt(i: usize) -> Pose { borsta::hall(&RIGG[i], 0.55, 1., &[("borstNer", json!(185.))]) }

/// Borstens bana i djurets egen runda, u = slag sedan rundans första etta: [x, y, uppe vid munnen 0–1, gapet 0–1, glada ögon, leendet].
/// Rad för rad (8 slag var): gapar och borsten kommer upp · gnuggar sin rad i takt (alligatorn åker längs hela raden) · hit och dit ·
/// sin rad blir vit, en tand per slag (alligatorn två) · den andra raden · borsten sänks och munnen ler, stjärnan på ekot.
fn bana(i: usize, u: f64) -> [f64; 6] {
    let z = if i == 1 { 1. } else { -1. };   // zebran börjar nere, de andra uppe
    let glid = |u0: f64| { let g = kl(0., 1., (u - u0) / 4.); 0.7 * g + 0.3 * mjuk(g) };
    let (upp, gap) = match i {
        0 => (ny(&[(4.6, 0.), (5.6, 1.)], u), ny(&[(1.5, 0.), (2.3, 1.)], u)),
        1 => (1., 1.),   // klippet går till zebran som redan borstar
        _ => (ny(&[(4.5, 0.), (5.3, 1.)], u), ny(&[(2.6, 0.), (3.4, 1.)], u)),
    };
    let ut = if i == 2 { ALLI_UT } else { 0.8 };
    let x = if u < 16. {
        if i == 2 { -0.85 + 1.7 * { let g = kl(0., 1., (u - 8.) / 5.); 0.8 * g + 0.2 * mjuk(g) } }
        else { ny(&[(if i == 0 { 5.6 } else { 0. }, if i == 0 { 0. } else { 0.5 }), (8., 0.75)], u) * (PI * u).cos() }
    } else if u < 24.45 { ny(&[(16., if i == 2 { 0.85 } else { 0.75 }), (17.6, 0.3), (19., -ut), (20., ut), (21., -ut), (22., ut), (23., 0.3), (24.4, -0.85)], u) }
    else if u < 32.95 { -0.85 + 1.7 * glid(24.45) }
    else { 0.85 - 1.7 * glid(32.95) };
    let y = if u < 32. { match i { 0 => z * ny(&[(5.6, 0.), (6.4, 1.)], u), 1 => ny(&[(2.5, -1.), (3.3, 1.)], u), _ => z } } else { ny(&[(32., z), (32.9, -z)], u) };
    let blund = match i { 0 => stund(u, 16., 24.2, 0.16), 2 => stund(u, 8.2, 16., 0.16), _ => 0. }.max(ny(&[(40.45, 0.), (40.61, 1.)], u));
    [x, y, upp * (1. - ny(&[(40., 0.), (41., 1.)], u)), gap, blund, ny(&[(41., 0.), (42., 1.)], u)]
}
/// hur långt ut alligatorns borste åker på "hit" och "dit" (1 = munnens kant), och munbildernas zoom: alligatorns mun är 162 px bred
/// i plattan, så först vid 13 är den bredare än bilden och borsten åker ut ur bild. Lejonet och zebran har hela huvudet i bild
/// (luft över manen och öronen, handfatet kapat i nederkant): 3,5 är det närmaste där munnen ändå ryms. MUN_X flyttar kameran i
/// sidled så att lejonets man går fri från tandraden uppe till höger.
const ALLI_UT: f64 = 1.25;
const MUN_Z: [f64; 3] = [3.5, 3.5, 13.];
const MUN_X: [f64; 3] = [31., 0., 0.];

/// Tänderna i den egna rundan (övre raden först, 0 matt … 1 vit): gnuggandet gör dem lite renare där borsten varit (0,9 s över tanden
/// ger 0,45), "tand för tand" gör den egna raden vit när borsten glider förbi och "lite mer" den andra raden.
fn tander(i: usize, u: f64) -> Vec<f64> {
    let (n, z) = (DJUR[i].n, if i == 1 { 1. } else { -1. });
    let tx = borsta::tand_x(n);
    let mut tid = vec![0.; 2 * n];
    let mut a = 0.;
    while a < u.min(24.4) {
        let [x, y, upp, ..] = bana(i, a);
        if upp > 0.9 { for (j, v) in tid.iter_mut().enumerate() {
            if y * (if j < n { -1. } else { 1. }) > -0.3 && (x - tx[j % n]).abs() < 1.02 / n as f64 { *v += 0.05 * SLAG; }
        } }
        a += 0.05;
    }
    let glid = |u0: f64| { let g = kl(0., 1., (u - u0) / 4.); 0.7 * g + 0.3 * mjuk(g) };
    let (x3, x4) = (-0.85 + 1.7 * glid(24.45), 0.85 - 1.7 * glid(32.95));
    (0..2 * n).map(|j| {
        let egen = (j < n) == (z < 0.);
        let vit = if egen { mjuk((x3 - tx[j % n]) / 0.16 + 0.5) } else { mjuk((tx[j % n] - x4) / 0.16 + 0.5) };
        mix(0.45 * kl(0., 1., tid[j] / 0.9), 1., vit)
    }).collect()
}

/// ansiktet och posen ur banan: gapet med tänderna, leendet le med stjärnan gl, borsten i (x, y) eller sänkt
fn borstar(i: usize, [x, y, upp, gap, blund, le]: [f64; 6], ta: Vec<f64>, gl: f64, skum: f64, u: f64, t: f64) -> (Ansikte, Pose) {
    let r = &RIGG[i];
    let gn = (4. * PI * u).sin();   // två små gnugg per slag
    let mut f = r.blanda(&stangd(i, [0., 0.]), &borsta::gap(r, ta.clone(), [4. * x * upp, 1.], blund), gap);
    if le > 0. { f = r.blanda(&f, &flin(i, 0.), le); }
    f.ovrigt.insert("tander".into(), json!(ta));
    f.ovrigt.insert("glimt".into(), json!(gl));
    f.glad = [blund; 2];   // ögonen byter mellan öppna och glada bågar på 0,1 s (0,16 slag), aldrig i takt med munnens långsamma blandning
    let p = borsta::hall(r, mix(0.55, x + 0.04 * gn, upp), mix(1., y, upp), &[("borstNer", json!(185. * (1. - upp).powi(2))), ("borstV", json!(1.5 * gn * upp)),
        ("skum", json!(skum * upp)), ("bubblor", json!({ "k": upp * kl(0., 1., skum / 0.5), "t": t }))]);
    (f, p)
}
/// den egna rundan
fn egen(i: usize, u: f64, t: f64) -> (Ansikte, Pose) {
    let b = bana(i, u);
    let (mut f, mut p) = borstar(i, b, tander(i, u), kl(0., 1., (t - GLANS[i]) / 0.7), if i == 1 { 0.6 } else { ny(&[(6., 0.), (9., 0.6)], u) }, u, t);
    // tyngden på slaget, och lite med borsten på "hit och dit"; zebrans öron vickar i takt
    p.luta += b[2] * (0.8 * (PI * u).cos() + 1.5 * b[0] * stund(u, 17., 24., 1.));
    if i == 1 { let v = 6. * (PI * u).cos() * stund(u, 16., 24., 1.); p.oron = [p.oron[0] + v, p.oron[1] - v]; }
    f.luta += 2. * b[5];
    (f, p)
}
/// runda 4, alla tre i takt: tandleende, börjar borsta på "igång", små cirklar (ett varv per slag), sänker borstarna och ler
fn alla(i: usize, u: f64, t: f64) -> (Ansikte, Pose) {
    let k = ny(&[(7., 0.), (8.5, 1.)], u);   // gnugg → cirklar
    let mitt = if i == 2 { 0.55 * (PI * u / 4.).sin() * k } else { 0. };   // alligatorn går längs den långa raden
    let x = mitt + mix(0.4 * (PI * u).cos(), 0.3 * (2. * PI * u).cos(), k);
    let gap = ny(&[(2.2, 0.), (3., 1.)], u);
    let b = [x, 0.6 * (2. * PI * u).sin() * k, ny(&[(2.2, 0.), (3.2, 1.), (40., 1.), (41., 0.)], u), 1., (1. - ny(&[(2.2, 0.), (2.36, 1.)], u)).max(ny(&[(40.45, 0.), (40.61, 1.)], u)), (1. - gap).max(ny(&[(41., 0.), (42., 1.)], u))];
    let (f, mut p) = borstar(i, b, vec![1.; 2 * DJUR[i].n], kl(0., 1., (t - GLANS[3] - 0.35 * i as f64) / 0.7), ny(&[(3., 0.), (6., 0.6)], u), u, t);
    let v = b[2] * ny(&[(3., 0.), (5., 1.)], u);
    p.luta += 1.6 * v * (PI * u).cos();
    let ora = 3. * v * (PI * (u - 0.15)).cos();
    p.oron = [p.oron[0] + ora, p.oron[1] + ora];
    (f, p)
}
/// borstarna i muggen: tassen lyfter borsten lite och släpper den (scenen ritar den sedan), blicken följer med; munnen stängs före frågan
fn mugg(i: usize, t: f64) -> (Ansikte, Pose) {
    let (r, slapp) = (&RIGG[i], KLINK[i] - NER - FLYG[i]);
    let mut p = borsta::hall(r, 0.55, 1., &[("borstNer", json!(185. - 45. * stund(t, slapp - 0.3, slapp + 0.3, 0.3)))]);
    if t >= slapp { p.fram[0] = 0.85; }   // riggen ritar borsten bara över 0,85: nu är den scenens
    let mot = (0..3).map(|j| 7. * (HANDFAT[0] - DJUR[i].x).signum() * stund(t, KLINK[j] - NER - FLYG[j], KLINK[j] + 0.25, 0.25)).fold(0., |a: f64, b| if b.abs() > a.abs() { b } else { a });
    // tandleendet med öppna ögon som följer borsten som flyger; munnen stängs 2:21
    let mut f = flin(i, 0.);
    f.titt = [mot, -1.5 * mot.abs() / 7.];
    let mut f = r.blanda(&f, &stangd(i, [0., 0.]), mjuk((t - 141.) / 0.4));
    f.glad = [1. - mjuk((t - 136.65) / 0.1); 2];   // ögonen öppnas på 0,1 s före första kastet och är sedan öppna
    f.ovrigt.insert("tander".into(), json!(vec![1.; 2 * DJUR[i].n]));
    (f, p)
}
/// slutet: "Var är tänderna?" med stängda munnar, sex "Där är dom!", hoppet och vinkningen
fn slut(i: usize, t: f64) -> (Ansikte, Pose) {
    let r = &RIGG[i];
    let (sida, mut p) = (i as f64 - 1., r.pose0());
    if t < 148.5 {   // lutar huvudet lite, tittar på varandra ca 2:26 och tillbaka
        let titt = stund(t, 145.7, 147.3, 0.3);
        let mut f = stangd(i, [if i == 1 { 7. * (PI * (t - 145.7) / 0.8).sin() } else { -7. * sida } * titt, 0.]);
        f.luta += [3., -2., -3.][i] * mjuk((t - 142.6) / 0.8) * (1. - 0.6 * titt) + 1.2 * (PI * rad(t, 0.) / 2. + i as f64).sin();
        f.armar = [0.; 2];   // på rad: armarna intill kroppen
        return (f, p);
    }
    if t < 161. {
        let d = if t < 156. { DOM[i] } else { 0. };
        let mut f = flin(i, kl(0., 1., (t - d) / 0.7));
        if t >= 158.6 {   // kawaii-ögon: byts i en ruta (bågar och stora ögon går inte att blanda), huvudena lutar sig sedan mjukt mot varandra
            f = Ansikte { mun: f.mun, le: f.le, le_bred: f.le_bred, le_x: f.le_x, streck: f.streck, tungan: f.tungan, strack: f.strack, ovrigt: f.ovrigt.clone(), ..r.uttryck("kawaii") };
            p.luta -= 5. * sida * mjuk((t - 158.6) / 0.5);
        }
        f.luta += 1.5 * (2. * PI * (t - T0) / (4. * SLAG)).sin();
        if t >= 156. { f.armar = [0.; 2]; }   // på rad: armarna intill kroppen
        return (f, p);
    }
    if t < 163. {   // ett mjukt hopp tillsammans: huk, upp, landar på "dom" (162,0)
        let (huk, luft) = ((PI * kl(0., 1., (t - 161.1) / 0.35)).sin() + (PI * kl(0., 1., (t - 162.) / 0.35)).sin(), kl(0., 1., (t - 161.45) / 0.55));
        p.lyft = -4. * 55. * luft * (1. - luft);
        p.strack -= 0.05 * huk; p.bred += 0.04 * huk;
        p.armar = [14. * (PI * luft).sin(); 2];
        return (flin(i, 0.), p);
    }
    let mut f = r.uttryck("glad");
    f.titt = [0., 0.];
    vink(&f, &p, t - 163.1, 2.7, true)
}
/// andelen 0–1 av en sträcka som gås mellan tiderna a och b: 0,45 s mjuk start och inbromsning, jämn fart däremellan
fn fard(t: f64, a: f64, b: f64) -> f64 {
    let (d, r) = (b - a, 0.45);
    let (u, v) = (kl(0., d, t - a), 1. / (d - r));
    if u < r { v * u * u / (2. * r) } else if u < d - r { v * (u - r / 2.) } else { 1. - v * (d - u).powi(2) / (2. * r) }
}
/// ett steg är så här långt i rummet: stegens fas följer sträckan (som 112:s gång), så att fötterna inte glider
const STEG: f64 = 100.;
/// Öppningen: går in från kanten i lugn takt (högst ca 250 px/s, 2,4 steg/s) och vinkar på ekot. Lejonet stannar och tittar fram vid
/// vänstra kanten på raden; zebran kommer in från höger på ekot och alligatorn efter den på nästa rad. Sträckorna: (från tid, till tid, från x, till x).
fn in_(i: usize, t: f64) -> (Ansikte, Pose, f64) {
    let r = &RIGG[i];
    let ben: &[(f64, f64, f64, f64)] = [&[(7.6, 9.3, -215., 55.), (9.9, 11.9, 55., 400.)][..], &[(10.2, 15.3, 2130., 1010.)], &[(12.3, 15.6, 2150., 1500.)]][i];
    let lage = |t: f64| ben.iter().fold((ben[0].2, 0.), |(x, vag), &(a, b, x0, x1)| { let k = fard(t, a, b); (x + (x1 - x0) * k, vag + (x1 - x0).abs() * k) });
    let ((x, vag), fart) = (lage(t), (lage(t + 0.02).0 - lage(t - 0.02).0) / 0.04);
    let amp = kl(0., 1., fart.abs() / 120.);
    let (mut f, mut p) = r.steg(vag / STEG * 0.4167, amp, 0.6 * fart.signum() * amp, 0., &StegTal { luta: 3., boj: false });
    let in_at = (960. - ben[0].2).signum();
    if i == 0 { p.luta += 6. * stund(t, 9.1, 10.1, 0.4); }   // lutar sig in och tittar fram
    if amp < 0.05 { f.titt = [4. * in_at * (1. - mjuk((t - 15.3) / 0.3)), 0.]; }   // på plats: tittar på dem som kommer, sedan på tittaren
    let (f, p) = vink(&f, &p, t - 15.6, 1.8, false);
    (f, p, x)
}
/// djuret i vid tiden t: ansiktet, posen och var det står i rummet
fn lage(i: usize, t: f64) -> (Ansikte, Pose, f64) {
    let r = &RIGG[i];
    let (f, p, x) = if t < RUNDA[0] { in_(i, t) } else {
        let titta = |mot: usize| [6. * (DJUR[mot].x - DJUR[i].x).signum(), 0.];   // blicken mot den som borstar
        let vag = |mut p: Pose| { p.luta += 0.8 * (PI * rad(t, 0.)).cos(); p };   // de som väntar väger lite i takt
        let (f, p) = if t < RUNDA[i] { (stangd(i, titta(if t < RUNDA[1] { 0 } else { 1 })), vag(r.pose0())) }
            else if t < RUNDA[i + 1] { egen(i, rad(t, 2. + 6. * i as f64), t) }
            else if t < RUNDA[3] {   // väntar med borsten i tassen; zebran gör stora ögon när alligatorn gapar
                let mut f = stangd(i, titta(if t < RUNDA[2] { 1 } else { 2 }));
                if i == 1 { f = r.blanda(&f, &{ let mut g = r.uttryck("forvanad"); g.titt = f.titt; g }, stund(rad(t, 14.), 2.8, 7., 0.6)); }
                (f, vag(sankt(i)))
            }
            else if t < MUGGEN - 0.7 { alla(i, rad(t, 20.), t) }   // sista 0,7 s står de som i mugg(): lejonets kast börjar före klippet
            else if t < SLUT { mugg(i, t) }
            else { slut(i, t) };
        (f, p, DJUR[i].x)
    };
    // blinkningen: rena ögon (öppna eller slutna, inga halva ögonlock, som ser stränga ut); glada bågar och kawaii-ögon blinkar inte
    let f = if f.glad[0] > 0.5 || f.kawaii > 0.5 { f } else { r.rena_ogon(&f, t) };
    let (f, p) = r.vila(&f, &p, t);
    let p = liv(&f, &p, t);
    (f, p, x)
}

// ---------- ritningen ----------

/// en sak ur media/ med vit kant, övre vänstra hörnet i (x, y), z = kamerans zoom; inne ritar bilden (hela, klippt eller med något på)
fn sak_med<'a>(ctx: C<'_, 'a, '_>, fil: &str, id: &str, x: f64, y: f64, s: f64, z: f64, t: f64, inne: impl FnOnce(String, f64, f64) -> S<'a>) -> S<'a> {
    let Some(im) = ctx.get_image(fil) else { eprintln!("bilden saknas: {fil}"); return Svgr::empty() };
    let (w, h) = (im.metadata.width as f64, im.metadata.height as f64);
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) scale({s}) translate(-160 -160)")}>{v2::ram(id, (-160., -160., w + 320., h + 320.), s * z, t, inne(im.href().to_string(), w, h))}</g>)
}
fn sak<'a>(ctx: C<'_, 'a, '_>, fil: &str, x: f64, y: f64, s: f64, z: f64, t: f64, over: S<'a>) -> S<'a> {
    sak_med(ctx, fil, fil.trim_end_matches(".png"), x, y, s, z, t, |href, w, h| svgr!(<g><image href={href} width={w} height={h} />{over}</g>))
}
/// handfatet med 031:s kran i kod, x = mitten, y = foten
fn handfatet<'a>(ctx: C<'_, 'a, '_>, x: f64, y: f64, z: f64, t: f64) -> S<'a> {
    let d = "M698 168 L698 72 C698 30 672 14 646 14 C619 14 600 31 600 58 L600 72";
    let ratt: Vec<S<'a>> = [660., 736.].iter().map(|x| svgr!(<g><circle cx={*x} cy="150" r="24" fill="#e0705a" /><circle cx={*x} cy="150" r="20" fill="#f08e76" /><circle cx={x - 8.} cy="142" r="6" fill="#fff" opacity="0.75" /></g>)).collect();
    // bilden saknar vit kant på läppen där den gamla kranen satt (x 556–786)
    let kran = svgr!(<g><path d="M556 173 H786" stroke="#fff" stroke-width="5" /><rect x="664" y="156" width="68" height="24" rx="11" fill="#a9bfcf" />
        <path d={d} fill="none" stroke="#9fb6c8" stroke-width="40" stroke-linecap="round" /><path d={d} fill="none" stroke="#d6e4ee" stroke-width="31" stroke-linecap="round" />
        <path d="M687 158 L687 74 C687 42 668 27 646 26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.9" />
        <rect x="585" y="64" width="30" height="20" rx="7" fill="#9fb6c8" /><rect x="589" y="67" width="22" height="13" rx="5" fill="#c3d5e2" />{ratt}</g>);
    svgr!(<g>{golvskugga(x, y, 125.)}{sak(ctx, "handfatet-utan-kran.png", x - 401. * HF, y - 769. * HF, HF, z, t, kran)}</g>)
}
/// djuret med fötterna på (x, MARK), med sin skugga på väggen och golvet
fn djur<'a>(ctx: C<'_, 'a, '_>, i: usize, x: f64, z: f64, f: &Ansikte, p: &Pose, t: f64) -> S<'a> {
    let (s, vb) = (skala(i), v2::VB);
    let inne = v2::rita(DJUR[i].mapp, ctx, f, p, s * z, t, vb).expect("figurens feature");
    let upp = -p.lyft * s;   // i luften: skuggan på golvet krymper lite
    svgr!(<g>{vaggskugga(x - 150., MARK - KROPP + 10. - upp, 300., KROPP - 40., 150., 16.)}{golvskugga(x, MARK, 165. - 0.5 * upp)}
        <g transform={format!("translate({x:.2} {MARK}) scale({s}) translate({} {})", vb.0 - 512., vb.1 - RIGG[i].fotter)}>{inne}</g></g>)
}
/// en lös tandborste: borsthuvudets mitt i h, v = riktningen från greppet mot huvudet (grader, 0 åt höger, −90 uppåt). Liggande
/// (ligger = true) har den huvudet åt vänster och borsten uppåt, och kan ha en rand tandkräm (0–1).
fn borste_los<'a>(ctx: C<'_, 'a, '_>, id: &str, h: [f64; 2], v: f64, ligger: bool, kram: f64, z: f64, t: f64) -> S<'a> {
    let rand = if kram > 0. { svgr!(<svg x="30" y="-18" width={26. + 152. * kram} height="60" viewBox={format!("30 -18 {} 60", 26. + 152. * kram)}>
        <path d="M48 16 q24 -22 48 0 t48 0 t48 0" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" />
        <path d="M48 16 q24 -22 48 0 t48 0 t48 0" fill="none" stroke="#8fe3d2" stroke-width="10" stroke-linecap="round" /></svg>) } else { Svgr::empty() };
    // bildens huvud (115, 95), greppet (700, 150): riggen ritar den spegelvänd, så även här när den inte ligger
    let vrid = if ligger { String::new() } else { format!(" rotate({:.2}) scale(-1 1)", v + 5.37) };
    svgr!(<g transform={format!("translate({:.2} {:.2}){vrid} translate({} {})", h[0], h[1], -115. * BORST_S, -95. * BORST_S)}>{
        sak_med(ctx, "tandborsten.png", id, 0., 0., BORST_S, z, t, |href, w, hh| svgr!(<g><image href={href} width={w} height={hh} />{rand}</g>))}</g>)
}
/// tandraden uppe i bild: fyra små tänder, en per runda, vit när rundan är klar. Ligger på bildytan, uppe till höger i alla utsnitt
/// (mitt i bild krockar den med huvudet i ansiktsbilderna). Tonas in under bild 01 och bort 2:20,5.
fn tandraden<'a>(t: f64) -> S<'a> {
    let op = mjuk((t - 7.8) / 0.8) * (1. - mjuk((t - 140.5) / 0.8));
    if op <= 0. { return Svgr::empty(); }
    let d = "M-46 -28 C-46 -62 -20 -66 0 -54 C20 -66 46 -62 46 -28 C46 0 37 18 33 42 C29 64 13 64 9 42 C6 26 -6 26 -9 42 C-13 64 -29 64 -33 42 C-37 18 -46 0 -46 -28Z";
    let tand: Vec<S<'a>> = (0..4).map(|i| {
        let vit = mjuk((t - GLANS[i]) / 0.3);
        // den nya tanden växer till när den blir vit, och alla fyra glänser till när den sista är klar
        let puls = 1. + 0.28 * (PI * kl(0., 1., (t - GLANS[i]) / 0.6)).sin() + 0.18 * (PI * kl(0., 1., (t - GLANS[3] - 0.6 - 0.12 * i as f64) / 0.5)).sin();
        svgr!(<g transform={format!("translate({} 92) scale({:.3})", 1650. + 98. * (i as f64 - 1.5), 0.78 * puls)}>
            <path d={d} fill="#fff" stroke="#fff" stroke-width="17" stroke-linejoin="round" /><path d={d} fill="#f2e2ac" stroke="#c9b069" stroke-width="5" stroke-linejoin="round" />
            <g opacity={vit}><path d={d} fill="#ffffff" stroke="#a9cfdc" stroke-width="5" stroke-linejoin="round" />
                <path d="M-29 -28 C-29 -42 -22 -46 -14 -46" fill="none" stroke="#cfeeff" stroke-width="9" stroke-linecap="round" /></g></g>)
    }).collect();
    svgr!(<g opacity={op}>{tand}</g>)
}
/// en glansstjärna (fyra uddar), storleken r
fn stjarna<'a>(x: f64, y: f64, r: f64) -> S<'a> {
    if r <= 0.5 { return Svgr::empty(); }
    let d = format!("M0 {0} Q0 0 {1} 0 Q0 0 0 {1} Q0 0 {0} 0 Q0 0 0 {0}Z", -r, r);
    svgr!(<g transform={format!("translate({x:.1} {y:.1})")}><path d={d.clone()} fill="#fff" stroke="#bfe6f5" stroke-width={0.14 * r} stroke-linejoin="round" /><circle r={0.2 * r} fill="#fff" /></g>)
}

/// Rummets ljus och djup i kod (plattan är bara vägg och golv): ljusfläck på väggen (mitten och radier), mörkare vägg ner mot golvet, varmt golv, skugga längs väggen.
fn rummet<'a>(ctx: C<'_, 'a, '_>, [lx, ly, lrx, lry]: [f64; 4]) -> S<'a> {
    svgr!(<g>
        {ctx.get_image("badrummet-v1.jpeg").map(|im| svgr!(<image href={im.href()} width="1920" height="1080" preserveAspectRatio="xMidYMid slice" />))}
        <ellipse cx={lx} cy={ly} rx={lrx} ry={lry} fill="url(#ljus)" />
        <rect y="560" width="1920" height="258" fill="url(#vaggfot)" />
        <rect y="818" width="1920" height="262" fill="url(#golv)" />
        <rect y="816" width="1920" height="46" fill="url(#golvskugga)" />
    </g>)
}
/// skuggan på golvet under något som står där: x = mitten, y = fotlinjen
fn golvskugga<'a>(x: f64, y: f64, rx: f64) -> S<'a> { svgr!(<ellipse cx={x + 0.08 * rx} cy={y + 2.} rx={rx} ry={0.14 * rx} fill="url(#sk)" />) }
/// skuggan på väggen bakom något som hänger eller står framför den: rutan (x, y, b, h) med hörnradien r, flyttad snett ner åt höger
fn vaggskugga<'a>(x: f64, y: f64, b: f64, h: f64, r: f64, d: f64) -> S<'a> {
    svgr!(<g clip-path="url(#vagg)"><rect x={x + 0.7 * d} y={y + d} width={b} height={h} rx={r} fill="#1c5b60" opacity="0.26" filter="url(#mjuk)" /></g>)
}
/// såpbubblor som svävar sakta framför väggen i de nära bilderna (bildytans px): [x, y, radie]
fn bubblor<'a>(t: f64) -> S<'a> {
    const B: [[f64; 3]; 6] = [[190., 250., 40.], [335., 505., 19.], [150., 700., 27.], [1745., 300., 30.], [1560., 215., 15.], [1800., 610., 44.]];
    let alla: Vec<S<'a>> = B.iter().enumerate().map(|(i, &[x, y, r])| svgr!(<g transform={format!("translate({:.1} {:.1})", x + 9. * (0.31 * t + 2. * i as f64).sin(), y - 14. * (0.23 * t + 1.3 * i as f64).sin())}>
        <circle r={r} fill="#eafffb" fill-opacity="0.16" stroke="#f3fffd" stroke-opacity="0.75" stroke-width={0.09 * r + 1.5} />
        <path d={format!("M{} {} A{} {} 0 0 1 {} {}", -0.62 * r, -0.2 * r, 0.65 * r, 0.65 * r, -0.2 * r, -0.62 * r)} fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width={0.14 * r} stroke-linecap="round" />
    </g>)).collect();
    svgr!(<g>{alla}</g>)
}

/// Helbildens rum: Sannas val 2026-12-24 (handfatet mellan lejonet och zebran, skåpet och tavlan uppe till vänster, handduken till höger,
/// ankan i förgrunden, ingen matta). Muggen och tuben står på handfatets läpp, så att borstarna når muggen i bild 46.
fn helbild<'a>(ctx: C<'_, 'a, '_>, l: &[(Ansikte, Pose, f64); 3], z: f64, t: f64) -> Vec<S<'a>> {
    // väggsaken med sin skugga: (fil, x, y, bredd i bild, bildens bredd och höjd, hörnradie, lutning)
    let pa_vagg = |fil: &'static str, x: f64, y: f64, bred: f64, (w, h): (f64, f64), r: f64, v: f64| { let s = bred / w;
        svgr!(<g transform={format!("rotate({v} {} {})", x + bred / 2., y + s * h / 2.)}>{vaggskugga(x + 6., y + 10., bred - 12., s * h - 20., r, 10.)}{sak(ctx, fil, x, y, s, z, t, Svgr::empty())}</g>) };
    let anka = |x: f64, y: f64, bred: f64| svgr!(<g>{golvskugga(x + bred / 2., y + 0.9 * bred, 0.55 * bred)}{sak(ctx, "badanka.png", x, y, bred / 716., z, t, Svgr::empty())}</g>);

    // tuben i öppningen (bild 00): lyfter från korken (plopp 1,5), glider över borsten, lutar sig och klämmer (plupp 4,0), ställer sig på korken igen
    let (dx, dy, vrid) = (ny(&[(2., 0.), (3.3, -139.), (4.6, -139.), (5.9, 0.)], t), ny(&[(1.5, 0.), (2., -95.), (5.9, -95.), (6.4, 0.)], t), ny(&[(3.2, 0.), (3.8, -25.), (4.5, -25.), (5.2, 0.)], t));
    let klam = 0.07 * ((PI * kl(0., 1., (t - 1.1) / 0.4)).sin() + (PI * kl(0., 1., (t - 3.9) / 0.6)).sin() + (PI * kl(0., 1., (t - 6.4) / 0.3)).sin());
    let del = |id: &'static str, y0: f64, hojd: f64, tr: String| svgr!(<g transform={tr}>{sak_med(ctx, "tandkramen.png", id, TUB[0], TUB[1], TUB_S, z, t,
        |href, w, h| svgr!(<svg y={y0} width={w} height={hojd} viewBox={format!("0 {y0} {w} {hojd}")}><image href={href} width={w} height={h} /></svg>))}</g>);
    let (mx, my) = (TUB[0] + 23., TUB[1] + 594. * TUB_S);   // tubens öppning, där korken sitter
    let tub = svgr!(<g>{del("kork", 594., 147., String::new())}
        {del("tub", 0., 594., format!("translate({dx:.2} {dy:.2}) rotate({vrid:.2} {mx} {my}) translate({mx} {my}) scale({:.3} {:.3}) translate({} {})", 1. + klam, 1. - klam, -mx, -my))}</g>);

    // borstarna: en ligger över muggen med tandkrämen tills lejonet tar den (klippet 0:17,5); i bild 46 flyger de i en båge från tassarna
    // över muggens kant och ner bakom dess framsida
    let (mut i_muggen, mut i_luften) = (vec![], vec![]);
    if t < RUNDA[0] { i_luften.push(borste_los(ctx, "borste", [575., MUGG[1] - 16.], 0., true, kl(0., 1., (t - 3.95) / 0.5), z, t)); }
    for i in 0..3 {
        let slapp = KLINK[i] - NER - FLYG[i];
        if t < slapp { continue; }
        // starten: borsthuvudet där riggen ritade det när tassen släppte
        let (f, p) = mugg(i, slapp);
        let ((cx, m), sy) = (mun(i, &f), f.strack + p.strack);
        let bm = delar::borst_mal(&p, cx, m);
        let a = ut(i, DJUR[i].x, [bm[0], RIGG[i].fotter + sy * (bm[1] - RIGG[i].fotter)]);
        let (plats, lut) = ([MUGG[0] + 39. + 16. * (i as f64 - 1.), MUGG[1] - 48. - if i == 1 { 10. } else { 0. }], -90. + 9. * (i as f64 - 1.));
        let over = [plats[0], MUGG[1] - 118.];   // hela borsten ovanför muggens kant
        let id = ["borste-0", "borste-1", "borste-2"][i];
        if t < KLINK[i] - NER {
            // bågen går ut åt sidan från magen (bort från muggen), upp utanför kroppen och över det egna huvudet, aldrig framför ansiktet
            let (q, sida) = ((t - slapp) / FLYG[i], if i == 0 { -1. } else { 1. });
            let (k, b1, b2) = (0.6 * q + 0.4 * mjuk(q), [DJUR[i].x + sida * [340., 300., 420.][i], a[1] - [40., 40., 20.][i]], [DJUR[i].x + sida * [150., 230., 260.][i], [150., 0., -60.][i]]);
            let pa = |j: usize| (1. - k).powi(3) * a[j] + 3. * (1. - k).powi(2) * k * b1[j] + 3. * (1. - k) * k * k * b2[j] + k.powi(3) * over[j];
            i_luften.push(borste_los(ctx, id, [pa(0), pa(1)], mix(-20., lut, mjuk(q)), false, 0., z, t));
        } else {
            let k = mjuk((t - (KLINK[i] - NER)) / NER);
            i_muggen.push(borste_los(ctx, id, [plats[0], mix(over[1], plats[1], k)], lut, false, 0., z, t));
        }
    }
    // gnistorna kring hoppet (bild 51f)
    let gnistor: Vec<S<'a>> = [[250., 330., 0.], [640., 250., 0.25], [820., 420., 0.6], [1230., 300., 0.15], [1330., 470., 0.75], [1690., 380., 0.4], [1000., 200., 0.9], [460., 190., 0.5]].iter()
        .map(|&[x, y, d]| stjarna(x, y, 30. * (PI * kl(0., 1., (t - 161.2 - d) / 0.8)).sin())).collect();

    vec![
        pa_vagg("vaggskap.png", 150., 176., 300., (945., 623.), 14., 0.),
        pa_vagg("tavlan.png", 530., 222., 170., (680., 679.), 20., -3.),
        pa_vagg("handduk-krok.png", 1702., 236., 184., (538., 1033.), 50., 0.),
        handfatet(ctx, HANDFAT[0], HANDFAT[1], z, t),
        svgr!(<g>{i_muggen}</g>),
        sak(ctx, "tandborstmuggen.png", MUGG[0], MUGG[1], 78. / 758., z, t, Svgr::empty()),
        tub,
        svgr!(<g>{(0..3).map(|i| djur(ctx, i, l[i].2, z, &l[i].0, &l[i].1, t)).collect::<Vec<_>>()}</g>),
        anka(1195., 940., 130.),
        svgr!(<g>{i_luften}{gnistor}</g>),
    ]
}

pub struct Filmen { ljud: Vec<Ljud> }
impl Filmen {
    pub fn new() -> Self {
        let ef = |fil: &str, t: f64, vol: f64| json!({ "fil": format!("assets/ljud/effekter/{fil}.m4a"), "t": t, "vol": vol });
        let mut l = vec![ef("plopp/plopp-1", 1.5, 1.0), ef("plupp/plupp-1", 3., 1.6)];   // plupp-filen har 1 s tystnad före ljudet: det hörs 4,0
        // borstljudet: från borsten kommer upp till den sänks, i varje runda (alla tre i runda 4)
        for (a, b, vol) in [(20.6, 42.6, 1.2), (47.5, 72.4, 1.2), (80.6, 102.4, 1.2), (109.2, 132.5, 1.5)] {
            l.push(json!({ "fil": "assets/ljud/effekter/skrubb/skrubb-1.m4a", "t": a, "vol": vol, "langd": b - a, "loop": true, "fadeIn": 0.3, "fade": 0.4 }));
        }
        for t in SVEP { l.push(ef("tindra/tindra-4", t, 0.9)); }
        for (i, t) in GLANS.iter().enumerate() { l.push(ef("tindra/tindra-3", *t, 1.0)); if i == 3 { for j in 1..3 { l.push(ef("tindra/tindra-3", t + 0.35 * j as f64, 1.0)); } } }
        for t in DOM { l.push(ef("tindra/tindra-3", t, 1.0)); }
        l.push(ef("tindra/tindra-4", 161.2, 0.9));
        // muggklinket när borsten når muggens botten (filerna har 0,03 s tystnad före anslaget)
        for (i, t) in KLINK.iter().enumerate() { l.push(ef(&format!("mugg-klink/mugg-klink-{}", i + 2), *t - 0.03, [1.8, 2.4, 1.8][i])); }   // ca 17 dB under sången
        let mut ljud = ljud::las(&serde_json::Value::from(l).to_string(), ROT);
        // sången orörd från t = 0: full styrka, ingen toning, aldrig klippt
        ljud.insert(0, Ljud { namn: "sang.m4a".into(), fil: "avsnitt/113-borsta-tanderna-i-tva-minuter/sang.m4a".into(), t0: 0., t1: None, vol: 1., fin: 0., fut: 0. });
        Filmen { ljud }
    }
    pub fn ljudmapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, ROT, "borsta113") }
}
impl Default for Filmen { fn default() -> Self { Self::new() } }

impl Video for Filmen {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames((LANGD * Self::FPS as f64).round() as usize) }
    fn audio(&self) -> AudioMap<'_> {
        AudioMap::from(self.ljud.iter().map(|l| {
            let sp = AudioTrack::new(&l.namn, match l.t1 { Some(e) => Second(l.t0)..Second(e), None => Second(l.t0)..Eof }).volume(l.vol);
            if l.namn == "sang.m4a" { sp } else { sp.fade_in(l.fin).fade_out(l.fut) }
        }).collect::<Vec<_>>())
    }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.index as f64 / Self::FPS as f64;
        let utsnitt = BILDER[BILDER.iter().rposition(|b| b.0 <= t + 1e-6).unwrap_or(0)].1;
        let mut l = [0, 1, 2].map(|i| lage(i, t));
        // lejonets pose "borstar" har hand 1: riggen visar då bara handen med tonad rot (-klapp), och i närbild ser tassen lös ut mot
        // manen. Med hand 0 ritas hela armen framför kroppen (som zebrans och alligatorns); dess nedre ände är gömd bakom handfatet
        // eller under bildkanten i närbilderna, men inte i helbild, så där står hand 1 kvar.
        if matches!(utsnitt, Ansikte(0) | Mun(0)) { l[0].1.hand = 0.; }
        let nara = MARK - KROPP + (540. - 65.) / 2.8;   // ansiktet: hjässan 6 % från överkanten vid zoom 2,8
        let ([z, cx, cy], ljus, lager, over): ([f64; 3], [f64; 4], Vec<S<'a>>, S<'a>) = match utsnitt {
            Hel => ([1., 960., 540.], [960., 400., 980., 560.], helbild(ctx, &l, 1., t), Svgr::empty()),
            Handfat => ([3.3, 672., 590.], [672., 560., 520., 400.], helbild(ctx, &l, 3.3, t), Svgr::empty()),
            Ansikte(i) | Mun(i) => {
                // djuret ensamt, handfatet ett steg närmare kameran (MARK + 30) så att kranen inte hamnar intill munnen
                let ((m, rx), mun_bild) = (gapet(i, 960.), matches!(utsnitt, Mun(_)));
                let k = if !mun_bild { [2.8, 960., nara] } else if i == 2 { [MUN_Z[2], 960., m[1] - 2.] } else { [MUN_Z[i], 960. + MUN_X[i], MARK - KROPP - 25. + 540. / MUN_Z[i]] };
                // glanssvepet över tandraden på "ren och vit": en stjärna från kant till kant, två små efter
                let svep: Vec<S<'a>> = (0..3).map(|j| { let q = (t - SVEP.iter().cloned().fold(f64::MIN, |a, s| if s <= t { s } else { a }) - 0.12 * j as f64) / 0.8;
                    if !(0. ..1.).contains(&q) || t >= SLUT { Svgr::empty() } else { stjarna(m[0] + rx * (2. * q - 1.), m[1] - 0.2 * rx.min(40.) + 6. * j as f64, [30., 17., 11.][j] / (k[0] / 2.8) * (PI * q).sin()) } }).collect();
                (k, [960., 600., 600., 420.], vec![djur(ctx, i, 960., k[0], &l[i].0, &l[i].1, t), handfatet(ctx, 960., MARK + 30., k[0], t), svgr!(<g>{svep}</g>)],
                    if t < MUGGEN { bubblor(t) } else { Svgr::empty() })
            }
            Tre => (TRE, [960., 620., 820., 480.], (0..3).map(|i| djur(ctx, i, TRIO[i], TRE[0], &l[i].0, &l[i].1, t)).collect(), Svgr::empty()),
        };
        // titeln över öppningen (ingen egen introbild)
        let titel = { let op = mjuk(t / 0.6) * (1. - mjuk((t - 4.6) / 0.7));
            if op > 0. { let text = |fyll: &'static str, kant: f64| svgr!(<text x="960" y="170" font-family="Fredoka" font-weight="600" font-size="120" text-anchor="middle" fill={fyll} stroke={fyll} stroke-width={kant} stroke-linejoin="round">"Borsta tänderna"</text>);
                svgr!(<g opacity={op}><g opacity="0.3" transform="translate(0 5)">{text("#12383c", 16.)}</g>{text("#ffffff", 0.)}</g>) } else { Svgr::empty() } };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width={WIDTH} height={HEIGHT} viewBox="0 0 1920 1080">
            <defs>
                <radialGradient id="ljus"><stop offset="0" stop-color="#f4fff2" stop-opacity="0.30" /><stop offset="0.55" stop-color="#f4fff2" stop-opacity="0.10" /><stop offset="1" stop-color="#f4fff2" stop-opacity="0" /></radialGradient>
                <linearGradient id="vaggfot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c5b60" stop-opacity="0" /><stop offset="1" stop-color="#1c5b60" stop-opacity="0.20" /></linearGradient>
                <linearGradient id="golv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e2c4" stop-opacity="0.25" /><stop offset="1" stop-color="#eed9b4" stop-opacity="0.75" /></linearGradient>
                <linearGradient id="golvskugga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d7f80" stop-opacity="0.08" /><stop offset="1" stop-color="#3d7f80" stop-opacity="0" /></linearGradient>
                <radialGradient id="sk"><stop offset="0" stop-color="#3b3024" stop-opacity="0.34" /><stop offset="0.6" stop-color="#3b3024" stop-opacity="0.16" /><stop offset="1" stop-color="#3b3024" stop-opacity="0" /></radialGradient>
                <radialGradient id="vinjett" gradientUnits="userSpaceOnUse" cx="960" cy="500" r="1150"><stop offset="0.6" stop-color="#12383c" stop-opacity="0" /><stop offset="1" stop-color="#12383c" stop-opacity="0.13" /></radialGradient>
                <filter id="mjuk" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="11" /></filter>
                <clipPath id="vagg"><rect width="1920" height="817" /></clipPath>
            </defs>
            <g transform={format!("scale({z}) translate({:.2} {:.2})", 960. / z - cx, 540. / z - cy)}>
                {rummet(ctx, ljus)}
                {lager}
            </g>
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            {over}
            {tandraden(t)}
            {titel}
            {kritiris(t, 162.5, [1010., 640.])}
        </svg>)
    }
}
