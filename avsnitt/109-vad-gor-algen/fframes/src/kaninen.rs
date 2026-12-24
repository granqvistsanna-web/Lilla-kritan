//! Kaninens rörelser i 109, porterade ur scener/papperet/kanin.js: raderna 25s–38, den röda spaden i tassen, sandkornen och högarna.
//! Funktionerna heter som i JS, så att de går att läsa bredvid varandra. Riggens delar (vila, vinka, hoppa …) ligger i kritan::rigg,
//! ritningen i kanin.rs.
//!   kanin(t, kam): en bildruta (window.data), kam = älgens kamera · hogar(): sandhögarnas rutor (VARLD)
//! Testet längst ner jämför allt med JS-scenens tal i data/ (exportera.mjs).
use crate::rader::{HOPP37, S, SANDY, rad, rad_vid};
use crate::video::{Kam, Kanin};
use kritan::rigg::{Ansikte, Pose, Rigg, in_ut, kl, liv, mix, mjuk, puls};
use std::{f64::consts::PI, sync::LazyLock};

type Fp = (Ansikte, Pose);
static R: LazyLock<Rigg> = LazyLock::new(Rigg::kanel_sidan);
const LADAN: [f64; 2] = [S.sand + 180., SANDY];     // i sandlådan
const BREDVID: [f64; 2] = [S.sand + 1890., 900.];  // bredvid den (hoppen)
const HOGX: f64 = S.sand - 385.;                   // älgens hög
const HOGY: f64 = SANDY + 43.;                     // högarnas underkant: strax framför fötterna

fn e(x: f64, a: f64, b: f64) -> f64 { mjuk((x - a) / (b - a)) }
fn stund(x: f64, a: f64, b: f64, d: f64) -> f64 { e(x, a, a + d) * (1. - e(x, b - d, b)) }

// ---- byggstenar ----
/// blanda(f, u, 1) med blicken titt
fn min(u: &str, titt: [f64; 2]) -> Ansikte { Ansikte { titt, ..R.uttryck(u) } }
fn bl(a: Fp, b: Fp, k: f64) -> Fp { if k <= 0. { a } else if k >= 1. { b } else { (R.blanda(&a.0, &b.0, k), R.blanda_pose(&a.1, &b.1, k)) } }
fn lev((f, p): Fp, t: f64) -> Fp { let (f, p) = R.vila(&f, &p, t); (R.blinka(&f, t), p) }
/// MOT(u): tittar på älgen (till vänster)
fn mot(u: &str) -> Fp { (min(u, [-8., 0.]), Pose { rikt: -0.4, ..R.pose0() }) }

/// En rad vid en tid: platsen, figuren, spaden [handens höjd, vinkel] och kornens tid (av utanför 0–1)
struct Lage { pos: [f64; 2], fp: Fp, sp: Option<[f64; 2]>, korn: f64 }
fn bredvid(fp: Fp) -> Lage { Lage { pos: BREDVID, fp, sp: None, korn: -1. } }
/// gräver (1,3 s per tag): bladet nere i högen, lyfter och kastar, sandkornen flyger. k 0–1 hur mycket den gräver (0 = spaden står i sanden)
fn grav(t: f64, u: &str, k: f64) -> Lage {
    let c = (((t - rad("25s").t) / 1.3) % 1. + 1.) % 1.;
    let a = e(c, 0.35, 0.55) * (1. - e(c, 0.7, 1.)) * k;
    let p = Pose { strack: -0.04 - 0.02 * puls(c, 0., 0.3) * k + 0.015 * a, ..R.blanda_pose(&R.pose0(), &R.pose("huka"), 0.5) };
    Lage { pos: LADAN, fp: (R.uttryck(u), p), sp: Some([mix(-24., 2., a), mix(-8., -28., a)]), korn: if k > 0.5 { (c - 0.5) / 0.4 } else { -1. } }
}
/// rad 37: hukar, 1 s i luften, landar
fn hopp(s: f64) -> Fp {
    let [a, b] = HOPP37;
    let tau = if s < (a + b) / 2. + 0.5 { a } else { b };
    let (f, p) = R.hoppa(kl(0., 1.65, 0.35 + s - tau), |_| 32.);
    (Ansikte { armar: R.neutral().armar, ..f }, p)
}

