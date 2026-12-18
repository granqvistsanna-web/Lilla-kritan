//! Jämför Rust med facit/facit.json (three.js-scenen var 0,5 s): kaninens och fågelns plats och kameran.
//! Kör: cargo run --release --bin kontroll   (från avsnittets fframes-mapp)
use bok072::{kamera072, tider::Tider};
use serde_json::Value;

fn main() {
    let t = Tider::las(&std::fs::read_to_string("data/rader.json").unwrap());
    let f: Value = serde_json::from_str(&std::fs::read_to_string("facit/facit.json").unwrap()).unwrap();
    let u: Value = serde_json::from_str(&std::fs::read_to_string("data/uppslag.json").unwrap()).unwrap();
    let sl = &u["slutet"]; let c = [0, 1, 2].map(|i| sl["C"][i].as_f64().unwrap());
    let k = kamera072::kamera(&t, c, sl["DJ"].as_f64().unwrap());
    let (mut vk, mut va, mut vp, mut vr, mut vf) = ((0., 0.), (0., 0.), (0., 0.), (0., 0.), (0., 0.));
    let mx = |v: &mut (f64, f64), d: f64, tt: f64| if d > v.0 { *v = (d, tt) };
    for r in f["tider"].as_array().unwrap() {
        let tt = r["t"].as_f64().unwrap();
        let ko = &r["kontakt"];
        let v3 = |x: &Value| [x[0].as_f64().unwrap(), x[1].as_f64().unwrap(), x[2].as_f64().unwrap()];
        let d = |a: [f64; 3], b: [f64; 3]| ((a[0] - b[0]).powi(2) + (a[1] - b[1]).powi(2) + (a[2] - b[2]).powi(2)).sqrt();
        mx(&mut vk, d(t.kanin(tt), v3(&ko["kanin"])), tt);
        let a = t.ank_lage(tt);
        if a.syns { mx(&mut va, d([a.x, a.y, a.z], v3(&ko["anka"])), tt); }
        if tt < f["DURATION"].as_f64().unwrap() {
            let c = k.vid(tt);
            let kam = &r["kam"];
            { let dp = d(c.pos, v3(&kam["pos"])); if dp > 0.002 { println!("  kamera {tt:.3}: {dp:.4} rust {:?} js {:?}", c.pos, v3(&kam["pos"])); } mx(&mut vp, dp, tt); }
            mx(&mut vf, (c.fov - kam["fov"].as_f64().unwrap()).abs(), tt);
            // blickriktningen ur kvaternionen (kamerans -z)
            let q = &kam["kvat"]; let (x, y, z, w) = (q[0].as_f64().unwrap(), q[1].as_f64().unwrap(), q[2].as_f64().unwrap(), q[3].as_f64().unwrap());
            let fram = [-2. * (x * z + w * y), -2. * (y * z - w * x), -(1. - 2. * (x * x + y * y))];
            let dir = kritan::kamera::norm(kritan::kamera::sub(c.mal, c.pos));
            mx(&mut vr, d(dir, fram), tt);
        }
    }
    println!("största fel (värde @ t):");
    println!("  kaninen   {:.4} m @ {}", vk.0, vk.1);
    println!("  fågeln    {:.4} m @ {}", va.0, va.1);
    println!("  kameran   {:.4} m @ {}", vp.0, vp.1);
    println!("  riktning  {:.4}   @ {}", vr.0, vr.1);
    println!("  fov       {:.3}°  @ {}", vf.0, vf.1);
}
