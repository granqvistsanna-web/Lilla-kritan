//! Tidslinjens mått: mjukstegen ur scenens index.html, och strecken ur ett urklipps kontur.
use std::f64::consts::PI;

pub type P2 = [f64; 2];
pub fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
pub fn lerp(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
pub fn del([a, b]: P2, t: f64) -> f64 { kl((t - a) / (b - a)) }
pub fn in_ut(k: f64) -> f64 { if k < 0.5 { 2. * k * k } else { 1. - (-2. * k + 2.).powi(2) / 2. } }
pub fn slat(k: f64) -> f64 { let k = kl(k); k * k * k * (k * (6. * k - 15.) + 10.) }
pub fn bage(k: f64) -> f64 { if k <= 0. || k >= 1. { 0. } else { (PI * k).sin() } }
/// in på `inn` s från a, ut de sista `ut` s före b
pub fn fonster(t: f64, a: f64, b: f64, inn: f64, ut: f64) -> f64 { in_ut(kl((t - a) / inn)) * in_ut(kl((b - t) / ut)) }
/// nyckelrutan före t, nästa och hur långt emellan (0–1). Som JS: den första rutan efter t gäller, listan behöver inte vara sorterad
pub fn mellan<K: Copy>(kf: &[K], tid: impl Fn(&K) -> f64, t: f64) -> (K, K, f64) {
    match kf.iter().position(|k| tid(k) > t) {
        None => (kf[kf.len() - 1], kf[kf.len() - 1], 1.),
        Some(0) => (kf[0], kf[0], 1.),
        Some(i) => (kf[i - 1], kf[i], del([tid(&kf[i - 1]), tid(&kf[i])], t)),
    }
}

/// ett urklipp i teckningens mått (ca 500 högt kring (0, 0), marken på y 250): fil från repots rot utan .png, bildens px, höjd och nederkant
#[derive(Clone)]
pub struct Bild { pub fil: &'static str, pub w: f64, pub h: f64, pub hojd: f64, pub botten: f64 }
/// det synliga går från y0 till y1 i bilden: `hojd` högt i teckningens mått, nederkanten på marken
pub fn passa(fil: &'static str, w: f64, h: f64, y0: f64, y1: f64, hojd: f64) -> Bild {
    let q = hojd / (y1 - y0);
    Bild { fil, w, h, hojd: h * q, botten: 250. + h * q - y1 * q }
}
impl Bild {
    pub fn namn(&self) -> String { format!("{}.png", self.fil.rsplit('/').next().unwrap()) }
    /// en bana i bildens px → teckningens mått (en decimal, som JS)
    pub fn pa(&self, d: &str) -> String {
        let q = self.hojd / self.h;
        let (mut ut, mut tal, mut i) = (String::new(), String::new(), 0);
        let skriv = |ut: &mut String, tal: &mut String, i: &mut usize| if !tal.is_empty() {
            let v: f64 = tal.parse().expect("tal i banan");
            *ut += &format!("{:.1}", if *i % 2 == 0 { (v - self.w / 2.) * q } else { self.botten - self.hojd + v * q });
            tal.clear(); *i += 1;
        };
        for c in d.chars() {
            if c.is_ascii_digit() || c == '.' || c == '-' { if c == '-' { skriv(&mut ut, &mut tal, &mut i); } tal.push(c); }
            else { skriv(&mut ut, &mut tal, &mut i); ut.push(c); }
        }
        skriv(&mut ut, &mut tal, &mut i);
        ut
    }
    /// urklippets kontur (<fil>-kontur.json ur verktyg/kontur.py)
    pub fn kontur(&self) -> String {
        let f = format!("{}/{}-kontur.json", crate::ROT, self.fil);
        let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(&f).unwrap_or_else(|e| panic!("{f}: {e}"))).expect("kontur.json");
        self.pa(j["d"].as_str().expect("d"))
    }
}
/// en oval i ett drag, från toppen medurs
pub fn oval(cx: f64, cy: f64, rx: f64, ry: f64) -> String {
    let (a, b) = (rx * 0.55, ry * 0.55); let (v, h, u, n) = (cx - rx, cx + rx, cy - ry, cy + ry);
    format!("M{cx} {u} C{} {u} {h} {} {h} {cy} C{h} {} {} {n} {cx} {n} C{} {n} {v} {} {v} {cy} C{v} {} {} {u} {cx} {u}", cx + a, cy - b, cy + b, cx + a, cx - a, cy + b, cy - b, cx - a)
}
/// en fylld oval fläck, inifrån och ut som en krita gör (gissa.js spiral, tre varv, höjden gånger sy)
pub fn flack(cx: f64, cy: f64, r: f64, sy: f64) -> String {
    (0..=120).map(|i| { let u = i as f64 / 120.; let th = 6. * PI * u; let rr = r * (0.08 + 0.92 * u) * (1. + 0.06 * (3. * th).sin());
        format!("{}{:.1} {:.1}", if i > 0 { 'L' } else { 'M' }, cx + rr * th.cos(), cy + rr * th.sin() * sy) }).collect()
}

/// m4a-filens längd ur mvhd (som `langd` i index.html), None om filen saknas
pub fn langd(fil: &str) -> Option<f64> {
    let b = std::fs::read(fil).ok()?;
    let i = b.windows(4).position(|w| w == b"mvhd")?;
    let u32_ = |o: usize| u32::from_be_bytes(b[o..o + 4].try_into().unwrap()) as f64;
    let (o, lang) = if b[i + 4] == 1 { (i + 24, u64::from_be_bytes(b[i + 28..i + 36].try_into().unwrap()) as f64) } else { (i + 16, u32_(i + 20)) };
    Some(lang / u32_(o))
}
