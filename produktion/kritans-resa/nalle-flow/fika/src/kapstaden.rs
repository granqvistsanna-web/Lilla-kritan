//! Kapstadens saker (132, PLATS=kapstaden): skorpan som det knaprar i så att ett hörn går av, den stora rosa blomman (en protea) som öppnar sig lite till, och stranden där pingvinen badar.
//! Repliker: avsnitt/132-bussen-till-kapstaden/rost-3-fika.txt. Längderna: ../../stopp/src/kapstaden_rader.rs. Bilderna: ../../stopp/klipp-kapstaden.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{kapstaden::{pingvin, BADAR}, kapstaden_matt::*, kapstaden_rader::*};
use std::f64::consts::TAU;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "kapstaden-skorpan-fika.png", kontur: include_str!("../data/form-kapstaden-skorpan-kontur.json"), wh: SKORPAN_WH, s: 960. / SKORPAN_WH[0], mitt: [1225., 482.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 410.], linje: "hsl(26 60% 22%)", rit: 5.2, vanta: [420., -290.], liv: Liv::Knapr, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "kapstaden-protea-fika.png", kontur: include_str!("../data/form-kapstaden-protea-kontur.json"), wh: PROTEA_WH, s: 860. / PROTEA_WH[0], mitt: [1230., 495.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [580., 420.], linje: "hsl(338 55% 30%)", rit: 5.4, vanta: [420., -300.], liv: Liv::Blommar, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "kapstaden-strand-fika.png", kontur: include_str!("../data/form-kapstaden-strand-kontur.json"), wh: STRANDEN_WH, s: 1120. / STRANDEN_WH[0], mitt: [1235., 490.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [600., 425.], linje: "hsl(205 60% 24%)", rit: 4.6, vanta: [420., -330.], liv: Liv::Solar, fraga: R35, namn: R36, fakta: R37 },
];
/// en bild med samma ruta som skorpan
fn ruta<'a>(fil: &'static str, k: &Sak, tr: String, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<g transform={tr}><image href={im.href()} width={k.wh[0]} height={k.wh[1]} preserveAspectRatio="none" /></g>)).into() }
/// knaset: hörnet går av vid `liv`, faller ner på fatet och lägger sig, och tre smulor faller efter. Den hela skorpan är borta från samma ögonblick (main.rs)
pub fn knapr<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); }
    let k = &SAKER[0]; let (x0, y0) = (k.mitt[0] - k.s * k.wh[0] / 2., k.mitt[1] - k.s * k.wh[1] / 2.); let mark = y0 + k.s * 535.;   // på fatet, framför skorpans högra ände
    let skak = 5. * (-6. * u).exp() * (TAU * u / 0.13).sin();
    // hörnet: [x, y, b, h] i skorpans px. Det hoppar till uppåt höger, faller och ligger still
    let [hx, hy, hb, hh] = SKORPAN_HORN; let (cx, cy) = (x0 + k.s * (hx + hb / 2.), y0 + k.s * (hy + hh / 2.)); let slut = mark - 0.24 * k.s * hh; let g = 2100.; let v0 = -330.; let fall = (-v0 + (v0 * v0 + 2. * g * (slut - cy)).sqrt()) / g; let w = u.min(fall);
    let (x, y) = (cx + 60. * mjuk(u / fall), cy + v0 * w + 0.5 * g * w * w - 13. * bump(u, fall, 0.22)); let vrid = 118. * mjuk(u / fall);   // lägger sig platt
    let bit = ctx.get_image("kapstaden-skorpan-horn.png").map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) rotate({vrid:.1}) scale({:.4})", k.s)} x={-hb / 2.} y={-hh / 2.} width={hb} height={hh} preserveAspectRatio="none" />));
    let smulor: Vec<Svgr<'a>> = [(-16., 0.05, 14., 11.), (67., 0.16, 10., -55.), (-47., 0.28, 11., 22.)].iter().map(|&(dx, d, r, ner)| { let v = u - d; if v <= 0. { return Svgr::empty(); } let f = (2. * (mark + 6. + ner - cy) / g).sqrt(); let w = v.min(f); fframes::svgr!(<rect transform={format!("translate({:.1} {:.1}) rotate({:.0})", cx + dx + 0.5 * dx * mjuk(v / f), cy + 0.5 * g * w * w, 160. * w + 3. * dx)} x={-r} y={-0.7 * r} width={2. * r} height={1.4 * r} rx={0.45 * r} fill="#C98A45" />) }).collect();
    let sk = mjuk((u - 0.6 * fall) / (0.4 * fall));
    fframes::svgr!(<g>{ruta("kapstaden-skorpan-rest.png", k, format!("translate({:.1} {y0:.1}) scale({:.4})", x0 + skak, k.s), ctx)}<ellipse cx={x} cy={mark + 6.} rx={0.42 * k.s * hb} ry="9" fill="#34507C" opacity={0.3 * sk} />{bit}{smulor}</g>)
}
/// blomman öppnar sig lite till: nya spetsiga blad kommer fram mellan de gamla, från samma fäste
pub fn krans<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = (t - liv) / 1.9; if u <= 0. { return Svgr::empty(); } let k = &SAKER[1]; let v = mjuk(u); let s = k.s * oppnar(t - liv);
    let blad = |v: f64| ruta("kapstaden-protea-krans.png", k, format!("translate({} {}) scale({s:.4}) translate({} {}) rotate({:.2} 950 1130) translate(950 1130) scale({:.4}) translate(-950 -1130)", k.mitt[0], k.mitt[1], -k.wh[0] / 2., -k.wh[1] / 2., 5.6 * v, 0.95 + 0.11 * v.abs()), ctx);
    fframes::svgr!(<g>{blad(-v)}{blad(v)}</g>)
}
pub fn oppnar(u: f64) -> f64 { 1. + 0.05 * mjuk(u / 1.9) }
/// Malin säger 37 när pingvinen har kommit upp och slagit med vingen
pub const FRAMME: f64 = 1.95;
/// pingvinen kommer upp ur vattnet mellan stenarna och badar: den guppar och stänker med vingen
pub fn badar<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[2]; let ([x, y], s) = BADAR;
    fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({:.4})", k.mitt[0] + k.s * (x - k.wh[0] / 2.), k.mitt[1] + k.s * (y - k.wh[1] / 2.), k.s * s)}>{pingvin(t - liv, ctx)}</g>)
}
