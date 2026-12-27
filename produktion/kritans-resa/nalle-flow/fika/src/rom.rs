//! Roms saker (135, PLATS=rom): glassen med en droppe som rinner ner på fatet, apelsinen på sin kvist som gungar lite (brasilia::gunga), och taket med boet där den lilla svalan landar.
//! Repliker: avsnitt/135-bussen-till-rom/rost-3-fika.txt. Längderna: ../../stopp/src/rom_rader.rs. Bilderna: ../../stopp/klipp-rom.py.
use crate::{bump, fonster, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{rom::{vila, Djur, Form, SVALAN}, rom_matt::*, rom_rader::*, Stopp, StoppFilm};
use std::f64::consts::TAU;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "rom-glassen-fika.png", kontur: include_str!("../data/form-rom-glassen-kontur.json"), wh: GLASSEN_WH, s: 650. / GLASSEN_WH[1], mitt: [1225., 490.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [560., 420.], linje: "hsl(345 45% 30%)", rit: 4.6, vanta: [420., -290.], liv: Liv::Rinner, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "rom-apelsinen-fika.png", kontur: include_str!("../data/form-rom-apelsinen-kontur.json"), wh: APELSINEN_WH, s: 660. / APELSINEN_WH[1], mitt: [1225., 490.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [560., 420.], linje: "hsl(24 80% 28%)", rit: 4.0, vanta: [420., -260.], liv: Liv::Mango, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "rom-taket-fika.png", kontur: include_str!("../data/form-rom-taket-kontur.json"), wh: TAKET_WH, s: 860. / TAKET_WH[0], mitt: [1225., 500.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [600., 420.], linje: "hsl(14 55% 28%)", rit: 4.8, vanta: [420., -300.], liv: Liv::Bo, fraga: R35, namn: R36, fakta: R37 },
];
/// en punkt på saken (del av bilden) i bild
fn pkt(k: &Sak, p: [f64; 2]) -> [f64; 2] { [k.mitt[0] + k.s * k.wh[0] * (p[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (p[1] - 0.5)] }

/// droppen: växer vid bägarens kant, rinner sakta ner och blir en liten pöl på fatet. Malin säger 31 när den har landat
pub const LANDAT: f64 = 1.75;
pub fn rinner<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[0]; let (a, b) = (pkt(k, GLASS_DROPPE[0]), pkt(k, GLASS_DROPPE[1])); let v = ((u - 0.35) / (LANDAT - 0.35)).clamp(0., 1.); let v = v * v; let (x, y) = (a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v);
    let r = 17. * mjuk(u / 0.35); let kvar = 1. - mjuk((u - LANDAT) / 0.12); let pol = mjuk((u - LANDAT + 0.05) / 0.45);
    let ranna = if v > 0. { fframes::svgr!(<path d={format!("M{:.1} {:.1} L{x:.1} {y:.1}", a[0], a[1])} stroke="#F7B9C6" stroke-width="13" stroke-linecap="round" fill="none" />) } else { Svgr::empty() };
    fframes::svgr!(<g>{ranna}<g opacity={kvar} transform={format!("translate({x:.1} {y:.1}) scale({:.3})", r / 17.)}><path d="M0 -26 Q15 -4 15 5 A15 15 0 0 1 -15 5 Q-15 -4 0 -26 Z" fill="#F7B9C6" /><ellipse cx="-5" cy="5" rx="3.5" ry="5.5" fill="#FFFFFF" opacity="0.7" /></g>
        <ellipse cx={b[0]} cy={b[1] + 6.} rx={34. * pol} ry={9. * pol} fill="#F7B9C6" /><ellipse cx={b[0] - 9.} cy={b[1] + 4.} rx={9. * pol} ry={2.6 * pol} fill="#FFFFFF" opacity="0.6" /></g>)
}

/// svalan är framme på boets kant, och Malin säger 37 strax efter
pub const FRAMME: f64 = 2.1;
/// den lilla svalan i återblickens storlek
pub fn svalan() -> StoppFilm { StoppFilm::new(Stopp { djur: "svalaliten", ..SVALAN }, None) }
/// seglar in från höger i en mjuk båge, två vingslag precis före landningen, och fäller ihop vingarna på kanten
pub fn landar<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = (t - liv, &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if u <= 0. { return Svgr::empty(); }
    let m = pkt(k, TAK_BO); let v = (u / FRAMME).min(1.); let e = 1.6 * v - 0.6 * v * v; let e = e.min(1.);
    let (x, y) = (m[0] + 900. * (1. - e), m[1] - 40. * (1. - e) + 150. * (std::f64::consts::PI * e).sin() * (1. - 0.4 * e) - 5. * bump(u, FRAMME, 0.3));
    let flax = fonster(u, FRAMME - 0.8, FRAMME - 0.05, 0.2); let framme = v >= 0.985; let mut p = vila(Djur::Svala, t); p.kring = SVALAN.fot; p.hel = 6. * (1. - mjuk((v - 0.75) / 0.25)) * (1. - 2. * mjuk(v / 0.6));
    p.v.push(("stjart", 12. * (TAU * 2.2 * (u - FRAMME)).sin() * fonster(u, FRAMME + 0.4, FRAMME + 1.5, 0.2)));
    let form = Form { ut: !framme, slag: 0.92 - 0.42 * flax * (0.5 - 0.5 * (TAU * 2.9 * (u - FRAMME)).cos()) };
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale(0.27) translate({} {})", -SVALAN.fot[0], -SVALAN.fot[1])}>{f.ro_fri(1., [-1., 12.], &p, form, "fika", ctx)}</g>)
}
