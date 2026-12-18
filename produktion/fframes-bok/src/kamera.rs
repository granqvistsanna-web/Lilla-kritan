//! Bokens kamera: vyerna i uppslag.js kamera() (vy, glid, oppning, stangning, slutet, aktiv, fovJustera) och planeraren i
//! verktyg/kamera3d.mjs (stall: glid/push/hold mellan två lägen runt en plats). Bara det böckerna använder: inga övergångar
//! (dissolve, iris, kritsvep, zoom) mellan vyerna, ingen ?short. Allt i f64 som i JS.
use crate::rigg::{kl, mix, mjuk};
use std::collections::HashMap;
use std::f64::consts::PI;

pub type V3 = [f64; 3];
/// en vy: kamerans plats, målet, fov
pub type Vy = (V3, V3, f64);
/// läge runt en plats: [vinkel°, avstånd, höjd, titta x, titta y]
pub type Lage = [f64; 5];

pub fn add(a: V3, b: V3) -> V3 { [a[0] + b[0], a[1] + b[1], a[2] + b[2]] }
pub fn sub(a: V3, b: V3) -> V3 { [a[0] - b[0], a[1] - b[1], a[2] - b[2]] }
pub fn mul(a: V3, k: f64) -> V3 { [a[0] * k, a[1] * k, a[2] * k] }
pub fn dot(a: V3, b: V3) -> f64 { a[0] * b[0] + a[1] * b[1] + a[2] * b[2] }
pub fn lerp3(a: V3, b: V3, k: f64) -> V3 { add(a, mul(sub(b, a), k)) }
pub fn norm(a: V3) -> V3 { let l = dot(a, a).sqrt(); if l > 0. { mul(a, 1. / l) } else { a } }

pub fn lage(pos: V3, mal: V3, p: V3) -> Lage {
    [(pos[0] - p[0]).atan2(pos[2] - p[2]).to_degrees(), (pos[0] - p[0]).hypot(pos[2] - p[2]), pos[1] - p[1], mal[0] - p[0], mal[1] - p[1]]
}
pub fn fran3(l: &Lage, p: V3) -> (V3, V3) {
    let a = l[0].to_radians();
    ([p[0] + l[1] * a.sin(), p[1] + l[2], p[2] + l[1] * a.cos()], [p[0] + l[3], p[1] + l[4], p[2]])
}
/// svag push in i varje vy
pub fn skjut(l: &Lage) -> Lage { [l[0] + 1.2, l[1] * 0.965, l[2] * 0.985, l[3], l[4]] }
/// blickpunkten flyttad längs blickens stråle till z-planet z
pub fn pa_z(p: V3, m: V3, z: f64) -> V3 { let k = (z - p[2]) / (m[2] - p[2]); if k > 0. && k.is_finite() { lerp3(p, m, k) } else { m } }
fn tan_halv(fov: f64) -> f64 { (fov * PI / 360.).tan() }
/// samma vy med fov ny: kameran längs blicken så att målet ser lika stort ut
pub fn i_fov((pos, mal, fov): Vy, ny: Option<f64>) -> Vy {
    match ny { Some(n) if n != fov => (add(mal, mul(sub(pos, mal), tan_halv(fov) / tan_halv(n))), mal, n), _ => (pos, mal, fov) }
}
pub const BORD: Vy = ([-0.3, 2.55, 4.1], [0., 0.25, -0.1], 32.);
pub const SLUTVY: Vy = ([-0.15, 1.45, 2.45], [0., 0.2, -0.1], 32.);
pub const P0: V3 = [0., 0., -0.2];

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Rorelse { Glid, Push, Hold }

#[derive(Clone, Debug)]
pub struct VyRad { pub t: f64, pub mot: String, pub fran: Lage, pub till: Lage, pub fov: f64, pub mal: V3, pub blur: f64, pub rorelse: Option<Rorelse>, pub fov_till: Option<(f64, f64)> }

/// SLUTET i uppslag.js (bara kameran och irisen)
pub struct Slutet { pub ut: f64, pub aka: [f64; 2], pub vinkel: [f64; 2], pub avstand: f64 }
pub const SLUTET: Slutet = Slutet { ut: 0.9, aka: [1.3, 2.6], vinkel: [0.17, 1.02], avstand: 1.05 };

/// Kameran i ett läge: plats, blickpunkt, fov
#[derive(Clone, Copy, Debug)]
pub struct Kam { pub pos: V3, pub mal: V3, pub fov: f64 }
/// Skärpan (djupskarpa().fokus): målet, oskärpan och bländaren
#[derive(Clone, Copy, Debug)]
pub struct Skarpa { pub mal: V3, pub blur: f64, pub ap: f64 }

pub struct Kamera<'v> {
    pub vyer: HashMap<&'static str, Box<dyn Fn(Option<V3>) -> Vy + 'v>>,
    blur: Box<dyn Fn(&str) -> f64 + 'v>,
    lyft: Box<dyn Fn(&str, bool) -> f64 + 'v>,
    fov_glid: bool,
    pub rader: Vec<VyRad>,
    pub platser: HashMap<String, V3>,
    langd: f64,
    /// kritirisen: (t, medaljongens mitt)
    pub iris: Option<(f64, V3)>,
}

