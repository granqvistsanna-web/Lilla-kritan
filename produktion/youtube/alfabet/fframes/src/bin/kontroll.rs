//! Talen mot JS: node facit.mjs abc-q-recept-3 && cargo run --release --bin kontroll      (en eller flera delar: -- 4 5)
//! Delarna får samma starttider som i JS. Skriver största skillnaden per del och storhet, med tiden, och ljudlistan rad för rad.
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use abc::{bild::Ritare, bokstaver, film::Film};
use serde_json::Value as V;
use std::collections::{BTreeMap, HashMap};

fn tal(s: &str) -> Vec<f64> { s.split(|c: char| !(c.is_ascii_digit() || c == '.' || c == '-' || c == 'e')).filter_map(|x| x.parse().ok()).collect() }
/// en transform ("translate(..) rotate(..) scale(..)") → punkten p flyttad
fn flyttad(tr: &str, [mut x, mut y]: [f64; 2]) -> [f64; 2] {
    for del in tr.rsplit(')').filter(|d| d.contains('(')) {
        let (n, a) = del.split_once('(').unwrap(); let a = tal(a);
        (x, y) = match n.trim() { "translate" => (x + a[0], y + a.get(1).unwrap_or(&0.)), "scale" => (x * a[0], y * a.get(1).unwrap_or(&a[0])),
            "rotate" => { let (cx, cy) = (a.get(1).copied().unwrap_or(0.), a.get(2).copied().unwrap_or(0.)); let (s, c) = a[0].to_radians().sin_cos(); (cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c) }
            _ => (a[0] * x + a[2] * y + a[4], a[1] * x + a[3] * y + a[5]) };
    }
    [x, y]
}

struct Matt(BTreeMap<(String, String), (f64, f64, String)>);
impl Matt {
    fn m(&mut self, del: &str, vad: &str, t: f64, a: f64, b: f64) { let d = (a - b).abs(); let e = self.0.entry((del.into(), vad.into())).or_insert((-1., 0., String::new())); if d > e.0 { *e = (d, t, format!("{a:.3} mot {b:.3}")); } }
}

