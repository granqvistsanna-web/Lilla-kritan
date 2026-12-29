//! Köpenhamns saker (126, PLATS=kopenhamn): wienerbrödet som smular, prästkragen som får en kompis och besök av ett bi, och väderkvarnen med vingarna som snurrar.
//! Repliker: avsnitt/126-bussen-till-kopenhamn/rost-3-fika.txt. Längderna: ../../stopp/src/kopenhamn_rader.rs. Bilderna: ../../stopp/klipp-kopenhamn.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{kopenhamn::kvarn, kopenhamn_matt::*, kopenhamn_rader::*, paris_matt::Bild};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "kopenhamn-wiener-fika.png", kontur: include_str!("../data/form-kopenhamn-wiener-kontur.json"), wh: WIENER_WH, s: 800. / WIENER_WH[0], mitt: [1225., 495.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 400.], linje: "hsl(22 60% 24%)", rit: 6.8, vanta: [420., -290.], liv: Liv::Smulor, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "kopenhamn-krage-fika.png", kontur: include_str!("../data/form-kopenhamn-krage-kontur.json"), wh: KRAGE_WH, s: 730. / KRAGE_WH[1], mitt: [1250., 505.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [560., 410.], linje: "hsl(110 35% 20%)", rit: 6.2, vanta: [400., -200.], liv: Liv::Krage, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "kopenhamn-kvarn-fika.png", kontur: include_str!("../data/form-kopenhamn-kvarn-kontur.json"), wh: KVARN_WH, s: 790. / KVARN_WH[1], mitt: [1225., 498.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [560., 425.], linje: "hsl(20 50% 20%)", rit: 6.6, vanta: [410., -290.], liv: Liv::Vingar, fraga: R35, namn: R36, fakta: R37 },
];
fn liten<'a>((fil, bh): Bild, x: f64, y: f64, h: f64, tr: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) {tr}")} x={-h * bh / 2.} y={-h} width={h * bh} height={h} preserveAspectRatio="none" />)).into() }
/// två smulor lossnar från wienerbrödets framkant, faller ner på fatet, studsar en gång och ligger kvar
pub const SMULOR: [f64; 2] = [0.35, 0.95];
pub fn smulor<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[0]; let (w, h0) = (k.s * k.wh[0], k.s * k.wh[1]); let p = |x: f64, y: f64| (k.mitt[0] + (x - 0.5) * w, k.mitt[1] + (y - 0.5) * h0);
    // (där den lossnar, där den ligger, storleken), i delar av bilden
    let r: Vec<Svgr<'a>> = [([0.27, 0.66], [0.21, 0.83], 40.), ([0.71, 0.68], [0.79, 0.85], 34.)].iter().zip(SMULOR).filter_map(|(&(a, b, h), s)| { let u = t - liv - s; if u <= 0. { return None; }
        let (f, v) = ((u / 0.4).min(1.), ((u - 0.4) / 0.32).clamp(0., 1.)); let ((ax, ay), (bx, by)) = (p(a[0], a[1]), p(b[0], b[1])); let x = ax + (bx - ax) * (0.6 * f + 0.4 * v); let y = ay + (by - ay) * f * f - 18. * (PI * v).sin(); let g = 170. * (0.6 * f + 0.4 * v) * (bx - ax).signum();
        Some(fframes::svgr!(<g><ellipse cx={x} cy={by + 1.} rx={0.62 * h} ry="6" fill="#7A5A38" opacity={0.28 * f} />{liten(SMULA, x, y, h, &format!("translate(0 {:.1}) rotate({g:.1}) translate(0 {:.1})", -h / 2., h / 2.), ctx)}</g>)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// prästkragen vajar i vinden runt foten
pub fn vaj(u: f64) -> f64 { 3.2 * mjuk(u / 0.8) * (TAU * u / 3.).sin() }
/// en prästkrage till skjuter upp ur gräset bredvid, så långt efter `liv`; sedan säger Malin 34
pub const SKJUTER: f64 = 0.7;
pub const UPPE: f64 = SKJUTER + 0.9;
/// gräset vid foten och den andra prästkragen, bakom den stora
pub fn kompis<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[1]; let y = k.mitt[1] + 0.5 * k.s * k.wh[1] - 4.; let u = t - liv - SKJUTER; let v = mjuk(u / 0.6) + 0.07 * bump(u, 0.5, 0.5); let x = k.mitt[0] - 265.;
    let blom = if u <= 0. { Svgr::empty() } else { liten(KRAGE_LITEN, x, y, 455., &format!("skewX({:.2}) scale({:.3} {v:.3})", vaj(u) * 1.2, 0.35 + 0.65 * v), ctx) }; let g = mjuk((t - liv) / 0.4);
    fframes::svgr!(<g>{blom}{if g > 0. { liten(TUVA, x, y + 12., 92. * g, "", ctx) } else { Svgr::empty() }}</g>)
}
pub fn gras<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let k = &SAKER[1]; let g = mjuk((t - liv) / 0.4); if g <= 0. { return Svgr::empty(); } let tuva = liten(TUVA, k.mitt[0] + 12., k.mitt[1] + 0.5 * k.s * k.wh[1] + 14., 104. * g, "", ctx); fframes::svgr!(<g>{tuva}{biet(t - liv - BIET[0], ctx)}</g>) }
/// biet flyger förbi framför prästkragarna, från nallen och ut till höger: (när efter `liv`, hur länge). Malin nämner det inte (Sanna 29/12: "add a bee flyger förbi")
pub const BIET: [f64; 2] = [1.1, 4.3];
fn biet<'a>(u: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let p = u / BIET[1]; if !(0. ..1.).contains(&p) { return Svgr::empty(); }
    let y = |p: f64| 385. - 130. * p + 62. * (TAU * 1.5 * p).sin(); let x = 470. + 1590. * p; let lut = ((y(p + 0.02) - y(p - 0.02)) / (0.04 * 1590.)).atan().to_degrees() * 0.6;
    // bildernas egen yta är 1152 × 864: vingarna slår runt sina fästen, ansiktet ritas här (gissa-siluett/matt.json)
    let del = |(fil, _): Bild, g: f64, [vx, vy]: [f64; 2]| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("rotate({g:.1} {vx} {vy})")} x="0" y="0" width="1152" height="864" preserveAspectRatio="none" />)); let slag = 15. * (TAU * 6.4 * u).sin();
    fframes::svgr!(<g transform={format!("translate({x:.1} {:.1}) rotate({lut:.2}) scale(0.25) translate(-576 -432)", y(p))}>{del(BI_VINGE2, -slag, [672., 372.])}{del(BI_KROPP, 0., [0., 0.])}{del(BI_VINGE1, slag, [585., 345.])}
        <circle cx="842" cy="462" r="25" fill="#FFFDF7" /><circle cx="846" cy="463" r="16" fill="#2B1D1D" /><circle cx="840" cy="456" r="5" fill="#FFFFFF" /><ellipse cx="800" cy="552" rx="26" ry="17" fill="#D9705F" opacity="0.8" /><path d="M838 538 Q862 562 884 536" fill="none" stroke="#FFFDF7" stroke-width="8" stroke-linecap="round" /></g>)
}
/// vingarna börjar snurra så här långt före Malins 37
pub const SNURRAR: f64 = 0.9;
/// väderkvarnen i två lager efter `liv`, på samma plats som bilden: vingarna kommer mjukt i gång i vinden och snurrar lugnt, ett varv på 9 s
pub fn vingar<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); } let k = &SAKER[2]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]);
    let grader = 40. * if u < 2. { u.powi(3) / 4. - u.powi(4) / 16. } else { u - 1. };
    kvarn(k.mitt[0] + (KVARN_HUS[0] - 0.5) * w, k.mitt[1] + h / 2., KVARN_HUS[1] * h, grader, false, ctx)
}
