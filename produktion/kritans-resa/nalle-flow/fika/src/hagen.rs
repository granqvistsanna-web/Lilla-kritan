//! Hagens saker (122, PLATS=hagen): maskrosen där nallen blåser i väg fröna, äppelträdet där äpplena poppar ett i taget, och traktorn som kör hö till hästen
//! (Sanna 29/12: "gräs is too borig, change to something mre specific", "change damm to something else, maybe a fordon").
//! Kritan ritar trädet, inte äpplet (Sanna 26/12: "draw not apple in guess scene"); äpplet är redan resans märke i introt.
//! Repliker: avsnitt/122-bussen-till-hagen/rost-3-fika.txt. Längderna: ../../stopp/src/hagen_rader.rs.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{hagen::*, hagen_rader::*};
use std::f64::consts::{PI, TAU};

/// 25 paus, 26 vill du fika, 40 nu åker vi
pub const LANGD: [f64; 3] = [R25, R26, R40];
pub const SAKER: [Sak; 3] = [
    Sak { bild: MASKROS.0, kontur: include_str!("../data/form-maskros-kontur.json"), wh: MASKROS_PX, s: 0.82, mitt: [1235., 550.],
        botten: "#EE6C5F", platta: "#F48B7E", plr: [560., 410.], linje: "hsl(110 45% 18%)", rit: 6.4, vanta: [420., -230.], liv: Liv::Maskros, fraga: R30, namn: R31, fakta: R32 },
    Sak { bild: TRAD.0, kontur: include_str!("../data/form-appeltrad-kontur.json"), wh: TRAD_PX, s: 0.66, mitt: [1235., 585.],   // så lågt att hela kritan ryms i fönstret när den ritar kronan
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [560., 410.], linje: "hsl(18 45% 22%)", rit: 8.0, vanta: [400., -230.], liv: Liv::Appeltrad, fraga: R33, namn: R34, fakta: R35 },
    Sak { bild: TRAKTOR.0, kontur: include_str!("../data/form-traktor-kontur.json"), wh: TRAKTOR_PX, s: 0.88, mitt: [1243., 500.],
        botten: "#8FCB74", platta: "#B4DF98", plr: [590., 410.], linje: "hsl(215 55% 22%)", rit: 7.4, vanta: [430., -240.], liv: Liv::Traktor, fraga: R36, namn: R37, fakta: R38 },
];
/// äpplena poppar ett i taget, från vänster: en rund bit av trädbilden kring äpplet växer till och går tillbaka. Så långt emellan (../../ljud/bygg-hagen.py)
pub const POPPAR: f64 = 0.26;
pub fn applen<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[1]; let [w, h] = k.wh;
    let bitar: Vec<Svgr<'a>> = APPLEN.iter().enumerate().filter_map(|(i, &[x, y, r])| {
        let b = bump(t, liv + 0.15 + POPPAR * i as f64, 0.5); if b <= 0. { return None; }
        ctx.get_image(k.bild).map(|im| fframes::svgr!(<g transform={format!("translate({x} {y}) scale({:.4}) translate({} {})", 1. + 0.4 * b, -x, -y)}><clipPath id={format!("apple{i}")}><circle cx={x} cy={y - 4.} r={1.18 * r} /></clipPath>
            <image clip-path={format!("url(#apple{i})")} href={im.href()} width={w} height={h} /></g>)) }).collect();
    fframes::svgr!(<g transform={format!("translate({} {}) scale({}) translate({} {})", k.mitt[0], k.mitt[1], k.s, -w / 2., -h / 2.)}>{bitar}</g>)
}


/// en bild i sakens px, med sin egen transform
fn i_saken<'a>(k: &Sak, inne: Vec<Svgr<'a>>) -> Svgr<'a> { fframes::svgr!(<g transform={format!("translate({} {}) scale({}) translate({} {})", k.mitt[0], k.mitt[1], k.s, -k.wh[0] / 2., -k.wh[1] / 2.)}>{inne}</g>) }
fn bild<'a>(fil: &str, tr: String, x: f64, y: f64, w: f64, h: f64, op: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={tr} x={x} y={y} width={w} height={h} opacity={op} />)).into() }

