//! Effektljudet som render.mjs effektWav: data/ljud.json (sidans window.LJUD) → bitar på tidslinjen → fframes AudioMap.
//! Nivåerna är mätta mot three.js-filmen (072, 2026-12-18), så boken-effekter.wav blir lika.
use fframes::{AudioMap, AudioTimestamp::{Eof, Second}, AudioTrack};

/// boken-effekter.wav (render.mjs) ligger 5,0 ms (240 samples vid 48 kHz) efter fframes mix i hela filmen, mätt med korskorrelation 2026-12-18
pub const LJUD_SENT: f32 = 0.005;

/// En bit ljud: fil (namn = bara filnamnet, ljudmappen har länkar), start, slut, volym, toningar
pub struct Ljud { pub namn: String, pub fil: String, pub t0: f32, pub t1: Option<f32>, pub vol: f32, pub fin: f32, pub fut: f32 }

/// ljudfilens längd i s och antal kanaler (ffprobe; bara i konstruktorn, aldrig i render_frame)
pub fn probe(fil: &str) -> (f64, u32) {
    let o = std::process::Command::new("ffprobe").args(["-v", "error", "-select_streams", "a:0", "-show_entries", "stream=channels:format=duration", "-of", "default=nw=1:nk=1", fil]).output().expect("ffprobe");
    let s = String::from_utf8_lossy(&o.stdout); let mut r = s.split_whitespace();
    let k = r.next().and_then(|v| v.parse().ok()).unwrap_or_else(|| panic!("kanalerna i {fil}"));
    (r.next().and_then(|v| v.parse().ok()).unwrap_or_else(|| panic!("längden på {fil}")), k)
}

/// ljud.json → bitar. `rot` är repots rot (filerna står relativt den). Varje fil på sin tid, vol × 0,4, tonas in 0,02 s (fadeIn);
/// med langd klipps den och tonas ut (fade), med loop läggs den om och om igen (filens längd mäts med ffprobe)
pub fn las(json: &str, rot: &str) -> Vec<Ljud> {
    let l: serde_json::Value = serde_json::from_str(json).expect("ljud.json");
    let mut ut = vec![];
    for x in l.as_array().unwrap() {
        let fil = x["fil"].as_str().unwrap().to_string();
        let namn = fil.rsplit('/').next().unwrap().to_string();
        if !std::path::Path::new(&format!("{rot}/{fil}")).exists() { eprintln!("ljudet saknas, hoppas över: {fil}"); continue; }
        let (fl, kanaler) = probe(&format!("{rot}/{fil}"));
        // / 0,95: render.mjs alimiter=limit=0.95 höjer utgången med 1/limit (level=1)
        // ffmpeg aformat sprider en monofil på två kanaler med -3 dB i var (swresample, center_mix_level); fframes kopierar den rakt
        let (t, vol, langd) = (x["t"].as_f64().unwrap(), x["vol"].as_f64().unwrap() * 0.4 / 0.95 * if kanaler == 1 { std::f64::consts::FRAC_1_SQRT_2 } else { 1. }, x["langd"].as_f64());
        let (fin, fut) = (x["fadeIn"].as_f64().unwrap_or(0.02), x["fade"].as_f64().unwrap_or(0.3));
        let bit = |t0: f64, t1: Option<f64>, fin: f64, fut: f64| Ljud { namn: namn.clone(), fil: fil.clone(), t0: t0 as f32, t1: t1.map(|v| v as f32), vol: vol as f32, fin: fin as f32, fut: fut as f32 };
        match (langd, x["loop"].as_bool() == Some(true)) {
            (None, _) => ut.push(bit(t, None, fin, 0.)),
            (Some(n), false) => ut.push(bit(t, Some(t + n), fin, fut)),
            (Some(n), true) => {
                let mut a = t;
                while a < t + n - 1e-3 { let b = (a + fl).min(t + n); ut.push(bit(a, Some(b), if a == t { fin } else { 0. }, if b >= t + n - 1e-6 { fut } else { 0. })); a += fl; }
            }
        }
    }
    ut
}

/// ljudmappen: en länk per ljudfil (fframes MediaDirectory läser en platt mapp), i en tillfällig mapp med avsnittets namn
pub fn ljudmapp(ljud: &[Ljud], rot: &str, namn: &str) -> std::path::PathBuf {
    let mapp = std::env::temp_dir().join(format!("{namn}-ljud"));
    let _ = std::fs::remove_dir_all(&mapp);
    std::fs::create_dir_all(&mapp).expect("ljudmappen");
    for l in ljud { let _ = std::os::unix::fs::symlink(format!("{rot}/{}", l.fil), mapp.join(&l.namn)); }
    mapp
}

