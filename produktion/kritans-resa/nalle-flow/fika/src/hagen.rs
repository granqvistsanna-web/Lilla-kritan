//! Hagens saker (122, PLATS=hagen): grästuvan som vajar, äpplet som blir litet och hänger sig i trädet, och dammen där ankan simmar in.
//! Repliker: avsnitt/122-bussen-till-hagen/rost-3-fika.txt. Längderna: ../../stopp/src/hagen_rader.rs.
use crate::{fonster, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{hagen::*, hagen_rader::*, Stopp, StoppFilm};
use std::f64::consts::TAU;

/// 25 paus, 26 vill du fika, 40 nu åker vi
pub const LANGD: [f64; 3] = [R25, R26, R40];
pub const SAKER: [Sak; 3] = [
    Sak { bild: GRAS_FIKA.0, kontur: include_str!("../data/form-gras-kontur.json"), wh: [589. * GRAS_FIKA.1, 589.], s: 0.92, mitt: [1235., 562.],
        botten: "#EE6C5F", platta: "#F48B7E", plr: [560., 400.], linje: "hsl(110 45% 18%)", rit: 5.4, vanta: [420., -230.], liv: Liv::Gras, fraga: R30, namn: R31, fakta: R32 },
    Sak { bild: APPLE_FIKA.0, kontur: include_str!("../../../../../assets/rekvisita/applet-rott/cut/applet-rott-v3-kontur.json"), wh: [729., 836.], s: 0.62, mitt: [1235., 560.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [560., 410.], linje: "hsl(355 60% 24%)", rit: 4.2, vanta: [400., -230.], liv: Liv::Applet, fraga: R33, namn: R34, fakta: R35 },
    Sak { bild: DAMM_FIKA.0, kontur: include_str!("../data/form-damm-kontur.json"), wh: [660. * DAMM_FIKA.1, 660.], s: 0.74, mitt: [1225., 480.],
        botten: "#A88BD8", platta: "#C2ACE8", plr: [580., 400.], linje: "hsl(205 60% 24%)", rit: 5.4, vanta: [430., -240.], liv: Liv::Damm, fraga: R36, namn: R37, fakta: R38 },
];
/// gräset vajar, nallen fnissar när det kittlar (../../lagg-pa-hagen.py)
pub fn vaj(u: f64) -> f64 { 5. * mjuk(u / 0.7) * (TAU * u / 2.6).sin() }

/// trädet: foten i bild och höjden; där äpplet hamnar
const TRADET: [f64; 3] = [1235., 905., 800.];
const HANGER: ([f64; 2], f64) = ([1050., 500.], 0.115);
/// äpplet: [x, y, skala] så länge efter `liv`
pub fn applet(u: f64) -> [f64; 3] { let k = &SAKER[1]; let g = mjuk((u - 0.25) / 1.0); let ([x, y], s) = HANGER; [k.mitt[0] + (x - k.mitt[0]) * g, k.mitt[1] + (y - k.mitt[1]) * g, k.s + (s - k.s) * g] }
/// trädet växer upp från foten, bakom äpplet
pub fn tradet<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let s = mjuk(u / 0.9) * (1. + 0.03 * fonster(u, 0.7, 0.9, 0.2)); if s < 0.02 { return Svgr::empty(); } let [x, y, h] = TRADET; let (w, v) = (h * TRAD.1, 0.8 * (TAU * u / 3.).sin());
    ctx.get_image(TRAD.0).map(|im| fframes::svgr!(<image transform={format!("translate({x} {y}) skewX({v:.2}) scale({s:.4})")} href={im.href()} x={-w / 2.} y={-h} width={w} height={h} />)).into()
}

/// ankan är framme så här långt efter `liv`
pub const FRAMME: f64 = 1.9;
pub fn ankan() -> StoppFilm { StoppFilm::new(Stopp { djur: "ankaliten", ..ANKAN }, None) }
/// ankan simmar in från höger på dammens vatten och vickar på stjärten
const SIM: ([f64; 2], f64, f64) = ([1215., 590.], 0.38, 270.);   // vattenlinjen där den stannar, skalan, vägen dit
pub fn simmar<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (Some(f), u) = (f, t - liv) else { return Svgr::empty() }; if u <= 0. { return Svgr::empty(); }
    let ([x1, y], s, vag) = SIM; let x = x1 + vag * (1. - mjuk(u / FRAMME)); let v = fonster(u, FRAMME + 0.2, FRAMME + 1.8, 0.3); let g = TAU * 2.1 * t;
    let p = Pose { svans: 3. * (TAU * t / 2.4).sin() + 16. * v * g.sin(), huvud: 2. * (TAU * t / 1.6).sin(), kropp: [0., 0., 2. * v * (g + 0.6).sin()], vatten: true, ..Default::default() };
    let bl = 1. - (0.16 - (u - FRAMME - 0.1).abs()).max(0.) / 0.16; let gupp = 2.5 * (TAU * t / 2.2).sin();
    let yta: String = (0..=30).map(|i| { let xx = x - 220. + 440. * i as f64 / 30.; format!(" L{xx:.1} {:.1}", y + 1.6 * (xx / 30. + 1.8 * t).sin()) }).collect();
    let ringar: Vec<Svgr<'a>> = (0..3).map(|k| { let w = (t / 2.6 + k as f64 / 3.).fract(); let rx = 110. + 70. * w; fframes::svgr!(<ellipse cx={x} cy={y + 4.} rx={rx} ry={0.1 * rx} fill="none" stroke="#E6F7FB" stroke-width="4" opacity={0.8 * mjuk(u / 0.5) * (std::f64::consts::PI * w).sin()} />) }).collect();
    fframes::svgr!(<g opacity={mjuk(u / 0.25)}>{ringar}<clipPath id="fikaytan"><path d={format!("M{:.1} -200{yta} L{:.1} -200 Z", x - 220., x + 220.)} /></clipPath>
        <g clip-path="url(#fikaytan)"><g transform={format!("translate({x:.1} {:.1}) scale({s}) translate({} {})", y + gupp, -ANKAN.fot[0], -ANK_LINJE)}>{f.hg_fri(bl, [-1., 12.], &p, ctx)}</g></g></g>)
}
