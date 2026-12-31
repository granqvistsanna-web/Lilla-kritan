//! Sydpolens saker (119, PLATS=sydpolen): huset på ben där snön blåser under, den röda båten som knäcker isen, och stolpen på Sydpolen med sin blanka kula
//! (Sanna 30/12: istappen, isgrottan och vågen byttes, isgrottan såg ut som en igloo och de andra finns överallt).
//! Repliker: avsnitt/119-bussen-till-sydpolen/rost-3-fika.txt. Längderna: ../../stopp/src/sydpolen_rader.rs. Bilderna: ../../stopp/klipp-sydpolen.py.
use crate::{mjuk, Liv, Sak};
use fframes::Svgr;
use kresa_stopp::{sydpolen_matt::*, sydpolen_rader::*};
use std::f64::consts::{PI, TAU};

/// 26 paus, 27 vill du fika, 41 nu åker vi
pub const LANGD: [f64; 3] = [R26, R27, R41];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "sydpolen-hus-fika.png", kontur: include_str!("../data/form-sydpolen-hus-kontur.json"), wh: HUS_WH, s: 650. / HUS_WH[1], mitt: [1236., 480.],
        botten: "#5F74CC", platta: "#8394DE", plr: [590., 420.], linje: "#7A3B12", rit: 7.2, vanta: [430., -300.], liv: Liv::Polhus, fraga: R31, namn: R32, fakta: R33 },
    Sak { bild: "sydpolen-bat-fika.png", kontur: include_str!("../data/form-sydpolen-bat-kontur.json"), wh: BAT_WH, s: 940. / BAT_WH[0], mitt: [1310., 470.],
        botten: "#2A9D94", platta: "#55BBB1", plr: [600., 420.], linje: "#7A1F1C", rit: 7.2, vanta: [420., -330.], liv: Liv::Isbat, fraga: R34, namn: R35, fakta: R36 },
    Sak { bild: "sydpolen-stolpe-fika.png", kontur: include_str!("../data/form-sydpolen-stolpe-kontur.json"), wh: STOLPE_WH, s: 720. / STOLPE_WH[1], mitt: [1232., 478.],
        botten: "#D85889", platta: "#E57AA3", plr: [580., 420.], linje: "#7A1F1C", rit: 6.6, vanta: [430., -300.], liv: Liv::Polkula, fraga: R37, namn: R38, fakta: R39 },
];
/// en punkt i sakens ruta (delar av den), i bildens px
fn px(k: &Sak, x: f64, y: f64) -> [f64; 2] { [k.mitt[0] + k.s * k.wh[0] * (x - 0.5), k.mitt[1] + k.s * k.wh[1] * (y - 0.5)] }

/// snön blåser under huset: vindstreck och flingor från vänster till höger. Ritas under bilden, så att snön går bakom benen och husets botten
pub fn snon<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let a = mjuk(u / 0.6); let k = &SAKER[0]; let w = k.s * k.wh[0];
    let streck: Vec<Svgr<'a>> = (0..5).map(|i| { let f = i as f64; let q = (u / 2.6 + 0.37 * f).fract(); let [x, y] = px(k, -0.55 + 1.75 * q, 0.57 + 0.09 * ((i * 3) % 5) as f64);
        let d: String = (0..=10).map(|j| { let e = j as f64 / 10.; format!("{}{:.1} {:.1}", if j == 0 { "M" } else { " L" }, x + 0.42 * w * e, y + 13. * (TAU * (1.3 * e + 0.9 * u + 0.3 * f)).sin() * e) }).collect();
        fframes::svgr!(<path d={d} fill="none" stroke="#FFFFFF" stroke-width={13. - 1.5 * f} stroke-linecap="round" stroke-linejoin="round" opacity={0.92 * a * (PI * q).sin()} />) }).collect();
    let flingor: Vec<Svgr<'a>> = (0..24).map(|j| { let f = j as f64; let q = (u / (1.8 + 0.17 * (j % 5) as f64) + 0.618 * f).fract();
        let [x, y] = px(k, -0.3 + 1.6 * q, 0.54 + 0.42 * ((j * 7) % 13) as f64 / 13. + 0.012 * (TAU * (1.1 * u + 0.23 * f)).sin());
        fframes::svgr!(<circle cx={x} cy={y} r={7. + 2.5 * (j % 3) as f64} fill="#FFFFFF" opacity={0.95 * a * (PI * q).sin()} />) }).collect();
    fframes::svgr!(<g>{streck}{flingor}</g>)
}

