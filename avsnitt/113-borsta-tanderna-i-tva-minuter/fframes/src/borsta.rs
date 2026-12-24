//! Borstningen ur verktyg/rigg-motor.js (borstDel och slingan borsta), rad för rad, för v2-riggarna i Rust.
//! n = tänder per rad (4, alligatorn 8). Filmen (video.rs) bygger sina egna, taktbundna delar av `gap` och `hall`.
//! Provet längst ner jämför slingan med figurprovets r-borsta-fall (produktion/fframes-bok/prov/figur/fall/).
use kritan::rigg::{Ansikte, Pose, Rigg, kl, mix, mjuk};
use serde_json::{Value, json};
use std::f64::consts::PI;

/// o i borstDel: ner = hur långt borsten sänks (px i figurens ruta), at = var i sidled, glans = när stjärnan kommer i Klar
pub struct Val { pub ner: f64, pub at: f64, pub glans: f64 }
impl Default for Val { fn default() -> Self { Val { ner: 185., at: 0.55, glans: 1.1 } } }

#[derive(Clone, Copy, PartialEq)]
pub enum Del { Upp, Skrubba, Uppe, Nere, Klar }

/// tandX(): tändernas mitt i sidled, i delar av munnens halva bredd
pub fn tand_x(n: usize) -> Vec<f64> { (0..n).map(|j| (j as f64 + 0.5 - n as f64 / 2.) * 1.7 / n as f64).collect() }

/// gapet med tänderna (0 matt … 1 vit, övre raden först), blicken och de glada ögonen
pub fn gap(r: &Rigg, tander: Vec<f64>, titt: [f64; 2], blund: f64) -> Ansikte {
    let mut f = r.uttryck("gapar");
    f.ovrigt.insert("tander".into(), json!(tander));
    f.titt = titt; f.glad = [blund; 2];
    f
}
/// posen borstar med borsten i (x, y) över munnen (−1 … 1) och resten av borstens tal (borstV, borstNer, skum, bubblor)
pub fn hall(r: &Rigg, x: f64, y: f64, mer: &[(&str, Value)]) -> Pose {
    let mut p = r.pose("borstar");
    p.ovrigt.insert("borstX".into(), json!(x)); p.ovrigt.insert("borstY".into(), json!(y));
    for (k, v) in mer { p.ovrigt.insert((*k).into(), v.clone()); }
    p
}

/// borstDel(del, tl, d, o): tl = sekunder in i delen, d = delens längd
pub fn borst_del(r: &Rigg, n: usize, del: Del, tl: f64, d: f64, o: &Val) -> (Ansikte, Pose) {
    let (u, gn) = (kl(0., 1., tl / d), (2. * PI * 2.6 * tl).sin());
    let rad = |v: f64| vec![v; n];
    let bubb = |k: f64| json!({ "k": k, "t": tl + match del { Del::Uppe => 3.1, Del::Nere => 5.3, Del::Klar => 7.9, _ => 0. } });
    match del {
        Del::Upp => {   // väntar sänkt, kommer upp de sista 0,7 s
            let k = mjuk(kl(0., 1., (tl - (d - 0.7)) / 0.6));
            (gap(r, rad(0.).repeat(2), [-0.8 * k, -4. + 5. * k], 0.), hall(r, mix(o.at, -0.2, k), 0., &[("borstNer", json!(o.ner * (1. - k))), ("borstV", json!(0.))]))
        }
        Del::Skrubba => {
            let (ut, fas) = (mjuk(kl(0., 1., (d - tl) / 0.5)), 2. * PI * (tl - 0.2).max(0.) / 2.8);
            let (x, in_) = (mix(-0.6375, -0.2 + 0.55 * fas.sin(), ut) + 0.05 * gn, mjuk(kl(0., 1., tl / 0.2)));
            (gap(r, rad(0.).repeat(2), [4. * x, 1.], mjuk(kl(0., 1., (tl - 0.15) / 0.35))),
             hall(r, mix(-0.2, x, in_), 0., &[("borstV", json!(1.5 * gn)), ("skum", json!(mix(0.6, mjuk(kl(0., 1., (tl - 0.4) / 0.8)), ut))), ("bubblor", bubb(mjuk(kl(0., 1., (tl - 0.5) / 0.6))))]))
        }
        Del::Uppe | Del::Nere => {
            let (upp, s) = (del == Del::Uppe, if del == Del::Uppe { 1. } else { -1. });
            // 0–12 %: borsten flyttar sig till radens början, 12–92 %: glider längs raden, sedan stilla
            let (k0, g) = (mjuk(kl(0., 1., u / 0.12)), kl(0., 1., (u - 0.12) / 0.8));
            let gg = 0.7 * g + 0.3 * mjuk(g);
            let x = if upp { mix(mix(-0.6375, -0.85, k0), 0.85, gg) } else { mix(0.85, -0.85, gg) };
            let xg = -s * 0.85 + s * 1.7 * gg;
            let tander: Vec<f64> = tand_x(n).iter().map(|tx| mjuk(kl(0., 1., s * (xg - tx) / 0.16 + 0.5))).collect();
            (gap(r, if upp { [tander, rad(0.)].concat() } else { [rad(1.), tander].concat() }, [4. * x, if upp { mix(1., -2., k0) } else { mix(-2., 3., k0) }], 1.),
             hall(r, x + 0.03 * gn * mjuk(kl(0., 1., g / 0.08)) * mjuk(kl(0., 1., (1. - g) / 0.08)), if upp { -k0 } else { mix(-1., 1., k0) },
                &[("borstV", json!(1.5 * gn)), ("skum", json!(0.6)), ("bubblor", bubb(1.))]))
        }
        Del::Klar => {   // borsten sjunker (0–0,5 s), munnen går till tandleendet (0,3–0,8 s), stjärnan i 0,7 s
            let (bort, le, gl) = (kl(0., 1., tl / 0.5), mjuk(kl(0., 1., (tl - 0.3) / 0.5)), kl(0., 1., (tl - o.glans) / 0.7));
            (leende(r, n, le, gl), hall(r, mix(-0.85, o.at, mjuk(bort)), 1., &[("borstNer", json!(o.ner * bort * bort)), ("borstV", json!(0.)), ("skum", json!(0.6 * (1. - mjuk(bort)))), ("bubblor", bubb(1. - mjuk(kl(0., 1., tl / 0.8))))]))
        }
    }
}
/// från det blundande gapet med vita tänder (le 0) till tandleendet flinar (le 1), med glansstjärnan gl 0–1
pub fn leende(r: &Rigg, n: usize, le: f64, gl: f64) -> Ansikte {
    let mut fl = r.uttryck("flinar");
    fl.ovrigt.insert("tander".into(), json!(vec![1.; 2 * n]));
    let mut f = r.blanda(&gap(r, vec![1.; 2 * n], [-3.4, 3.], 1.), &fl, le);
    f.ovrigt.insert("glimt".into(), json!(gl));
    f
}

