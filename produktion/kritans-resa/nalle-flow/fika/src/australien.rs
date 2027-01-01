//! Australiens saker (138, PLATS=australien): kokoskakan som tippar på fatet så att det faller lite kokos, den gula blomman som vajar, och hålet vid vattnet där det lilla näbbdjuret simmar fram, dyker och lägger sig med nosen utåt.
//! Repliker: avsnitt/138-bussen-till-australien/rost-3-fika.txt. Längderna: ../../stopp/src/australien_rader.rs. Bilderna: ../../stopp/klipp-australien.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{australien::{vila, Djur, NABBDJURET}, australien_matt::*, australien_rader::*, kopenhamn::ringar, Stopp, StoppFilm};
use std::f64::consts::TAU;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "australien-kaka-fika.png", kontur: include_str!("../data/form-australien-kaka-kontur.json"), wh: KAKA_WH, s: 900. / KAKA_WH[0], mitt: [1232., 512.],
        botten: "#7A5A8C", platta: "#9479A5", plr: [585., 420.], linje: "hsl(18 55% 15%)", rit: 5.8, vanta: [430., -300.], liv: Liv::Kaka, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "australien-blomma-fika.png", kontur: include_str!("../data/form-australien-blomma-kontur.json"), wh: BLOMMA_WH, s: 760. / BLOMMA_WH[0], mitt: [1232., 500.],
        botten: "#3F8F8C", platta: "#62A8A4", plr: [560., 425.], linje: "hsl(105 40% 14%)", rit: 8.0, vanta: [420., -300.], liv: Liv::Blomma, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "australien-hal-fika.png", kontur: include_str!("../data/form-australien-hal-kontur.json"), wh: HAL_WH, s: 1081. / HAL_WH[0], mitt: [1232., 512.],
        botten: "#B9563C", platta: "#D07A5E", plr: [610., 425.], linje: "hsl(20 55% 15%)", rit: 6.0, vanta: [420., -320.], liv: Liv::Hal, fraga: R35, namn: R36, fakta: R37 },
];
/// en punkt i sakens ruta, i bildens px
fn px(k: &Sak, x: f64, y: f64) -> [f64; 2] { [k.mitt[0] + k.s * (x - k.wh[0] / 2.), k.mitt[1] + k.s * (y - k.wh[1] / 2.)] }

/// gulkritan runt kakan är borta så här långt efter att den fått liv: då byts den hela bilden mot fatet och kakan för sig (main.rs)
pub const GULT: f64 = 1.15;
/// Malin säger 31 när kakan har börjat tippa
pub const TIPPAR: f64 = GULT + 0.55;
/// kokosflingorna: där de sitter på kakan och där de landar på fatet (sakens ruta), och vridningen
const FLINGOR: [([f64; 2], [f64; 2], f64); 6] = [([560., 330.], [330., 760.], -20.), ([700., 250.], [520., 905.], 35.), ([1000., 300.], [1010., 935.], -40.), ([1150., 420.], [1295., 800.], 15.), ([450., 520.], [262., 690.], 60.), ([1200., 600.], [1345., 700.], -65.)];
/// kakan tippar över på hörnet och tillbaka, och lite kokos faller ner på fatet och ligger kvar
pub fn kakan<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv - GULT; if u < 0. { return Svgr::empty(); } let k = &SAKER[0]; let [x0, y0] = px(k, 0., 0.); let [rx, ry, rw, rh] = KAKA_RUTA; let [kx, ky] = px(k, rx, ry); let [hx, hy] = px(k, 817., 898.);
    let v = -8. * bump(u, 0.05, 0.95) + 3.5 * bump(u, 1.0, 0.75);          // åt vänster kring det närmaste hörnet, och en liten gungning tillbaka
    let bild = |fil: &'static str, x: f64, y: f64, w: f64, h: f64, tr: String| ctx.get_image(fil).map(|im| fframes::svgr!(<image href={im.href()} transform={tr} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />));
    let flingor: Vec<Svgr<'a>> = FLINGOR.iter().enumerate().map(|(i, &(a, b, vr))| { let w = ((u - 0.25 - 0.11 * i as f64) / 0.6).clamp(0., 1.); if w <= 0. { return Svgr::empty(); }
        let ([ax, ay], [bx, by]) = (px(k, a[0], a[1]), px(k, b[0], b[1])); let (x, y) = (ax + (bx - ax) * w, ay + (by - ay) * w * w);          // faller fortare och fortare
        fframes::svgr!(<rect transform={format!("translate({x:.1} {y:.1}) rotate({:.1})", vr + 140. * (1. - w))} x="-14" y="-5.5" width="28" height="11" rx="4.5" fill="#F7EFDF" stroke="#C9B79C" stroke-width="1.2" opacity={(w / 0.15).min(1.)} />).into() }).collect();
    fframes::svgr!(<g>{bild("australien-fat-fika.png", x0, y0, k.s * k.wh[0], k.s * k.wh[1], String::new())}{bild("australien-kaka-ensam.png", kx, ky, k.s * rw, k.s * rh, format!("rotate({v:.2} {hx:.1} {hy:.1})"))}{flingor}</g>)
}
/// blomman vajar mjukt från skaftets fot (main.rs: skevningen)
pub fn vajar(u: f64) -> f64 { 1.5 * mjuk(u / 0.5) * (TAU * u / 2.8).sin() }