/// bitarna som fframes AudioMap (Video::audio)
pub fn audio_map(ljud: &[Ljud]) -> AudioMap<'_> {
    AudioMap::from(ljud.iter().map(|l| {
        let (t0, t1) = (l.t0 + LJUD_SENT, l.t1.map(|e| e + LJUD_SENT));
        let r = match t1 { Some(e) => Second(t0)..Second(e), None => Second(t0)..Eof };
        AudioTrack::new(&l.namn, r).volume(l.vol).fade_in(l.fin).fade_out(l.fut)
    }).collect::<Vec<_>>())
}

const EF: &str = "assets/ljud/effekter/";
/// Djurljud som säger ett svenskt ord har tagningar på andra språk (uppslag.js LJUD_EN, DE_FIL, PL_FIL; samma tabeller, håll dem lika)
const EN_FIL: &[(&str, &[&str])] = &[("groda-fortjust-en", &["1", "2", "3"]), ("groda-hej-en", &["1", "2"]), ("groda-hejda-en", &["1", "2"]), ("groda-nyfiken-en", &["1", "3"]),
    ("kanin-gullig-en", &["kanin-hej-1", "kanin-hej-4", "kanin-hejda-2", "kanin-hejda-3"]), ("kanin-ny-en", &["kanin-ny-hej-2"]), ("mus-hej-en", &["1", "2", "3"]),
    ("mus-hejda-en", &["1", "3"]), ("rav-gullig-en", &["1", "1b", "8", "8b", "8c"])];
const DE_FIL: &[(&str, &str)] = &[("kanin-hej-4", "kanin-gullig-de"), ("kanin-hejda-2", "kanin-gullig-de"), ("kanin-hejda-3", "kanin-gullig-de"), ("kanin-ny-hej-2", "kanin-ny-de"), ("mus-hej-1", "mus-hej-de"), ("mus-hejda-3", "mus-hejda-de"),
    ("groda-hej-1", "groda-hej-de"), ("groda-hej-2", "groda-hej-de"), ("groda-hejda-1", "groda-hejda-de"), ("groda-hejda-2", "groda-hejda-de"),
    ("groda-fortjust-1", "groda-fortjust"), ("groda-fortjust-2", "groda-fortjust"), ("groda-fortjust-3", "groda-fortjust"), ("groda-nyfiken-1", "groda-nyfiken"), ("groda-nyfiken-3", "groda-nyfiken"),
    ("rav-gullig-1", "rav-gullig-de"), ("rav-gullig-1b", "rav-gullig-de"), ("rav-gullig-8", "rav-gullig-de"), ("rav-gullig-8b", "rav-gullig-de"), ("rav-gullig-8c", "rav-gullig-de")];
const PL_FIL: &[(&str, &str)] = &[("kanin-hejda-3", "kanin-gullig-pl/kanin-hejda-3"), ("kanin-hejda-2", "kanin-gullig-pl/kanin-hejda-2"), ("rav-gullig-8", "rav-gullig-pl/rav-gullig-8"), ("rav-gullig-8b", "rav-gullig-pl/rav-gullig-8b"), ("mus-hejda-3", "mus-fortjust/mus-fortjust-1")];

fn ljud_en(f: &str) -> String {
    let n = f.rsplit('/').next().unwrap();
    for (d, fs) in EN_FIL { for x in *fs { let full = if x.contains('-') { x.to_string() } else { format!("{}-{x}", d.trim_end_matches("-en")) }; if full == n { return format!("{d}/{n}"); } } }
    f.to_string()
}
/// ett effektljud på språket (sv: som det är)
pub fn pa_sprak(f: &str, sprak: Option<&str>) -> String {
    let n = f.rsplit('/').next().unwrap();
    match sprak {
        Some("pl") => PL_FIL.iter().find(|(k, _)| *k == n).map_or(f.to_string(), |(_, v)| v.to_string()),
        Some("de") => DE_FIL.iter().find(|(k, _)| *k == n).map_or_else(|| ljud_en(f), |(_, d)| format!("{d}/{n}")),
        Some(_) => ljud_en(f),
        None => f.to_string(),
    }
}

