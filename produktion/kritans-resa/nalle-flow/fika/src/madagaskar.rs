//! Madagaskars saker (123, PLATS=madagaskar), från 29/12: vaniljen som luktar gott, segelbåten och kakaofrukten som blir choklad
//! (Sanna 29/12: stenen var tråkig och träd har vi haft; förr stenen, det tjocka trädet och grenen där lemuren sov).
//! Repliker: avsnitt/123-bussen-till-madagaskar/rost-3-fika.txt. Längderna: ../../stopp/src/mada_rader.rs. Bilderna: ../../stopp/klipp-mada.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{mada_matt::*, mada_rader::*};
use std::f64::consts::{PI, TAU};

/// 25 paus, 26 vill du fika, 40 nu åker vi
pub const LANGD: [f64; 3] = [R25, R26, R40];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "mada-vanilj-fika.png", kontur: include_str!("../data/form-mada-vanilj-kontur.json"), wh: VANILJ_WH, s: 1.0, mitt: [1235., 545.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [600., 400.], linje: "hsl(20 45% 22%)", rit: 5.6, vanta: [420., -250.], liv: Liv::Vanilj, fraga: R30, namn: R31, fakta: R32 },
    Sak { bild: "mada-bat-fika.png", kontur: include_str!("../data/form-mada-bat-kontur.json"), wh: BAT_WH, s: 1.0, mitt: [1235., 530.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [600., 400.], linje: "hsl(20 45% 22%)", rit: 5.4, vanta: [420., -250.], liv: Liv::Seglar, fraga: R33, namn: R34, fakta: R35 },
    Sak { bild: "mada-kakao-fika.png", kontur: include_str!("../data/form-mada-kakao-kontur.json"), wh: KAKAO_WH, s: 1.0, mitt: [1170., 520.],
        botten: "#35A99C", platta: "#62C4B8", plr: [580., 400.], linje: "hsl(20 45% 22%)", rit: 5.0, vanta: [420., -250.], liv: Liv::Choklad, fraga: R36, namn: R37, fakta: R38 },
];
/// vaniljen luktar gott: tre mjuka doftslingor stiger ur blomman. BLOMMA: blommans topp i delar av bilden
const BLOMMA: [f64; 2] = [0.535, 0.03];
pub fn doft<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[0]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let (x0, y0) = (k.mitt[0] + (BLOMMA[0] - 0.5) * w, k.mitt[1] + (BLOMMA[1] - 0.5) * h + 14.); let a = mjuk(u / 0.6);
    let v: Vec<Svgr<'a>> = [(-78., 0.), (4., 0.38), (84., 0.7)].iter().map(|&(dx, f)| { let q = (u / 2.8 + f).fract(); let (x, y) = (x0 + dx + 8. * (TAU * (u / 2.6 + f)).sin(), y0 - 70. * q);
        fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q-20 -22 0 -44 t0 -44")} fill="none" stroke="#FFF6DC" stroke-width={11. + 5. * q} stroke-linecap="round" opacity={0.7 * a * mjuk(q / 0.25) * (1. - mjuk((q - 0.45) / 0.55))} />) }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// rankan vajar lugnt
pub fn vajar(u: f64) -> f64 { 0.8 * mjuk(u / 0.5) * (TAU * u / 3.4).sin() }
/// båten gungar på vågorna: lutar lite fram och tillbaka och guppar
pub fn gungar(u: f64) -> f64 { 1.1 * mjuk(u / 0.6) * (TAU * u / 2.6).sin() }
pub fn guppar(u: f64) -> f64 { 4. * mjuk(u / 0.6) * (TAU * (u / 2.6 + 0.25)).sin() }
/// båten seglar: ljusa vågstreck glider bakåt i vattnet under den. VATTEN: vattnets band i delar av bilden (y)
const VATTEN: [f64; 2] = [0.845, 0.955];
pub fn vagor<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[1]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let (x0, y0) = (k.mitt[0] - w / 2., k.mitt[1] - h / 2.); let a = mjuk(u / 0.6);
    let v: Vec<Svgr<'a>> = (0..4).map(|i| { let f = i as f64 / 4.; let q = (u / 3.6 + f).fract(); let (x, y) = (x0 + w * (0.92 - 0.84 * q), y0 + h * (VATTEN[0] + (VATTEN[1] - VATTEN[0]) * ((i * 5) % 4) as f64 / 3.));
        fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q14 -9 28 0 t28 0")} fill="none" stroke="#D9FBF4" stroke-width="6" stroke-linecap="round" opacity={0.85 * a * (PI * q).sin()} />) }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// frukten vickar lite när den blivit till
pub fn vickar(u: f64) -> f64 { 1.8 * mjuk(u / 0.5) * (TAU * u / 3.2).sin() }
/// "Av den blir det choklad!": chokladkakan poppar fram bredvid frukten på ordet. ORDET: så långt in i repliken
pub const ORDET: f64 = 0.95;
const KAKA: [f64; 3] = [1585., 640., 300.];          // mitt x, y och höjd i bild
pub fn choklad<'a>(t: f64, fakta: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - fakta - ORDET; if u <= 0. { return Svgr::empty(); }
    let pop = mjuk(u / 0.3) + 0.1 * (PI * ((u - 0.2) / 0.45).clamp(0., 1.)).sin(); let s = KAKA[2] / CHOKLAD_WH[1] * pop.max(0.01); let v = 6. + 2. * (TAU * u / 3.2).sin();
    ctx.get_image("mada-choklad.png").map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({} {}) rotate({v:.2}) scale({s:.4}) translate({:.1} {:.1})", KAKA[0], KAKA[1], -CHOKLAD_WH[0] / 2., -CHOKLAD_WH[1] / 2.)} width={CHOKLAD_WH[0]} height={CHOKLAD_WH[1]} />)).into()
}