// ---- raderna ---- (s sekunder in i raden, t filmens tid)
fn lage(id: &str, s: f64, t: f64) -> Option<Lage> {
    Some(match id {
        "25s" | "27" | "30" | "31" | "33" => grav(t, "glad", 1.),
        "26" => { let (mut g, v) = (grav(t, "glad", 1. - e(s, 1.6, 1.9)), in_ut(s - 2.6, 1.8, 0.35));   // slutar gräva, ser älgen, vinkar med den fria tassen
            let ser = (R.blinka(&min("jatteglad", [-8., 0.]), t), Pose { rikt: -0.35, oron: [-6., -6.], ..g.fp.1.clone() });
            g.fp = bl(g.fp, ser, e(s, 1.9, 2.05));
            if v > 0. { g.fp = R.vinka(&g.fp.0, &g.fp.1, s - 2.6, v, 0); }
            g }
        "28" => { let (mut g, k) = (grav(t, "nyfiken", 1.), e(s, 0., 0.3));   // stannar med spaden i luften
            g.sp = g.sp.map(|[h, v]| [mix(h, 18., k), mix(v, -40., k)]);
            if k > 0.2 { g.korn = -1.; }
            g }
        "29" if s >= 2.17 => grav(t, "jatteglad", 1.),   // klipp ut: gräver vidare
        "29" => { let (mut g, k) = (grav(t, "nyfiken", 0.), e(s, 0., 0.3));   // ruskar på öronen (nej)
            let r = (2. * PI * 1.67 * (s - 0.1)).sin() * stund(s, 0.1, 1.3, 0.2);
            g.fp = R.skaka_huvud(&g.fp.0, &g.fp.1, s - 0.1, 1.2, 2.);
            let o = &mut g.fp.1.oron; *o = [o[0] + 8. + 16. * r, o[1] + 8. - 16. * r];
            Lage { sp: Some([mix(18., -20., k), mix(-40., -10., k)]), korn: -1., ..g } }
        "32" => { let mut g = grav(t, "glad", 0.);   // tittar på älgen som gräver
            (g.fp.0.titt, g.fp.1.rikt) = ([-9., 0.], -0.3);
            Lage { fp: lev(g.fp, t), ..g } }
        "33s" => { let (mut g, k) = (grav(t, "glad", 1. - e(s, 0., 0.3)), e(s, 0.25, 0.4));   // de tittar på varandra
            g.fp.0 = Ansikte { titt: [-9. * e(s, 0.1, 0.35), 0.], ..R.blanda(&g.fp.0, &R.uttryck("jatteglad"), k) };
            g.fp.1.rikt = -0.3 * k;
            g }
        "34" | "36" => bredvid(lev(mot("glad"), t)),
        "35" => bredvid(bl(lev(mot("glad"), t), mot("jatteglad"), stund(s, 1.0, 2.6, 0.15))),
        "37" => bredvid(hopp(s)),
        "38" => { let (f, p) = lev(mot("glad"), t); bredvid(R.vinka(&f, &p, s - 0.5, in_ut(s - 0.5, 2.3, 0.35), 0)) }   // vinkar hej då med tassen närmast älgen
        _ => return None,
    })
}

