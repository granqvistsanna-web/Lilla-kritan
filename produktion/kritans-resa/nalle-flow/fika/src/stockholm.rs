//! Stockholms saker (127, PLATS=stockholm): kanelbullen, dalahästen som vaggar till på sina ben, och tunnelbanestationen, där tåget rullar iväg i tunneln och ett tåg kommer in igen.
//! Repliker: avsnitt/127-bussen-till-stockholm/rost-3-fika.txt. Längderna: ../../stopp/src/stockholm_rader.rs. Bilderna: ../../stopp/klipp-stockholm.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{stockholm_matt::*, stockholm_rader::*};
use std::f64::consts::TAU;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "stockholm-bulle-fika.png", kontur: include_str!("../data/form-stockholm-bulle-kontur.json"), wh: BULLE_WH, s: 900. / BULLE_WH[0], mitt: [1225., 510.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 410.], linje: "hsl(24 60% 24%)", rit: 5.8, vanta: [420., -290.], liv: Liv::Bulle, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "stockholm-dalahast-fika.png", kontur: include_str!("../data/form-stockholm-dalahast-kontur.json"), wh: DALAHAST_WH, s: 660. / DALAHAST_WH[1], mitt: [1225., 505.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [540., 410.], linje: "hsl(8 55% 24%)", rit: 6.6, vanta: [400., -200.], liv: Liv::Dalahast, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "stockholm-tag-fika.png", kontur: include_str!("../data/form-stockholm-tag-kontur.json"), wh: TAG_WH, s: 900. / TAG_WH[0], mitt: [1225., 505.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [600., 400.], linje: "hsl(215 45% 22%)", rit: 6.4, vanta: [470., -270.], liv: Liv::Tag, fraga: R35, namn: R36, fakta: FAKTA_TAG },
];
/// dalahästen vaggar till, från framben till bakben, och ställer sig stilla: (grader, lyftet i px). Den vrids kring fötternas mitt och lyfts, så att inget ben går ner genom marken
pub fn vagga(u: f64) -> (f64, f64) { let v = 4.2 * mjuk(u / 0.3) * (-0.55 * u.max(0.)).exp() * (TAU * u / 1.3).sin(); let k = SAKER[1].s; (v, 270. * k * v.to_radians().sin().abs()) }
/// tåget rullar iväg, sedan säger Malin 37
pub const FRAMME: f64 = 2.1;
/// 37b "Det heter tunnelbana!" (Sanna 29/12: "mention tunnelbana"), s efter 37:s början: då rullar ett tåg in på stationen från vänster
pub const HETER: f64 = 3.4;
/// replikerna 37 och 37b tillsammans
pub const FAKTA_TAG: f64 = HETER + R37B;
/// ett tåg kommer in igen (s efter liv), och hur länge det rullar innan det står vid perrongen
const UT: [f64; 2] = [4.5, 3.2];
/// tunnelbanestationen (Sanna 2/1: "make it look more like tunnelbana"): stationen står still medan tåget rullar, bakom valvets ben och perrongen. Första tåget rullar iväg åt höger, nästa kommer från vänster och stannar på samma plats
pub fn tag<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let (x0, y0) = (k.mitt[0] - w / 2., k.mitt[1] - h / 2.); let [rx, ry, rb, rh] = TB_TAG_RUTA; let (hem, tb) = (x0 + rx * w, rb * w); let [v, r] = TB_KLIPP.map(|q| x0 + q * w);
    let lager = |fil: &str, y: f64, hh: f64| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x0} y={y} width={w} height={hh} preserveAspectRatio="none" />)).into() };
    // iväg: farten växer mjukt i 1,1 s, sedan jämn, 330 px/s. Tillbaka: jämn fart som bromsar mjukt
    let a = (u - 0.6).max(0.); let bort = hem + 330. * if a < 1.1 { a * a / 2.2 } else { a - 0.55 };
    let s = ((u - UT[0]) / UT[1]).clamp(0., 1.); let e = if s < 0.5 { s / 0.75 } else { 1. - (1. - s) * (1. - s) / 0.75 }; let start = v - tb - 4.;
    let (x, skak) = if u < UT[0] { (bort, (a / 0.6).min(1.)) } else { (start + (hem - start) * e, 1. - s) };
    let vagn = if x > r { Svgr::empty() } else { ctx.get_image(TB_TAG.0).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y0 + ry * h + 1.4 * skak * (TAU * u / 0.5).sin()} width={tb} height={rh * h} preserveAspectRatio="none" />)).into() };
    fframes::svgr!(<g><clipPath id="sth-station"><rect x={v} y={y0} width={r - v} height={h} /></clipPath>{lager(TB_STATION.0, y0, h)}<g clip-path="url(#sth-station)">{vagn}</g>{lager(TB_FRAM.0, y0 + TB_FRAM_Y * h, (1. - TB_FRAM_Y) * h)}</g>)
}
