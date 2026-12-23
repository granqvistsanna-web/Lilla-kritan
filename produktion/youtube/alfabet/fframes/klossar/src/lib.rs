//! Kritans ABC:s träklossar: abc-e/klossar.js i fframes. Scenens px som enheter (y uppåt i 3D), kameran 30°,
//! ljuset (Lambert, ambient 1,9 + sol 1,5) räknas här per hörnpunkt och materialen är olysta.
//! Texturerna är klossar.js egna, sparade med `node exportera.mjs <bokstav>`.
use fframes::three_d::*;
use fframes::{FFramesContext, Svgr};
use image::RgbaImage;
use std::f64::consts::PI;
use std::sync::Arc;

/// samma fält som K.rita i klossar.js. x, y = mitten i scenens px, z = mot kameran, s = sidan, r* = radianer, s* = tryck (1 = inget),
/// k = hur mycket av bokstaven som är ritad, form 0 = fyrkantigt märke, 1 = runt, tra 0 = platt märke, 1 = hel träkloss.
/// sz är klossens djup gånger sidan: bokstavsmärket ska ha `Klossar::sz(i, tra)` (klossar.js `djup`), annars är det en hel kloss djupt.
#[derive(Clone, Copy, Debug)]
pub struct Kloss { pub x: f64, pub y: f64, pub z: f64, pub s: f64, pub rx: f64, pub ry: f64, pub rz: f64, pub sx: f64, pub sy: f64, pub sz: f64,
    pub syns: bool, pub k: f64, pub form: f64, pub tra: f64 }
impl Default for Kloss {
    fn default() -> Self { Kloss { x: 0., y: 0., z: 0., s: 0., rx: 0., ry: 0., rz: 0., sx: 1., sy: 1., sz: 1., syns: true, k: 1., form: 1., tra: 0. } }
}
/// kameran tittar på (x, y) i scenens px; zoom 1 = hela bilden
#[derive(Clone, Copy, Debug)]
pub struct Kam { pub x: f64, pub y: f64, pub zoom: f64 }
impl Default for Kam { fn default() -> Self { Kam { x: 960., y: 540., zoom: 1. } } }

/// kamerans avstånd: 540 / tan 15°
const D: f64 = 2015.3074360871937;

/// klossens punkt (mått i sidor) → världen
fn varld(o: &Kloss, p: [f64; 3]) -> [f64; 3] {
    let q = vrid(o, [p[0] * o.s * o.sx, p[1] * o.s * o.sy, p[2] * o.s * o.sz]);
    [q[0] + o.x, q[1] - o.y, q[2] + o.z]
}
/// three.js Euler XYZ: Rx · Ry · Rz
fn vrid(o: &Kloss, [x, y, z]: [f64; 3]) -> [f64; 3] {
    let ((a, b), (c, d), (e, f)) = (o.rz.sin_cos(), o.ry.sin_cos(), o.rx.sin_cos());
    let (x, y) = (x * b - y * a, x * a + y * b);
    let (x, z) = (x * d + z * c, -x * c + z * d);
    [x, y * f - z * e, y * e + z * f]
}

/// punkten (u, v) på klossens framsida (−0,5 … 0,5, v uppåt) i bilden
pub fn skarm(kloss: &Kloss, kam: &Kam, u: f64, v: f64) -> [f64; 2] {
    let [x, y, z] = varld(kloss, [u, v, 0.5]);
    let f = kam.zoom * D / (D - z);
    [960. + (x - kam.x) * f, 540. - (y + kam.y) * f]
}

/// ett hörn i en sidas rutnät: läget och normalen i klossens mått, uv
struct Horn { p: [f64; 3], n: [f64; 3], uv: Vec2 }

