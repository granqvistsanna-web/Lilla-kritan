//! Tokyos saker (129, PLATS=tokyo): risbollen på sitt fat som vickar till, solfjädern som fläktar, och bron som den lilla karpen simmar under.
//! Repliker: avsnitt/129-bussen-till-tokyo/rost-3-fika.txt. Längderna: ../../stopp/src/tokyo_rader.rs. Bilderna: ../../stopp/klipp-tokyo.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{tokyo::{vila, Djur, KARPEN}, tokyo_matt::*, tokyo_rader::*, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
/// raderna om risbollen i följd: 30b den heter onigiri, 31 hur riset känns, 31b mellanmålet (Sanna 29/12). Samma pauser i ../../ljud/text-tokyo.py
const ONIGIRI: f64 = R30B + 0.45 + R31 + 0.45 + R31B;
pub const SAKER: [Sak; 3] = [
    Sak { bild: "tokyo-risboll-fika.png", kontur: include_str!("../data/form-tokyo-risboll-kontur.json"), wh: RISBOLL_WH, s: 780. / RISBOLL_WH[0], mitt: [1225., 500.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [560., 410.], linje: "hsl(178 60% 16%)", rit: 5.0, vanta: [420., -290.], liv: Liv::Vickar, fraga: R29, namn: R30, fakta: ONIGIRI },
    Sak { bild: "tokyo-solfjader-fika.png", kontur: include_str!("../data/form-tokyo-solfjader-kontur.json"), wh: SOLFJADER_WH, s: 900. / SOLFJADER_WH[0], mitt: [1270., 490.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [580., 415.], linje: "hsl(265 45% 22%)", rit: 6.6, vanta: [420., -260.], liv: Liv::Flaktar, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "tokyo-bro-fika-fika.png", kontur: include_str!("../data/form-tokyo-bro-fika-kontur.json"), wh: BRON_WH, s: 1030. / BRON_WH[0], mitt: [1270., 480.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [605., 350.], linje: "hsl(8 60% 26%)", rit: 6.2, vanta: [420., -330.], liv: Liv::Under, fraga: R35, namn: R36, fakta: R37 },
];
/// risbollen vickar runt sin fot och blir stilla, och en gång till när mellanmålet nämns (31b börjar 0,6 s + raderna före efter `liv`)
pub fn vick(u: f64) -> f64 { vicket(u) + 0.7 * vicket(u - 0.6 - R30B - R31 - 0.9 - 0.3) }
fn vicket(u: f64) -> f64 { if u <= 0. { 0. } else { 7. * (-1.1 * u).exp() * (TAU * u / 0.95).sin() } }
/// solfjädern fläktar lugnt kring sin sprint medan Malin säger att det är skönt, och blir stilla
pub fn flaktar(u: f64) -> f64 { if u <= 0. { 0. } else { 7.5 * mjuk(u / 0.5) * (1. - mjuk((u - 2.15) / 0.5)) * (TAU * u / 1.55).sin() } }
/// brisen: tre mjuka kritstreck som drar ut från solfjäderns kanter, ett på varje slag
pub fn brisen<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let k = &SAKER[1]; let [cx, cy] = k.mitt; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]);
    let r: Vec<Svgr<'a>> = (0..4).filter_map(|i| { let u = (t - liv - 0.3 - 0.6 * i as f64) / 1.2; if !(0. ..1.).contains(&u) { return None; } let sida = if i % 2 == 0 { 1. } else { -1. }; let op = 0.8 * (PI * u).sin();
        let d: String = (0..3).map(|j| { let (x, y, l) = (cx + sida * (0.40 * w + 26. * j as f64 + 46. * mjuk(u)), cy - 0.34 * h - 44. * j as f64, 62. - 10. * j as f64); format!("M{x:.1} {y:.1} q{:.1} -20 {:.1} -2 q{:.1} 16 {:.1} 0 ", sida * 0.28 * l, sida * 0.5 * l, sida * 0.25 * l, sida * 0.5 * l) }).collect();
        Some(fframes::svgr!(<path d={d} fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity={op} />)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// karpen är mitt under bron så här långt efter `liv`; Malin säger 37 strax före
pub const FRAMME: f64 = 0.9;
/// den lilla karpen i återblickens storlek
pub fn karpen() -> StoppFilm { StoppFilm::new(Stopp { djur: "karpliten", ..KARPEN }, None) }
/// vattnet under bron, och karpen som simmar från höger till vänster under ytan. Ritas bakom bron
pub fn under<'a>(karp: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[2]; let fot = k.mitt[1] + 0.5 * k.s * k.wh[1]; let u = t - liv; let v = mjuk((u + 0.5) / 0.5); if v <= 0. { return Svgr::empty(); }
    let (cx, cy, rx, ry) = (k.mitt[0], fot + 30., 540., 98.); let x = cx + 470. - 940. * ((u + 0.1) / 3.6).clamp(0., 1.); let y = cy + 26. + 5. * (TAU * u / 1.9).sin();
    let fisk = if u < -0.1 || u > 3.5 { Svgr::empty() } else { karp.map(|f| { let mut p = vila(Djur::Karp, t); p.v.push(("stjart", 13. * (TAU * u / 0.85).sin())); let s = 0.27; let op = mjuk((u + 0.1) / 0.5) * mjuk((3.5 - u) / 0.5); fframes::svgr!(<g opacity={0.8 * op} transform={format!("translate({x:.1} {y:.1}) scale({s}) translate(-512 -512)")}>{f.to_fri(1., [-1., 12.], 0., &p, ctx)}</g>) }).unwrap_or_else(Svgr::empty) };
    let vag = |i: i32| { let w = (TAU * t / 3.4 + 1.7 * i as f64).sin(); let (a, b) = (cx - 330. + 210. * i as f64 + 9. * w, cy - 36. + 40. * (i % 3) as f64); format!("M{a:.1} {b:.1} q28 -9 56 0 q28 9 56 0") };
    let strand = |d: f64| -> Svgr<'a> { fframes::svgr!(<g><ellipse cx={cx + d} cy={fot - 2.} rx="166" ry="40" fill="#A9A79F" /><ellipse cx={cx + d} cy={fot - 4.} rx="160" ry="36" fill="#CBC9C0" /><ellipse cx={cx + d} cy={fot - 7.} rx="155" ry="33" fill="#A5C97A" /></g>) };   // brons fötter står på land
    fframes::svgr!(<g opacity={v}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#4F9DB8" /><ellipse cx={cx} cy={cy + 8.} rx={rx - 22.} ry={ry - 16.} fill="#68B4CB" /><clipPath id="brovatten"><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath><g clip-path="url(#brovatten)">{fisk}</g>{strand(-417.)}{strand(417.)}
        <path d={(0..4).map(vag).collect::<String>()} fill="none" stroke="#CFEDF3" stroke-width="6" stroke-linecap="round" opacity="0.75" /></g>)
}