/// sandkornen när kaninen kastar (kornL): [x, y, r, täckning]
fn korn_l(k: f64) -> Vec<[f64; 4]> {
    if k <= 0. || k >= 1. { return vec![]; }
    (0..9).map(|i| { let i = i as f64; let (a, r) = (-0.3 - i * 0.28, 95. * (0.5 + ((i * 0.618) % 1.) * 0.7) * (0.35 + 0.65 * k));
        [S.sand + 410. + a.cos() * r * 1.3, SANDY - 115. + a.sin() * r + 120. * k * k, 7. + (i % 3.) * 3., 1. - k * k * k] }).collect()
}
/// window.data(t, k): kaninen i filmens sekund t, k = älgens kamera (alg(t).kam)
pub fn kanin(t: f64, kam: &Kam) -> Kanin {
    let r = rad_vid(t);
    // älgens hög: växer när älgen tippar spaden (rad 32 och 33) och ligger sedan kvar
    let tippar = |id: &str| { let h = rad(id).t + 0.68 * rad(id).d; e(t, h, h + 0.3) };
    let h2 = 0.6 * tippar("32") + 0.4 * tippar("33");
    let mut ut = Kanin {
        tr: Some(format!("translate(960 1000) scale(0.7) translate(-512 {})", -R.fotter)),
        hog2: (h2 > 0.).then(|| format!("translate({HOGX} {HOGY}) scale({h2:.3}) translate({} {})", -HOGX, -HOGY)),
        boil: [2.5 / kam.z, (t * 6.).floor() % 50. + 1.],
        ..Default::default()
    };
    if let Some(st) = lage(&r.id, t - r.t, t) {
        let (mut f, mut p) = st.fp;
        if let Some([h, rot]) = st.sp {
            (f, p) = R.satt(&f, &p, 1, h, 1.);
            let [x, y] = R.tass(1, h);
            ut.spade = Some(format!("translate({} {}) rotate({rot}) scale(0.36) translate(-512 -150)", x + 6., y + 4.));
        }
        ut.syns = true;
        ut.plats = Some(format!("translate({} {}) translate(-960 -1000)", st.pos[0], st.pos[1]));
        ut.korn = korn_l(st.korn);
        ut.p = Some(liv(&f, &p, t));
        ut.f = Some(f);
    }
    ut
}
/// sandhögarna [x, y, bredd, höjd]: kaninens (hog1) och älgens (hog2)
pub fn hogar() -> ([f64; 4], [f64; 4]) {
    let hog = |x: f64, w: f64| [x - w / 2., HOGY - w * 0.24, w, w * 0.24];
    (hog(S.sand + 210., 520.), hog(HOGX, 620.))
}

#[cfg(test)]
mod test {
    use super::*;
    use serde_json::{Value, json};
    use std::collections::BTreeMap;

