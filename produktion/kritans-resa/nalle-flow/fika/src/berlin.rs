//! Berlins saker (128, PLATS=berlin): munken med sylten, tv-tornet med kulan som glittrar i solen, och kringlan, som sparven får en smula av.
//! Repliker: avsnitt/128-bussen-till-berlin/rost-3-fika.txt. Längderna: ../../stopp/src/berlin_rader.rs. Bilderna: ../../stopp/klipp-berlin.py.
use crate::{mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{berlin::{vila, Djur, SPARVEN}, berlin_matt::*, berlin_rader::*, Stopp, StoppFilm};
use std::f64::consts::PI;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "berlin-munk-fika.png", kontur: include_str!("../data/form-berlin-munk-kontur.json"), wh: MUNK_WH, s: 780. / MUNK_WH[0], mitt: [1225., 510.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [560., 410.], linje: "hsl(22 60% 24%)", rit: 4.8, vanta: [410., -280.], liv: Liv::Sylt, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "berlin-torn-fika.png", kontur: include_str!("../data/form-berlin-torn-kontur.json"), wh: TORN_WH, s: 740. / TORN_WH[1], mitt: [1225., 500.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [550., 420.], linje: "hsl(215 30% 24%)", rit: 4.8, vanta: [400., -200.], liv: Liv::Glittrar, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "berlin-kringla-fika.png", kontur: include_str!("../data/form-berlin-kringla-kontur.json"), wh: KRINGLA_WH, s: 760. / KRINGLA_WH[0], mitt: [1100., 500.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [580., 410.], linje: "hsl(20 60% 22%)", rit: 6.0, vanta: [470., -250.], liv: Liv::Sparvar, fraga: R35, namn: R36, fakta: R37 },
];
/// syltdroppen mitt på munken blir längre och hänger kvar
pub fn sylt<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv - 0.1; if u <= 0. { return Svgr::empty(); } let k = &SAKER[0]; let (x, y) = (k.mitt[0] + k.s * k.wh[0] * (SYLT[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (SYLT[1] - 0.5));
    let a = mjuk(u / 0.7); let ner = 38. * mjuk((u - 0.4) / 1.6); let (b, h) = (27. * a, 22. * a);
    fframes::svgr!(<g><path d={format!("M{:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {:.1} Z",
            x - b, y, x - b, y - h, x + b, y - h, x + b, y, x + b, y + 0.6 * h + 0.5 * ner, x + 0.62 * b, y + h + ner, x, y + h + ner, x - 0.62 * b, y + h + ner, x - b, y + 0.6 * h + 0.5 * ner, x - b, y)} fill="#C93A3C" stroke="#A9262B" stroke-width="4" stroke-linejoin="round" />
        <ellipse cx={x - 0.36 * b} cy={y + 0.1 * h + 0.45 * ner} rx={5. * a} ry={5. * a + 0.18 * ner} fill="#FFFFFF" opacity="0.75" /></g>)
}
/// solen glider över tornets kula, och kulan glittrar till: när Malin säger 34
pub const SOLEN: f64 = 0.5;
pub fn glittrar<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv - 0.2; if u <= 0. { return Svgr::empty(); } let k = &SAKER[1]; let (x, y, r) = (k.mitt[0] + k.s * k.wh[0] * (KULA[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (KULA[1] - 0.5), k.s * k.wh[0] * KULA[2]);
    // en ljus strimma som följer kulans rundning från vänster till höger, en gång var tredje sekund
    let v = (u % 3.0) / 1.5; let sken = if v < 1. { let a = -0.75 + 1.5 * mjuk(v); let bred = 0.30 * r * (1. - a * a).sqrt(); let d = format!("M{:.1} {:.1} Q{:.1} {y:.1} {:.1} {:.1}", x + a * r * 0.6, y - r * 0.82, x + a * r * 1.25, x + a * r * 0.6, y + r * 0.82);
        fframes::svgr!(<path d={d} fill="none" stroke="#FFFFFF" stroke-width={bred} stroke-linecap="round" opacity={0.55 * (PI * v).sin()} />) } else { Svgr::empty() };
    let g: Vec<Svgr<'a>> = [(-0.45, -0.5, 0.0, 62.), (0.62, -0.28, 0.75, 46.), (0.12, 0.5, 1.5, 40.), (-0.62, 0.15, 2.4, 44.), (0.4, -0.62, 3.2, 56.), (-0.3, 0.4, 4.1, 40.), (0.55, 0.2, 5., 48.)].iter().filter(|q| (0. ..1.4).contains(&(u - q.2))).map(|&(a, b, s, st)| kresa_stopp::paris_vag::glimt(x + a * r, y + b * r, st, u - s)).collect();
    fframes::svgr!(<g>{sken}{g}</g>)
}
/// sparven böjer sig ner till smulan, och då säger Malin 37
pub const INNE: f64 = 2.2;
/// marken under kringlan, smulans plats och sparvens skala
fn golv() -> (f64, f64) { let k = &SAKER[2]; (k.mitt[0] + k.s * k.wh[0] / 2. + 44., k.mitt[1] + k.s * k.wh[1] / 2. - 4.) }
const SPARV_S: f64 = 0.29;
/// huvudet och kroppen (grader) när näbben är nere vid smulan, och näbbspetsens plats i riggen
const BOJ: [f64; 2] = [-50., -34.];
const NABB: [f64; 2] = [92., 324.];
/// näbbspetsen när den är nere, räknad från foten i bildens px
fn nere() -> [f64; 2] {
    let v = |p: [f64; 2], c: [f64; 2], g: f64| { let (s, k) = g.to_radians().sin_cos(); let (x, y) = (p[0] - c[0], p[1] - c[1]); [c[0] + x * k - y * s, c[1] + x * s + y * k] };
    let p = v(v(NABB, [380.8, 389.], BOJ[0]), SPARV_FOT, BOJ[1]); [(p[0] - SPARV_FOT[0]) * SPARV_S, (p[1] - SPARV_FOT[1]) * SPARV_S]
}
/// en smula lossnar från kringlan och lägger sig bredvid. Sparven hoppar fram från höger och pickar: smulan blir mindre för varje pick och näbben stannar mot dess ovansida, inget sitter i näbben
pub fn smulan<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    thread_local!(static S: StoppFilm = StoppFilm::new(Stopp { djur: "sparvliten", ..SPARVEN }, None));
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let (sx, mark) = golv(); let n = nere();
    const PICK: [f64; 3] = [INNE - 0.15, INNE + 0.75, INNE + 1.65];
    // smulan: faller en kort bit, studsar till och ligger still
    let f = (u / 0.5).clamp(0., 1.); let y = mark - 74. * (1. - f * f) - 9. * (PI * ((u - 0.5) / 0.22).clamp(0., 1.)).sin(); let x = sx - 34. * (1. - f);
    let kvar = 1. - 0.30 * PICK.iter().map(|p| mjuk((u - p - 0.2) / 0.12)).sum::<f64>();
    let smula = if kvar < 0.15 { Svgr::empty() } else { let (r, h) = (23. * kvar.sqrt(), 17. * kvar.sqrt());
        fframes::svgr!(<g><ellipse cx={sx} cy={mark + 1.} rx={1.1 * r * f} ry={4. * f} fill="#2C5F8A" opacity="0.25" /><path d={format!("M{:.1} {y:.1} Q{:.1} {:.1} {:.1} {:.1} Q{x:.1} {:.1} {:.1} {:.1} Q{:.1} {:.1} {:.1} {y:.1} Z", x - r, x - 1.1 * r, y - 0.9 * h, x - 0.45 * r, y - 1.25 * h, y - 1.7 * h, x + 0.5 * r, y - 1.2 * h, x + 1.15 * r, y - 0.8 * h, x + r)} fill="#B9682E" />
            <ellipse cx={x + 0.1 * r} cy={y - 0.62 * h} rx={0.5 * r} ry={0.4 * h} fill="#F0C98A" /></g>) };
    // tre hopp från höger fram till smulan, sedan tre pick
    let x1 = sx - n[0] + 5.; let x0 = x1 + 430.; let v = ((u - 0.35) / 1.35).clamp(0., 1.) * 3.; let hel = v.floor().min(2.); let b = ((v - hel) / 0.75).clamp(0., 1.); let luft = (PI * b).sin(); let fx = x0 + (x1 - x0) * (hel + mjuk(b)) / 3.;
    let ner = PICK.iter().map(|p| mjuk((u - p) / 0.22) - mjuk((u - p - 0.38) / 0.26)).fold(0., f64::max);
    let mut p = vila(Djur::Sparv, t); for d in ["ben", "ben-bort"] { p.v.push((d, 18. * luft - BOJ[1] * ner)); } p.v.push(("vinge", -12. * luft)); p.v.push(("huvud", BOJ[0] * ner - 9. * (PI * ((u - INNE - 2.6) / 0.7).clamp(0., 1.)).sin())); p.v.push(("stjart", 10. * ner)); p.hel += BOJ[1] * ner; p.kring = SPARV_FOT;
    let bl = [liv + 1.9, liv + 4.9].iter().map(|b| (1. - (t - b).abs() / 0.13).max(0.)).fold(0., f64::max); let fy = mark + 10.;
    fframes::svgr!(<g>{smula}<ellipse cx={fx + 6.} cy={fy - 2.} rx={(66. - 16. * luft) * SPARV_S / 0.29} ry="7" fill="#2C5F8A" opacity={0.26 - 0.1 * luft} /><g transform={format!("translate({fx:.1} {:.1}) scale({SPARV_S}) translate({} {})", fy - 62. * luft, -SPARV_FOT[0], -SPARV_FOT[1])}>{S.with(|s| s.be_fri(1. - bl, [-1., 12.], &p, ctx))}</g></g>)
}
