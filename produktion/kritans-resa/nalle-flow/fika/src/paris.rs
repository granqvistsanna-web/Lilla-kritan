//! Paris saker (124, PLATS=paris): den varma croissanten på sitt fat, flodbåten som åker under bron, och den mjuka baskern (Sanna 28/12, i stället för kastanjen och fönstret).
//! Repliker: avsnitt/124-bussen-till-paris/rost-3-fika.txt. Längderna: ../../stopp/src/paris_rader.rs. Bilderna: ../../stopp/klipp-paris.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{paris_matt::*, paris_rader::*};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "paris-croissant-fika.png", kontur: include_str!("../data/form-paris-croissant-kontur.json"), wh: CROISSANT_WH, s: 950. / CROISSANT_WH[0], mitt: [1235., 570.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [570., 400.], linje: "hsl(22 60% 24%)", rit: 4.6, vanta: [420., -290.], liv: Liv::Anga, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "paris-flodbat-fika.png", kontur: include_str!("../data/form-paris-flodbat-kontur.json"), wh: FLODBAT_WH, s: 1010. / FLODBAT_WH[0], mitt: [1235., 520.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [590., 400.], linje: "hsl(222 45% 24%)", rit: 5.0, vanta: [400., -200.], liv: Liv::Flodbat, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "paris-basker-fika.png", kontur: include_str!("../data/form-paris-basker-kontur.json"), wh: BASKER_WH, s: 780. / BASKER_WH[0], mitt: [1235., 520.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 420.], linje: "hsl(355 50% 24%)", rit: 5.0, vanta: [440., -250.], liv: Liv::Basker, fraga: R35, namn: R36, fakta: R37 },
];
/// mjuk ånga stiger ur croissanten: tre slingor som bildas, vajar och löses upp
pub fn anga<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let k = &SAKER[0]; let y0 = k.mitt[1] - 0.5 * k.s * k.wh[1] + 40.;
    let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| { let f = i as f64; let u = (t - liv - 0.15 - 0.55 * f) / 2.6; if u <= 0. { return None; }
        let v = u.fract(); let x = k.mitt[0] + 150. * (f - 1.); let y = y0 + 44. * (f - 1.).abs() - 95. * v; let w = 20. * (TAU * (0.6 * u + 0.3 * f)).sin();
        Some(fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} -32 0 -64 q{:.1} -32 0 -64", 34. + w, -34. - w)} fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" opacity={0.72 * (PI * v).sin()} />)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// båten har börjat åka och bron är framme, sedan säger Malin 34
pub const FRAMME: f64 = 2.;
/// vattnets yta, brons mitt och bredd
const YTA: f64 = 742.;
const BRO: [f64; 2] = [1430., 880.];
/// båten blir mindre och lägger sig i vattnet medan bron glider in från höger, sedan åker den lugnt under bågen
pub fn flodbat<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[1]; let c = mjuk(u / 1.1); let w0 = k.s * k.wh[0]; let w = w0 + (430. - w0) * c; let h = w * k.wh[1] / k.wh[0];
    let v = (u - 1.0).max(0.); let kor = 165. * if v < 0.9 { v * v / 1.8 } else { v - 0.45 }; let x = k.mitt[0] + (850. - k.mitt[0]) * c + kor;
    let bot = k.mitt[1] + k.s * k.wh[1] / 2.; let y = bot + (YTA + 0.16 * 430. * k.wh[1] / k.wh[0] - bot) * c + 3. * c * (TAU * u / 2.3).sin();
    let upp = 240. * (1. - c); let bild = |(fil, bh): Bild, x: f64, y: f64, b: f64| -> Svgr<'a> { let h = b / bh; ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x - b / 2.} y={y - h} width={b} height={h} preserveAspectRatio="none" />)).into() };
    let vag = |y: f64, fas: f64| { let s: String = (0..=60).map(|i| { let px = i as f64 * 33.; format!("L{px:.1} {:.1}", y + 5. * (px / 58. + TAU * u / 3.2 + fas).sin()) }).collect(); format!("M0 {y:.1} {s} L1980 1100 L0 1100 Z") };
    let strack: Vec<Svgr<'a>> = [(760., 40., 120.), (1080., 96., 170.), (1500., 58., 130.), (1690., 120., 110.), (900., 140., 140.)].iter().map(|&(x, dy, b)| { let g = 16. * (TAU * u / 4.6 + x).sin(); fframes::svgr!(<path d={format!("M{:.1} {:.1} h{b}", x + g, YTA + dy)} stroke="#CFEBFA" stroke-width="8" stroke-linecap="round" opacity="0.75" />) }).collect();
    fframes::svgr!(<g><g transform={format!("translate(0 {upp:.1})")}><path d={vag(YTA - 16., 1.4)} fill="#6FB4DE" /></g>
        {bild(FLODBAT, x, y, w)}{bild(BRON, BRO[0] + 1000. * (1. - mjuk(u / 1.1)), YTA + 30., BRO[1])}
        <g transform={format!("translate(0 {upp:.1})")}><path d={vag(YTA, 0.)} fill="#4C98CC" />{strack}</g></g>)
}
/// Malin säger 37 när baskern har tryckts ihop en gång
pub const MJUK: f64 = 1.1;
/// baskern är mjuk: den trycks ihop och fjädrar upp igen, två gånger
pub fn basker<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let tryck = bump(u, 0.15, 0.9) + 0.8 * bump(u, 1.75, 0.9); let ut = 0.25 * (bump(u, 0.95, 0.5) + 0.8 * bump(u, 2.55, 0.5));
    let (sx, sy) = (k.s * (1. + 0.09 * tryck - 0.03 * ut), k.s * (1. - 0.2 * tryck + 0.12 * ut)); let (w, h) = (k.wh[0], k.wh[1]);
    ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({} {:.1}) scale({sx:.4} {sy:.4})", k.mitt[0], k.mitt[1] + k.s * h / 2.)} x={-w / 2.} y={-h} width={w} height={h} />)).into()
}
