//! Sydpolens saker (119, PLATS=sydpolen): istappen där en droppe växer och faller, isgrottan som blir klarare blå inuti, och vågen som den lilla albatrossen flyger över.
//! Repliker: avsnitt/119-bussen-till-sydpolen/rost-3-fika.txt. Längderna: ../../stopp/src/sydpolen_rader.rs. Bilderna: ../../stopp/klipp-sydpolen.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{droppe, sydpolen::{blinkar, flyger, ALBATROSSEN}, sydpolen_matt::*, sydpolen_rader::*, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 26 paus, 27 vill du fika, 41 nu åker vi
pub const LANGD: [f64; 3] = [R26, R27, R41];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "sydpolen-istapp-fika.png", kontur: include_str!("../data/form-sydpolen-istapp-kontur.json"), wh: ISTAPP_WH, s: 700. / ISTAPP_WH[1], mitt: [1230., 470.],
        botten: "#EE6B60", platta: "#F48A7F", plr: [580., 420.], linje: "#1D4668", rit: 6.8, vanta: [430., -300.], liv: Liv::Istapp, fraga: R31, namn: R32, fakta: R33 },
    Sak { bild: "sydpolen-isgrotta-fika.png", kontur: include_str!("../data/form-sydpolen-isgrotta-kontur.json"), wh: ISGROTTA_WH, s: 1020. / ISGROTTA_WH[0], mitt: [1236., 520.],
        botten: "#80A65C", platta: "#98BB74", plr: [590., 420.], linje: "#16365F", rit: 6.4, vanta: [430., -330.], liv: Liv::Isgrotta, fraga: R34, namn: R35, fakta: R36 },
    Sak { bild: "sydpolen-vag-fika.png", kontur: include_str!("../data/form-sydpolen-vag-kontur.json"), wh: VAG_WH, s: 1030. / VAG_WH[0], mitt: [1240., 590.],
        botten: "#D85889", platta: "#E57AA3", plr: [600., 420.], linje: "#16365F", rit: 6.8, vanta: [420., -400.], liv: Liv::Vag, fraga: R37, namn: R38, fakta: R39 },
];
/// en punkt i sakens ruta (delar av den), i bildens px
fn px(k: &Sak, x: f64, y: f64) -> [f64; 2] { [k.mitt[0] + k.s * k.wh[0] * (x - 0.5), k.mitt[1] + k.s * k.wh[1] * (y - 0.5)] }
/// droppen: så länge växer den på spetsen, sedan faller den
pub const DROPPE: f64 = 1.5;
pub fn droppen<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let [x, y] = px(&SAKER[0], 0.502, 0.985); let f = u - DROPPE; let r = 27. * mjuk(u / DROPPE); let y = y + 0.7 * r + 1500. * f.max(0.).powi(2); if y > 1100. { return Svgr::empty(); }
    droppe(x, y, r, 1.25, 1.)
}
/// ljuset inne i grottan: djupare klarblått runt om och ett sken från botten, bara i öppningen
pub fn ljuset<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let a = mjuk(u / 1.2); let k = &SAKER[1]; let p = |x: f64, y: f64| { let q = px(k, x, y); format!("{:.1} {:.1}", q[0], q[1]) }; let [cx, cy] = px(k, 0.495, 0.95); let puls = 1. + 0.05 * (TAU * u / 3.).sin();
    fframes::svgr!(<g opacity={a}><clipPath id="sy-oppning"><path d={format!("M{} C{} {} {} S{} {} Z", p(0.248, 0.995), p(0.27, 0.62), p(0.38, 0.345), p(0.497, 0.345), p(0.725, 0.62), p(0.735, 0.995))} /></clipPath>
        <radialGradient id="sy-bla" cx="0.5" cy="0.95" r="0.95"><stop offset="0" stop-color="#E4FAFF" stop-opacity="0.95" /><stop offset="0.35" stop-color="#7FD4FF" stop-opacity="0.8" /><stop offset="1" stop-color="#1E8BF2" stop-opacity="0.75" /></radialGradient>
        <g clip-path="url(#sy-oppning)"><ellipse cx={cx} cy={cy} rx={0.29 * k.s * k.wh[0] * puls} ry={0.68 * k.s * k.wh[1] * puls} fill="url(#sy-bla)" filter="url(#sy-mjuk)" /></g><filter id="sy-mjuk"><feGaussianBlur stdDeviation="9" /></filter></g>)
}
/// den lilla albatrossen, i återblickens storlek
pub fn albatrossen() -> StoppFilm { StoppFilm::new(Stopp { djur: "albatrossliten", ..ALBATROSSEN }, None) }
/// Malin säger 39 när albatrossen är framme vid vågen
pub const FRAMME: f64 = 1.1;
/// vägen över vågen, i delar av rutan: in från höger, uppför ryggen, över toppen, ner en bit framför skummet och upp ut ur bild
const VAGEN: [[f64; 2]; 7] = [[1.42, 0.62], [1.02, 0.62], [0.68, 0.20], [0.34, -0.13], [0.08, -0.06], [-0.06, -0.45], [-0.12, -1.25]];
const TID: f64 = 6.2;
pub fn flyger_over<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = (t - liv) / TID; let Some(f) = f else { return Svgr::empty() }; if !(0. ..1.).contains(&u) { return Svgr::empty(); }
    // mjuk kurva genom punkterna (Catmull-Rom)
    let var = |u: f64| -> [f64; 2] { let n = VAGEN.len() - 1; let q = u.clamp(0., 1.) * n as f64; let i = (q as usize).min(n - 1); let w = q - i as f64; let p = |j: i64| VAGEN[j.clamp(0, n as i64) as usize]; let (a, b, c, d) = (p(i as i64 - 1), p(i as i64), p(i as i64 + 1), p(i as i64 + 2));
        std::array::from_fn(|e| 0.5 * (2. * b[e] + (c[e] - a[e]) * w + (2. * a[e] - 5. * b[e] + 4. * c[e] - d[e]) * w * w + (3. * b[e] - a[e] - 3. * c[e] + d[e]) * w * w * w)) };
    let (a, b, c) = (var(u - 0.03), var(u), var(u + 0.03)); let [x, y] = px(&SAKER[2], b[0], b[1]); let y = y + 7. * (TAU * t / 1.5).sin(); let (w, h) = (SAKER[2].wh[0], SAKER[2].wh[1]); let lut = (((a[1] - c[1]) * h).atan2((a[0] - c[0]) * w) * 180. / PI).clamp(-22., 30.) * 0.7;
    let (mut p, e) = flyger(t); p.hel = lut; p.kring = [540., 1090.];
    fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale(0.33) translate(-540 -1090)")}>{f.sy_fri(blinkar(t), [-1., 12.], &p, e, "fika", ctx)}</g>)
}
