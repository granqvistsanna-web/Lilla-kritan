//! Oslos saker (136, PLATS=oslo): våfflan där ett av hjärtana glider ut, granen där snön dråsar från grenen, och fågelbordet där den lilla domherren kommer och äter frön.
//! Repliker: avsnitt/136-bussen-till-oslo/rost-3-fika.txt. Längderna: ../../stopp/src/oslo_rader.rs. Bilderna: ../../stopp/klipp-oslo.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{oslo::{drasar, vila, Djur, DOMHERREN}, oslo_matt::*, oslo_rader::*, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "oslo-vafflan-fika.png", kontur: include_str!("../data/form-oslo-vafflan-kontur.json"), wh: VAFFLAN_WH, s: 720. / VAFFLAN_WH[0], mitt: [1225., 490.],
        botten: "#8E6BB8", platta: "#A685CB", plr: [570., 415.], linje: "hsl(214 55% 24%)", rit: 5.0, vanta: [430., -290.], liv: Liv::Hjarta, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "oslo-granen-fika.png", kontur: include_str!("../data/form-oslo-granen-kontur.json"), wh: GRANEN_WH, s: 780. / GRANEN_WH[1], mitt: [1225., 490.],
        botten: "#CF6E88", platta: "#DE8CA2", plr: [570., 415.], linje: "hsl(150 45% 16%)", rit: 4.6, vanta: [420., -290.], liv: Liv::Dras, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "oslo-fagelbordet-fika.png", kontur: include_str!("../data/form-oslo-fagelbordet-kontur.json"), wh: FAGELBORDET_WH, s: 790. / FAGELBORDET_WH[1], mitt: [1225., 490.],
        botten: "#35A79F", platta: "#5BBFB7", plr: [580., 420.], linje: "hsl(24 50% 18%)", rit: 5.0, vanta: [430., -290.], liv: Liv::Bord, fraga: R35, namn: R36, fakta: R37 },
];
/// en punkt i sakens bild (andelar) → plattans px
fn punkt(k: &Sak, p: [f64; 2]) -> [f64; 2] { [k.mitt[0] + k.s * k.wh[0] * (p[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (p[1] - 0.5)] }
/// ett hjärta glider ut från de andra (resten av våfflan i samma ruta), och tre lugna slingor ånga. Den hela våfflan är borta från samma ögonblick (main.rs)
pub fn hjarta<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); } let k = &SAKER[0]; let ut = mjuk((u - 0.25) / 1.1); let g = 0.07 * k.s * k.wh[0] * ut;
    let en = |fil: &'static str, dx: f64, dy: f64| -> Svgr<'a> { let [x, y] = punkt(k, [0., 0.]); ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} x={x + dx} y={y + dy} width={k.s * k.wh[0]} height={k.s * k.wh[1]} preserveAspectRatio="none" />)).into() };
    let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| { let f = i as f64; let q = (u - 0.9 - 0.55 * f) / 2.6; if q <= 0. { return None; } let v = q.fract(); let x = k.mitt[0] + 125. * (f - 1.); let y = k.mitt[1] - 40. - 130. * v; let w = 18. * (TAU * (0.6 * q + 0.3 * f)).sin();
        Some(fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} -32 0 -64 q{:.1} -32 0 -64", 32. + w, -32. - w)} fill="none" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round" opacity={0.62 * (PI * v).sin()} />)) }).collect();
    fframes::svgr!(<g>{en("oslo-vafflan-rest.png", 0., 0.)}{en("oslo-vafflan-hjarta.png", g * HJARTA_UT[0], g * HJARTA_UT[1])}{r}</g>)
}
/// granen vajar till när snön släpper (grader)
pub fn vaj(u: f64) -> f64 { let a = u - 0.35; if a <= 0. { 0. } else { 1.5 * (-1.5 * a).exp() * (TAU * a / 0.9).sin() + 0.5 * mjuk(a) * (TAU * a / 3.4).sin() } }
/// Malin säger 34 när snön har fallit
pub const FALLIT: f64 = 1.0;
/// snön dråsar från två grenar, en i taget
pub fn dras<'a>(t: f64, liv: f64) -> Svgr<'a> { let k = &SAKER[1]; let mark = k.mitt[1] + 0.5 * k.s * k.wh[1] - 4.; let r: Vec<Svgr<'a>> = GRAN_SNO.chunks(2).enumerate().map(|(n, p)| { let [x, y] = punkt(k, [p[0], p[1]]); drasar(t - liv - 0.35 - 0.85 * n as f64, x, y, 150., mark, 1.25, 12, 21 + n as i64) }).collect(); fframes::svgr!(<g>{r}</g>) }
/// domherren landar på bordet; Malin säger 37 när den böjer sig ner efter ett frö
const FLYGER: f64 = 1.05;
pub const FRAMME: f64 = FLYGER + 0.55;
/// den lilla domherren i återblickens storlek
pub fn fageln() -> StoppFilm { StoppFilm::new(Stopp { djur: "domherreliten", ..DOMHERREN }, None) }
/// domherren kommer i en låg båge från höger, landar mellan bordet och taket, och pickar. BORDET: brädans yta där den står (andelar av bilden)
pub fn ater<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = (t - liv, &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if u <= 0. { return Svgr::empty(); }
    let [x1, y1] = punkt(k, BORDET); let v = (u / FLYGER).clamp(0., 1.); let q = 1. - (1. - v) * (1. - v); let (x0, y0) = (2080., y1 + 60.);
    // först under takets höjd, så att den går in mellan taket och bordet och inte genom stolpen
    let (x, y) = (x0 + (x1 - x0) * q, y0 + (y1 - y0) * mjuk(v) - 70. * (PI * v).sin()); let luft = (PI * v).sin().max(0.); let mut p = vila(Djur::Domherre, t); p.kring = DOMHERRE_FOT;
    p.v.push(("vinge", luft * (18. + 30. * (TAU * 6. * u).sin()))); p.hel = 7. * bump(u, FLYGER, 0.35); for d in ["ben", "ben-bort"] { p.v.push((d, 26. * luft)); }
    // tre pick, och upp igen emellan
    let pick: f64 = [0.45, 1.05, 2.3].iter().map(|a| bump(u, FLYGER + a, 0.5)).sum(); p.hel -= 17. * pick; for d in ["ben", "ben-bort"] { p.v.push((d, 17. * pick)); } p.v.push(("huvud", -14. * pick));
    let bl = [3.2, 5.0].iter().map(|b| (1. - (u - b).abs() / 0.13).max(0.)).fold(0., f64::max); let s = FAGEL_S * k.s * k.wh[1] / 1000.;
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({s:.4}) translate({} {})", -DOMHERRE_FOT[0], -DOMHERRE_FOT[1])}>{f.os_fri(1. - bl, [-1., 12.], &p, 0., "fika", ctx)}</g>)
}
