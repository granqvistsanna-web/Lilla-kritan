//! Roms saker (135, PLATS=rom): glassen med en droppe som rinner ner på fatet, skotern som brummar och puffar, och den gamla pelaren där den lilla svalan landar högst upp.
//! Repliker: avsnitt/135-bussen-till-rom/rost-3-fika.txt. Längderna: ../../stopp/src/rom_rader.rs. Bilderna: ../../stopp/klipp-rom.py.
use crate::{bump, fonster, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{rom::{vila, Djur, Form, SVALAN}, rom_matt::*, rom_rader::*, Stopp, StoppFilm};
use std::f64::consts::TAU;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "rom-glassen-fika.png", kontur: include_str!("../data/form-rom-glassen-kontur.json"), wh: GLASSEN_WH, s: 650. / GLASSEN_WH[1], mitt: [1225., 490.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [560., 420.], linje: "hsl(345 45% 30%)", rit: 4.6, vanta: [420., -290.], liv: Liv::Rinner, fraga: R29, namn: R30, fakta: GELATO + R31B },
    Sak { bild: "rom-skotern-fika.png", kontur: include_str!("../data/form-rom-skotern-kontur.json"), wh: SKOTERN_WH, s: 860. / SKOTERN_WH[0], mitt: [1225., 490.],
        botten: "#EE8A5E", platta: "#F6A67E", plr: [580., 420.], linje: "hsl(165 45% 22%)", rit: 5.6, vanta: [430., -330.], liv: Liv::Skoter, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "rom-pelaren-fika.png", kontur: include_str!("../data/form-rom-pelaren-kontur.json"), wh: PELAREN_WH, s: 700. / PELAREN_WH[1], mitt: [1225., 540.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [600., 420.], linje: "hsl(28 55% 26%)", rit: 5.4, vanta: [420., -330.], liv: Liv::Bo, fraga: R35, namn: R36, fakta: R37 },
];
/// så långt efter 31 börjar 31b, "I Italien heter den gelato!" (Sanna 29/12). Samma tal står i ../../ljud/text-rom.py
const GELATO: f64 = R31 + 0.6;
/// en punkt på saken (del av bilden) i bild
fn pkt(k: &Sak, p: [f64; 2]) -> [f64; 2] { [k.mitt[0] + k.s * k.wh[0] * (p[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (p[1] - 0.5)] }

/// droppen: växer vid bägarens kant, rinner sakta ner och blir en liten pöl på fatet. Malin säger 31 när den har landat
pub const LANDAT: f64 = 1.75;
/// glassen vickar till på fatet, fram och tillbaka tills den står still. Börjar 0,45 s före 31b
pub fn vickar(u: f64) -> f64 { let u = u - (LANDAT + 0.2 + GELATO - 0.45); if u <= 0. { 0. } else { 5. * mjuk(u / 0.2) * (-0.95 * u).exp() * (TAU * u / 1.05).sin() } }
/// punkten glassen vickar kring: fatets undersida, i bildens px (../main.rs, `sak`)
pub const GLASS_FOT: f64 = GLASSEN_WH[1] - 14.;
pub fn rinner<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); }
    let k = &SAKER[0]; let (a, b) = (pkt(k, GLASS_DROPPE[0]), pkt(k, GLASS_DROPPE[1])); let v = ((u - 0.35) / (LANDAT - 0.35)).clamp(0., 1.); let v = v * v; let (x, y) = (a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v);
    let r = 17. * mjuk(u / 0.35); let kvar = 1. - mjuk((u - LANDAT) / 0.12); let pol = mjuk((u - LANDAT + 0.05) / 0.45);
    let ranna = if v > 0. { fframes::svgr!(<path d={format!("M{:.1} {:.1} L{x:.1} {y:.1}", a[0], a[1])} stroke="#F7B9C6" stroke-width="13" stroke-linecap="round" fill="none" />) } else { Svgr::empty() };
    fframes::svgr!(<g transform={format!("rotate({:.2} {:.1} {:.1})", vickar(u), k.mitt[0], k.mitt[1] + k.s * (GLASS_FOT - k.wh[1] / 2.))}>{ranna}<g opacity={kvar} transform={format!("translate({x:.1} {y:.1}) scale({:.3})", r / 17.)}><path d="M0 -26 Q15 -4 15 5 A15 15 0 0 1 -15 5 Q-15 -4 0 -26 Z" fill="#F7B9C6" /><ellipse cx="-5" cy="5" rx="3.5" ry="5.5" fill="#FFFFFF" opacity="0.7" /></g>
        <ellipse cx={b[0]} cy={b[1] + 6.} rx={34. * pol} ry={9. * pol} fill="#F7B9C6" /><ellipse cx={b[0] - 9.} cy={b[1] + 4.} rx={9. * pol} ry={2.6 * pol} fill="#FFFFFF" opacity="0.6" /></g>)
}