impl<'v> Kamera<'v> {
    pub fn ny(blur: impl Fn(&str) -> f64 + 'v, lyft: impl Fn(&str, bool) -> f64 + 'v, fov_glid: bool) -> Self {
        let mut vyer: HashMap<&'static str, Box<dyn Fn(Option<V3>) -> Vy + 'v>> = HashMap::new();
        vyer.insert("bord", Box::new(|_| BORD));
        vyer.insert("slut", Box::new(|_| SLUTVY));
        Self { vyer, blur: Box::new(blur), lyft: Box::new(lyft), fov_glid, rader: vec![], platser: HashMap::new(), langd: f64::INFINITY, iris: None }
    }
    pub fn lagg(&mut self, namn: &'static str, f: impl Fn(Option<V3>) -> Vy + 'v) { self.vyer.insert(namn, Box::new(f)); }
    fn v(&self, namn: &str, g: Option<V3>) -> Vy { (self.vyer.get(namn).unwrap_or_else(|| panic!("okänd vy {namn}")))(g) }

    /// klipp till en vy. p: punkten kameran går runt, fran/till: egna lägen, mal: eget mål, fov: behåll den fov
    pub fn vy(&mut self, t: f64, namn: &str, g: Option<V3>, o: VyVal) {
        let (mut pos, mal, fov) = i_fov(self.v(namn, g), o.fov);
        let p = o.p.unwrap_or([mal[0], 0., mal[2]]);
        let key = format!("p{}", self.rader.len());
        self.platser.insert(key.clone(), p);
        if o.fran.is_none() { pos[1] += (self.lyft)(namn, false); }
        let fran = o.fran.unwrap_or_else(|| lage(pos, mal, p));
        self.rader.push(VyRad { t, mot: key, fran, till: o.till.unwrap_or_else(|| skjut(&fran)), fov, mal: o.mal.unwrap_or(mal), blur: (self.blur)(namn), rorelse: None, fov_till: None });
    }
    /// kameran glider från förra vyns läge till nästa vy på d s
    pub fn glid(&mut self, t0: f64, d: f64, namn: &str, g: Option<V3>) {
        let f = self.rader.last_mut().expect("en vy före glid");
        if t0 - f.t < 1.5 && f.rorelse != Some(Rorelse::Glid) { f.till = f.fran; }
        let (f_till, f_mot, f_fov) = (f.till, f.mot.clone(), f.fov);
        let (p0, m0) = fran3(&f_till, self.platser[&f_mot]);
        let mut v = self.v(namn, g);
        let egen = v.2;
        let byt = self.fov_glid && egen != f_fov;
        if byt { v.0[1] += (self.lyft)(namn, false); }
        let (mut pos, mal, fov) = i_fov(v, Some(f_fov));
        if !byt { pos[1] += (self.lyft)(namn, true); }
        let p = [mal[0], 0., mal[2]];
        let key = format!("p{}", self.rader.len());
        self.platser.insert(key.clone(), p);
        self.rader.push(VyRad { t: t0, mot: key, fran: lage(p0, pa_z(p0, m0, p[2]), p), till: lage(pos, mal, p), fov, mal, blur: (self.blur)(namn),
            rorelse: Some(Rorelse::Glid), fov_till: if byt { Some((egen, t0 + d)) } else { None } });
        self.vy(t0 + d, namn, g, if byt { VyVal::default() } else { VyVal { fov: Some(fov), ..Default::default() } });
    }
    /// öppningen: kameran driver mot den stängda boken från t0 och glider in i boken (vyn namn) från t1
    pub fn oppning(&mut self, t0: f64, t1: f64, namn: &str) -> Lage {
        let fov = BORD.2;
        let (pos, mal, _) = i_fov(self.v(namn, None), Some(fov));
        let in_l = lage(pos, mal, P0);
        let bord_l = lage(BORD.0, BORD.1, P0);
        self.vy(t0, "bord", None, VyVal { p: Some(P0), fran: Some([bord_l[0] - 7., bord_l[1] * 1.07, bord_l[2] * 1.05, bord_l[3], bord_l[4]]), till: Some(bord_l), mal: Some(BORD.1), fov: None });
        self.vy(t1, namn, None, VyVal { p: Some(P0), fran: Some(bord_l), till: Some(in_l), mal: Some(mal), fov: Some(fov) });
        in_l
    }
    /// stängningen: ut ur boken från förra vyns slut till slut-vyn
    pub fn stangning(&mut self, t: f64) {
        let f = self.rader.last().expect("en vy före stangning").clone();
        let (pos, mal) = fran3(&f.till, self.platser[&f.mot]);
        let (p1, m1, fov) = i_fov(SLUTVY, Some(f.fov));
        let slut_l = lage(p1, m1, P0);
        self.platser.insert("pBord".into(), P0);
        self.rader.push(VyRad { t, mot: "pBord".into(), fran: lage(pos, pa_z(pos, mal, P0[2]), P0), till: slut_l, fov, mal: m1, blur: 0.003, rorelse: Some(Rorelse::Glid), fov_till: None });
    }
    /// slutet: ut ur boken, pärmen slår igen, kameran åker upp mot medaljongen c, kritirisen sluter sig runt den.
    /// c och dj (pärmens djup) räknas i avsnittet ur pärmen (uppslag.js: fram.localToWorld med pärmen stängd).
    pub fn slutet(&mut self, t: f64, c: V3, dj: f64) {
        let s = &SLUTET;
        self.stangning(t);
        let f = self.rader.last().expect("stangning").clone();
        let slut_l = f.till;
        let (p0, m0) = fran3(&slut_l, P0);
        let p = [c[0], 0., c[2]];
        let (a, r) = (s.vinkel, s.avstand * dj);
        self.rader.push(VyRad { t: t + s.ut, fran: slut_l, till: slut_l, rorelse: Some(Rorelse::Hold), ..f.clone() });
        let pos = add(c, [r * a[1].cos() * a[0].sin(), r * a[1].sin(), r * a[1].cos() * a[0].cos()]);
        let om_l = lage(pos, c, p);
        self.platser.insert("pOmslag".into(), p);
        self.rader.push(VyRad { t: t + s.aka[0], mot: "pOmslag".into(), fran: lage(p0, pa_z(p0, m0, c[2]), p), till: om_l, fov: f.fov, mal: c, blur: 0.003, rorelse: Some(Rorelse::Glid), fov_till: None });
        self.rader.push(VyRad { t: t + s.aka[1], mot: "pOmslag".into(), fran: om_l, till: [om_l[0] + 1., om_l[1] * 0.97, om_l[2] * 0.97, om_l[3], om_l[4]], fov: f.fov, mal: c, blur: 0.003, rorelse: Some(Rorelse::Push), fov_till: None });
        self.iris = Some((t, c));
    }
    /// plan(langd): vyerna i tidsordning
    pub fn plan(&mut self, langd: f64) { self.langd = langd; self.rader.sort_by(|a, b| a.t.total_cmp(&b.t)); }

