//! Londons saker (134, PLATS=london): fisk och pommes som ångar, rosen som slår ut blad för blad, och telefonkiosken där den lilla pelikanen kikar ut genom rutorna.
//! Repliker: avsnitt/134-bussen-till-london/rost-3-fika.txt. Längderna: ../../stopp/src/london_rader.rs. Bilderna: ../../stopp/klipp-london.py.
use crate::{bump, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{gulkrita, london::{blinkar, vila, Djur, PASE_VILA, PELIKANEN}, london_matt::*, london_rader::*, Stopp, StoppFilm};
use std::f64::consts::TAU;

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
/// 30b "I London heter det fish and chips!": så långt efter 30 (nallens ah ligger emellan)
pub const ENGELSKA: f64 = 0.9;
/// s in i 30b när hon säger fish och chips, mätt i röstfilen
const ORDEN: [f64; 2] = [1.2, 1.66];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "london-fisk-pommes-fika.png", kontur: include_str!("../data/form-london-fisk-kontur.json"), wh: FISK_WH, s: 1040. / FISK_WH[0], mitt: [1236., 495.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [580., 420.], linje: "hsl(28 58% 22%)", rit: 7.0, vanta: [430., -300.], liv: Liv::Fisk, fraga: R29, namn: R30 + ENGELSKA + R30B, fakta: R31 },
    Sak { bild: "london-ros-fika.png", kontur: include_str!("../data/form-london-ros-kontur.json"), wh: ROS_WH, s: 780. / ROS_WH[1], mitt: [1230., 495.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [580., 420.], linje: "hsl(352 60% 26%)", rit: 6.6, vanta: [420., -260.], liv: Liv::Ros, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "london-telefon-fika.png", kontur: include_str!("../data/form-london-telefon-kontur.json"), wh: TELEFON_WH, s: 740. / TELEFON_WH[1], mitt: [1240., 492.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [590., 420.], linje: "hsl(352 60% 24%)", rit: 5.8, vanta: [420., -380.], liv: Liv::Telefon, fraga: R35, namn: R36, fakta: R37 },
];
/// en bild mätt i sakens ruta: mitten, höjden
fn del_<'a>(b: (&'static str, f64), k: &Sak, m: [f64; 2], h: f64, vrid: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (x, y, h) = (k.mitt[0] + k.s * (m[0] - k.wh[0] / 2.), k.mitt[1] + k.s * (m[1] - k.wh[1] / 2.), h * k.s); let w = h * b.1;
    ctx.get_image(b.0).map(|im| fframes::svgr!(<image href={im.href()} transform={format!("translate({x:.1} {y:.1}) rotate({vrid:.2})")} x={-w / 2.} y={-h / 2.} width={w} height={h} preserveAspectRatio="none" />)).into()
}
/// på fish lyser fisken till med gul kritkontur och växer lite, på chips pommesen (Sanna 29/12: "kalla det fish and chips också"). Formerna: konturen och `pommes` i form-london-fisk-kontur.json
fn fish_and_chips<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    static FORM: std::sync::OnceLock<[String; 2]> = std::sync::OnceLock::new();
    let form = FORM.get_or_init(|| { let j: serde_json::Value = serde_json::from_str(include_str!("../data/form-london-fisk-kontur.json")).expect("fisken"); ["d", "pommes"].map(|n| j[n].as_str().expect("formen").to_string()) });
    let k = &SAKER[0]; let t0 = liv - 0.3 - R30B; let [w, h] = k.wh;
    let v: Vec<Svgr<'a>> = [(0, "fish", [500., 300.], [105., 11., 810., 543.]), (1, "chips", [975., 365.], [654., 130., 641., 472.])].into_iter().map(|(i, id, m, ruta): (usize, &str, [f64; 2], [f64; 4])| {
        let u = t - t0 - ORDEN[i]; if !(0. ..2.8).contains(&u) { return Svgr::empty(); } let s = 1. + 0.06 * bump(u, 0., 0.5); let d = form[i].clone();
        fframes::svgr!(<g transform={format!("translate({} {}) scale({}) translate({} {}) scale({s:.4}) translate({} {})", k.mitt[0] - k.s * w / 2., k.mitt[1] - k.s * h / 2., k.s, m[0], m[1], -m[0], -m[1])}>
            {gulkrita::kontur(id, vec![fframes::svgr!(<path d={d.clone()} fill="#000000" />)], u, 15. / k.s, m, ruta)}
            <clipPath id={format!("{id}-form")}><path d={d} /></clipPath><g clip-path={format!("url(#{id}-form)")}>{ctx.get_image(k.bild).map(|im| fframes::svgr!(<image href={im.href()} width={w} height={h} preserveAspectRatio="none" />))}</g></g>)
    }).collect();
    fframes::svgr!(<g>{v}</g>)
}
/// ångan från den varma pommesen: tre mjuka slingor som stiger och tonar bort
pub fn anga<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return fish_and_chips(t, liv, ctx); } let k = &SAKER[0]; let (x0, y0) = (k.mitt[0] + 0.24 * k.s * k.wh[0], k.mitt[1] - 0.36 * k.s * k.wh[1]);
    let v: Vec<Svgr<'a>> = [(-105., 0.), (0., 0.38), (100., 0.7)].iter().map(|&(dx, f)| { let w = (u / 2.6 + f).fract(); let (x, y) = (x0 + dx + 9. * (TAU * (u / 2.4 + f)).sin(), y0 - 120. * w);
        fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q-24 -26 0 -52 t0 -52")} fill="none" stroke="#FFFFFF" stroke-width={14. + 7. * w} stroke-linecap="round" opacity={0.66 * mjuk(u / 0.6) * mjuk(w / 0.25) * (1. - mjuk((w - 0.45) / 0.55))} />) }).collect();
    fframes::svgr!(<g>{fish_and_chips(t, liv, ctx)}{v}</g>)
}
/// rosen slår ut: samma lager som den färdiga teckningen är gjord av (stjälken med bladen, som står stilla, yttre blad, mellersta, hjärtat), och de röda växer mjukt var för sig, de yttersta mest. Vid u = 0 är den exakt som bilden, så inget byts.
/// ROS_LAGER: mitt x, y och höjd i sakens ruta när den är utslagen, och hur stort lagret är i teckningen (../../stopp/klipp-london.py)
pub fn slar_ut<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u < 0. { return Svgr::empty(); } let k = &SAKER[1];
    let lager: Vec<Svgr<'a>> = [ROS_STJALK, ROS_2, ROS_3, ROS_4].iter().zip(ROS_LAGER).enumerate().map(|(i, (b, [x, y, h, s0]))| { let v = mjuk((u - 0.05 - 0.22 * (3 - i) as f64) / 1.7); let andas = 1. + if i == 0 { 0. } else { 0.012 } * (TAU * u / 3.4 - 0.5 * i as f64).sin() * mjuk((u - 1.6) / 0.8);
        del_(*b, k, [x, y], h * (s0 + (1. - s0) * v) * andas, [0., -5., 6., -9.][i] * v, ctx) }).collect();
    fframes::svgr!(<g>{lager}</g>)
}
/// Malin säger 37 när pelikanen syns helt genom rutorna
pub const FRAMME: f64 = 1.25;
/// den lilla pelikanen i återblickens storlek
pub fn pelikanen() -> StoppFilm { StoppFilm::new(Stopp { djur: "pelikanliten", ..PELIKANEN }, None) }
/// pelikanen inne i kiosken: den sträcker på sig bakom den nedre röda delen tills den syns genom rutorna, tittar åt sidan och nickar. Glasets blå ligger bakom och blir lite mörkare, så att den vita fågeln syns, spröjsen och den röda ramen framför.
/// TELEFON_RUTA: glasytan i sakens ruta (x0, y0, x1, y1)
pub fn i_kiosken<'a>(f: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let (u, k) = (t - liv, &SAKER[2]); let Some(f) = f else { return Svgr::empty() }; if u < 0. { return Svgr::empty(); }
    let px = |x: f64, y: f64| [k.mitt[0] + k.s * (x - k.wh[0] / 2.), k.mitt[1] + k.s * (y - k.wh[1] / 2.)]; let [x0, y0, x1, y1] = TELEFON_RUTA; let (a, b) = (px(x0, y0), px(x1, y1));
    let v = mjuk((u - 0.15) / 1.1); let s = PEL_S; let mut p = vila(Djur::Pelikan, t); p.kring = PELIKAN_FOT;
    p.v.push(("huvud", 5. * bump(u, 1.15, 0.5) - 7. * (mjuk((u - 1.9) / 0.35) - mjuk((u - 2.5) / 0.35)) )); p.glid.push(("pase-skala", PASE_VILA));
    let bl = blinkar(t);
    let (x, y) = ((a[0] + b[0]) / 2. + PEL_X, b[1] + PEL_NER + 300. * (1. - v));
    fframes::svgr!(<g><clipPath id="kioskglas"><rect x={a[0] - 4.} y={a[1] - 4.} width={b[0] - a[0] + 8.} height={b[1] - a[1] + 8.} /></clipPath><rect x={a[0] - 4.} y={a[1] - 4.} width={b[0] - a[0] + 8.} height={b[1] - a[1] + 8.} fill={GLAS_F} /><rect x={a[0] - 4.} y={a[1] - 4.} width={b[0] - a[0] + 8.} height={b[1] - a[1] + 8.} fill="#7FB6DA" opacity={mjuk(u / 0.7)} />
        <g clip-path="url(#kioskglas)"><g transform={format!("translate({x:.1} {y:.1}) scale({s}) translate({} {})", -PELIKAN_FOT[0], -PELIKAN_FOT[1])}>{f.lo_fri(bl, [-1., 12.], &p, Svgr::empty(), "fika", ctx)}</g></g>
        {del_(("london-telefon-ram.png", k.wh[0] / k.wh[1]), k, [k.wh[0] / 2., k.wh[1] / 2.], k.wh[1], 0., ctx)}</g>)
}
/// pelikanens storlek i kiosken, och var fötterna är: från glasets mitt och nederkant (px i bild)
const PEL_S: f64 = 0.38; const PEL_X: f64 = 34.; const PEL_NER: f64 = 14.;
