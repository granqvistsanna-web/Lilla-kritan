//! Paris saker (124, PLATS=paris): den varma croissanten, kastanjen som öppnar sig, och fönstret där katten sover.
//! Repliker: avsnitt/124-bussen-till-paris/rost-3-fika.txt. Längderna: ../../stopp/src/paris_rader.rs. Bilderna: ../../stopp/klipp-paris.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{paris_matt::*, paris_rader::*};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "paris-croissant-fika.png", kontur: include_str!("../data/form-paris-croissant-kontur.json"), wh: CROISSANT_WH, s: 780. / CROISSANT_WH[0], mitt: [1225., 585.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [570., 400.], linje: "hsl(22 60% 24%)", rit: 4.6, vanta: [420., -290.], liv: Liv::Anga, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "paris-kastanj-fika.png", kontur: include_str!("../data/form-paris-kastanj-kontur.json"), wh: KASTANJ_WH, s: 560. / KASTANJ_WH[1], mitt: [1225., 520.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [560., 400.], linje: "hsl(95 45% 20%)", rit: 5.0, vanta: [400., -200.], liv: Liv::Kastanj, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "paris-fonster-fika.png", kontur: include_str!("../data/form-paris-fonster-kontur.json"), wh: FIKAFONSTER_WH, s: 690. / FIKAFONSTER_WH[1], mitt: [1240., 505.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 420.], linje: "hsl(212 32% 24%)", rit: 5.4, vanta: [440., -250.], liv: Liv::Fonster, fraga: R35, namn: R36, fakta: R37 },
];
/// mjuk ånga stiger ur croissanten: tre slingor som bildas, vajar och löses upp
pub fn anga<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let k = &SAKER[0]; let y0 = k.mitt[1] - 0.5 * k.s * k.wh[1] + 40.;
    let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| { let f = i as f64; let u = (t - liv - 0.15 - 0.55 * f) / 2.6; if u <= 0. { return None; }
        let v = u.fract(); let x = k.mitt[0] + 150. * (f - 1.); let y = y0 + 44. * (f - 1.).abs() - 95. * v; let w = 20. * (TAU * (0.6 * u + 0.3 * f)).sin();
        Some(fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} -32 0 -64 q{:.1} -32 0 -64", 34. + w, -34. - w)} fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" opacity={0.72 * (PI * v).sin()} />)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// skalet öppnas så här långt efter `liv`; hoptryckt innan och utfällt efter
pub const OPPNAS: f64 = 0.5;
/// kastanjen har rullat ut, sedan säger Malin 34
pub const RULLAT: f64 = OPPNAS + 1.5;
/// det stängda skalet darrar till innan det öppnas, (synligt, vridning)
pub fn stangd(u: f64) -> (bool, f64) { (u < OPPNAS, 4. * bump(u, 0., OPPNAS) * (TAU * u / 0.16).sin()) }
/// det öppna skalet, och den blanka kastanjen som rullar ut åt vänster och blir liggande
pub fn kastanj<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv - OPPNAS; if u < 0. { return Svgr::empty(); }
    let k = &SAKER[1]; let botten = k.mitt[1] + 0.5 * k.s * k.wh[1]; let pop = 1. + 0.06 * bump(u, 0., 0.4);
    let h = 520.; let w = h * SKAL.1; let nh = 215.; let nw = nh * NOT.1; let r = mjuk((u - 0.25) / 1.15);
    let (x0, x1) = (k.mitt[0] + 60., k.mitt[0] - 235.); let x = x0 + (x1 - x0) * r; let y = botten - nh / 2. + 14. - 120. * (1. - mjuk((u - 0.25) / 0.45)); let v = (x - x1) / (nh / 2.) * 180. / PI;
    let skal = ctx.get_image(SKAL.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({:.1} {botten:.1}) scale({pop:.4})", k.mitt[0] + 60.)} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />));
    let not = if u < 0.12 { None } else { ctx.get_image(NOT.0).map(|im| fframes::svgr!(<g><ellipse cx={x} cy={botten + 12.} rx={0.42 * nw} ry="13" fill="#4A3A6E" opacity={0.22 * mjuk((u - 0.5) / 0.4)} /><image href={im.href()} transform={format!("translate({x:.1} {y:.1}) rotate({v:.1})")} x={-nw / 2.} y={-nh / 2.} width={nw} height={nh} preserveAspectRatio="none" /></g>)) };
    fframes::svgr!(<g>{skal}{not}</g>)
}
/// katten ligger i fönstret så här långt efter `liv`, sedan säger Malin 37
pub const FRAMME: f64 = 1.1;
/// poppar mjukt fram på fönsterbrädan och andas lugnt
pub fn sover<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let (x, y) = (k.mitt[0] + k.s * k.wh[0] * (FIKA_LIGG[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (FIKA_LIGG[1] - 0.5));
    let pop = mjuk(u / 0.35) + 0.06 * (PI * ((u - 0.25) / 0.4).clamp(0., 1.)).sin(); let s = k.s * k.wh[0] * FIKA_LIGG[2] / SOVER_WH[0] * pop.max(0.01); let andas = 1. + 0.018 * (TAU * u / 3.4).sin();
    ctx.get_image("paris-katt-sover.png").map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) scale({s:.4} {:.4}) translate({:.1} {:.1})", s * andas, -SOVER_WH[0] / 2., -SOVER_WH[1])} width={SOVER_WH[0]} height={SOVER_WH[1]} />)).into()
}
