//! Kameran: storyboard/scen.js VY och V(), och de åtta rörelserna (rader.mjs KAMERA, i data/rader.json som `kam`).
//! En rad utan rörelse står i sin vy (klipp vid radens start); en rad med rörelse går start → slut under radens första
//! KAMTID s, mjukt i båda ändar, och står sedan i slutet. Vyn ur raden är ett namn i VY eller [x, y, d, { v, dy, mz, fov, blur }].
use crate::video::Y0;
use kritan::rader::e5;
use serde_json::Value;

/// en vy: (kamerans plats, målet, fov, oskärpa)
#[derive(Clone, Copy, Debug)]
pub struct Vy { pub pos: [f64; 3], pub mal: [f64; 3], pub fov: f64, pub blur: f64 }

/// V(x, y, d, { v, dy, mz, fov, blur }): kameran d framför (x, y, mz) i vinkeln v (grader, + = till höger), dy över målet
#[derive(Clone, Copy, Debug, Default)]
pub struct Tal { pub x: f64, pub y: f64, pub d: f64, pub v: f64, pub dy: f64, pub mz: f64, pub fov: f64, pub blur: f64 }

impl Tal {
    pub fn vy(&self) -> Vy {
        let a = self.v.to_radians();
        Vy { pos: [self.x + self.d * a.sin(), Y0 + self.y + self.dy, self.mz + self.d * a.cos()], mal: [self.x, Y0 + self.y, self.mz], fov: self.fov, blur: self.blur }
    }
    fn mix(&self, b: &Tal, k: f64) -> Tal {
        let m = |a: f64, b: f64| a + (b - a) * k;
        Tal { x: m(self.x, b.x), y: m(self.y, b.y), d: m(self.d, b.d), v: m(self.v, b.v), dy: m(self.dy, b.dy), mz: m(self.mz, b.mz), fov: m(self.fov, b.fov), blur: m(self.blur, b.blur) }
    }
    /// [x, y, d, { … }] ur JSON (det som saknas: v 0, dy 0,08, mz 0, fov 30, oskärpa 0,0015, som V())
    pub fn las(j: &Value) -> Tal {
        let o = &j[3]; let g = |n: &str, d: f64| o[n].as_f64().unwrap_or(d);
        Tal { x: j[0].as_f64().unwrap(), y: j[1].as_f64().unwrap(), d: j[2].as_f64().unwrap(), v: g("v", 0.), dy: g("dy", 0.08), mz: g("mz", 0.), fov: g("fov", 30.), blur: g("blur", 0.0015) }
    }
}

const fn t(x: f64, y: f64, d: f64, v: f64, dy: f64, mz: f64, fov: f64, blur: f64) -> Tal { Tal { x, y, d, v, dy, mz, fov, blur } }

/// scen.js VY
pub fn vy_namn(n: &str) -> Tal {
    match n {
        "topp" => t(0.1, 2.05, 5.6, 0., 0., 0., 30., 0.001),
        "inne" => t(0.12, 0.38, 1.8, -6., -0.1, 0., 30., 0.0015),
        "hej" => t(-0.06, 0.36, 1.35, 4., -0.09, 0., 30., 0.003),
        "nara" => t(-0.25, 0.3, 0.95, 2., -0.05, 0., 30., 0.004),
        "krona" => t(-0.05, 1.82, 1.5, -8., -0.45, 0.2, 30., 0.0015),
        "svamp" => t(-0.38, 0.22, 1.1, -4., -0.04, 0.08, 30., 0.004),
        "tre" => t(-0.1, 0.6, 2.0, -3., 0.15, 0.1, 44., 0.001),
        "fel" => t(-0.75, 0.3, 1.2, 8., -0.05, 0.5, 30., 0.004),
        "lagt" => t(-0.35, 0.32, 1.6, 4., -0.05, -0.3, 30., 0.003),
        "hoger" => t(0.78, 0.36, 1.4, 6., -0.09, 0., 30., 0.003),
        "paraply" => t(-0.3, 0.4, 1.5, -3., -0.06, 0.08, 30., 0.004),
        "bage" => t(-0.4, 1.1, 3.0, 4., -0.5, 0., 38., 0.001),
        _ => panic!("okänd vy {n}"),
    }
}

/// rader.mjs KAMTID: rörelsen tar radens första 0,6 · d s, högst 2,2 s
pub fn kamtid(d: f64) -> f64 { (0.6 * d).min(2.2) }

/// hur rörelsen går: mjukt i båda ändar, eller bara in (fortsätter i nästa rad) eller bara ut (fortsätter från förra raden)
#[derive(Clone, Copy, Debug)]
pub enum Kurva { Mjuk, In, Ut }

/// radens kamera: vyn, eller rörelsen (start, slut, s in i raden, längd eller None = KAMTID, kurva)
pub enum RadKam { Sta(Tal), Ror(Tal, Tal, f64, Option<f64>, Kurva) }

impl RadKam {
    pub fn las(rad: &Value) -> RadKam {
        if let Some(k) = rad.get("kam").filter(|k| !k.is_null()) { return RadKam::Ror(Tal::las(&k["start"]), Tal::las(&k["slut"]), 0., None, Kurva::Mjuk); }
        let vy = &rad["lage"]["vy"];
        match vy.as_str() { Some(n) => RadKam::Sta(vy_namn(n)), None => RadKam::Sta(Tal::las(vy)) }
    }
    /// u = s in i raden, d = radens längd
    pub fn vid(&self, u: f64, d: f64) -> Vy {
        match self {
            RadKam::Sta(a) => a.vy(),
            RadKam::Ror(a, b, t0, dur, kurva) => {
                let k = ((u - t0) / dur.unwrap_or(kamtid(d))).clamp(0., 1.);
                // In: börjar mjukt och har fart i slutet; Ut: har samma fart i början och stannar mjukt
                let e = match kurva { Kurva::Mjuk => e5(k), Kurva::In => k * k * (2. - k), Kurva::Ut => 1. - (1. - k).powi(2) * (1. + k) };
                a.mix(b, e).vy()
            }
        }
    }
}

/// Rad 01 (titeln bland trädtopparna, 8 s): står i `topp` medan titeln kommer, åker sedan ner de sista `dur` s till där
/// rad 02:s kranåkning börjar, så att rörelsen går igenom radbytet utan att stanna (01 bara in, 02 bara ut).
pub fn knyt_ihop(kam: &mut [RadKam], d0: f64, dur: f64) {
    let (RadKam::Sta(a), RadKam::Ror(b, ..)) = (&kam[0], &kam[1]) else { return };
    let (a, b) = (*a, *b);
    kam[0] = RadKam::Ror(a, b, d0 - dur, Some(dur), Kurva::In);
    if let RadKam::Ror(_, _, _, _, k) = &mut kam[1] { *k = Kurva::Ut; }
}
