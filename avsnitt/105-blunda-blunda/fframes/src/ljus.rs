//! Nattens ljus, räknat här i stället för i fframes PBR: materialen är olysta (Unlit) och färgen är three.js Lambert-formel,
//! ut = bild · (färg · irradians / π + eget ljus). Alla kort står rakt mot kameran och golven ligger, så himlens och solens ljus är ett tal
//! per bildruta; lyktans punktljus räknas i kortens hörnpunkter. Därför behövs ingen passad färgmatris.
use fframes::three_d::*;
use image::RgbaImage;
use std::f32::consts::PI;
use std::sync::Arc;

pub fn p(x: f64, y: f64, z: f64) -> Vec3 { vec3(x as f32, y as f32, z as f32) }
pub fn blanda(a: Vec3, b: Vec3, k: f64) -> Vec3 { a.lerp(b, k as f32) }

/// hemisfären (himmel, mark), solen (riktning) och lyktan (plats, räckvidd 1,15, avtagande 1,2); färgerna gånger styrkan
pub struct Ljus { pub himmel: Vec3, pub mark: Vec3, pub sol: Vec3, pub lykta: Vec3, pub lykta_pos: Vec3 }
const RACK: f32 = 1.15;
impl Ljus {
    fn jamnt(&self, n: Vec3) -> Vec3 { self.mark.lerp(self.himmel, 0.5 * n.y + 0.5) + self.sol * n.dot(vec3(-3., 2.2, 3.5).normalize()).max(0.) }
    fn punkt(&self, q: Vec3, n: Vec3) -> Vec3 {
        let v = self.lykta_pos - q; let d = v.length();
        if d >= RACK { return Vec3::ZERO; }
        self.lykta * (n.dot(v / d).max(0.) * (1. - (d / RACK).powi(4)).powi(2) / d.powf(1.2).max(0.01))
    }
}

/// en bild (beskuren till det som syns, som uppslag.js lad) med sin fot: [vänster, höger] 0–1 i de nedersta 5 %
#[derive(Clone)]
pub struct Bild { pub t: Arc<Texture>, pub w: f64, pub h: f64, pub fot: [f64; 2] }
impl Bild {
    pub fn bredd(&self, h: f64) -> f64 { h * self.w / self.h }
    fn ur(i: &RgbaImage, srgb: bool) -> Self {
        let (w, h) = i.dimensions(); let n = ((h as f64 * 0.05).round() as u32).max(2);
        let (mut a, mut b) = (w, 0);
        for y in h - n..h { for x in 0..w { if i.get_pixel(x, y)[3] > 128 { a = a.min(x); b = b.max(x); } } }
        Self { t: Arc::new(Texture::from_rgba8(w, h, i.as_raw(), srgb)), w: w as f64, h: h as f64, fot: if b > a { [a as f64 / w as f64, (b + 1) as f64 / w as f64] } else { [0., 1.] } }
    }
    pub fn hel(fil: &str) -> Self { Self::ur(&oppna(fil), true) }
    pub fn lad(fil: &str) -> Self {
        let i = oppna(fil); let (w, h) = i.dimensions();
        let (mut x0, mut y0, mut x1, mut y1) = (w, h, 0, 0);
        for (x, y, q) in i.enumerate_pixels() { if q[3] > 128 { x0 = x0.min(x); x1 = x1.max(x); y0 = y0.min(y); y1 = y1.max(y); } }
        let ut = RgbaImage::from_fn(x1 - x0 + 3, y1 - y0 + 3, |x, y| { let (sx, sy) = (x as i64 + x0 as i64 - 1, y as i64 + y0 as i64 - 1);
            if sx < 0 || sy < 0 || sx >= w as i64 || sy >= h as i64 { image::Rgba([0; 4]) } else { *i.get_pixel(sx as u32, sy as u32) } });
        Self::ur(&ut, true)
    }
}
pub fn oppna(fil: &str) -> RgbaImage { image::open(fil).unwrap_or_else(|e| panic!("{fil}: {e}")).to_rgba8() }

