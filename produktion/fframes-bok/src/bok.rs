//! Bokens rörelser: pärmen (bok-parm.js satt och slaUpp) och korten upp och ner (uppslag.js fallning, vik, stall, reser).
//! Bara talen; avsnittet sätter dem på noderna i GLB:n.
use crate::rigg::{kl, mjuk};
use std::f64::consts::PI;

/// pärmens tid stängd och öppen (uppslag.js PARM, skapaBok oppna)
pub const PARM: [f64; 2] = [0.5, 1.4];
/// pärmens vinkel när den är öppen (skapaBok vinkel)
pub const VINKEL: f64 = 0.53 * PI;

pub fn k01(x: f64) -> f64 { kl(0., 1., x) }
/// fälls upp med en liten efterstudsning
pub fn reser(k: f64) -> f64 { let k = k01(k); let s = 0.9; 1. + (s + 1.) * (k - 1.).powi(3) + s * (k - 1.).powi(2) }
pub fn sla_upp(k: f64) -> f64 { let k = k01(k); if k < 0.5 { 4. * k.powi(3) } else { 1. - (-2. * k + 2.).powi(3) / 2. } }
fn sla_inv(v: f64) -> f64 { if v < 0.5 { (v / 4.).cbrt() } else { 1. - (2. * (1. - v)).cbrt() / 2. } }
/// skapaBok satt(t): pärmens rotation.x vid satt-tiden t
pub fn parm_rot(t: f64) -> f64 { -VINKEL * sla_upp((t - PARM[0]) / (PARM[1] - PARM[0])) }

/// Ett kort i boken: z (läget bakifrån och fram), y och hog (kortmotorn), och tiderna upp och ner (fallning).
#[derive(Clone, Debug)]
pub struct Kort { pub z: f64, pub y: f64, pub hog: f64, pub upp: Option<f64>, pub ner: Option<f64> }

/// vik(k, e): rotation.x och y för ett kort som är e uppfällt (0 nedfällt framåt, 1 står)
pub fn vik(k: &Kort, e: f64) -> (f64, f64) { (PI / 2. * (1. - e), k.y + k.hog * (1. - k01(e * 4.))) }
/// stall: kontaktskuggan (fliken) bara när kortet står
pub fn flik_syns(e: f64) -> bool { e > 0.6 }

/// fallning(satt, OPPNA, STANG, { ner, parm, slag: true }): ordningen upp bakifrån och fram, ner framifrån, och pärmen
pub struct Fallning { pub oppna: f64, pub stang: f64, ner: [f64; 2], parm: [f64; 2], slag: bool }
impl Fallning {
    pub fn ny(oppna: f64, stang: f64, ner: [f64; 2], parm: [f64; 2], slag: bool) -> Self { Self { oppna, stang, ner, parm, slag } }
    /// korten i den ordning de fälls upp: k.upp och k.hog sätts
    pub fn upp(&self, korten: &mut [&mut Kort]) {
        korten.sort_by(|p, q| p.z.total_cmp(&q.z));
        let n = korten.len() as f64;
        for (i, k) in korten.iter_mut().enumerate() { k.upp = Some(self.oppna + 0.6 + i as f64 * 0.8 / (n - 1.)); k.hog = 0.004 + 0.001 * (n - i as f64); }
    }
    pub fn ner(&self, korten: &mut [&mut Kort]) {
        korten.sort_by(|p, q| q.z.total_cmp(&p.z));
        let n = korten.len() as f64;
        for (i, k) in korten.iter_mut().enumerate() { k.ner = Some(self.stang + self.ner[0] + i as f64 * self.ner[1] / (n - 1.)); }
    }
    /// hur uppfällt kortet är vid t (0–1 med efterstudsning); upp: egen uppfällning i stället för k.upp
    pub fn e(&self, k: &Kort, t: f64, upp: Option<f64>) -> f64 {
        let upp = upp.unwrap_or_else(|| k.upp.map_or(0., |u| reser((t - u) / 0.45)));
        match k.ner { Some(n) => upp * (1. - mjuk((t - n) / 0.35)), None => upp }
    }
    /// pärmens rotation.x vid t
    pub fn parm(&self, t: f64) -> f64 {
        let ner = [self.stang + self.parm[0], self.stang + self.parm[1]];
        let satt_t = if !self.slag {
            let s = if t < self.stang { k01((t - self.oppna) / 0.9) } else { 1. - mjuk((t - ner[0]) / (ner[1] - ner[0])) };
            PARM[0] + (PARM[1] - PARM[0]) * s
        } else if t < self.stang {
            PARM[0] + (PARM[1] - PARM[0]) * k01((t - self.oppna) / 0.9)
        } else {
            let k = (t - ner[0]) / (ner[1] - ner[0]);
            let o = if k < 1. { 1. - k01(k).powi(2) } else { 0.035 * (PI * k01((t - ner[1]) / 0.2)).sin() };
            PARM[0] + (PARM[1] - PARM[0]) * sla_inv(o)
        };
        parm_rot(satt_t)
    }
}

#[cfg(test)]
mod test {
    use super::*;
    #[test]
    fn slag_inv() { for v in [0.1, 0.3, 0.6, 0.9] { assert!((sla_upp(sla_inv(v)) - v).abs() < 1e-12); } }
}
