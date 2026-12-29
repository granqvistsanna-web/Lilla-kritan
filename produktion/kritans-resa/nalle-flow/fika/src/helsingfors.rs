//! Helsingfors saker (137, PLATS=helsingfors): pirogen på sitt fat som det ångar om, bastun där det ryker ur skorstenen och lyser varmt i fönstret, och bryggan där den lilla uttern ligger hoprullad.
//! Repliker: avsnitt/137-bussen-till-helsingfors/rost-3-fika.txt. Längderna: ../../stopp/src/helsingfors_rader.rs. Bilderna: ../../stopp/klipp-helsingfors.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{helsingfors::roken, helsingfors_matt::*, helsingfors_rader::*};
use std::f64::consts::TAU;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "helsingfors-pirogen-fika.png", kontur: include_str!("../data/form-helsingfors-pirogen-kontur.json"), wh: PIROGEN_WH, s: 800. / PIROGEN_WH[0], mitt: [1225., 500.],
        botten: "#3F8FC4", platta: "#62A9D6", plr: [585., 415.], linje: "hsl(24 50% 24%)", rit: 4.4, vanta: [420., -290.], liv: Liv::Angar, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "helsingfors-bastun-fika.png", kontur: include_str!("../data/form-helsingfors-bastun-kontur.json"), wh: BASTUN_WH, s: 650. / BASTUN_WH[1], mitt: [1230., 520.],
        botten: "#F2A98C", platta: "#F7C0A8", plr: [560., 425.], linje: "hsl(22 55% 20%)", rit: 5.8, vanta: [420., -260.], liv: Liv::Bastu, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "helsingfors-bryggan-fika.png", kontur: include_str!("../data/form-helsingfors-bryggan-kontur.json"), wh: BRYGGAN_WH, s: 1050. / BRYGGAN_WH[0], mitt: [1225., 560.],
        botten: "#8CCB8F", platta: "#A6D9A6", plr: [600., 415.], linje: "hsl(28 45% 25%)", rit: 6.2, vanta: [420., -300.], liv: Liv::Rullad, fraga: R35, namn: R36, fakta: R37 },
];
/// lite ånga ur gröten: tre mjuka vita slingor som stiger och tunnas ut
pub fn anga<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[0]; let y0 = k.mitt[1] - 0.12 * k.s * k.wh[1]; let a = mjuk(u / 0.6);
    let v: Vec<Svgr<'a>> = [(-120., 0.), (5., 0.38), (125., 0.7)].iter().map(|&(dx, f)| { let w = (u / 2.6 + f).fract(); let (x, y) = (k.mitt[0] + dx + 9. * (TAU * (u / 2.4 + f)).sin(), y0 - 150. * w);
        fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q-26 -28 0 -56 t0 -56")} fill="none" stroke="#FFFFFF" stroke-width={15. + 7. * w} stroke-linecap="round" opacity={0.62 * a * mjuk(w / 0.25) * (1. - mjuk((w - 0.45) / 0.55))} />) }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// bastun är varm: röken stiger ur skorstenen och ljuset i fönstret växer och sjunker lugnt. BASTU_SKORSTEN: skorstenens topp, BASTU_RUTA: fönstrets mitt och halva mått, i delar av bilden
pub fn bastu<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[1]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let (x0, y0) = (k.mitt[0] - w / 2., k.mitt[1] - h / 2.); let v = mjuk(u / 0.6);
    let ljus = v * (0.34 + 0.16 * (TAU * u / 2.6).sin()); let [rx, ry, rw, rh] = BASTU_RUTA;
    fframes::svgr!(<g><defs><radialGradient id="bastu-ljus"><stop offset="0" stop-color="#FFF3B8" /><stop offset="0.45" stop-color="#FFE48A" stop-opacity="0.75" /><stop offset="1" stop-color="#FFD766" stop-opacity="0" /></radialGradient></defs>
        <ellipse cx={x0 + rx * w} cy={y0 + ry * h} rx={2. * rw * w} ry={2. * rh * h} fill="url(#bastu-ljus)" opacity={ljus} /><g opacity={v}>{roken(u + 1.2, x0 + BASTU_SKORSTEN[0] * w, y0 + BASTU_SKORSTEN[1] * h + 6., 0.95)}</g></g>)
}
/// den lilla uttern ligger hoprullad på bryggan och blundar. Den växer fram mjukt och andas
pub fn rullad<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[2]; let topp = k.mitt[1] - k.s * k.wh[1] / 2. + k.s * k.wh[1] * BRYGGA_TOPP; let x = k.mitt[0] - 45.; let v = mjuk(u / 0.35); let s = (0.7 + 0.3 * v) * (1. + 0.05 * (std::f64::consts::PI * (u / 0.5).clamp(0., 1.)).sin()); let a = 1. + 0.018 * (TAU * u / 3.).sin(); let h = 215.; let w = h * RULLAD.1;
    ctx.get_image(RULLAD.0).map(|im| fframes::svgr!(<g opacity={v}><ellipse cx={x} cy={topp + 3.} rx={0.44 * w} ry="9" fill="#6B4A2C" opacity="0.3" /><image transform={format!("translate({x:.1} {:.1}) scale({s:.3} {:.4})", topp + 6., s * a)} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" /></g>)).into()
}
