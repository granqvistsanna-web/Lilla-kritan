//! Lammet på fyra ben (093 djuren.js djuret(), bara det 105 använder): delarna ur assets/rekvisita/lamm-fyra ritas som en SVG per bildruta.
use crate::ljus::p;
use fframes::three_d::*;
use fframes::{FFramesContext, Svgr, svgr};
use std::f64::consts::PI;

pub const W: f64 = 1304.;
pub const H: f64 = 1144.;
const OX: f64 = 140.;
const OY: f64 = 60.;
pub const HOJD: f64 = 0.36;
const S: f64 = HOJD / 780.;
/// vridpunkterna (lamm-rigg.json)
const HUVUD: [f64; 2] = [342., 396.];
const ORA: [(&str, [f64; 2]); 2] = [("ora-1", [250., 318.]), ("ora-2", [438., 320.])];
const BEN: [(&str, f64); 4] = [("ben-1", 688.), ("ben-3", 370.), ("ben-2", 798.), ("ben-4", 500.)];
const SVANS: [f64; 2] = [853., 352.];
const OGA: [[f64; 3]; 2] = [[288., 400., 13.], [388., 400., 13.]];
const MUN: [f64; 3] = [338., 505., 30.];

/// k: 0 står, 1 ligger · gap: gäspningen · oron, svans, huvud, luta i grader
#[derive(Clone, Copy, Default)]
pub struct Satt { pub x: f64, pub z: f64, pub k: f64, pub huvud: f64, pub oron: [f64; 2], pub svans: f64, pub blund: bool, pub gap: f64, pub andas: f64, pub luta: f64 }

/// mark: hovarnas underkant, kb: kroppens underkant (mätta i bilderna)
pub struct Lamm { pub mark: f64, kb: f64 }
/// 2D-matriser som canvas: M = A · B
fn mul(a: [f64; 6], b: [f64; 6]) -> [f64; 6] {
    [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]]
}
fn flytt(x: f64, y: f64) -> [f64; 6] { [1., 0., 0., 1., x, y] }
fn skala(x: f64, y: f64) -> [f64; 6] { [x, 0., 0., y, 0., 0.] }
fn vrid([x, y]: [f64; 2], grader: f64) -> [f64; 6] { let (s, c) = grader.to_radians().sin_cos(); mul(mul(flytt(x, y), [c, s, -s, c, 0., 0.]), flytt(-x, -y)) }
fn tr(m: [f64; 6]) -> String { format!("matrix({:.5} {:.5} {:.5} {:.5} {:.3} {:.3})", m[0], m[1], m[2], m[3], m[4], m[5]) }
/// en ellipsbåge från a° till b° (medurs i bild)
pub fn bage_d(cx: f64, cy: f64, rx: f64, ry: f64, a: f64, b: f64) -> String {
    let q = |v: f64| { let v = v * PI / 180.; (cx + rx * v.cos(), cy + ry * v.sin()) };
    let ((x0, y0), (x1, y1)) = (q(a), q(b)); format!("M{x0:.2} {y0:.2} A{rx} {ry} 0 0 1 {x1:.2} {y1:.2}")
}