/// så länge efter att båten vaknat knäcks isen: stäven har klivit upp på den
pub const KNAK: f64 = 1.35;
/// båten kliver upp på isen med stäven och sjunker ner igen när isen knäcks, sedan guppar den lugnt: (vridning, dy). Båten åker åt vänster, så plus lyfter stäven
pub fn stavar(u: f64) -> (f64, f64) {
    let upp = mjuk((u - 0.45) / 0.7) - mjuk((u - KNAK + 0.05) / 0.3); let dopp = mjuk((u - KNAK) / 0.15) - mjuk((u - KNAK - 0.15) / 0.5); let g = mjuk((u - KNAK - 0.4) / 0.8);
    (2.3 * upp - 0.6 * dopp + 0.7 * g * (TAU * (u - KNAK) / 2.6).sin(), 5. * dopp + 4. * g * (TAU * (u - KNAK) / 2.6 + 0.8).sin())
}
/// vattnet båten ligger i och istäcket framför stäven, som spricker i tre flak på KNAK. Hela dammen ritas bakom båten (fram = false) och
/// den nedre halvan en gång till framför skrovet (fram = true), med samma is, så att båten ligger i vattnet och stäven kliver upp på isen
pub fn isen<'a>(t: f64, liv: f64, fram: bool) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[1]; let bw = k.s * k.wh[0]; let a = mjuk(u / 0.5);
    let [stav, yv] = px(k, 0.10, 0.88); let (cx, rx, ry) = (k.mitt[0] - 0.0415 * bw, 0.5915 * bw, 96.);   // dammen slutar till höger om nallens arm (x 715)
    let kant: String = (0..=48).map(|i| { let x = cx - rx + rx * i as f64 / 24.; format!(" L{x:.1} {:.1}", yv + 4. * ((x + 40. * u) / 36.).sin() * (1. - ((x - cx) / rx).powi(2))) }).collect();
    let halva = format!("M{:.1} {yv:.1}{kant} A{rx:.1} {ry:.1} 0 0 1 {:.1} {yv:.1} Z", cx - rx, cx - rx);
    // istäcket: från dammens vänstra ände fram till stäven, med sicksackkant. När det knäcks blir det tre flak som glider isär
    let (xl, xi, s) = (cx - rx - 20., stav + 0.05 * bw, mjuk((u - KNAK) / 0.5));
    let sick = |x: f64, rak: bool| -> Vec<[f64; 2]> { (0..=6usize).map(|j| [x + if rak { 0. } else { [0., 11., -9., 8., -10., 9., 0.][j] }, (2. * ry + 24.) * (j as f64 / 6. - 0.5)]).collect() };
    let flak = |fa: f64, fb: f64, dx: f64, dy: f64, v: f64, n: f64| -> Svgr<'a> { let (xa, xb) = (xl + (xi - xl) * fa, xl + (xi - xl) * fb); let m = (xa + xb) / 2.; let (va, hb) = (sick(xa - m, fa == 0.), sick(xb - m, false));
        let d: String = va.iter().chain(hb.iter().rev()).enumerate().map(|(j, q)| format!("{}{:.1} {:.1}", if j == 0 { "M" } else { " L" }, q[0], q[1])).collect::<String>() + " Z";
        fframes::svgr!(<g transform={format!("translate({:.1} {:.1}) rotate({:.2})", m + dx * s, yv + dy * s + 2. * s * (TAU * (u - KNAK) / 2.2 + 1.7 * n).sin(), v * s)}>
            <path d={d.clone()} transform="translate(0 9)" fill="#9CC6E6" /><path d={d} fill="#EEF7FC" stroke="#B9D9EE" stroke-width="4" stroke-linejoin="round" /></g>) };
    let is: Vec<Svgr<'a>> = if u < KNAK { vec![flak(0., 1., 0., 0., 0., 0.)] } else { vec![flak(0., 0.40, -58., 3., -3., 0.), flak(0.40, 0.72, -22., -2., 2.5, 1.), flak(0.72, 1., 6., 4., -4., 2.)] };
    if !fram { return fframes::svgr!(<g opacity={a}><clipPath id="sy-damm-b"><ellipse cx={cx} cy={yv} rx={rx} ry={ry} /></clipPath><ellipse cx={cx} cy={yv} rx={rx} ry={ry} fill="#2F6FB8" /><g clip-path="url(#sy-damm-b)">{is}</g></g>); }
    // vågstreck som drar bakåt, så att båten känns på väg
    let streck: Vec<Svgr<'a>> = (0..8).filter_map(|j| { let j = j as f64; let x = cx - rx + (j * 0.27 * rx + 46. * u).rem_euclid(2. * rx); let y = yv + 22. + (j * 29.) % 56.; let e = 1. - ((x - cx) / rx).powi(2) - ((y - yv) / ry).powi(2); if e <= 0.05 || x < xi + 50. { return None; }
        Some(fframes::svgr!(<path d={format!("M{:.1} {y:.1} q20 -8 40 0 t40 0", x - 40.)} fill="none" stroke="#A9D4F2" stroke-width="5" stroke-linecap="round" opacity={(4. * e).min(1.)} />)) }).collect();
    // små knak-streck ovanför sprickorna, bara i ögonblicket
    let m = mjuk((u - KNAK) / 0.08) - mjuk((u - KNAK - 0.25) / 0.3);
    let knak: Vec<Svgr<'a>> = if m <= 0. { vec![] } else { [0.40, 0.72].iter().flat_map(|&f| { let x = xl + (xi - xl) * f; [-55f64, -90., -125.].map(move |g| { let (c, sn) = (g.to_radians().cos(), g.to_radians().sin()); let (r0, r1) = (16. + 12. * m, 36. + 26. * m); let y = yv - 70.;
        fframes::svgr!(<path d={format!("M{:.1} {:.1} L{:.1} {:.1}", x + r0 * c, y + r0 * sn, x + r1 * c, y + r1 * sn)} stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity={m} />) }) }).collect() };
    fframes::svgr!(<g opacity={a}><clipPath id="sy-damm-f"><path d={halva.clone()} /></clipPath><path d={halva} fill="#3B7FC6" />{streck}<g clip-path="url(#sy-damm-f)">{is}</g>{knak}</g>)
}

