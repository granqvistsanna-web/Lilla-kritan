//! Brasilias saker (131, PLATS=brasilia): det varma ostbrödet, fotbollen som studsar till, och sjön där kapybaran simmar (Sanna 28/12, i stället för mangon och tre vita bågar).
//! Repliker: avsnitt/131-bussen-till-brasilia/rost-3-fika.txt. Längderna: ../../stopp/src/brasilia_rader.rs. Bilderna: ../../stopp/klipp-brasilia.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{brasilia::{vila, Djur, KAPYBARAN}, brasilia_matt::*, brasilia_rader::*, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "brasilia-ostbrod-fika.png", kontur: include_str!("../data/form-brasilia-ostbrod-kontur.json"), wh: BROD_WH, s: 760. / BROD_WH[0], mitt: [1225., 580.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [560., 410.], linje: "hsl(24 60% 26%)", rit: 4.4, vanta: [410., -280.], liv: Liv::Ostbrod, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "brasilia-boll-fika.png", kontur: include_str!("../data/form-brasilia-boll-kontur.json"), wh: BOLL_WH, s: 610. / BOLL_WH[1], mitt: [1225., 535.],
        botten: "#6FBF6B", platta: "#8FD488", plr: [550., 420.], linje: "hsl(150 45% 17%)", rit: 6.5, vanta: [420., -220.], liv: Liv::Boll, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "brasilia-sjo-fika.png", kontur: include_str!("../data/form-brasilia-sjo-kontur.json"), wh: SJO_WH, s: 980. / SJO_WH[0], mitt: [1245., 530.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [600., 410.], linje: "hsl(208 70% 26%)", rit: 7.5, vanta: [430., -290.], liv: Liv::Simmar, fraga: R35, namn: R36, fakta: R37 },
];
/// mjuk ånga stiger ur brödet, som ur croissanten i Paris: tre slingor som bildas, vajar och löses upp
pub fn anga<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let k = &SAKER[0]; let y0 = k.mitt[1] - 0.5 * k.s * k.wh[1] + 26.;
    let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| { let f = i as f64; let u = (t - liv - 0.15 - 0.55 * f) / 2.6; if u <= 0. { return None; }
        let v = u.fract(); let x = k.mitt[0] + 120. * (f - 1.); let y = y0 + 34. * (f - 1.).abs() - 90. * v; let w = 18. * (TAU * (0.6 * u + 0.3 * f)).sin();
        Some(fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} -32 0 -64 q{:.1} -32 0 -64", 32. + w, -32. - w)} fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" opacity={0.72 * (PI * v).sin()} />)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// frukten gungar lugnt på sin kvist (grader). Används av andra resor
