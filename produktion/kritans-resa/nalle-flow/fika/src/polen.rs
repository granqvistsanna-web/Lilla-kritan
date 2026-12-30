//! Polens saker (141, PLATS=polen): pierogi som ångar, papperstuppen där bitarna lägger sig på färg för färg, och risboet på stolpen där den lilla storken reser sig och klapprar.
//! Repliker: avsnitt/141-bussen-till-polen/rost-3-fika.txt. Längderna: ../../stopp/src/polen_rader.rs. Bilderna: ../../stopp/klipp-polen.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{polen::{blinkar, klapp, vila, Djur, STORKEN}, polen_matt::*, polen_rader::*, Stopp, StoppFilm};
use std::f64::consts::TAU;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "polen-pierogi-fika.png", kontur: include_str!("../data/form-polen-pierogi-kontur.json"), wh: PIEROGI_WH, s: 1010. / PIEROGI_WH[0], mitt: [1236., 525.],
        botten: "#D9584D", platta: "#E4766B", plr: [580., 420.], linje: "hsl(12 62% 18%)", rit: 7.0, vanta: [430., -300.], liv: Liv::Pierogi, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "polen-tupp-fika.png", kontur: include_str!("../data/form-polen-tupp-kontur.json"), wh: TUPP_WH, s: 740. / TUPP_WH[0], mitt: [1236., 492.],
        botten: "#5D8F63", platta: "#79A87D", plr: [580., 420.], linje: "hsl(140 45% 13%)", rit: 7.6, vanta: [420., -300.], liv: Liv::Papper, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "polen-bo-fika.png", kontur: include_str!("../data/form-polen-bo-kontur.json"), wh: BO_WH, s: 610. / BO_WH[0], mitt: [1240., 608.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [590., 420.], linje: "hsl(26 55% 20%)", rit: 6.4, vanta: [420., -420.], liv: Liv::Storkbo, fraga: R35, namn: R36, fakta: R37 },
];
/// en punkt i sakens ruta, i bildens px
fn px(k: &Sak, x: f64, y: f64) -> [f64; 2] { [k.mitt[0] + k.s * (x - k.wh[0] / 2.), k.mitt[1] + k.s * (y - k.wh[1] / 2.)] }
/// ångan från de varma knytena, som helsingfors::anga
pub fn anga<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[0]; let [x0, y0] = px(k, 0.42 * k.wh[0], 0.2 * k.wh[1]);
    let v: Vec<Svgr<'a>> = [(-125., 0.), (0., 0.38), (125., 0.7)].iter().map(|&(dx, f)| { let w = (u / 2.6 + f).fract(); let (x, y) = (x0 + dx + 9. * (TAU * (u / 2.4 + f)).sin(), y0 - 120. * w);
        fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q-26 -28 0 -56 t0 -56")} fill="none" stroke="#FFFFFF" stroke-width={15. + 7. * w} stroke-linecap="round" opacity={0.66 * mjuk(u / 0.6) * mjuk(w / 0.25) * (1. - mjuk((w - 0.45) / 0.55))} />).into() }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// Malin säger 34 när de första bitarna ligger
pub const LIGGER: f64 = 1.0;
/// pappersbitarna landar en i taget: från lite ovanför, lite större och vridna, och skuggan under krymper när de ligger
pub fn bitar<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let k = &SAKER[1]; let v: Vec<Svgr<'a>> = TUPP_BITAR.iter().enumerate().map(|(i, &(fil, [x, y, w, h]))| { let u = (t - liv - 0.1 - 0.21 * i as f64) / 0.42; if u <= 0. { return Svgr::empty(); }
        let upp = 1. - mjuk(u); let [cx, cy] = px(k, x + w / 2., y + h / 2.); let (w, h) = (w * k.s, h * k.s); let s = 1. + 0.16 * upp; let vrid = if i % 2 == 0 { 11. } else { -11. } * upp;
        let bild = |filter: &str| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={-w / 2.} y={-h / 2.} width={w} height={h} preserveAspectRatio="none" filter={filter.to_string()} />));
        fframes::svgr!(<g opacity={(u / 0.3).min(1.)}><g opacity={0.34 - 0.16 * upp} transform={format!("translate({:.1} {:.1}) rotate({vrid:.2})", cx + 3. + 9. * upp, cy + 5. + 26. * upp)}>{bild("url(#pl-papper)")}</g><g transform={format!("translate({cx:.1} {:.1}) rotate({vrid:.2}) scale({s:.4})", cy - 46. * upp)}>{bild("")}</g></g>).into() }).collect();
    fframes::svgr!(<g><filter id="pl-papper" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="matrix" values="0 0 0 0 0.06 0 0 0 0 0.09 0 0 0 0 0.12 0 0 0 1 0" /></filter>{v}</g>)
}
/// Malin säger 37 när storken står i boet
pub const FRAMME: f64 = 1.3;
/// klappret efter raden: s från att storken börjar resa sig, och hur länge
pub const KLAPPER: [f64; 2] = [FRAMME + R37 + 0.25, 0.95];
/// den lilla storken i återblickens storlek
pub fn storken() -> StoppFilm { StoppFilm::new(Stopp { djur: "storkliten", ..STORKEN }, None) }
/// storken reser sig ur boet: den ritas bakom hela bobilden, som ses rakt från sidan, så att benen är nere i riset. STORK_S: storleken, STORK_X/STORK_Y: fötterna i sakens ruta, KLIPP_Y: inget av den syns under boet
const STORK_S: f64 = 0.36; const STORK_X: f64 = 730.; const STORK_Y: f64 = 285.; const KLIPP_Y: f64 = 340.;
pub fn reser_sig<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = (t - liv, &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if u < 0. { return Svgr::empty(); }
    let v = mjuk((u - 0.1) / 1.1); let mut p = vila(Djur::Stork, t); p.kring = STORK_FOT; let kl = u - KLAPPER[0];
    p.v.push(("huvud", 9. * (mjuk((kl + 0.35) / 0.35) - mjuk((kl - KLAPPER[1]) / 0.35)) - 6. * bump(u, 1.2, 0.6))); p.v.push(("nabb", klapp(kl, KLAPPER[1])));
    let [x, y] = px(k, STORK_X, STORK_Y); let y = y + 380. * (1. - v); let ([x0, y0], [w, h]) = (px(k, 0., 0.), [k.wh[0] * k.s, k.wh[1] * k.s]);
    fframes::svgr!(<g><clipPath id="pl-boet"><rect x="600" y="30" width="1284" height={px(k, 0., KLIPP_Y)[1] - 30.} /></clipPath>
        <g clip-path="url(#pl-boet)"><g transform={format!("translate({x:.1} {y:.1}) scale({STORK_S}) translate({} {})", -STORK_FOT[0], -STORK_FOT[1])}>{f.pl_fri(blinkar(t), [-1., 12.], &p, "fika", ctx)}</g></g>
        {ctx.get_image("polen-bo-fika.png").map(|im| fframes::svgr!(<image href={im.href()} x={x0} y={y0} width={w} height={h} preserveAspectRatio="none" />))}</g>)
}
