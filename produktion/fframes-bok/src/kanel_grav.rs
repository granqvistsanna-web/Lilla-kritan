//! Kaninen gräver i sandlådan med den röda spaden (109 rad 25s–33, 115 onsdagen): rörelsen, spadens plats i tassen, sandkornen och
//! ritningen. Flyttat hit ur 109:s kanin.rs och kaninen.rs 2026-12-24; 109:s test jämför varje bildruta med JS.
//! Bilderna: kanel-{ear-l,ear-r,tail,leg-l,leg-r,arm-l,arm-r,body-tom,mage,nos}.png (premium/cut-tunn) och spade-rod-tunn.png.
use crate::rigg::{Ansikte, Pose, Rigg, mix, mjuk, puls};
use fframes::{FFramesContext, Svgr};

fn e(x: f64, a: f64, b: f64) -> f64 { mjuk((x - a) / (b - a)) }
/// c 0–1 i taget (1,3 s): bladet nere i högen, lyfter och kastar, sandkornen flyger. Ger figuren, spaden [handens höjd, vinkel] och kornens tid
/// (av utanför 0–1). k 0–1 hur mycket den gräver (0 = spaden står i sanden)
pub fn grav(r: &Rigg, c: f64, u: &str, k: f64) -> ((Ansikte, Pose), [f64; 2], f64) {
    let a = e(c, 0.35, 0.55) * (1. - e(c, 0.7, 1.)) * k;
    let p = Pose { strack: -0.04 - 0.02 * puls(c, 0., 0.3) * k + 0.015 * a, ..r.blanda_pose(&r.pose0(), &r.pose("huka"), 0.5) };
    ((r.uttryck(u), p), [mix(-24., 2., a), mix(-8., -28., a)], if k > 0.5 { (c - 0.5) / 0.4 } else { -1. })
}
/// spaden i höger tass på höjden h, vriden rot: figuren med armen där och spadens transform
pub fn spade(r: &Rigg, f: &Ansikte, p: &Pose, h: f64, rot: f64) -> (Ansikte, Pose, String) {
    let (f, p) = r.satt(f, p, 1, h, 1.);
    let [x, y] = r.tass(1, h);
    (f, p, format!("translate({} {}) rotate({rot}) scale(0.36) translate(-512 -150)", x + 6., y + 4.))
}
/// sandkornen när kaninen kastar (kornL), från punkten bredvid bladet: [x, y, r, täckning]
pub fn korn(k: f64, [x, y]: [f64; 2]) -> Vec<[f64; 4]> {
    if k <= 0. || k >= 1. { return vec![]; }
    (0..9).map(|i| { let i = i as f64; let (a, r) = (-0.3 - i * 0.28, 95. * (0.5 + ((i * 0.618) % 1.) * 0.7) * (0.35 + 0.65 * k));
        [x + a.cos() * r * 1.3, y + a.sin() * r + 120. * k * k, 7. + (i % 3.) * 3., 1. - k * k * k] }).collect()
}
/// Det som ligger inne i figurens <g> (riggens 1024-ruta, fötterna på y 947): skuggan, kaninen och spaden (`spade` = dess transform, None = ingen).
pub fn rita<'a>(ctx: &FFramesContext<'a, '_>, f: &Ansikte, p: &Pose, spade: Option<&str>) -> Svgr<'a> {
    let spaden = match spade.zip(ctx.get_image("spade-rod-tunn.png")) {
        Some((tr, im)) => fframes::svgr!(<image href={im.href()} width="1024" height="1024" transform={tr.to_string()} />),
        None => Svgr::empty(),
    };
    crate::kanel::rita_naken(ctx, f, p, "kanin-", spaden)
}
