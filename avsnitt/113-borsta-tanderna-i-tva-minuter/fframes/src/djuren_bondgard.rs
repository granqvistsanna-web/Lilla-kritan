//! 116 Borsta tänderna på bondgården: åsnan (roll 0, uppe), hunden (1, nere) och hästen (2, den långa tandraden) i stället för 113:s
//! djur. Samma film, samma tabeller som djuren.rs (där står vad varje tal är). Byggs med `--features bondgard --bin borsta116`.
use fframes::include_media_dir;
use kritan::{rigg::{Ansikte, Rigg}, v2};
use serde_json::json;

include_media_dir!(pub struct Bilder, "media-bondgard-matt");
pub const NAMN: &str = "borsta116";
/// Sannas tagning (2026-12-25), orörd
pub const SANG: &str = "avsnitt/116-borsta-tanderna-pa-bondgarden/sang-original.mp3";
/// 113:s scentider på den här sången (scentid i video.rs), mätta i takten: slaget 0,6156 s (97,5 bpm, 113 har 96) och introt två
/// takter i stället för tre. Tiderna per rad står i avsnittets rader.txt.
pub const KARTA: &[[f64; 4]] = &[
    [0., 2.62, 0., 2.59], [2.62, 4.49, 4.5, 6.42],                       // titeln fyra slag, närbilden på tuben tre (hoppar över lyftet)
    [4.49, 15., 6.46, 17.704],                                           // rutschkanan
    [15., 44.68, 17.704, 47.685], [44.68, 74.31, 47.685, 77.665],        // åsnan, hunden
    [74.31, 103.9, 77.665, 107.646], [103.9, 133.37, 107.646, 137.627],  // hästen, alla tre
    [133.37, 143.12, 137.627, 147.55],                                   // borstarna i muggen, "Var är tänderna?"
    // mellanspelet, 18 s utan sång: en i taget tar bort tassarna, fyra slag var, stjärnan på slaget; sedan bubbelstudsen
    [143.12, 144.4, 148.5, 149.5], [144.4, 145.58, 149.5, 151.], [145.58, 146.86, 151., 152.], [146.86, 148.04, 152., 153.5],
    [148.04, 149.32, 153.5, 154.5], [149.32, 150.5, 154.5, 155.98], [150.5, 154.76, 158.5, 162.8],
    [154.76, 160.05, 170.106, 175.473],                                  // tittut till, alla på en gång på "Där är dom!"
    [160.05, 164.8, 163., 166.515],                                      // "Hej då!", irisen på sista slaget
];

