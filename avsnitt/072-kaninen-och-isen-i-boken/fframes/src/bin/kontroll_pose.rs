//! Jämför kaninens (f, p) ur kanin::pose med fig i facit/facit.json, varje talfält i Ansikte och Pose, alla tider.
//! Kör: cargo run --release --bin kontroll_pose   (från avsnittets fframes-mapp)
use bok072::{kanin, tider::Tider};
use kritan::rigg::Rigg;
use serde_json::Value;

/// platta ut till (fältnamn, tal)
fn platt(v: &Value, namn: &str, ut: &mut Vec<(String, f64)>) {
    match v {
        Value::Number(x) => ut.push((namn.into(), x.as_f64().unwrap())),
        Value::Array(a) => for (i, x) in a.iter().enumerate() { platt(x, &format!("{namn}[{i}]"), ut) },
        Value::Object(o) => for (k, x) in o { platt(x, &format!("{namn}.{k}"), ut) },
        _ => {}
    }
}

fn main() {
    let t = Tider::las(&std::fs::read_to_string("data/rader.json").unwrap());
    let r = Rigg::kanel();
    let facit: Value = serde_json::from_str(&std::fs::read_to_string("facit/facit.json").unwrap()).unwrap();
    let mut varst: Vec<(String, f64, f64, f64, f64)> = vec![];   // fält, fel, t, rust, js
    let mut n = 0;
    for rad in facit["tider"].as_array().unwrap() {
        let tid = rad["t"].as_f64().unwrap();
        let (f, p) = kanin::pose(&t, &r, tid);
        for (del, rust) in [("f", serde_json::to_value(&f).unwrap()), ("p", serde_json::to_value(&p).unwrap())] {
            let mut ut = vec![];
            platt(&rust, del, &mut ut);
            for (namn, x) in ut {
                let sti: Vec<&str> = namn.split(['.', '[', ']']).filter(|s| !s.is_empty()).collect();
                let mut j = &rad["fig"];
                for s in &sti { j = match s.parse::<usize>() { Ok(i) => &j[i], Err(_) => &j[*s] }; }
                let js = j.as_f64().unwrap_or(f64::NAN);
                let fel = (x - js).abs();
                let fel = if fel.is_nan() { f64::INFINITY } else { fel };
                n += 1;
                match varst.iter_mut().find(|v| v.0 == namn) { Some(v) => if fel > v.1 { *v = (namn.clone(), fel, tid, x, js) }, None => varst.push((namn, fel, tid, x, js)) }
            }
        }
    }
    varst.sort_by(|a, b| b.1.partial_cmp(&a.1).unwrap());
    println!("{} tider, {n} tal jämförda. Största fel per fält:", facit["tider"].as_array().unwrap().len());
    for v in varst.iter().take(15) { println!("  {:<12} {:.3e} @ {:.3}  rust {} js {}", v.0, v.1, v.2, v.3, v.4); }
    let ok = varst[0].1 < 1e-6;
    println!("{} största fel {:.3e} ({} @ {:.3})", if ok { "OK" } else { "FEL" }, varst[0].1, varst[0].0, varst[0].2);
}