/// skotern brummar: hela skotern skakar lite fort, som en motor på tomgång, och puffar tre små moln bakåt
pub fn skakar(u: f64) -> f64 { 3.2 * (TAU * 7. * u).sin() * fonster(u, 0.15, 3.4, 0.3) }
pub fn puffar<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let [x, y] = pkt(&SAKER[1], [0.90, 0.90]);
    let v: Vec<Svgr<'a>> = (0..5).map(|i| { let v = (u - 0.3 - 0.55 * i as f64) / 1.3; if !(0. ..1.).contains(&v) { return Svgr::empty(); } let e = 1. - (1. - v) * (1. - v); let (x, y, r) = (x + 105. * e, y - 34. * e, 12. + 20. * e);
        fframes::svgr!(<g opacity={0.85 * mjuk(v / 0.15) * (1. - mjuk((v - 0.5) / 0.5))} fill="#FFFFFF"><circle cx={x} cy={y} r={r} /><circle cx={x + 0.8 * r} cy={y + 0.25 * r} r={0.7 * r} /><circle cx={x - 0.75 * r} cy={y + 0.3 * r} r={0.62 * r} /></g>) }).collect();
    fframes::svgr!(<g>{v}</g>)
}

/// svalan är framme högst upp på pelaren, och Malin säger 37 strax efter
pub const FRAMME: f64 = 2.1;
/// den lilla svalan i återblickens storlek
pub fn svalan() -> StoppFilm { StoppFilm::new(Stopp { djur: "svalaliten", ..SVALAN }, None) }
/// seglar in från höger i en mjuk båge, två vingslag precis före landningen, och fäller ihop vingarna på kanten
pub fn landar<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = (t - liv, &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if u <= 0. { return Svgr::empty(); }
    let m = pkt(k, [0.5, PELARE_TOPP]); let v = (u / FRAMME).min(1.); let e = 1.6 * v - 0.6 * v * v; let e = e.min(1.);
    let (x, y) = (m[0] + 900. * (1. - e), m[1] - 40. * (1. - e) + 150. * (std::f64::consts::PI * e).sin() * (1. - 0.4 * e) - 5. * bump(u, FRAMME, 0.3));
    let flax = fonster(u, FRAMME - 0.8, FRAMME - 0.05, 0.2); let framme = v >= 0.985; let mut p = vila(Djur::Svala, t); p.kring = SVALAN.fot; p.hel = 6. * (1. - mjuk((v - 0.75) / 0.25)) * (1. - 2. * mjuk(v / 0.6));
    p.v.push(("stjart", 12. * (TAU * 2.2 * (u - FRAMME)).sin() * fonster(u, FRAMME + 0.4, FRAMME + 1.5, 0.2)));
    let form = Form { ut: !framme, slag: 0.92 - 0.42 * flax * (0.5 - 0.5 * (TAU * 2.9 * (u - FRAMME)).cos()) };
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale(0.30) translate({} {})", -SVALAN.fot[0], -SVALAN.fot[1])}>{f.ro_fri(1., [-1., 12.], &p, form, "fika", ctx)}</g>)
}
