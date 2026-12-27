//! Berlins saker (128, PLATS=berlin): munken med sylten, lindbladet som vänder sig, och häcken där sparvarna gömmer sig.
//! Repliker: avsnitt/128-bussen-till-berlin/rost-3-fika.txt. Längderna: ../../stopp/src/berlin_rader.rs. Bilderna: ../../stopp/klipp-berlin.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{berlin::{vila, Djur, SPARVEN}, berlin_matt::*, berlin_rader::*, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "berlin-munk-fika.png", kontur: include_str!("../data/form-berlin-munk-kontur.json"), wh: MUNK_WH, s: 640. / MUNK_WH[0], mitt: [1225., 540.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [560., 410.], linje: "hsl(22 60% 24%)", rit: 4.4, vanta: [410., -280.], liv: Liv::Sylt, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "berlin-lindblad-fika.png", kontur: include_str!("../data/form-berlin-lindblad-kontur.json"), wh: BLAD_WH, s: 640. / BLAD_WH[1].max(BLAD_WH[0]), mitt: [1225., 520.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [550., 420.], linje: "hsl(95 45% 20%)", rit: 4.8, vanta: [420., -220.], liv: Liv::Vander, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "berlin-hack-fika.png", kontur: include_str!("../data/form-berlin-hack-kontur.json"), wh: HACK_WH, s: 800. / HACK_WH[0], mitt: [1225., 600.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [580., 410.], linje: "hsl(110 40% 18%)", rit: 5.0, vanta: [430., -290.], liv: Liv::Sparvar, fraga: R35, namn: R36, fakta: R37 },
];
/// en droppe röd sylt tränger fram ur munkens sida och blir hängande
pub fn sylt<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv - 0.1; if u <= 0. { return Svgr::empty(); } let k = &SAKER[0]; let (x, y) = (k.mitt[0] + k.s * k.wh[0] * (SYLT[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (SYLT[1] - 0.5));
    let a = mjuk(u / 0.7); let ner = 46. * mjuk((u - 0.5) / 1.6); let (b, h) = (35. * a, 24. * a);
    fframes::svgr!(<g><path d={format!("M{:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1} Z",
            x - b, y, x - b, y - h, x + b, y - h, x + b, y, x + b, y + 0.6 * h + 0.5 * ner, x + 0.62 * b, y + h + ner, x, y + h + ner, x - 0.62 * b, y + h + ner, x - b, y + 0.6 * h + 0.5 * ner, x - b, y)} fill="#D8343F" stroke="#A8202E" stroke-width="5" stroke-linejoin="round" />
        <ellipse cx={x - 0.36 * b} cy={y + 0.1 * h + 0.45 * ner} rx={5. * a} ry={5. * a + 0.18 * ner} fill="#FFFFFF" opacity="0.75" /></g>)
}
/// bladet ligger snett när det ritas och vänder sig sakta, så att hjärtat står rakt: vridningen (grader)
pub const VANT: f64 = 1.7;
pub fn vander(u: f64) -> f64 { BLAD_SNED * mjuk(u / VANT) + 2.2 * (TAU * (u - VANT) / 3.4).sin() * mjuk((u - VANT) / 0.6) }
/// sparven har hoppat in bakom häcken och tittar upp, sedan säger Malin 37
pub const INNE: f64 = 2.2;
/// sparvarna hör till lagret bakom häcken: den lilla hoppar in från höger, tittar upp, och två små huvuden till sticker upp
pub fn sparvar<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    thread_local!(static S: StoppFilm = StoppFilm::new(Stopp { djur: "sparvliten", ..SPARVEN }, None));
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[2]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let (mark, topp) = (k.mitt[1] + h / 2. - 6., k.mitt[1] - h / 2.);
    let en = |x: f64, y: f64, sk: f64, f: f64, luft: f64| -> Svgr<'a> { let mut p = vila(Djur::Sparv, t + f); for d in ["ben", "ben-bort"] { p.v.push((d, 18. * luft)); } p.v.push(("vinge", -12. * luft)); let bl = [liv + 3.4 + f, liv + 5.1 + 0.6 * f].iter().map(|b| (1. - (t - b).abs() / 0.13).max(0.)).fold(0., f64::max);
        fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({sk:.4}) translate({} {})", -SPARV_FOT[0], -SPARV_FOT[1])}>{S.with(|s| s.be_fri(1. - bl, [-1., 12.], &p, ctx))}</g>) };
    // tre hopp längs marken in bakom häckens högra kant
    let sk = 0.19; let (x0, x1) = (k.mitt[0] + w / 2. + 190., k.mitt[0] + 0.30 * w); let v = (u / 1.35).clamp(0., 1.) * 3.; let hel = v.floor().min(2.); let b = ((v - hel) / 0.75).clamp(0., 1.); let luft = (PI * b).sin();
    let x = x0 + (x1 - x0) * (hel + mjuk(b)) / 3.; let upp = |a: f64| { let q = ((u - a) / 0.5).clamp(0., 1.); mjuk(q) + 0.10 * (PI * q).sin() };
    // uppe: bara huvudet och bröstet över häcken
    let titt = |x: f64, a: f64, sk: f64, f: f64| if u < a { Svgr::empty() } else { en(x, topp + 1000. * sk * (1.0 - 0.52 * upp(a)) + 12., sk, f, 0.) };
    fframes::svgr!(<g>{if u < 1.35 { en(x, mark - 62. * luft, sk, 0., luft) } else { Svgr::empty() }}{titt(k.mitt[0] + 0.22 * w, 1.6, sk, 0.)}{titt(k.mitt[0] - 0.08 * w, 2.5, 0.92 * sk, 0.8)}{titt(k.mitt[0] - 0.33 * w, 3.1, 0.96 * sk, 1.7)}</g>)
}