fn main() {
    let fil = concat!(env!("CARGO_MANIFEST_DIR"), "/prov/abc-q-recept-3/facit.json");
    let j: V = serde_json::from_str(&std::fs::read_to_string(fil).expect("kör node facit.mjs abc-q-recept-3 först")).unwrap();
    let (delar, nul) = (&j["DELAR"], j["TIDER"]["NULEKER"].as_f64().unwrap() - 0.3); let d = |n: &str, i: usize| delar[n][i].as_f64().unwrap();
    // [del, från, till] i JS tid
    let spann = [("1", 0., d("2", 0)), ("4", d("4", 0), d("5", 0)), ("5", d("5", 0), d("6", 0)), ("7", nul, d("6", 1)), ("8", d("6", 1), j["DURATION"].as_f64().unwrap())];
    let vill: Vec<String> = std::env::args().skip(1).collect();
    let spann: Vec<_> = spann.into_iter().filter(|s| vill.is_empty() || vill.iter().any(|v| v == s.0)).collect();
    let f: Film = bokstaver::film("q", HashMap::from([("4".into(), d("4", 0)), ("7".into(), nul)]));
    let r = Ritare::ny("q");
    println!("delarnas starter: {:?}\nslut {:.4} mot {:.4}", f.delar, f.slut, j["DURATION"]);
    let mut m = Matt(BTreeMap::new());
    let namn = ["quilt", "kudde", "quokka", "quetzal"];
    for x in j["tider"].as_array().unwrap() {
        let t = x["t"].as_f64().unwrap(); let Some(&(del, ..)) = spann.iter().find(|s| t >= s.1 && t < s.2) else { continue };
        let q = f.ruta(t); let v = |v: &V| v.as_f64().unwrap_or(0.);
        for i in 0..3 { m.m(del, if i < 2 { "kamera px" } else { "kamera zoom" }, t, q.kam[i], v(&x["kam"][i])); }
        for (k, o) in q.kloss.iter().zip(x["kloss"].as_array().unwrap()) {
            let syns = o["syns"].as_bool().unwrap(); m.m(del, "kloss syns", t, k.o.syns as u8 as f64, syns as u8 as f64); if !(syns && k.o.syns) { continue; }
            for (a, n) in [(k.o.x, "x"), (k.o.y, "y"), (k.o.z, "z"), (k.o.s, "s"), (k.luft, "luft")] { m.m(del, "kloss px", t, a, v(&o[n])); }
            for (a, n) in [(k.o.rx, "rx"), (k.o.ry, "ry"), (k.o.rz, "rz")] { m.m(del, "kloss rad", t, a, v(&o[n])); }
            for (a, n) in [(k.o.sx, "sx"), (k.o.sy, "sy"), (k.o.form, "form"), (k.o.tra, "tra"), (k.o.k, "k")] { m.m(del, "kloss övrigt", t, a, o[n].as_f64().unwrap_or(if n == "tra" { 0. } else { 1. })); }
        }
        for (i, n) in namn.iter().enumerate() {
            let (s, o) = (&q.sak[i], &x["sak"][n]); let syns = o["syns"].as_bool().unwrap();
            // figurerna är platshållare: i JS finns de också i delarna som inte är med (2, 3, 6)
            m.m(del, &format!("{n} syns"), t, s.syns as u8 as f64, syns as u8 as f64); if !(syns && s.syns) { continue; }
            for (a, b) in s.m.iter().zip(tal(o["m"].as_str().unwrap())) .skip(4) { m.m(del, &format!("{n} px"), t, *a, b); }
            for (a, b) in s.m.iter().zip(tal(o["m"].as_str().unwrap())).take(4) { m.m(del, &format!("{n} skala"), t, *a, b); }
            m.m(del, &format!("{n} svar"), t, s.b, v(&o["b"])); m.m(del, &format!("{n} fyllning r"), t, s.fyll, v(&o["fyll"]));
            let a = flyttad(&s.liv, [100., -250.]); let b = flyttad(o["liv"].as_str().unwrap(), [100., -250.]);
            if *n == "kudde" || *n == "quilt" { m.m(del, &format!("{n} rörelse px"), t, (a[0] - b[0]).hypot(a[1] - b[1]), 0.); }
            m.m(del, &format!("{n} vagga grader"), t, s.vagga, tal(o["vagga"].as_str().unwrap()).first().copied().unwrap_or(0.));
            for (a, b) in s.mark.iter().zip(o["mark"].as_array().unwrap()) { let (ia, ib) = (a[3], v(&b[4])); m.m(del, &format!("{n} skugga op"), t, ia, ib); if ia.min(ib) > 0.01 { for (p, i) in [(0, 0), (1, 1), (2, 2)] { m.m(del, &format!("{n} skugga px"), t, a[p], v(&b[i])); } } }
        }
        let (k, o) = (&q.krita, &x["krita"]); m.m(del, "krita syns", t, k.syns as u8 as f64, o["syns"].as_bool().unwrap() as u8 as f64);
        if k.syns { m.m(del, "krita px", t, k.p[0], v(&o["p"][0])); m.m(del, "krita px", t, k.p[1], v(&o["p"][1])); m.m(del, "krita grader", t, k.v, v(&o["v"])); }
        let kk = r.klosskrita_vid(&f, &q.kloss[0].o, q.kam, t); m.m(del, "klosskrita syns", t, kk.is_some() as u8 as f64, !x["klosskrita"].is_null() as u8 as f64);
        if let (Some(a), false) = (kk, x["klosskrita"].is_null()) { let o = &x["klosskrita"]; m.m(del, "klosskrita px", t, a[0], v(&o["x"])); m.m(del, "klosskrita px", t, a[1], v(&o["y"])); }
        let an = abc::bild::ogon_vid(&f, &q.kloss[0].o, q.kam, t); m.m(del, "ansikte syns", t, an.is_some() as u8 as f64, !x["ansikte"].is_null() as u8 as f64);
        if let (Some(a), false) = (an, x["ansikte"].is_null()) { for i in 0..2 { for z in 0..4 { m.m(del, "ögon px", t, a[i][z], v(&x["ansikte"]["oga"][i][z])); } } }
        let kula = f.disco.kula < t && t > 0. && f.disco.start > 0.; if kula && !x["kula"].is_null() { let b = tal(x["kula"].as_str().unwrap()); let (a, y) = abc::disco::kula_vid(&f, t); m.m(del, "kula", t, a, b[0]); m.m(del, "kula", t, y, b[4]); }
        if !x["fdans"].is_null() { for n in 0..2 { let b = &x["fdans"]["fig"][n]; let a = abc::disco::fd_transform(&f, n, t); m.m(del, "bokstäverna syns", t, a.is_some() as u8 as f64, !b.is_null() as u8 as f64);
            if let (Some((tr, _, _)), Some(b)) = (a, b.as_str()) { for p in [[0., 0.], [200., 300.]] { let (a, b) = (flyttad(&tr, p), flyttad(b, p)); m.m(del, "bokstäverna px", t, (a[0] - b[0]).hypot(a[1] - b[1]), 0.); } } } }
    }
    let mut forra = String::new();
    for ((del, vad), (d, t, s)) in &m.0 { if *del != forra { println!("\ndel {del}"); forra = del.clone(); } println!("  {}{vad:<22} {d:>9.4}   vid {t:.1}  {s}", if *d > 0.05 { "* " } else { "  " }); }

    // ljudet: varje rad i JS inom delarna mot närmaste med samma fil
    let i_del = |t: f64| spann.iter().any(|s| t >= s.1 - 0.7 && t < s.2);
    let mut vara: Vec<_> = f.ljud.iter().filter(|l| i_del(l.t)).collect(); let (mut n, mut st, mut sv) = (0, 0f64, 0f64); println!("\nljudet");
    for l in j["LJUD"].as_array().unwrap() { let (t, fil) = (l["t"].as_f64().unwrap(), l["fil"].as_str().unwrap()); if !i_del(t) { continue; }
        let Some((i, a)) = vara.iter().enumerate().filter(|(_, a)| a.fil == fil && (a.t - t).abs() < 0.3).min_by(|a, b| (a.1.t - t).abs().total_cmp(&(b.1.t - t).abs())) else { println!("  saknas {t:.3} {fil}"); continue };
        st = st.max((a.t - t).abs()); sv = sv.max((a.vol - l["vol"].as_f64().unwrap()).abs()); n += 1;
        for (x, k) in [(a.langd, "langd"), (a.fade, "fade"), (a.fade_in, "fadeIn")] { let b = l[k].as_f64(); if x.unwrap_or(-1.) - b.unwrap_or(-1.) > 0.002 || b.unwrap_or(-1.) - x.unwrap_or(-1.) > 0.002 { println!("  {k} {t:.3} {fil}: {x:?} mot {b:?}"); } }
        if a.slinga != (l["loop"] == V::Bool(true)) { println!("  slinga {t:.3} {fil}"); }
        vara.remove(i);
    }
    for a in vara { println!("  extra {:.3} {}", a.t, a.fil); }
    println!("  {n} rader lika, största skillnad {st:.4} s, volym {sv:.4}");
}
