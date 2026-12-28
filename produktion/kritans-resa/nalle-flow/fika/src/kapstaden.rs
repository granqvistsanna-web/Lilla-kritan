//! Kapstadens saker (132, PLATS=kapstaden): den flätade kakan (koeksister) där sirapen rinner och droppar, den stora rosa blomman (en protea) som öppnar sig lite till, och stranden där pingvinen badar.
//! Repliker: avsnitt/132-bussen-till-kapstaden/rost-3-fika.txt. Längderna: ../../stopp/src/kapstaden_rader.rs. Bilderna: ../../stopp/klipp-kapstaden.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{kapstaden::{pingvin, BADAR}, kapstaden_matt::*, kapstaden_rader::*};

/// (x, överkanten, längden, bredden, när den kommer, pölens y på fatet eller 0) i kakbildens px
const SIRAP: [(f64, f64, f64, f64, f64, f64); 3] = [(860., 262., 352., 50., 0., 722.), (560., 270., 190., 42., 0.45, 0.), (1130., 268., 240., 44., 0.75, 0.)];
/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "kapstaden-kaka-fika.png", kontur: include_str!("../data/form-kapstaden-kaka-kontur.json"), wh: KAKAN_WH, s: 1080. / KAKAN_WH[0], mitt: [1250., 485.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [590., 405.], linje: "hsl(26 60% 22%)", rit: 5.2, vanta: [420., -290.], liv: Liv::Knapr, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "kapstaden-protea-fika.png", kontur: include_str!("../data/form-kapstaden-protea-kontur.json"), wh: PROTEA_WH, s: 860. / PROTEA_WH[0], mitt: [1230., 495.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [580., 420.], linje: "hsl(338 55% 30%)", rit: 5.4, vanta: [420., -300.], liv: Liv::Blommar, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "kapstaden-strand-fika.png", kontur: include_str!("../data/form-kapstaden-strand-kontur.json"), wh: STRANDEN_WH, s: 1080. / STRANDEN_WH[0], mitt: [1252., 490.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [600., 425.], linje: "hsl(205 60% 24%)", rit: 4.6, vanta: [420., -330.], liv: Liv::Solar, fraga: R35, namn: R36, fakta: R37 },
];
/// en bild med samma ruta som saken
fn ruta<'a>(fil: &'static str, k: &Sak, tr: String, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { ctx.get_image(fil).map(|im| fframes::svgr!(<g transform={tr}><image href={im.href()} width={k.wh[0]} height={k.wh[1]} preserveAspectRatio="none" /></g>)).into() }
/// kakan är söt och klibbig: sirapen breder ut sig på kakans varv och rinner sakta ner i tre mjuka, olika långa rännilar. Den mittersta når ner under kanten, släpper en droppe och blir en liten pöl på fatet
pub fn knapr<'a>(t: f64, liv: f64, _ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[0]; let (x0, y0) = (k.mitt[0] - k.s * k.wh[0] / 2., k.mitt[1] - k.s * k.wh[1] / 2.);
    let rinn: Vec<Svgr<'a>> = SIRAP.iter().map(|&(x, ya, l, b, d, yp)| {
        let v = mjuk((u - d) / 1.0); if v <= 0. { return Svgr::empty(); } let bred = mjuk((u - d) / 0.5); let y = ya + l * v; let xb = x + 0.24 * l * v;   // rännilen följer varvets lutning
        let drag = |dv: f64, farg: &'static str| -> Svgr<'a> { let q = b - dv; let vag = format!("M{x:.1} {ya:.1} C{:.1} {:.1} {:.1} {:.1} {xb:.1} {y:.1}", x + 0.02 * l, ya + 0.4 * l * v, x + 0.26 * l * v, ya + 0.55 * l * v);
            fframes::svgr!(<g><ellipse transform={format!("rotate(24 {x:.1} {ya:.1})")} cx={x} cy={ya} rx={(2.4 * b - dv / 2.) * bred} ry={(0.95 * b - dv / 2.) * bred} fill={farg} /><path d={vag} stroke={farg} stroke-width={q} stroke-linecap="round" fill="none" /><ellipse cx={xb} cy={y} rx={0.62 * b - dv / 2.} ry={0.74 * b - dv / 2.} fill={farg} /></g>) };
        let glans = fframes::svgr!(<g fill="#FCE3A2"><ellipse transform={format!("rotate(24 {x:.1} {ya:.1})")} cx={x - 0.6 * b} cy={ya - 0.25 * b} rx={0.8 * b * bred} ry={0.16 * b * bred} /><ellipse cx={xb - 0.2 * b} cy={y - 0.1 * b} rx={0.11 * b} ry={0.24 * b} /></g>);
        // droppen släpper när rännilen är nere
        let (dropp, pol) = if yp > 0. { let f = u - d - 0.75; let fall = (2. * (yp - ya - l) / 2600.).max(0.).sqrt(); let p = mjuk((f - fall) / 1.1);
            (if f > 0. && f < fall { fframes::svgr!(<ellipse cx={xb} cy={ya + l + 1300. * f * f} rx="19" ry="25" fill="#E09A32" />) } else { Svgr::empty() },
             if p > 0. { fframes::svgr!(<g><ellipse cx={xb} cy={yp + 5.} rx={98. * p} ry={27. * p} fill="#B4681A" /><ellipse cx={xb} cy={yp + 2.} rx={92. * p} ry={23. * p} fill="#E09A32" /><ellipse cx={xb - 26. * p} cy={yp - 6.} rx={30. * p} ry={6. * p} fill="#FCE3A2" /></g>) } else { Svgr::empty() })
        } else { (Svgr::empty(), Svgr::empty()) };
        fframes::svgr!(<g>{pol}{dropp}{drag(0., "#B4681A")}{drag(10., "#E9A83C")}{glans}</g>)
    }).collect();
    fframes::svgr!(<g transform={format!("translate({x0:.1} {y0:.1}) scale({:.4})", k.s)}>{rinn}</g>)
}
/// blomman öppnar sig lite till: nya spetsiga blad kommer fram mellan de gamla, från samma fäste
pub fn krans<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = (t - liv) / 1.9; if u <= 0. { return Svgr::empty(); } let k = &SAKER[1]; let v = mjuk(u); let s = k.s * oppnar(t - liv);
    let blad = |v: f64| ruta("kapstaden-protea-krans.png", k, format!("translate({} {}) scale({s:.4}) translate({} {}) rotate({:.2} 950 1130) translate(950 1130) scale({:.4}) translate(-950 -1130)", k.mitt[0], k.mitt[1], -k.wh[0] / 2., -k.wh[1] / 2., 5.6 * v, 0.95 + 0.11 * v.abs()), ctx);
    fframes::svgr!(<g>{blad(-v)}{blad(v)}</g>)
}
pub fn oppnar(u: f64) -> f64 { 1. + 0.05 * mjuk(u / 1.9) }
/// Malin säger 37 när pingvinen har kommit upp och slagit med vingen
pub const FRAMME: f64 = 1.95;
/// pingvinen kommer upp ur vattnet mellan stenarna och badar: den guppar och stänker med vingen
pub fn badar<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[2]; let ([x, y], s) = BADAR;
    fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({:.4})", k.mitt[0] + k.s * (x - k.wh[0] / 2.), k.mitt[1] + k.s * (y - k.wh[1] / 2.), k.s * s)}>{pingvin(t - liv, ctx)}</g>)
}