/// en sida av den rundade kuben, i three.js ordning (+x, −x, +y, −y, +z, −z) och med dess uv
fn sida(j: usize, r: f64) -> (Vec<Horn>, Vec<u32>) {
    let n = if r > 0. { 24 } else { 1 };
    // [axel för u, riktning], [axel för v (nedåt i bilden), riktning], [axel för normalen, sida]
    let [(a, da), (b, db), (c, dc)] = [[(2, -1.), (1, -1.), (0, 1.)], [(2, 1.), (1, -1.), (0, -1.)], [(0, 1.), (2, 1.), (1, 1.)],
        [(0, 1.), (2, -1.), (1, -1.)], [(0, 1.), (1, -1.), (2, 1.)], [(0, -1.), (1, -1.), (2, -1.)]][j];
    let (mut horn, mut ix) = (vec![], vec![]);
    for iy in 0..=n { for i in 0..=n {
        let (u, v) = (i as f64 / n as f64, iy as f64 / n as f64);
        let mut p = [0.; 3]; p[a] = (u - 0.5) * da; p[b] = (v - 0.5) * db; p[c] = 0.5 * dc;
        let mut nor = [0.; 3]; nor[c] = dc;
        if r > 0. {
            let h = 0.5 - r;
            let inre = p.map(|q: f64| q.clamp(-h, h));
            let d = [p[0] - inre[0], p[1] - inre[1], p[2] - inre[2]];
            let l = d.iter().map(|q| q * q).sum::<f64>().sqrt();
            nor = d.map(|q| q / l);
            p = [0, 1, 2].map(|i| nor[i] * r + inre[i]);
        }
        horn.push(Horn { p, n: nor, uv: Vec2::new(u as f32, v as f32) });
    } }
    let m = n as u32 + 1;
    for y in 0..n as u32 { for x in 0..n as u32 { let q = y * m + x; ix.extend([q, q + m, q + 1, q + m, q + m + 1, q + 1]); } }
    (horn, ix)
}

struct Del {
    rund: f64, djup: f64, klister: bool,
    /// sidornas texturer (framsidan None när den byggs av lagren nedan)
    sidor: [Option<Arc<Texture>>; 6],
    bas: Option<RgbaImage>, fyrkant: Option<RgbaImage>, tra: Option<RgbaImage>,
    bokstav: Vec<RgbaImage>,
    /// framsidan utan något som ändras (bildklossarna)
    fast: Option<Arc<Texture>>,
}

/// canvas drawImage med globalAlpha (rak alfa)
fn over(mal: &mut RgbaImage, lager: &RgbaImage, alfa: f64) {
    for (m, l) in mal.pixels_mut().zip(lager.pixels()) {
        let a = l[3] as f32 / 255. * alfa as f32;
        if a <= 0. { continue; }
        let b = m[3] as f32 / 255. * (1. - a);
        let ut = a + b;
        for i in 0..3 { m[i] = ((l[i] as f32 * a + m[i] as f32 * b) / ut + 0.5) as u8; }
        m[3] = (ut * 255. + 0.5) as u8;
    }
}
fn textur(i: &RgbaImage) -> Arc<Texture> { Arc::new(Texture::from_rgba8(i.width(), i.height(), i.as_raw(), true)) }

impl Del {
    fn framsida(&self, o: &Kloss, tr: f64) -> Arc<Texture> {
        if let Some(t) = &self.fast { return t.clone(); }
        let bas = self.bas.as_ref().expect("framsida");
        let mut c = RgbaImage::new(bas.width(), bas.height());
        if let (Some(t), true) = (&self.tra, tr > 0.) { over(&mut c, t, tr); }
        if let (Some(f), true) = (&self.fyrkant, o.form < 1.) { over(&mut c, f, 1. - o.form); }
        over(&mut c, bas, if self.fyrkant.is_some() { o.form.clamp(0., 1.) } else { 1. });
        if let Some(n) = self.bokstav.len().checked_sub(1) { over(&mut c, &self.bokstav[(o.k.clamp(0., 1.) * n as f64).round() as usize], 1.); }
        textur(&c)
    }
}

pub struct Klossar { delar: Vec<Del>, renderer: Renderer }

#[derive(serde::Deserialize)]
struct Def { steg: usize, klossar: Vec<DefKloss> }
#[derive(serde::Deserialize)]
struct DefKloss { rund: f64, djup: f64, klister: bool, fram: bool, bokstav: bool }

impl Klossar {
    /// läser en exporterad mapp (ut/<bokstav>)
    pub fn ny(mapp: &str) -> Self {
        let las = |n: String| { let f = format!("{mapp}/{n}.png"); image::open(&f).unwrap_or_else(|e| panic!("{f}: {e}")).to_rgba8() };
        let def: Def = serde_json::from_str(&std::fs::read_to_string(format!("{mapp}/def.json")).unwrap_or_else(|e| panic!("{mapp}/def.json: {e}"))).expect("def.json");
        let delar = def.klossar.iter().enumerate().map(|(i, d)| {
            let sidor = std::array::from_fn(|j| (!(j == 4 && d.fram)).then(|| textur(&las(format!("k{i}-s{j}")))));
            let bas = d.fram.then(|| las(format!("k{i}-bas")));
            let fast = bas.as_ref().filter(|_| !d.klister && !d.bokstav).map(textur);
            Del { rund: d.rund, djup: d.djup, klister: d.klister, sidor, bas, fast,
                fyrkant: d.klister.then(|| las(format!("k{i}-fyrkant"))), tra: d.klister.then(|| las(format!("k{i}-tra"))),
                bokstav: if d.bokstav { (0..=def.steg).map(|s| las(format!("k{i}-b{s}"))).collect() } else { vec![] } }
        }).collect();
        Klossar { delar, renderer: Renderer::new(1920, 1080).tone_mapping(ToneMapping::Linear) }
    }