    fn index(&self, t: f64) -> usize { self.rader.iter().rposition(|w| w.t <= t).unwrap_or(0) }
    /// kameran vid t (kamera3d stall + fovJustera)
    pub fn vid(&self, t: f64) -> Kam {
        let i = self.index(t);
        let v = &self.rader[i];
        let slut = self.rader.get(i + 1).map_or(self.langd, |w| w.t);
        let k = kl(0., 1., (t - v.t) / (slut - v.t));
        let e = match v.rorelse.unwrap_or(Rorelse::Glid) { Rorelse::Glid => 0.5 - 0.5 * (PI * k).cos(), Rorelse::Push => k, Rorelse::Hold => 0. };
        let l: Vec<f64> = (0..5).map(|j| mix(v.fran[j], v.till[j], e)).collect();
        let p = self.platser[&v.mot];
        let a = l[0].to_radians();
        let mut kam = Kam { pos: [p[0] + l[1] * a.sin(), p[1] + l[2], p[2] + l[1] * a.cos()], mal: [p[0] + l[3], p[1] + l[4], p[2]], fov: v.fov };
        if let Some((fov_till, fov_slut)) = v.fov_till {   // fovJustera
            if t < fov_slut {
                let ny = mix(v.fov, fov_till, mjuk((t - v.t) / (fov_slut - v.t)));
                let dir = norm(sub(kam.mal, kam.pos));
                let d = dot(sub(v.mal, kam.pos), dir);
                let flytt = mul(dir, d * (1. - tan_halv(v.fov) / tan_halv(ny)));
                kam.pos = add(kam.pos, flytt);
                kam.mal = add(kam.mal, flytt);
                kam.fov = ny;
            }
        }
        kam
    }
    /// skärpan vid t: vyns mål och oskärpa, i en glidning tonade från förra vyns
    pub fn aktiv(&self, t: f64) -> Skarpa {
        let i = self.index(t);
        let v = &self.rader[i];
        let ap = |w: &VyRad| if w.blur > 0.003 { 0.012 } else { 0.002 };
        if v.rorelse != Some(Rorelse::Glid) || i == 0 { return Skarpa { mal: v.mal, blur: v.blur, ap: ap(v) }; }
        let fv = &self.rader[i - 1];
        let slut = self.rader.get(i + 1).map_or(self.langd, |w| w.t);
        let e = 0.5 - 0.5 * (PI * kl(0., 1., (t - v.t) / (slut - v.t))).cos();
        Skarpa { mal: lerp3(fv.mal, v.mal, e), blur: mix(fv.blur, v.blur, e), ap: mix(ap(fv), ap(v), e) }
    }
}

/// tillvalen i vy()
#[derive(Default, Clone, Copy)]
pub struct VyVal { pub p: Option<V3>, pub fran: Option<Lage>, pub till: Option<Lage>, pub mal: Option<V3>, pub fov: Option<f64> }
