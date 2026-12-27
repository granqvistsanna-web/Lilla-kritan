//! Tokyos saker (129, PLATS=tokyo): risbollen som vickar till, tallen med tussar som gungar en i taget, och bron som den lilla karpen simmar under.
//! Repliker: avsnitt/129-bussen-till-tokyo/rost-3-fika.txt. Längderna: ../../stopp/src/tokyo_rader.rs. Bilderna: ../../stopp/klipp-tokyo.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{tokyo::{vila, Djur, KARPEN}, tokyo_matt::*, tokyo_rader::*, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "tokyo-risboll-fika.png", kontur: include_str!("../data/form-tokyo-risboll-kontur.json"), wh: RISBOLL_WH, s: 610. / RISBOLL_WH[0], mitt: [1225., 500.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [560., 410.], linje: "hsl(178 60% 16%)", rit: 3.8, vanta: [420., -290.], liv: Liv::Vickar, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "tokyo-tall-fika-fika.png", kontur: include_str!("../data/form-tokyo-tall-fika-kontur.json"), wh: TALLEN_WH, s: 720. / TALLEN_WH[1], mitt: [1235., 505.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [580., 415.], linje: "hsl(140 40% 18%)", rit: 5.2, vanta: [420., -260.], liv: Liv::Tussar, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "tokyo-bro-fika-fika.png", kontur: include_str!("../data/form-tokyo-bro-fika-kontur.json"), wh: BRON_WH, s: 880. / BRON_WH[0], mitt: [1235., 470.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [580., 420.], linje: "hsl(8 60% 26%)", rit: 4.8, vanta: [420., -330.], liv: Liv::Under, fraga: R35, namn: R36, fakta: R37 },
];
/// risbollen vickar runt sin fot och blir stilla
pub fn vick(u: f64) -> f64 { if u <= 0. { 0. } else { 7. * (-1.1 * u).exp() * (TAU * u / 0.95).sin() } }
/// tallens tussar: en i taget sväller den lite och gungar, ovanpå sig själv i bilden (så att inget glapp syns)
pub fn tussar<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[1]; let (x0, y0) = (k.mitt[0] - k.s * k.wh[0] / 2., k.mitt[1] - k.s * k.wh[1] / 2.);
    let r: Vec<Svgr<'a>> = TUSSAR.iter().enumerate().filter_map(|(i, &[x, y, w, h])| { let u = (t - liv - 0.15 - 0.75 * i as f64) / 1.5; if !(0. ..1.).contains(&u) { return None; } let v = (PI * u).sin().powi(2);
        let (cx, cy) = (x0 + k.s * (x + w / 2.), y0 + k.s * (y + h / 2.)); ctx.get_image(["tokyo-tuss-0.png", "tokyo-tuss-1.png", "tokyo-tuss-2.png"][i]).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({cx:.1} {cy:.1}) rotate({:.2}) scale({:.4})", 2.4 * v * (TAU * u).sin(), k.s * (1. + 0.1 * v))} x={-w / 2.} y={-h / 2.} width={w} height={h} preserveAspectRatio="none" />)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// karpen är mitt under bron så här långt efter `liv`; Malin säger 37 strax före
pub const FRAMME: f64 = 0.9;
/// den lilla karpen i återblickens storlek
pub fn karpen() -> StoppFilm { StoppFilm::new(Stopp { djur: "karpliten", ..KARPEN }, None) }
/// vattnet under bron, och karpen som simmar från höger till vänster under ytan. Ritas bakom bron
pub fn under<'a>(karp: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[2]; let fot = k.mitt[1] + 0.5 * k.s * k.wh[1]; let u = t - liv; let v = mjuk((u + 0.5) / 0.5); if v <= 0. { return Svgr::empty(); }
    let (cx, cy, rx, ry) = (k.mitt[0], fot + 50., 545., 138.); let x = cx + 470. - 940. * ((u + 0.1) / 3.6).clamp(0., 1.); let y = cy + 38. + 5. * (TAU * u / 1.9).sin();
    let fisk = if u < -0.1 || u > 3.5 { Svgr::empty() } else { karp.map(|f| { let mut p = vila(Djur::Karp, t); p.v.push(("stjart", 13. * (TAU * u / 0.85).sin())); let s = 0.27; let op = mjuk((u + 0.1) / 0.5) * mjuk((3.5 - u) / 0.5); fframes::svgr!(<g opacity={0.8 * op} transform={format!("translate({x:.1} {y:.1}) scale({s}) translate(-512 -512)")}>{f.to_fri(1., [-1., 12.], 0., &p, ctx)}</g>) }).unwrap_or_else(Svgr::empty) };
    let vag = |i: i32| { let w = (TAU * t / 3.4 + 1.7 * i as f64).sin(); let (a, b) = (cx - 330. + 210. * i as f64 + 9. * w, cy - 58. + 44. * (i % 3) as f64); format!("M{a:.1} {b:.1} q28 -9 56 0 q28 9 56 0") };
    let strand = |d: f64| -> Svgr<'a> { fframes::svgr!(<g><ellipse cx={cx + d} cy={fot - 2.} rx="166" ry="40" fill="#A9A79F" /><ellipse cx={cx + d} cy={fot - 4.} rx="160" ry="36" fill="#CBC9C0" /><ellipse cx={cx + d} cy={fot - 7.} rx="155" ry="33" fill="#A5C97A" /></g>) };   // brons fötter står på land
    fframes::svgr!(<g opacity={v}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#4F9DB8" /><ellipse cx={cx} cy={cy + 8.} rx={rx - 22.} ry={ry - 16.} fill="#68B4CB" /><clipPath id="brovatten"><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath><g clip-path="url(#brovatten)">{fisk}</g>{strand(-348.)}{strand(348.)}
        <path d={(0..4).map(vag).collect::<String>()} fill="none" stroke="#CFEDF3" stroke-width="6" stroke-linecap="round" opacity="0.75" /></g>)
}
