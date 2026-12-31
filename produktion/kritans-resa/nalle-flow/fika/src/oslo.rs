//! Oslos saker (136, PLATS=oslo): våfflan där ett av hjärtana glider ut, den stickade tröjan som sträcker på ärmarna, och skidorna som susar iväg och kommer tillbaka.
//! Repliker: avsnitt/136-bussen-till-oslo/rost-3-fika.txt. Längderna: ../../stopp/src/oslo_rader.rs. Bilderna: ../../stopp/klipp-oslo.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{oslo_matt::*, oslo_rader::*};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "oslo-vafflan-fika.png", kontur: include_str!("../data/form-oslo-vafflan-kontur.json"), wh: VAFFLAN_WH, s: 720. / VAFFLAN_WH[0], mitt: [1225., 490.],
        botten: "#8E6BB8", platta: "#A685CB", plr: [570., 415.], linje: "hsl(214 55% 24%)", rit: 5.0, vanta: [430., -290.], liv: Liv::Hjarta, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "oslo-trojan-fika.png", kontur: include_str!("../data/form-oslo-trojan-kontur.json"), wh: TROJAN_WH, s: 740. / TROJAN_WH[1], mitt: [1225., 490.],
        botten: "#CF6E88", platta: "#DE8CA2", plr: [570., 415.], linje: "hsl(214 55% 24%)", rit: 6.2, vanta: [420., -290.], liv: Liv::Troja, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "oslo-skidorna-fika.png", kontur: include_str!("../data/form-oslo-skidorna-kontur.json"), wh: SKIDORNA_WH, s: 780. / SKIDORNA_WH[1], mitt: [1225., 490.],
        botten: "#35A79F", platta: "#5BBFB7", plr: [580., 420.], linje: "hsl(24 50% 18%)", rit: 6.2, vanta: [430., -290.], liv: Liv::Skidor, fraga: R35, namn: R36, fakta: R37 },
];
/// en punkt i sakens bild (andelar) → plattans px
fn punkt(k: &Sak, p: [f64; 2]) -> [f64; 2] { [k.mitt[0] + k.s * k.wh[0] * (p[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (p[1] - 0.5)] }
/// ett hjärta glider ut från de andra (resten av våfflan i samma ruta), och tre lugna slingor ånga. Den hela våfflan är borta från samma ögonblick (main.rs)
pub fn hjarta<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); } let k = &SAKER[0]; let ut = mjuk((u - 0.25) / 1.1); let g = 0.055 * k.s * k.wh[0] * ut;
    let en = |fil: &'static str, dx: f64, dy: f64| -> Svgr<'a> { let [x, y] = punkt(k, [0., 0.]); ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x + dx} y={y + dy} width={k.s * k.wh[0]} height={k.s * k.wh[1]} preserveAspectRatio="none" />)).into() };
    let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| { let f = i as f64; let q = (u - 0.9 - 0.55 * f) / 2.6; if q <= 0. { return None; } let v = q.fract(); let x = k.mitt[0] + 125. * (f - 1.); let y = k.mitt[1] - 40. - 130. * v; let w = 18. * (TAU * (0.6 * q + 0.3 * f)).sin();
        Some(fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} -32 0 -64 q{:.1} -32 0 -64", 32. + w, -32. - w)} fill="none" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round" opacity={0.62 * (PI * v).sin()} />)) }).collect();
    fframes::svgr!(<g>{en("oslo-vafflan-rest.png", 0., 0.)}{en("oslo-vafflan-hjarta.png", 0., -g)}{r}</g>)
}
/// tröjan i tre bitar: ärmarna bakom kroppen lyfts två gånger från axlarna, som om den sträcker på sig, och kroppen pöser lite. Den hela tröjan är borta från samma ögonblick (main.rs)
pub fn troja<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); } let k = &SAKER[1]; let [x, y] = punkt(k, [0., 0.]); let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]);
    let lyft = 15. * bump(u, 0.2, 1.1) + 9. * bump(u, 1.5, 1.1) + 1.2 * mjuk((u - 2.6) / 0.8) * (TAU * (u - 2.6) / 3.4).sin(); let pos = 0.018 * (bump(u, 0.2, 1.1) + 0.6 * bump(u, 1.5, 1.1));
    let en = |fil: &'static str| -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />)).into() };
    let arm = |fil: &'static str, axel: [f64; 2], v: f64| -> Svgr<'a> { let [ax, ay] = punkt(k, axel); fframes::svgr!(<g transform={format!("rotate({v:.2} {ax:.1} {ay:.1})")}>{en(fil)}</g>) };
    let (mx, ned) = (k.mitt[0], y + h);
    fframes::svgr!(<g transform={format!("translate({mx:.1} {ned:.1}) scale({:.4} {:.4}) translate({:.1} {:.1})", 1. + pos, 1. + 0.5 * pos, -mx, -ned)}>{arm("oslo-trojan-arm-v.png", AXEL_V, lyft)}{arm("oslo-trojan-arm-h.png", AXEL_H, -lyft)}{en("oslo-trojan-kropp.png")}</g>)
}
/// Malin säger 34 när ärmarna är på väg ner första gången
pub const STRACKT: f64 = 0.9;
/// skidorna tar sats, susar ut till höger och glider tillbaka in och bromsar, med snö efter sig. Malin säger 37 när de har stannat
const UT: [f64; 2] = [0.35, 0.95]; const IN: [f64; 2] = [1.15, 2.15]; const BORTA: f64 = 1250.;
pub const FRAMME: f64 = IN[1] - 0.15;
/// skidornas väg i sidled från sin plats (px)
fn skidvag(u: f64) -> f64 {
    let sats = -45. * mjuk(u / UT[0]) * (1. - ((u - UT[0]) / 0.2).clamp(0., 1.));
    if u < UT[0] { sats } else if u < UT[1] { let q = (u - UT[0]) / (UT[1] - UT[0]); sats + BORTA * q * q } else if u < IN[0] { BORTA } else { let q = ((u - IN[0]) / (IN[1] - IN[0])).min(1.); BORTA * (1. - q).powi(3) }
}
pub fn skidor<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); } let k = &SAKER[2]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let mark = k.mitt[1] + h / 2.; let dx = skidvag(u); let fart = (skidvag(u + 0.02) - skidvag(u - 0.02)) / 0.04;
    let lut = (fart / 260.).clamp(-9., 9.) + 2.2 * (-2.6 * (u - IN[1]).max(0.)).exp() * (TAU * (u - IN[1]).max(0.) / 0.7).sin();
    // snön: moln som lämnas kvar där skidorna drog fram, och en skvätt när de bromsar
    let moln: Vec<Svgr<'a>> = (0..64).filter_map(|i| { let f = i as f64; let ut = i < 32; let (a, b) = if ut { (UT[0], UT[1] - 0.05) } else { (IN[0] + 0.1, IN[1] - 0.05) }; let fodd = a + (b - a) * (f % 32.) / 31.; let q = (u - fodd) / (0.75 + 0.35 * (f * 1.7).sin().abs()); if !(0. ..1.).contains(&q) { return None; }
        let sida = if ut { -1. } else { 1. }; let x = k.mitt[0] + skidvag(fodd) + sida * (0.12 + 0.16 * (f * 2.399).sin().abs()) * w + sida * 55. * q; let y = mark + 6. - (18. + 85. * (f * 3.1).cos().powi(2)) * (PI * (0.12 + 0.7 * q)).sin(); let r = (16. + 26. * (f * 5.3).sin().powi(2)) * (0.5 + 0.7 * mjuk(q / 0.4)) * (1. - q * q * q);
        Some(fframes::svgr!(<ellipse cx={x} cy={y} rx={1.25 * r} ry={r} fill={if i % 3 == 0 { "#DDEFF8" } else { "#F7FCFF" }} />)) }).collect();
    let bild: Svgr<'a> = ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />)).into();
    fframes::svgr!(<g>{if dx < 1100. { fframes::svgr!(<g transform={format!("translate({:.1} {mark:.1}) rotate({lut:.2})", k.mitt[0] + dx)}>{bild}</g>) } else { Svgr::empty() }}{moln}</g>)
}
