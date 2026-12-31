//! Kapstadens saker (132, PLATS=kapstaden): skorpan som det knaprar i så att ett hörn går av, den stora rosa blomman som öppnar sig lite till, och den varma stenen där den lilla klippgrävlingen solar sig.
//! Repliker: avsnitt/132-bussen-till-kapstaden/rost-3-fika.txt. Längderna: ../../stopp/src/kapstaden_rader.rs. Bilderna: ../../stopp/klipp-kapstaden.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{kapstaden::{hukar, platt, vila, Djur, KLIPPIS}, kapstaden_matt::*, kapstaden_rader::*, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "kapstaden-skorpan-fika.png", kontur: include_str!("../data/form-kapstaden-skorpan-kontur.json"), wh: SKORPAN_WH, s: 960. / SKORPAN_WH[0], mitt: [1225., 482.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 410.], linje: "hsl(26 60% 22%)", rit: 5.2, vanta: [420., -290.], liv: Liv::Knapr, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "kapstaden-blomman-fika.png", kontur: include_str!("../data/form-kapstaden-blomman-kontur.json"), wh: BLOMMAN_WH, s: 640. / BLOMMAN_WH[1], mitt: [1230., 495.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [580., 420.], linje: "hsl(338 55% 30%)", rit: 5.4, vanta: [420., -260.], liv: Liv::Blommar, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "kapstaden-stenen-fika.png", kontur: include_str!("../data/form-kapstaden-stenen-kontur.json"), wh: STENEN_WH, s: 800. / STENEN_WH[0], mitt: [1225., 485.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [590., 420.], linje: "hsl(210 14% 26%)", rit: 4.6, vanta: [420., -330.], liv: Liv::Solar, fraga: R35, namn: R36, fakta: R37 },
];
/// en bild med samma ruta som skorpan
fn ruta<'a>(fil: &'static str, k: &Sak, tr: String, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<g transform={tr}><image href={im.href()} width={k.wh[0]} height={k.wh[1]} preserveAspectRatio="none" /></g>)).into() }
/// knaset: hörnet går av vid `liv`, faller ner på fatet och lägger sig, och tre smulor faller efter. Den hela skorpan är borta från samma ögonblick (main.rs)
pub fn knapr<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); }
    let k = &SAKER[0]; let (x0, y0) = (k.mitt[0] - k.s * k.wh[0] / 2., k.mitt[1] - k.s * k.wh[1] / 2.); let mark = y0 + k.s * 535.;   // på fatet, framför skorpans högra ände
    let skak = 5. * (-6. * u).exp() * (TAU * u / 0.13).sin();
    // hörnet: [x, y, b, h] i skorpans px. Det hoppar till uppåt höger, faller och ligger still
    let [hx, hy, hb, hh] = SKORPAN_HORN; let (cx, cy) = (x0 + k.s * (hx + hb / 2.), y0 + k.s * (hy + hh / 2.)); let slut = mark - 0.24 * k.s * hh; let g = 2100.; let v0 = -330.; let fall = (-v0 + (v0 * v0 + 2. * g * (slut - cy)).sqrt()) / g; let w = u.min(fall);
    let (x, y) = (cx + 60. * mjuk(u / fall), cy + v0 * w + 0.5 * g * w * w - 13. * bump(u, fall, 0.22)); let vrid = 118. * mjuk(u / fall);   // lägger sig platt
    let bit = ctx.get_image("kapstaden-skorpan-horn.png").map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) rotate({vrid:.1}) scale({:.4})", k.s)} x={-hb / 2.} y={-hh / 2.} width={hb} height={hh} preserveAspectRatio="none" />));
    let smulor: Vec<Svgr<'a>> = [(-16., 0.05, 14., 11.), (67., 0.16, 10., -55.), (-47., 0.28, 11., 22.)].iter().map(|&(dx, d, r, ner)| { let v = u - d; if v <= 0. { return Svgr::empty(); } let f = (2. * (mark + 6. + ner - cy) / g).sqrt(); let w = v.min(f); fframes::svgr!(<rect transform={format!("translate({:.1} {:.1}) rotate({:.0})", cx + dx + 0.5 * dx * mjuk(v / f), cy + 0.5 * g * w * w, 160. * w + 3. * dx)} x={-r} y={-0.7 * r} width={2. * r} height={1.4 * r} rx={0.45 * r} fill="#C98A45" />) }).collect();
    let sk = mjuk((u - 0.6 * fall) / (0.4 * fall));
    fframes::svgr!(<g>{ruta("kapstaden-skorpan-rest.png", k, format!("translate({:.1} {y0:.1}) scale({:.4})", x0 + skak, k.s), ctx)}<ellipse cx={x} cy={mark + 6.} rx={0.42 * k.s * hb} ry="9" fill="#34507C" opacity={0.3 * sk} />{bit}{smulor}</g>)
}
/// blomman öppnar sig lite till: en krans blad till växer ut bakom den
pub fn krans<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = (t - liv) / 1.9; if u <= 0. { return Svgr::empty(); } let k = &SAKER[1]; let v = mjuk(u); let s = k.s * (0.84 + 0.36 * v);
    ruta(k.bild, k, format!("translate({} {}) rotate({:.2}) scale({s:.4}) translate({} {})", k.mitt[0], k.mitt[1], 4. + 9. * v, -k.wh[0] / 2., -k.wh[1] / 2.), ctx)
}
pub fn oppnar(u: f64) -> f64 { 1. + 0.05 * mjuk(u / 1.9) }
/// Malin säger 37 när klippgrävlingen har hoppat upp och börjar lägga sig
pub const FRAMME: f64 = 1.95;
/// den lilla klippgrävlingen i återblickens storlek
pub fn klippis() -> StoppFilm { StoppFilm::new(Stopp { djur: "klippgravlingliten", ..KLIPPIS }, None) }
/// två små skutt på marken från höger, ett högt upp på stenen, sedan platt med tassarna rakt ut, och den blundar
pub fn solar<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = (t - liv, &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if u <= 0. { return Svgr::empty(); }
    let (x0, y0) = (k.mitt[0] - k.s * k.wh[0] / 2., k.mitt[1] - k.s * k.wh[1] / 2.); let mark = y0 + k.s * k.wh[1] + 6.; let topp = y0 + k.s * k.wh[1] * FIKASTEN_TOPP; let sx = k.mitt[0] + 80.;   // nosen går fri från solens strålar
    // (från x, till x, från y, till y, höjd, börjar, tar)
    let hogt = [(2060., 1890., mark, mark, 46., 0.0, 0.45), (1890., 1750., mark, mark, 46., 0.5, 0.45), (1750., sx, mark, topp, 150., 1.05, 0.62)];
    let i = hogt.iter().rposition(|h| u >= h.5).unwrap_or(0); let h = hogt[i]; let v = ((u - h.5) / h.6).clamp(0., 1.);
    let (x, y) = (h.0 + (h.1 - h.0) * v, h.2 + (h.3 - h.2) * v - h.4 * 4. * v * (1. - v));
    let mut p = vila(Djur::Klipp, t); let luft = (PI * v).sin(); let huk = bump(u, 1.62, 0.4);
    for (d, a) in [("ben-fram", 24.), ("ben-fram-bort", 18.), ("ben-bak", -24.), ("ben-bak-bort", -18.)] { p.v.push((d, a * luft)); } hukar(&mut p, 0.35 * huk);
    let ner = mjuk((u - 1.95) / 0.9); platt(&mut p, ner); let bl = 1. - mjuk((u - 2.9) / 0.35); let s = 0.40;
    let skugga = if i < 2 { fframes::svgr!(<ellipse cx={x} cy={mark + 4.} rx={150. - 40. * luft} ry="13" fill="#24567C" opacity={0.28 - 0.1 * luft} />) } else if v >= 1. { fframes::svgr!(<ellipse cx={x} cy={topp + 5.} rx="150" ry="11" fill="#4A4640" opacity="0.3" />) } else { Svgr::empty() };
    fframes::svgr!(<g>{skugga}<g transform={format!("translate({x:.1} {y:.1}) scale({s}) translate({} {})", -KLIPPGRAVLING_FOT[0], -KLIPPGRAVLING_FOT[1])}>{f.ka_fri(bl, [-1., 12.], &p, "fika", ctx)}</g></g>)
}
