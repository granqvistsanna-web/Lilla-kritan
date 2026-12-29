//! Stockholms saker (127, PLATS=stockholm): kanelbullen, dalahästen som vaggar till på sina ben, och tunnelbanetåget som rullar in i sin tunnel.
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
    Sak { bild: "stockholm-tag-fika.png", kontur: include_str!("../data/form-stockholm-tag-kontur.json"), wh: TAG_WH, s: 930. / TAG_WH[0], mitt: [1225., 500.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [590., 310.], linje: "hsl(215 45% 22%)", rit: 6.4, vanta: [430., -250.], liv: Liv::Tag, fraga: R35, namn: R36, fakta: FAKTA_TAG },
];
/// dalahästen vaggar till, från framben till bakben, och ställer sig stilla: (grader, lyftet i px). Den vrids kring fötternas mitt och lyfts, så att inget ben går ner genom marken
pub fn vagga(u: f64) -> (f64, f64) { let v = 4.2 * mjuk(u / 0.3) * (-0.55 * u.max(0.)).exp() * (TAU * u / 1.3).sin(); let k = SAKER[1].s; (v, 270. * k * v.to_radians().sin().abs()) }
/// tågets nos är inne i tunneln, sedan säger Malin 37
pub const FRAMME: f64 = 2.1;
/// 37b "Det heter tunnelbana!" (Sanna 29/12: "mention tunnelbana"), s efter 37:s början: då rullar ett tåg ut ur tunneln igen, med nosen mot oss till vänster
pub const HETER: f64 = 3.4;
/// replikerna 37 och 37b tillsammans
pub const FAKTA_TAG: f64 = HETER + R37B;
/// nosen kommer ut (s efter liv), och hur länge tåget rullar innan det har stannat med hela tåget ute
const UT: [f64; 2] = [4.5, 3.2];
/// tunnelbanetåget rullar in i kullens tunnel (127, Sanna 27/12: "Tunnelbanetåget"): kullen glider in från höger bakom tåget, sedan rullar tåget tills det är borta
pub fn tag<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let rals = k.mitt[1] + k.s * k.wh[1] / 2.;
    // teckningen är stor. Medan kullen glider in blir tåget mindre och flyttar sig åt vänster, med hjulen kvar på rälsen
    let c = mjuk(u / 0.95); let w = k.s * k.wh[0] + (620. - k.s * k.wh[0]) * c; let h = w * k.wh[1] / k.wh[0]; let mx = k.mitt[0] + (1110. - k.mitt[0]) * c;
    // tunnel.png har 1,5 px per px, här 1,4. TUNNEL_MYNNING: mitt, halva bredden, höjden och rälsens y i bilden
    let q = 1. / 1.4; let th = 741. * q; let tw = th * TUNNEL.1; let glid = 660. * (1. - mjuk(u / 0.95)); let tx = 1892. - tw + glid; let [m, r, hojd, y0] = TUNNEL_MYNNING; let ty = rals - y0 * q;
    let (cx, r, b) = (tx + m * q, r * q, 1.6 * r * q); let topp = rals - hojd * q + b;
    // farten växer mjukt i 0,9 s, sedan jämn: 310 px/s
    let v = (u - 1.1).max(0.); let dx = 310. * if v < 0.9 { v * v / 1.8 } else { v - 0.45 }; let x = mx - w / 2. + dx; let skak = 1.4 * (v / 0.6).min(1.) * (TAU * v / 0.5).sin();
    let bana = 1900. - 1210. * mjuk((u - 0.1) / 0.85);
    let kulle = ctx.get_image(TUNNEL.0).map(|im| fframes::svgr!(<image href={im.href()} x={tx} y={ty} width={tw} height={th} preserveAspectRatio="none" />));
    // tillbaka: samma bild spegelvänd. Jämn fart som bromsar mjukt den sista delen, till samma plats som första tåget rullade från
    let s = ((u - UT[0]) / UT[1]).clamp(0., 1.); let e = if s < 0.5 { s / 0.75 } else { 1. - (1. - s) * (1. - s) / 0.75 }; let hem = mx - w / 2.; let x2 = cx + r + (hem - cx - r) * e;
    let skak2 = if s < 1. { 1.4 * (1. - s) * (TAU * u / 0.5).sin() } else { 0. };
    let vagn = if u >= UT[0] { ctx.get_image(k.bild).map(|im| fframes::svgr!(<g transform={format!("translate({:.2} {:.2}) scale(-1 1)", x2 + w, rals - h + skak2)}><image href={im.href()} x="0" y="0" width={w} height={h} /></g>)) }
        else if x > cx + r { None } else { ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={rals - h + skak} width={w} height={h} />)) };
    // det som syns av tåget: allt till vänster om mynningens mitt, och mynningen själv
    fframes::svgr!(<g><clipPath id="sth-tunnel"><path d={format!("M-200 0 H{cx:.1} V{:.1} A{r:.1} {b:.1} 0 0 1 {:.1} {topp:.1} V1000 H-200 Z", topp - b, cx + r)} /></clipPath>
        <rect x={bana} y={rals + 4.} width="1300" height="24" rx="12" fill="#A98A70" />{kulle}
        <g clip-path="url(#sth-tunnel)"><rect x={bana + 8.} y={rals - 3.} width="1300" height="9" rx="4.5" fill="#77727F" />{vagn}</g></g>)
}
