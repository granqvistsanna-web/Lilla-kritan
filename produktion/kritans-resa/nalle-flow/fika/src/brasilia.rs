//! Brasilias saker (131, PLATS=brasilia): det varma ostbrödet, mangon som gungar på sin kvist, och sjön med de tre vita bågarna.
//! Repliker: avsnitt/131-bussen-till-brasilia/rost-3-fika.txt. Längderna: ../../stopp/src/brasilia_rader.rs. Bilderna: ../../stopp/klipp-brasilia.py.
use crate::{mjuk, Liv, Sak};
use fframes::Svgr;
use kresa_stopp::{brasilia_matt::*, brasilia_rader::*};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "brasilia-ostbrod-fika.png", kontur: include_str!("../data/form-brasilia-ostbrod-kontur.json"), wh: BROD_WH, s: 600. / BROD_WH[0], mitt: [1225., 570.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [560., 410.], linje: "hsl(24 60% 26%)", rit: 4.4, vanta: [410., -280.], liv: Liv::Ostbrod, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "brasilia-mango-fika.png", kontur: include_str!("../data/form-brasilia-mango-kontur.json"), wh: MANGO_WH, s: 640. / MANGO_WH[1], mitt: [1225., 520.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [550., 420.], linje: "hsl(14 65% 28%)", rit: 4.8, vanta: [420., -220.], liv: Liv::Mango, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "brasilia-sjo-fika.png", kontur: include_str!("../data/form-brasilia-sjo-kontur.json"), wh: SJO_WH, s: 860. / SJO_WH[0], mitt: [1225., 590.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [590., 410.], linje: "hsl(208 70% 26%)", rit: 5.0, vanta: [440., -290.], liv: Liv::Bagar, fraga: R35, namn: R36, fakta: R37 },
];
/// mjuk ånga stiger ur brödet, som ur croissanten i Paris: tre slingor som bildas, vajar och löses upp
pub fn anga<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let k = &SAKER[0]; let y0 = k.mitt[1] - 0.5 * k.s * k.wh[1] + 26.;
    let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| { let f = i as f64; let u = (t - liv - 0.15 - 0.55 * f) / 2.6; if u <= 0. { return None; }
        let v = u.fract(); let x = k.mitt[0] + 120. * (f - 1.); let y = y0 + 34. * (f - 1.).abs() - 90. * v; let w = 18. * (TAU * (0.6 * u + 0.3 * f)).sin();
        Some(fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} -32 0 -64 q{:.1} -32 0 -64", 32. + w, -32. - w)} fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" opacity={0.72 * (PI * v).sin()} />)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// mangon gungar lugnt på sin kvist, kring kvistens fäste överst (grader)
pub fn gunga(u: f64) -> f64 { 5.5 * (TAU * u / 2.6).sin() * mjuk(u / 0.5) }
/// när var och en av bågarna ritas (efter `liv`), och hur länge. Ljudet: ../../ljud/bygg-brasilia.py
pub const BAGE_T: [f64; 3] = [0.25, 0.95, 1.65];
const RITAS: f64 = 0.5;
/// alla tre bågarna är ritade, sedan säger Malin 37
pub const FRAMME: f64 = BAGE_T[2] + RITAS + 0.3;
/// tre vita kritbågar hoppar över sjön, en i taget, med brobanan under
pub fn bagar<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[2]; let px = |x: f64, y: f64| [k.mitt[0] + k.s * k.wh[0] * (x - 0.5), k.mitt[1] + k.s * k.wh[1] * (y - 0.5)];
    let (a, b) = (px(SJO_BRO[0], SJO_BRO[1]), px(SJO_BRO[2], SJO_BRO[1])); let w = (b[0] - a[0]) / 3.; let r = w / 2. - 7.; let l = PI * r;
    let v: Vec<Svgr<'a>> = BAGE_T.iter().enumerate().filter(|q| u > *q.1).map(|(i, &s)| { let f = mjuk((u - s) / RITAS); let (x, y) = (a[0] + w * i as f64 + 7., a[1]); let d = format!("M{x:.1} {y:.1} a{r:.1} {r:.1} 0 0 1 {:.1} 0", 2. * r);
        fframes::svgr!(<g><path d={d.clone()} fill="none" stroke="#3E86B4" stroke-width="27" stroke-linecap="round" stroke-dasharray={format!("{:.1} {:.1}", l * f + 0.1, 2. * l)} opacity="0.35" /><path d={d} fill="none" stroke="#FFFDF6" stroke-width="20" stroke-linecap="round" stroke-dasharray={format!("{:.1} {:.1}", l * f + 0.1, 2. * l)} /></g>) }).collect();
    let bana = mjuk((u - BAGE_T[0]) / (BAGE_T[2] + RITAS - BAGE_T[0])); let y = a[1] - 0.42 * r;
    fframes::svgr!(<g><path d={format!("M{:.1} {y:.1} H{:.1}", a[0] - 20., a[0] - 20. + (b[0] - a[0] + 40.) * bana)} stroke="#FFFDF6" stroke-width="12" stroke-linecap="round" />{v}</g>)
}