/// näbbdjuret: börjar dyka och är nere (s efter att det fått liv), och Malin säger 37 när det ligger i hålet
const DYKER: f64 = 1.45; const NERE: f64 = 1.95;
pub const FRAMME: f64 = 2.75;
/// det lilla näbbdjuret i återblickens storlek
pub fn nabbdjuret() -> StoppFilm { StoppFilm::new(Stopp { djur: "nabbdjurliten", ..NABBDJURET }, None) }
/// storleken (riggens px → bildens), vattenlinjen på kroppen (riggens px), och varifrån och vart det simmar (fotens x i sakens ruta)
const NS: f64 = 0.40; const VATTENLINJE: f64 = 568.; const SIM: [f64; 2] = [1320., 930.];
/// näbbdjuret kommer upp ur vattnet, simmar bort mot hålet och dyker. Sedan kommer det fram ur mörkret i hålet med nosen utåt, och blundar när Malin har sagt att det bor här
pub fn i_halet<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = (t - liv, &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if u < 0. { return Svgr::empty(); }
    let [hx, hy, hr, vatten] = HAL; let fot = NABBDJUR_FOT; let mut p = vila(Djur::Nabbdjur, t); p.kring = fot;
    let docka = |x: f64, y: f64, s: f64, bl: f64, p: &kresa_stopp::paris::Pose, id: &str| fframes::svgr!(<g transform={format!("translate({x:.1} {y:.1}) scale({s:.4}) translate({} {})", -fot[0], -fot[1])}>{f.au_fri(bl, [-1., 12.], p, id, 0..7, 0., ctx)}</g>);
    if u < NERE {
        let upp = mjuk(u / 0.45) - mjuk((u - DYKER) / (NERE - DYKER)); let fram = mjuk((u - 0.3) / (DYKER - 0.2)); let [x, vy] = px(k, SIM[0] + (SIM[1] - SIM[0]) * fram, vatten + 5.);
        p.v.push(("svans", 7. * (TAU * 1.2 * u).sin())); p.hel = -14. * mjuk((u - DYKER) / 0.4);          // nosen först ner i vattnet
        let y = vy + (fot[1] - VATTENLINJE) * NS + 112. * (1. - upp);
        return fframes::svgr!(<g><clipPath id="au-vattenyta"><rect x="600" y="30" width="1284" height={vy - 30.} /></clipPath><g clip-path="url(#au-vattenyta)">{docka(x, y, NS, 1. - bump(u, 0.8, 0.22), &p, "sim")}</g>{ringar(t, x - 50., vy + 5., 60. + 90. * upp, 0.85 * upp.min(1.))}</g>);
    }
    let w = u - NERE - 0.15; if w < 0. { return Svgr::empty(); } let v = mjuk(w / 0.65); let ([cx, cy], r) = (px(k, hx, hy), hr * k.s);
    p.v.push(("huvud", 3.5 * bump(u, FRAMME + 0.15, 0.8)));
    let bl = (1. - bump(u, FRAMME - 0.2, 0.22)) * (1. - mjuk((u - FRAMME - R37 - 0.3) / 0.5));
    let x = cx - r + 24. + (fot[0] - NABBDJUR_NABB[0]) * NS + 58. * (1. - v); let y = cy + 30. + (fot[1] - NABBDJUR_NABB[1]) * NS + 12. * (1. - v);
    fframes::svgr!(<g><clipPath id="au-halet"><circle cx={cx} cy={cy} r={r - 3.} /></clipPath><g clip-path="url(#au-halet)"><g opacity={mjuk(w / 0.3)}>{docka(x, y, NS * (0.82 + 0.18 * v), bl, &p, "hal")}</g><circle cx={cx} cy={cy} r={r} fill="#3B231A" opacity={0.6 * (1. - v)} /></g></g>)
}