const BORSTA: [(Del, f64); 5] = [(Del::Upp, 1.5), (Del::Skrubba, 3.4), (Del::Uppe, 2.6), (Del::Nere, 2.6), (Del::Klar, 2.9)];
/// borsta(t): hela borstningen i en slinga (13 s); munnen öppnas först och stängs sist (0,4 s), så att varvet går ihop
pub fn borsta(r: &Rigg, n: usize, t: f64) -> (Ansikte, Pose) {
    let mut tt = t % 13.;
    for (del, d) in BORSTA {
        if tt < d || del == Del::Klar {
            let (f, p) = borst_del(r, n, del, tt, d, &Val::default());
            let k = match del { Del::Upp => mjuk(kl(0., 1., tt / 0.4)), Del::Klar => mjuk(kl(0., 1., (d - tt) / 0.4)), _ => 1. };
            if k >= 1. { return (f, p); }
            let mut b = r.blanda(&r.neutral(), &f, k);
            b.ovrigt.insert("tander".into(), f.ovrigt["tander"].clone());
            return (b, p);
        }
        tt -= d;
    }
    unreachable!()
}

#[cfg(test)]
mod test {
    use super::*;
    /// alla tal i fallet finns i vårt värde, lika inom 1e-9 (utom nycklarna i `utom`)
    fn lika(vad: &str, fall: &Value, vart: &Value, utom: &[&str]) {
        for (k, v) in fall.as_object().unwrap() {
            if utom.contains(&k.as_str()) { continue; }
            let tal = |x: &Value| -> Vec<f64> { match x { Value::Array(a) => a.iter().filter_map(Value::as_f64).collect(), Value::Object(o) => o.values().filter_map(Value::as_f64).collect(), _ => x.as_f64().into_iter().collect() } };
            let (a, b) = (tal(v), tal(&vart[k]));
            assert!(a.len() == b.len() && a.iter().zip(&b).all(|(x, y)| (x - y).abs() < 1e-9), "{vad} {k}: facit {v} vårt {}", vart[k]);
        }
    }
    #[test]
    fn som_figurprovet() {
        let dir = concat!(env!("CARGO_MANIFEST_DIR"), "/../../../produktion/fframes-bok/prov/figur/fall");
        for (mapp, n) in [("lejonet-lage", 4), ("zebran-zebbe", 4), ("alligatorn-allie", 8)] {
            let fall: Value = serde_json::from_str(&std::fs::read_to_string(format!("{dir}/{mapp}.json")).unwrap()).unwrap();
            let r = kritan::v2::rigg(mapp).unwrap();
            let mut antal = 0;
            for t in [0.8, 2.2, 4.0, 6.0, 8.0, 11.5] {
                let namn = format!("r-borsta-{t}");
                let Some(x) = fall["fall"].as_array().unwrap().iter().find(|x| x["n"] == namn.as_str()) else { continue };
                let (f, p) = borsta(&r, n, t);
                lika(&format!("{mapp} {namn} f"), &x["f"], &serde_json::to_value(&f).unwrap(), &["namn", "armar"]);
                lika(&format!("{mapp} {namn} p"), &x["p"], &serde_json::to_value(&p).unwrap(), &[]);
                antal += 1;
            }
            assert_eq!(antal, 6, "{mapp}: alla sex r-borsta-fall ska finnas");
        }
    }
}
