//! Flodens saker (110, PLATS=floden): leran där två fotspår trycks ner, vassen med vattnet som stiger runt stråna, och motorbåten som
//! puttrar på floden (Sanna 29/12, förut ön). Repliker: avsnitt/110-bussen-till-floden/rost-3-fika.txt. Längderna: ../../stopp/src/flod_rader.rs.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::flod_rader::*;
use std::f64::consts::{PI, TAU};

/// 26 paus, 27 vill du fika, 41 nu åker vi
pub const LANGD: [f64; 3] = [R26, R27, R41];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "form-lerpol.png", kontur: include_str!("../data/form-lerpol-kontur.json"), wh: [906., 322.], s: 0.9, mitt: [1230., 560.],
        botten: "#EE6C5F", platta: "#F48B7E", plr: [570., 372.], linje: "hsl(18 50% 20%)", rit: 4.2, vanta: [330., -270.], liv: Liv::Lera, fraga: R30, namn: R31, fakta: R32 },
    Sak { bild: "form-vass.png", kontur: include_str!("../data/form-vass-kontur.json"), wh: [704., 1193.], s: 0.53, mitt: [1230., 566.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [500., 366.], linje: "hsl(110 45% 18%)", rit: 5.6, vanta: [400., -180.], liv: Liv::Vass, fraga: R33, namn: R34, fakta: R35 },
    Sak { bild: "form-bat.png", kontur: include_str!("../data/form-bat-kontur.json"), wh: [883., 325.], s: 0.93, mitt: [1230., 520.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [585., 392.], linje: "hsl(265 40% 22%)", rit: 5.0, vanta: [380., -220.], liv: Liv::Motorbat, fraga: R36, namn: R37, fakta: R38 },
];

/// fotspåren: tid efter liv, plats i lerans bild
const SPAR: [(f64, [f64; 2], f64); 2] = [(0.1, [340., 140.], -8.), (1.5, [585., 128.], 6.)];
/// leran dallrar när foten trycks ner (skev i grader)
pub fn dallr(u: f64) -> f64 { SPAR.iter().filter(|s| u > s.0).map(|s| { let v = u - s.0; 3.4 * (-2.6 * v).exp() * (TAU * 2.1 * v).sin() }).sum() }
pub fn fotspar<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let (k, u) = (&SAKER[0], t - liv);
    let r: Vec<Svgr<'a>> = SPAR.iter().filter_map(|&(t0, p, vrid)| { let v = mjuk((u - t0) / 0.35); if v <= 0. { return None; }
        let tryck = 1. + 0.12 * bump(u, t0 + 0.05, 0.45);
        let form = |farg: &'static str, dy: f64| -> Svgr<'a> { fframes::svgr!(<g transform={format!("translate(0 {dy})")} fill={farg}><ellipse cx="0" cy="16" rx="50" ry="40" />
            <ellipse cx="-52" cy="-30" rx="17" ry="20" transform="rotate(-24 -52 -30)" /><ellipse cx="-18" cy="-47" rx="18" ry="22" /><ellipse cx="20" cy="-47" rx="18" ry="22" /><ellipse cx="54" cy="-30" rx="17" ry="20" transform="rotate(24 54 -30)" /></g>) };
        Some(fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) scale({:.3} {:.3}) rotate({vrid})", k.mitt[0] + k.s * (p[0] - k.wh[0] / 2.), k.mitt[1] + k.s * (p[1] - k.wh[1] / 2.), tryck, 0.72 * tryck)} opacity={v}>{form("#A8653F", 7.)}{form("#4E2A1B", 0.)}</g>)) }).collect();
    fframes::svgr!(<g>{r}</g>)
}

