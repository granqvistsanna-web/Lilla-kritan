//! Australiens saker (138, PLATS=australien): kokoskakan som tippar på fatet så att det faller lite kokos, den gula blomman som vajar, och bumerangen som flyger iväg i en oval och kommer tillbaka.
//! Repliker: avsnitt/138-bussen-till-australien/rost-3-fika.txt. Längderna: ../../stopp/src/australien_rader.rs. Bilderna: ../../stopp/klipp-australien.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{australien_matt::*, australien_rader::*};
use std::f64::consts::TAU;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "australien-kaka-fika.png", kontur: include_str!("../data/form-australien-kaka-kontur.json"), wh: KAKA_WH, s: 900. / KAKA_WH[0], mitt: [1232., 512.],
        botten: "#7A5A8C", platta: "#9479A5", plr: [585., 420.], linje: "hsl(18 55% 15%)", rit: 5.8, vanta: [430., -300.], liv: Liv::Kaka, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "australien-blomma-fika.png", kontur: include_str!("../data/form-australien-blomma-kontur.json"), wh: BLOMMA_WH, s: 760. / BLOMMA_WH[0], mitt: [1232., 500.],
        botten: "#3F8F8C", platta: "#62A8A4", plr: [560., 425.], linje: "hsl(105 40% 14%)", rit: 8.0, vanta: [420., -300.], liv: Liv::Blomma, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "australien-bumerang-fika.png", kontur: include_str!("../data/form-australien-bumerang-kontur.json"), wh: BUMERANG_WH, s: 800. / BUMERANG_WH[0], mitt: [1265., 555.],
        botten: "#3E6FA3", platta: "#6A93BF", plr: [590., 400.], linje: "hsl(24 60% 14%)", rit: 7.08, vanta: [420., -320.], liv: Liv::Bumerang, fraga: R35, namn: R36, fakta: R37 },
];
/// en punkt i sakens ruta, i bildens px
fn px(k: &Sak, x: f64, y: f64) -> [f64; 2] { [k.mitt[0] + k.s * (x - k.wh[0] / 2.), k.mitt[1] + k.s * (y - k.wh[1] / 2.)] }

/// gulkritan runt kakan är borta så här långt efter att den fått liv: då byts den hela bilden mot fatet och kakan för sig (main.rs)
pub const GULT: f64 = 1.15;
/// Malin säger 31 när kakan har börjat tippa
pub const TIPPAR: f64 = GULT + 0.55;
/// kokosflingorna: där de sitter på kakan och där de landar på fatet (sakens ruta), och vridningen
const FLINGOR: [([f64; 2], [f64; 2], f64); 6] = [([560., 330.], [330., 760.], -20.), ([700., 250.], [520., 905.], 35.), ([1000., 300.], [1010., 935.], -40.), ([1150., 420.], [1295., 800.], 15.), ([450., 520.], [262., 690.], 60.), ([1200., 600.], [1345., 700.], -65.)];
/// kakan tippar över på hörnet och tillbaka, och lite kokos faller ner på fatet och ligger kvar
pub fn kakan<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv - GULT; if u < 0. { return Svgr::empty(); } let k = &SAKER[0]; let [x0, y0] = px(k, 0., 0.); let [rx, ry, rw, rh] = KAKA_RUTA; let [kx, ky] = px(k, rx, ry); let [hx, hy] = px(k, 817., 898.);
    let v = -8. * bump(u, 0.05, 0.95) + 3.5 * bump(u, 1.0, 0.75);          // åt vänster kring det närmaste hörnet, och en liten gungning tillbaka
    let bild = |fil: &'static str, x: f64, y: f64, w: f64, h: f64, tr: String| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={tr} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />));
    let flingor: Vec<Svgr<'a>> = FLINGOR.iter().enumerate().map(|(i, &(a, b, vr))| { let w = ((u - 0.25 - 0.11 * i as f64) / 0.6).clamp(0., 1.); if w <= 0. { return Svgr::empty(); }
        let ([ax, ay], [bx, by]) = (px(k, a[0], a[1]), px(k, b[0], b[1])); let (x, y) = (ax + (bx - ax) * w, ay + (by - ay) * w * w);          // faller fortare och fortare
        fframes::svgr!(<rect transform={format!("translate({x:.1} {y:.1}) rotate({:.1})", vr + 140. * (1. - w))} x="-14" y="-5.5" width="28" height="11" rx="4.5" fill="#F7EFDF" stroke="#C9B79C" stroke-width="1.2" opacity={(w / 0.15).min(1.)} />).into() }).collect();
    fframes::svgr!(<g>{bild("australien-fat-fika.png", x0, y0, k.s * k.wh[0], k.s * k.wh[1], String::new())}{bild("australien-kaka-ensam.png", kx, ky, k.s * rw, k.s * rh, format!("rotate({v:.2} {hx:.1} {hy:.1})"))}{flingor}</g>)
}
/// blomman vajar mjukt från skaftets fot (main.rs: skevningen)
pub fn vajar(u: f64) -> f64 { 1.5 * mjuk(u / 0.5) * (TAU * u / 2.8).sin() }

/// bumerangen lyfter (s efter att den fått liv, när gulkritan är borta) och flyger så här länge. Malin säger 37 en halv sekund in i flykten, och den är tillbaka när hon har sagt klart
pub const LYFTER: f64 = 1.0; const FLYKT: f64 = 2.8;
pub const FLYGER: f64 = LYFTER + 0.5;
/// en vid, lugn oval: åt höger, upp, längs överkanten och tillbaka från vänster, två varv kring sin egen mitt och mindre längst bort. Den landar där den lyfte och sätter sig mjukt.
/// (flytt i bildens px, skala, vridning). Måtten håller den minst 40 px från nallen och fönsterkarmen hela vägen
pub fn flyger(u: f64) -> ([f64; 2], f64, f64) {
    let u = u - LYFTER; let f = mjuk(u / FLYKT); let (v, bort) = (TAU * f, 0.5 - 0.5 * (TAU * f).cos());
    let lyft = 16. * (mjuk(u / 0.35) - mjuk((u - FLYKT + 0.35) / 0.35)); let satt = bump(u, FLYKT, 0.4);
    ([270. * v.sin() + 30. * bort, -290. * bort - lyft + 7. * satt], 1. - 0.45 * bort.powf(0.6), -720. * f + 1.5 * satt)
}
