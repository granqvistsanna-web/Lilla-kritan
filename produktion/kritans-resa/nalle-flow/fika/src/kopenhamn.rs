//! Köpenhamns saker (126, PLATS=kopenhamn): wienerbrödet som smular, prästkragen som får en kompis, och boet där svanen vilar.
//! Repliker: avsnitt/126-bussen-till-kopenhamn/rost-3-fika.txt. Längderna: ../../stopp/src/kopenhamn_rader.rs. Bilderna: ../../stopp/klipp-kopenhamn.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{kopenhamn_matt::*, kopenhamn_rader::*, paris_matt::Bild};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "kopenhamn-wienerbrod-fika.png", kontur: include_str!("../data/form-kopenhamn-wienerbrod-kontur.json"), wh: WIENER_WH, s: 700. / WIENER_WH[0], mitt: [1225., 500.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 400.], linje: "hsl(22 60% 24%)", rit: 4.8, vanta: [420., -290.], liv: Liv::Smulor, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "kopenhamn-prastkrage-fika.png", kontur: include_str!("../data/form-kopenhamn-prastkrage-kontur.json"), wh: KRAGE_WH, s: 690. / KRAGE_WH[1], mitt: [1250., 505.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [560., 410.], linje: "hsl(110 35% 20%)", rit: 5.2, vanta: [400., -200.], liv: Liv::Krage, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "kopenhamn-bo-fika-fika.png", kontur: include_str!("../data/form-kopenhamn-bo-fika-kontur.json"), wh: BOET_WH, s: 860. / BOET_WH[0], mitt: [1225., 650.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [570., 420.], linje: "hsl(30 50% 22%)", rit: 4.8, vanta: [420., -330.], liv: Liv::Svanbo, fraga: R35, namn: R36, fakta: R37 },
];
fn liten<'a>((fil, bh): Bild, x: f64, y: f64, h: f64, tr: &str, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) {tr}")} x={-h * bh / 2.} y={-h} width={h * bh} height={h} preserveAspectRatio="none" />)).into() }
/// två smulor ramlar från wienerbrödet, studsar en gång och ligger kvar
pub const SMULOR: [f64; 2] = [0.35, 0.95];
pub fn smulor<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[0]; let under = k.mitt[1] + 0.5 * k.s * k.wh[1]; let mark = under + 92.;
    let r: Vec<Svgr<'a>> = [(-120., 44., -34.), (150., 38., 40.)].iter().zip(SMULOR).filter_map(|(&(dx, h, glid), a)| { let u = t - liv - a; if u <= 0. { return None; }
        let fall = 0.42; let y0 = under - 46.; let (y, x) = if u < fall { (y0 + (mark - y0) * (u / fall).powi(2), 0.5 * glid * u / fall) } else { let v = ((u - fall) / 0.34).min(1.); (mark - 26. * (PI * v).sin(), glid * (0.5 + 0.5 * v)) };
        let (x, v) = (k.mitt[0] + dx + x, 200. * (u / (fall + 0.34)).min(1.) * f64::signum(glid)); Some(fframes::svgr!(<g><ellipse cx={x} cy={mark + 3.} rx={0.7 * h} ry="7" fill="#1E6E68" opacity={0.25 * mjuk(u / fall)} />{liten(SMULA, x, y, h, &format!("translate(0 {:.1}) rotate({v:.1}) translate(0 {:.1})", -h / 2., h / 2.), ctx)}</g>)) }).collect();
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
pub fn gras<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let k = &SAKER[1]; let g = mjuk((t - liv) / 0.4); if g <= 0. { return Svgr::empty(); } liten(TUVA, k.mitt[0] + 12., k.mitt[1] + 0.5 * k.s * k.wh[1] + 14., 104. * g, "", ctx) }
/// svanen ligger i boet så här långt efter `liv`, sedan säger Malin 37; ögat sluts mjukt strax efter
pub const FRAMME: f64 = 1.2;
/// svanen sjunker ner i boet, stoppar in näbben och blundar. Boets främre kant ritas över
pub fn svanbo<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let (bw, bh) = (k.s * k.wh[0], k.s * k.wh[1]); let (x, topp) = (k.mitt[0], k.mitt[1] - bh / 2.); let w = 0.74 * bw; let h = w / SVAN_VILAR.1;
    let ner = mjuk(u / 0.75); let y = topp + 0.5 * bh - 150. * (1. - ner) + 8. * bump(u, 0.6, 0.45); let andas = 1. + 0.016 * mjuk((u - 1.) / 1.) * (TAU * u / 3.6).sin(); let bl = 1. - mjuk((u - 1.5) / 0.6);
    let [ox, oy, r] = VILAR_OGA; let (ox, oy, r) = ((ox - 0.5) * w, (oy - 1.) * h, r * w);
    let oga = if bl > 0.12 { fframes::svgr!(<g><ellipse cx={ox} cy={oy} rx={r} ry={1.2 * r * bl} fill="#2B2523" /><circle cx={ox - 0.3 * r} cy={oy - 0.4 * r} r={0.32 * r * bl} fill="#FFFFFF" opacity="0.9" /></g>) } else { fframes::svgr!(<path d={format!("M{:.1} {oy:.1} q{:.1} {:.1} {:.1} 0", ox - 1.5 * r, 1.5 * r, 1.3 * r, 3. * r)} fill="none" stroke="#2B2523" stroke-width={0.42 * r} stroke-linecap="round" />) };
    let svan = ctx.get_image(SVAN_VILAR.0).map(|im| fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale(1 {andas:.4})")} opacity={mjuk(u / 0.25)}><image href={im.href()} x={-w / 2.} y={-h} width={w} height={h} preserveAspectRatio="none" />{oga}</g>));
    let kant = ctx.get_image(k.bild).map(|im| fframes::svgr!(<g><clipPath id="bokant"><path d={format!("M{:.1} {:.1} Q{x:.1} {:.1} {:.1} {:.1} L{:.1} {:.1} L{:.1} {:.1} Z", x - bw, topp + 0.12 * bh, topp + BO_KANT * bh * 2. - 0.12 * bh, x + bw, topp + 0.12 * bh, x + bw, topp + 2. * bh, x - bw, topp + 2. * bh)} /></clipPath><image clip-path="url(#bokant)" href={im.href()} x={x - bw / 2.} y={topp} width={bw} height={bh} preserveAspectRatio="none" /></g>));
    fframes::svgr!(<g>{svan}{kant}</g>)
}
