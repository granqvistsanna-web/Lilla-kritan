//! Lammet på fyra ben (093 djuren.js djuret(), bara det 105 använder): delarna ur assets/rekvisita/lamm-fyra ritas som en SVG per bildruta.
use crate::ljus::p;
use fframes::three_d::*;
use fframes::{FFramesContext, Svgr, svgr};
use kritan::rigg::mjuk;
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
pub struct Satt { pub x: f64, pub z: f64, pub k: f64, pub huvud: f64, pub oron: [f64; 2], pub svans: f64, pub blund: f64, pub gap: f64, pub andas: f64, pub luta: f64 }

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

/// en form som glider mellan en fylld ellips [cx, cy, rx, ry] (k 0) och en båge längs ellipsen b från a° till c° (k 1), utan byte och utan toning:
/// munnen som öppnas. Ritas med fyllning och en linje som växer till bågens bredd.
pub fn form_d(e: [f64; 4], b: [f64; 4], [a, c]: [f64; 2], k: f64) -> String {
    const N: usize = 24;
    let q = |i: usize, s: f64| { let u = i as f64 / N as f64; let (w, v) = (PI * u, (a + (c - a) * u).to_radians());
        let l = |x: f64, y: f64| x + (y - x) * k; format!("{:.2} {:.2}", l(e[0] - e[2] * w.cos(), b[0] + b[2] * v.cos()), l(e[1] - s * e[3] * w.sin(), b[1] + b[3] * v.sin())) };
    format!("M{}Z", (0..=N).map(|i| q(i, 1.)).chain((0..=N).rev().map(|i| q(i, -1.))).collect::<Vec<_>>().join("L"))
}
/// ett öga som sluts, k 0–1: det trycks mjukt ihop från båda hållen till en tunn lins och böjs först sist till bågen. Ett lock som sänks uppifrån
/// skar ögat rakt av och såg surt ut halvvägs (Sanna 2026-12-22 "Soften the eyes"). Glansen [dx, dy, r] krymper, linjen växer till bredden w.
pub fn oga<'a>(e: [f64; 4], b: [f64; 4], [a, c]: [f64; 2], k: f64, w: f64, farg: &'a str, [gx, gy, gr]: [f64; 3]) -> Svgr<'a> {
    const N: usize = 24;
    let r = gr * (1. - k / 0.6).max(0.); let bojs = mjuk((k - 0.6) / 0.4);
    let mitt = { let m = ((a + c) / 2.).to_radians().sin(); b[1] + b[3] * (a.to_radians().sin() + m) / 2. };   // bågens mitt i höjdled: dit sjunker linsen
    let q = |i: usize, s: f64| { let u = i as f64 / N as f64; let (w, v) = (PI * u, (a + (c - a) * u).to_radians()); let l = |x: f64, y: f64, k: f64| x + (y - x) * k;
        format!("{:.2} {:.2}", l(e[0] - e[2] * w.cos(), b[0] + b[2] * v.cos(), k), l(l(e[1], mitt, k), b[1] + b[3] * v.sin(), bojs) - s * e[3] * (1. - k) * w.sin()) };
    let d = format!("M{}Z", (0..=N).map(|i| q(i, 1.)).chain((0..=N).rev().map(|i| q(i, -1.))).collect::<Vec<_>>().join("L"));
    svgr!(<g><path d={d} fill={farg} stroke={farg} stroke-width={w * k} stroke-linecap="round" stroke-linejoin="round" />
        <circle cx={e[0] + gx} cy={e[1] + gy * (1. - k) + (mitt - e[1]) * k} r={r} fill="#fff" /></g>)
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
        let ogon: Vec<Svgr<'a>> = OGA.iter().map(|&[x, y, r]| oga([x, y, r, r * 1.15], [x, y, r * 1.1, r * 0.8], [165., 15.], a.blund, (r * 0.42).max(5.), "#2a1d1a", [-0.35 * r, -0.4 * r, 0.35 * r])).collect();
        let [mx, my, mw] = MUN;
        let mk = mjuk(a.gap / 0.5);
        let mun = svgr!(<path d={form_d([mx, my + 4., mw * (0.24 + 0.16 * a.gap), mw * (0.08 + 0.46 * a.gap)], [mx, my, mw / 2., mw * 0.35], [160., 20.], 1. - mk)} fill="#5A2E24" fill-opacity={mk} stroke="#4A2A1E" stroke-width={6. - mk} stroke-linecap="round" stroke-linejoin="round" />);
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