/// nallen blåser från vänster (../../lagg-pa-hagen.py): fröna släpper ett och ett, närmast nallen först, och seglar upp åt höger. Några sitter kvar nertill
pub fn fron<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); }
    let k = &SAKER[0]; let ([cx, cy], [fx, fy], fro) = MASKROS_FRON; let [fw, fh] = MASKROS_FRO_PX; let mitt = [fx, 0.45 * fh];
    let mut ut = vec![bild(MASKROS_KAL.0, format!("skewX({:.2})", 1.2 * bump(t, liv, 1.2)), 0., 0., k.wh[0], k.wh[1], 1., ctx)];
    for (i, &[v, l]) in fro.iter().enumerate() {
        let i = i as f64; let (a, h) = (v.to_radians(), |n: f64| (i * 12.9898 + n * 78.233).sin().mul_add(43758.5453, 0.).rem_euclid(1.));
        let q = (u - 0.1 - 0.45 * (1. + a.sin() * l) - 0.35 * h(1.)).max(0.); let fart = q * q / (q + 0.7);          // släpper mjukt
        let d = (mitt[1] - fy) * l;          // från blommans mitt till fröets mitt
        let (x, y) = (cx - d * a.sin() + (130. + 210. * h(2.)) * fart, cy + d * a.cos() + (90. - 230. * h(3.)) * fart + 16. * (TAU * q / 2.3 + 6. * h(4.)).sin() * mjuk(q / 0.8));
        let mal = 18. + 14. * (TAU * q / 2.9 + 6. * h(5.)).sin(); let ner = (v - mal + 180.).rem_euclid(360.) - 180.; let vrid = mal + ner * (1. - mjuk(q / 1.5));
        let op = 1. - mjuk((q - 3.2) / 1.); if op <= 0. { continue; }
        ut.push(bild(MASKROS_FRO.0, format!("translate({x:.1} {y:.1}) rotate({vrid:.2}) scale({:.3}) translate({} {})", l + (0.62 - l) * mjuk(q / 2.), -mitt[0], -mitt[1]), 0., 0., fw, fh, op, ctx));
    }
    if u < 0.3 { ut.push(bild(k.bild, String::new(), 0., 0., k.wh[0], k.wh[1], 1. - mjuk(u / 0.3), ctx)); }          // den hela bollen tonas över i de lösa fröna
    i_saken(k, ut)
}

/// så långt har traktorn rullat (sakens px): startar mjukt
fn vag(u: f64) -> f64 { let p = (u / 1.2).clamp(0., 1.); 230. * (1.2 * (p.powi(3) - 0.5 * p.powi(4)) + (u - 1.2).max(0.)) }
/// marken under traktorn, inne i ovalen: tonas in med fyllningen, tuvor och höstrån glider bakåt när den kör
pub fn marken<'a>(t: f64, fyll: f64, liv: f64) -> Svgr<'a> {
    let op = mjuk((t - fyll) / 0.8); if op <= 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let (w, y) = (k.wh[0], k.wh[1] - 14.); let v = vag(t - liv);
    let tuvor: Vec<Svgr<'a>> = (0..8).map(|i| { let f = i as f64; let x = (f * 230. + 60. * (f * 2.4).sin() - v).rem_euclid(1840.) - 350.; let yy = y + 38. + 34. * (f * 1.9).sin().abs();
        if i % 3 == 2 { fframes::svgr!(<path d={format!("M{x:.1} {yy:.1} l46 -7 M{:.1} {:.1} l40 9", x + 10., yy + 4.)} stroke="#E9BE4F" stroke-width="8" stroke-linecap="round" fill="none" />) }
        else { fframes::svgr!(<path d={format!("M{x:.1} {yy:.1} q-12 -22 -20 -26 q14 2 23 14 q0 -22 7 -34 q6 14 6 32 q9 -12 23 -15 q-9 8 -17 29 Z")} fill="#5FA548" />) } }).collect();
    let [px, py] = [w / 2., k.wh[1] / 2.];
    let skuggor: Vec<Svgr<'a>> = TRAKTOR_HJUL.iter().map(|h| fframes::svgr!(<ellipse cx={h[0]} cy={y + 12.} rx={0.6 * h[2]} ry="15" fill="#3F7A32" opacity="0.4" />)).collect();
    fframes::svgr!(<g opacity={op}><clipPath id="traktormark"><ellipse cx={px} cy={py} rx={k.plr[0] / k.s} ry={k.plr[1] / k.s} /></clipPath>{i_saken(k, vec![fframes::svgr!(<g clip-path="url(#traktormark)"><rect x="-400" y={y - 18.} width="2000" height="400" fill="#7FBF63" />{skuggor}{tuvor}</g>)])}</g>)
}
/// traktorn kör: hjulen rullar på vägen, kroppen guppar lite, små moln ur avgasröret
pub fn traktor<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let [w, h] = k.wh; let pa = mjuk(u / 0.8); let gupp = -2.6 * pa * (0.5 - 0.5 * (TAU * 1.7 * u).cos());
    let mut ut: Vec<Svgr<'a>> = (0..4).filter_map(|i| { let q = (u / 1.8 + i as f64 / 4.).fract(); if u < 1.8 * q { return None; }
        Some(fframes::svgr!(<circle cx={1009. - 120. * q * q - 30. * q} cy={78. - 95. * q} r={11. + 24. * q} fill="#FFFFFF" opacity={0.75 * (PI * q).sin().sqrt() * (1. - 0.4 * q)} />)) }).collect();
    ut.push(bild(TRAKTOR_KAL.0, format!("translate(0 {gupp:.2})"), 0., 0., w, h, 1., ctx));
    for (fil, &[x, y, b, hh]) in [TRAKTOR_HJUL1.0, TRAKTOR_HJUL2.0, TRAKTOR_HJUL3.0].iter().zip(&TRAKTOR_HJUL) { ut.push(bild(fil, format!("translate({x} {y}) rotate({:.2})", (vag(u) / (b / 2.)).to_degrees()), -b / 2., -hh / 2., b, hh, 1., ctx)); }
    i_saken(k, ut)
}
