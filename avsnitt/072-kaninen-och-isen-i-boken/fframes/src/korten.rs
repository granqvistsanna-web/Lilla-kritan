//! 072:s kort i boken: vilka som fälls upp och ner och i vilken ordning (boken.js: FALL.upp(FAST), FALL.ner([...FAST, FIG, ANK])), pärmen.
use crate::tider::{SIDA, Tider};
use kritan::bok::{Fallning, Kort};
use serde_json::Value;

/// korten som fälls upp i öppningen och ner i slutet (FAST), i boken.js ordning
pub const FAST: [&str; 14] = ["bak-0", "bak-1", "gran-0", "gran-1", "sak-0", "sak-1", "sak-2", "sak-3", "trad", "ek", "sten", "driva-liten", "driva-bak", "driva-fram"];

pub struct Korten { pub fall: Fallning, pub kort: Vec<(String, Kort)>, pub fig: Kort, pub ank: Kort }

impl Korten {
    pub fn ny(t: &Tider, uppslag: &Value) -> Self {
        let ner = [0.35, 0.35];   // SLUTET.ner
        let fall = Fallning::ny(t.s("02"), t.s("slut"), ner, [0.85, 1.3], true);
        let mut kort: Vec<(String, Kort)> = uppslag["kort"].as_array().unwrap().iter().map(|k| (k["namn"].as_str().unwrap().to_string(),
            Kort { z: k["z"].as_f64().unwrap(), y: k["y"].as_f64().unwrap(), hog: k["hog"].as_f64().unwrap(), upp: None, ner: None })).collect();
        let mut fig = Kort { z: f64::NAN, y: SIDA + 0.004, hog: 0.001, upp: Some(t.s("04") - 0.25), ner: None };
        let mut ank = Kort { z: 0., y: SIDA, hog: 0.002, upp: None, ner: None };
        {
            let mut fast: Vec<&mut Kort> = kort.iter_mut().filter(|(n, _)| FAST.contains(&n.as_str())).map(|(_, k)| k).collect();
            fall.upp(&mut fast);
            // ner: korten framifrån (z fallande, stabil), fågeln (z 0) bland dem; FIG saknar z i JS (NaN i jämförelsen) och hamnar sist i V8:s sortering
            fast.push(&mut ank);
            fast.sort_by(|p, q| q.z.total_cmp(&p.z));
            for (i, k) in fast.iter_mut().enumerate() { k.ner = Some(fall.stang + ner[0] + i as f64 * ner[1] / 15.); }
        }
        fig.ner = Some(fall.stang + ner[0] + 15. * ner[1] / 15.);
        Korten { fall, kort, fig, ank }
    }
    pub fn get(&self, namn: &str) -> &Kort { &self.kort.iter().find(|(n, _)| n == namn).unwrap().1 }
}