/// ett rutnät i XY-planet, mitten i origo: x- och y-linjerna i 0–1 (y uppifrån), uv ur (u, v)
pub fn nat(w: f64, h: f64, xs: &[f64], ys: &[f64], uv: impl Fn(f64, f64) -> [f64; 2]) -> Geometry {
    let (mut ps, mut us, mut ix) = (vec![], vec![], vec![]);
    for &y in ys { for &x in xs { ps.push(p((x - 0.5) * w, (0.5 - y) * h, 0.)); let [a, b] = uv(x, y); us.push(Vec2::new(a as f32, b as f32)); } }
    let n = xs.len() as u32;
    for j in 0..ys.len() as u32 - 1 { for i in 0..n - 1 { let a = j * n + i; ix.extend([a + n, a + n + 1, a + 1, a + n, a + 1, a]); } }
    let normaler = vec![Vec3::Z; ps.len()];
    Geometry::new(ps, normaler, us, ix)
}
pub fn delat(n: usize) -> Vec<f64> { (0..=n).map(|i| i as f64 / n as f64).collect() }
/// ett kort w × h delat i nx × ny rutor (så att lyktans ljus syns mjukt)
pub fn ruta(w: f64, h: f64, nx: usize, ny: usize) -> Geometry { nat(w, h, &delat(nx), &delat(ny), |u, v| [u, v]) }
/// 0–1–0–1 …: MirroredRepeatWrapping (fframes har bara repeat), med linjerna där bilden vänder
pub fn spegel(x: f64) -> f64 { let i = x.floor(); if i.rem_euclid(2.) == 0. { x - i } else { 1. - (x - i) } }
pub fn vandlinjer(rep: f64, off: f64) -> Vec<f64> { let mut v = vec![0.]; let mut k = off.floor() + 1.; while k < off + rep - 1e-9 { v.push((k - off) / rep); k += 1.; } v.push(1.); v }
/// ritordningen: fframes sorterar det genomskinliga efter geometrins mitt. En punkt som inget använder flyttar mitten dz mot kameran
pub fn ordna(mut g: Geometry, dz: f64) -> Geometry {
    let b = g.bounds(); let c = b.center();
    g.positions.push(vec3(c.x, c.y, if dz > 0. { b.max.z } else { b.min.z } + 2. * dz as f32)); g.normals.push(g.normals[0]); g.uvs.push(g.uvs[0]); g.update_bounds(); g
}

/// Hur ett kort ser ut: färgen, eget ljus (gånger bilden) och ett tillägg som inte bär bilden (kullarnas dis)
#[derive(Clone, Copy)]
pub struct Yta { pub farg: Vec3, pub eget: f32, pub dis: Vec3 }
impl Yta { pub fn ny(farg: Vec3) -> Self { Yta { farg, eget: 0., dis: Vec3::ZERO } } pub fn figur() -> Self { Yta { eget: 0.3, ..Yta::ny(Vec3::ONE) } } }

pub struct Lage { pub pos: Vec3, pub rot: f32, pub skala: [f32; 2] }
impl From<Vec3> for Lage { fn from(pos: Vec3) -> Self { Lage { pos, rot: 0., skala: [1., 1.] } } }

pub fn urklipp(t: &Arc<Texture>) -> Material { let mut m = Material::unlit(Rgb::WHITE).map(t.clone()).transparent(); m.depth_write = true; m }
pub fn nod(g: &Arc<Geometry>, m: Material, l: &Lage) -> Node { Node::mesh(g.clone(), m).with_position(l.pos).rotate_z(l.rot).scaled3(l.skala[0], l.skala[1], 1.) }
/// ett belyst kort (stående, normal +z, eller liggande, normal +y): färgen ur ljuset, lyktan per hörnpunkt när den når fram
pub fn belyst(lj: &Ljus, g: &Arc<Geometry>, mut m: Material, l: &Lage, y: Yta) -> Node {
    let n = g.normals[0];
    let bas = y.farg * lj.jamnt(n) / PI + Vec3::splat(y.eget);
    m.emissive = Rgb(y.dis);
    let (si, co) = l.rot.sin_cos();
    let v = |q: &Vec3| { let (a, b) = (q.x * l.skala[0], q.y * l.skala[1]); l.pos + vec3(a * co - b * si, a * si + b * co, q.z) };
    let nar = lj.lykta.max_element() > 1e-4 && { let b = g.bounds(); let (c, r) = (v(&b.center()), (b.max - b.min).length() / 2.); (c - lj.lykta_pos).length() < r + RACK };
    if !nar { m.color = Rgb(bas); return nod(g, m, l); }
    let mut g2 = (**g).clone();
    g2.colors = g.positions.iter().map(|q| (bas + y.farg * lj.punkt(v(q), n) / PI).extend(1.)).collect();
    nod(&Arc::new(g2), m, l)
}

/// ett sken: additivt kort med en rund toning (sken() i natten.js); kurva = [avstånd 0–1, styrka]
pub fn sken_bild(rgb: [u8; 3], a: f64, kurva: &[[f64; 2]]) -> Arc<Texture> {
    let i = RgbaImage::from_fn(256, 256, |x, y| {
        let r = (x as f64 + 0.5 - 128.).hypot(y as f64 + 0.5 - 128.) / 128.;
        let k = kurva.iter().rposition(|q| q[0] <= r).unwrap_or(0);
        let v = kurva.get(k + 1).map_or(kurva[k][1], |n| kurva[k][1] + (n[1] - kurva[k][1]) * (r - kurva[k][0]) / (n[0] - kurva[k][0]));
        image::Rgba([rgb[0], rgb[1], rgb[2], (255. * a * v).round().clamp(0., 255.) as u8]) });
    Arc::new(Texture::from_rgba8(256, 256, i.as_raw(), true))
}
pub const MJUKT: &[[f64; 2]] = &[[0., 1.], [0.3, 0.45], [0.65, 0.12], [1., 0.]];
pub const PRICK: &[[f64; 2]] = &[[0., 1.], [0.25, 0.75], [0.55, 0.15], [1., 0.]];
