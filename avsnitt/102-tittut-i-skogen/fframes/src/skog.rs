//! Skogen ur data/scen.glb (scener/skogen/index.html, exportera-scen.mjs) som lever: skog.js lev(t). Träden heter "träd", "träd+", "träd++" …
//! i TRADPOS-ordning (exporten gör namnen unika med +), det stora trädet "stora trädet". Talen är skog.js.
use fframes::three_d::*;
use kritan::varld::Varld;

/// skog.js TRADPOS: antal träd före det stora (det stora är sist)
pub const ANTAL: usize = 16;
/// RAKNA: de tre träden i mitten som räknas (rad 09) och det låga trädet (8)
pub const RAKNA: [usize; 3] = [6, 8, 9];

pub struct Skog { trad: Vec<NodeId> }

impl Skog {
    pub fn ny(v: &Varld) -> Self {
        let mut trad: Vec<NodeId> = (0..ANTAL).map(|i| v.hitta(&format!("träd{}", "+".repeat(i)))).collect();
        trad.push(v.hitta("stora trädet"));
        Skog { trad }
    }
    /// lev(t, vick): träden vajar svagt (0,008 rad, 4,5 s, fas i · 1,3), det stora står still; vick = [(trädets nr, k 0–1)] lutar 0,05 · k
    pub fn lev(&self, s: &mut Scene, t: f64, vick: &[(usize, f64)]) {
        for (i, &id) in self.trad.iter().enumerate() {
            let vaj = if i == ANTAL { 0. } else { 0.008 };
            let v = vick.iter().find(|(n, _)| *n == i).map_or(0., |(_, k)| 0.05 * k);
            s[id].rotation = Quat::from_rotation_z((vaj * (2. * std::f64::consts::PI * t / 4.5 + i as f64 * 1.3).sin() + v) as f32);
        }
    }
}
