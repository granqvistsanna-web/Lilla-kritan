//! Londons saker (134, PLATS=london): smörgåsen där en gurkskiva glider ner på fatet, rosen som öppnar sig, och bänken där den lilla pelikanen vilar.
//! Repliker: avsnitt/134-bussen-till-london/rost-3-fika.txt. Längderna: ../../stopp/src/london_rader.rs. Bilderna: ../../stopp/klipp-london.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{london::{vila, vilar, Djur, PASE_VILA, PELIKANEN}, london_matt::*, london_rader::*, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "london-smorgas-fika.png", kontur: include_str!("../data/form-london-smorgas-kontur.json"), wh: SMORGAS_WH, s: 790. / SMORGAS_WH[0], mitt: [1225., 490.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [580., 420.], linje: "hsl(28 58% 22%)", rit: 5.0, vanta: [430., -300.], liv: Liv::Gurka, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "london-ros-fika.png", kontur: include_str!("../data/form-london-ros-kontur.json"), wh: ROS_WH, s: 560. / ROS_WH[1], mitt: [1230., 495.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [580., 420.], linje: "hsl(352 60% 26%)", rit: 5.0, vanta: [420., -260.], liv: Liv::Ros, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "london-bank-fika.png", kontur: include_str!("../data/form-london-bank-kontur.json"), wh: BANK_WH, s: 830. / BANK_WH[0], mitt: [1235., 560.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [590., 420.], linje: "hsl(145 34% 21%)", rit: 4.8, vanta: [420., -380.], liv: Liv::Bank, fraga: R35, namn: R36, fakta: R37 },
];
/// en bild mätt i sakens ruta: mitten, höjden
fn del_<'a>(b: (&'static str, f64), k: &Sak, m: [f64; 2], h: f64, vrid: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (x, y, h) = (k.mitt[0] + k.s * (m[0] - k.wh[0] / 2.), k.mitt[1] + k.s * (m[1] - k.wh[1] / 2.), h * k.s); let w = h * b.1;
    ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) rotate({vrid:.2})")} x={-w / 2.} y={-h / 2.} width={w} height={h} preserveAspectRatio="none" />)).into()
}
/// den lösa gurkskivan glider långsamt ner från brödet och lägger sig på fatet. Den hela bilden är borta från `liv` (main.rs), smörgåsen utan skivan ligger kvar
pub fn glider<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); } let k = &SAKER[0];
    let v = mjuk((u - 0.15) / 1.5); let [x0, y0, h] = GURKAN; let [x1, y1] = GURKAN_NER; let m = [x0 + (x1 - x0) * v, y0 + (y1 - y0) * v * v];
    let platt = 1. - 0.03 * bump(u, 1.5, 0.3);
    fframes::svgr!(<g>{del_(("london-smorgas-rest.png", k.wh[0] / k.wh[1]), k, [k.wh[0] / 2., k.wh[1] / 2.], k.wh[1], 0., ctx)}{del_(GURKSKIVA, k, m, h * platt, 26. * v, ctx)}</g>)
}
/// rosen öppnar sig: den stora, utslagna blomman växer fram ur knoppens mitt
pub fn slar_ut<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = (t - liv) / 2.1; if u <= 0. { return Svgr::empty(); } let k = &SAKER[1]; let v = mjuk(u); let h = k.wh[1] * (0.30 + 0.92 * v);
    fframes::svgr!(<g opacity={mjuk(u / 0.12)}>{del_(ROS_UTSLAGEN, k, ROS_MITT, h, -16. * (1. - v), ctx)}</g>)
}
/// Malin säger 37 när pelikanen har hoppat upp och börjar lägga näbben mot bröstet
pub const FRAMME: f64 = 1.95;
/// den lilla pelikanen i återblickens storlek
pub fn pelikanen() -> StoppFilm { StoppFilm::new(Stopp { djur: "pelikanliten", ..PELIKANEN }, None) }
/// två små skutt på marken från höger, ett högre upp på bänkens sits, sedan näbben mot bröstet, och den blundar
pub fn vilande<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = (t - liv, &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if u <= 0. { return Svgr::empty(); }
    let y0 = k.mitt[1] - k.s * k.wh[1] / 2.; let mark = y0 + k.s * k.wh[1]; let sits = y0 + k.s * k.wh[1] * BANK_SITS; let sx = k.mitt[0] + 60.;
    // (från x, till x, från y, till y, höjd, börjar, tar)
    let hopp = [(2080., 1920., mark, mark, 40., 0.0, 0.45), (1920., 1780., mark, mark, 40., 0.5, 0.45), (1780., sx, mark, sits, 110., 1.05, 0.62)];
    let i = hopp.iter().rposition(|h| u >= h.5).unwrap_or(0); let h = hopp[i]; let v = ((u - h.5) / h.6).clamp(0., 1.);
    let (x, y) = (h.0 + (h.1 - h.0) * v, h.2 + (h.3 - h.2) * v - h.4 * 4. * v * (1. - v));
    let mut p = vila(Djur::Pelikan, t); p.kring = PELIKAN_FOT; let luft = (PI * v).sin(); let ner = mjuk((u - 1.95) / 1.0);
    p.v.push(("ben", 14. * luft)); p.v.push(("ben-bort", -14. * luft)); p.v.push(("vinge", -12. * luft + 1.5 * ner * (TAU * u / 3.2).sin())); p.v.push(("huvud", 5. * bump(u, 1.62, 0.4))); p.glid.push(("pase-skala", PASE_VILA)); vilar(&mut p, ner);
    let bl = 1. - mjuk((u - 2.7) / 0.35); let s = 0.40; let sjunk = -VILAR[3] * s * ner;          // VILAR[3] < 0: benen dras upp i kroppen, och hela kroppen sjunker lika mycket, så att fötterna stannar på sitsen
    let skugga = if i < 2 { fframes::svgr!(<ellipse cx={x} cy={mark + 4.} rx={90. - 25. * luft} ry="11" fill="#24567C" opacity={0.28 - 0.1 * luft} />) } else if v >= 1. { fframes::svgr!(<ellipse cx={x} cy={sits + 3.} rx="92" ry="8" fill="#1F4A33" opacity="0.35" />) } else { Svgr::empty() };
    fframes::svgr!(<g>{skugga}<g transform={format!("translate({x:.1} {:.1}) scale({s}) translate({} {})", y + sjunk, -PELIKAN_FOT[0], -PELIKAN_FOT[1])}>{f.lo_fri(bl, [-1., 12.], &p, Svgr::empty(), "fika", ctx)}</g></g>)
}
