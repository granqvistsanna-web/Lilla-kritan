//! Takten, orden, refrängens koreografi och kamerans plan (natten.js, storyboard/takt.mjs → data/takt.json).
use kritan::rigg::mjuk;
use serde::Deserialize;
use std::f64::consts::PI;

pub fn k01(x: f64) -> f64 { x.clamp(0., 1.) }
pub fn lerp(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
/// 0 → 1 → 0 mellan a och b, r s mjukt in och ut
pub fn bump(a: f64, b: f64, t: f64, r: f64) -> f64 { mjuk((t - a) / r) * mjuk((b - t) / r) }
pub fn reser(k: f64) -> f64 { let k = k01(k) - 1.; 1. + 1.9 * k.powi(3) + 0.9 * k * k }
/// en halv sinusbåge: 0 → 1 → 0 på d s från a
pub fn bage(t: f64, a: f64, d: f64) -> f64 { (PI * k01((t - a) / d)).sin() }
/// tyngden på slaget: ±1, varannat slag. En ren våg (förut nästan fyrkantig: den stod still och kastade sig över, Sanna 2026-12-23 "more smooth animation")
pub fn tyngd(x: f64) -> f64 { (PI * x).cos() }
/// 0 → 1 från a på inn s, 1 → 0 från b på ut s
pub fn lucka(t: f64, a: f64, inn: f64, b: f64, ut: f64) -> f64 { mjuk((t - a) / inn) * (1. - mjuk((t - b) / ut)) }
/// refrängernas blundande [börjar sluta sig, börjar öppna sig]: ögonen sluts mjukt på första "blunda" och är slutna genom det andra (då lutar huvudet).
/// 40,45 och 89,75 är strax efter ett klipp, så att ögonen aldrig klipps halvöppna; 149,55 likaså
const BLUND: [[f64; 2]; 6] = [[37.85, 40.45], [50.15, 52.35], [87.15, 89.75], [99.45, 101.65], [136.9, 139.17], [149.55, 151.55]];

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Ord { pub solen: f64, pub ner: f64, pub stjarnorna: f64, pub fler: [f64; 2], pub manen: f64, pub lyser: f64, pub hus: f64, pub ljus: f64, pub lagger: f64, pub angen: f64,
    pub kaninen: f64, pub nallen: f64, pub mjuk: f64, pub varm: f64, pub tatt: f64, pub arm: f64, pub en: f64, pub tva: f64, pub tre: f64, pub stjarnor_b: f64, pub still: f64 }
#[derive(Deserialize)]
pub struct Refr { pub blunda: [f64; 4], pub godnatt: [f64; 2], pub igen: [f64; 2] }
#[derive(Deserialize)]
#[serde(rename_all = "UPPERCASE")]
pub struct Takt { pub sang: f64, pub slag: Vec<f64>, pub ord: Ord, pub refr: [Refr; 3], pub mellan: [f64; 2] }

impl Takt {
    pub fn las() -> Self { serde_json::from_str(include_str!("../data/takt.json")).expect("data/takt.json") }
    pub fn langd(&self) -> f64 { self.sang + 0.2 }
    /// var i takten: hela tal på slagen
    fn fas_ra(&self, t: f64) -> f64 {
        let i = self.slag.iter().rposition(|&b| b <= t).unwrap_or(0);
        let a = self.slag[i];
        i as f64 + (t - a) / (self.slag.get(i + 1).copied().unwrap_or(a + 0.77) - a)
    }
    pub fn fas(&self, t: f64) -> f64 { self.fas_ra(t) }
    /// samma, men mjuk över slagen (de är olika långa): för allt som gungar
    pub fn takt(&self, t: f64) -> f64 { [-0.7, -0.35, 0., 0.35, 0.7].iter().map(|d| self.fas_ra(t + d)).sum::<f64>() / 5. }
    /// en våg per fyra slag
    pub fn v4(&self, t: f64, f: f64) -> f64 { (2. * PI * (self.takt(t) / 4. + f)).sin() }
    pub fn sl(&self, i: usize) -> f64 { self.slag[i.min(self.slag.len() - 1)] }
    pub fn slag_nr(&self, s: f64) -> usize { self.slag.iter().position(|&b| b >= s - 0.02).unwrap_or(0) }
    pub fn narmast(&self, s: f64) -> f64 { self.slag.iter().copied().reduce(|a, b| if (b - s).abs() < (a - s).abs() { b } else { a }).unwrap() }

    // refrängens koreografi (samma varje gång): blunda → blundar, blunda → blundar och lutar huvudet, god natt → månen ler och nickar
    /// hur slutna ögonen är, 0–1: ögonlocken glider ner på 0,45 s och upp på 0,6 s
    pub fn blundar(&self, t: f64) -> f64 { BLUND.iter().map(|&[a, b]| lucka(t, a, 0.45, b, 0.6)).fold(0., f64::max) }
    pub fn lutar(&self, t: f64) -> f64 { self.refr.iter().flat_map(|r| [r.blunda[1], r.blunda[3]]).map(|a| bump(a - 0.5, a + 2.2, t, 1.)).sum::<f64>().min(1.) }
    pub fn godnatt(&self, t: f64) -> f64 { self.refr.iter().flat_map(|r| r.godnatt).map(|a| bump(a - 0.2, a + 2., t, 0.5)).sum::<f64>().min(1.) }
}
/// en mjuk blinkning, 0–1: ner på 0,15 s, upp på 0,22 s. Ingen tätt intill ett "blunda", då fladdrade ögonen (stängt, öppet, stängt)
pub fn blink(t: f64, f: f64) -> f64 { [(t + f) % 3.7, (t + f) % 9.1 - 8.68].map(|u| if (0. ..0.42).contains(&u) && !BLUND.iter().any(|&[a, b]| t - u > a - 1.2 && t - u < b + 1.4) { mjuk(u / 0.15).min(mjuk((0.42 - u) / 0.22)) } else { 0. }).into_iter().fold(0., f64::max) }
/// örat rycker till: ut, in, ut
pub fn ryck(t: f64, tt: &[f64]) -> f64 { tt.iter().filter(|&&a| t > a && t < a + 0.8).map(|a| bage(t, *a, 0.8) * (3. * PI * (t - a) / 0.8).sin()).sum() }

/// himlens steg över sången: 0 solnedgång … 6 djup blå natt
const STEG: [[f64; 2]; 11] = [[0., 0.], [13.1, 0.1], [20., 1.1], [26.6, 2.2], [36.5, 3.2], [64., 3.8], [87., 4.2], [109., 4.8], [125., 5.3], [137., 5.7], [172., 6.]];
pub fn steg(t: f64) -> f64 {
    let i = STEG.iter().rposition(|s| s[0] <= t).unwrap_or(0);
    let ([a, x], [b, y]) = (STEG[i], *STEG.get(i + 1).unwrap_or(&STEG[i]));
    if b == a { x } else { lerp(x, y, mjuk((t - a) / (b - a))) }
}