    /// djupet (Kloss::sz) för kloss i: 1 för en vanlig kloss, djup → 1 med tra för ett märke
    pub fn sz(&self, i: usize, tra: f64) -> f64 { let d = &self.delar[i]; if d.klister { d.djup + (1. - d.djup) * tra } else { d.djup } }

    /// 3D-bilden, 1920 × 1080 med genomskinlig botten. klossar[i] är kloss i i definitionen.
    pub fn bild(&self, klossar: &[Kloss], kam: &Kam) -> (Scene, Camera) {
        // three.js färger: hex är sRGB, ljuset räknas linjärt; Lambert delar med π
        let lin = |c: f64| ((c / 255. + 0.055) / 1.055).powf(2.4);
        let sol = [1., lin(244.), lin(230.)].map(|c| c * 1.5 / PI);
        let l = { let v: [f64; 3] = [-0.5, 0.9, 1.]; let n = v.iter().map(|q| q * q).sum::<f64>().sqrt(); v.map(|q| q / n) };
        let mut scen = Scene::new().background(Background::Transparent);
        for (d, o) in self.delar.iter().zip(klossar) {
            if !o.syns || o.s * o.sx * o.sy * o.sz == 0. { continue; }
            let tr = if d.klister { o.tra.clamp(0., 1.) } else { 0. };
            for j in 0..6 {
                if d.klister && j != 4 && tr <= 1e-3 { continue; }
                let (horn, ix) = sida(j, d.rund);
                let (mut ps, mut ns, mut us, mut cs) = (vec![], vec![], vec![], vec![]);
                for h in &horn {
                    let n = vrid(o, [h.n[0] / o.sx, h.n[1] / o.sy, h.n[2] / o.sz]);
                    let ndl = ((n[0] * l[0] + n[1] * l[1] + n[2] * l[2]) / (n[0] * n[0] + n[1] * n[1] + n[2] * n[2]).sqrt()).max(0.);
                    let [r, g, b] = sol.map(|c| (1.9 / PI + c * ndl) as f32);
                    let p = varld(o, h.p);
                    ps.push(vec3(p[0] as f32, p[1] as f32, p[2] as f32));
                    ns.push(Vec3::Z); us.push(h.uv); cs.push(Vec3::new(r, g, b).extend(1.));
                }
                let mut geo = Geometry::new(ps, ns, us, ix);
                geo.colors = cs;
                let fram = j == 4 && d.sidor[4].is_none();
                let mut m = Material::unlit(Rgb::WHITE).map(if fram { d.framsida(o, tr) } else { d.sidor[j].clone().unwrap() });
                // märket är genomskinligt runt om, och träet tonar fram med tra. Utan djupskrivning: annars kastar vendor-lapp 1
                // bildpunkter med alfa under 0,5 (märkets skugga, det halvt framtonade träet). Klossens synliga sidor överlappar inte.
                if d.klister && (j == 4 || tr < 1.) {
                    m = m.transparent().opacity(if j == 4 { 1. } else { tr as f32 });
                    m.depth_write = false;
                }
                scen.add(Node::mesh(geo, m).shadows(false, false));
            }
        }
        let fov = 2. * ((PI / 12.).tan() / kam.zoom).atan().to_degrees();
        let (x, y) = (kam.x as f32, -kam.y as f32);
        (scen, Camera::perspective(fov as f32).at(x, y, D as f32).look_at(vec3(x, y, 0.)).clip(10., 8000.))
    }

    pub fn renderer(&self) -> &Renderer { &self.renderer }

    pub fn rita<'a>(&self, _ctx: &FFramesContext<'a, '_>, klossar: &[Kloss], kam: &Kam) -> Svgr<'a> {
        let (scen, cam) = self.bild(klossar, kam);
        let bild = self.renderer.render(&scen, &cam);
        fframes::svgr!(<image href={bild.href()} x="0" y="0" width="1920" height="1080" />)
    }
}

// videon ritar på flera trådar
const _: fn() = || { fn s<T: Send + Sync>() {} s::<Klossar>(); };