    // hjälparna är desamma som i alg.rs test
    fn las(f: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("{}/data/{f}", env!("CARGO_MANIFEST_DIR"))).expect("kör node exportera.mjs")).unwrap() }
    /// strängen med talen utbytta mot #, och talen
    fn tal(s: &str) -> (String, Vec<f64>) {
        let (mut skelett, mut ut, b, mut i) = (String::new(), vec![], s.as_bytes(), 0);
        while i < b.len() {
            let start = i;
            if b[i] == b'-' { i += 1; }
            while i < b.len() && (b[i].is_ascii_digit() || b[i] == b'.' || (b[i] == b'e' && i > start) || (b[i] == b'-' && b[i - 1] == b'e')) { i += 1; }
            if let Ok(v) = s[start..i].parse() { ut.push(v); skelett.push('#'); } else { i = start + 1; skelett.push(b[start] as char); }
        }
        (skelett, ut)
    }
    /// jämför två JSON-värden; tol ger toleransen för fältet (sökvägen utan index). Största avvikelsen per fält samlas i max.
    fn jamfor(vag: &str, vantat: &Value, fick: &Value, tol: &dyn Fn(&str) -> f64, max: &mut BTreeMap<String, f64>, fel: &mut Vec<String>) {
        let mut avvik = |d: f64| { let m = max.entry(vag.into()).or_default(); *m = m.max(d); d <= tol(vag) };
        match (vantat, fick) {
            (Value::Number(a), Value::Number(b)) => if !avvik((a.as_f64().unwrap() - b.as_f64().unwrap()).abs()) { fel.push(format!("{vag}: väntat {a}, fick {b}")) },
            (Value::Array(a), Value::Array(b)) if a.len() == b.len() => a.iter().zip(b).for_each(|(a, b)| jamfor(vag, a, b, tol, max, fel)),
            (Value::Object(a), Value::Object(b)) if a.keys().eq(b.keys()) => a.iter().for_each(|(k, a)| jamfor(&format!("{vag}.{k}"), a, &b[k], tol, max, fel)),
            (Value::String(a), Value::String(b)) => { let ((sa, ta), (sb, tb)) = (tal(a), tal(b));
                if sa != sb || !ta.iter().zip(&tb).all(|(x, y)| avvik((x - y).abs())) { fel.push(format!("{vag}: väntat {a}, fick {b}")) } }
            (a, b) => if a != b { fel.push(format!("{vag}: väntat {a}, fick {b}")) },
        }
    }
    fn klart(namn: &str, max: BTreeMap<String, f64>, fel: Vec<String>) {
        println!("{namn}: {} fel. Största avvikelse per fält: {}", fel.len(), max.iter().map(|(k, v)| format!("{} {v:.1e}", k.trim_start_matches('.'))).collect::<Vec<_>>().join(", "));
        assert!(fel.is_empty(), "{namn}: {} fel\n{}", fel.len(), fel.iter().take(40).cloned().collect::<Vec<_>>().join("\n"));
    }

    #[test]
    fn varje_bildruta_som_i_js() {
        let d = las("lagen.json");
        let rutor = d["rutor"].as_array().unwrap();
        assert_eq!(rutor.len(), 6990);
        let (mut max, mut fel) = (BTreeMap::new(), vec![]);
        for (i, r) in rutor.iter().enumerate() {
            let vantat = serde_json::to_value(serde_json::from_value::<Kanin>(r["kanin"].clone()).unwrap()).unwrap();
            let t = i as f64 / 30.;
            let mut fick = serde_json::to_value(kanin(t, &crate::alg::alg(t).kam)).unwrap();
            let mut f = vec![];
            let (ka, kb) = (vantat["korn"].as_array().unwrap(), fick["korn"].as_array().unwrap().clone());
            if ka.len() != kb.len() { f.push(format!(".korn: väntat {} korn, fick {}", ka.len(), kb.len())); }
            for (a, b) in ka.iter().zip(&kb) { for j in 0..4 { jamfor([".korn.x", ".korn.y", ".korn.r", ".korn.o"][j], &a[j], &b[j], &|v| match v { ".korn.o" => 0.011, ".korn.r" => 0., _ => 0.11 }, &mut max, &mut f); } }
            fick["korn"] = vantat["korn"].clone();
            // boil är exakt i JS, men facit är avrundat till fyra decimaler
            let tol = |v: &str| if v == ".boil" { 5.1e-5 } else if v.starts_with(".f.") || v.starts_with(".p.") { 2e-3 } else if [".plats", ".tr", ".spade", ".hog2"].contains(&v) { 0.02 } else { 0. };
            jamfor("", &vantat, &fick, &tol, &mut max, &mut f);
            fel.extend(f.into_iter().map(|x| format!("ruta {i}, rad {} {x}", r["rad"])));
        }
        klart(&format!("kanin(t, kam), {} bildrutor", rutor.len()), max, fel);
    }
    #[test]
    fn hogarna_som_i_js() {
        let (v, (h1, h2)) = (las("lagen.json")["varld"].clone(), hogar());
        let (mut max, mut fel) = (BTreeMap::new(), vec![]);
        jamfor("", &json!({ "hog1": v["hog1"], "hog2": v["hog2"] }), &json!({ "hog1": h1, "hog2": h2 }), &|_| 1e-3, &mut max, &mut fel);
        klart("hogar()", max, fel);
    }
}
