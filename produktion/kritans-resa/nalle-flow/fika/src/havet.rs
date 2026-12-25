//! Havets saker (120, PLATS=havet): snäckan som en ljusstrimma glider över, sjögräset som vajar, och korallen där två små fiskar kikar fram.
//! Repliker: avsnitt/120-bussen-till-havet/rost-3-fika.txt. Längderna: ../../stopp/src/hav_rader.rs. Platserna: avsnitt/120-bussen-till-havet/fika/skiss.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::hav_rader::*;
use std::f64::consts::TAU;

/// 25 paus, 26 vill du fika, 40 nu åker vi
pub const LANGD: [f64; 3] = [R25, R26, R40];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "havet-snacka.png", kontur: include_str!("../data/form-snacka-kontur.json"), wh: [860., 676.], s: 0.86, mitt: [1235., 500.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [560., 400.], linje: "hsl(355 45% 27%)", rit: 5.0, vanta: [420., -250.], liv: Liv::Snacka, fraga: R30, namn: R31, fakta: R32 },
    Sak { bild: "havet-sjogras-fika.png", kontur: include_str!("../data/form-sjogras-kontur.json"), wh: [430., 900.], s: 0.8, mitt: [1235., 494.],
        botten: "#EE6C5F", platta: "#F48B7E", plr: [540., 400.], linje: "hsl(125 45% 17%)", rit: 5.0, vanta: [360., -220.], liv: Liv::Sjogras, fraga: R33, namn: R34, fakta: R35 },
    Sak { bild: "havet-korall-fika.png", kontur: include_str!("../data/form-korall-kontur.json"), wh: [749., 548.], s: 0.98, mitt: [1235., 498.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [560., 400.], linje: "hsl(16 65% 24%)", rit: 5.4, vanta: [420., -240.], liv: Liv::Fiskar, fraga: R36, namn: R37, fakta: R38 },
];
/// sjögräset vajar långsamt, nallen gungar med (../../lagg-pa-hav.py, samma period)
pub fn vaj(u: f64) -> f64 { 4.5 * mjuk(u / 0.8) * (TAU * u / 3.2).sin() }
/// en mjuk ljusstrimma glider över snäckan en gång (bara på snäckan: maskad med dess egen bild)
pub fn glans<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = (t - liv - 0.1) / 1.9; if !(0. ..1.).contains(&u) { return Svgr::empty(); }
    let k = &SAKER[0]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let (x, y) = (k.mitt[0] - w / 2., k.mitt[1] - h / 2.);
    let bild = ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} />));
    let gx = x - 260. + (w + 520.) * mjuk(u);
    fframes::svgr!(<g><mask id="snackan" maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}><g filter="url(#vitt)">{bild}</g></mask>
        <linearGradient id="glansen"><stop offset="0" stop-color="#FFF8EE" stop-opacity="0" /><stop offset="0.5" stop-color="#FFF8EE" stop-opacity="0.5" /><stop offset="1" stop-color="#FFF8EE" stop-opacity="0" /></linearGradient>
        <g mask="url(#snackan)"><rect transform={format!("translate({gx:.1} {:.1}) rotate(18)", k.mitt[1])} x="-95" y="-600" width="190" height="1200" fill="url(#glansen)" /></g></g>)
}
/// fiskarna är framme så här långt efter `liv`, sedan säger Malin 38
pub const FRAMME: f64 = 1.5;
/// fil, bredd/höjd, bredd, slutplats från korallens mitt, när
const FISK: [(&str, f64, f64, [f64; 2], f64); 2] = [("havet-fisk-gul.png", 348. / 200., 180., [-465., 20.], 0.), ("havet-fisk-bla.png", 364. / 180., 165., [-330., -235.], 0.45)];
/// de kikar fram bakom korallens kant och simmar en bit åt vänster. Ritas bakom korallen
pub fn fiskar<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, m) = (t - liv, SAKER[2].mitt); if u <= 0. { return Svgr::empty(); }
    let f: Vec<Svgr<'a>> = FISK.iter().filter_map(|&(fil, bh, w, [dx, dy], t0)| { let v = u - t0; if v <= 0. { return None; }
        let g = 0.42 * mjuk(v / 0.5) + 0.58 * mjuk((v - 0.75) / 0.9);   // tittar fram, väntar lite, simmar ut
        let (x0, y0) = (0.38 * dx, 0.5 * dy); let (x, y) = (m[0] + x0 + (dx - x0) * g, m[1] + y0 + (dy - y0) * g + 6. * (TAU * t / 2.7 + w).sin());
        let vift = 3.5 * (TAU * t / 0.9 + w).sin();
        ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) rotate({vift:.2})")} x={-w / 2.} y={-w / bh / 2.} width={w} height={w / bh} />)) }).collect();
    fframes::svgr!(<g>{f}</g>)
}
