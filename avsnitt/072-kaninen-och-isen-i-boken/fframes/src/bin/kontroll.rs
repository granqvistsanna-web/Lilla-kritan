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
    // korten: rotation.x och y mot facit (raden hittas på kortets x, z: första raden på platsen är kortet)
    let kort = bok072::korten::Korten::ny(&t, &u);
    let rad0 = &f["tider"][0]["m"];
    let mut vkort = (0., 0., String::new());
    for (namn, k) in &kort.kort {
        if namn.contains("skr") { continue; }
        let uk = u["kort"].as_array().unwrap().iter().find(|x| x["namn"] == namn.as_str()).unwrap();
        let rad = (0..rad0.as_array().unwrap().len()).find(|&i| { let m = &f["tider"][120]["m"][i]; (m[0].as_f64().unwrap() - uk["x"].as_f64().unwrap()).abs() < 1e-4 && (m[2].as_f64().unwrap() - uk["z"].as_f64().unwrap()).abs() < 1e-4 }).unwrap();
        for r in f["tider"].as_array().unwrap() {
            let tt = r["t"].as_f64().unwrap(); let m = &r["m"][rad];
            let (rx, y) = kritan::bok::vik(k, kort.fall.e(k, tt, None));
            let jrx = 2. * m[3].as_f64().unwrap().atan2(m[6].as_f64().unwrap());
            let fel = (rx - jrx).abs().max((y - m[1].as_f64().unwrap()).abs());
            if fel > vkort.0 { vkort = (fel, tt, namn.clone()); }
        }
    }
    println!("  korten    {:.4} @ {} ({})", vkort.0, vkort.1, vkort.2);
    // pärmen (rad 14) och kaninens kort (rad 72, världsvinkeln = vik(FIG) när kaninen inte lutar)
    let (mut vparm, mut vfig) = ((0., 0.), (0., 0.));
    for r in f["tider"].as_array().unwrap() {
        let tt = r["t"].as_f64().unwrap();
        let rx = |i: usize| 2. * r["m"][i][3].as_f64().unwrap().atan2(r["m"][i][6].as_f64().unwrap());
        mx(&mut vparm, (kort.fall.parm(tt) - rx(14)).abs(), tt);
        let mut fig = kort.fig.clone(); fig.y = t.kanin(tt)[1];
        let (frx, _) = kritan::bok::vik(&fig, kort.fall.e(&fig, tt, None));
        if r["m"][72][4].as_f64().unwrap().abs() < 1e-3 && r["m"][72][5].as_f64().unwrap().abs() < 1e-3 { mx(&mut vfig, (frx - rx(72)).abs(), tt); }
    }
    println!("  pärmen    {:.4} rad @ {}", vparm.0, vparm.1);
    println!("  kaninkort {:.4} rad @ {}", vfig.0, vfig.1);
    println!("största fel (värde @ t):");
    println!("  kaninen   {:.4} m @ {}", vk.0, vk.1);
    println!("  fågeln    {:.4} m @ {}", va.0, va.1);
    println!("  kameran   {:.4} m @ {}", vp.0, vp.1);
    println!("  riktning  {:.4}   @ {}", vr.0, vr.1);
    println!("  fov       {:.3}°  @ {}", vf.0, vf.1);
}