/// Ljudlistan ur raderna (uppslag.js starta()), i samma form som ljud.json, för `las`: Malins repliker (vol 2,5; mappen ROSTMAPP, på andra
/// språk ROSTMAPP-<sprak>, längd 0 = struken), radernas ljud [fil, tid, volym] (volym 0,7 = vol(fil)), kritans ritljud som slinga per teckning
/// (`rit`: [start, slut]) och mattan under hela filmen. `extra`: avsnittets egna ljud.
pub fn ur_rader(rader: &str, sprak: Option<&str>, vol: &dyn Fn(&str) -> f64, rit: &[[f64; 2]], extra: Vec<serde_json::Value>) -> String {
    use serde_json::json;
    let v: serde_json::Value = serde_json::from_str(rader).expect("rader.json");
    let (rost, mapp, matta) = (v["ROST"].as_array().unwrap(), v["ROSTMAPP"].as_str().expect("ROSTMAPP i rader.json"), &v["MATTA"]);
    let matta_fil = matta[0].as_str().unwrap();
    let hoppa = |f: &str| f.starts_with("krita-ritar/") || f.starts_with(&format!("{}/", matta_fil.split('/').next().unwrap()));
    let dur = v["DURATION"].as_f64().unwrap();
    let suffix = sprak.map_or(String::new(), |s| format!("-{s}"));
    let mut ut = vec![];
    for r in v["RAD"].as_array().unwrap() {
        let s = r["s"].as_f64().unwrap();
        for m in r["malin"].as_array().into_iter().flatten() {
            let (n, o) = (m[0].as_u64().unwrap() as usize, m[1].as_f64().unwrap());
            if rost[n - 1][1].as_f64().unwrap_or(0.) > 0. { ut.push(json!({ "t": s + o, "fil": format!("assets/ljud/roster/{mapp}{suffix}/{}.m4a", rost[n - 1][0].as_str().unwrap()), "vol": 2.5 })); }
        }
        for l in r["ljud"].as_array().into_iter().flatten() {
            let f = pa_sprak(l[0].as_str().unwrap(), sprak);
            if hoppa(&f) { continue; }
            let k = l.get(2).and_then(|x| x.as_f64()).map_or(1., |x| x / 0.7);
            let fil = if f.rsplit('/').next().unwrap().contains('.') { format!("{EF}{f}") } else { format!("{EF}{f}.m4a") };
            ut.push(json!({ "t": s + l[1].as_f64().unwrap(), "fil": fil, "vol": vol(&f) * k }));
        }
    }
    for (i, [a, b]) in rit.iter().enumerate() { ut.push(json!({ "t": a, "fil": format!("{EF}krita-ritar/krita-ritar-{}.m4a", i + 1), "vol": 1.2, "langd": b - a + 0.3, "loop": true, "fade": 0.4 })); }
    ut.push(json!({ "t": 0, "fil": format!("{EF}{matta_fil}.m4a"), "vol": matta[1].as_f64().unwrap(), "langd": dur, "loop": true, "fadeIn": 1.0, "fade": 2.0 }));
    ut.extend(extra);
    ut.retain(|c| c["t"].as_f64().unwrap() < dur);
    ut.sort_by(|a, b| a["t"].as_f64().unwrap().total_cmp(&b["t"].as_f64().unwrap()));
    serde_json::to_string(&ut).unwrap()
}

#[cfg(test)]
mod test {
    /// ur_rader mot 072:s ljudlista ur three.js (data/ljud.json, sparad av facit.mjs): varje replik och radljud på samma tid
    #[test]
    fn som_072() {
        let d = concat!(env!("CARGO_MANIFEST_DIR"), "/../../avsnitt/072-kaninen-och-isen-i-boken/fframes/data");
        let (Ok(r), Ok(l)) = (std::fs::read_to_string(format!("{d}/rader.json")), std::fs::read_to_string(format!("{d}/ljud.json"))) else { return };
        let js: Vec<serde_json::Value> = serde_json::from_str(&l).unwrap();
        let rs: Vec<serde_json::Value> = serde_json::from_str(&super::ur_rader(&r, None, &|_| 0.7, &[], vec![])).unwrap();
        let mut fel = 0;
        for x in rs.iter().filter(|x| x.get("loop").is_none()) {
            let (t, f) = (x["t"].as_f64().unwrap(), x["fil"].as_str().unwrap());
            if !js.iter().any(|y| y["fil"] == f && (y["t"].as_f64().unwrap() - t).abs() < 1e-6) { eprintln!("saknas i ljud.json: {t:.3} {f}"); fel += 1; }
        }
        assert_eq!(fel, 0);
        assert!(rs.len() > 50);
    }
}
