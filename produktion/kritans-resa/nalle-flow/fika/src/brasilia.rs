//! Brasilias saker (131, PLATS=brasilia): det varma ostbrödet, mangon som gungar på sin kvist, och sjön där kapybaran simmar in (Sanna 28/12, i stället för tre vita bågar).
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
    Sak { bild: "brasilia-mango-fika.png", kontur: include_str!("../data/form-brasilia-mango-kontur.json"), wh: MANGO_WH, s: 640. / MANGO_WH[1], mitt: [1225., 520.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [550., 420.], linje: "hsl(14 65% 28%)", rit: 5.6, vanta: [420., -220.], liv: Liv::Mango, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "brasilia-sjo-fika.png", kontur: include_str!("../data/form-brasilia-sjo-kontur.json"), wh: SJO_WH, s: 980. / SJO_WH[0], mitt: [1245., 530.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [600., 410.], linje: "hsl(208 70% 26%)", rit: 6.5, vanta: [430., -290.], liv: Liv::Simmar, fraga: R35, namn: R36, fakta: R37 },
];
/// mjuk ånga stiger ur brödet, som ur croissanten i Paris: tre slingor som bildas, vajar och löses upp
pub fn anga<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let k = &SAKER[0]; let y0 = k.mitt[1] - 0.5 * k.s * k.wh[1] + 26.;
    let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| { let f = i as f64; let u = (t - liv - 0.15 - 0.55 * f) / 2.6; if u <= 0. { return None; }
        let v = u.fract(); let x = k.mitt[0] + 120. * (f - 1.); let y = y0 + 34. * (f - 1.).abs() - 90. * v; let w = 18. * (TAU * (0.6 * u + 0.3 * f)).sin();
        Some(fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} -32 0 -64 q{:.1} -32 0 -64", 32. + w, -32. - w)} fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" opacity={0.72 * (PI * v).sin()} />)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// mangon gungar lugnt på sin kvist, kring kvistens fäste överst (grader)
pub fn gunga(u: f64) -> f64 { 5.5 * (TAU * u / 2.6).sin() * mjuk(u / 0.5) }
/// kapybaran i återblickens storlek
pub fn kapybaran() -> StoppFilm { StoppFilm::new(Stopp { djur: "kapybaraliten", ..KAPYBARAN }, None) }
/// Malin säger 37 när hela kapybaran syns och simmar
pub const FRAMME: f64 = 2.45;
/// vattenlinjen på kapybaran (riggens y): strax under munnen. Nosens och ryggens x där den skär vattnet
const LINJEN: f64 = 372.;
const NOS: f64 = 78.;
const RYGG: f64 = 640.;
const KS: f64 = 0.42;
/// kapybaran simmar in från höger bakom grästuvan (Sanna 28/12): reser sig ur vattnet medan den kommer fram, och glider sedan lugnt åt vänster. Allt under vattenlinjen klipps bort
pub fn simmar<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = (t - liv, &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if u <= 0. { return Svgr::empty(); }
    let (x0, y0) = (k.mitt[0] - k.s * k.wh[0] / 2., k.mitt[1] - k.s * k.wh[1] / 2.);
    // nosens x i sjöns px: 62 px/s i början, långsammare mot slutet, ca 9 s
    let v = (u / 10.5).min(1.); let nos = x0 + k.s * (735. - 455. * (1.35 * v - 0.35 * v * v)); let vy = y0 + k.s * 318.;
    let upp = mjuk((u - 0.1) / 1.5); let gupp = 2.6 * (TAU * u / 2.4).sin() * upp; let ner = (1. - upp) * KS * 330. + gupp;
    let mut p = vila(Djur::Kapybara, t); p.v.push(("huvud", 1.6 * (TAU * u / 2.4 + 0.8).sin()));
    let x = |rx: f64| nos + KS * (rx - NOS); let (a, b) = (x(NOS), x(RYGG)); let m = (a + b) / 2.; let syns = mjuk((u - 0.35) / 1.2);
    // vattenytan vid kroppen: en svag våg som följer med
    let yta = |px: f64| vy + 2.6 * ((px - nos) / 26. + TAU * u / 1.9).sin(); let kurva = (0..=40).map(|i| { let px = a - 60. + (b - a + 120.) * i as f64 / 40.; format!("L{px:.1} {:.1}", yta(px)) }).collect::<String>();
    let blinkar = [1.9, 4.6, 7.4].iter().map(|c| (0.13 - (u - c).abs()).max(0.) / 0.13).fold(0., f64::max);
    // svallet: två linjer som breder ut sig bakåt från bringan, och små ringar bakom
    let svall: Vec<Svgr<'a>> = [(1., 0.), (0.62, 12.)].iter().map(|&(l, d)| fframes::svgr!(<path d={format!("M{:.1} {:.1} q{:.1} {:.1} {:.1} {:.1}", a - 12. + 1.5 * d, yta(a) + 3. + d, 60. * l, 17., 235. * l, 15. + 2. * (TAU * u / 1.9).sin())} fill="none" stroke="#E4F7FC" stroke-width={5.5 - 0.1 * d} stroke-linecap="round" opacity={0.8 * syns} />)).collect();
    let ringar: Vec<Svgr<'a>> = (0..2).map(|i| { let q = (u / 2.2 + 0.5 * i as f64).fract(); fframes::svgr!(<path d={format!("M{:.1} {:.1} q{:.1} -7 {:.1} 0", b + 6. + 34. * q, vy + 7. + 5. * i as f64, 14. + 10. * q, 28. + 20. * q)} fill="none" stroke="#E4F7FC" stroke-width="4" stroke-linecap="round" opacity={0.7 * syns * (PI * q).sin()} />) }).collect();
    let [gx, gy, gw, gh] = SJO_TUVA; let tuva = ctx.get_image(SJO_GRAS.0).map(|im| fframes::svgr!(<image href={im.href()} x={x0 + k.s * gx} y={y0 + k.s * gy} width={k.s * gw} height={k.s * gh} preserveAspectRatio="none" />));
    fframes::svgr!(<g>
        <clipPath id="vattenlinjen"><path d={format!("M{:.1} {:.1} {kurva} L{:.1} {:.1} Z", a - 60., vy - 400., b + 60., vy - 400.)} /></clipPath>
        <ellipse cx={m + 4.} cy={vy + 13.} rx={0.47 * (b - a)} ry="15" fill="#2E6F96" opacity={0.34 * syns} />
        <g clip-path="url(#vattenlinjen)"><g transform={format!("translate({:.1} {:.1}) scale({KS})", nos - KS * NOS, vy + ner - KS * LINJEN)}>{f.br_fri(1. - blinkar, [-1., 12.], &p, ctx)}</g></g>
        {svall}{ringar}{tuva}
    </g>)
}
