//! Titeln och klistermärkena (scener/papperet/index.html: titel(), marken()): ett märke per ord, som landar på ordet, och i slutet
//! arket med alla nio, fem över fyra, som sitter på papperet och följer med när kameran glider.
use crate::rader::{self, Rad};
use crate::video::Marke;
use kritan::rigg::mjuk;

fn e(x: f64, a: f64, b: f64) -> f64 { mjuk((x - a) / (b - a)) }

/// orden i filmens ordning (plattans färg och lutning står i rader.json MARKEN)
const ORD: [&str; 9] = ["går", "äter", "klättrar", "åker", "gungar", "gräver", "hoppar", "gäspar", "sover"];
/// märket i filmen: (rad, ordets nr, x, y, d, s in i raden då det landar)
const MARKE1: [(&str, usize, f64, f64, f64, f64); 9] = [("04", 0, 1440., 235., 340., 1.06), ("08", 1, 1440., 235., 340., 1.09), ("14", 2, 1040., 200., 340., 0.42),
    ("18", 3, 960., 220., 340., 1.09), ("23", 4, 1690., 240., 340., 1.05), ("30", 5, 640., 250., 340., 0.42), ("35", 6, 1620., 220., 300., 1.07),
    ("40", 7, 1440., 235., 340., 1.04), ("46", 8, 1400., 260., 340., 0.42)];

/// titeln "Vad gör älgen?" tonas in och ut i rad 00
pub fn titel(r: &Rad, s: f64) -> f64 { if r.id == "00" { e(s, 0.3, 0.7) * (1. - e(s, 2.6, 3.0)) } else { 0. } }

/// märkena i en bildruta; ark_dy = så långt arket har glidit med papperet (alg::alg(t).ark)
pub fn marken(r: &Rad, s: f64, t: f64, ark_dy: f64) -> Vec<Marke> {
    let ny = |i: usize, tid, dy, x, y, d, t0, t1, gnistor| { let m = &rader::MARKEN[ORD[i]]; Marke { tid, dy, x, y, d, t0, t1, ord: ORD[i].into(), skiva: m.skiva.clone(), tilt: m.tilt, gnistor } };
    if let Some(&(_, i, x, y, d, t0)) = MARKE1.iter().find(|m| m.0 == r.id) { return vec![ny(i, s, 0., x, y, d, t0, r.d, i != 8)]; }
    let Ok(nr) = r.id.parse::<i32>() else { return vec![] };   // rader som 06s har inga märken
    if nr < 49 { return vec![]; }
    // arket faller in i rad 49; i rad 50–58 studsar ett märke i taget till på sitt ord och ritas överst
    let (ta, nr) = (t - rader::rad("49").t, (nr - 50) as usize);
    let stor = if nr < 9 { e(s, 0.3, 0.45) * (1. - e(s, 1.05, 1.3)) } else { 0. };
    let mut ut: Vec<(bool, Marke)> = (0..9).map(|i| { let k = i as f64;
        (i == nr, ny(i, ta, -ark_dy, if i < 5 { 960. + (k - 2.) * 350. } else { 960. + (k - 6.5) * 350. }, if i < 5 { 300. } else { 760. },
            300. + if i == nr { 72. * stor } else { 0. }, 0.5 + 0.22 * k, 1e9, true)) }).collect();
    ut.sort_by_key(|m| m.0);
    ut.into_iter().map(|m| m.1).collect()
}

#[cfg(test)]
mod test {
    /// titeln och märkena som i JS-scenen (data/lagen.json). JS lägger också arkets nio märken, osynliga (tid < 0), i rader som 06s: de räknas inte.
    #[test]
    fn marken_som_i_js() {
        let d: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(concat!(env!("CARGO_MANIFEST_DIR"), "/data/lagen.json")).expect("kör node exportera.mjs")).unwrap();
        let mut storst = 0f64;
        for (i, ruta) in d["rutor"].as_array().unwrap().iter().enumerate() {
            let t = i as f64 / 30.; let r = crate::rader::rad_vid(t); let s = t - r.t;
            let facit: Vec<_> = ruta["marken"].as_array().unwrap().iter().filter(|m| m["tid"].as_f64().unwrap() >= 0.).collect();
            let vi = super::marken(r, s, t, crate::alg::alg(t).ark);
            assert_eq!(vi.len(), facit.len(), "ruta {i} rad {}", r.id);
            storst = storst.max((super::titel(r, s) - ruta["titel"].as_f64().unwrap()).abs());
            for (m, f) in vi.iter().zip(facit) {
                assert_eq!((m.ord.as_str(), m.skiva.as_str(), m.gnistor), (f["ord"].as_str().unwrap(), f["skiva"].as_str().unwrap(), f["gnistor"].as_bool().unwrap()), "ruta {i}");
                for (v, n) in [(m.tid, "tid"), (m.dy, "dy"), (m.x, "x"), (m.y, "y"), (m.d, "d"), (m.t0, "t0"), (m.t1, "t1"), (m.tilt, "tilt")] {
                    let a = (v - f[n].as_f64().unwrap()).abs(); assert!(a < 2e-3, "ruta {i} rad {} {n}: {v} mot {}", r.id, f[n]); storst = storst.max(a);
                }
            }
        }
        println!("titel och märken: största avvikelse {storst:.1e}");
    }
}
