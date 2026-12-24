//! Flodens saker (110, PLATS=floden): leran där två fotspår trycks ner, vassen med vattnet som stiger runt stråna, och den lilla ön där krokodilen
//! kryper upp, lägger sig och blundar. Repliker: avsnitt/110-bussen-till-floden/rost-3-fika.txt. Längderna: ../../stopp/src/flod_rader.rs.
use crate::{bump, fonster, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{floden::{Lage2, Pose, KROKODILEN}, StoppFilm};
use kresa_stopp::flod_rader::*;
use std::f64::consts::{PI, TAU};

/// 26 paus, 27 vill du fika, 41 nu åker vi
pub const LANGD: [f64; 3] = [R26, R27, R41];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "form-lerpol.png", kontur: include_str!("../data/form-lerpol-kontur.json"), wh: [906., 322.], s: 0.9, mitt: [1230., 560.],
        botten: "#EE6C5F", platta: "#F48B7E", plr: [570., 372.], linje: "hsl(18 50% 20%)", rit: 4.2, vanta: [330., -270.], liv: Liv::Lera, fraga: R30, namn: R31, fakta: R32 },
    Sak { bild: "form-vass.png", kontur: include_str!("../data/form-vass-kontur.json"), wh: [704., 1193.], s: 0.53, mitt: [1230., 566.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [500., 366.], linje: "hsl(110 45% 18%)", rit: 5.6, vanta: [400., -180.], liv: Liv::Vass, fraga: R33, namn: R34, fakta: R35 },
    Sak { bild: "form-o.png", kontur: include_str!("../data/form-o-kontur.json"), wh: [744., 475.], s: 1.08, mitt: [1230., 540.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [570., 392.], linje: "hsl(265 40% 22%)", rit: 4.0, vanta: [380., -220.], liv: Liv::Kryper, fraga: R36, namn: R37, fakta: R38 },
];

/// fotspåren: tid efter liv, plats i lerans bild
const SPAR: [(f64, [f64; 2], f64); 2] = [(0.1, [340., 140.], -8.), (1.5, [585., 128.], 6.)];
/// leran dallrar när foten trycks ner (skev i grader)
pub fn dallr(u: f64) -> f64 { SPAR.iter().filter(|s| u > s.0).map(|s| { let v = u - s.0; 3.4 * (-2.6 * v).exp() * (TAU * 2.1 * v).sin() }).sum() }
pub fn fotspar<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let (k, u) = (&SAKER[0], t - liv);
    let r: Vec<Svgr<'a>> = SPAR.iter().filter_map(|&(t0, p, vrid)| { let v = mjuk((u - t0) / 0.35); if v <= 0. { return None; }
        let tryck = 1. + 0.12 * bump(u, t0 + 0.05, 0.45);
        let form = |farg: &'static str, dy: f64| -> Svgr<'a> { fframes::svgr!(<g transform={format!("translate(0 {dy})")} fill={farg}><ellipse cx="0" cy="16" rx="50" ry="40" />
            <ellipse cx="-52" cy="-30" rx="17" ry="20" transform="rotate(-24 -52 -30)" /><ellipse cx="-18" cy="-47" rx="18" ry="22" /><ellipse cx="20" cy="-47" rx="18" ry="22" /><ellipse cx="54" cy="-30" rx="17" ry="20" transform="rotate(24 54 -30)" /></g>) };
        Some(fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({:.3} {:.3}) rotate({vrid})", k.mitt[0] + k.s * (p[0] - k.wh[0] / 2.), k.mitt[1] + k.s * (p[1] - k.wh[1] / 2.), tryck, 0.72 * tryck)} opacity={v}>{form("#A8653F", 7.)}{form("#4E2A1B", 0.)}</g>)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}

/// vassen vajar lugnt
pub fn vaj(u: f64) -> f64 { 1.7 * mjuk(u / 0.6) * (TAU * u / 3.0).sin() }
/// vattnet som stiger runt stråna. fram: halvan framför vassen, annars halvan bakom
pub fn vatten<'a>(t: f64, liv: f64, fram: bool) -> Svgr<'a> {
    let u = t - liv; let g = mjuk(u / 1.5); if g <= 0. { return Svgr::empty(); }
    let k = &SAKER[1]; let cx = k.mitt[0]; let cy = k.mitt[1] + k.s * k.wh[1] / 2. - 34. * g; let (rx, ry) = (300. * (0.35 + 0.65 * g), 40. * (0.2 + 0.8 * g));
    let yta = |x: f64| cy + 3. * (x / 34. + 1.8 * t).sin();
    let kant: String = (0..=40).map(|i| { let x = cx - rx + rx * i as f64 / 20.; format!(" L{x:.1} {:.1}", yta(x)) }).collect();
    let v = |x0: f64, b: f64, dy: f64| format!("M{x0:.1} {:.1} q{:.1} 9 {b:.1} 0", cy + dy + 2. * (1.6 * t + x0).sin(), b / 2.);
    if !fram { return fframes::svgr!(<ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#5FA9A2" opacity={mjuk(u / 0.3)} />); }
    fframes::svgr!(<g opacity={mjuk(u / 0.3)}><path d={format!("M{:.1} {cy:.1}{kant} A{rx:.1} {ry:.1} 0 0 1 {:.1} {cy:.1} Z", cx - rx, cx - rx)} fill="#4F9892" />
        <path d={[v(cx - 0.66 * rx, 0.5 * rx, 12.), v(cx + 0.05 * rx, 0.55 * rx, 20.), v(cx - 0.2 * rx, 0.3 * rx, 31.)].join(" ")} fill="none" stroke="#9AD6C6" stroke-width="5" stroke-linecap="round" /></g>)
}

/// krokodilen går upp på ön (s), och ligger och blundar vid LAGD
const GAR: f64 = 2.6;
pub const LAGD: f64 = GAR + 1.1;
pub fn krokodilen() -> StoppFilm { StoppFilm::new(KROKODILEN, None) }
pub fn kryper<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (Some(f), u) = (f, t - liv) else { return Svgr::empty() }; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let s = 0.52; let g = mjuk(u / GAR); let vag = 900. * g; let gar = fonster(u, 0., GAR, 0.3); let ligg = mjuk((u - GAR + 0.1) / 1.1);
    let mut p = Pose { ligg, huvud: 1. * (TAU * t / 2.8).sin() * (1. - ligg) - 1.5 * ligg, ..Default::default() };
    // samma gång som på stoppet: foten i marken glider bakåt lika fort som kroppen går
    for (i, fas) in [0., 0.5, 0.5, 0.].iter().enumerate() { let q = (vag / 95. + 0.25 + fas).rem_euclid(1.); let (v, l) = if q < 0.5 { (1. - 4. * q, 0.) } else { let w = (q - 0.5) * 2.; (-1. + 2. * mjuk(w), (PI * w).sin()) }; p.ben[i] = (11. * v * gar, 15. * l * gar); }
    p.kropp[1] = -3. * (TAU * vag / 95.).cos().abs() * gar;
    // upp på sanden: marken stiger när den kommer in över vattenringen
    let x = k.mitt[0] + 20. + 900. * (1. - g); let upp = mjuk((k.mitt[0] + 470. - x) / 330.);
    let y = k.mitt[1] + k.s * (415. - k.wh[1] / 2.) - 62. * upp; let lut = 7. * bump(upp, 0., 1.);
    let bl = (1. - mjuk((u - LAGD + 0.1) / 0.4)) * (1. - bump(u, 1.3, 0.2)); let andas = 0.012 * (TAU * t / 3.).sin();
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({lut:.2}) scale({s} {:.4}) translate({} {})", s * (1. + andas), -KROKODILEN.fot[0], -KROKODILEN.fot[1])}>{f.fl_fri(Lage2 { bl, gul: [-1., 12.] }, &p, ctx)}</g>)
}