pub struct Djur { pub mapp: &'static str, pub topp: f64, pub n: usize, pub x: f64 }
pub const DJUR: [Djur; 3] = [
    Djur { mapp: "asnan-ake", topp: 182., n: 4, x: 400. },
    Djur { mapp: "hunden-hugo", topp: 206., n: 4, x: 1010. },
    Djur { mapp: "hasten-hulda", topp: 162., n: 8, x: 1440. },
];
/// hästens långa rad (Sanna 2026-12-25: "can horse mouth be smaller but more teeth seen back in mouth"): munnen är bara lite bredare än i
/// riggen, och raden går i stället i en båge in i munnen, åtta tänder och en kindtand till på var sida (delar::tand_bage, bara i filmen)
const LANG: [[f64; 4]; 2] = [[78., 54., 0.55, 471.], [74., 34., 1., 452.]];
pub fn rigg(i: usize) -> Rigg {
    let mut r = v2::rigg(DJUR[i].mapp).expect("figurens feature");
    if i == 2 {
        r.d["UTTRYCK"]["gapar"]["mun"] = json!(LANG[0]);
        r.d["UTTRYCK"]["flinar"]["mun"] = json!(LANG[1]);
        r.d["NEUTRAL"]["tander"] = json!(vec![1.; 16]);
        r.d["NEUTRAL"]["tandBage"] = json!(1.);
    }
    r
}
pub fn mun(i: usize, f: &Ansikte) -> (f64, [f64; 4]) {
    let ([rx, ry, d, my], x) = (f.mun, f.le_x);
    match i {
        0 => (510. + x, [rx * (1. + 0.7 * d), ry * (1. + 0.25 * d), d, my + 18.]),   // ake.rs oppen_mun: glada munnar blir breda
        1 => (512. + x, f.mun),
        _ => (514. + x, [rx, ry, d, my + 86.]),
    }
}
/// ake.rs räknar borsten ur munnen före breddningen
pub fn borst_mun(i: usize, f: &Ansikte) -> (f64, [f64; 4]) {
    if i == 0 { (511. + f.le_x, [f.mun[0], f.mun[1], f.mun[2], f.mun[3] + 18.]) } else { mun(i, f) }
}

pub const LED: [[f64; 2]; 3] = [[257., 560.], [211., 578.], [205., 557.]];
pub const ARM_V: [f64; 3] = [130., 135., 135.];
pub const ARM_L: [f64; 3] = [100., 70.4, 70.4];
/// lägre fästen än i 113: de korta armarna pekar då uppåt mot munnen i stället för att lägga sin tonade rot över borsten
pub const FASTE: [[f64; 2]; 3] = [[45., 95.], [90., 50.], [85., 125.]];
/// armens riktning när tassen är nära fästet, [x, y, avståndet där den tonat ut] i figurens ruta (vinkel_uppe i video.rs): uppåt, roten
/// nedanför borsten
pub const NARA: [[f64; 3]; 3] = [[0., -80., 1e9]; 3];
pub const HAND: [f64; 3] = [1.; 3];
pub const KAST_V: [f64; 3] = [210., 210., 205.];
pub const KAST_BV: [f64; 3] = [-80., -80., -75.];

/// tittut: tassarna möts mitt på munnen och täcker den, under nosen (hundens) och näsborrarna
pub const TASS: [[f64; 4]; 3] = [[34., 496., -72., 86.], [27., 455., -72., 64.], [27., 530., -72., 64.]];
pub const ARMBILD: [[&str; 2]; 3] = [["ake-arm-l-fram.png", "ake-arm-r-fram.png"], ["hugo-arm-l-fram.png", "hugo-arm-r-fram.png"], ["hulda-arm-l-fram.png", "hulda-arm-r-fram.png"]];
pub const LED_R: [[f64; 2]; 3] = [[758., 560.], [809., 574.], [807., 557.]];

pub const LANG_UT: f64 = 0.72;
pub const MUN_Z: [f64; 3] = [3.5, 3.5, 3.5];
pub const MUN_X: [f64; 3] = [48., 10., 40.];
pub const TAND_Z: [f64; 3] = [11., 12.5, 11.];
pub const TAND_Y: [f64; 3] = [-6., 14., 0.];
pub const ANS_Z: [f64; 3] = [2.17, 2.8, 2.8];
/// åsnans öron ryms i bilden, därför vidare zoom och kameran högre upp (inte högre än så: tavlans underkant hänger på y 362)
pub const ORON: [f64; 3] = [85., 0., 12.];
pub const ANS_X: [f64; 3] = [57., -65., 137.];
pub const SLUT_X: [f64; 3] = [0., 0., -70.];
pub const SKEN: [bool; 3] = [false; 3];
pub const SVANS: [f64; 3] = [0.; 3];
/// kroppens underkant i sittposen mot fotlinjen (åsnan sjunker 84 px när den sitter, de andra 48)
pub const SITS: [f64; 3] = [8., 42., 41.];
/// hundens öron är breda och åsnans långa: glesare rad och lite vidare bild än i 113
pub const TRIO_D: f64 = 352.;
pub const TRE: [f64; 3] = [1.6, 982., 686.];
pub const RUNT: [f64; 3] = [1.6, 982., 690.];
/// vinkningens höjd (1 = riggens): hundens korta arm lyfts lägre, annars försvinner den bakom örat
pub const VINK: [f64; 3] = [1., 0.7, 1.];