impl Lamm {
    pub fn ny(media: &str) -> Self {
        let botten = |n: &str| { let i = crate::ljus::oppna(&format!("{media}/lamm-{n}.png")); (0..i.height()).rev().find(|&y| (0..i.width()).any(|x| i.get_pixel(x, y)[3] > 20)).unwrap_or(0) as f64 + 1. };
        Lamm { mark: BEN.iter().map(|b| botten(b.0)).fold(0., f64::max), kb: botten("body") }
    }
    /// kortets mitt i förhållande till hovarna
    pub fn mitt(&self) -> [f64; 2] { [(W / 2. - OX - 500.) * S, (self.mark + OY - H / 2.) * S] }
    pub fn matt() -> [f64; 2] { [W * S, H * S] }
    fn kropp(&self, a: &Satt) -> [f64; 6] {
        let d = (self.mark - self.kb - 3.) * a.k;
        mul(mul(mul(mul(flytt(0., d), vrid([512., self.kb], a.luta)), flytt(512., self.kb)), skala(1. + 0.4 * a.andas, 1. + a.andas)), flytt(-512., -self.kb))
    }
    fn huvud(&self, a: &Satt) -> [f64; 6] { mul(self.kropp(a), vrid(HUVUD, -7. * a.k + a.huvud)) }
    /// en punkt på huvudet → världen
    pub fn punkt(&self, a: &Satt, [x, y]: [f64; 2], sida: f64) -> Vec3 {
        let m = self.huvud(a); let (px, py) = (m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]);
        p(a.x + (px - 500.) * S, sida + (self.mark - py) * S, a.z + 0.02)
    }
    pub fn rita<'a>(&self, ctx: &FFramesContext<'a, '_>, a: &Satt) -> Svgr<'a> {
        let bild = |n: &str| match ctx.get_image(&format!("lamm-{n}.png")) { Some(im) => svgr!(<image href={im.href()} width="1024" height="1024" />), None => Svgr::empty() };
        let (kropp, k, mage) = (self.kropp(a), a.k, self.kb - 46.);
        let d = (self.mark - self.kb - 3.) * k;
        let ben: Vec<Svgr<'a>> = BEN.iter().map(|&(n, px)| {
            let m = mul(mul(mul(mul(flytt(0., d), vrid([px, mage], 90. * k)), flytt(0., mage)), skala(1., 1. - 0.5 * k)), flytt(0., -mage));
            svgr!(<g transform={tr(m)}>{bild(n)}</g>) }).collect();
        let oron: Vec<Svgr<'a>> = ORA.iter().enumerate().map(|(i, &(n, v))| { let s = if i == 1 { 1. } else { -1. }; svgr!(<g transform={tr(vrid(v, a.oron[i] * s + s * 5. * k))}>{bild(n)}</g>) }).collect();
        let ogon: Vec<Svgr<'a>> = OGA.iter().map(|&[x, y, r]| if a.blund {
            svgr!(<path d={bage_d(x, y, r * 1.1, r * 0.8, 15., 165.)} fill="none" stroke="#2a1d1a" stroke-width={(r * 0.42).max(5.)} stroke-linecap="round" />)
        } else { svgr!(<g><ellipse cx={x} cy={y} rx={r} ry={r * 1.15} fill="#2a1d1a" /><circle cx={x - 0.35 * r} cy={y - 0.4 * r} r={0.35 * r} fill="#fff" /></g>) }).collect();
        let [mx, my, mw] = MUN;
        let mun = if a.gap > 0.05 { svgr!(<ellipse cx={mx} cy={my + 4.} rx={mw * (0.24 + 0.16 * a.gap)} ry={mw * (0.08 + 0.46 * a.gap)} fill="#5A2E24" stroke="#4A2A1E" stroke-width="5" />) }
            else { svgr!(<path d={bage_d(mx, my, mw / 2., mw * 0.35, 20., 160.)} fill="none" stroke="#4A2A1E" stroke-width="6" stroke-linecap="round" />) };
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("{} {} {W} {H}", -OX, -OY)} width={W} height={H}>
            <defs><clipPath id="marken"><rect x={-OX} y={-OY} width={W} height={self.mark + 2. + OY} /></clipPath></defs>
            <g transform={tr(mul(kropp, vrid(SVANS, a.svans)))}>{bild("svans")}</g>
            <g clip-path="url(#marken)">{ben}</g>
            <g transform={tr(self.huvud(a))}>{bild("huvud-kant")}</g>
            <g transform={tr(kropp)}>{bild("body")}</g>
            <g transform={tr(self.huvud(a))}>{oron}{bild("huvud")}{ogon}{mun}</g>
        </svg>)
    }
}
