//! Stockholms saker (127, PLATS=stockholm): kanelbullen, smultronen som gungar på sin stjälk, och hyddan där den lilla bävern simmar in.
//! Repliker: avsnitt/127-bussen-till-stockholm/rost-3-fika.txt. Längderna: ../../stopp/src/stockholm_rader.rs. Bilderna: ../../stopp/klipp-stockholm.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{stockholm_matt::*, stockholm_rader::*};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "stockholm-bulle-fika.png", kontur: include_str!("../data/form-stockholm-bulle-kontur.json"), wh: BULLE_WH, s: 720. / BULLE_WH[0], mitt: [1225., 540.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 410.], linje: "hsl(24 60% 24%)", rit: 4.6, vanta: [420., -290.], liv: Liv::Bulle, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "stockholm-smultron-fika.png", kontur: include_str!("../data/form-stockholm-smultron-kontur.json"), wh: SMULTRON_WH, s: 730. / SMULTRON_WH[1], mitt: [1225., 500.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [540., 410.], linje: "hsl(120 40% 20%)", rit: 5.0, vanta: [400., -200.], liv: Liv::Smultron, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "stockholm-hydda-fika.png", kontur: include_str!("../data/form-stockholm-hydda-kontur.json"), wh: HYDDA_WH, s: 690. / HYDDA_WH[0], mitt: [1150., 520.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [580., 420.], linje: "hsl(26 45% 20%)", rit: 5.4, vanta: [440., -250.], liv: Liv::Hydda, fraga: R35, namn: R36, fakta: R37 },
];
/// smultronens stjälk gungar lugnt kring foten
pub fn vaj(u: f64) -> f64 { 3.2 * mjuk(u / 0.6) * (TAU * u / 2.4).sin() }
/// bävern är framme vid hyddan och dyker, sedan säger Malin 37
pub const FRAMME: f64 = 2.1;
const DYK: f64 = 0.75;
/// vattenytan: hyddans fot
fn yta() -> [f64; 2] { let k = &SAKER[2]; [k.mitt[0] + 60., k.mitt[1] + 0.5 * k.s * k.wh[1] - 40.] }
/// bakom hyddan: vattnet som tonar in, och pinnen som sticker upp och vickar när bävern är inne
pub fn vatten<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); }
    let [x, y] = yta(); let k = &SAKER[2]; let topp = k.mitt[1] - 0.5 * k.s * k.wh[1]; let p = u - FRAMME - DYK - 0.5; let upp = mjuk(p / 0.4); let v = 13. + 7. * mjuk(p / 0.3) * (TAU * p / 0.55).sin() * (1. - mjuk((p - 1.6) / 0.5));
    let pinne = if p < 0. { Svgr::empty() } else { fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({v:.2})", k.mitt[0] + 40., topp + 130.)}><g transform={format!("translate(0 {:.1})", 190. * (1. - upp))}><rect x="-11" y="-250" width="22" height="260" rx="11" fill="#9A6A42" /><rect x="-4" y="-236" width="5" height="220" rx="2" fill="#B98A5E" /><ellipse cx="22" cy="-216" rx="26" ry="14" transform="rotate(-28 22 -216)" fill="#7FB25B" /></g></g>) };
    fframes::svgr!(<g>{pinne}<ellipse cx={x} cy={y + 16.} rx={560. * mjuk(u / 0.5)} ry="58" fill="#7CC0E8" /><ellipse cx={x - 40.} cy={y + 24.} rx={430. * mjuk(u / 0.6)} ry="34" fill="#94D0F0" /></g>)
}
/// den lilla bävern simmar in från höger, och dyker vid hyddan. Under ytan syns den inte
pub fn baver<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv - 0.2; if u < 0. { return Svgr::empty(); }
    let [xy, y] = yta(); let y = y + 34.; let fram = mjuk(u / FRAMME); let x = xy + 780. + (300. - 780.) * fram; let d = ((u - FRAMME) / DYK).clamp(0., 1.);
    let w = 270.; let h = w / BAVER_SIM.1; let gupp = 4. * (TAU * u / 1.3).sin() * (1. - d);
    let rund = |a: f64, rx: f64, op: f64| { let v = (u - a) / 1.3; if !(0. ..1.).contains(&v) { return Svgr::empty(); } fframes::svgr!(<ellipse cx={x} cy={y} rx={rx + 110. * v} ry={12. + 14. * v} fill="none" stroke="#E8F7FB" stroke-width="6" opacity={op * (1. - v)} />) };
    let kropp = if d >= 1. { Svgr::empty() } else { ctx.get_image(BAVER_SIM.0).map(|im| { let (ox, oy) = (x - w / 2. + SIM_OGA[0] * w, y - h + SIM_OGA[1] * h);
        fframes::svgr!(<g clip-path="url(#sth-sim)"><g transform={format!("translate({:.1} {:.1}) rotate({:.2} {:.1} {:.1})", -70. * d, gupp + 1.25 * h * d * d, -34. * mjuk(d / 0.7), x, y)}><image href={im.href()} x={x - w / 2.} y={y - h} width={w} height={h + 1.} preserveAspectRatio="none" /><ellipse cx={ox} cy={oy} rx="6.5" ry="7.5" fill="#2B2523" /><circle cx={ox - 2.} cy={oy - 2.6} r="2.2" fill="#FFFFFF" /></g></g>) }).into() };
    let vag = if d < 1. { fframes::svgr!(<path d={format!("M{:.1} {:.1} q34 -9 68 0 t68 0 t68 0 t68 0", x - 0.52 * w, y + 3. + bump(u, 0., 9.))} stroke="#E8F7FB" stroke-width="7" stroke-linecap="round" fill="none" opacity={0.85 * (1. - d) * (0.7 + 0.3 * (PI * u).sin().abs())} />) } else { Svgr::empty() };
    fframes::svgr!(<g><clipPath id="sth-sim"><rect x="600" y="0" width="1400" height={y + 2.} /></clipPath>{kropp}{vag}{rund(FRAMME + 0.35, 70., 0.9)}{rund(FRAMME + 0.65, 60., 0.6)}</g>)
}