/// kulan på stolpen: mitt x, y och radie (delar av bildens bredd och höjd, radien av bredden)
const KULA: [f64; 3] = [0.49, 0.228, 0.365];
/// kulan blänker: en ljus strimma som följer rundningen från vänster till höger, och små glimtar runt om
pub fn blanker<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv - 0.2; if u <= 0. { return Svgr::empty(); } let k = &SAKER[2]; let [x, y] = px(k, KULA[0], KULA[1]); let r = k.s * k.wh[0] * KULA[2];
    let v = (u % 3.0) / 1.5; let sken = if v < 1. { let a = -0.75 + 1.5 * mjuk(v); let bred = 0.30 * r * (1. - a * a).sqrt(); let d = format!("M{:.1} {:.1} Q{:.1} {y:.1} {:.1} {:.1}", x + a * r * 0.6, y - r * 0.82, x + a * r * 1.25, x + a * r * 0.6, y + r * 0.82);
        fframes::svgr!(<path d={d} fill="none" stroke="#FFFFFF" stroke-width={bred} stroke-linecap="round" opacity={0.55 * (PI * v).sin()} />) } else { Svgr::empty() };
    let g: Vec<Svgr<'a>> = [(-0.95, -0.75, 0.0, 62.), (1.05, -0.5, 0.7, 50.), (0.35, -1.15, 1.4, 44.), (-1.1, 0.25, 2.2, 44.), (0.9, 0.6, 3.0, 52.), (-0.45, -1.1, 3.8, 46.), (1.15, 0.05, 4.6, 48.)].iter().filter(|q| (0. ..1.4).contains(&(u - q.2))).map(|&(a, b, s, st)| kresa_stopp::paris_vag::glimt(x + a * r, y + b * r, st, u - s)).collect();
    fframes::svgr!(<g>{sken}{g}</g>)
}