/// vassen vajar lugnt
pub fn vaj(u: f64) -> f64 { 1.7 * mjuk(u / 0.6) * (TAU * u / 3.0).sin() }
/// vattnet som stiger runt stråna. fram: halvan framför vassen, annars halvan bakom
pub fn vatten<'a>(t: f64, liv: f64, fram: bool) -> Svgr<'a> {
    let u = t - liv; let g = mjuk(u / 1.5); if g <= 0. { return Svgr::empty(); }
    let k = &SAKER[1]; let cx = k.mitt[0]; let cy = k.mitt[1] + k.s * k.wh[1] / 2. - 34. * g; let (rx, ry) = (300. * (0.35 + 0.65 * g), 40. * (0.2 + 0.8 * g));
    let yta = |x: f64| cy + 3. * (x / 34. + 1.8 * t).sin();
    let kant: String = (0..=40).map(|i| { let x = cx - rx + rx * i as f64 / 20.; format!(" L{x:.1} {:.1}", yta(x)) }).collect();
    let v = |x0: f64, b: f64, dy: f64| format!("M{x0:.1} {:.1} q{:.1} 9 {b:.1} 0", cy + dy + 2. * (1.6 * t + x0).sin(), b / 2.);
    if !fram { return fframes::svgr!(<ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#5FA9A2" opacity={mjuk(u / 0.3)} />); }
    fframes::svgr!(<g opacity={mjuk(u / 0.3)}><path d={format!("M{:.1} {cy:.1}{kant} A{rx:.1} {ry:.1} 0 0 1 {:.1} {cy:.1} Z", cx - rx, cx - rx)} fill="#4F9892" />
        <path d={[v(cx - 0.66 * rx, 0.5 * rx, 12.), v(cx + 0.05 * rx, 0.55 * rx, 20.), v(cx - 0.2 * rx, 0.3 * rx, 31.)].join(" ")} fill="none" stroke="#9AD6C6" stroke-width="5" stroke-linecap="round" /></g>)
}

/// motorbåten i fikan: vattnet stiger, vågorna drar bakåt när den kör, och motorn puttrar små puffar. Vattenlinjen ligger 0,72 av bildens höjd ner
pub const KOR: f64 = 1.1;
pub fn bat_gung(u: f64) -> (f64, f64) { let g = mjuk(u / 1.2); (g * (-1.2 + 1.3 * (TAU * u / 1.9).sin()), g * (7. * (TAU * u / 1.9 + 0.7).sin() - 1.5 * (TAU * 4. * u).sin())) }
pub fn bat_vatten<'a>(t: f64, liv: f64, fram: bool) -> Svgr<'a> {
    let u = t - liv; let g = mjuk(u / 1.1); if g <= 0. { return Svgr::empty(); }
    let k = &SAKER[2]; let (cx, cy) = (k.mitt[0], k.mitt[1] + k.s * k.wh[1] * 0.22 + 60. * (1. - g)); let (rx, ry) = (540. * (0.6 + 0.4 * g), 118. * (0.3 + 0.7 * g)); let kor = 210. * (u - 0.8).max(0.);
    if !fram { return fframes::svgr!(<ellipse cx={cx} cy={cy} rx={rx} ry={0.45 * ry} fill="#5FA9A2" opacity={mjuk(u / 0.4)} />); }
    let kant: String = (0..=54).map(|i| { let x = cx - rx + rx * i as f64 / 27.; format!(" L{x:.1} {:.1}", cy + 4.5 * ((x + kor) / 38.).sin() * (1. - ((x - cx) / rx).powi(2))) }).collect();
    // vågstreck som drar bakåt, inne i dammen
    let v: Vec<Svgr<'a>> = (0..9).filter_map(|j| { let j = j as f64; let x = cx + rx - (j * 0.23 * rx + kor).rem_euclid(2. * rx); let y = cy + 24. + (j * 37.) % 72.; let e = 1. - ((x - cx) / rx).powi(2) - ((y - cy) / ry).powi(2); if e <= 0.05 { return None; }
        Some(fframes::svgr!(<path d={format!("M{:.1} {y:.1} q22 -9 44 0 t44 0", x - 44.)} fill="none" stroke="#9AD6C6" stroke-width="5" stroke-linecap="round" opacity={(4. * e).min(1.)} />)) }).collect();
    // skum bakom motorn, och puffarna: en per putt
    let mx = cx - 0.45 * k.s * k.wh[0]; let pa = mjuk((u - 0.8) / 0.5);
    let skum: Vec<Svgr<'a>> = (0..4).map(|i| { let q = (1.1 * u + i as f64 / 4.).fract(); fframes::svgr!(<ellipse cx={mx - 10. - 100. * q} cy={cy + 6.} rx={16. + 18. * q} ry={7. + 3. * q} fill="#E6F6EE" opacity={0.85 * pa * (PI * q).sin()} />) }).collect();
    let puff: Vec<Svgr<'a>> = (0..3).map(|i| { let q = (0.75 * u + i as f64 / 3.).fract(); fframes::svgr!(<circle cx={mx - 24. - 70. * q} cy={cy - 0.47 * k.s * k.wh[1] - 85. * q} r={9. + 17. * q} fill="#FFFFFF" opacity={0.6 * pa * (PI * q).sin()} />) }).collect();
    fframes::svgr!(<g>{puff}<g opacity={mjuk(u / 0.4)}><path d={format!("M{:.1} {cy:.1}{kant} A{rx:.1} {ry:.1} 0 0 1 {:.1} {cy:.1} Z", cx - rx, cx - rx)} fill="#4F9892" />{v}{skum}</g></g>)
}

/// motorbåten som åker förbi på floden medan bussen vilar (Sanna 29/12: "maybe add boat going by in water"), åt höger och ut ur rutan innan rullgardinen går ner (ner0)
pub fn bat_forbi<'a>(t: f64, ner0: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = (t - 0.3) / 10.; if !(0. ..1.).contains(&u) || t > ner0 { return Svgr::empty(); }
    kresa_stopp::floden::motorbat(t, 420. + 1780. * u, 652., 330., 1., "bat-forbi", ctx)
}
