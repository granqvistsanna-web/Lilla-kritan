//! Körs av jamfor.mjs: ritar lägena i ut/prov/lagen.json till ut/prov/rs-<i>.png och sparar skarm()-punkterna.
use abc_klossar::{Kam, Kloss, Klossar, skarm};
use serde_json::{Value, json};

fn main() {
    let bokstav = std::env::args().nth(1).unwrap_or("q".into());
    let ut = format!("{}/ut", env!("CARGO_MANIFEST_DIR"));
    let k = Klossar::ny(&format!("{ut}/{bokstav}"));
    let lagen: Value = serde_json::from_str(&std::fs::read_to_string(format!("{ut}/prov/lagen.json")).unwrap()).unwrap();
    let (punkter, tal) = (lagen["punkter"].as_array().unwrap(), |v: &Value, n: &str, d: f64| v[n].as_f64().unwrap_or(d));
    let mut skarmar = vec![];
    for (i, l) in lagen["lagen"].as_array().unwrap().iter().enumerate() {
        let kam = Kam { x: tal(&l["kam"], "x", 960.), y: tal(&l["kam"], "y", 540.), zoom: tal(&l["kam"], "zoom", 1.) };
        let klossar: Vec<Kloss> = l["klossar"].as_array().unwrap().iter().enumerate().map(|(n, v)| {
            let d = Kloss::default();
            let mut o = Kloss { x: tal(v, "x", 0.), y: tal(v, "y", 0.), z: tal(v, "z", 0.), s: tal(v, "s", 0.), rx: tal(v, "rx", 0.), ry: tal(v, "ry", 0.), rz: tal(v, "rz", 0.),
                sx: tal(v, "sx", 1.), sy: tal(v, "sy", 1.), k: tal(v, "k", d.k), form: tal(v, "form", d.form), tra: tal(v, "tra", d.tra), syns: v["syns"].as_bool().unwrap_or(true), ..d };
            o.sz = k.sz(n, o.tra);
            o
        }).collect();
        let (scen, cam) = k.bild(&klossar, &kam);
        let t = std::time::Instant::now();
        let px = k.renderer().render_pixels(&scen, &cam);
        let ms = t.elapsed().as_secs_f64() * 1000.;
        image::RgbaImage::from_raw(1920, 1080, px.to_straight_rgba()).unwrap().save(format!("{ut}/prov/rs-{i}.png")).unwrap();
        println!("{i}: {ms:.0} ms{}", if k.renderer().uses_gpu() { "" } else { " (CPU)" });
        skarmar.push(klossar.iter().map(|o| punkter.iter().map(|p| skarm(o, &kam, p[0].as_f64().unwrap(), p[1].as_f64().unwrap())).collect::<Vec<_>>()).collect::<Vec<_>>());
    }
    std::fs::write(format!("{ut}/prov/rs-skarm.json"), json!(skarmar).to_string()).unwrap();
}