pub fn gunga(u: f64) -> f64 { 5.5 * (TAU * u / 2.6).sin() * mjuk(u / 0.5) }
/// fotbollen studsar lugnt en gång och ligger sedan still: (så högt över marken, px, vridningen i grader)
pub fn studsar(u: f64) -> (f64, f64) {
    let v = ((u - 0.1) / 0.95).clamp(0., 1.); (110. * 4. * v * (1. - v), 13. * mjuk((u - 0.1) / 1.2))
}
/// skuggan under bollen: mindre och svagare när den är uppe. Ligger bakom bollen från att den är ifylld
pub fn bollskugga<'a>(t: f64, fran: f64, liv: f64) -> Svgr<'a> {
    let k = &SAKER[1]; let q = 1. - studsar(t - liv).0 / 150.; let y = k.mitt[1] + 0.5 * k.s * k.wh[1] - 8.;
    fframes::svgr!(<ellipse cx={k.mitt[0] + 8.} cy={y} rx={225. * q} ry={27. * q} fill="#2F6B3A" opacity={0.42 * q * mjuk((t - fran) / 0.5)} />)
}
/// kapybaran i återblickens storlek
pub fn kapybaran() -> StoppFilm { StoppFilm::new(Stopp { djur: "kapybaraliten", ..KAPYBARAN }, None) }
/// Malin säger 37 när kapybaran har börjat simma
pub const FRAMME: f64 = 0.8;
/// vattenlinjen på kapybaran (riggens y): strax under munnen. Nosens och ryggens x där den skär vattnet
const LINJEN: f64 = 372.;
const NOS: f64 = 78.;
const RYGG: f64 = 640.;
const KS: f64 = 0.52;
/// nosens x i sjöns px när den är ritad, och när den simmat klart. START, KS och LINJEN står också i ../../stopp/klipp-brasilia.py (KAPY), som ritar kritans streck
const START: f64 = 445.;
const STOPP: f64 = 222.;
/// kapybaran i sjön (Sanna 28/12): kritan ritar den, den ligger still när bilden fylls i (`syns` 0–1) och simmar lugnt åt vänster från `liv`. Allt under vattenlinjen klipps bort
pub fn simmar<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, syns: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = ((t - liv).max(0.), &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if syns <= 0. { return Svgr::empty(); } let gar = mjuk(u / 0.8);
    let (x0, y0) = (k.mitt[0] - k.s * k.wh[0] / 2., k.mitt[1] - k.s * k.wh[1] / 2.);
    // mjuk start, sedan jämn fart som avtar mot slutet, ca 9 s
    let v = (u / 9.5).min(1.); let nos = x0 + k.s * (START - (START - STOPP) * (v * v * (3. - 2. * v) * 0.45 + 0.55 * mjuk(v))); let vy = y0 + k.s * 318.;
    let ner = 2.6 * (TAU * u / 2.4).sin() * gar;
    let mut p = vila(Djur::Kapybara, t); for v in &mut p.v { v.1 *= gar; } p.v.push(("huvud", 1.6 * (TAU * u / 2.4).sin() * gar));
    let x = |rx: f64| nos + KS * (rx - NOS); let (a, b) = (x(NOS), x(RYGG)); let m = (a + b) / 2.; let far = mjuk((u - 0.2) / 1.2);
    // vattenytan vid kroppen: en svag våg som följer med
    let yta = |px: f64| vy + 2.6 * ((px - nos) / 26. + TAU * u / 1.9).sin(); let kurva = (0..=40).map(|i| { let px = a - 60. + (b - a + 120.) * i as f64 / 40.; format!("L{px:.1} {:.1}", yta(px)) }).collect::<String>();
    let blinkar = [1.9, 4.6, 7.4].iter().map(|c| (0.13 - (u - c).abs()).max(0.) / 0.13).fold(0., f64::max);
    // svallet: två linjer som breder ut sig bakåt från bringan, och små ringar bakom
    let svall: Vec<Svgr<'a>> = [(1., 0.), (0.62, 12.)].iter().map(|&(l, d)| fframes::svgr!(<path d={format!("M{:.1} {:.1} q{:.1} {:.1} {:.1} {:.1}", a - 12. + 1.5 * d, yta(a) + 3. + d, 60. * l, 17., 235. * l, 15. + 2. * (TAU * u / 1.9).sin())} fill="none" stroke="#E4F7FC" stroke-width={5.5 - 0.1 * d} stroke-linecap="round" opacity={0.8 * far} />)).collect();
    let ringar: Vec<Svgr<'a>> = (0..2).map(|i| { let q = (u / 2.2 + 0.5 * i as f64).fract(); fframes::svgr!(<path d={format!("M{:.1} {:.1} q{:.1} -7 {:.1} 0", b + 6. + 34. * q, vy + 7. + 5. * i as f64, 14. + 10. * q, 28. + 20. * q)} fill="none" stroke="#E4F7FC" stroke-width="4" stroke-linecap="round" opacity={0.7 * far * (PI * q).sin()} />) }).collect();
    let [gx, gy, gw, gh] = SJO_TUVA; let tuva = ctx.get_image(SJO_GRAS.0).map(|im| fframes::svgr!(<image href={im.href()} x={x0 + k.s * gx} y={y0 + k.s * gy} width={k.s * gw} height={k.s * gh} preserveAspectRatio="none" />));
    fframes::svgr!(<g opacity={syns}>
        <clipPath id="vattenlinjen"><path d={format!("M{:.1} {:.1} {kurva} L{:.1} {:.1} Z", a - 60., vy - 400., b + 60., vy - 400.)} /></clipPath>
        <ellipse cx={m + 4.} cy={vy + 13.} rx={0.47 * (b - a)} ry="15" fill="#2E6F96" opacity="0.34" />
        <g clip-path="url(#vattenlinjen)"><g transform={format!("translate({:.1} {:.1}) scale({KS})", nos - KS * NOS, vy + ner - KS * LINJEN)}>{f.br_fri(1. - blinkar, [-1., 12.], &p, ctx)}</g></g>
        {svall}{ringar}{tuva}
    </g>)
}
