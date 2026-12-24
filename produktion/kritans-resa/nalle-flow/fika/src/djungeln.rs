//! Djungelns saker (107, PLATS=djungeln): regnmolnet med stora varma droppar, bananen som åker upp, och det stora bladet där den lilla grodan sätter sig.
//! Repliker: avsnitt/107-bussen-till-djungeln/rost-3-fika.txt, längderna ur assets/ljud/roster/bussen-till-djungeln/17–32
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{djungeln::GRODAN, droppe, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 17 paus, 18 vill du fika, 32 nu åker vi
pub const LANGD: [f64; 3] = [1.81, 2.91, 0.86];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "form-regnmoln.png", kontur: include_str!("../data/form-regnmoln-kontur.json"), wh: [805., 471.], s: 0.88, mitt: [1230., 350.],
        botten: "#4F9BDC", platta: "#74B4EA", plr: [560., 430.], linje: "hsl(214 45% 24%)", rit: 4.0, vanta: [420., 330.], liv: Liv::Regnar, fraga: 1.67, namn: 1.26, fakta: 1.92 },
    Sak { bild: "form-banan.png", kontur: include_str!("../data/form-banan-kontur.json"), wh: [706., 607.], s: 0.94, mitt: [1230., 580.],
        botten: "#EE6C5F", platta: "#F48B7E", plr: [540., 430.], linje: "hsl(28 75% 24%)", rit: 4.2, vanta: [330., 230.], liv: Liv::Lyfter, fraga: 0.96, namn: 0.99, fakta: 1.93 },
    Sak { bild: "form-blad-stort.png", kontur: include_str!("../data/form-blad-stort-kontur.json"), wh: [618., 735.], s: 0.76, mitt: [1230., 610.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [520., 430.], linje: "hsl(165 55% 17%)", rit: 4.0, vanta: [370., -60.], liv: Liv::Sitter, fraga: 1.19, namn: 1.48, fakta: 1.32 },
];

/// stora, lugna droppar ur molnet: de börjar bakom molnets underkant och faller ner bakom rullgardinens list
pub fn regn<'a>(t: f64, liv: f64, slut: f64) -> Svgr<'a> {
    let k = &SAKER[0]; let topp = k.mitt[1] + 0.3 * k.s * k.wh[1];
    let r: Vec<Svgr<'a>> = (0..60).filter_map(|i| { let i = i as f64; let t0 = liv - 0.3 + 0.17 * i; let u = (t - t0) / 1.5;
        if !(0. ..1.).contains(&u) || t0 > slut - 2.1 { return None; }
        let x = k.mitt[0] + 540. * ((i * 0.618) % 1. - 0.5);
        Some(droppe(x, topp + 660. * (0.55 * u + 0.45 * u * u), 24. + 9. * ((i * 0.37) % 1.), 1.45, 1.)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// bananen åker upp en bit: "Bananerna växer högt upp"
pub fn lyft(u: f64) -> f64 { -135. * mjuk((u - 0.7) / 1.8) }

/// grodans hopp: börjar H0 s in, tar HT s
const H0: f64 = 0.7;
const HT: f64 = 0.9;
pub const SITTER: f64 = H0 + HT;
/// bladet vajar lugnt, och sjunker lite när grodan landar
pub fn vaj(u: f64) -> f64 { 1.5 * mjuk(u / 0.5) * (TAU * u / 3.2).sin() }
pub fn dopp(u: f64) -> f64 { let v = u - SITTER; if v > 0. { 15. * (PI * (v / 0.5).min(1.)).sin() } else { 0. } }
/// bladets övre kant där grodan sitter, i bildens px
const PLATS: [f64; 2] = [415., 16.];
const HOJD: f64 = 245.;
pub fn grodan() -> StoppFilm { StoppFilm::new(Stopp { djur: "grodaliten", ..GRODAN }, None) }
pub fn hoppar<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, k: &Sak, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (Some(f), u) = (f, t - liv) else { return Svgr::empty() };
    let h = ((u - H0) / HT).clamp(0., 1.); if h <= 0. { return Svgr::empty(); }
    // platsen på bladet följer bladets egen rörelse (Fika::sak: skev kring foten)
    let q = [k.s * (PLATS[0] - k.wh[0] / 2.), k.s * (PLATS[1] - k.wh[1] + 10.)];
    let m = [k.mitt[0] + q[0] + vaj(u).to_radians().tan() * q[1], k.mitt[1] + dopp(u) + k.s * (k.wh[1] / 2. - 10.) + q[1]];
    let (x, y) = (m[0] + 640. * (1. - h), m[1] + 260. * (1. - h) - 250. * 4. * h * (1. - h));
    let luft = (PI * h).sin(); let luta = if h < 1. { -20. * (PI * h).cos() * luft.sqrt() } else { 0. };
    let tryck = 0.13 * bump(t, liv + SITTER - 0.04, 0.45); let s = HOJD / 1000.;
    let andas = 0.012 * (TAU * t / 2.6).sin();
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) rotate({:.2}) scale({:.4} {:.4}) translate({} {})", luta - 3. * h, s * (1. + 0.5 * tryck), s * (1. - tryck + andas), -GRODAN.fot[0], -GRODAN.fot[1])}>
        {f.dj_docka(t, h, bump(u, SITTER + 0.9, 0.9), &[liv + SITTER + 0.6, liv + SITTER + 3.4], [-1., 12.], "", ctx)}</g>)
}
